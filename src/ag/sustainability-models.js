import { produceBench, produceCampus, blend } from './produce-bench.js';
import {
  ink,
  steel,
  soil,
  earth,
  grass,
  pine,
  leaf,
  lime,
  teal,
  sky,
  water,
  gold,
  white,
  red,
} from './field.js';
import {
  jobs,
  farms,
  crops,
  rotation,
  plans,
  efficiency,
  sustainabilityCourse,
} from './sustainability.js';
const lessons = sustainabilityCourse((a) => a);
const mint = '69efbe',
  straw = 'eec370',
  dark = '583627',
  tau = Math.PI * 2;
const cropName = (key, t) => t(...crops[key].name.split('~'));
function stage(id, n, v, p) {
  const q = lessons[id].steps[n],
    d = q.dial;
  const value = d ? d.start + Math.round(((v - d.start) * p) / d.step) * d.step : v;
  const k = d ? (value - d.min) / (d.max - d.min) : v === q.answer ? p : 0;
  if (id === 'waterAudit') {
    const volume = n === 3 ? value : farms[1].water;
    const rates = [
      n === 0 ? value : efficiency(farms[0]),
      n === 0 ? 0 : n === 1 ? value : farms[1].kg / volume,
    ];
    return { n, k, value, volume, rates };
  }
  const season = Math.min(n + 1, 2);
  const pair = n < 2 ? plans[n][value - 1] : rotation[2];
  return { n, k, value, season, pair, p };
}
function bed(b, x) {
  b.box(x, 0.354, 0, 2.835, 0.189, 2.447, dark);
  b.box(x, 0.475, 0, 2.836, 0.066, 2.451, grass);
  b.box(x, 0.528, 0, 2.644, 0.068, 2.238, soil);
  for (let j = 0; j < 3; j++) b.box(x + (j - 1) * 0.84, 0.585, 0, 0.715, 0.067, 2.122, earth);
}
// Individual leaves, pods and ears keep the three crops recognisable at phone size.
export function plant(b, x, z, key, h) {
  const cabbage = key === 'cabbage',
    maize = key === 'maize';
  const top = 0.62 + h * (maize ? 1.315 : cabbage ? 0.341 : 0.834);
  if (cabbage) {
    b.tube(x, top - 0.092 * h, z, 0.641 * h, 0.193 * h, leaf, 0.816);
    b.tube(x, top + 0.024 * h, z, 0.474 * h, 0.274 * h, 'a9dd5a', 0.709);
    for (let j = 0; j < 4; j++) {
      const a = (j * tau) / 4 + 0.34;
      b.box(
        x + 0.19 * h * Math.cos(a),
        top - 0.036 * h,
        z - 0.19 * h * Math.sin(a),
        0.249 * h,
        0.085 * h,
        0.311 * h,
        j % 2 ? lime : '6db648',
        -1,
        0.79,
        a,
      );
    }
    return;
  }
  b.tube(x, (top + 0.62) / 2, z, 0.056, top - 0.62, pine);
  for (let j = 0; j < 5; j++) {
    const a = j * 2.77,
      dx = 0.16 * h;
    b.box(
      x + dx * Math.cos(a),
      0.62 + (top - 0.62) * (0.29 + j * 0.144),
      z - dx * Math.sin(a),
      0.425 * h,
      0.051,
      maize ? 0.113 : 0.211,
      j % 2 ? leaf : maize ? lime : '63bf5c',
      -1,
      maize ? 0.81 : 0.37,
      a,
    );
  }
  if (maize) {
    b.tube(x + 0.071, top - 0.428 * h, z + 0.064, 0.158 * h, 0.451 * h, gold, 0.67);
    b.tube(x, top + 0.071 * h, z, 0.11 * h, 0.195 * h, straw, 0.06);
  } else {
    for (const side of [-1, 1]) {
      b.tube(
        x + side * 0.126 * h,
        top - 0.217 * h,
        z + 0.121 * h,
        0.067 * h,
        0.307 * h,
        mint,
        0.48,
      );
      b.tube(x + side * 0.138 * h, top - 0.026 * h, z + 0.101 * h, 0.096 * h, 0.091 * h, 'cc98ff');
    }
  }
}
function tank(b, x, z, amount) {
  b.tube(x, 0.674, z, 0.875, 0.116, ink);
  const h = amount * 0.023;
  b.tube(x, 0.732 + h / 2, z, 0.75, h, water);
  b.tube(x, 0.737 + h, z, 0.758, 0.037, sky);
  for (const i of [-1, 1]) b.box(x + i * 0.412, 1.427, z, 0.043, 1.43, 0.061, steel);
  for (let j = 1; j <= 6; j++)
    b.box(x - 0.182, 0.732 + j * 0.23, z + 0.378, 0.143, 0.029, 0.035, ink);
  b.tube(x, 2.124, z, 0.884, 0.056, ink);
  b.tube(x, 2.168, z, 0.836, 0.056, teal, 0.64);
  b.box(x, 0.811, z + 0.482, 0.125, 0.105, 0.311, steel);
  b.box(x, 0.906, z + 0.533, 0.226, 0.05, 0.099, red);
}
function farmScene(b, { n, k, rates, volume }, tag) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.478 : -1.478;
    bed(b, x);
    tank(b, x - 0.777, -0.372, i ? volume : farms[0].water);
    for (let j = 0; j < 4; j++)
      plant(b, x + 0.006 + (j % 2) * 0.5, -0.74 + Math.floor(j / 2) * 0.506, 'bean', 0.818);
    // One red fruit stands for 100 kg. Two rows of five fit in a crate.
    const cx = x - 0.354;
    b.box(cx, 0.662, 0.66, 1.786, 0.131, 0.795, soil);
    for (let j = 0; j < farms[i].kg / 100; j++) {
      const dx = cx + ((j % 5) - 2) * 0.315,
        dz = 0.482 + Math.floor(j / 5) * 0.321;
      b.tube(dx, 0.881, dz, 0.298, 0.266, red, 0.855);
      b.tube(dx, 1.024, dz, 0.128, 0.049, pine, 0.44);
    }
    for (const side of [-1, 1]) {
      b.box(cx + side * 0.853, 0.812, 0.66, 0.071, 0.308, 0.814, 'ce8846');
      for (let r = 0; r < 2; r++)
        b.box(cx, 0.716 + r * 0.15, 0.66 + side * 0.397, 1.797, 0.098, 0.062, 'f5b760');
    }
    const h = rates[i] * 0.047;
    b.box(x + 0.932, 0.68, 0.432, 0.537, 0.128, 0.677, ink);
    if (h > 0) b.box(x + 0.932, 0.744 + h / 2, 0.432, 0.421, h, 0.521, gold);
    for (let j = 1; j * 10 <= rates[i]; j++)
      b.box(x + 0.932, 0.737 + j * 0.47, 0.432, 0.429, 0.027, 0.534, white);
    const light = n === 2 && i ? k : n === 4 ? k : 0;
    b.box(x, 0.475, 1.24, 2.721, 0.142, 0.062, blend(teal, mint, light));
    if (n === 2) tag(x, 0.597, 1.087, 'AB'[i]);
    if (n === 4) {
      // Audit cards for income, land and workers. These are prompts, not farm scores.
      for (let j = 0; j < 3; j++) {
        const dx = x + 0.277 + 0.33 * j,
          y = 1.322 + 0.405 * k;
        b.tube(dx, 0.62 + (y - 0.62) / 2, -0.91, 0.032, y - 0.62, ink);
        b.box(dx, y, -0.91, 0.303, 0.336, 0.065, [gold, leaf, plum][j]);
        b.box(dx, y, -0.871, 0.201, 0.051, 0.022, white);
      }
    }
  }
}
const plum = '945dcc';
function orchardTree(b, x, z) {
  b.tube(x, 1.19, z, 0.159, 1.235, soil, 0.697);
  for (let j = 0; j < 3; j++) {
    const dx = x + (j - 1) * 0.298,
      h = j === 1 ? 2.057 : 1.832;
    b.tube(dx, h, z, 0.722, 0.669, j === 1 ? leaf : pine, 0.596);
    b.tube(dx, h - 0.049, z + 0.281, 0.171, 0.148, 'f38a20');
  }
}
function rotationScene(b, { pair, n, p, k }) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.478 : -1.478;
    bed(b, x);
    const cover = n === 4 ? k : n === 5 ? 1 : 0;
    for (let j = 0; j < 9; j++) {
      const dx = x + ((j % 3) - 1) * 0.842,
        dz = (Math.floor(j / 3) - 1) * 0.717;
      if (cover > 0)
        for (let r = 0; r < 4; r++) {
          b.box(
            dx + Math.sin(j + r) * 0.13,
            0.642 + r * 0.014,
            dz + (r - 1.5) * 0.136,
            0.496 * cover,
            0.043,
            0.086,
            r % 2 ? straw : 'd8a44e',
            -1,
            0,
            Math.sin(j * 4 + r) * 0.704,
          );
        }
      if (n === 5 && j < 3) continue;
      const scale = n < 2 ? 0.6 + 0.4 * p : n === 4 ? 1 - k : n === 5 ? 0.774 : 1;
      if (scale > 0.03) plant(b, dx, dz, pair[i], scale);
    }
    if (n === 5) orchardTree(b, x + (i ? 1 : -1) * (0.86 * k - 0.612), -0.811);
    if (n === 2) {
      b.box(x, 0.673, 1.077, 2.647, 0.076, 0.107, ink);
      for (let j = 0; j < 3; j++) {
        const dx = x + (j - 1) * 0.842;
        b.box(dx, 0.676, 0, 0.062, 0.065, 2.153, ink);
        for (let r = 0; r < 3; r++)
          b.tube(dx + 0.066, 0.692, 0.963 - (r + k) * 0.654, 0.103, 0.084, sky, 0.44);
      }
    }
  }
  if (n === 2 || n === 3) {
    b.box(0, 0.51, 1.289, 5.661, 0.179, 0.12, ink);
    if (k > 0) b.box(-2.76 + 2.76 * k, 0.521, 1.37, 5.52 * k, 0.109, 0.049, n === 2 ? sky : gold);
    for (let j = 0; j <= 6; j++) b.box(-2.76 + 0.92 * j, 0.521, 1.409, 0.025, 0.144, 0.023, white);
  }
}
function display(id, s, t) {
  if (id === 'waterAudit') {
    const units = (i) => farms[i].kg + ' kg · ' + (i ? s.volume : farms[i].water) + ' m³';
    return [
      ['A', units(0)],
      ['B', units(1)],
    ];
  }
  return s.pair.map((key, i) => {
    const crop = crops[key],
      name = cropName(key, t);
    return [
      'AB'[i] + ' · ' + name,
      s.n === 2
        ? crop.water + ' m³'
        : s.n === 3
          ? crop.hours + ' ' + t('hours', 'පැය')
          : s.n === 4
            ? s.k > 0
              ? t('Mulch', 'වසුන')
              : t('Harvest', 'අස්වැන්න')
            : s.n === 5
              ? t('Trees + crop', 'ගස් හා බෝග')
              : crop.water + ' m³ · ' + crop.hours + ' h',
    ];
  });
}
export function sustainabilityModel(id, n, v, angle = 0, p = 1) {
  const s = stage(id, n, v, p);
  return produceBench(
    angle,
    id === 'waterAudit' || n === 5 ? 1.19 : 1,
    (b, tag) => (id === 'waterAudit' ? farmScene(b, s, tag) : rotationScene(b, s)),
    (t) => display(id, s, t),
  );
}
export function sustainabilityCampus(angle = 0) {
  return produceCampus(
    angle - 0.35,
    [
      [0, 1.42, 0.87],
      [0, -1.445, 0.88, -0.4],
    ],
    (mini, i) => {
      const id = jobs[i].id;
      if (i) rotationScene(mini, stage(id, 5, 2, 1));
      else farmScene(mini, stage(id, 1, efficiency(farms[1]), 1));
    },
  );
}
export function sustainabilityView(id, n, v, t, course, p = 1) {
  const s = stage(id, n, v, p);
  const block = (a, b) => '<span>' + a + '<b>' + b + '</b></span>';
  let content;
  if (id === 'waterAudit') {
    content = s.rates
      .map((r, i) =>
        block(
          'AB'[i] +
            ' · ' +
            (n === i ? t('Your estimate', 'ඔබේ අගය') : t('Yield / water', 'ඵලය / ජලය')),
          n === 0 && i ? '—' : Number(r.toFixed(2)) + ' kg/m³',
        ),
      )
      .join('');
  } else if (n < 2) {
    const rows = [...rotation.slice(0, s.season), s.pair];
    const cells = (pair, i) =>
      pair
        .map((key, j) => {
          const repeat = rows.slice(0, i).some((prev) => prev[j] === key);
          const marker = repeat
            ? ` <span class="agRepeat" role="img" aria-label="${t('Repeated crop', 'නැවත යෙදූ බෝගය')}">↺</span>`
            : '';
          return `<td>${cropName(key, t)}${marker}</td>`;
        })
        .join('');
    content = `<table class="agRotation"><thead><tr><th scope="col">${t('Season', 'කන්නය')}</th><th scope="col">A</th><th scope="col">B</th></tr></thead><tbody>${rows.map((pair, i) => `<tr><th scope="row">${i + 1}</th>${cells(pair, i)}</tr>`).join('')}</tbody></table>`;
  } else if (n < 4) {
    content =
      block(t('Season', 'කන්නය'), 3) +
      block(t('Your total', 'ඔබේ එකතුව'), s.value + ' ' + course.steps[n].dial.unit);
  } else {
    content =
      n === 4
        ? block(t('After harvest', 'අස්වැන්නෙන් පසු'), t('Soil cover', 'පාංශු ආවරණය'))
        : block(t('Agroforestry', 'කෘෂි වන වගාව'), t('Tree spacing', 'ගස් අතර පරතරය'));
  }
  return { title: course.steps[n].label, content };
}
