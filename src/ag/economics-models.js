import { town } from '../sft/campus.js';
import { produceBench, blend } from './produce-bench.js';
import {
  ink,
  steel,
  earth,
  soil,
  grass,
  pine,
  lime,
  gold,
  sky,
  water,
  leaf,
  teal,
  white,
  red,
} from './field.js';
import { economicsCourse, jobs } from './economics.js';
const lessons = economicsCourse((a) => a),
  mint = '71e3bc',
  orange = 'ed8630',
  cream = 'ffefd3',
  plum = '734da1';
const text = (s, t) => {
  const [a, b = a] = s.split('~');
  return t(a, b);
};
const yields = [0, 10, 18, 23, 25];
const fmt = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
export function market(p, loss = 0) {
  const demand = 500 - 2 * p,
    supply = 50 + p - loss;
  return { demand, supply, gap: demand - supply };
}
export function packs(q) {
  const revenue = 150 * q,
    cost = 6000 + 100 * q;
  return { revenue, cost, profit: revenue - cost };
}
export function harvest(units) {
  const kg = yields[units],
    sales = 100 * kg,
    expense = 400 * units;
  return { units, kg, sales, expense, net: sales - expense };
}
// Use the same state for the bench, readings and graph at every scrub position.
function state(id, n, v, p) {
  const q = lessons[id].steps[n],
    d = q.dial;
  const value = d ? d.start + Math.round(((v - d.start) * p) / d.step) * d.step : v;
  const k = d ? (value - d.start) / (d.max - d.start) : v === q.answer ? p : 0;
  const s = { n, value, k };
  if (id === 'marketCurves' || id === 'priceGap') {
    const price = id === 'priceGap' ? [value, 120, 180][n] : n === 2 ? 150 : value;
    const loss = id === 'marketCurves' ? (n === 2 ? Math.round(60 * k) : n === 3 ? 60 : 0) : 0;
    Object.assign(s, { price, loss }, market(price, loss));
  }
  if (id === 'inputReturn') {
    // Interpolate adjacent observed totals in a demonstration. Play uses whole input units.
    const from = n === 3 ? 3 : n + 1;
    const units = from + p;
    const kg = yields[from] + p * (yields[from + 1] - yields[from]);
    Object.assign(
      s,
      n === 2
        ? harvest(value)
        : { units, kg, sales: Math.round(100 * kg), expense: Math.round(400 * units) },
    );
  }
  if (id === 'fruitPacks') Object.assign(s, packs(n === 2 ? value : n === 3 ? 160 : 0));
  return s;
}
function plinth(b, x, w, c, lit = 0) {
  b.box(x, 0.345, 0, w, 0.164, 2.39, ink);
  b.box(x, 0.457, 0, w - 0.045, 0.072, 2.34, blend(c, mint, lit));
  b.box(x, 0.438, 1.199, w * 0.72, 0.064, 0.03, blend(c, mint, lit));
}
function coins(b, x, z, h, c = gold) {
  b.tube(x, 0.588, z, 0.59, 0.085, ink);
  if (h <= 0) return;
  b.tube(x, 0.583 + h / 2, z, 0.48, h, c);
  for (let i = 0.095; i < h; i += 0.128) b.tube(x, 0.583 + i, z, 0.493, 0.018, 'aa5f20');
  b.tube(x, 0.587 + h, z, 0.43, 0.018, 'ffe293');
}
function bar(b, x, z, w, h, c) {
  if (h > 0) b.box(x, 0.498 + h / 2, z, w, h, 0.36, c);
}
function meter(b, k, c = gold) {
  b.box(0, 0.552, 1.235, 5.51, 0.11, 0.162, ink);
  if (k > 0) b.box(-2.68 + 2.68 * k, 0.617, 1.235, 5.36 * k, 0.044, 0.134, c);
}
function plant(b, x, z, i, h) {
  b.tube(x, 0.519 + h / 2, z, 0.042, h, pine);
  for (let j = 0; j < 4; j++) {
    const a = j * 1.52;
    b.box(
      x + 0.115 * Math.cos(a),
      0.602 + (h * (j + 1)) / 5,
      z - 0.115 * Math.sin(a),
      0.331,
      0.046,
      0.114,
      j % 2 ? leaf : lime,
      -1,
      0.49,
      a,
    );
  }
  if (i === 0) {
    for (const side of [-1, 1])
      b.tube(x + side * 0.087, 0.53 + h * 0.77, z + 0.083, 0.18, 0.164, red, 0.764);
  } else if (i === 1) {
    for (let j = 0; j < 2; j++) b.tube(x + 0.087 * j, 0.48 + h, z + 0.11, 0.062, 0.3, leaf, 0.55);
  } else {
    b.tube(x + 0.063, 0.48 + h * 0.83, z + 0.068, 0.137, 0.381, gold, 0.74);
    b.tube(x, 0.59 + h, z, 0.08, 0.184, 'ffdd81', 0.1);
  }
}
function crops(b, { n, k, value }, tag) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.939;
    const chosen = n < 2 && i === value ? k : 0;
    plinth(b, x, 1.81, grass, chosen);
    b.box(x, 0.54, -0.117, 1.65, 0.09, 1.805, soil);
    for (let j = 0; j < 3; j++) {
      b.box(x - 0.426, 0.595, -0.64 + j * 0.527, 0.732, 0.105, 0.38, earth);
      plant(b, x - 0.426, -0.64 + j * 0.527, i, [0.68, 0.533, 1.052][i] + 0.21 * chosen);
    }
    coins(b, x + 0.386, 0.104, [60, 45, 35][i] * 0.024);
    if (n < 2) tag(x, 0.58, 1.145, 'ABC'[i]);
  }
  if (n === 2) meter(b, k);
  if (n === 3) {
    b.box(0, 0.549, 1.036, 5.37, 0.111, 0.114, water);
    b.tube(0, 0.785, 1.036, 0.611, 0.431, teal);
    b.tube(0, 1.018, 1.036, 0.547, 0.077, steel);
    b.box(0, 1.138, 1.036, 0.755, 0.083, 0.188, ink, -1, 0, k * Math.PI);
    b.box(-2.685, 0.62 + 0.42 * k, 1.036, 0.122, 0.12 + 0.84 * k, 0.118, sky);
  }
}
function stall(b, x, z, w, c) {
  const top = 1.726;
  for (const side of [-1, 1])
    b.box(x + side * w * 0.427, 1.116, z - 0.24, 0.084, 1.226, 0.085, soil);
  for (let j = 0; j < 7; j++) {
    const dx = x + ((j - 3) * w) / 7,
      hue = j % 2 ? white : c;
    b.box(dx, top, z, w / 7 + 0.003, 0.115, 0.959, hue);
    b.box(dx, top - 0.121, z + 0.465, w / 7, 0.213, 0.074, hue);
  }
  b.box(x, 0.73, z, w * 0.896, 0.482, 0.654, earth);
  b.box(x, 0.981, z, w * 0.961, 0.092, 0.746, cream);
  for (let j = 0; j < 4; j++)
    b.tube(x + (j - 1.5) * w * 0.189, 1.133, z + 0.131, 0.234, 0.218, j % 2 ? orange : red, 0.84);
}
function stalls(b, { n, k, demand, supply }, balance) {
  const colors = [teal, orange];
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.445 : -1.445,
      yieldKg = i ? supply : demand;
    plinth(b, x, 2.78, cream);
    if (!balance) stall(b, x, -0.572, 1.83, colors[i]);
    else {
      // Warehouse shelving on each side of the market scale.
      b.box(x, 0.845, -0.59, 1.88, 0.704, 0.811, colors[i]);
      b.box(x, 0.842, -0.167, 1.197, 0.671, 0.051, ink);
      for (let j = 0; j < 4; j++) b.box(x, 0.655 + j * 0.12, -0.127, 1.052, 0.077, 0.053, steel);
      for (const side of [-1, 1])
        b.box(x + side * 0.544, 1.381, -0.59, 1.256, 0.113, 1.069, soil, -1, -side * 0.382);
    }
    const height = yieldKg * 0.0038;
    b.box(x, 0.55, 0.602, 1.887, 0.113, 0.585, ink);
    b.box(x, 0.607 + height / 2, 0.602, 1.73, height, 0.478, colors[i]);
    for (let h = 0.19; h < height; h += 0.19)
      b.box(x, 0.609 + h, 0.602, 1.747, 0.024, 0.486, white);
    b.box(x, 0.628 + height, 0.602, 1.796, 0.047, 0.524, colors[i]);
  }
  if (balance && n > 0) meter(b, k, n === 1 ? teal : orange);
}
// Cost columns have the same rupees-per-unit scale. Gold is fixed rent.
function costs(b, { n, k }) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.458 : -1.458;
    plinth(b, x, 2.807, 'bbd2c6');
    const vc = [28, 36][i] * (n === 3 ? 1 - k : 1);
    bar(b, x + 0.49, -0.481, 0.949, 0.42, gold);
    if (vc > 0) b.box(x + 0.49, 0.918 + vc * 0.0175, -0.481, 0.949, vc * 0.035, 0.36, teal);
    for (let j = 0; j < (i ? 6 : 4); j++) {
      const h = 1 - (n === 3 ? k : 0);
      if (h > 0) {
        const dx = x - 0.728 + (j % 2) * 0.558,
          z = -0.71 + Math.floor(j / 2) * 0.657;
        b.tube(dx, 0.502 + 0.288 * h, z, 0.535, 0.57 * h, 'd69554', 0.85);
        b.tube(dx, 0.502 + 0.572 * h, z, 0.45, 0.074 * h, soil, 0.53);
        b.tube(dx, 0.502 + 0.646 * h, z, 0.238, 0.075 * h, cream, 1.32);
      }
    }
    if (n === 3) b.box(x + 0.49, 0.965, -0.481, 1, 0.081, 0.433, blend(gold, mint, k));
  }
  if (n < 3) meter(b, k);
}
function inputs(b, { n, k, units: u, sales, expense }) {
  plinth(b, -1.507, 2.802, grass);
  plinth(b, 1.403, 2.824, cream);
  for (let i = 0; i < 4; i++) {
    const x = -2.47 + i * 0.64;
    const h = Math.max(0, Math.min(1, u - i));
    b.box(x, 0.551, 0, 0.546, 0.115, 1.882, soil);
    if (h > 0) for (let j = 0; j < 2; j++) plant(b, x, -0.433 + j * 0.654, 0, 0.975 * h);
  }
  // Compare revenue and input cost on one vertical scale.
  for (const [i, amount] of [sales, expense].entries()) {
    const x = 0.754 + i * 1.251;
    b.box(x, 0.519, 0, 1.11, 0.049, 0.959, ink);
    bar(b, x, 0, 0.825, amount * 0.00066, i ? orange : teal);
  }
  if (n < 2) meter(b, k);
}
function packing(b, { n, k, value }, tag) {
  plinth(b, -1.947, 1.822, grass);
  plinth(b, 0, 1.822, steel);
  plinth(b, 1.947, 1.822, cream);
  b.tube(-1.94, 0.993, -0.347, 0.206, 1, soil);
  for (let j = 0; j < 5; j++) {
    const x = -1.94 + 0.404 * Math.cos(j * 1.57),
      z = -0.347 + 0.404 * Math.sin(j * 1.57);
    b.tube(x, 1.48 + (j === 4 ? 0.332 : 0), z, 0.88, 0.794, j % 2 ? leaf : pine, 0.421);
    b.tube(x, 1.499, z + 0.294, 0.198, 0.208, orange, 0.825);
  }
  stall(b, 1.947, -0.339, 1.624, plum);
  b.box(0, 0.725, -0.238, 1.269, 0.442, 0.762, teal);
  b.box(0, 1.21, -0.48, 1.281, 0.611, 0.224, ink);
  b.box(0, 1.185, -0.35, 0.958, 0.31, 0.067, sky);
  for (let j = 0; j < 3; j++)
    b.box((j - 1) * 0.283, 1.189, -0.309, 0.109, 0.161, 0.035, j === 1 ? mint : teal);
  b.box(0, 0.612, 0.693, 5.258, 0.176, 0.679, ink);
  for (let j = 0; j < 23; j++) b.box(-2.469 + j * 0.224, 0.728, 0.693, 0.149, 0.083, 0.597, steel);
  const phase = n === 2 ? value / 200 : k;
  const x = -2.24 + 4.48 * phase;
  b.box(x, 0.863, 0.693, 0.692, 0.207, 0.541, earth);
  for (let j = 0; j < 3; j++) b.tube(x + (j - 1) * 0.203, 1.025, 0.693, 0.193, 0.17, orange);
  if (x >= 0) b.box(x, 1.144, 0.693, 0.711, 0.083, 0.566, gold);
  if (n === 0) for (let i = 0; i < 3; i++) tag((i - 1) * 1.947, 0.538, 1.153, 'ABC'[i]);
  else meter(b, k);
}

