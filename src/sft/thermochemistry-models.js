import { bench } from '../bst/bench.js';
const { sin, cos, PI } = Math;
const tau = 2 * PI,
  navy = '142d45',
  ink = '244461',
  metal = '91a9ba',
  silver = 'c7d7df',
  mint = '26dbc4',
  teal = '008d87',
  white = 'eef6fe',
  gold = 'ffba38';
const clamp = (x) => Math.max(0, Math.min(x, 1));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const blend = (a, b, t) => a + (b - a) * t;

export function bottleState(n, v, p = 1) {
  const exposure = n === 4 ? 0 : n === 1 ? v : 4;
  const ice = 40 - 5 * exposure * p;
  return {
    ice,
    water: 200 - ice,
    open: n === 3,
    isolated: n === 4,
    dew: Math.min(1, (exposure * p) / 3),
  };
}
export function reactionState(n, v, p = 1) {
  const loss = n === 4 ? v / 100 : 0;
  const rise = (n === 0 ? v : 6.5) * (1 - loss) * p;
  const heat = 100 * 4.2 * rise;
  const volume = n === 2 ? v * p : 50;
  return {
    rise,
    temp: 25 + rise,
    heat,
    volume,
    moles: volume / 1000,
    enthalpy: n === 2 ? null : -heat / 1000 / 0.05,
    loss,
  };
}
const phases = [
  ['s', 'l'],
  ['l', 'g'],
  ['g', 'l'],
  ['l', 's'],
  ['s', 'g'],
];
// A closed set of 18 molecules. Each has a fixed position in the solid,
// a close-packed mobile position in the liquid and a free path in the gas.
export function particleState(n, v, p = 1) {
  const [from, to] = phases[n];
  const count = n === 1 ? v : 18;
  const counts = { s: 0, l: 0, g: 0 };
  const molecules = Array.from({ length: 18 }, (_, i) => {
    const rank = (i * 7) % 18;
    const lag = (rank / 18) * 0.62;
    const f = rank < count ? ease((p - lag) / 0.38) : 0;
    const phase = f < 0.5 ? from : to;
    counts[phase]++;
    const a = i * 2.4 + tau * p,
      b = (i % 3) - 1,
      c = (Math.floor(i / 3) % 3) - 1,
      k = Math.floor(i / 9);
    const solid = [b * 1.08 + sin(a * 3) * 0.021, 0.9 + k * 1.11 + 0.02 * cos(a * 2), c * 1.08];
    const liquid = [
      b * 0.99 + 0.13 * sin(a),
      0.92 + k * 0.95 + 0.1 * sin(a * 2),
      c * 0.99 + 0.19 * cos(a),
    ];
    // Fill the headspace first so a partial change shows vapour above the liquid.
    const layer = 2 - Math.floor(rank / 6);
    const theta = (tau * (rank % 6)) / 6 + 0.57 * layer + (1.8 + layer * 0.3) * p;
    const r = 1.52 + 0.21 * cos(a * 2);
    const gas = [r * cos(theta), 1.04 + 1.08 * layer + 0.16 * sin(a * 1.3), r * sin(theta)];
    const states = { s: solid, l: liquid, g: gas };
    const xyz = states[from].map((x, j) => blend(x, states[to][j], f));
    return { xyz, phase, spin: 0.6 * i + p * (phase === 's' ? 0.12 : 3.2) };
  });
  return { counts, molecules };
}
function pedestal(b, x = 0, r = 1.5) {
  for (const [y, h, d, col] of [
    [0.04, 0.18, 2 * r - 0.13, navy],
    [0.17, 0.18, 2 * r, ink],
    [0.27, 0.05, 2 * r, mint],
    [0.33, 0.09, 2 * r, silver],
    [0.39, 0.04, 2 * r - 0.16, navy],
    [0.414, 0.015, 2 * r - 0.31, teal],
    [0.425, 0.014, 2 * r - 0.36, ink],
  ])
    b.tube(x, y, 0, d, h, col);
  for (let i = 0; i < 24; i++) {
    const a = (i * tau) / 24;
    b.box(
      x + (r - 0.095) * sin(a),
      0.39,
      (r - 0.095) * cos(a),
      0.028,
      0.025,
      0.098,
      i % 6 ? metal : gold,
      -1,
      0,
      a,
    );
  }
}
function bottle(b, n, v, p) {
  const { ice, open, isolated } = bottleState(n, v, p);
  pedestal(b, 0, 1.68);
  const glass = (y, d, h, top = 1) => b.tube(0, y, 0, d, h, silver, top, 0.13);
  glass(1.79, 2.48, 2.66);
  glass(3.32, 2.48, 0.41, 0.52);
  glass(3.64, 1.29, 0.26);
  glass(0.505, 2.51, 0.12);
  glass(3.76, 1.4, 0.09);
  b.tube(0, 1.43, 0, 2.36, 1.75, '168bca', 1, 0.24);
  b.tube(0, 1.34, 0, 2.35, 1.55, '187cba');
  b.tube(0, 2.117, 0, 2.35, 0.025, '55d7f6');
  for (let i = 0; i < 5; i++) {
    const a = (i * tau) / 5 + 0.18 * p;
    const size = 0.62 * Math.cbrt(ice / 40);
    if (size > 0) {
      const x = 0.691 * sin(a),
        z = 0.691 * cos(a),
        y = 2.13 + 0.16 * size;
      b.box(x, y, z, size, size, size, '85defd', -1, 0.13 * cos(a), a);
      b.box(
        x,
        y + 0.48 * size,
        z,
        size * 0.93,
        size * 0.034,
        size * 0.95,
        'e7ffff',
        -1,
        0.13 * cos(a),
        a,
      );
    }
  }
  for (let j = 0; j < 12; j++)
    b.box(
      1.236 * sin(0.29),
      0.68 + j * 0.13,
      1.236 * cos(0.29),
      j % 3 ? 0.11 : 0.23,
      0.022,
      0.02,
      white,
      -1,
      0,
      0.29,
    );
  const lift = open ? ease(p * 1.7) : 0;
  const x = lift * 2.04,
    y = 3.86 + 0.27 * sin(PI * lift) - 1.23 * ease((lift - 0.58) / 0.42);
  b.tube(0, 3.58, 0, 1.42, 0.1, teal);
  b.tube(0, 3.64, 0, 1.22, 0.024, '123450');
  b.tube(x, y, 0, 1.54, 0.32, teal);
  for (let i = 0; i < 32; i++) {
    const a = (i * tau) / 32 + p * 0.5;
    b.box(x + 0.766 * sin(a), y, 0.766 * cos(a), 0.071, 0.28, 0.042, '17b6a6', -1, 0, a);
  }
  b.tube(x, y + 0.17, 0, 1.5, 0.047, '32caba');
  b.tube(x, y + 0.197, 0, 1.29, 0.021, teal);
  if (isolated) {
    b.tube(0, 2.25, 0, 2.86, 3.57, metal);
    for (let j = 0; j < 7; j++) b.tube(0, 1.07 + j * 0.38, 0, 2.91, 0.32, navy);
    b.tube(0, 4.07, 0, 2.89, 0.16, teal);
    b.tube(0, 4.17, 0, 2.68, 0.06, silver);
  }
}
function chamber(b, n, v, p) {
  pedestal(b, 0, 2.39);
  b.tube(0, 2.12, 0, 4.36, 3.37, silver, 1, 0.045);
  b.tube(0, 3.81, 0, 4.4, 0.054, silver, 1, 0.24);
  const { molecules } = particleState(n, v, p);
  // Small cores remain visible in map and quiz thumbnails without canvas detail.
  for (const { xyz } of molecules) b.tube(...xyz, 0.31, 0.26, 'e8413c');
  return molecules;
}
function cup(b, n, v, p) {
  const { volume, temp } = reactionState(n, v, p);
  const measuring = n === 2,
    x = measuring ? 0.94 : -0.63;
  pedestal(b, x, 1.74);
  b.tube(x, 0.54, 0, 2.64, 0.22, white);
  b.tube(x, 1.63, 0, 2.68, 2.04, silver, 1, 0.11);
  // Cutaway: the rear arc is the insulating jacket and the front exposes the solution.
  for (let j = 0; j <= 30; j++) {
    const a = 1.11 + (j * (tau - 2.22)) / 30;
    b.box(
      x + 1.36 * sin(a),
      1.64,
      1.36 * cos(a),
      0.195,
      2.11,
      0.153,
      j % 3 ? 'e1eff6' : white,
      -1,
      0,
      a,
    );
  }
  const warm = (temp - 25) / 10;
  // Keep the solution clear blue. Heat is encoded by the external gauge.
  const colour = '1aabd6';
  for (let j = 0; j < 11; j++) {
    const a = (j - 5) * 0.155;
    b.box(
      x + 1.46 * sin(a),
      0.53,
      1.46 * cos(a),
      0.18,
      0.125,
      0.045,
      !measuring && j < Math.round(warm * 11) ? 'ff8326' : navy,
      -1,
      0,
      a,
    );
  }
  b.tube(x, 1.32, 0, 2.46, 1.35, colour);
  b.tube(x, 2.7, 0, 2.92, 0.16, teal);
  b.tube(x, 2.81, 0, 2.76, 0.09, white);
  b.tube(x, 2.88, 0, 0.5, 0.12, navy);
  b.tube(x, 2.55, 0, 0.125, 2.51, metal);
  b.tube(x, 3.68, 0, 0.34, 0.66, navy);
  b.tube(x, 4.02, 0, 0.35, 0.09, gold);
  for (let i = 0; i < 4; i++) {
    const a = p * 2 * tau + (i * PI) / 2;
    b.box(x + 0.64 * sin(a), 2.005, 0.64 * cos(a), 0.37, 0.015, 0.033, 'f9f4dd', -1, 0, a);
  }
  if (measuring) {
    const h = volume * 0.036;
    b.tube(-1.75, 0.22, 0, 1.55, 0.35, navy);
    b.tube(-1.75, 1.98, 0, 1.13, 3.18, silver, 1, 0.12);
    b.tube(-1.75, 3.58, 0, 1.23, 0.09, silver, 1, 0.2);
    if (h > 0) b.tube(-1.75, 0.4 + h / 2, 0, 1.055, h, '148ed0');
    for (let j = 1; j <= 16; j++)
      b.box(-1.75, 0.4 + j * 0.18, 0.56, j % 2 ? 0.21 : 0.46, 0.033, 0.026, navy);
  } else {
    b.box(1.84, 0.19, 0, 1.39, 0.29, 1.55, navy);
    b.tube(1.84, 0.38, 0, 1.28, 0.125, silver);
    b.tube(1.84, 1.94, 0, 0.25, 3.12, metal);
    b.box(1.84, 2.34, 0, 0.87, 3.61, 0.25, ink);
    b.box(1.84, 2.34, 0.15, 0.77, 3.43, 0.08, white);
    b.box(1.69, 2.36, 0.218, 0.12, 2.79, 0.06, silver);
    b.box(1.69, 1 + warm * 1.34, 0.26, 0.12, 0.06 + warm * 2.68, 0.05, 'ed4334');
    b.box(1.69, 0.97, 0.29, 0.37, 0.095, 0.37, 'da3830', 1, PI / 2, PI / 2);
    for (let j = 0; j <= 20; j++)
      b.box(1.99, 1.03 + j * 0.134, 0.22, j % 2 ? 0.14 : 0.29, 0.027, 0.04, navy);
    // Contiguous lead sections from the temperature probe to the reader.
    const leadY = (u) => 3.93 - 0.78 * u + 0.32 * sin(u * PI);
    for (let j = 0; j < 12; j++) {
      const a = leadY(j / 12),
        z = leadY((j + 1) / 12),
        w = 2.47 / 12;
      b.box(
        x + (j + 0.5) * w,
        (a + z) / 2,
        0,
        Math.hypot(w, z - a) + 0.016,
        0.078,
        0.078,
        navy,
        -1,
        Math.atan2(z - a, w),
      );
    }
  }
}
export const thermochemistryExhibits = [
  (b) => bottle(b, 0, 0, 1),
  (b) => chamber(b, 1, 6, 1),
  (b) => cup(b, 1, 0, 1),
];

