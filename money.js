// Shows money the way each currency's readers expect, such as ₹1,23,456 and $123,456.
const Money = (() => {
  const SIGN = { INR: '₹', AED: 'AED ', USD: '$', GBP: '£', EUR: '€', '': '' };
  function show(n, code) {
    if (!isFinite(n)) return 'too big to show';
    const minus = n < 0 && Math.abs(n) >= 0.005 ? '-' : '', a = Math.abs(n), sign = SIGN[code] ?? '';
    const locale = code === 'INR' ? 'en-IN' : 'en-US';
    if (a >= 1e15) return minus + sign + a.toExponential(2).replace('e+', ' x 10^');
    if (code === 'INR' && a >= 1e7) return minus + sign + (a / 1e7).toLocaleString(locale, { maximumFractionDigits: 2 }) + ' crore';
    if (a >= 1e9) return minus + sign + (a / 1e9).toLocaleString(locale, { maximumFractionDigits: 2 }) + ' billion';
    const digits = a < 100 && Math.abs(a - Math.round(a)) >= 0.005 ? 2 : 0;
    return minus + sign + a.toLocaleString(locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
  }
  return { show };
})();
if (typeof module !== 'undefined') module.exports = Money;
