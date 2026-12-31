// Makes the made-up sample: a small spice shop that sells to homes and cafes.
// Run: node sample/make-sample.js   (always gives the same file)
const fs = require('fs'), path = require('path');
let seed = 20261130;
const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
const between = (a, b) => a + rand() * (b - a);
const pick = list => list[Math.floor(rand() * list.length)];

const products = [
  ['Cardamom 100 g', 420, 5], ['Black pepper 250 g', 310, 5], ['Turmeric 500 g', 180, 4], ['Garam masala 200 g', 240, 6],
  ['Cinnamon sticks 100 g', 160, 3], ['Cloves 100 g', 260, 2], ['Tea masala 150 g', 210, 4], ['Gift box, 6 spices', 890, 2],
];
const cafes = ['Blue Lamp Cafe', 'Corner Table', 'Tidewater Kitchen', 'Little Oven Bakery', 'Rain Tree Restaurant', 'Six Spoons', 'The Lunch Room', 'Paper Boat Cafe', 'Old Pier Diner', 'Sunday Bakehouse'];
const firsts = ['Anjali', 'Rahul', 'Fathima', 'Joseph', 'Meera', 'Arjun', 'Nisha', 'Vivek', 'Sara', 'Dev', 'Priya', 'Imran', 'Leena', 'Tom', 'Asha', 'Kiran', 'Reena', 'Sameer', 'Divya', 'Naveen', 'Zara', 'Manoj', 'Hiba', 'Ravi', 'Tara', 'Ajay'];
const lasts = ['K.', 'M.', 'P.', 'S.', 'T.', 'V.', 'N.', 'R.'];
const start = Date.UTC(2025, 9, 1) / 864e5, end = Date.UTC(2026, 10, 30) / 864e5;

const people = [], names = new Set();
while (people.length < 74) {
  const name = pick(firsts) + ' ' + pick(lasts);
  if (names.has(name)) continue;
  names.add(name);
  people.push({ name, cafe: false });
}
const buyers = [...cafes.map(name => ({ name, cafe: true })), ...people];
const lines = [];
buyers.forEach((b, i) => {
  // from, until and gap decide who ends up loyal, new, at risk or lost
  let from = start + between(0, 60), until = end, gap = b.cafe ? between(11, 22) : between(24, 48);
  if (b.cafe && i >= 6 && i < 8) until = end - between(75, 100);          // two cafes that went quiet
  if (!b.cafe) {
    const kind = rand();
    if (kind < 0.22) { from = i % 3 ? end - between(2, 55) : between(start, end); until = from; } // bought once
    else if (kind < 0.40) until = end - between(68, 115);                  // slipping away
    else if (kind < 0.52) until = end - between(170, 330);                 // gone
    else from = start + between(0, 260);
  }
  for (let day = from; day <= until; day += gap * between(0.6, 1.4)) {
    const d = Math.floor(day), date = new Date(d * 864e5), month = date.getUTCMonth(), late = d > end - 90;
    if (d > end) break;
    const weights = products.map(([n, , w]) => (n.startsWith('Gift') ? (month === 11 ? 8 : 1.4) : n.startsWith('Tea') && late ? 0.9 : w));
    const count = 1 + Math.floor(rand() * (b.cafe ? 3 : 2.3)), chosen = new Set();
    while (chosen.size < count) {
      let r = rand() * weights.reduce((a, c) => a + c, 0), k = 0;
      while ((r -= weights[k]) > 0) k++;
      chosen.add(k);
    }
    for (const k of chosen) lines.push({ d, name: b.name, product: products[k][0], price: products[k][1], qty: b.cafe ? 2 + Math.floor(rand() * 6) : 1 + Math.floor(rand() * 2) });
  }
});
for (let i = 0; i < 14; i++) { const p = pick(products); lines.push({ d: Math.floor(between(start, end)), name: '', product: p[0], price: p[1], qty: 1 }); } // counter sales with no name
lines.sort((a, b) => a.d - b.d || a.name.localeCompare(b.name));

const pad = n => String(n).padStart(2, '0');
let invoice = 1000, last = '';
const csv = ['Invoice No,Date,Customer,Product,Quantity,Unit Price,Amount'].concat(lines.map((l, i) => {
  const who = l.name ? l.d + l.name : 'counter' + i;
  if (who !== last) { invoice++; last = who; }
  const t = new Date(l.d * 864e5), q = s => (/[",]/.test(s) ? `"${s}"` : s);
  return [invoice, `${pad(t.getUTCDate())}/${pad(t.getUTCMonth() + 1)}/${t.getUTCFullYear()}`, q(l.name), q(l.product), l.qty, l.price, l.qty * l.price].join(',');
})).join('\n') + '\n';
fs.writeFileSync(path.join(__dirname, 'sample-sales.csv'), csv);
fs.writeFileSync(path.join(__dirname, 'sample-sales.js'), '// The same rows as sample-sales.csv, so the page can open without fetching anything.\nconst SAMPLE_SALES = `' + csv + '`;\n');
console.log(lines.length + ' rows, ' + buyers.length + ' customers');