function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, tau);
  ctx.fillStyle = fill;
  ctx.fill();
}
function ball(ctx, x, y, r, light, mid, dark) {
  const g = ctx.createRadialGradient(x - 0.35 * r, y - 0.43 * r, 0, x, y, r);
  g.addColorStop(0, light);
  g.addColorStop(0.36, mid);
  g.addColorStop(0.9, dark);
  g.addColorStop(1, mid);
  ellipse(ctx, x, y, r, r, g);
  ellipse(ctx, x - r * 0.32, y - r * 0.42, r * 0.18, r * 0.105, '#ffffffaf');
}
function arrow(ctx, x, y, dx, dy, color, p) {
  const len = Math.hypot(dx, dy);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(Math.atan2(dy, dx));
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(len - 16, 0);
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.strokeStyle = color;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(len, 0);
  ctx.lineTo(len - 24, -14);
  ctx.lineTo(len - 24, 14);
  ctx.closePath();
  ctx.fillStyle = color;
  ctx.fill();
  ellipse(ctx, (0.08 + 0.71 * ((p * 2) % 1)) * len, 0, 4, 4, '#fff9e1');
  ctx.restore();
}
function badge(ctx, x, y, text, color) {
  ctx.font = 'bold 26px system-ui, sans-serif';
  const w = ctx.measureText(text).width + 34;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 23, w, 46, 15);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}
