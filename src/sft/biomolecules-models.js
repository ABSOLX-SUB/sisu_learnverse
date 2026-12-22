import { bench } from '../bst/bench.js';
import { fiveBenchCampus } from './five-bench.js';
import { badge, ball, ellipse } from './lab-art.js';

const { PI, cos, sin } = Math;
const navy = '173453',
  steel = '91a9ba',
  silver = 'c7d7df',
  mint = '32dfbf',
  teal = '008d86',
  gold = 'ffb52d',
  blue = '3378d7',
  red = 'dd4435',
  white = 'f7fcfe';
const clamp = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
export function tray(b) {
  b.box(0, 0.11, 0, 6.38, 0.24, 2.74, navy);
  b.box(0, 0.24, 0, 6.42, 0.065, 2.78, silver);
  b.box(0, 0.28, 0, 6.22, 0.045, 2.59, '335576');
  for (const s of [-1, 1]) {
    b.box(0, 0.13, s * 1.376, 2, 0.06, 0.018, mint);
    for (const q of [-1, 1]) b.tube(s * 2.97, 0.318, q * 1.14, 0.13, 0.038, steel);
  }
}
// Each bead represents the labelled atom or condensed group, not its atomic radius.
const groups = [
  [
    'CH₃CH₂OH',
    ['CH₃', 'CH₂', 'O', 'H'],
    [
      [-2.2, 1.64],
      [-0.7, 2.68],
      [0.84, 1.65],
      [2.16, 2.48],
    ],
    [
      [0, 1],
      [1, 2, 1],
      [2, 3, 1],
    ],
  ],
  [
    'CH₃COOH',
    ['CH₃', 'C', 'O', 'OH'],
    [
      [-1.76, 1.26],
      [0, 2.14],
      [0, 3.82],
      [1.76, 1.26],
    ],
    [
      [0, 1],
      [1, 2, 2],
      [1, 3, 1],
    ],
  ],
  [
    'CH₃CHO',
    ['CH₃', 'C', 'O', 'H'],
    [
      [-1.76, 1.26],
      [0, 2.14],
      [0, 3.82],
      [1.76, 1.26],
    ],
    [
      [0, 1],
      [1, 2, 2],
      [1, 3, 1],
    ],
  ],
  [
    'CH₃COCH₃',
    ['CH₃', 'C', 'O', 'CH₃'],
    [
      [-1.76, 1.26],
      [0, 2.14],
      [0, 3.82],
      [1.76, 1.26],
    ],
    [
      [0, 1],
      [1, 2, 2],
      [1, 3],
    ],
  ],
  [
    'H₂NCH₂COOH',
    ['H₂N', 'CH₂', 'C', 'O', 'OH'],
    [
      [-2.44, 2.48],
      [-1.02, 1.41],
      [0.62, 2.27],
      [0.62, 3.83],
      [2.26, 1.41],
    ],
    [
      [0, 1, 1],
      [1, 2],
      [2, 3, 2],
      [2, 4, 1],
    ],
  ],
];
export function groupState(n, v, p = 1) {
  const index = n === 3 ? v - 1 : n;
  const [formula, labels, coords, links] = groups[index];
  const nodes = coords.map(([x, y], i) => {
    const label = labels[i],
      k = 1 + 0.16 * (1 - smooth(p));
    const color = label.includes('N')
      ? blue
      : label.includes('O')
        ? red
        : label === 'H'
          ? white
          : navy;
    return { x: x * k, y: 2.25 + (y - 2.25) * k, label, color, r: label === 'H' ? 0.39 : 0.54 };
  });
  return { index, formula, nodes, links };
}
export function rod(b, a, c, d, col, offset = 0) {
  const dx = c.x - a.x,
    dy = c.y - a.y,
    theta = Math.atan2(dy, dx);
  b.box(
    (a.x + c.x) / 2 - sin(theta) * offset,
    (a.y + c.y) / 2 + cos(theta) * offset,
    0,
    d,
    Math.hypot(dx, dy),
    d,
    col,
    1,
    theta - PI / 2,
  );
}
export function bead(b, { x, y, r, color }) {
  // Curved slices give the same volume and shadows on the workshop map.
  for (let i = 0; i < 7; i++) {
    const a = PI * (0.04 + (0.92 * i) / 7),
      c = a + (PI * 0.92) / 7;
    b.tube(
      x,
      y - (r * (cos(a) + cos(c))) / 2,
      0,
      2 * r * sin(a),
      r * (cos(a) - cos(c)),
      color,
      sin(c) / sin(a),
    );
  }
}
function groupLens(b, n, v, p) {
  const { nodes, links } = groupState(n, v, p);
  b.tube(0, 0.14, 0, 5.26, 0.29, navy);
  b.tube(0, 0.3, 0, 5.17, 0.057, steel);
  b.tube(0, 0.34, 0, 4.79, 0.045, teal);
  b.tube(0, 0.37, 0, 4.53, 0.025, 'dbecee');
  for (let i = 0; i < 32; i++)
    b.tube(
      2.47 * sin((i * PI) / 16),
      0.34,
      2.47 * cos((i * PI) / 16),
      0.064,
      0.022,
      i % 4 ? white : mint,
    );
  for (const [a, c, type] of links) {
    for (const offset of type === 2 ? [-0.13, 0.13] : [0])
      rod(b, nodes[a], nodes[c], type === 2 ? 0.13 : 0.19, type ? gold : steel, offset);
  }
  for (const node of nodes) bead(b, node);
  return nodes;
}
const shades = {
  [navy]: ['#91adc5', '#375674', '#10223d'],
  [red]: ['#ffc3ad', '#f4503d', '#8a160d'],
  [blue]: ['#9adfff', '#2986ea', '#134197'],
  [white]: ['#fff', '#effaff', '#94abbe'],
  [teal]: ['#92ffe4', '#14b6a6', '#005050'],
  [gold]: ['#fffac9', '#ffc550', '#b75002'],
};
export function drawBeads(ctx, point, nodes) {
  const beads = nodes
    .map((node) => ({ ...node, pos: point(node.x, node.y, 0) }))
    .sort((a, b) => a.pos[2] - b.pos[2]);
  for (const {
    pos: [x, y],
    r,
    label,
    color,
  } of beads) {
    ball(ctx, x, y, r * 98, ...shades[color]);
    ctx.font = 'bold ' + Math.round(r * 63) + 'px system-ui';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color === white || color === gold ? '#122c46' : '#fff';
    ctx.fillText(label, x, y + 2);
  }
}

