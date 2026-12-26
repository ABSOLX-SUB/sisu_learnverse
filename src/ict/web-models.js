import { produceBench } from '../ag/produce-bench.js';
import { ink, steel, white, sky, teal, gold, red } from '../ag/field.js';
import { number, keyboard, mint, violet, shell } from './bench.js';
import { webCourse } from './web.js';
const course = webCourse((a) => a);
const orange = 'f47854',
  navy = '142d64',
  colours = [teal, orange, violet, sky];
const clamp = (x) => Math.min(1, Math.max(0, x));

export function roster(wid) {
  return [
    [1, 10],
    [1, 20],
    [2, 10],
  ]
    .filter((row) => row[1] === wid)
    .map((row) => row[0]);
}
export function webState(id, n, v, p = 1, reveal = true) {
  const q = course[id].steps[n],
    k = clamp(p);
  const progress = q.dial || v === q.answer ? k : 0;
  const value = q.dial ? Math.round(v * progress) : 0;
  const s = { id, n, k: progress, value, reveal };
  if (q.bitLabels) {
    const bits = q.bitLabels.map((label, i) => !!(v & (1 << (q.bitLabels.length - i - 1))));
    let count = Math.round(progress * bits.filter(Boolean).length);
    s.flags = bits.map((on) => on && count-- > 0);
  }
  switch (id) {
    case 'webBrief':
      s.seats = n === 2 ? value : n < 2 ? 8 : 5;
      break;
    case 'webRoute':
      s.stops = n === 1 ? Math.min(4, 1 + value) : [2, 4, 3, 4][n];
      break;
    case 'webStyles':
      s.hue = ['555555', '008080', navy, 'ff7f50'][n];
      break;
    case 'webInspect':
      s.width = n < 2 ? 520 : Math.round(520 - 200 * (n === 2 ? progress : 1));
      break;
    case 'webSubmit':
      s.fields =
        n === 2
          ? ['sid=2', 'wid=20', 'news=on'].filter((_, i) => s.flags[i])
          : [n === 0 ? 'sid=' + value : 'sid=2', ...(n > 0 ? ['wid=20'] : [])];
      break;
    case 'webServer':
      s.wid = n === 3 ? 20 : 10;
      s.rows = roster(s.wid);
      break;
  }
  return s;
}
function bar(b, x, y, z, w, h, c) {
  if (w > 0.002) b.box(x, y, z, w, h, 0.045, c);
}
function browser(b, x, w, h, col, phone = false) {
  const y = 0.57 + h / 2;
  b.box(x, 0.33, -0.28, w * 0.68, 0.12, 1.02, ink);
  b.box(x, 0.49, -0.28, w * 0.24, 0.34, 0.22, steel);
  b.box(x, y, -0.29, w, h, 0.225, ink);
  bar(b, x, y, -0.16, w - 0.15, h - 0.16, white);
  bar(b, x, y + h / 2 - 0.19, -0.12, w - 0.15, 0.225, col);
  if (phone) {
    bar(b, x, y + h / 2 - 0.16, -0.09, 0.39, 0.11, ink);
  } else
    for (let i = 0; i < 3; i++)
      bar(
        b,
        x - w / 2 + 0.23 + i * 0.155,
        y + h / 2 - 0.19,
        -0.08,
        0.083,
        0.083,
        [orange, gold, mint][i],
      );
}
function pads(b, count, active) {
  for (let i = 0; i < count; i++) {
    const x = (i - (count - 1) / 2) * Math.min(5 / count, 1.29);
    b.box(x, 0.345, 0.8, 0.75, 0.144, 0.6, ink);
    b.tube(x, 0.451, 0.8, 0.409, 0.092, active[i] ? mint : steel);
  }
}
function board(b, s) {
  const { n, k, id } = s,
    style = id === 'webStyles',
    form = id === 'webSubmit';
  const colour = style ? s.hue : form ? violet : teal;
  browser(b, -0.88, 3.48, 2.16, colour);
  const left = -2.29;
  const draw = (y, w, h, c) => bar(b, left + w / 2, y, -0.069, w, h, c);
  draw(2.13, 1.22 + 0.55 * k, 0.18, ink);
  if (form) {
    for (let i = 0; i < 3; i++) {
      const active = s.flags ? s.flags[i] : i <= Math.min(n, 1);
      draw(1.81 - i * 0.31, 2.74, 0.246, shell);
      bar(b, -2.135, 1.81 - i * 0.31, -0.03, 0.157, 0.16, active ? teal : steel);
      bar(b, -1.56, 1.81 - i * 0.31, -0.03, 0.695, 0.068, active ? ink : steel);
    }
    draw(0.858, 0.89, 0.154, colour);
  } else {
    draw(1.803, 2.78, 0.109, style ? colour : steel);
    draw(1.57, 2.09, 0.109, style ? colour : steel);
    draw(1.16, 1.01 + 0.27 * k, 0.37, colour);
    bar(b, -1.83, 1.16, -0.03, 0.57, 0.07, white);
  }
  if (style) {
    ['555555', '008080', navy, 'ff7f50'].forEach((c, i) => {
      const y = 0.49 + 0.36 * i;
      b.box(1.79 + (i === n ? 0.41 * k : 0), y, -0.18, 1.49, 0.292, 1.12, c);
      bar(b, 1.79 + (i === n ? 0.41 * k : 0), y, 0.407, 0.65, 0.075, white);
    });
  } else if (form) {
    b.box(1.81, 1.06, -0.17, 1.42, 1.61, 0.951, ink);
    for (let i = 0; i < 3; i++)
      bar(b, 1.81, 1.46 - 0.33 * i, 0.33, 1.04, 0.19, s.fields[i] ? mint : steel);
    b.box(0.95 + k * 0.81, 0.57, 0.46, 0.4, 0.237, 0.36, gold);
  } else {
    b.box(1.8, 0.89, -0.39, 1.48, 1.27, 0.787, ink);
    number(b, 1.8, 0.96, 0.04, s.seats, mint, 1.21);
    for (let i = 0; i < 8; i++)
      b.tube(
        1.8 + ((i % 4) - 1.5) * 0.388,
        0.402,
        0.44 + Math.floor(i / 4) * 0.478,
        0.296,
        0.27,
        i < s.seats ? teal : steel,
      );
  }
  keyboard(b, -0.93, 0.762, k);
}
function layout(b, s) {
  const { n, k, id } = s;
  if (id === 'webInspect') {
    browser(b, -0.987, 3.38, 1.876, navy);
    browser(b, 1.76, 1.44, 2.41, ink, true);
    for (let i = 0; i < 3; i++) {
      bar(b, -0.99, 1.93 - i * 0.407, -0.065, 2.79, 0.292, [teal, shell, gold][i]);
      const w = (s.width / 320) * 1.13;
      bar(
        b,
        1.197 + w / 2,
        2.291 - i * 0.508,
        -0.064,
        w,
        0.326,
        i === 0 ? teal : i === 1 ? shell : gold,
      );
      if (w > 1.14) bar(b, 2.33 + (w - 1.13) / 2, 2.291 - i * 0.508, -0.023, w - 1.13, 0.326, red);
    }
    keyboard(b, -0.95, 0.75, k);
    return;
  }
  browser(b, 0, 4.127, 2.25, violet);
  if (id === 'webSchedule') {
    bar(b, 0, 2.22, -0.07, 3.53, 0.119, teal);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 2; j++) {
        const x = (j - 0.5) * 1.793,
          y = 1.96 - 0.322 * i;
        bar(b, x, y, -0.065, 1.72, 0.265, i ? shell : j < s.value || n > 1 ? teal : steel);
        bar(b, x - 0.175, y, -0.018, 0.89, 0.06, i ? steel : white);
      }
    bar(
      b,
      -1.75 + 0.87 * (n === 2 ? Math.min(2, s.value) : 2),
      0.944,
      -0.064,
      1.74 * (n === 2 ? Math.min(2, s.value) : 2),
      0.267,
      gold,
    );
  } else {
    const link = id === 'webLinks';
    bar(b, -0.994, 1.62, -0.066, 1.5, 1.268, link ? sky : navy);
    for (let j = 0; j < 3; j++)
      bar(
        b,
        -0.991 + (j - 1) * 0.34,
        1.365 + j * 0.121,
        -0.019,
        0.259,
        0.512 + j * 0.237,
        [teal, mint, gold][j],
      );
    for (let i = 0; i < 3; i++) {
      const on = link ? n !== 3 || i < s.value : s.flags ? s.flags[i] : i <= n;
      bar(b, 0.953, 2.075 - i * 0.458, -0.068, 1.31, 0.116, on ? ink : steel);
      bar(b, 0.117, 2.075 - i * 0.458, -0.068, 0.168, 0.168, on ? orange : steel);
    }
  }
  b.box(-1.94 + 3.88 * k, 0.442, 0.383, 0.178, 0.266, 0.18, gold);
  pads(b, 3, s.flags ?? [true, n > 0, n >= 2]);
}
function route(b, s) {
  const { n, k } = s;
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 1.4,
      active = i < s.stops;
    browser(b, x, 1.16, 1.33, active ? colours[i] : steel);
    for (let j = 0; j < 3; j++)
      bar(
        b,
        x,
        1.37 - j * 0.21,
        -0.052,
        0.717 - 0.077 * j,
        0.097,
        active && j === 2 ? colours[i] : steel,
      );
    b.box(x, 0.443, 0.62, 0.55, 0.352, 0.396, ink);
    number(b, x, 0.441, 0.84, i + 1, active ? mint : steel, 0.51);
  }
  b.box(0, 0.352, 1.065, 4.28, 0.093, 0.098, steel);
  b.box(-2.1 + 1.4 * (n === 3 ? 3 - k : k * (s.stops - 1)), 0.475, 1.065, 0.346, 0.235, 0.28, gold);
}
function server(b, s) {
  const { n, k, id } = s,
    launch = id === 'webLaunch';
  browser(b, -1.93, 1.71, 1.345, teal);
  for (let i = 0; i < 3; i++)
    bar(b, -1.96, 1.381 - 0.225 * i, -0.057, 1.137, 0.121, i === 0 ? ink : steel);
  b.box(0.025, 0.974, -0.29, 1.193, 1.45, 1.047, ink);
  for (let i = 0; i < 4; i++) {
    b.box(0.025, 0.507 + 0.309 * i, 0.257, 1.052, 0.247, 0.041, steel);
    bar(b, -0.301, 0.507 + 0.309 * i, 0.303, 0.204, 0.107, i <= n ? mint : gold);
  }
  if (launch) {
    for (let i = 0; i < 3; i++) {
      const on = s.flags ? s.flags[i] : true;
      b.box(
        1.94 + (i - 1) * 0.311,
        0.971 + i * 0.18,
        -0.593 + i * 0.33,
        0.973,
        1.229,
        0.159,
        on ? colours[i] : steel,
      );
      bar(b, 1.94 + (i - 1) * 0.311, 1.24 + i * 0.18, -0.498 + i * 0.33, 0.619, 0.099, white);
    }
  } else
    for (let i = 0; i < 3; i++) {
      const active = s.flags ? s.flags[i] : s.rows.includes(i + 1);
      b.tube(1.984, 0.554 + 0.464 * i, -0.27, 1.318, 0.448, ink);
      b.tube(1.984, 0.631 + 0.464 * i, -0.27, 1.336, 0.091, active ? mint : steel);
    }
  b.box(0.016, 0.345, 0.736, 4.46, 0.127, 0.152, steel);
  const pos = launch ? k : n < 2 ? (n + k) / 2 : 1 - (n - 2 + k) / 2;
  b.box((pos - 0.5) * 4.14, 0.525, 0.744, 0.441, 0.283, 0.32, n < 2 ? gold : mint);
  if (launch && n === 2)
    for (let i = 0; i < 6; i++)
      b.tube((i - 2.5) * 0.62, 0.319, 1.132, 0.246, 0.085, i < s.value ? teal : red);
}
const builders = {
  webBrief: board,
  webRoute: route,
  webDocument: layout,
  webLinks: layout,
  webSchedule: layout,
  webStyles: board,
  webInspect: layout,
  webSubmit: board,
  webServer: server,
  webLaunch: server,
};
export function webModel(id, n, v, angle = 0, p = 1, reveal = true) {
  const s = webState(id, n, v, p, reveal);
  return produceBench(
    angle,
    0.89,
    (b) => builders[id](b, s),
    (t) => {
      const rows = [[t('Step', 'පියවර'), n + 1 + ' / 4']];
      if (s.flags)
        rows.push([
          t('Selected', 'තේරූ ගණන'),
          s.flags.filter(Boolean).length + ' / ' + s.flags.length,
        ]);
      else if (s.wid) rows.push(['wid', s.wid], [t('Server', 'සේවාදායකය'), reveal ? 'PHP' : '?']);
      else if (s.width)
        rows.push([t('Phone', 'දුරකථනය'), '320 px'], [t('Box', 'කොටුව'), s.width + ' px']);
      else if (course[id].steps[n].dial) rows.push([t('Value', 'අගය'), s.value]);
      else
        rows.push([
          t('File', 'ගොනුව'),
          { webStyles: 'style.css', webSubmit: 'form.html', webLaunch: 'public/' }[id] ??
            'index.html',
        ]);
      return rows;
    },
  );
}
const escape = (x) =>
  String(x).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const cues = {
  webRoute: ['index.html → ___'],
  webServer: ['GET /roster.___?wid=10'],
  webLaunch: [null, 'Home → ___', null, 'roster → ___'],
  webDocument: ['<!___ html>', '<html lang="___">'],
  webLinks: ['#sessions', null, '<img src="logo.svg" ___="ICT club">'],
  webSubmit: [null, 'Web = 10 · Logic = 20', 'sid · wid · news'],
  webStyles: ['___ {color:#555}'],
};
export function webView(id, n, v, t, lesson, p = 1, reveal = true) {
  const q = lesson.steps[n],
    s = webState(id, n, v, p, reveal);
  const text = (x) => {
    const [a, b = a] = x.split('~');
    return t(a, b);
  };
  const preview = s.fields
    ? s.fields.join('&')
    : s.hue && reveal
      ? '#' + s.hue
      : s.width && n === 2
        ? s.width + ' px'
        : text(q.result);
  const line = reveal ? preview : t('Try the next step', 'ඊළඟ පියවර උත්සාහ කරන්න');
  return {
    title: q.label,
    content:
      '<div class="pyTrace"><code>' +
      escape(reveal ? q.code : (cues[id]?.[n] ?? q.code)) +
      '</code><output>→ ' +
      escape(line) +
      '</output></div>',
  };
}