function readings(id, s) {
  const { n, value: v, demand, supply, price, kg, net, revenue, cost } = s;
  switch (id) {
    case 'cropChoice':
      return [
        ['A · Veg~A · එළවළු', '60,000'],
        ['B · Mung~B · මුං', '45,000'],
        ['C · Maize~C · බඩඉරිඟු', '35,000'],
      ];
    case 'marketCurves':
    case 'priceGap':
      return [
        ['Demand~ඉල්ලුම', demand + ' kg'],
        ['Rs / kg~රු. / kg', String(price)],
        ['Supply~සැපයුම', supply + ' kg'],
      ];
    case 'batchCosts':
      return n === 3
        ? [
            ['Output~ඵලය', '0 kg'],
            ['Fixed~ස්ථාවර', '12,000'],
            ['Variable~විචල්‍ය', '0'],
          ]
        : [
            ['Fixed~ස්ථාවර', '12,000'],
            ['400 kg · VC', '28,000'],
            ['600 kg · VC', '36,000'],
          ];
    case 'inputReturn':
      return n === 2
        ? [
            ['Units~ඒකක', String(v)],
            ['Yield~ඵලය', kg + ' kg'],
            ['Balance~ශේෂය', fmt(net)],
          ]
        : [
            ['Input~යෙදවුම', ['1 → 2', '2 → 3', '', '3 → 4'][n]],
            ['Yield (kg)~ඵලය (kg)', ['10 → 18', '18 → 23', '', '23 → 25'][n]],
            ['Rs / kg~රු. / kg', '100'],
          ];
    case 'fruitPacks':
      return n === 0
        ? [
            ['A', 'Farm~ගොවිපොළ'],
            ['B', 'Packing~ඇසිරීම'],
            ['C', 'Shop~කඩය'],
          ]
        : n === 1
          ? [
              ['Price~මිල', '150'],
              ['Variable~විචල්‍ය', '100'],
            ]
          : [
              ['Sales~අලෙවිය', fmt(revenue)],
              ['Packs~පැකට්', String(n === 2 ? v : 160)],
              ['Cost~පිරිවැය', fmt(cost)],
            ];
  }
}
const scenes = {
  cropChoice: crops,
  marketCurves: (b, s) => stalls(b, s, false),
  priceGap: (b, s) => stalls(b, s, true),
  batchCosts: costs,
  inputReturn: inputs,
  fruitPacks: packing,
};
export function economicsModel(id, n, v, angle = 0, p = 1) {
  const s = state(id, n, v, p);
  return produceBench(
    angle,
    1.065,
    (b, tag) => scenes[id](b, s, tag),
    (t) => readings(id, s).map((row) => row.map((a) => text(a, t))),
  );
}
// A circle and square stay distinguishable when the curves meet.
function plot(s, t) {
  const business = s.revenue !== undefined;
  const x = (q) => 46 + q * (business ? 1.23 : 246 / 350),
    y = (v) => 85 - (v - (business ? 0 : 80)) * (business ? 66 / 30000 : 66 / 140);
  const point = (q, v) => x(q) + ',' + y(v);
  const [a, b, c, d, e, f] = business
    ? [
        point(0, 0),
        point(200, 30000),
        point(0, 6000),
        point(200, 26000),
        point(s.value, s.revenue),
        point(s.value, s.cost),
      ]
    : [
        point(340, 80),
        point(60, 220),
        point(130 - s.loss, 80),
        point(270 - s.loss, 220),
        point(s.demand, s.price),
        point(s.supply, s.price),
      ];
  const description = business
    ? t('Revenue and total cost by packs sold', 'විකුණුම් අනුව ආදායම හා පිරිවැය')
    : t('Demand and supply by price', 'මිල අනුව ඉල්ලුම හා සැපයුම');
  const data = business ? [s.value, s.revenue, s.cost] : [s.price, s.demand, s.supply];
  const ticks = (business ? [0, 50, 100, 150, 200] : [0, 100, 200, 300])
    .map((q) => `<path d="M${x(q)} 85V89" stroke="#506775"/><text x="${x(q)}" y="103">${q}</text>`)
    .join('');
  const levels = (business ? [0, 15000, 30000] : [80, 150, 220])
    .map(
      (v) =>
        `<path d="M46 ${y(v)}H297" stroke="#cbd8dd"/><text x="39" y="${y(v) + 4}" text-anchor="end">${v}</text>`,
    )
    .join('');
  const guide = business
    ? `M${e}V85`
    : `M46 ${y(s.price)}H${x(Math.max(s.demand, s.supply))}M${e}V85M${f}V85`;
  return `<svg class="sfScale" viewBox="0 0 331 107" role="img" aria-label="${description} · ${data.join(' / ')}">
 <g font-size="13" fill="#17354a" text-anchor="middle">
 ${ticks}${levels}
 <text x="24" y="11">${business ? t('Rs', 'රු.') : 'P'}</text><text x="313" y="87">${business ? 'Q' : 'kg'}</text>
 <text x="102" y="12" fill="#067166">● ${business ? t('Revenue', 'ආදායම') : t('Demand', 'ඉල්ලුම')}</text>
 <text x="226" y="12" fill="#ab4c1c">□ ${business ? t('Total cost', 'මුළු පිරිවැය') : t('Supply', 'සැපයුම')}</text></g>
 <path d="M46 16V85H299" fill="none" stroke="#33526b" stroke-width="1.5"/>
 <path d="${guide}" stroke="#70899a" stroke-dasharray="3 3" fill="none"/>
 <g fill="none" stroke-width="2.7" stroke-linecap="round">
 ${s.loss ? '<path d="M' + point(130, 80) + 'L' + point(270, 220) + '" stroke="#91a9ba" stroke-dasharray="4 5"/>' : ''}
 <path d="M${a}L${b}" stroke="#067166"/><path d="M${c}L${d}" stroke="#be5219" stroke-dasharray="7 4"/>
 <path d="M${e}L${f}" stroke="#394668" stroke-width="1.8"/>
 <rect x="-5" y="-5" width="10" height="10" transform="translate(${f})" fill="#fff" stroke="#be5219"/>
 <circle r="4" transform="translate(${e})" fill="#067166" stroke-width="1" stroke="#fff"/></g></svg>`;
}
export function economicsView(id, n, v, t, course, p = 1) {
  const q = course.steps[n],
    s = state(id, n, v, p);
  const pair = (a, b) => '<span>' + text(a, t) + '<b>' + text(b, t) + '</b></span>';
  const detail = q.dial ? fmt(s.value) + ' ' + q.dial.unit : q.label;
  let content;
  if (id === 'marketCurves' || id === 'priceGap' || (id === 'fruitPacks' && n === 2)) {
    content = plot(s, t);
  } else {
    const info = {
      cropChoice: ['Net return~ශුද්ධ ලැබීම', 'Rs / season~රු. / කන්නය'],
      batchCosts: ['Gold · Fixed~රන් · ස්ථාවර', 'VC · Variable~VC · විචල්‍ය'],
      inputReturn: [
        'Sales · Input cost~ආදායම · යෙදවුම් වැය',
        fmt(s.sales) + ' / ' + fmt(s.expense) + ' ' + t('Rs', 'රු.'),
      ],
      fruitPacks: ['Fixed cost~ස්ථාවර', 'Rs 6,000~රු. 6,000'],
    }[id];
    content = pair(...info) + pair(q.dial ? 'Your reading~ඔබේ අගය' : 'Observe~බලන්න', detail);
  }
  return { title: q.label, content };
}
let exhibits;
export function economicsCampus(angle = 0) {
  exhibits ??= jobs.map(({ id }) => {
    const [n, v] = lessons[id].demo[id === 'inputReturn' ? 2 : 1];
    return economicsModel(id, n, v).parts;
  });
  return town(angle, exhibits);
}
