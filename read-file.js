// Turns a sales file into plain rows of text. Everything happens on the visitor's device.
// Reads .csv, .tsv, .txt and .xlsx. No library is used.
const ReadFile = (() => {
  const MAX_BYTES = 25 * 1024 * 1024;
  const MAX_UNZIPPED = 250 * 1024 * 1024;

  class FileProblem extends Error {}

  // ---------- text files ----------
  function decodeText(bytes) {
    if (bytes[0] === 0xff && bytes[1] === 0xfe) return new TextDecoder('utf-16le').decode(bytes);
    if (bytes[0] === 0xfe && bytes[1] === 0xff) return new TextDecoder('utf-16be').decode(bytes);
    try {
      return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch {
      return new TextDecoder('windows-1252').decode(bytes);
    }
  }

  // The separator is the one that splits the first lines into the most even columns.
  function findSeparator(text) {
    const lines = text.split(/\r?\n|\r/).filter(l => l.trim()).slice(0, 20);
    let best = ',', bestScore = 0;
    for (const sep of [',', ';', '\t', '|']) {
      const counts = lines.map(l => splitCells(l, sep)[0]?.length ?? 1);
      const usual = counts.slice().sort((a, b) => a - b)[Math.floor(counts.length / 2)];
      if (usual < 2) continue;
      const score = counts.filter(c => c === usual).length * 100 + usual;
      if (score > bestScore) { bestScore = score; best = sep; }
    }
    return best;
  }

  // CSV rules: a cell in quotes may hold separators, line breaks and doubled quotes.
  function splitCells(text, sep) {
    const rows = [];
    let row = [], cell = '', quoted = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (quoted) {
        if (c === '"') {
          if (text[i + 1] === '"') { cell += '"'; i++; } else quoted = false;
        } else cell += c;
      } else if (c === '"' && cell.trim() === '') { quoted = true; cell = ''; }
      else if (c === sep) { row.push(cell); cell = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(cell); rows.push(row); row = []; cell = '';
      } else cell += c;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows;
  }

  function parseText(text) {
    text = text.replace(/^\uFEFF/, '');
    let sep = null;
    const hint = text.match(/^sep=(.)\r?\n/i); // Excel's own hint line
    if (hint) { sep = hint[1]; text = text.slice(hint[0].length); }
    const rows = splitCells(text, sep ?? findSeparator(text));
    return rows.map(r => r.map(c => c.trim())).filter(r => r.some(c => c !== ''));
  }

  // ---------- .xlsx files (a zip of XML files) ----------
  function listZip(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let end = -1;
    for (let i = bytes.length - 22; i >= Math.max(0, bytes.length - 65557); i--) {
      if (view.getUint32(i, true) === 0x06054b50) { end = i; break; }
    }
    if (end < 0) throw new FileProblem('This Excel file is damaged or incomplete. Open it in Excel or Google Sheets, save it again and retry.');
    const count = view.getUint16(end + 10, true);
    let at = view.getUint32(end + 16, true), total = 0;
    const files = new Map();
    for (let n = 0; n < count; n++) {
      if (at + 46 > bytes.length || view.getUint32(at, true) !== 0x02014b50) break;
      const nameLen = view.getUint16(at + 28, true);
      const name = new TextDecoder().decode(bytes.subarray(at + 46, at + 46 + nameLen));
      total += view.getUint32(at + 24, true);
      files.set(name, { method: view.getUint16(at + 10, true), size: view.getUint32(at + 20, true), at: view.getUint32(at + 42, true) });
      at += 46 + nameLen + view.getUint16(at + 30, true) + view.getUint16(at + 32, true);
    }
    if (total > MAX_UNZIPPED) throw new FileProblem('This Excel file is too large to read in a browser. Save one sheet as CSV and try that.');
    return { files, view, bytes };
  }

  async function unzip(zip, name) {
    const f = zip.files.get(name);
    if (!f) return null;
    const start = f.at + 30 + zip.view.getUint16(f.at + 26, true) + zip.view.getUint16(f.at + 28, true);
    const data = zip.bytes.subarray(start, start + f.size);
    if (f.method === 0) return new TextDecoder().decode(data);
    if (typeof DecompressionStream === 'undefined') throw new FileProblem('This browser is too old to read Excel files. Save the sheet as CSV and try that.');
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new Response(stream).text();
  }

  const xml = text => new DOMParser().parseFromString(text, 'application/xml');
  const all = (node, tag) => Array.from(node.getElementsByTagNameNS('*', tag));
  const textOf = node => all(node, 't').filter(t => t.parentNode.localName !== 'rPh').map(t => t.textContent).join('');

  function columnNumber(ref) {
    let n = 0;
    for (const c of ref) {
      const code = c.charCodeAt(0);
      if (code < 65 || code > 90) break;
      n = n * 26 + code - 64;
    }
    return n - 1;
  }

  // Excel stores a date as a count of days, and only the cell's format says it is a date.
  function dateStyles(stylesXml) {
    if (!stylesXml) return [];
    const doc = xml(stylesXml), custom = {};
    for (const f of all(doc, 'numFmt')) custom[f.getAttribute('numFmtId')] = f.getAttribute('formatCode') || '';
    const cellXfs = all(doc, 'cellXfs')[0];
    if (!cellXfs) return [];
    return all(cellXfs, 'xf').map(x => {
      const id = Number(x.getAttribute('numFmtId'));
      if ((id >= 14 && id <= 17) || id === 22) return true;
      const code = (custom[id] || '').replace(/"[^"]*"|\[[^\]]*\]|\\./g, '');
      return /[yd]/i.test(code);
    });
  }

  function serialToIso(serial, from1904) {
    const ms = Math.floor(serial + (from1904 ? 1462 : 0) - 25569) * 86400000;
    const d = new Date(ms);
    return isNaN(d) ? '' : d.toISOString().slice(0, 10);
  }

  async function parseXlsx(bytes) {
    const zip = listZip(bytes);
    const book = await unzip(zip, 'xl/workbook.xml');
    if (!book) throw new FileProblem('This does not look like an Excel sales sheet. Save it as .xlsx or .csv and try again.');
    const bookDoc = xml(book), rels = {};
    const from1904 = /^(1|true)$/.test(all(bookDoc, 'workbookPr')[0]?.getAttribute('date1904') || '');
    for (const r of all(xml(await unzip(zip, 'xl/_rels/workbook.xml.rels') || '<x/>'), 'Relationship')) rels[r.getAttribute('Id')] = r.getAttribute('Target');
    const shared = all(xml(await unzip(zip, 'xl/sharedStrings.xml') || '<x/>'), 'si').map(textOf);
    const isDate = dateStyles(await unzip(zip, 'xl/styles.xml'));
    const sheets = [];
    for (const s of all(bookDoc, 'sheet')) {
      const id = s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || s.getAttribute('r:id');
      const target = rels[id];
      if (!target) continue;
      const body = await unzip(zip, target.startsWith('/') ? target.slice(1) : 'xl/' + target);
      if (!body) continue;
      const rows = [];
      for (const r of all(xml(body), 'row')) {
        const cells = [];
        let next = 0;
        for (const c of all(r, 'c')) {
          const ref = c.getAttribute('r');
          const col = ref ? columnNumber(ref) : next;
          next = col + 1;
          if (col > 500) continue;
          const type = c.getAttribute('t'), v = all(c, 'v')[0]?.textContent ?? '';
          let out = v;
          if (type === 's') out = shared[Number(v)] ?? '';
          else if (type === 'inlineStr') out = textOf(c);
          else if (type === 'e') out = '';
          else if (!type || type === 'n') out = v !== '' && isDate[Number(c.getAttribute('s') || 0)] ? serialToIso(Number(v), from1904) : v;
          while (cells.length < col) cells.push('');
          cells[col] = out.trim();
        }
        if (cells.some(c => c)) rows.push(cells);
      }
      sheets.push({ name: s.getAttribute('name') || 'Sheet', rows });
    }
    return sheets;
  }

  async function read(file) {
    const name = file.name || '';
    if (file.size === 0) throw new FileProblem('This file is empty.');
    if (file.size > MAX_BYTES) throw new FileProblem('This file is over 25 MB. Export a shorter period, such as the last 12 months.');
    const bytes = new Uint8Array(await file.arrayBuffer());
    const starts = (...b) => b.every((v, i) => bytes[i] === v);
    if (starts(0xd0, 0xcf, 0x11, 0xe0)) throw new FileProblem('This is an older .xls file or one with a password. Save it as .xlsx or .csv without a password and try again.');
    if (starts(0x50, 0x4b)) {
      const sheets = (await parseXlsx(bytes)).filter(s => s.rows.length > 1);
      if (!sheets.length) throw new FileProblem('No rows of data were found in this Excel file.');
      return sheets;
    }
    const utf16 = starts(0xff, 0xfe) || starts(0xfe, 0xff);
    if (starts(0x25, 0x50, 0x44, 0x46) || /^image\//.test(file.type) || (!utf16 && bytes.subarray(0, 4000).includes(0))) {
      throw new FileProblem('This is not a sales sheet. Choose a .csv or .xlsx file with one sale on each row.');
    }
    const rows = parseText(decodeText(bytes));
    if (rows.length < 2) throw new FileProblem('This file has a heading but no sales under it.');
    return [{ name, rows }];
  }

  return { read, parseText, FileProblem };
})();
if (typeof module !== 'undefined') module.exports = ReadFile;
