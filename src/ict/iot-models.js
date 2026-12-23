import { produceBench } from '../ag/produce-bench.js';
import { ink, teal, sky, steel, gold, white, red } from '../ag/field.js';
import { mint, dark, shell, number } from './bench.js';

export function led(light, hold = false, previous = false) {
  return hold ? light < 380 || (light <= 420 && previous) : light < 400;
}
export function time(minute) {
  return (
    String(9 + Math.floor(minute / 60)).padStart(2, '0') +
    ':' +
    String(minute % 60).padStart(2, '0')
  );
}
export function iotState(id, n, v, p = 1, reveal = true) {
  const k = Math.max(0, Math.min(1, p)),
    phase = Math.min(2, Math.floor(3 * k));
  if (id === 'iotLamp') {
    const light = [
      Math.round(840 - 530 * k),
      Math.round(405 + (v - 405) * k),
      [399, 400, 401][phase],
      [379, 401, 421][phase],
    ][n];
    return { light, on: led(light, n === 3, phase > 0), k, phase, n, reveal, hold: n === 3 };
  }
  const count = n === 0 ? 0 : n === 1 ? Math.round(v * k) : 12;
  const sent = n === 3 ? Math.round(count * k) : 0;
  const light = n === 0 ? Math.round(490 - 180 * k) : 430 - count * 5;
  return {
    n,
    k,
    light,
    on: led(light),
    count,
    sent,
    online: n === 0 ? k < 0.4 : n === 3,
    network: true,
    reveal,
  };
}
const copper = 'd77b43',
  amber = 'ff9518';