function bottleDetail(ctx, n, v, p, angle, t) {
  const { open, isolated, dew } = bottleState(n, v, p);
  if (isolated) {
    badge(ctx, 420, 325, 'Q = 0', '#163b52');
    return;
  }
  // The glass shell is a cylinder. Rotate the droplets with its surface,
  // culling the far side and foreshortening the drops at the silhouette.
  for (let j = 0; j < 54; j++) {
    const a = (j * 2.4 + angle - 0.28) % tau;
    if (cos(a) < 0.17) continue;
    const s = clamp(dew * 1.46 - 0.47 * ((j * 0.27) % 1));
    if (!s) continue;
    const x = 420 + 122 * sin(a),
      y = 224 + ((j * 43) % 155) + 61 * cos(a) + s * s * (j % 4) * 6;
    const r = (4.1 + 2.1 * (j % 4)) * s;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(cos(a) ** 0.55, 1.16);
    ellipse(ctx, 0, 1, r + 1, r + 1, '#09557793');
    ball(ctx, 0, 0, r, '#faffff', '#7ae3ff', '#1276ab');
    ctx.restore();
  }
  for (let i = 0; i < 3; i++) arrow(ctx, 130, 269 + i * 47, 142, 0, '#de5c20', p + i / 6);
  badge(ctx, 194, 212, t('Heat', 'තාපය'), '#a63c17');
  if (open && p > 0.31) {
    arrow(ctx, 405, 139, -52, -75, '#03786c', p);
    arrow(ctx, 457, 52, -11, 83, '#03786c', p);
    badge(ctx, 568, 69, t('Air', 'වාතය'), '#076e69');
  } else if (!open) {
    const x = 663,
      y = 306;
    ctx.beginPath();
    ctx.moveTo(502, 362);
    ctx.lineTo(x - 56, y + 33);
    ctx.strokeStyle = '#176389';
    ctx.lineWidth = 3;
    ctx.stroke();
    ellipse(ctx, x, y, 73, 73, '#fff');
    ellipse(ctx, x, y, 68, 68, '#17557c');
    const g = ctx.createLinearGradient(x - 64, y - 64, x + 64, y + 64);
    g.addColorStop(0, '#8af5fc');
    g.addColorStop(1, '#096898');
    ellipse(ctx, x, y, 64, 64, g);
    for (const [dx, dy, r] of [
      [-11, 2, 28],
      [29, -21, 12],
      [24, 24, 9],
      [-29, -32, 7],
    ])
      if (dew > 0) ball(ctx, x + dx, y + dy, dew * r, '#ffffff', '#83def9', '#12629c');
    badge(ctx, x, 410, 'H₂O', '#16577b');
  }
}
function molecularDetail(ctx, molecules, point, n, p, t) {
  const [, rim] = point(0, 3.81, 0);
  ellipse(ctx, 420, rim, 214, 107, '#aedce826');
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#549db59c';
  ctx.stroke();
  // Construction lines pick out the ordered lattice before it melts.
  ctx.save();
  ctx.strokeStyle = '#5f99b5a8';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([5, 6]);
  molecules.forEach(({ phase, xyz }, i) => {
    if (phase !== 's') return;
    for (const j of [i % 3 < 2 ? i + 1 : -1, i % 9 < 6 ? i + 3 : -1, i + 9]) {
      if (molecules[j]?.phase !== 's') continue;
      const [x, y] = point(...xyz),
        [a, b] = point(...molecules[j].xyz);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(a, b);
      ctx.stroke();
    }
  });
  ctx.restore();
  const atoms = [];
  for (const {
    xyz: [x, y, z],
    spin,
  } of molecules) {
    atoms.push([...point(x, y, z), 20]);
    for (const a of [spin - 0.912, spin + 0.912]) {
      const tilt = spin * 0.62;
      atoms.push([
        ...point(
          x + 0.256 * cos(a) * cos(tilt),
          y + 0.256 * sin(a),
          z + 0.256 * cos(a) * sin(tilt),
        ),
        12,
      ]);
    }
  }
  atoms.sort((a, b) => a[2] - b[2]);
  for (const [x, y, , r] of atoms) {
    if (r === 20) ball(ctx, x, y, r, '#ffdbbd', '#ff634d', '#ac1432');
    else ball(ctx, x, y, r, '#ffffff', '#f8ffff', '#789bb2');
  }
  const heatIn = n !== 2 && n !== 3;
  for (const d of [-1, 1])
    arrow(
      ctx,
      420 + d * (heatIn ? 357 : 246),
      300,
      d * (heatIn ? -111 : 111),
      0,
      heatIn ? '#d65820' : '#1678b1',
      p,
    );
  badge(
    ctx,
    420,
    52,
    t(heatIn ? 'Heat in' : 'Heat out', heatIn ? 'තාපය ඇතුළට' : 'තාපය පිටතට'),
    heatIn ? '#af411b' : '#13628c',
  );
}
function cupDetail(ctx, n, v, p, point, t) {
  const s = reactionState(n, v, p);
  const measuring = n === 2;
  const [x, y] = point(measuring ? -1.75 : 1.84, measuring ? 3.58 : 4.13, 0);
  badge(
    ctx,
    x,
    Math.max(33, y - 38),
    measuring ? Math.round(s.volume) + ' mL' : s.temp.toFixed(1) + ' °C',
    '#133b53',
  );
  if (measuring) return;
  const [cx, cy] = point(-0.63, 1.52, 0);
  // A magnified energy balance keeps the signs visible even behind the cup.
  if (n === 1 || n === 3) {
    const left = cx > 420 ? 104 : 736;
    const amount = (s.heat / 1000).toFixed(2);
    badge(ctx, left, 210, t('Reaction', 'ප්‍රතික්‍රියාව'), '#a23b12');
    badge(ctx, left, 263, '−' + amount + ' kJ', '#a23b12');
    arrow(ctx, left, 302, 0, 69, '#db641c', p);
    badge(ctx, left, 406, t('Solution', 'ද්‍රාවණය'), '#056779');
    badge(ctx, left, 459, '+' + amount + ' kJ', '#056779');
  }
  if (n === 4 && s.loss > 0) {
    const dir = cx > 420 ? 1 : -1;
    arrow(ctx, cx + dir * 145, cy, dir * (54 + 160 * s.loss), -64, '#d95323', p);
    badge(ctx, cx + dir * 220, cy - 113, t('Loss', 'හානිය') + ' ' + v + '%', '#ac411a');
  }
}
export function thermochemistryModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.38, true);
  const particles = { coldBottle: bottle, phaseChamber: chamber, reactionCup: cup }[id](b, n, v, p);
  const offset = id === 'phaseChamber' ? 1.24 : 0.98;
  for (const part of b.parts) part[1] -= offset;
  const point = (x, y, z) => b.projectPoint(x, y - offset, z);
  function lettering(canvas, t) {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    if (id === 'coldBottle') bottleDetail(ctx, n, v, p, angle, t);
    if (id === 'phaseChamber') molecularDetail(ctx, particles, point, n, p, t);
    if (id === 'reactionCup') cupDetail(ctx, n, v, p, point, t);
    ctx.restore();
  }
  return { parts: b.parts, pins: [], lettering };
}
export function thermochemistryView(id, n, v, t, lesson, p = 1) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'coldBottle') {
    const { ice, water, open, isolated } = bottleState(n, v, p);
    return show(
      [t('Ice', 'අයිස්'), Math.round(ice) + ' g'],
      [t('Water', 'ජලය'), 200 - Math.round(ice) + ' g'],
      [
        t('Cap', 'පියන'),
        open
          ? t('Off', 'විවෘතයි')
          : isolated
            ? t('Insulated', 'පරිවරණය කළ')
            : t('Sealed', 'වසා ඇත'),
      ],
    );
  }
  if (id === 'phaseChamber') {
    const { counts } = particleState(n, v, p);
    return show(
      [t('Solid', 'ඝන'), counts.s],
      [t('Liquid', 'ද්‍රව'), counts.l],
      [t('Gas', 'වායු'), counts.g],
    );
  }
  const { temp, rise, volume, heat, enthalpy } = reactionState(n, v, p);
  if (n === 2)
    return show(
      [t('Concentration', 'සාන්ද්‍රණය'), '1.0 mol/L'],
      ['V', (volume / 1000).toFixed(3) + ' L'],
      ['n', 'c × V'],
    );
  if (n === 3)
    return show(
      [t('Solution', 'ද්‍රාවණය'), '+' + (heat / 1000).toFixed(2) + ' kJ'],
      ['n', '0.050 mol'],
      ['ΔH', '−q / n'],
    );
  if (n === 4)
    return show(
      ['ΔT', rise.toFixed(2) + ' K'],
      [
        t('Estimate', 'ඇස්තමේන්තුව'),
        'ΔH ≈ ' + (heat ? '−' : '') + Math.abs(enthalpy).toFixed(2) + ' kJ/mol',
      ],
    );
  const h = rise * 4.8;
  return {
    title,
    content: `<svg class="sfScale" viewBox="0 0 360 66" role="img" aria-label="25 °C → ${temp.toFixed(1)} °C, ΔT = ${rise.toFixed(1)} K" fill="#21465a" font-size="12">
 <text x="3" y="15">35 °C</text><text x="3" y="62">25 °C</text>
 <path d="M46 10H207M46 34H207M46 58H207" fill="none" stroke="#c2d6df" stroke-dasharray="3 3"/>
 <path d="M46 10V58H207" fill="none" stroke="#35546a"/>
 <path d="M46 58H69L${69 + 112 * p} ${58 - h}h20" fill="none" stroke="#de5620" stroke-width="3"/>
 <circle cx="${89 + 112 * p}" cy="${58 - h}" r="4" fill="#de5620"/>
 <text x="225" y="25">T = ${temp.toFixed(1)} °C</text>
 <text x="225" y="49" fill="#a5380e">ΔT = ${rise.toFixed(1)} K</text>
 </svg>`,
  };
}
