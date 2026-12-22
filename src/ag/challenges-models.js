import { produceBench, produceCampus } from './produce-bench.js';
import {
  ink,
  soil,
  earth,
  grass,
  pine,
  leaf,
  teal,
  sky,
  water,
  gold,
  white,
  red,
  steel,
  sprout,
} from './field.js';
import { flower } from './breeding-models.js';
import { plant } from './sustainability-models.js';
import { tractor } from './establishment-models.js';
import { calendar, flowers, fruitSet, trial, drop, jobs, challengesCourse } from './challenges.js';

const lessons = challengesCourse((a) => a),
  mint = '63e6ae',
  sand = 'efd594',
  dark = '493326';
function state(id, n, v, p) {
  const q = lessons[id].steps[n],
    d = q.dial;
  const value = d ? d.start + Math.round(((v - d.start) * p) / d.step) * d.step : v;
  const k = d ? (value - d.start) / (q.answer - d.start) : v === q.answer ? p : 0;
  const progress = Math.max(0, Math.min(1, k));
  if (id === 'rainCalendar') {
    const start = n === 0 ? value : calendar.planned + calendar.delay;
    const end =
      n === 1 ? value : start + (n < 2 ? calendar.regular : n === 2 ? value : calendar.short);
    return { n, start, end, value, progress };
  }
  if (id === 'fruitSetTrial') {
    return {
      n,
      value,
      progress,
      open: n === 0 ? value : fruitSet(flowers.open),
      covered: n === 0 ? 0 : n === 1 ? value : fruitSet(flowers.covered),
    };
  }
  return { n, value, progress };
}
function bed(b, x, w, h = 0.53) {
  b.box(x, (0.26 + h) / 2, 0, w, h - 0.26, 2.54, soil);
  b.box(x, h, 0, w, 0.062, 2.54, grass);
}
function bar(b, x, y, z, w, k, c) {
  b.box(x, y, z, w, 0.053, 0.237, ink);
  if (k > 0) b.box(x - (w * (1 - k)) / 2, y + 0.042, z, w * k, 0.055, 0.186, c);
}
function rainScene(b, { n, start, end, progress }) {
  bed(b, 0, 5.88);
  const waterLevel = n < 3 ? 0 : n === 3 ? progress : 1;
  for (let i = 0; i < 3; i++) {
    const x = -1.11 + i * 1.04;
    b.box(x, 0.597, -0.282, 0.923, 0.087, 1.549, earth);
    for (const z of [-0.686, 0.09])
      plant(b, x, z, i === 0 ? 'bean' : i === 1 ? 'maize' : 'cabbage', 0.87);
  }
  // Cloud, rain and a graduated storage tank.
  const cx = -2.29;
  for (const [dx, y, d] of [
    [-0.36, 1.96, 0.52],
    [0.264, 1.97, 0.684],
    [-0.112, 2.106, 0.741],
  ]) {
    b.tube(cx + dx, y, -0.405, d, 0.27, 'd7f2fa', 0.92);
    b.tube(cx + dx, y + 0.171, -0.405, d * 0.925, 0.099, white, 0.65);
  }
  for (let i = 0; i < 5; i++)
    b.tube(
      cx - 0.424 + i * 0.2,
      1.805 - ((0.19 * i + progress * 0.49) % 0.482),
      -0.411,
      0.055,
      0.184,
      water,
    );
  b.tube(cx, 0.63, -0.411, 1, 0.141, teal);
  b.tube(cx, 0.964, -0.411, 0.937, 0.56, 'b1dfea', 1, 0.32);
  b.tube(cx, 1.25, -0.411, 0.986, 0.066, ink);
  b.tube(cx, 1.283, -0.411, 0.85, 0.012, waterLevel === 1 ? sky : '355164');
  if (waterLevel) b.tube(cx, 0.704 + 0.264 * waterLevel, -0.411, 0.866, 0.528 * waterLevel, water);
  for (let j = 0; j < 4; j++) b.box(cx, 0.748 + j * 0.121, 0.066, 0.186, 0.024, 0.036, ink);
  // A fuel gauge falls when wasted fuel is cut.
  const fuel = n === 4 ? 1 - 0.48 * progress : 1;
  b.box(2.19, 0.676, -0.366, 0.922, 0.245, 0.994, ink);
  b.box(2.19, 1.175, -0.366, 0.78, 0.896, 0.764, red);
  b.box(2.19, 1.224, 0.029, 0.489, 0.595, 0.032, ink);
  b.box(2.19, 0.966 + 0.257 * fuel, 0.053, 0.391, 0.514 * fuel, 0.024, gold);
  b.box(2.19, 1.684, -0.366, 0.915, 0.132, 0.864, white);
  b.box(2.685, 1.195, -0.38, 0.124, 0.732, 0.122, ink);
  b.box(2.62, 1.539, -0.38, 0.247, 0.093, 0.135, ink);
  // One tile per week. The fixed red line is independent of the learner's markers.
  const x = (w) => (w - 8.5) * 0.351;
  for (let w = 1; w <= 16; w++) {
    b.box(x(w), 0.613, 0.954, 0.31, 0.107, 0.52, w >= start && w <= end ? teal : sand);
    if (w === calendar.deadline) b.box(x(w), 0.678, 0.954, 0.32, 0.043, 0.693, red);
  }
  for (const [w, c] of [
    [start, water],
    [end, gold],
  ]) {
    b.tube(x(w), 0.795, 0.937, 0.086, 0.261, ink);
    b.tube(x(w), 0.986, 0.937, 0.313, 0.184, c, 0.65);
  }
}
function bee(b, x, y, z, k) {
  for (let j = -2; j <= 2; j++)
    b.box(
      x + j * 0.105,
      y,
      z,
      0.109,
      0.281 - 0.033 * j * j,
      0.267 - 0.03 * j * j,
      j % 2 ? ink : gold,
    );
  for (const s of [-1, 1]) {
    b.box(
      x - 0.06,
      y + 0.163,
      z + 0.167 * s,
      0.293,
      0.066,
      0.281,
      sky,
      -1,
      0.17 * Math.sin(32 * k),
      s * 0.36,
    );
    b.box(x + 0.182, y + 0.04, z + 0.104 * s, 0.056, 0.065, 0.034, ink);
  }
}
function pollenScene(b, { n, value, open, covered, progress }) {
  for (let side = 0; side < 2; side++) {
    const x = side ? 1.481 : -1.481;
    bed(b, x, 2.83, 0.479);
    b.box(x, 0.519, -0.213, 2.694, 0.07, 1.771, earth);
    // Ten representative stems per plot, each stands for five flowers.
    const sets = side ? flowers.covered : flowers.open;
    for (let j = 0; j < 10; j++) {
      const X = x + ((j % 5) - 2) * 0.523,
        Z = j < 5 ? -0.636 : 0.164;
      if (j < sets / 5) {
        sprout(b, X, 0.558, Z, 0.413);
        b.tube(X, 1, Z, 0.272, 0.244, 'ed6736', 1.25);
        b.tube(X, 1.146, Z, 0.338, 0.09, 'ff9042', 0.59);
        b.tube(X, 1.208, Z, 0.107, 0.084, pine, 0.48);
      } else flower(b, X, 0.554, Z, white, 0.57);
    }
    if (side) {
      for (const a of [-1, 1])
        for (const z of [-1.04, 0.523]) b.box(x + a * 1.331, 1.062, z, 0.051, 1.083, 0.052, teal);
      b.box(x, 1.601, -0.261, 2.711, 0.035, 1.61, 'c2eef6', -1, 0, 0, 0.23);
      for (let i = 0; i <= 10; i++)
        b.box(x - 1.331 + i * 0.266, 1.627, -0.261, 0.019, 0.022, 1.61, steel);
      for (let j = 0; j < 6; j++)
        b.box(x, 1.634, -1.04 + j * 0.312, 2.708, 0.02, 0.02, j === 0 || j === 5 ? teal : steel);
      for (let i = 0; i <= 5; i++)
        b.box(x - 1.331 + i * 0.532, 1.073, 0.531, 0.016, 1.066, 0.015, steel);
    }
    bar(b, x, 0.578, 0.881, 2.64, (side ? covered : open) / 100, side ? gold : mint);
    if (n === 3) {
      const a = x - 1.181;
      b.tube(a, 1.301, 0.613, 0.119, 1.48, white);
      b.tube(a, 0.833 + 0.493 * progress, 0.691, 0.057, 0.987 * progress + 0.016, red);
      b.tube(a, 0.82, 0.678, 0.215, 0.189, red);
    }
    if (n === 4 && progress > 0)
      for (let j = 0; j < 5; j++)
        flower(b, x + (j - 2) * 0.52, 0.573, 1.085, j % 2 ? white : 'df689c', progress * 0.484);
  }
  if (n === 2) bar(b, 0, 0.581, 1.189, 5.52, value / 100, sky);
  const k = n < 2 ? (n + progress) / 2 : 1;
  bee(
    b,
    -2.531 + 1.934 * k,
    1.721 + 0.311 * Math.sin(Math.PI * k),
    -0.289 + 0.423 * Math.sin(6 * k),
    k,
  );
}

