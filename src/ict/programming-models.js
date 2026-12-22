import { produceBench } from '../ag/produce-bench.js';
import { ink, steel, white, sky, teal, gold, red } from '../ag/field.js';
import { number, screen, mint, violet, dark, printer, keyboard } from './bench.js';
import { codingLessons } from './coding-lessons.js';
import { jobs, programmingCourse } from './programming.js';
const files = Object.fromEntries(
  codingLessons((a) => a).map((file) => [jobs.find((j) => j.page === file.page).id, file.name]),
);
// Keep the sample data visible when the introduction gives way to the question.
const inputs = {
  passPlan: 'marks = [35, 40, 60, 105]',
  moduleLine: 'raw = [35, 40, 105]',
  stopSignal: 'data = [3, 1, 5, -1, 8]',
  programStyles: 'marks = [35, 40, 60]',
  debugLoop: 'values = [2, 3, 4]',
  teamMath: 'n = 29',
  gradeBranches: '0–39 Retry · 40–74 Pass · 75–100 High',
  oddTrace: 'i ∈ {1, 3, 5, 7}',
  feeScope: 'n = 3',
  copyTray: 'a = [2, 4, 6]',
  scoreBook: '[(1, 35), (2, 60), (1, 50)]',
  csvReader: 'id,mark  /  1,35  /  2,60',
  pythonQuery: 'Result(mark) · 35, 40, 60, 85',
  firstMatch: 'values = [7, 3, 7, 9]',
  bubbleTrack: 'a = [5, 2, 4, 1]',
};
// Give a starting expression instead of showing the missing code in the question.
const blanks = {
  passPlan: { 3: 'if ___: print(0)' },
  moduleLine: { 0: 'raw = ___()', 3: '___(summary)' },
  programStyles: { 2: '___ = mark' },
  debugLoop: { 2: 'total ___ x' },
  teamMath: { 1: 'n = ___(raw)' },
  gradeBranches: { 1: 'elif ___:' },
  oddTrace: { 3: 'for i in range(1, ___, 2):' },
  copyTray: { 1: 'c = ___' },
  csvReader: { 0: 'with open("marks.csv", ___) as rows:' },
  pythonQuery: { 1: 'db.execute(sql, ___)' },
  bubbleTrack: { 0: 'if a[j] ___ a[j + 1]:' },
};
const lessons = programmingCourse((a) => a);
const palette = [teal, violet, '327db6', 'cf5a38', gold];
const clamp = (x) => Math.max(0, Math.min(1, x));
const pickBits = (labels, v) => labels.map((_, i) => !!(v & (1 << (labels.length - 1 - i))));

