import { capacity, fixed, totals, operating } from './batch-state.js';
const text = (x, y, str, color = '#edf7fa', size = 21, align = 'middle') =>
  `<text x="${x}" y="${y}" text-anchor="${align}" fill="${color}" font-size="${size}">${str}</text>`;
const gold = '#ffca67',
  mint = '#66f4ca',
  white = '#ecf6fb';
export function chart(s, t) {
  const r = totals(s);
  const rs = t('Rs ', 'රු ');
  let body = '';
  if (!operating(s)) {
    const values = [
      [t('Setup', 'ආරම්භය'), rs + fixed],
      [t('Cost / tray', 'ඒකක වැය'), rs + s.cost],
      [t('Price / tray', 'ඒකක මිල'), rs + s.price],
    ];
    body = text(320, 59, t('Order sheet', 'ඇණවුම් පත්‍රය'), white, 29);
    values.forEach(([label, value], i) => {
      body +=
        `<rect x="21" y="${93 + i * 78}" width="598" height="71" rx="9" fill="#223f47"/>` +
        text(47, 139 + i * 78, label, white, 26, 'start') +
        text(587, 139 + i * 78, value, i === 2 ? mint : gold, 30, 'end');
    });
    body += text(
      320,
      382,
      t('Trays sold', 'විකුණුම්') + '   ' + s.sold + ' / ' + capacity,
      white,
      24,
    );
  } else {
    const ceil = Math.ceil(Math.max(fixed + s.cost * capacity, s.price * capacity) / 4000) * 4000;
    const x = (n) => 96 + 25 * n,
      y = (n) => 337 - (n * 260) / ceil;
    const line = (x1, y1, x2, y2, col, w = 2, dash = '') =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
    body +=
      text(90, 37, t('Revenue', 'ආදායම'), mint, 23, 'start') +
      text(381, 37, t('Total cost', 'මුළු පිරිවැය'), gold, 23, 'start');
    body += line(38, 29, 77, 29, mint, 6) + line(321, 29, 369, 29, gold, 5, '10 6');
    for (let i = 0; i <= 4; i++) {
      const v = (i * ceil) / 4;
      body +=
        line(x(0), y(v), x(20), y(v), '#405860', 1.5) + text(81, y(v) + 7, v, '#daebee', 20, 'end');
      const n = i * 5;
      body += line(x(n), y(0), x(n), y(ceil), '#405860', 1.5) + text(x(n), 368, n);
    }
    body += text(52, 65, rs) + text(343, 408, t('Trays sold', 'විකුණූ තැටි'), white, 22);
    if (r.unit > 0 && r.needed <= capacity) {
      const n = fixed / r.unit;
      body += `<circle cx="${x(n)}" cy="${y(n * s.price)}" r="12" fill="none" stroke="white" stroke-width="2"/>`;
    }
    body +=
      line(x(0), y(0), x(20), y(s.price * 20), mint, 4) +
      line(x(0), y(fixed), x(20), y(fixed + 20 * s.cost), gold, 4, '13 6');
    body += line(x(s.sold), y(0), x(s.sold), y(ceil), white, 2, '5 4');
    for (const [value, color] of [
      [r.total, gold],
      [r.revenue, mint],
    ])
      body += `<circle cx="${x(s.sold)}" cy="${y(value)}" r="7" fill="${color}" stroke="#0c292f" stroke-width="2"/>`;
  }
  return `<svg viewBox="0 0 640 425" role="img" aria-label="${t('Tray sales and costs', 'තැටි අලෙවිය හා පිරිවැය')}">${body}</svg>`;
}
export function costRows(s, t) {
  const r = totals(s);
  return [
    [t('Trays sold', 'විකුණූ තැටි'), s.sold],
    [t('Sale price per tray', 'ඒකක මිල'), s.price],
    [t('Variable cost per tray', 'ඒකක විචල්‍ය වැය'), s.cost],
    [t('Contribution per tray', 'ඒකක දායකය'), r.unit],
    [t('Fixed setup', 'ස්ථාවර වැය'), fixed],
    [t('Variable cost', 'විචල්‍ය වැය'), r.variable],
    [t('Total cost', 'මුළු පිරිවැය'), r.total],
    [t('Revenue', 'ආදායම'), r.revenue],
    [t('Balance', 'ශේෂය'), r.balance],
    [
      t('Sales to cover setup', 'ස්ථාවර වැය පියවන තැටි ගණන'),
      r.needed ?? t('Unreachable', 'පියවිය නොහැක'),
    ],
  ];
}
export function downloadSheet(s, t) {
  const heading = t('Sisu • Tray pricing', 'Sisu • නිෂ්පාදන පිරිවැය');
  const title = t('Classroom example · Amounts in Rs', 'පන්තිකාමර ආදර්ශය · වටිනාකම් රුපියල් වලින්');
  const rows = costRows(s, t)
    .map(([name, value]) => '<tr><th>' + name + '</th><td>' + value + '</td></tr>')
    .join('');
  const html = `<!doctype html><html lang="${t('en', 'si')}"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading}</title>
 <style>body{margin:6vh auto;padding:0 20px;max-width:640px;font:16px/1.6 system-ui;color:#15313a}table{border-collapse:collapse;width:100%}td,th{border-bottom:1px solid #ccdedd;text-align:left;padding:10px}td{text-align:right;font-variant-numeric:tabular-nums}h1,b{color:#06665b}b{display:block;margin-top:28px}</style>
 <body>ET / S10 &nbsp; · &nbsp; SISU LEARNVERSE<h1>${heading}</h1><p>${title}</p><table>${rows}</table>
 <b>${s.sold} × (${s.price} − ${s.cost}) − ${fixed} = ${totals(s).balance}</b></body></html>`;
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  a.download = 'Sisu-S10-' + s.sold + '.html';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}
