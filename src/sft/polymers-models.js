import { bench } from '../bst/bench.js';
import { badge } from './lab-art.js';
import { tray, rod, bead, drawBeads, glass, drawGlass } from './biomolecules-models.js';

const navy = '173453',
  steel = '91a9ba',
  silver = 'c7d7df',
  teal = '008d86',
  gold = 'ffb52d',
  blue = '3378d7',
  white = 'f7fcfe',
  coral = 'dd4435';
const ease = (x) => {
  const a = Math.min(1, Math.max(x, 0));
  return a * a * (3 - 2 * a);
};

// Condensed structural diagram. Each colour tracks one ethene molecule.
export function chainState(n, v, p = 1) {
  const count = n === 1 || n === 3 ? v : n === 2 ? 2 : 3;
  const merge = ease((p - 0.08) / 0.78),
    join = ease((p - 0.48) / 0.44);
  // In step 1 the last ethene stays unjoined, so its double bond can be compared with the chain.
  const free = n === 0 ? count - 1 : -1;
  const nodes = [];
  for (let i = 0; i < count; i++) {
    const m = i === free ? 0 : merge;
    const mid = (i - (count - 1) / 2) * (2.42 - 0.25 * m);
    for (const sign of [-1, 1])
      nodes.push({
        x: mid + sign * (0.59 - 0.0475 * m),
        y: 2.23 + (i % 2 ? -0.73 : 0.6) * (1 - m) + sign * 0.4 * m,
        label: 'CH₂',
        r: 0.42,
        color: [teal, blue, coral][i],
      });
  }
  return { nodes, count, join, free, split: 0.142 * (1 - ease((p - 0.18) / 0.34)) };
}
function chain(b, n, v, p) {
  tray(b);
  const { nodes, count, join, free, split } = chainState(n, v, p);
  for (let i = 0; i < count; i++) {
    const a = nodes[i * 2],
      c = nodes[i * 2 + 1];
    const x = (a.x + c.x) / 2;
    b.tube(x, 0.36, 0, 1.75, 0.1, navy);
    b.tube(x, 0.42, 0, 1.6, 0.055, a.color);
    b.tube(x, 0.46, 0, 1.4, 0.045, steel);
    b.tube(x, 0.49, 0, 1.32, 0.035, navy);
    const gap = i === free ? 0.142 : split;
    for (const off of gap > 0 ? [-gap, gap] : [0]) rod(b, a, c, 0.16, silver, off);
    if (join > 0 && i > 0 && i !== free) rod(b, nodes[i * 2 - 1], a, 0.2 * join, gold);
  }
  if (join > 0)
    for (const d of [-1, 1]) {
      const edge = d < 0 ? nodes[0] : nodes.at(free < 0 ? -1 : -3);
      rod(b, edge, { x: edge.x + 0.75 * d, y: edge.y - 0.55 * d }, 0.18 * join, gold);
    }
  for (const node of nodes) bead(b, node);
  return (ctx, point) => {
    drawBeads(ctx, point, nodes);
    badge(
      ctx,
      420,
      77,
      p < 0.45
        ? count + ' × CH₂=CH₂'
        : p < 0.9
          ? 'CH₂=CH₂   →   –CH₂–CH₂–'
          : 'n CH₂=CH₂  →  [–CH₂–CH₂–]ₙ',
      '#173453',
    );
  };
}

const water = 3.16,
  thickness = 0.67;
