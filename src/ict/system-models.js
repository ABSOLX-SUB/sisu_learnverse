import { produceBench } from '../ag/produce-bench.js';
import { ink, teal, white, steel, gold, sky, red } from '../ag/field.js';
import { keyboard, screen, printer, number, mint, dark, violet } from './bench.js';
import { systemCourse, allocated, fileMask, states, schedule, translate } from './systems.js';
const lessons = systemCourse((a) => a);
const copper = 'e18338',
  sea = '075a61';
const tr = (s, t) => t(...s.split('~'));
const lerp = (a, b, k) => a + (b - a) * k;
const freeBlocks = allocated(fileMask);
export function machine(id, n, v, p = 1) {
  const q = lessons[id].steps[n],
    d = q.dial,
    k = d || q.answer === v ? p : 0;
  const a = d ? d.start + Math.round(((v - d.start) * p) / d.step) * d.step : v;
  if (id === 'taskDesk') {
    const apps =
      n === 0
        ? p === 1
          ? v
          : (k >= 0.33 ? v & 2 : 0) | (k >= 0.7 ? v & 1 : 0)
        : n === 1
          ? 3
          : n === 2
            ? a
            : 2;
    const used = 128 + (apps & 2 ? 96 : 0) + (apps & 1 ? 32 : 0);
    return { n, k, apps, used, free: 512 - used, focus: n === 1 ? Math.floor(k * 5) % 2 : 0 };
  }
  if (id === 'blockStore') {
    const blocks =
      n === 0
        ? freeBlocks.slice(0, a)
        : n === 1
          ? allocated(v).slice(0, Math.round(allocated(v).length * p))
          : allocated(fileMask);
    const count = n === 0 ? a : blocks.length;
    return {
      n,
      k,
      blocks,
      count,
      capacity: 4 * blocks.filter((i) => freeBlocks.includes(i)).length,
      unused: n === 2 ? a : 0,
    };
  }
  if (id === 'processRail') {
    const time = n === 3 ? 3 + 2 * k : lerp(d.start, v, p);
    return { n, k, time, event: Math.round(time) };
  }
  if (id === 'timeSlice') {
    const slice = n === 0 ? a : n === 3 ? 5 : 2;
    return { n, k, slice, ...schedule(slice), cursor: n === 1 ? a : n === 2 ? a * 2 : 8 * k };
  }
  const page = n === 0 ? a : 2,
    frame = n === 2 ? a : 5;
  return { n, k, page, frame, ...(n === 0 ? { start: page * 1024 } : translate(2500, frame)) };
}
function desktop(b, s) {
  const { apps, n, k, used, focus } = s;
  screen(b, -1.68, 1.44, -0.48, teal);
  keyboard(b, -1.68, 0.602, k);
  if (apps & 2) {
    b.box(-1.88, 1.39, -0.34, 0.831, 0.619, 0.047, white);
    for (let j = 0; j < 4; j++)
      b.box(
        -1.96,
        1.585 - j * 0.119,
        -0.308,
        0.538 - (j % 2) * 0.131,
        0.052,
        0.022,
        j ? steel : teal,
      );
  }
  if (apps & 1) {
    b.box(-1.257, 1.37, -0.242, 0.472, 0.631, 0.062, violet);
    b.box(-1.257, 1.573, -0.202, 0.389, 0.114, 0.02, mint);
    for (let i = 0; i < 9; i++)
      b.box(
        -1.38 + (i % 3) * 0.121,
        1.413 - Math.floor(i / 3) * 0.124,
        -0.202,
        0.087,
        0.079,
        0.033,
        i === 8 ? gold : white,
      );
  }
  b.box(-0.25, 1.056, -0.36, 0.737, 1.587, 1.076, ink);
  for (let i = 0; i < 6; i++) b.box(-0.25, 1.654 - 0.102 * i, 0.191, 0.531, 0.041, 0.036, dark);
  b.tube(-0.25, 1.89, -0.31, 0.298, 0.077, focus ? gold : mint);
  b.box(-0.25, 0.824, 0.2, 0.377, 0.104, 0.04, focus ? gold : mint);
  b.box(1.49, 1.161, -0.563, 2.378, 1.78, 0.294, sea);
  for (let i = 0; i < 16; i++) {
    const x = 0.571 + (i % 8) * 0.26,
      y = 1.663 - Math.floor(i / 8) * 0.578;
    b.box(
      x,
      y,
      -0.378,
      0.216,
      0.495,
      0.103,
      i >= used / 32 ? dark : i < 4 ? steel : i < 4 + (apps & 2 ? 3 : 0) ? mint : gold,
    );
    b.box(x, y - 0.176, -0.314, 0.116, 0.047, 0.03, i < used / 32 ? white : ink);
    b.box(x, 0.479, -0.38, 0.139, 0.261, 0.113, gold);
  }
  b.box(1.52, 0.42, 0.693, 2.363, 0.286, 0.927, ink);
  for (let i = 0; i < 2; i++) {
    const x = 0.987 + i * 1.065;
    b.box(
      x,
      0.637,
      0.693,
      0.883,
      0.163,
      0.682,
      apps & (2 >> i) ? (focus === i ? mint : gold) : steel,
    );
    if (n === 3 && i === 1) {
      b.box(x, 0.785, 0.693, 0.663, 0.107, 0.442, teal);
      b.box(x, 1.489 - 0.64 * k, 0.692, 0.595, 0.04, 0.419, white);
    }
  }
}
function storage(b, s) {
  const { n, k, blocks, unused } = s;
  b.box(0, 1.136, -0.669, 5.499, 1.716, 0.38, ink);
  b.box(0, 1.146, -0.449, 5.242, 1.461, 0.105, dark);
  for (let i = 0; i < 10; i++) {
    const x = ((i % 5) - 2) * 1.017,
      y = i < 5 ? 1.51 : 0.82,
      j = blocks.indexOf(i + 1);
    const free = freeBlocks.includes(i + 1);
    const c = j >= 0 ? (n === 1 && !free ? red : mint) : free ? sky : steel;
    b.box(x, y, -0.358, 0.932, 0.603, 0.119, j < 0 ? ink : sea);
    number(b, x, y + 0.035, -0.282, i + 1, c, 0.83);
    for (let m = 0; m < 4; m++)
      b.box(
        x - 0.312 + 0.208 * m,
        y - 0.24,
        -0.273,
        0.171,
        0.053,
        0.05,
        j < 0 ? dark : j * 4 + m < 10 ? c : gold,
      );
  }
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 1.02,
      active = j < s.count;
    b.box(x, 0.366, 0.58, 0.96, 0.198, 1.066, ink);
    if (!active) continue;
    if (!blocks[j] || !freeBlocks.includes(blocks[j])) {
      b.box(x, 0.529, 0.58, 0.81, 0.087, 0.11, red);
      continue;
    }
    const y = 0.629 + (n === 3 ? k * 0.415 : 0);
    b.box(x, y, 0.58, 0.871, 0.289, 0.926, n === 3 ? violet : teal);
    for (let m = 0; m < 4; m++)
      b.box(
        x - 0.292 + m * 0.195,
        y + 0.17,
        0.58,
        0.149,
        0.074,
        0.733,
        n === 2 && j === 2 && m >= 4 - unused ? gold : j * 4 + m < 10 ? mint : steel,
      );
    number(b, x, y, 1.065, blocks[j], white, 0.494);
  }
}
const railX = [-1.77, 0, 1.77];
const locations = [
  [0, 0],
  [1, 0],
  [2, 1],
  [0, 1],
  [1, 0],
  [3, 1],
];
function rail(b, s) {
  const { time, event } = s;
  for (const [i, x] of railX.entries()) {
    const c = [sky, mint, gold][i];
    b.box(x, 0.37, 0, 1.68, 0.21, 2.411, ink);
    b.box(x, 0.488, 0, 1.54, 0.045, 2.278, sea);
    b.box(x, 1.145, -0.907, 1.51, 1.32, 0.191, dark);
    b.box(x, 1.698, -0.789, 1.308, 0.095, 0.048, c);
    if (i === 0) {
      for (let j = 0; j < 3; j++)
        b.box(x, 1.457 - j * 0.229, -0.775, 1.025 - 0.182 * j, 0.128, 0.082, c);
    } else if (i === 1) {
      for (let j = -1; j <= 1; j++)
        for (const side of [-1, 1]) {
          b.box(x + side * 0.464, 1.134 + j * 0.202, -0.759, 0.212, 0.087, 0.08, gold);
          b.box(x + 0.202 * j, 1.134 + side * 0.421, -0.759, 0.078, 0.151, 0.08, gold);
        }
      b.box(x, 1.134, -0.714, 0.778, 0.728, 0.14, teal);
      b.box(x, 1.134, -0.62, 0.536, 0.502, 0.06, c);
    } else {
      for (let j = 0; j < 3; j++) {
        b.box(x, 1.437 - j * 0.307, -0.753, 1.212, 0.246, 0.122, steel);
        b.box(x + 0.403, 1.437 - j * 0.307, -0.676, 0.144, 0.086, 0.048, event === 2 ? c : ink);
      }
    }
  }
  for (let i = 0; i < 2; i++) {
    const l = Math.floor(time),
      r = Math.ceil(time),
      p = time - l;
    const a = locations[l][i],
      z = locations[r][i],
      x = lerp(railX[a] ?? 0, railX[z] ?? 0, p);
    const y = 0.715 + (a !== z ? Math.sin(p * Math.PI) * 0.48 : 0) + (z === 3 ? p : 0);
    if (a === 3) continue;
    b.box(x, y, i ? 0.792 : 0.006, 1.075, 0.365, 0.634, i ? copper : teal);
    b.box(x, y + 0.206, i ? 0.792 : 0.006, 0.786, 0.055, 0.47, i ? gold : mint);
    for (let j = 0; j <= i; j++)
      b.box(x + j * 0.22 - i * 0.11, y, i ? 1.119 : 0.336, 0.107, 0.223, 0.031, white);
  }
}
function timeline(b, s) {
  const { slots, cursor } = s;
  const marking = s.n === 1 || s.n === 2;
  let waiting = 0;
  b.box(0, 1.14, -0.709, 5.565, 1.718, 0.242, ink);
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.666;
    for (let j = 0; j < 2; j++) {
      const y = j ? 0.846 : 1.534,
        match = slots[i] === (j ? 'Q' : 'P');
      b.box(x, y, -0.515, 0.611, 0.618, 0.19, match ? (j ? copper : teal) : dark);
      if (match) number(b, x, y, -0.405, i + 1, white, 0.848);
      else if (marking && i < s.end[j] && (s.n === 2 || j === 0)) {
        // A gap counts as waiting only until that process finishes.
        b.box(x, y, -0.403, 0.395, 0.127, 0.044, waiting++ < cursor ? white : steel);
      }
    }
    const h = !marking && i < cursor ? 0.441 : 0.146;
    b.box(x, 0.31, 0.617, 0.62, 0.092, 1.12, ink);
    b.box(x, 0.367 + h / 2, 0.615, 0.583, h, 0.993, slots[i] === 'P' ? mint : gold);
  }
  if (marking) {
    for (let i = 0; i < cursor; i++)
      b.box(
        (i - (cursor - 1) / 2) * 0.395,
        2.059,
        -0.703,
        0.313,
        0.109,
        0.187,
        i < waiting ? mint : red,
      );
    return;
  }
  const x = (cursor - 4) * 0.666;
  b.box(x, 1.201, -0.338, 0.062, 1.565, 0.054, white);
  b.box(x, 2.053, -0.361, 0.206, 0.162, 0.156, red);
  b.box(x, 0.419, -0.073, 0.126, 0.272, 0.222, red);
}
function memory(b, s) {
  const { n, k, page, frame } = s;
  for (let i = 0; i < 4; i++) {
    const y = 0.572 + i * 0.434;
    b.box(-2.096, y, -0.35, 1.262, 0.377, 1.118, i === page ? violet : ink);
    b.box(-2.415, y, 0.232, 0.32, 0.146, 0.06, i === page ? gold : steel);
    number(b, -1.829, y, 0.23, i, white, 0.627);
  }
  b.box(-0.487, 0.49, 0.134, 1.19, 0.438, 1.431, sea);
  for (let i = 0; i < 6; i++)
    for (const side of [-1, 1])
      b.box(-0.487 + side * 0.618, 0.508, -0.369 + i * 0.192, 0.142, 0.14, 0.108, gold);
  b.box(-0.487, 0.787, 0.121, 0.861, 0.19, 1.071, dark);
  b.box(-0.487, 0.911, 0.121, 0.66, 0.072, 0.81, mint);
  if (n < 3) {
    b.box(1.591, 1.196, -0.367, 2.49, 1.842, 0.326, teal);
    for (let i = 0; i < 8; i++) {
      const x = 0.738 + (i % 4) * 0.569,
        y = i < 4 ? 1.586 : 0.846;
      b.box(x, y, -0.119, 0.495, 0.658, 0.184, n === 2 && frame === i ? violet : dark);
      number(b, x, y, -0.01, i, n === 2 && frame === i ? gold : sky, 0.891);
      b.box(x, 0.421, -0.113, 0.363, 0.224, 0.193, gold);
    }
    b.box(
      lerp(-2.09, n === 2 ? 0.738 + (frame % 4) * 0.569 : -0.487, k),
      0.569 + 0.505 * Math.sin(k * Math.PI),
      1.082,
      0.445,
      0.414,
      0.432,
      gold,
    );
  } else {
    printer(b, 1.916, k);
    for (let j = 0; j < (k < 0.5 ? 2 : 1); j++)
      b.box(
        0.611 + 0.31 * k,
        0.384 + j * 0.144,
        -0.06 + 0.11 * j,
        0.553,
        0.087,
        0.922,
        j === 1 ? gold : white,
      );
  }
}
const models = {
  taskDesk: desktop,
  blockStore: storage,
  processRail: rail,
  timeSlice: timeline,
  pageBridge: memory,
};
function readings(id, s, t) {
  const { n, k } = s;
  switch (id) {
    case 'taskDesk':
      return [
        [t('Apps', 'යෙදුම්'), (s.apps & 1) + (s.apps >> 1)],
        [t('Used', 'භාවිතය'), s.used + ' MiB'],
        [t('Free', 'හිස්'), s.free + ' MiB'],
      ];
    case 'blockStore':
      return [
        [t('Blocks', 'බ්ලොක්'), s.count],
        [t('Reserved', 'වෙන් කළ'), s.capacity + ' KiB'],
        [
          n === 2 ? t('Marked', 'සලකුණු කළ') : t('File', 'ගොනුව'),
          (n === 2 ? s.unused : 10) + ' KiB',
        ],
      ];
    case 'processRail':
      return [
        ['P', tr(states[s.event][0], t)],
        ['CPU', s.event === 0 ? '—' : s.event === 1 || s.event === 4 ? 'P' : 'Q'],
        ['Q', tr(states[s.event][1], t)],
      ];
    case 'timeSlice':
      return [
        [n === 3 ? 'FCFS' : t('Slice', 'කොටස'), n === 3 ? 'P → Q' : s.slice + ' ms'],
        [t('P finish', 'P නිමාව'), s.end[0] + ' ms'],
        [t('Q finish', 'Q නිමාව'), s.end[1] + ' ms'],
      ];
    case 'pageBridge':
      if (n === 0)
        return [
          ['VA', '2500'],
          [t('Page', 'පිටුව'), s.page],
          [t('Range', 'පරාසය'), s.start + '–' + (s.start + 1023)],
        ];
      if (n === 1)
        return [
          ['VA', '2500'],
          [t('Base', 'ආරම්භය'), '2048'],
          [t('Offset', 'විස්ථාපනය'), k === 1 ? s.offset : '?'],
        ];
      if (n === 2)
        return [
          [t('Frame', 'රාමුව'), s.frame],
          [t('Offset', 'විස්ථාපනය'), s.offset],
          ['PA', s.physical],
        ];
      return [
        [t('Editor', 'සංස්කාරකය'), t('Active', 'සක්‍රිය')],
        [t('Queue', 'පෝලිම'), k < 0.5 ? 2 : 1],
        [t('Printer', 'මුද්‍රකය'), k < 0.5 ? 'A' : 'B'],
      ];
  }
}
export function systemModel(id, n, v, angle = 0, p = 1) {
  const s = machine(id, n, v, p);
  return produceBench(
    angle,
    0.75,
    (b) => models[id](b, s),
    (t) => readings(id, s, t),
  );
}
export function systemView(id, n, v, t, course, p = 1) {
  const s = machine(id, n, v, p);
  const title = course.steps[n].label;
  const strip = (...parts) => ({
    title,
    content: parts.map((text) => '<span><b>' + text + '</b></span>').join(''),
  });
  if (id === 'taskDesk')
    return strip(
      'OS 128',
      t('Editor', 'සංස්කාරකය') + ' ' + (s.apps & 2 ? 96 : 0),
      t('Calculator', 'ගණකය') + ' ' + (s.apps & 1 ? 32 : 0) + ' MiB',
    );
  if (id === 'blockStore') {
    if (n === 0 && s.count > freeBlocks.length)
      return strip(t('Only 3 blocks free', 'හිස් බ්ලොක් 3 ක් පමණි'), '12 KiB');
    if (n === 0)
      return strip(
        s.blocks.length + ' × 4 KiB',
        s.capacity + (s.capacity < 10 ? ' &lt; ' : ' ≥ ') + '10 KiB',
      );
    if (n === 1)
      return strip(
        s.blocks.length > 3 ? s.count + t(' selected', ' ක් තෝරා ඇත') : s.blocks.join(' → ') || '∅',
        s.blocks.some((i) => !freeBlocks.includes(i))
          ? t('Occupied block', 'භාවිතයේ ඇති බ්ලොක්')
          : s.capacity + ' KiB',
      );
    return strip(n === 2 ? '4 + 4 + 2 KiB' : '[2, 5, 9]', n === 2 ? '12 − 10 KiB' : '10 KiB');
  }
  if (id === 'processRail')
    return strip(
      s.event + ' · ' + tr(states[s.event][2], t),
      'P → ' + tr(states[s.event][0], t),
      'Q → ' + tr(states[s.event][1], t),
    );
  if (id === 'timeSlice')
    return {
      title,
      content:
        '<div class="ictTable osTime"><span>ms<b>CPU</b></span>' +
        s.slots
          .map(
            (who, i) =>
              '<span class="' +
              (who === 'P' ? 'osP' : 'osQ') +
              '">' +
              i +
              '–' +
              (i + 1) +
              '<b>' +
              who +
              '</b></span>',
          )
          .join('') +
        '</div>',
    };
  if (n === 0) return strip('VA 2500', s.start + ' ≤ VA &lt; ' + (s.start + 1024) + ' ?');
  if (n === 1) return strip('2500 − 2048', s.k === 1 ? '452 B' : t('Offset', 'විස්ථාපනය') + ' ?');
  if (n === 2) return strip(s.frame + ' × 1024 + 452', s.physical + ' B');
  return strip(
    t('Printing', 'මුද්‍රණය') + ' · ' + (s.k < 0.5 ? 'A' : 'B'),
    t('Queue', 'පෝලිම') + ' · ' + (s.k < 0.5 ? 'B → C' : 'C'),
  );
}
