// Screen code: takes the visitor's file, asks calc.js for the numbers and draws the bill.
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const DAY = 86400000;
  const FIELDS = [['date', 'Date of sale'], ['amount', 'Sale amount'], ['customer', 'Customer'], ['product', 'Product'], ['order', 'Invoice or order number'], ['quantity', 'Quantity'], ['price', 'Price for one']];
  const MONTH = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const HINT = { Champions: 'Recent, 3 or more orders, top quarter by spend', Loyal: 'Recent, 2 or more orders', New: 'Recent, 1 order so far', 'At-Risk': '', Lost: '' };

  const now = new Date(), today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / DAY;
  let sheets = [], sheetAt = 0, headRow = 0, cols = {}, order = 'dmy', orderUnsure = false, dropCopies = false;
  let isSample = true, own = {}, view = 'All', showAll = false, last = null;

  const cur = () => $('currency').value;
  const money = n => Money.show(n, cur());
  const count = n => n.toLocaleString(cur() === 'INR' ? 'en-IN' : 'en-US');
  const many = (n, one, more = one + 's') => `${count(n)} ${n === 1 ? one : more}`;
  const pct = x => `${Math.round(x * 100)}%`;
  const day = n => { const d = new Date(n * DAY); return `${d.getUTCDate()} ${MONTH[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
  const names = (list, most = 3) => {
    const shown = list.slice(0, most).map(c => `<b>${esc(c.name)}</b>`), rest = list.length - shown.length;
    if (rest > 0) return `${shown.join(', ')} and ${count(rest)} more`;
    return shown.length > 1 ? `${shown.slice(0, -1).join(', ')} and ${shown[shown.length - 1]}` : shown.join('');
  };
  const periodName = (p, unit, long) => {
    const d = new Date(p.start * DAY);
    if (unit === 'year') return String(d.getUTCFullYear());
    if (unit === 'week') return (long ? 'Week of ' : '') + `${d.getUTCDate()} ${MONTH[d.getUTCMonth()]}`;
    return `${MONTH[d.getUTCMonth()]} ${long ? d.getUTCFullYear() : "'" + String(d.getUTCFullYear()).slice(2)}`;
  };

  // ---------- opening a sheet ----------
  function open(newSheets, sample) {
    sheets = newSheets; isSample = sample; own = {}; view = 'All'; showAll = false; dropCopies = false;
    sheetAt = 0;
    let best = -1;
    sheets.forEach((s, i) => { const f = Calc.findHeader(s.rows); if (f.score > best) { best = f.score; sheetAt = i; } });
    $('problem').hidden = true;
    pickSheet();
  }

  function pickSheet() {
    const rows = sheets[sheetAt].rows;
    const head = Calc.findHeader(rows), noHeads = head.score < 2 && Calc.guessFromCells(rows.slice(0, 1)).date >= 0;
    headRow = noHeads ? -1 : head.row;
    cols = noHeads ? Calc.guessFromCells(rows) : Calc.guessColumns(rows[headRow]);
    $('columnsNote').textContent = noHeads ? 'Your sheet has no headings, so this is a guess. Please check it.' : 'Matched from your headings. Change any that look wrong.';
    settleDates();
    $('sheetName').textContent = isSample ? 'Sample spice shop' : sheets.length > 1 ? sheets[sheetAt].name : sheets[0].name;
    $('sheetNote').textContent = isSample ? 'Made-up sales, so you can see how it works.' : 'This is your own sheet.';
    $('useSample').hidden = isSample;
    drawColumns();
    work();
  }

  const body = () => sheets[sheetAt].rows.slice(headRow + 1);
  function settleDates() {
    const found = cols.date >= 0 ? Calc.findDateOrder(body().map(r => r[cols.date])) : { order: 'dmy', unsure: false };
    order = found.order; orderUnsure = found.unsure;
  }

  function drawColumns() {
    $('columns').hidden = isSample;
    if (isSample) return;
    const width = sheets[sheetAt].rows.slice(0, 50).reduce((m, r) => Math.max(m, r.length), 0);
    const heads = Array.from({ length: width }, (_, i) => (headRow < 0 ? `Column ${i + 1}, like ${sheets[sheetAt].rows[0][i] || 'empty'}` : sheets[sheetAt].rows[headRow][i] || `Column ${i + 1}`));
    if (cols.date < 0 || (cols.amount < 0 && (cols.quantity < 0 || cols.price < 0)) || cols.customer < 0) $('columns').open = true;
    let html = '';
    if (sheets.length > 1) html += `<div><label for="sheetPick">Sheet</label><select id="sheetPick">${sheets.map((s, i) => `<option value="${i}"${i === sheetAt ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select></div>`;
    const shown = cols.amount >= 0 ? FIELDS.slice(0, 5) : FIELDS;
    html += shown.map(([f, label]) => `<div><label for="col-${f}">${label}</label><select id="col-${f}" data-f="${f}"><option value="-1">${f === 'amount' ? 'Quantity × price for one' : f === 'date' ? 'Choose a column' : 'Not in my sheet'}</option>${heads.map((h, i) => `<option value="${i}"${cols[f] === i ? ' selected' : ''}>${esc(h)}</option>`).join('')}</select></div>`).join('');
    html += `<div id="orderBox"><label for="dateOrder">Dates are written as</label><select id="dateOrder"><option value="dmy"${order === 'dmy' ? ' selected' : ''}>Day, month, year</option><option value="mdy"${order === 'mdy' ? ' selected' : ''}>Month, day, year</option></select></div>`;
    $('columnFields').innerHTML = html;
  }

  // ---------- working it out ----------
  function work() {
    const bill = $('bill'), ready = cols.date >= 0 && (cols.amount >= 0 || (cols.quantity >= 0 && cols.price >= 0));
    last = null;
    if (!ready) {
      const need = cols.date < 0 ? 'the date of each sale' : 'the amount of each sale';
      $('quality').innerHTML = '';
      return noBill(`Which column has ${need}?`, 'Pick it under Your columns. A sheet needs at least a date and an amount on each row. A customer column adds the groups and the best customer list.');
    }
    const got = Calc.readSales(body(), cols, { order, today, dropCopies });
    drawQuality(got);
    if (!got.sales.length) return noBill('No sales could be read', 'None of the rows has both a date and an amount we can read. Check the columns you picked, and how the dates are written.');
    if (!got.sales.some(s => s.amount > 0)) return noBill('No sales above zero', 'Every amount in this column is zero or a refund. Check that you picked the right amount column.');
    const a = Calc.analyse(got.sales, { late: own.late, lost: own.lost, oneIn: Number($('oneIn').value) });
    last = a;
    $('late').value = a.late; $('lost').value = a.lost;
    $('resetRules').hidden = !own.late && !own.lost;
    if (view !== 'All' && !a.groups.find(g => g.name === view)?.count) view = 'All';
    bill.innerHTML = drawFinding(a) + drawSteps(a) + drawPeriods(a) + drawGroups(a) + drawProducts(a);
    drawPeople();
    bindMonths(a);
  }

  function noBill(title, text) {
    $('bill').innerHTML = `<div class="empty"><h2>${title}</h2><p>${text}</p><div class="example"><table><caption class="note" style="text-align:left;padding-bottom:6px">A sheet that works</caption><thead><tr><th>Date</th><th>Customer</th><th>Product</th><th class="n">Amount</th></tr></thead><tbody><tr><td>14/11/2026</td><td>Blue Lamp Cafe</td><td>Tea masala</td><td class="n">840</td></tr><tr><td>15/11/2026</td><td>Meera K.</td><td>Cloves</td><td class="n">260</td></tr></tbody></table></div></div>`;
  }

  function drawQuality({ sales, skipped, copies, noName }) {
    const list = [], s = skipped;
    if (s.date.length) list.push(`${many(s.date.length, 'row')} left out: no date we can read. Total lines often land here.`);
    if (s.amount.length) list.push(`${many(s.amount.length, 'row')} left out: no amount we can read.`);
    if (s.future.length) list.push(`${many(s.future.length, 'row')} left out: dated in the future.`);
    if (noName && cols.customer >= 0) list.push(`${many(noName, 'sale')} without a customer name. Counted in the totals, not in the groups.`);
    if (orderUnsure) list.push(`Dates like 03/04 could be read two ways. We read them as ${order === 'dmy' ? 'day, month' : 'month, day'}.`);
    if (copies) list.push(`${many(copies, 'row is an exact copy', 'rows are exact copies')} of another row. ${dropCopies ? 'Left out.' : 'Counted.'} <button class="link" id="copies">${dropCopies ? 'Count them' : 'Leave them out'}</button>`);
    $('quality').innerHTML = `<h3>What was read</h3><p class="note" style="margin-top:6px">${many(sales.length, 'row')} used.</p>${list.length ? `<ul class="note">${list.map(x => `<li>${x}</li>`).join('')}</ul>` : ''}`;
  }

  // ---------- the bill ----------
  function drawFinding(a) {
    const n = a.customers.length, risk = a.groups[3].count;
    let title;
    if (!n) title = `You sold ${money(a.total)}`;
    else if (n < 5 || a.topShare <= 0 || a.topShare > 1) title = `${many(n, 'customer')} bought ${money(a.named)}`;
    else title = `${count(a.topCount)} of your ${count(n)} customers bring in ${pct(a.topShare)} of sales`;
    const stamp = n ? `<div><div class="stamp hit"><b>${count(risk)}</b>${risk === 1 ? 'customer' : 'customers'}<br>slipping away</div></div>` : '';
    const facts = [['Sales', money(a.total)], ['Orders', count(a.orders)], ['Average order', money(a.averageOrder)]];
    if (a.refunds > 0) facts.push(['Refunds, already taken off', money(a.refunds)]);
    return `<div class="finding"><div><h2>${title}</h2><p class="note" style="margin-top:8px">${a.first === a.last ? day(a.first) : `${day(a.first)} to ${day(a.last)}`}</p></div>${stamp}</div>
      <dl class="facts">${facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`;
  }

  function drawSteps(a) {
    const k = $('oneIn').value;
    const could = s => `If 1 in ${k} buys once more at their usual order size, that's about <b>${money(s.worth)}</b>.`;
    const say = {
      names: s => ['Write down who buys', `${pct(s.share)} of your sales have no customer name, so nobody can follow up. Ask for a name or phone number on each bill, starting this week.`, ''],
      winback: s => [`Win back ${s.list.length === 1 ? 'the customer' : `the ${count(s.list.length)} customers`} slipping away`, `Start with ${names(s.list)}. Together they have spent ${money(s.spent)}, and none has bought in the last ${count(a.late)} days. Call or message each one and ask what they need.`, could(s)],
      falling: s => [`Find out why ${esc(s.product.name)} is falling`, `It sold ${money(s.product.recent)} in the last 90 days, down ${pct(s.drop)} from ${money(s.product.before)} in the 90 days before. Check stock, price and season first, then ask two regular buyers.`, `Getting it back to its earlier level would add about <b>${money(s.worth)}</b> every 90 days.`],
      second: s => [`Get a second order from ${s.list.length === 1 ? '1 new customer' : `${count(s.list.length)} new customers`}`, `${names(s.list)} bought once in the last ${count(a.late)} days. Thank them and suggest one thing that goes with what they bought.`, could(s)],
      topfive: s => ['Look after your top five', `${names(s.list, 5)} bring in ${pct(s.share)} of named sales. Speak to each one this month, because losing one would hurt.`, ''],
      refunds: s => ['Bring refunds down', `${pct(s.share)} of what you sold was refunded. List the last ten refunds and the reason for each, then fix the most common one.`, `Refunds came to <b>${money(s.worth)}</b> in this sheet.`],
      lost: s => ['Try the lost customers once', `Send one message to the ${count(s.list.length)} who spent the most: ${names(s.list)}. If they stay quiet, spend your time elsewhere.`, could(s)],
      bigger: s => ['Make each order a little bigger', `Your average order is ${money(a.averageOrder)}. Offer a pack or an add-on next to your best seller.`, `Orders 5% bigger would have added <b>${money(s.worth)}</b> over this sheet.`],
      thank: s => ['Thank your best customer', `${names(s.list)} has spent more than anyone else. Ask what they would like you to stock next.`, ''],
      repeat: () => ['Check again next month', 'Add another month of sales and compare. A longer sheet gives a clearer picture.', ''],
    };
    return `<div class="part"><h2>Do these three things next</h2><ol class="steps">${a.steps.map(s => { const [t, p, w] = say[s.kind](s); return `<li><div><h3>${t}</h3><p>${p}</p>${w ? `<p class="note">${w}</p>` : ''}</div></li>`; }).join('')}</ol></div>`;
  }

  function drawPeriods(a) {
    const { unit, list, lastIsPart } = a.periods, top = Math.max(...list.map(p => p.total), 0);
    const full = lastIsPart && list.length > 1 ? list.slice(0, -1) : list;
    const best = full.reduce((m, p) => (p.total > m.total ? p : m), full[0]);
    const title = list.length < 2 ? `Sales in one ${unit}` : unit === 'week' ? `Your best week began on ${periodName(best, unit)}` : `${periodName(best, unit, true)} was your best ${unit}`;
    return `<div class="part"><h2>${title}</h2><p class="readout" id="readout"></p>
      <div class="months" id="months" role="img" aria-label="Sales for each ${unit}. ${esc(title)}, with ${esc(money(best.total))}.">${list.map((p, i) => `<i style="--h:${top > 0 ? Math.max(0, p.total) / top * 100 : 0}%;--min:${p.total > 0 ? '2px' : '0'}"${lastIsPart && i === list.length - 1 ? ' class="part-month"' : ''}></i>`).join('')}</div>
      <div class="axis"><span>${periodName(list[0], unit)}</span>${list.length > 1 ? `<span>${periodName(list[list.length - 1], unit)}${lastIsPart ? ' so far' : ''}</span>` : ''}</div>
      <details><summary>See every ${unit}</summary><table><thead><tr><th>${unit[0].toUpperCase() + unit.slice(1)}</th><th class="n">Sales</th></tr></thead><tbody>${list.map((p, i) => `<tr><td>${periodName(p, unit, true)}${lastIsPart && i === list.length - 1 ? ', so far' : ''}</td><td class="n">${money(p.total)}</td></tr>`).join('')}</tbody></table></details></div>`;
  }

  function bindMonths(a) {
    const box = $('months'), out = $('readout'), { unit, list, lastIsPart } = a.periods;
    if (!box) return;
    const tell = i => { out.textContent = `${periodName(list[i], unit, true)}${lastIsPart && i === list.length - 1 ? ' so far' : ''}: ${money(list[i].total)}`; };
    const best = list.reduce((m, p, i) => (p.total > list[m].total ? i : m), 0);
    const rest = () => { box.classList.remove('pick'); box.querySelector('.on')?.classList.remove('on'); tell(best); };
    const at = e => {
      const r = box.getBoundingClientRect(), i = Math.min(list.length - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * list.length)));
      box.querySelector('.on')?.classList.remove('on');
      box.children[i].classList.add('on'); box.classList.add('pick'); tell(i);
    };
    box.addEventListener('pointermove', at); box.addEventListener('pointerdown', at);
    box.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') rest(); });
    rest();
  }

  function drawGroups(a) {
    if (!a.customers.length) return `<div class="part"><h2>Add a customer column to see your groups</h2><p>With a customer name, phone or email on each row, you get your best customers and the ones slipping away.</p></div>`;
    const top = Math.max(...a.groups.map(g => g.spent), 1);
    const hint = { ...HINT, 'At-Risk': `No purchase for more than ${count(a.late)} days`, Lost: `No purchase for more than ${count(a.lost)} days` };
    const wait = own.late || own.lost ? '' : a.gap === null ? 'Nobody has bought twice yet, so we start at 60 days.' : `Your repeat customers usually buy again after ${many(Math.round(a.gap), 'day')}, so more than ${count(a.late)} days is late.`;
    return `<div class="part"><h2>Who buys, and who has gone quiet</h2><p>${wait} Tap a group to list its customers.</p>
      <div class="groups">${a.groups.map(g => `<button data-g="${g.name}" aria-pressed="false"${g.name === 'At-Risk' ? ' class="risk"' : ''}${g.count ? '' : ' disabled'}><b>${g.name}</b><span class="bar"><i style="--w:${Math.max(0, g.spent) / top * 100}%"></i></span><span class="n">${money(g.spent)}</span><small>${many(g.count, 'customer')}. ${hint[g.name]}.</small></button>`).join('')}</div>
      <div id="people"></div></div>`;
  }

  function drawPeople() {
    const box = $('people');
    if (!box) return;
    const list = view === 'All' ? last.customers : last.groups.find(g => g.name === view).list;
    const shown = showAll ? list.slice(0, 500) : list.slice(0, 10);
    document.querySelectorAll('.groups button').forEach(b => b.setAttribute('aria-pressed', b.dataset.g === view));
    box.innerHTML = `<div class="listhead"><h3>${view === 'All' ? 'Your best customers' : `${view} customers, biggest first`}</h3>${view === 'All' ? '' : '<button class="link" data-g="All">Show everyone</button>'}</div>
      <table class="people"><thead><tr><th>Customer</th><th class="n">Orders</th><th class="n">Spent</th></tr></thead><tbody>${shown.map(c => `<tr><td>${esc(c.name)}<small>${c.group}, last order <span class="date">${day(c.last)}</span></small></td><td class="n">${count(c.orders)}</td><td class="n">${money(c.spent)}</td></tr>`).join('')}</tbody></table>
      <div class="listhead" style="margin-top:8px">${list.length > 10 ? `<button class="link" id="more">${showAll ? 'Show the top 10' : list.length > 500 ? 'Show the top 500' : `Show all ${count(list.length)}`}</button>` : '<span></span>'}<button class="link" id="copyNames">Copy ${list.length === 1 ? 'this name' : `these ${count(list.length)} names`}</button></div><p class="note" id="copied" role="status"></p>`;
  }

  function drawProducts(a) {
    if (!a.products.length) return '';
    const list = a.products.slice(0, 8), top = Math.max(list[0].total, 1);
    return `<div class="part"><h2>${esc(list[0].name)} is your best seller</h2><ul class="bars">${list.map(p => `<li><span>${esc(p.name)}</span><span class="bar"><i style="--w:${Math.max(0, p.total) / top * 100}%"></i></span><span class="n">${money(p.total)}</span></li>`).join('')}</ul>${a.products.length > 8 ? `<p class="note">The top 8 of ${count(a.products.length)} products.</p>` : ''}</div>`;
  }

  // ---------- what the visitor does ----------
  async function take(file) {
    if (!file) return;
    $('problem').hidden = true;
    $('bill').setAttribute('aria-busy', 'true');
    $('sheetNote').textContent = `Reading ${file.name}`;
    await new Promise(r => setTimeout(r, 30)); // lets the line above show before a big file is read
    try {
      open(await ReadFile.read(file), false);
    } catch (e) {
      $('problem').textContent = e instanceof ReadFile.FileProblem ? e.message : 'This file could not be read. Save it as CSV and try again.';
      $('problem').hidden = false;
      $('sheetNote').textContent = isSample ? 'Made-up sales, so you can see how it works.' : 'This is your own sheet.';
    }
    $('bill').setAttribute('aria-busy', 'false');
    $('file').value = '';
  }

  function openSample() {
    $('currency').value = 'INR';
    open([{ name: 'Sample spice shop', rows: ReadFile.parseText(SAMPLE_SALES) }], true);
  }

  $('file').addEventListener('change', e => take(e.target.files[0]));
  $('useSample').addEventListener('click', openSample);
  const drop = $('drop');
  addEventListener('dragover', e => { e.preventDefault(); drop.classList.add('over'); });
  addEventListener('dragleave', e => { if (!e.relatedTarget) drop.classList.remove('over'); });
  addEventListener('drop', e => { e.preventDefault(); drop.classList.remove('over'); take(e.dataTransfer?.files[0]); });

  $('columnFields').addEventListener('change', e => {
    const t = e.target;
    if (t.id === 'sheetPick') { sheetAt = Number(t.value); own = {}; return pickSheet(); }
    if (t.id === 'dateOrder') { order = t.value; return work(); }
    cols[t.dataset.f] = Number(t.value);
    if (t.dataset.f === 'date') settleDates();
    drawColumns(); work();
    $(t.id)?.focus();
  });
  for (const id of ['late', 'lost']) $(id).addEventListener('change', e => {
    const n = Math.round(Number(e.target.value));
    if (e.target.value === '' || !(n >= 1)) delete own[id]; else own[id] = Math.min(n, id === 'late' ? 3650 : 7300);
    if (own.lost && own.lost <= (own.late || last?.late || 0)) own.lost = (own.late || last.late) + 1;
    work();
  });
  $('resetRules').addEventListener('click', () => { own = {}; work(); $('late').focus(); });
  $('oneIn').addEventListener('change', work);
  $('currency').addEventListener('change', work);
  $('quality').addEventListener('click', e => { if (e.target.id === 'copies') { dropCopies = !dropCopies; work(); $('copies')?.focus(); } });
  $('bill').addEventListener('click', async e => {
    const g = e.target.closest('[data-g]');
    if (g) { view = view === g.dataset.g ? 'All' : g.dataset.g; showAll = false; return drawPeople(); }
    if (e.target.id === 'more') { showAll = !showAll; drawPeople(); $('more')?.focus({ preventScroll: true }); }
    if (e.target.id === 'copyNames') {
      const list = view === 'All' ? last.customers : last.groups.find(x => x.name === view).list;
      try { await navigator.clipboard.writeText(list.map(c => c.name).join('\n')); $('copied').textContent = 'Copied, one name on each line.'; }
      catch { $('copied').textContent = 'Your browser blocked copying. Select the names in the table instead.'; }
    }
  });

  // On a phone the answer comes first, so the rules start folded.
  if (globalThis.matchMedia?.('(max-width: 860px)').matches) $('settings').open = false;
  openSample();
}
