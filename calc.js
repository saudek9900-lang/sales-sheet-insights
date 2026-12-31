// Every number the page shows is worked out here. No screen code in this file.
const Calc = (() => {
  const DAY = 86400000;
  const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

  // ---------- reading one cell ----------
  // A date becomes a whole day number, so time zones can never move a sale to another day.
  function dayNumber(y, m, d) {
    if (y < 100) y += 2000;
    const t = new Date(Date.UTC(y, m - 1, d));
    if (t.getUTCFullYear() !== y || t.getUTCMonth() !== m - 1 || t.getUTCDate() !== d) return null;
    return t / DAY;
  }

  function parseDate(text, order = 'dmy') {
    const s = String(text ?? '').trim().replace(/^[a-z]{3,9},\s*/i, '');
    let m;
    if ((m = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})(?!\d)/))) return dayNumber(+m[1], +m[2], +m[3]);
    if ((m = s.match(/^(20\d{2})(\d{2})(\d{2})$/))) return dayNumber(+m[1], +m[2], +m[3]);
    if ((m = s.match(/^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{4}|\d{2})(?!\d)/))) {
      return order === 'mdy' ? dayNumber(+m[3], +m[1], +m[2]) : dayNumber(+m[3], +m[2], +m[1]);
    }
    if ((m = s.match(/^(\d{1,2})(?:st|nd|rd|th)?[-/. ]*([a-z]{3,9})\.?,?[-/. ]*(\d{4}|\d{2})(?!\d)/i))) {
      const mo = MONTHS.indexOf(m[2].slice(0, 3).toLowerCase());
      return mo < 0 ? null : dayNumber(+m[3], mo + 1, +m[1]);
    }
    if ((m = s.match(/^([a-z]{3,9})\.?[-/. ]*(\d{1,2})(?:st|nd|rd|th)?,?[-/. ]+(\d{4})(?!\d)/i))) {
      const mo = MONTHS.indexOf(m[1].slice(0, 3).toLowerCase());
      return mo < 0 ? null : dayNumber(+m[3], mo + 1, +m[2]);
    }
    if (/^\d{5}(\.\d+)?$/.test(s) && +s > 36000 && +s < 74000) return Math.floor(+s) - 25569; // a bare Excel date
    return null;
  }

  // 03/04/2026 can be April or March. A day above 12 anywhere in the file settles it.
  function findDateOrder(values) {
    let dmy = 0, mdy = 0, slashed = 0;
    for (const v of values) {
      const m = String(v ?? '').trim().match(/^(\d{1,2})[-/. ](\d{1,2})[-/. ](\d{4}|\d{2})(?!\d)/);
      if (!m) continue;
      slashed++;
      if (+m[1] > 12 && +m[2] <= 12) dmy++;
      if (+m[2] > 12 && +m[1] <= 12) mdy++;
    }
    return { order: mdy > dmy ? 'mdy' : 'dmy', unsure: slashed > 0 && dmy === 0 && mdy === 0 };
  }

  function parseAmount(text) {
    let s = String(text ?? '').trim();
    if (!s) return null;
    let sign = 1;
    if (/^\(.*\)$/.test(s)) { sign = -1; s = s.slice(1, -1); }
    s = s.replace(/^(rs\.?|inr|aed|usd|gbp|eur|sar|qar)\s*/i, '').replace(/\s*(rs\.?|inr|aed|usd|gbp|eur|sar|qar|cr|\/-)\s*$/i, '');
    s = s.replace(/[₹$£€\s\u00a0']/g, '').replace(/\u2212/g, '-');
    if (/-$/.test(s)) s = '-' + s.slice(0, -1);
    if (/^-/.test(s)) { sign = -sign; s = s.slice(1); }
    if (/^\d+(\.\d{3})*,\d{1,2}$/.test(s)) s = s.replace(/\./g, '').replace(',', '.'); // 1.234,50
    else s = s.replace(/,/g, '');
    return /^(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s) && isFinite(+s) ? sign * +s : null;
  }

  // ---------- finding the columns ----------
  const NAMES = {
    date: ['order date', 'invoice date', 'bill date', 'sale date', 'sales date', 'transaction date', 'purchase date', 'date', 'created at', 'day', 'timestamp'],
    amount: ['line total', 'total amount', 'net amount', 'grand total', 'total price', 'total sales', 'net sales', 'amount', 'total', 'sales', 'revenue', 'net', 'value', 'paid'],
    customer: ['customer name', 'client name', 'party name', 'buyer name', 'customer', 'client', 'buyer', 'party', 'guest', 'account', 'customer id', 'email', 'phone', 'mobile', 'name'],
    product: ['product name', 'item name', 'product', 'item', 'description', 'particulars', 'service', 'sku', 'category'],
    order: ['order id', 'order no', 'order number', 'invoice no', 'invoice number', 'invoice id', 'invoice', 'bill no', 'bill number', 'receipt', 'transaction id', 'order'],
    quantity: ['quantity', 'qty', 'units', 'pcs'],
    price: ['unit price', 'price per unit', 'selling price', 'price', 'rate', 'mrp'],
  };
  const NOT = {
    amount: /tax|gst|vat|discount|cost|profit|unit|qty|quantity|number|\bno\b|\bid\b|currency|person|\brep\b|channel|status|type|date|items|method/,
    customer: /product|item|sales ?person|staff|supplier|type|status|segment/,
    date: /due|ship|deliver|birth|updated/,
    product: /\bid\b|price|count/,
    order: /date|status|type|total|value|amount/,
  };
  const clean = h => String(h ?? '').toLowerCase().replace(/[_\-./()#:]+/g, ' ').replace(/\s+/g, ' ').trim();

  function guessColumns(header) {
    const heads = header.map(clean), found = {}, used = new Set();
    for (const field of ['date', 'amount', 'customer', 'product', 'order', 'quantity', 'price']) {
      let pick = -1;
      const ok = i => !used.has(i) && heads[i] && !(NOT[field]?.test(heads[i]));
      for (const name of NAMES[field]) {
        pick = heads.findIndex((h, i) => ok(i) && h === name);
        if (pick >= 0) break;
      }
      if (pick < 0) for (const name of NAMES[field]) {
        pick = heads.findIndex((h, i) => ok(i) && ` ${h} `.includes(` ${name} `));
        if (pick >= 0) break;
      }
      found[field] = pick;
      if (pick >= 0) used.add(pick);
    }
    return found;
  }

  // Some exports start with a shop name or a title, so look for the row that reads like headings.
  function findHeader(rows) {
    let best = 0, bestScore = 0;
    rows.slice(0, 15).forEach((r, i) => {
      const score = Object.values(guessColumns(r)).filter(c => c >= 0).length;
      if (score > bestScore) { bestScore = score; best = i; }
    });
    return { row: best, score: bestScore };
  }

  // A sheet with no headings at all: look at what the cells hold instead.
  function guessFromCells(rows) {
    const some = rows.slice(0, 50), width = Math.max(...some.map(r => r.length));
    const share = (i, test) => some.filter(r => test(String(r[i] ?? ''))).length / some.length;
    const found = { date: -1, amount: -1, customer: -1, product: -1, order: -1, quantity: -1, price: -1 };
    for (let i = 0; i < width; i++) {
      if (share(i, v => parseDate(v) !== null || parseDate(v, 'mdy') !== null) > 0.6) { if (found.date < 0) found.date = i; }
      else if (share(i, v => parseAmount(v) !== null) > 0.6) found.amount = i;
      else if (found.customer < 0 && share(i, v => /[a-z]/i.test(v)) > 0.6) found.customer = i;
    }
    return found;
  }

  // ---------- turning rows into sales ----------
  function readSales(rows, cols, { order = 'dmy', today = Infinity, dropCopies = false } = {}) {
    const sales = [], skipped = { date: [], amount: [], future: [] }, seen = new Set();
    let copies = 0, noName = 0;
    rows.forEach((r, i) => {
      const cell = f => (cols[f] >= 0 ? String(r[cols[f]] ?? '').trim() : '');
      const day = parseDate(cell('date'), order);
      if (day === null || day < 10957) return skipped.date.push(i);
      if (day > today + 1) return skipped.future.push(i);
      let amount = null;
      if (cols.amount >= 0) amount = parseAmount(cell('amount'));
      else {
        const q = parseAmount(cell('quantity')), p = parseAmount(cell('price'));
        if (q !== null && p !== null) amount = q * p;
      }
      if (amount === null) return skipped.amount.push(i);
      const key = r.join('\u0001');
      if (seen.has(key)) { copies++; if (dropCopies) return; }
      seen.add(key);
      const name = cell('customer').replace(/\s+/g, ' ');
      if (!name) noName++;
      sales.push({ day, amount, customer: name, product: cell('product').replace(/\s+/g, ' '), order: cell('order') });
    });
    return { sales, skipped, copies, noName };
  }

  // ---------- the analysis ----------
  const sum = (list, f) => list.reduce((t, x) => t + f(x), 0);
  const round2 = n => Math.round((n + Number.EPSILON) * 100) / 100;
  function median(list) {
    if (!list.length) return null;
    const s = list.slice().sort((a, b) => a - b), mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  }

  function byCustomer(sales) {
    const map = new Map();
    for (const s of sales) {
      if (!s.customer) continue;
      const key = s.customer.toLowerCase();
      if (!map.has(key)) map.set(key, { name: s.customer, spent: 0, days: new Set(), orders: new Set() });
      const c = map.get(key);
      c.spent += s.amount;
      if (s.amount > 0) { c.days.add(s.day); c.orders.add(s.order || 'day ' + s.day); }
    }
    return [...map.values()].filter(c => c.days.size).map(c => {
      const days = [...c.days].sort((a, b) => a - b);
      return { name: c.name, spent: round2(c.spent), orders: c.orders.size, first: days[0], last: days[days.length - 1], visits: days.length };
    }).sort((a, b) => b.spent - a.spent || a.name.localeCompare(b.name));
  }

  // How long a customer usually waits before buying again: each repeat customer's average gap,
  // then the middle value across those customers.
  function usualGap(customers) {
    return median(customers.filter(c => c.visits > 1).map(c => (c.last - c.first) / (c.visits - 1)));
  }

  function limits(gap) {
    const late = gap === null ? 60 : Math.max(10, Math.ceil((gap * 2) / 5) * 5);
    return { late, lost: late * 2 };
  }

  const GROUPS = ['Champions', 'Loyal', 'New', 'At-Risk', 'Lost'];
  function groupOf(c, asOf, { late, lost }, topSpend) {
    const quiet = asOf - c.last;
    if (quiet > lost) return 'Lost';
    if (quiet > late) return 'At-Risk';
    if (c.orders === 1) return 'New';
    return c.orders >= 3 && c.spent >= topSpend ? 'Champions' : 'Loyal';
  }

  function periods(sales, first, last) {
    const span = last - first, date = n => new Date(n * DAY);
    const unit = span <= 62 ? 'week' : span > 1830 ? 'year' : 'month';
    const start = n => {
      const d = date(n);
      if (unit === 'week') return n - ((d.getUTCDay() + 6) % 7);
      return Date.UTC(d.getUTCFullYear(), unit === 'year' ? 0 : d.getUTCMonth(), 1) / DAY;
    };
    const next = n => {
      const d = date(n);
      if (unit === 'week') return n + 7;
      return Date.UTC(d.getUTCFullYear() + (unit === 'year' ? 1 : 0), unit === 'year' ? 0 : d.getUTCMonth() + 1, 1) / DAY;
    };
    const list = [], at = new Map();
    for (let n = start(first); n <= last; n = next(n)) { at.set(n, list.length); list.push({ start: n, end: next(n) - 1, total: 0 }); }
    for (const s of sales) list[at.get(start(s.day))].total += s.amount;
    list.forEach(p => { p.total = round2(p.total); });
    // A shop may be shut on the last day or two, so a small gap still counts as a full period.
    const slack = { week: 1, month: 3, year: 31 }[unit];
    return { unit, list, lastIsPart: list[list.length - 1].end - last > slack };
  }

  function byProduct(sales, asOf) {
    const map = new Map();
    for (const s of sales) {
      if (!s.product) continue;
      const key = s.product.toLowerCase();
      if (!map.has(key)) map.set(key, { name: s.product, total: 0, recent: 0, before: 0 });
      const p = map.get(key);
      p.total += s.amount;
      if (s.day > asOf - 90) p.recent += s.amount;
      else if (s.day > asOf - 180) p.before += s.amount;
    }
    return [...map.values()].map(p => ({ name: p.name, total: round2(p.total), recent: round2(p.recent), before: round2(p.before) })).sort((a, b) => b.total - a.total);
  }

  function analyse(sales, set = {}) {
    const first = sales.reduce((m, s) => Math.min(m, s.day), Infinity), last = sales.reduce((m, s) => Math.max(m, s.day), -Infinity);
    const total = round2(sum(sales, s => s.amount));
    const refunds = round2(-sum(sales.filter(s => s.amount < 0), s => s.amount));
    const orders = new Set(sales.filter(s => s.amount > 0).map((s, i) => s.order || (s.customer ? s.customer.toLowerCase() + ' ' + s.day : 'row ' + i))).size;
    const customers = byCustomer(sales);
    const gap = usualGap(customers), auto = limits(gap);
    const late = set.late || auto.late, lost = Math.max(set.lost || (set.late ? set.late * 2 : auto.lost), late + 1);
    const topSpend = customers.length ? customers[Math.ceil(customers.length / 4) - 1].spent : 0;
    customers.forEach(c => { c.group = groupOf(c, last, { late, lost }, topSpend); c.quiet = last - c.last; });
    const named = round2(sum(customers, c => c.spent));
    const groups = GROUPS.map(name => {
      const list = customers.filter(c => c.group === name);
      return { name, list, count: list.length, spent: round2(sum(list, c => c.spent)) };
    });
    const topCount = Math.ceil(customers.length / 5);
    const result = {
      first, last, total, refunds, orders, customers, groups, gap, late, lost, topSpend, named,
      averageOrder: orders ? round2((total + refunds) / orders) : 0,
      topCount, topShare: named > 0 ? sum(customers.slice(0, topCount), c => c.spent) / named : 0,
      periods: periods(sales, first, last), products: byProduct(sales, last),
    };
    result.steps = nextSteps(result, set.oneIn || 5, sales.filter(s => !s.customer).length / sales.length);
    return result;
  }

  // ---------- three next steps ----------
  // Each rule fires only when the sheet supports it. The first three that fire are shown.
  function nextSteps(a, oneIn, noNameShare) {
    const perOrder = c => c.spent / c.orders, out = [];
    const worth = list => round2(sum(list, perOrder) / oneIn);
    const get = name => a.groups.find(g => g.name === name).list;
    if (noNameShare > 0.2) out.push({ kind: 'names', share: noNameShare });
    const risk = get('At-Risk');
    if (risk.length) out.push({ kind: 'winback', list: risk, spent: round2(sum(risk, c => c.spent)), worth: worth(risk) });
    if (a.last - a.first >= 179) {
      const fall = a.products.filter(p => p.before > 0 && p.recent < p.before * 0.85).sort((x, y) => (y.before - y.recent) - (x.before - x.recent))[0];
      if (fall) out.push({ kind: 'falling', product: fall, worth: round2(fall.before - fall.recent), drop: 1 - fall.recent / fall.before });
    }
    const once = get('New');
    if (once.length) out.push({ kind: 'second', list: once, worth: worth(once) });
    const top5 = a.customers.slice(0, 5), share5 = a.named > 0 ? sum(top5, c => c.spent) / a.named : 0;
    if (a.customers.length > 5 && share5 >= 0.3) out.push({ kind: 'topfive', list: top5, share: share5 });
    if (a.refunds > 0 && a.refunds / (a.total + a.refunds) > 0.05) out.push({ kind: 'refunds', share: a.refunds / (a.total + a.refunds), worth: a.refunds });
    const lost = get('Lost');
    if (lost.length) out.push({ kind: 'lost', list: lost.slice(0, 10), worth: worth(lost.slice(0, 10)) });
    if (a.orders) out.push({ kind: 'bigger', worth: round2((a.total + a.refunds) * 0.05) });
    if (a.customers.length) out.push({ kind: 'thank', list: a.customers.slice(0, 1) });
    out.push({ kind: 'repeat' });
    return out.slice(0, 3);
  }

  return { parseDate, parseAmount, findDateOrder, guessColumns, guessFromCells, findHeader, readSales, analyse, dayNumber, median, GROUPS };
})();
if (typeof module !== 'undefined') module.exports = Calc;