export function glass(b, x, d, top) {
  b.tube(x, (top + 0.44) / 2, 0, d, top - 0.44, silver, 1, 0.105);
  b.tube(x, top, 0, d + 0.064, 0.072, steel, 1, 0.29);
  b.tube(x, 0.45, 0, d, 0.13, silver, 1, 0.24);
  b.tube(x, 0.339, 0, d + 0.16, 0.08, navy);
  for (let i = 0; i < 8; i++)
    b.box(
      x + d * 0.32,
      0.76 + i * 0.31,
      d * 0.39,
      i % 2 ? 0.095 : 0.18,
      0.026,
      0.023,
      white,
      -1,
      0,
      0.69,
    );
}
export function drawGlass(ctx, point, x, d, top) {
  const [u, y] = point(x, top, 0),
    bottom = point(x, 0.46, 0)[1],
    r = d * 49;
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#5894ae99';
  ctx.beginPath();
  ctx.ellipse(u, y, r, r / 2, 0, 0, 2 * PI);
  ctx.stroke();
  const g = ctx.createLinearGradient(u - r, 0, u + r, 0);
  for (const [pos, col] of [
    [0, '#3384a94a'],
    [0.14, '#ffffff09'],
    [0.17, '#ffffff99'],
    [0.21, '#ffffff16'],
    [0.72, '#ffffff00'],
    [0.92, '#36648622'],
    [1, '#80d2ec6b'],
  ])
    g.addColorStop(pos, col);
  ctx.beginPath();
  ctx.ellipse(u, y, r, r * 0.5, 0, 0, PI);
  ctx.ellipse(u, bottom, r, r * 0.5, 0, PI, 0, true);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();
}
function tint(a, c, p) {
  return a
    .match(/../g)
    .map((h, i) =>
      Math.round(parseInt(h, 16) * (1 - p) + parseInt(c.slice(i * 2, i * 2 + 2), 16) * p)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
}
// Recorded outcomes, paired with their own water controls.
export function tubeState(n, p = 1) {
  const change = smooth((p - 0.08) / 0.68);
  const extra = n >= 3;
  return [
    ['A', 'e8a325', '16184f'],
    ['H₂O', 'e8a325', 'e8a325'],
    [extra ? 'C' : 'B', '1284e4', extra ? '1284e4' : 'de8554'],
    ['H₂O', '1284e4', '1284e4'],
  ].map(([label, a, c], i) => ({
    label,
    x: (i - 1.5) * 1.39,
    colour: tint(a, c, change),
    deposit: i === 2 && !extra ? 0.5 * smooth((p - 0.39) / 0.6) : 0,
    focus: n === 2 || (n === 0 ? i < 2 : i >= 2),
  }));
}
function sugarClues(b, n, v, p) {
  tray(b);
  for (const s of [-1, 1]) {
    b.tube(s * 2.88, 1.19, 0, 0.146, 1.79, steel);
    b.box(0, 1.94, s * 0.59, 5.91, 0.13, 0.097, steel);
    b.box(s * 2.88, 1.94, 0, 0.21, 0.17, 1.31, navy);
  }
  const tubes = tubeState(n, p);
  for (const { x, colour, deposit, focus } of tubes) {
    glass(b, x, 1.04, 3.59);
    b.tube(x, 0.41, 0, 1.14, 0.06, focus ? mint : steel);
    b.tube(x, 1.49, 0, 0.973, 1.96, colour);
    if (deposit > 0) b.tube(x, 0.51 + deposit / 2, 0, 0.986, deposit, 'b32f16');
  }
  return tubes;
}
function drawTubes(ctx, point, tubes) {
  for (const { x, label, focus } of tubes) {
    drawGlass(ctx, point, x, 1.04, 3.59);
    const [u, y] = point(x, 3.59, 0);
    badge(ctx, u, Math.max(29, y - 60), label, focus ? '#006b63' : '#365168');
  }
}
export function chainState(n, v, p = 1) {
  const units = n < 2 ? 2 : n === 4 ? 5 : v;
  const links = Math.min(units - 1, Math.floor(p * units));
  const rows =
    n === 4
      ? [
          ['Gly', 'Ala', 'Gly', 'Ala', 'Gly'],
          ['Gly', 'Gly', 'Ala', 'Ala', 'Gly'],
        ]
      : [Array.from({ length: units }, (_, i) => (i % 2 ? 'Ala' : 'Gly'))];
  return { units, links, rows };
}
function peptideLinks(b, n, v, p) {
  tray(b);
  const { units, links, rows } = chainState(n, v, p);
  const step = Math.min(1.96, 5.46 / (units - 1));
  const nodes = [];
  for (const [j, row] of rows.entries()) {
    const line = row.map((label, i) => ({
      x: (i - (units - 1) / 2) * step,
      y:
        (n === 4 ? 3.24 - j * 1.89 : 2.12) +
        (i % 2 ? -0.31 : 0.31) +
        0.21 * (1 - smooth(p * units - i)),
      r: units < 4 ? 0.56 : units < 6 ? 0.48 : 0.405,
      color: label === 'Gly' ? teal : gold,
      label,
    }));
    nodes.push(...line);
    for (const [i, node] of line.entries()) {
      bead(b, node);
      if (i > 0 && i <= links) rod(b, line[i - 1], node, 0.165, gold);
    }
  }
  return nodes;
}

export const readings = [
  [10, 2],
  [25, 5],
  [40, 9],
  [60, 1],
];
export function readingIndex(n, v) {
  return [1, v - 1, 2, 2, 3][n];
}
function rateChart(b, n, v, p) {
  tray(b);
  const columns = [];
  readings.forEach(([temp, rate], i) => {
    const x = (i - 1.5) * 1.51,
      focus = readingIndex(n, v) === i;
    const height = 0.05 + rate * 0.338 * smooth(p);
    const col = [blue, '039fae', teal, 'd96333'][i];
    b.box(x, 0.42, 0, 1.25, 0.22, 1.53, navy);
    b.box(x, 0.545, 0, 1.19, 0.06, 1.47, focus ? gold : steel);
    b.box(x, 0.58 + height / 2, 0, 0.96, height, 1.03, col);
    for (let j = 1; j * 0.338 < height; j++)
      b.box(x, 0.58 + j * 0.338, 0, 0.979, 0.024, 1.05, 'bde8ea');
    b.box(x, 0.58 + height, 0, 1, 0.044, 1.065, focus ? gold : mint);
    columns.push({ temp, rate, x, y: 0.58 + height, focus });
  });
  return columns;
}
function drawChart(ctx, point, columns, hide) {
  for (const { temp, rate, x, y, focus } of columns) {
    const [u, h] = point(x, y, 0);
    badge(ctx, u, Math.max(30, h - 66), hide && focus ? '?' : String(rate), focus ? '#9a4309' : '#135569');
    const [a, z] = point(x, 0.4, point(0, 0, 1)[2] > 0 ? 0.84 : -0.84);
    badge(ctx, a, z + 17, temp + '°C', focus ? '#9a4309' : '#214662');
  }
}
function rateGraph(n, v, t, hide) {
  const active = readingIndex(n, v),
    [temp, rate] = readings[active];
  const x = (a) => 14 + 3.7 * a,
    y = (a) => 76 - 7.2 * a;
  const pts = readings.map(([a, r]) => x(a) + ',' + y(r)).join(' ');
  const label = t('Relative rate', 'සාපේක්ෂ වේගය');
  return `<svg class="sfScale" viewBox="0 0 360 98" fill="#1a415a" font-size="12" role="img" aria-label="${label} · ${readings.map(([a, r]) => a + ' °C = ' + r).join(', ')}">
 <path d="M32 5V76H245" stroke="#445f7a" fill="none"/>
 ${[1, 2, 5, 9].map((r) => `<path d="M32 ${y(r)}H240" stroke="#b9ced5" stroke-dasharray="3 2"/>`).join('')}
 <text x="20" y="16">9</text><text x="20" y="44">5</text><text x="20" y="80">0</text>
 <polyline points="${pts}" fill="none" stroke="#007b76" stroke-width="2.8"/>
 ${readings.map(([a, r], i) => `<circle cx="${x(a)}" cy="${y(r)}" r="${i === active ? 5.7 : 3.8}" fill="${i === active ? '#c14e0d' : '#007b76'}" stroke="white"/><text x="${x(a)}" y="92" text-anchor="middle">${a}°</text>`).join('')}
 ${n === 2 ? `<path d="M191 ${y(9)}h8V${y(9 - v)}h-8" fill="none" stroke="#c14e0d" stroke-width="2.4"/><text x="204" y="30" fill="#9a4309">${v}</text>` : ''}
 <g text-anchor="middle"><text x="302" y="25">${temp} °C</text><text x="302" y="48">${label}</text><text x="302" y="75" font-size="22" fill="#00695e">${hide ? '?' : rate}</text></g></svg>`;
}

export function oilState(n, v, p = 1) {
  const t = (n === 1 ? v : 120) * p;
  return { t, layer: smooth(t / 95) };
}
const joined = (i, p) => smooth(p * 1.4 - 0.18 * i) > 0.84;
// The two carbon neighbours of the double bond lie on the same side.
// Reveal each chain without changing the configuration of the double bond.
export function fatChain(bent, p = 1) {
  const angles = bent ? [40, -20, 40, -20, -80, -20, -80] : [30, -30, 30, -30, 30, -30, 30];
  const points = [{ x: bent ? -2.04 : -2.43, y: (bent ? 2.09 : 3.32) + 0.37 * (1 - smooth(p)) }];
  for (const deg of angles) {
    const a = (deg * PI) / 180,
      prev = points.at(-1);
    points.push({ x: prev.x + 0.8 * cos(a), y: prev.y + 0.8 * sin(a) });
  }
  return points;
}
function fats(b, n, v, p) {
  const count = n === 3 ? v : 2;
  const nodes = [];
  if (n === 3) {
    b.box(-2.57, 2.15, 0, 0.49, 3.61, 0.52, teal);
    for (let j = 0; j < 3; j++) b.tube(-2.57, 3.53 - j * 1.38, 0, 0.7, 0.145, mint);
  }
  for (let j = 0; j < count; j++) {
    const bent = n === 4 && j === 1;
    const y = 3.53 - j * 1.38;
    const chain = n === 4 ? fatChain(bent, p) : null;
    const progress = smooth(p * 1.4 - 0.18 * j);
    const offset = n === 3 ? (1 - progress) * 0.53 : 0;
    let prev;
    for (let i = 0; i < 8; i++) {
      const node = chain
        ? chain[i]
        : { x: -1.72 + i * 0.63 + offset, y: y + (i % 2 ? 0.115 : -0.115) };
      const { x } = node;
      const double = bent && i === 4;
      if (prev)
        for (const d of double ? [-0.1, 0.1] : [0])
          rod(b, prev, node, 0.109, double ? gold : steel, d);
      if (!i && n === 3 && joined(j, p)) rod(b, { x: -2.57, y }, node, 0.14, red);
      const color = n === 3 && i === 0 ? red : bent && (i === 3 || i === 4) ? gold : navy;
      b.tube(x, node.y, 0, 0.37, 0.27, color);
      nodes.push({ ...node, r: 0.24, color, label: '' });
      prev = node;
    }
  }
  return nodes;
}
function oilLayers(b, n, v, p) {
  tray(b);
  if (n >= 3) return fats(b, n, v, p);
  const { layer } = oilState(n, v, p);
  const cups = [];
  for (const s of [-1, 1]) {
    const x = s * 1.67;
    glass(b, x, 2.46, 3.5);
    const oil = s < 0 ? 0.56 * layer : 0;
    b.tube(x, 1.61 - oil / 2, 0, 2.32, 2.2 - oil, s < 0 ? '167eb7' : '72c1cf', 1, 0.19);
    if (oil > 0.001) b.tube(x, 2.71 - oil / 2, 0, 2.33, oil, 'f5ad19');
    cups.push({ x, oil });
  }
  return cups;
}
function drawOil(ctx, point, cups, n, v, p) {
  const { t, layer } = oilState(n, v, p);
  for (const { x, oil } of cups) {
    const [u, y] = point(x, 3.5, 0),
      [a, h] = point(x, 2.71 - oil, 0);
    const spaced = Math.abs(u - 420) > 113;
    badge(
      ctx,
      spaced ? u : 420 + Math.sign(x) * 146,
      Math.max(32, y - 91),
      x < 0 ? 'A' : 'B',
      '#00695e',
    );
    if (!oil) ellipse(ctx, a, h, 113, 56, x < 0 ? '#43b7eb55' : '#c3e9ec91');
    const [cx, cy] = point(x, 0.51, 0);
    ctx.beginPath();
    ctx.ellipse(cx, cy, 113, 56, 0, 0, PI);
    ctx.ellipse(a, h, 113, 56, 0, PI, 0, true);
    ctx.closePath();
    ctx.fillStyle = x < 0 ? '#238fd467' : '#7dccdba6';
    ctx.fill();
    for (let i = 0; i < (x < 0 ? 24 : 59); i++) {
      const r0 = (x < 0 ? 13 : 6) + (i % 4) * 1.3;
      const rise = x < 0 ? smooth(layer * 1.45 - (i % 5) * 0.11) : 0;
      const radius = r0 * Math.min(1, (1 - rise) * 4);
      if (radius < 0.2) continue;
      // Independent radial, vertical and angular sequences prevent a spiral of droplets.
      const theta = i * 2.39996 + t * (0.005 + 0.002 * (i % 5));
      const z = 0.92 * Math.sqrt((i * 0.75487766) % 1);
      const y0 = 0.74 + 1.68 * ((i * 0.41421356) % 1) + 0.059 * sin(theta * 4);
      const [xx, yy] = point(x + z * cos(theta), y0 + (2.71 - oil - y0) * rise, z * sin(theta));
      ball(ctx, xx, yy, radius, ...shades[gold]);
    }
    drawGlass(ctx, point, x, 2.46, 3.5);
  }
}
const models = { groupLens, sugarClues, peptideLinks, rateChart, oilLayers };
export function biomoleculesCampus(angle = 0) {
  return fiveBenchCampus(angle, models, [
    ['groupLens', 4, 0, -1.65, -1.75, 1],
    ['sugarClues', 1, 0, 1.65, -1.75, 1],
    ['peptideLinks', 4, 2, 0, 0, 1],
    ['rateChart', 1, 3, -1.65, 1.75, 1],
    ['oilLayers', 0, 0, 1.65, 1.75, 1],
  ]);
}
export function biomoleculesModel(id, n, v, angle = 0, p = 1, asking = false) {
  // Skip edge-on poses where one bead or tube would hide the entire row.
  const turn = ((Math.round((angle * 4) / PI) % 8) + 8) % 8;
  const yaw = [11, -22, -39, -141, -169, -202, -219, -321][turn];
  const b = bench(0.66 - (yaw * PI) / 180, true);
  const items = models[id](b, n, v, p);
  const lift = 1.16;
  for (const part of b.parts) part[1] -= lift;
  const point = (x, y, z) => b.projectPoint(x, y - lift, z);
  function lettering(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    if (id === 'sugarClues') drawTubes(ctx, point, items);
    else if (id === 'rateChart') drawChart(ctx, point, items, asking && n === 0);
    else if (id === 'oilLayers' && n < 3) drawOil(ctx, point, items, n, v, p);
    else drawBeads(ctx, point, items);
    ctx.restore();
  }
  return { parts: b.parts, pins: [], lettering };
}
// While a question is open, the value it asks for shows as “?”.
export function biomoleculesView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([k, val]) => '<span>' + k + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'groupLens') {
    const { index, formula } = groupState(n, v, p);
    return show(
      [t('Model', 'ආකෘතිය'), index + 1 + ' / 5'],
      [t('Formula', 'සූත්‍රය'), formula],
      [
        t('Gold', 'රන් පැහැය'),
        asking && [0, 1, 4].includes(n)
          ? '?'
          : ['–OH', '–COOH', '–CHO', 'C=O', '–NH₂ · –COOH'][index],
      ],
    );
  }
  if (id === 'sugarClues') {
    const extra = n >= 3;
    const changing = t('Changing', 'වෙනස් වේ');
    return show(
      [
        'A · ' + t('Iodine', 'අයඩින්'),
        p < 0.09 ? t('Amber', 'කහ දුඹුරු') : p < 0.76 ? changing : t('Blue-black', 'නිල් කළු'),
      ],
      [
        (extra ? 'C' : 'B') + ' · ' + t('Benedict’s', 'බෙනඩික්ට්'),
        extra || p < 0.09 ? t('Blue', 'නිල්') : p < 0.6 ? changing : t('Brick red', 'ගඩොල් රතු'),
      ],
      ['H₂O', t('Unchanged', 'වෙනසක් නැත')],
    );
  }
  if (id === 'peptideLinks') {
    const { units, links } = chainState(n, v, p);
    if (n === 0) return show(['Gly', 'R = H'], ['Ala', asking ? 'R = ?' : 'R = CH₃']);
    return show(
      [t('Units per row', 'පේළියක ඒකක'), units],
      [t('Links', 'බන්ධන'), links],
      ['H₂O', links],
    );
  }
  if (id === 'rateChart') return { title, content: rateGraph(n, v, t, asking && n === 0) };
  if (n === 3)
    return show(
      [t('Glycerol', 'ග්ලිසරෝල්'), 1],
      [t('Chains', 'දාම'), v],
      ['H₂O', Array.from({ length: v }, (_, i) => joined(i, p)).filter(Boolean).length],
    );
  if (n === 4) return show([t('Upper', 'ඉහළ'), '0 × C=C'], [t('Lower', 'පහළ'), '1 × cis C=C']);
  const { t: time } = oilState(n, v, p);
  return show(
    ['A', t('Oil + water', 'තෙල් හා ජලය')],
    [t('Time', 'කාලය'), Math.round(time) + ' s'],
    ['B', t('+ detergent', '+ සේදුම් දියර')],
  );
}