function controller(b, x, z, on) {
  b.box(x, 0.408, z, 1.68, 0.177, 1.305, teal);
  for (const side of [-1, 1]) {
    b.box(x, 0.543, z + side * 0.51, 1.38, 0.135, 0.154, dark);
    for (let i = -4; i <= 4; i++)
      b.box(x + i * 0.15, 0.617, z + side * 0.51, 0.078, 0.033, 0.078, gold);
    for (let i = -3; i <= 3; i++)
      b.box(x + i * 0.105, 0.548, z + side * 0.242, 0.047, 0.087, 0.124, steel);
  }
  b.box(x, 0.604, z, 0.83, 0.206, 0.42, ink);
  b.box(x - 0.29, 0.714, z, 0.084, 0.018, 0.078, steel);
  b.box(x - 0.71, 0.593, z, 0.302, 0.223, 0.451, shell);
  b.box(x + 0.621, 0.579, z, 0.157, 0.114, 0.317, on ? mint : steel);
  for (const side of [-1, 1]) b.tube(x + side * 0.727, 0.33, z - 0.489, 0.115, 0.157, ink);
}
function lamp(b, x, z, on, h) {
  const y = 0.634 + h,
    c = on ? 'ffbf15' : '6e8996';
  b.tube(x, 0.371, z, 0.728, 0.204, ink);
  b.tube(x, 0.5, z, 0.588, 0.065, on ? gold : steel);
  for (const dx of [-0.119, 0.119]) b.tube(x + dx, 0.52 + h * 0.5, z, 0.066, h, steel);
  b.tube(x, y - 0.093, z, 0.746, 0.127, c);
  b.tube(x, y + 0.139, z, 0.635, 0.347, c);
  b.tube(x, y + 0.377, z, 0.634, 0.142, on ? 'ffdf64' : '90acb8', 0.786);
  b.tube(x, y + 0.485, z, 0.5, 0.084, on ? 'fff6bd' : steel, 0.46);
  b.box(x - 0.103, y + 0.191, z + 0.309, 0.088, 0.21, 0.021, on ? white : shell);
  if (on)
    for (let i = 0; i < 8; i++) {
      const r = (i * Math.PI) / 4;
      b.box(
        x + 0.593 * Math.sin(r),
        y + 0.318,
        z + 0.593 * Math.cos(r),
        0.068,
        0.078,
        0.284,
        gold,
        -1,
        0,
        r,
      );
    }
}
function sensor(b, s) {
  const { light, on, k } = s;
  // Photoresistor with a serpentine track on a circular ceramic face.
  b.tube(-2, 0.468, -0.237, 1.09, 0.38, ink);
  b.tube(-2, 0.683, -0.237, 1.01, 0.076, copper);
  b.tube(-2, 0.747, -0.237, 0.908, 0.064, 'ffe2aa');
  for (let i = -2; i <= 2; i++) {
    b.box(-2, 0.791, -0.237 + i * 0.128, i === 0 ? 0.661 : 0.529, 0.03, 0.044, '873e31');
    if (i !== 2)
      b.box(
        -2 + (i % 2 ? 0.246 : -0.246),
        0.791,
        -0.237 + (i + 0.5) * 0.128,
        0.046,
        0.035,
        0.149,
        '873e31',
      );
  }
  const power = light / 1023;
  for (let i = 0; i < 5; i++) {
    b.box(
      -2 + (i - 2) * 0.175,
      1.186 + 0.31 * power,
      -0.237,
      0.056,
      0.24 + 0.5 * power,
      0.056,
      i < Math.round(power * 5) ? gold : steel,
    );
  }
  controller(b, 0, 0.44, on);
  b.box(0, 1.218, -0.639, 1.875, 1.23, 0.229, ink);
  b.box(0, 1.222, -0.513, 1.705, 1.028, 0.045, dark);
  number(b, 0, 1.316, -0.47, light, mint, 1.079);
  for (let i = 0; i < 10; i++)
    b.box((i - 4.5) * 0.151, 0.894, -0.47, 0.103, 0.111, 0.061, light & (1 << (9 - i)) ? sky : ink);
  lamp(b, 2.049, -0.18, on, 0.874);
  for (const side of [-1, 1]) {
    b.box(side * 2, 0.312, 0.59, 0.113, 0.081, 1.12, copper);
    b.box(side * 1.411, 0.312, 1.094, 1.277, 0.081, 0.113, copper);
  }
  b.box(-1.9 + 3.8 * k, 0.404, 1.094, 0.21, 0.126, 0.2, mint);
}
function monitor(b, s) {
  const { k, online, count, sent, on } = s;
  controller(b, -1.973, 0.215, on);
  lamp(b, -2.124, -0.797, on, 0.435);
  b.box(0.009, 0.576, -0.535, 1.284, 0.584, 0.909, ink);
  b.box(0.009, 0.902, -0.535, 1.306, 0.111, 0.934, shell);
  for (const dx of [-0.489, 0.489]) {
    b.tube(dx, 1.42, -0.791, 0.087, 0.974, dark);
    b.tube(dx, 1.93, -0.791, 0.097, 0.073, online ? mint : red);
  }
  for (let i = 0; i < 4; i++)
    b.box(-0.394 + i * 0.242, 0.607, -0.066, 0.146, 0.084, 0.084, online ? mint : amber);
  b.box(2, 0.426, -0.45, 1.48, 0.229, 0.797, ink);
  b.box(2, 1.329, -0.45, 1.873, 1.571, 0.235, ink);
  b.box(2, 1.329, -0.318, 1.738, 1.407, 0.041, dark);
  b.box(2, 1.907, -0.288, 1.632, 0.092, 0.035, online ? mint : red);
  if (sent === 0)
    for (let i = 0; i < 3; i++)
      b.box(2, 1.532 - 0.219 * i, -0.285, 1.391 - 0.188 * i, 0.064, 0.028, ink);
  for (let i = 0; i < sent; i++) {
    const h = 0.091 + (0.96 * (s.history?.[i]?.light ?? 425 - i * 5)) / 1023;
    b.box(1.273 + i * 0.132, 0.8 + h / 2, -0.277, 0.099, h, 0.04, sky);
  }
  // Stored packets travel from the local queue to the dashboard.
  b.box(0, 0.325, 0.513, 1.956, 0.126, 0.754, ink);
  const slots = Math.max(12, count),
    step = 1.79 / slots;
  for (let i = 0; i < slots; i++)
    b.box(
      (i - (slots - 1) / 2) * step,
      0.448,
      0.51,
      step * 0.728,
      0.143,
      0.442,
      i < sent ? mint : i < count ? gold : steel,
    );
  b.box(0, 0.329, 1.113, 4.273, 0.069, 0.085, steel);
  b.box(-2 + 4 * k * (online ? 1 : 0.5), 0.461, 1.113, 0.268, 0.196, 0.232, online ? mint : gold);
}
export function benchFrame(s, angle = 0) {
  const answer = s.reveal || s.n < 2;
  return produceBench(
    angle,
    0.897,
    (b) => (s.network ? monitor(b, s) : sensor(b, s)),
    (t) =>
      s.network
        ? [
            [t('Link', 'ජාලය'), s.online ? t('Online', 'සක්‍රියයි') : t('Offline', 'අක්‍රියයි')],
            [t('Waiting', 'රැඳී ඇත'), s.count - s.sent],
            [t('Delivered', 'ලැබිණි'), s.sent],
          ]
        : [
            [!s.reveal && s.n === 0 ? t('Input', 'ආදානය') : 'ADC', s.light],
            [t('Rule', 'නීතිය'), s.hold ? '380 / 420' : '< 400'],
            ['LED', answer ? (s.on ? 'ON' : 'OFF') : '?'],
          ],
  );
}
export function iotModel(id, n, v, angle = 0, p = 1, reveal = true) {
  const s = iotState(id, n, v, p, reveal);
  if (!reveal && !s.network && n >= 2) s.on = false;
  return benchFrame(s, angle);
}
export function iotView(id, n, v, t, lesson, p = 1, reveal = true) {
  const s = iotState(id, n, v, p, reveal);
  const result = s.on ? 'ON' : 'OFF';
  const [code, info] = s.network
    ? [
        ['Sensor → MCU → LED', t('Local decision', 'දේශීය තීරණය') + ' · LED ' + result],
        ['09:05 → 10:00', time(5 * s.count) + ' · ' + s.count + ' × 5 min'],
        ['09:05 · 425', t('Measured time + reading', 'මිනුම ගත් වේලාව සහ අගය')],
        ['09:05 → 10:00', t('Delay', 'ප්‍රමාදය') + ' · 55 min'],
      ][n]
    : [
        [
          'Sensor → ADC → MCU',
          t('10 bits', 'බිටු 10') + ' · ' + s.light.toString(2).padStart(10, '0'),
        ],
        ['light = ' + s.light + ' · light &lt; 400', 'LED ' + result],
        ['399 · 400 · 401', ['ON', 'ON → OFF', 'ON → OFF → OFF'][s.phase]],
        ['379 · 401 · 421', ['ON', 'ON → ON', 'ON → ON → OFF'][s.phase]],
      ][n];
  const cue = s.network
    ? ['Sensor → ? → LED', '09:05 → 10:00', 'A · B · C', '09:05 → 10:00'][n]
    : ['Sensor → ? → LED', code, code, code][n];
  return {
    title: lesson.steps[n].label,
    content:
      '<div class="pyTrace"><code>' +
      (reveal ? code : cue) +
      '</code><output>→ ' +
      (reveal || (!s.network && n === 1)
        ? info
        : t('Predict the result', 'ප්‍රතිඵලය අනුමාන කරන්න')) +
      '</output></div>',
  };
}