// Each comparison occupies one equal segment of the timeline, even a no-op.
export function bubbleFrame(n, p) {
  const a = [5, 2, 4, 1],
    moves = [];
  for (let end = a.length - 1; end > 0; end--) {
    for (let j = 0; j < end; j++) {
      const swap = a[j] > a[j + 1];
      moves.push({ before: [...a], j, swap });
      if (swap) [a[j], a[j + 1]] = [a[j + 1], a[j]];
    }
  }
  const [start, count] = [
    [0, 1],
    [0, 3],
    [3, 2],
    [5, 1],
  ][n];
  const completed = Math.min(count - 1, Math.floor(count * p));
  const { before, j, swap } = moves[start + completed];
  const fraction = p * count - completed;
  const after = [...before];
  if (swap && fraction === 1) [after[j], after[j + 1]] = [after[j + 1], after[j]];
  return { before, j, swap, fraction, after, comparison: start + completed + 1 };
}
export function programmingState(id, n, v, p = 1) {
  const q = lessons[id].steps[n],
    k = q.dial || v === q.answer ? clamp(p) : 0;
  const s = { id, n, k, value: Math.round(k * v), q };
  if (q.bitLabels) {
    const mask = pickBits(q.bitLabels, v);
    let left = Math.round(k * mask.filter(Boolean).length);
    s.flags = mask.map((x) => x && left-- > 0);
  }
  if (id === 'bubbleTrack') s.sort = bubbleFrame(n, k);
  if (id === 'firstMatch') {
    const values = [7, 3, 7, 9],
      target = [7, 3, 9, 5][n],
      match = values.indexOf(target);
    const visited = Math.ceil(k * (match < 0 ? values.length : match + 1));
    Object.assign(s, { values, target, visited, match: visited > match ? match : -1 });
  }
  return s;
}
function digit(b, x, y, z, v, col = white, size = 0.65) {
  if (v < 0) b.box(x - 0.15 * size, y, z, 0.18 * size, 0.052 * size, 0.024, col);
  number(b, x + (v < 0 ? 0.16 * size : 0), y, z, Math.abs(v), col, size);
}
function tile(b, x, z, v, color, h = 0.82, lift = 0, w = 1.02) {
  const y = 0.36 + lift;
  b.box(x, y + h / 2, z, w, h, 0.77, color);
  b.box(x, y + h - 0.035, z, w + 0.035, 0.085, 0.81, color);
  b.box(x, y + 0.31, z + 0.395, w * 0.9, 0.5, 0.03, dark);
  digit(b, x, y + 0.31, z + 0.417, v, white, String(v).length >= 3 ? 0.62 : 0.78);
  b.box(x, y + h + 0.022, z, w * 0.52, 0.026, 0.12, white);
}
function track(b, count) {
  b.box(0, 0.302, 0, 5.65, 0.084, 1.8, ink);
  for (const z of [-0.72, 0.72]) b.box(0, 0.369, z, 5.55, 0.068, 0.085, steel);
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * (5.25 / count);
    b.box(x, 0.316, 1.03, 0.59, 0.11, 0.42, ink);
    digit(b, x, 0.365, 1.254, i, mint, 0.34);
  }
}
function rack(b, values, mask, k) {
  const w = 5.25 / values.length;
  track(b, values.length);
  values.forEach((v, i) => {
    const x = (i - (values.length - 1) / 2) * w;
    const on = mask[i],
      rise = on ? 0.3 * clamp(k * 2) : 0;
    tile(
      b,
      x,
      -0.1,
      v,
      on ? palette[i] : steel,
      0.73 + Math.min(Math.abs(v) / 100, 0.8),
      rise,
      Math.min(w * 0.81, 1.23),
    );
    b.tube(x, 0.42, 0.63, 0.24, 0.09, on ? mint : steel);
  });
}
function sort(b, { sort: s }) {
  const { before, j, swap, fraction } = s;
  track(b, 4);
  const t = clamp((fraction - 0.16) / 0.74),
    progress = t * t * (3 - 2 * t);
  before.forEach((v, i) => {
    const dir = swap ? (i === j ? 1 : i === j + 1 ? -1 : 0) : 0;
    const arc = Math.sin(Math.PI * t);
    tile(
      b,
      (i - 1.5 + dir * progress) * 1.3125,
      -dir * arc * 0.67,
      v,
      palette[v - 1],
      0.62 + v * 0.23,
      dir === 1 ? arc * 0.32 : 0,
    );
  });
  b.box((j - 1) * 1.3125, 0.46, 0.79, 2.33, 0.1, 0.12, swap ? gold : mint);
}
function search(b, s) {
  const { values, visited, match, target, k } = s;
  rack(
    b,
    values,
    values.map((_, i) => i === match),
    k,
  );
  const last = values.includes(target) ? values.indexOf(target) : 3;
  const x = (clamp((k * (last + 1) - 0.5) / Math.max(last, 1)) * last - 1.5) * 1.3125;
  b.box(x, 1.25, -0.89, 0.105, 1.84, 0.12, ink);
  b.box(x, 2.11, -0.51, 0.14, 0.13, 0.94, gold);
  b.box(x, 2, 0, 0.89, 0.65, 0.19, ink);
  number(b, x, 2, 0.108, target, match >= 0 ? mint : gold, 0.87);
  for (let i = 0; i < visited; i++)
    b.box((i - 1.5) * 1.3125, 0.49, 0.765, 0.66, 0.075, 0.087, i === match ? mint : red);
}
function groups(b, s) {
  const { k, n, value } = s;
  const active = n === 2 ? Math.min(4, value) : n > 2 ? 4 : 0;
  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * 1.086;
    const on = i < active;
    b.box(x, 0.37, -0.05, 0.99, 0.215, 1.94, on ? teal : ink);
    for (let j = 0; j < 6; j++) {
      const z = (Math.floor(j / 2) - 1) * 0.54 - 0.075,
        px = x + ((j % 2) - 0.5) * 0.426;
      if (i === 4 && j === 5) {
        b.tube(px, 0.49, z, 0.32, 0.04, steel);
        continue;
      }
      const h =
        0.17 +
        0.47 *
          (n === 0 ? k : n === 1 ? 1 - k * 0.57 : on || (n === 3 && i === 4 && j < value) ? 1 : 0);
      b.tube(px, 0.47 + h / 2, z, 0.324, h, on ? mint : i === 4 ? gold : sky);
      b.tube(px, 0.48 + h, z, 0.25, 0.05, white);
    }
    b.box(x, 0.54, 1.025, 0.8, 0.46, 0.19, ink);
    number(b, x, 0.54, 1.135, i === 4 ? 5 : 6, on ? mint : gold, 0.62);
  }
}
function monitor(b, x, v, col = teal) {
  screen(b, x, 1.44, -0.48, col);
  if (v != null) digit(b, x, 1.395, -0.342, v, mint, 0.99);
}
function sumBench(b, s) {
  const { n, k, id, value } = s,
    debug = id === 'debugLoop',
    odd = id === 'oddTrace';
  const items = debug ? [2, 3, 4] : odd ? [1, 3, 5, 7] : [3, 1, 5, -1, 8];
  const limit = debug ? [1, 2, 3, 3][n] : odd ? [4, 3, 4, 4][n] : [0, 2, 4, 4][n];
  const ii = Math.floor(limit * k),
    arr = items.slice(0, ii).filter((x) => x >= 0);
  const total = debug && n < 2 ? (arr.at(-1) ?? 0) : arr.reduce((a, x) => a + x, 0);
  monitor(b, -1.65, total, debug && n === 1 ? red : teal);
  monitor(b, 0.15, s.q.dial && !s.flags ? value : ii, violet);
  b.box(1.92, 0.53, -0.44, 1.33, 0.52, 0.98, ink);
  b.tube(1.92, 0.89, -0.44, 0.75, 0.24, k === 1 ? mint : gold);
  items.forEach((v, i) =>
    tile(
      b,
      (i - (items.length - 1) / 2) * 1.04,
      0.72,
      v,
      v < 0 ? red : i < ii ? teal : steel,
      0.71,
      i === ii - 1 ? 0.15 : 0,
      0.86,
    ),
  );
}
function codeDesk(b, s) {
  const { n, k, id } = s;
  const col = id === 'runPath' ? [red, sky, red, teal][n] : [teal, sky, violet, gold][n];
  if (id === 'csvReader') printer(b, 1.94, k);
  else if (id === 'pythonQuery') {
    for (let i = 0; i < 4; i++) {
      b.tube(1.95, 0.49 + i * 0.333, -0.07, 1.254, 0.304, ink);
      b.tube(
        1.95,
        0.59 + i * 0.333,
        -0.07,
        1.268,
        0.065,
        (s.flags ?? [false, n !== 3, true, true])[i] ? mint : steel,
      );
    }
  } else {
    b.box(1.96, 1.02, -0.32, 1.13, 1.5, 1.13, ink);
    for (let i = 0; i < 4; i++)
      b.box(1.96, 0.56 + i * 0.295, 0.262, 0.94, 0.165, 0.07, i <= n ? col : steel);
  }
  const x = -0.86;
  b.box(x, 0.59, -0.61, 0.39, 0.65, 0.31, steel);
  b.box(x, 0.33, -0.54, 1.61, 0.12, 0.75, ink);
  b.box(x, 1.52, -0.51, 3.15, 1.83, 0.23, ink);
  b.box(x, 1.52, -0.38, 2.93, 1.61, 0.05, dark);
  for (let i = 0; i < 3; i++)
    b.box(x - 1.25 + i * 0.17, 2.17, -0.34, 0.09, 0.09, 0.036, [red, gold, mint][i]);
  for (let j = 0; j < 4; j++) {
    const y = 1.89 - j * 0.29;
    if (j === n) b.box(x, y, -0.341, 2.79, 0.245, 0.03, '305066');
    const a = x - 1.16 + (j === 1 ? 0.26 : 0);
    b.box(a, y, -0.316, 0.32, 0.11, 0.03, j === n ? col : violet);
    const w = (0.65 + (3 - j) * 0.22) * (n === j ? k : 1);
    if (w > 0) b.box(a + 0.24 + w / 2, y, -0.313, w, 0.11, 0.03, j === n ? mint : steel);
  }
  keyboard(b, x, 0.67, k);
  if (s.flags)
    s.flags.forEach((on, i) =>
      b.tube(0.29, 0.321, -0.04 + i * 0.335, 0.226, 0.11, on ? mint : steel),
    );
}
function copyRack(b, s) {
  const { n, k, value, flags } = s;
  for (let row = 0; row < 2; row++) {
    const z = row ? 0.65 : -0.67;
    b.box(0, 0.338, z, 5.23, 0.153, 1.04, ink);
    if (row === 1 && n === 0 && value < 2) continue;
    const linked = row === 0 && (n === 3 || flags?.[0]);
    [linked ? 9 : 2, 4, 6].forEach((v, i) =>
      tile(b, (i - 1) * 1.36, z, v, row ? teal : violet, 0.75, row && n === 1 ? 0.44 * (1 - k) : 0),
    );
  }
  [0, 1, 2].forEach((i) =>
    b.tube(
      -2.61,
      0.467,
      -0.68 + 0.64 * i,
      0.33,
      0.26,
      (flags ? flags[i] : i <= n + 1) ? gold : steel,
    ),
  );
}
function render(b, s) {
  const { id, n, k, flags, value } = s;
  switch (id) {
    case 'bubbleTrack':
      sort(b, s);
      break;
    case 'firstMatch':
      search(b, s);
      break;
    case 'teamMath':
      groups(b, s);
      break;
    case 'stopSignal':
    case 'debugLoop':
    case 'oddTrace':
      sumBench(b, s);
      break;
    case 'runPath':
    case 'csvReader':
    case 'pythonQuery':
      codeDesk(b, s);
      break;
    case 'copyTray':
      copyRack(b, s);
      break;
    case 'passPlan':
      rack(
        b,
        n === 1 ? [35, 40, 60] : [35, 40, 60, 105],
        flags ?? [false, n === 2, n === 2, false],
        k,
      );
      break;
    case 'gradeBranches':
      rack(
        b,
        n === 0 ? [-1, 0, 100, 101] : [39, 40, 74, 75],
        flags ?? [n === 3, false, false, n === 1],
        k,
      );
      break;
    case 'scoreBook':
      rack(b, [35, 60, 50], flags ?? [n < 2, n > 0, n > 2], k);
      break;
    case 'programStyles':
      rack(b, [35, 40, 60], flags ?? [false, true, n === 1], k);
      break;
    case 'moduleLine':
    case 'feeScope': {
      const values =
        id === 'feeScope'
          ? [
              [3, 50, 90],
              [3, 50, 150],
              [3, 20, 60],
              [150, 60, 90],
            ][n]
          : [
              [35, 40, 105],
              [35, 40, 105],
              [2, 75, 0],
              [2, 75, 0],
            ][n];
      values.forEach((v, i) => {
        const x = (i - 1) * 1.86,
          col = flags && !flags[i] ? steel : palette[i];
        monitor(b, x, !s.reveal && (n >= 2 || id === 'feeScope') ? null : v, col);
        b.box(x, 0.392, 0.57, 1.43, 0.24, 0.89, ink);
        for (let j = 0; j < 3; j++)
          b.tube(x + (j - 1) * 0.39, 0.544, 0.57, 0.29, 0.119, j / 3 < k ? col : steel);
      });
      break;
    }
  }
  // A moving cursor beneath the model tracks elapsed time when scrubbing.
  b.box(0, 0.305, -1.235, 5.42, 0.07, 0.08, ink);
  b.box(5.12 * (k - 0.5), 0.397, -1.235, 0.24, 0.14, 0.19, gold);
}
const escape = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
export function programmingModel(id, n, v, angle = 0, p = 1, reveal = true) {
  const q = lessons[id].steps[n];
  const s = programmingState(id, n, v, reveal || q.bitLabels ? p : 0);
  if (!reveal) s.value = v;
  s.reveal = reveal;
  return produceBench(
    angle,
    0.84,
    (b) => render(b, s),
    (t) => {
      const rows = [[t('Step', 'පියවර'), n + 1 + ' / 4']];
      if (s.sort)
        rows.push(
          ['j', s.sort.j],
          [t('Compare', 'සසඳන්න'), s.sort.before.slice(s.sort.j, s.sort.j + 2).join(' ↔ ')],
        );
      else if (s.values)
        rows.push([t('Target', 'ඉලක්කය'), s.target], [t('Checked', 'බැලූ ගණන'), s.visited]);
      else if (s.flags)
        rows.push(
          [t('Selected', 'තේරූ ගණන'), s.flags.filter(Boolean).length],
          [t('Items', 'අගයන්'), s.flags.length],
        );
      else if (s.q.dial) rows.push([t('Your value', 'ඔබේ අගය'), s.value]);
      else rows.push([t('File', 'ගොනුව'), files[id]]);
      return rows;
    },
  );
}
export function programmingView(id, n, v, t, course, p = 1, reveal = true) {
  const s = programmingState(id, n, v, p),
    q = course.steps[n];
  let watch = q.watch;
  if (s.sort) watch = '[' + s.sort.after.join(', ') + ']';
  if (s.values)
    watch =
      'i = ' + (s.visited ? s.visited - 1 : '…') + '    return ' + (s.k === 1 ? s.match : '…');
  const line = reveal
    ? s.k === 1 || s.sort || s.values
      ? watch
      : '…'
    : t('Predict the result', 'ප්‍රතිඵලය අනුමාන කරන්න');
  const showInput =
    !reveal &&
    inputs[id] &&
    !(
      (id === 'passPlan' && n === 3) ||
      (id === 'oddTrace' && n === 0) ||
      (id === 'gradeBranches' && n === 1) ||
      (id === 'moduleLine' && n === 0)
    );
  return {
    title: q.label,
    content:
      '<div class="pyTrace">' +
      (showInput ? '<span>' + escape(inputs[id]) + '</span>' : '') +
      '<code>' +
      escape(reveal ? q.code : (blanks[id]?.[n] ?? q.code)) +
      '</code><output>→ ' +
      escape(line) +
      '</output></div>',
  };
}