export function floatState(n, v, p = 1) {
  const air = n === 2 || n === 3 ? v : n === 1 ? 10 : 0;
  function sample(mass, extra) {
    const density = mass / (10 + extra);
    const height = thickness * (1 + extra / 10);
    // Both specimens start fully submerged. Playback illustrates the final equilibrium, not speed.
    const target = density === 1 ? 1.52 : density > 1 ? 0.52 : water - density * height;
    return { density, height, base: 1.52 + (target - 1.52) * ease(p) };
  }
  return { air, pp: sample(9, 0), pet: sample(14, air) };
}
function tanks(b, n, v, p) {
  tray(b);
  const { pp, pet, air } = floatState(n, v, p);
  const pair = [
    [-1.57, pp, teal, 'PP'],
    [1.57, pet, coral, 'PET'],
  ];
  for (const [x, s, col] of pair) {
    glass(b, x, 2.15, 3.68);
    b.tube(x, 0.404, 0, 2.26, 0.054, col);
    b.tube(x, (0.51 + water) / 2, 0, 2.09, water - 0.51, blue, 1, 0.18);
    b.tube(x, water, 0, 2.09, 0.025, blue, 1, 0.38);
    b.tube(x, s.base + thickness / 2, 0, 1.24, thickness, col);
    for (const a of [0.08, 0.18, 0.88])
      b.tube(x, s.base + thickness * a, 0, 1.255, 0.028, a === 0.18 ? navy : white);
    if (s === pet && air) {
      const h = s.height - thickness;
      b.tube(x, s.base + thickness + h / 2, 0, 1.24, h, white, 1, 0.24);
      for (const z of [-0.59, 0.59]) b.tube(x, s.base + thickness + h / 2, z, 0.045, h, white);
      b.tube(x, s.base + s.height - 0.028, 0, 1.24, 0.056, gold);
    }
  }
  return (ctx, point, t) => {
    for (const [x, s, col, name] of pair) {
      drawGlass(ctx, point, x, 2.15, 3.68);
      const [u, y] = point(x, 3.68, 0);
      badge(
        ctx,
        u,
        Math.max(31, y - 91),
        s === pet && air ? t('PET + air', 'PET + වාතය') : name + '  ' + s.density.toFixed(2),
        col === teal ? '#00695e' : '#ae3921',
      );
    }
  };
}

export function flexState(n, v, p = 1) {
  const weights = n === 1 || n === 3 ? v : n === 2 ? 4 : 2;
  const load = (n === 3 ? 4 : 0) * (1 - ease(p)) + weights * ease(p);
  return { weights, load, a: 2 * load, b: 6 * load };
}
function rig(b, n, v, p) {
  tray(b);
  const { load, a, b: dropB } = flexState(n, v, p);
  const start = -2.01,
    length = 4.04,
    level = 2.96;
  const pair = [
    [-0.92, a, blue, 'A'],
    [0.92, dropB, teal, 'B'],
  ];
  for (const [z, drop, col] of pair) {
    b.box(-2.43, 0.44, z, 1.06, 0.26, 0.84, navy);
    b.box(-2.43, 1.66, z, 0.55, 2.23, 0.53, steel);
    b.box(-2.43, 1.66, z, 0.43, 2.23, 0.55, navy);
    for (const y of [level - 0.22, level + 0.22]) b.box(-2.43, y, z, 0.84, 0.3, 0.84, steel);
    b.tube(-2.43, level + 0.44, z, 0.26, 0.23, navy);
    b.tube(-2.43, level + 0.59, z, 0.43, 0.16, gold);
    b.box(-2.43, level + 0.68, z, 0.31, 0.035, 0.059, navy);
    b.box(-2.43, level, z, 0.85, 0.14, 0.66, col);
    // End-loaded cantilever. The deflection at fraction u is u²(3−u)/2 of the tip drop.
    const y = (u) => level - (drop * 0.047 * u * u * (3 - u)) / 2;
    for (let i = 0; i < 20; i++) {
      const left = y(i / 20),
        right = y((i + 1) / 20),
        dx = length / 20;
      b.box(
        start + (i + 0.5) * dx,
        (left + right) / 2,
        z,
        Math.hypot(dx, right - left) + 0.012,
        0.14,
        0.66,
        col,
        -1,
        Math.atan2(right - left, dx),
      );
    }
    const end = start + length,
      h = y(1);
    b.tube(end, h, z, 0.32, 0.24, navy);
    b.tube(end, h + 0.125, z, 0.24, 0.05, silver);
    if (load > 0) {
      b.tube(end, h - 0.37, z, 0.055, 0.58, steel);
      b.tube(end, h - 0.72, z, 0.77, 0.12, navy);
      for (let i = 0; i < load; i++) {
        const k = Math.min(1, load - i);
        b.tube(end, h - 0.66 + i * 0.126 + 0.06 * k, z, 0.69, 0.119 * k, gold);
      }
    }
  }
  return (ctx, point) => {
    for (const [z, drop, col, name] of pair) {
      const end = start + length;
      const [u, y] = point(end, level, z),
        [x, y2] = point(end, level - drop * 0.047, z);
      const [sx, sy] = point(start, level, z);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#193754a6';
      ctx.setLineDash([10, 7]);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(u, y);
      ctx.stroke();
      ctx.setLineDash([]);
      if (drop > 0) {
        ctx.beginPath();
        ctx.moveTo(u, y);
        ctx.lineTo(x, y2);
        ctx.strokeStyle = '#e26e18';
        ctx.stroke();
      }
      // In rear views the two tips can align as B bends. Stack their readings outside the rig.
      const rear = u < sx;
      const tx = rear
        ? Math.min(point(end, level, -0.92)[0], point(end, level, 0.92)[0]) - 91
        : x + 93;
      const ty = rear ? point(end, level - 0.047 * a, z)[1] : y2;
      if (rear) {
        ctx.beginPath();
        ctx.moveTo(x, y2);
        ctx.lineTo(tx, ty);
        ctx.strokeStyle = col === blue ? '#20509e' : '#00695e';
        ctx.stroke();
      }
      badge(
        ctx,
        tx,
        ty,
        name + '  ' + Number(drop.toFixed(1)),
        col === blue ? '#20509e' : '#00695e',
      );
    }
  };
}

