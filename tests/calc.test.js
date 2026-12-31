// Run: node --test tests/*.js      (no packages needed)
const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const Calc = require('../calc.js'), ReadFile = require('../read-file.js');
const D = (y, m, d) => Calc.dayNumber(y, m, d);

test('reads dates the way people write them', () => {
  const day = D(2026, 1, 25);
  for (const s of ['25/01/2026', '25-1-26', '25.01.2026 14:30', '2026-01-25', '2026-01-25T09:00:00Z', '20260125', '25 Jan 2026', '25-Jan-26', 'Jan 25, 2026', 'Sunday, 25 January 2026', '46047']) assert.equal(Calc.parseDate(s), day, s);
  assert.equal(Calc.parseDate('01/25/2026', 'mdy'), day);
  for (const s of ['', 'Total', '31/02/2026', '2026-13-01', '12', 'soon']) assert.equal(Calc.parseDate(s), null, s);
});

test('reads amounts with symbols, commas and refunds', () => {
  const cases = { '₹1,23,456.50': 123456.5, 'Rs. 500/-': 500, 'AED 1,000': 1000, '(200)': -200, '-₹50': -50, '50-': -50, '1.234,50': 1234.5, '12,50': 12.5, '1,234': 1234, '1e3': 1000, '0': 0 };
  for (const [s, n] of Object.entries(cases)) assert.equal(Calc.parseAmount(s), n, s);
  for (const s of ['', 'free', '12 boxes', '--5']) assert.equal(Calc.parseAmount(s), null, s);
});

test('a day above 12 settles the date order', () => {
  assert.deepEqual(Calc.findDateOrder(['03/04/2026', '25/04/2026']), { order: 'dmy', unsure: false });
  assert.deepEqual(Calc.findDateOrder(['03/04/2026', '04/25/2026']), { order: 'mdy', unsure: false });
  assert.deepEqual(Calc.findDateOrder(['03/04/2026']), { order: 'dmy', unsure: true });
});

test('matches common column names', () => {
  const c = Calc.guessColumns(['Invoice No', 'Bill Date', 'Party Name', 'Item Name', 'Qty', 'Rate', 'GST Amount', 'Total Amount']);
  assert.deepEqual(c, { date: 1, amount: 7, customer: 2, product: 3, order: 0, quantity: 4, price: 5 });
});

test('puts customers in the right group', () => {
  // The last sale is day 200. Late after 30 days, lost after 60.
  const rows = [['Champ', 100, 900], ['Champ', 150, 900], ['Champ', 200, 900], ['Loyal', 180, 10], ['Loyal', 170, 10], ['Newbie', 199, 5], ['Edge', 170, 5], ['Risky', 169, 50], ['Risky', 141, 50], ['Gone', 139, 99], ['Refund only', 199, -20]];
  const a = Calc.analyse(rows.map(([customer, day, amount]) => ({ customer, day: D(2026, 1, 1) + day, amount, product: '', order: '' })), { late: 30, lost: 60 });
  assert.deepEqual(Object.fromEntries(a.customers.map(c => [c.name, c.group])), { Champ: 'Champions', Loyal: 'Loyal', Newbie: 'New', Edge: 'New', Risky: 'At-Risk', Gone: 'Lost' });
});

test('the sample adds up', () => {
  const rows = ReadFile.parseText(fs.readFileSync(path.join(__dirname, '../sample/sample-sales.csv'), 'utf8'));
  const a = Calc.analyse(Calc.readSales(rows.slice(1), Calc.guessColumns(rows[0])).sales);
  assert.equal(a.total, rows.slice(1).reduce((t, r) => t + Number(r[6]), 0));
  assert.equal(a.periods.list.reduce((t, p) => t + p.total, 0), a.total);
  assert.equal(a.groups.reduce((t, g) => t + g.count, 0), a.customers.length);
  assert.equal(a.steps.length, 3);
});