function machineScene(b, { n, value, progress }) {
  const driving = n < 2 || n === 4;
  if (driving) {
    bed(b, 0, 5.849);
    b.box(0, 0.545, -0.258, 5.62, 0.056, 1.789, earth);
    const x = -1.514 + 3.32 * (n === 1 ? 1 : progress);
    for (const s of [-1, 1]) {
      const w = x + 2.298;
      b.box(-2.746 + w / 2, 0.584, -0.258 + s * 0.449, w, 0.027, 0.297, dark);
      for (let i = 0; i < w / 0.201; i++)
        b.box(
          -2.744 + 0.201 * i,
          0.604,
          -0.258 + s * 0.449,
          0.075,
          0.021,
          0.247,
          soil,
          -1,
          0,
          0.43 * s,
        );
      if (n === 4) {
        b.box(0, 0.603, -0.258 + s * 0.765, 5.56, 0.055, 0.232, leaf);
        for (let j = -5; j <= 5; j++)
          sprout(b, j * 0.487, 0.631, -0.258 + s * 0.765, 0.231 + 0.134 * progress);
      }
    }
    tractor(b, x, -0.258);
    if (n < 2) {
      const h = n === 0 ? value : drop(trial.hours);
      bar(b, 0, 0.595, 0.858, 5.47, 1, steel);
      bar(b, 0, 0.595, 1.156, 5.47, (trial.hours[0] - h) / trial.hours[0], mint);
      if (n === 1 && progress) b.box(1.825, 0.674, 1.157, 1.795 * progress, 0.073, 0.19, gold);
    } else for (let i = -5; i <= 5; i++) b.box(i * 0.466, 0.591, 1.119, 0.273, 0.066, 0.09, white);
    return;
  }
  // Identical scales show the two measured rates. The front gauge is the student's estimate.
  for (const [i, rate] of trial.infiltration.entries()) {
    const x = i ? 1.483 : -1.483;
    b.box(x, 0.723, -0.19, 2.754, 0.863, 1.915, soil);
    for (let j = 0; j < 4; j++)
      b.box(x, 0.388 + 0.195 * j, -0.191, 2.764, 0.138, 1.942, j % 2 ? earth : 'a75d32');
    b.box(x, 1.181, -0.19, 2.774, 0.103, 1.948, i ? dark : grass);
    if (i) for (const z of [-0.636, 0.236]) b.box(x, 1.248, z, 2.771, 0.048, 0.28, soil);
    else
      for (const z of [-0.736, 0.353])
        for (let j = -1; j <= 1; j++) sprout(b, x + 0.766 * j, 1.22, z, 0.263);
    b.tube(x, 1.39, -0.19, 1.182, 0.33, steel);
    b.tube(x, 1.565, -0.19, 1.061, 0.052, sky);
    for (let j = -2; j <= 2; j++) {
      const len = rate * 0.024;
      b.box(x + j * 0.256, 1.216 - len / 2, 0.794, 0.085, len, 0.049, water);
      b.tube(x + j * 0.256, 1.217 - len, 0.795, 0.138, 0.168, sky, 0.35);
    }
    const H = rate * 0.055;
    b.tube(x + 0.991, 0.342 + H / 2, 0.922, 0.333, H, water);
    b.tube(x + 0.991, 0.35 + H, 0.922, 0.345, 0.068, sky);
    for (let j = 0; j <= 6; j++)
      b.box(x + 0.992, 0.344 + j * 0.275, 1.098, 0.173, 0.025, 0.024, ink);
  }
  bar(b, 0, 0.351, 1.264, 5.425, value / (n === 2 ? 30 : 100), gold);
}
const scenes = { rainCalendar: rainScene, fruitSetTrial: pollenScene, machineTrial: machineScene };
function display(id, s, t) {
  if (id === 'rainCalendar')
    return [
      [t('Sow · week', 'වපුරන සතිය'), String(s.start)],
      [t('Harvest · week', 'අස්වනු සතිය'), String(s.end)],
      [t('Deadline', 'අවසන් සතිය'), String(calendar.deadline)],
    ];
  if (id === 'fruitSetTrial')
    return [
      [t('Open', 'විවෘත'), flowers.open + ' / ' + flowers.total],
      [t('Covered', 'ආවරණය කළ'), flowers.covered + ' / ' + flowers.total],
    ];
  if (s.n === 4)
    return [
      [t('Time saved', 'කාල ඉතිරිය'), '33.3%'],
      [t('Rate drop', 'වේගයේ අඩුව'), '40%'],
    ];
  const hours = s.n < 2;
  return (hours ? trial.hours : trial.infiltration).map((r, i) => [
    i ? t('After', 'පසු') : t('Before', 'පෙර'),
    r + (hours ? t(' h', ' පැය') : ' mm/h'),
  ]);
}
export function challengesModel(id, n, v, angle = 0, p = 1) {
  const s = state(id, n, v, p);
  return produceBench(
    angle,
    0.86,
    (b) => scenes[id](b, s),
    (t) => display(id, s, t),
  );
}
export function challengesCampus(angle = 0) {
  return produceCampus(
    angle - 0.16,
    [
      [-0.95, -1.88, 0.623, 0],
      [0.95, 0, 0.623, 0],
      [-0.95, 1.88, 0.623, 0],
    ],
    (b, i) => {
      // A planted verge and path connect the staggered exhibits.
      const side = i === 1 ? -1 : 1;
      b.box(side * 4.79, 0.007, 0, 3.31, 0.119, 2.87, grass);
      b.box(side * 4.04, 0.083, 0, 0.771, 0.065, 2.87, '788c97');
      for (let j = -2; j <= 2; j++)
        b.box(side * 4.04, 0.125, 0.521 * j, 0.066, 0.023, 0.266, white);
      for (const z of [-0.83, 0.64]) {
        b.tube(side * 5.47, 0.421, z, 0.137, 0.744, soil);
        for (let j = 0; j < 3; j++)
          b.tube(
            side * 5.47,
            0.739 + j * 0.304,
            z,
            1.108 - 0.227 * j,
            0.687,
            j === 2 ? leaf : teal,
            0.16,
          );
      }
      const id = jobs[i].id;
      const n = [3, 1, 0][i];
      scenes[id](b, state(id, n, lessons[id].steps[n].answer, 1));
    },
  );
}
export function challengesView(id, n, v, t, course, p = 1) {
  const s = state(id, n, v, p);
  const block = (a, b) => '<span>' + a + '<b>' + b + '</b></span>';
  let content;
  if (id === 'rainCalendar') {
    const late = s.end - calendar.deadline;
    content =
      block(t('Crop duration', 'වගා කාලය'), s.end - s.start + t(' weeks', ' සති')) +
      block(
        t('Harvest', 'අස්වනු'),
        late === 0
          ? t('On time', 'නියමිත දිනට')
          : Math.abs(late) +
              (late > 0 ? t(' wk late', ' සති පමායි') : t(' wk early', ' සති කලින්')),
      );
  } else if (id === 'fruitSetTrial') {
    content =
      block(t('Open', 'විවෘත'), s.open + '%') +
      block(t('Covered', 'ආවරණය කළ'), n === 0 ? '—' : s.covered + '%');
    if (n >= 2)
      content += block(
        t('Gap', 'වෙනස'),
        (n === 2 ? s.value : s.open - s.covered) + t(' pts', ' ප්‍රතිශතාංක'),
      );
  } else if (n < 2) {
    const saved = n === 0 ? s.value : drop(trial.hours);
    content =
      block(t('Saved', 'ඉතිරිය'), saved + t(' h', ' පැය')) +
      block(t('Work time', 'වැඩ කාලය'), trial.hours[0] - saved + t(' h', ' පැය'));
  } else if (n < 4) {
    content =
      block(t('Original rate', 'මුල් වේගය'), trial.infiltration[0] + ' mm/h') +
      block(t('Estimated drop', 'ඇස්තමේන්තු කළ අඩුව'), s.value + (n === 2 ? ' mm/h' : '%'));
  } else
    content =
      block(t('Compare', 'සසඳමු'), t('Wheel lanes', 'රෝද ගිය මං')) +
      block(t('With', 'සමඟ'), t('Untouched strips', 'රෝද නොගිය තීරු'));
  return { title: course.steps[n].label, content };
}