const models = { peChain: chain, floatSort: tanks, flexBench: rig };
export const polymersExhibits = [
  (b) => chain(b, 0, 0, 1),
  (b) => tanks(b, 0, 0, 1),
  (b) => rig(b, 2, 0, 1),
];
export function polymersModel(id, n, v, angle = 0, p = 1) {
  const turn = ((Math.round((angle * 4) / Math.PI) % 8) + 8) % 8;
  const yaw = [11, -22, -39, -141, -169, -202, -219, -321][turn];
  const b = bench(0.66 - (yaw * Math.PI) / 180, true);
  const draw = models[id](b, n, v, p);
  const lift = 1.16;
  for (const part of b.parts) part[1] -= lift;
  const point = (x, y, z) => b.projectPoint(x, y - lift, z);
  function lettering(canvas, t = (a) => a) {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    draw(ctx, point, t);
    ctx.restore();
  }
  return { parts: b.parts, pins: [], lettering };
}

export function polymersView(id, n, v, t, lesson, p = 1) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'peChain') {
    const { count } = chainState(n, v, p);
    return show(
      [t('Ethene', 'එතීන්'), count + ' × C₂H₄'],
      [t('Carbon', 'කාබන්'), count * 2],
      [t('Hydrogen', 'හයිඩ්‍රජන්'), count * 4],
    );
  }
  if (id === 'floatSort') {
    const { pp, pet, air } = floatState(n, v, p);
    return show(
      ['PP', pp.density.toFixed(2) + ' g/cm³'],
      [t('Trapped air', 'සිර වූ වාතය'), air + ' cm³'],
      [air ? t('PET + air', 'PET + වාතය') : 'PET', pet.density.toFixed(2) + ' g/cm³'],
    );
  }
  const { a, b, weights } = flexState(n, v, p);
  return show(
    [t('A · Rigid', 'A · දෘඪ'), Number(a.toFixed(1)) + ' mm'],
    [t('Weights', 'පඩි ගණන'), weights],
    [t('B · Flexible', 'B · නම්‍ය'), Number(b.toFixed(1)) + ' mm'],
  );
}
