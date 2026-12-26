import { sample, reading, volts, job, parts } from './amplifier-state.js';
const gold = '#ffcd62',
  mint = '#57f7d3',
  ink = '#16373b',
  white = '#e7f6f8';
function text(x, y, label, size = 22, color = ink, anchor = 'middle') {
  return `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-size="${size}" font-weight="bold">${label}</text>`;
}
function svg(body, bg = '#f6f8f4') {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 500" font-family="Arial,sans-serif"><rect width="960" height="500" rx="16" fill="${bg}"/>${body}</svg>`;
}
// Both the physical LCD and full-screen traces use two milliseconds of samples.
function plot(s, line, label) {
  const v = reading(s);
  // Keep each scale fixed throughout the sweep so clipping stays visible.
  const scales = ['overdrive', 'clip', 'restore', 'won', 'free'].includes(s.stage)
    ? [25, 0.5]
    : [10, 0.25];
  label(46, 46, s.power ? 'RUN   /   AC' : 'STANDBY', mint, 'start');
  label(480, 46, '200 µs/div', white);
  label(912, 46, s.input ? s.frequency.toFixed(1) + ' kHz' : 'DC', gold, 'end');
  for (let i = 0; i <= 10; i++) {
    const x = 50 + 86 * i;
    line(`M${x} 74V426`, i === 5 ? '#467177' : '#244449', 1.7);
  }
  for (let i = 0; i <= 8; i++) {
    const y = 74 + i * 44;
    line(`M50 ${y}H910`, i === 2 || i === 6 ? '#629197' : '#244449', i === 4 ? 3 : 1.7);
  }
  for (const ch of [0, 1]) {
    const color = ch ? mint : gold,
      mid = 162 + ch * 176;
    label(26, mid + 9, String(ch + 1), color);
    const points = [];
    for (let i = 0; i <= 600; i++) {
      const a = sample(s, i / 300)[ch];
      points.push(
        (i ? 'L' : 'M') +
          (50 + (860 * i) / 600).toFixed(1) +
          ' ' +
          (mid - (a * 44) / scales[ch]).toFixed(1),
      );
    }
    line(points.join(''), color, 4.5);
    label(
      ch ? 912 : 48,
      474,
      (ch ? 'CH2   ' : 'CH1   ') + scales[ch] + (ch ? ' V/div' : ' mV/div'),
      color,
      ch ? 'end' : 'start',
    );
  }
  label(
    480,
    474,
    s.mode === 'dc'
      ? s.power
        ? 'VC  2.50 V'
        : '—'
      : s.mode === 'in'
        ? v.input + ' mVpp'
        : volts(v.output),
    white,
  );
}
export function screen(map, s) {
  const c = map.image.getContext('2d');
  c.fillStyle = '#061a22';
  c.fillRect(0, 0, 960, 500);
  c.lineJoin = 'round';
  c.font = 'bold 29px monospace';
  plot(
    s,
    (d, color, width) => {
      c.strokeStyle = color;
      c.lineWidth = width;
      if (width > 4) {
        c.shadowColor = color;
        c.shadowBlur = 8;
      }
      c.stroke(new Path2D(d));
      c.shadowBlur = 0;
    },
    (x, y, str, color, anchor) => {
      c.textAlign = anchor || 'center';
      c.fillStyle = color;
      c.fillText(str, x, y);
    },
  );
  map.needsUpdate = true;
}
export function scope(s) {
  let body = '';
  plot(
    s,
    (d, color, width) =>
      (body += `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linejoin="round"/>`),
    (x, y, str, color, anchor) => (body += text(x, y, str, 29, color, anchor)),
  );
  return svg(body, '#061a22');
}
export function diagram(s, t) {
  const marked = (id) => parts.indexOf(s.stage) < 0 || parts.indexOf(id) < parts.indexOf(s.stage);
  function part(id, body) {
    return `<g data-vn="${id}" stroke="${marked(id) ? '#047b67' : ink}" stroke-width="5" fill="none">${body}</g>`;
  }
  const label = (x, y, str) => {
    const id = {
      B: 'base',
      C: 'collector',
      E: 'emitter',
      R1: 'divider',
      R2: 'divider',
      RC: 'load',
      C1: 'coupling',
      C2: 'coupling',
    }[str];
    const name = text(x, y, str, 24);
    return !id || !parts.includes(s.stage)
      ? name
      : '<g data-vn="' +
          id +
          '"><rect x="' +
          (x - 27) +
          '" y="' +
          (y - 34) +
          '" width="54" height="50" fill="transparent"/>' +
          name +
          '</g>';
  };
  return svg(`
 ${text(38, 48, t('Common emitter', 'පොදු විමෝචකය'), 29, ink, 'start')}${text(917, 48, 'ET   /   3.5.1', 22, ink, 'end')}
 <g stroke="${ink}" fill="none" stroke-width="5" stroke-linejoin="round">
 <path d="M270 102H596 M270 421H596 M69 260H163 M185 260H467 M467 209V316 M467 243L596 188V175 M467 282L596 350V421 M596 188H738 M760 188H890"/>
 <path d="M562 349L596 350L577 321Z" fill="${ink}"/>
 <path d="M409 421V437M382 437H436 M391 447H427 M401 457H417"/>
 </g>
 ${part('divider', '<path d="M270 102V136 M253 136H287V212H253Z M270 212V312 M253 312H287V388H253Z M270 388V421"/>')}
 ${part('load', '<path d="M596 102V116 M577 116H615V175H577Z"/>')}
 ${part('coupling', '<path d="M163 224V296 M185 224V296 M738 152V224 M760 152V224"/>')}
 ${[
   [270, 260],
   [596, 188],
   [596, 102],
   [270, 102],
   [596, 421],
   [270, 421],
 ]
   .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${ink}"/>`)
   .join('')}
 ${label(433, 94, '+5 V')}${label(648, 432, '0 V')}
 ${label(82, 241, 'CH1')}${label(877, 166, 'CH2')}${label(176, 205, 'C1')}${label(748, 134, 'C2')}
 ${label(213, 235, '+')}${label(706, 165, '+')}
 ${label(327, 181, 'R1')}${label(327, 358, 'R2')}${label(663, 151, 'RC')}
 ${label(426, 242, 'B')}${label(548, 197, 'C')}${label(549, 370, 'E')}${label(633, 282, 'Q1')}
 ${text(797, 330, s.power ? 'VC   2.50 V DC' : t('Power off', 'සැපයුම අක්‍රියයි'), 23, '#075c56')}
 ${text(797, 381, s.input ? volts(reading(s).output) : 'BC547B', 26)}
 `);
}
export function report(s, t) {
  const { log } = s;
  const row = (y, a) => a.map((label, i) => text([150, 397, 650, 833][i], y, label, 24)).join('');
  return svg(`
 ${text(42, 57, t('Amplifier test record', 'වර්ධක පරීක්ෂණ වාර්තාව'), 31, ink, 'start')}
 ${text(915, 57, 'ET    /    3.5.1', 23, ink, 'end')}
 <rect x="31" y="96" width="898" height="60" rx="8" fill="#dcefe9"/>
 ${row(137, [t('Trial', 'පරීක්ෂාව'), 'CH1 · mVpp', 'CH2 · Vpp', '1 kHz'])}
 ${[log, log.overdrive, log.clean].map((v, i) => row(208 + i * 66, [[t('Small signal', 'කුඩා සංඥාව'), t('Overdrive', 'අධි ආදානය'), t('Restored', 'යළි සැකසූ')][i], v.input, v.output.toFixed(2), i === 1 ? t('Clipped', 'කැපී ඇත') : t('Clean', 'පිරිසිදු')])).join('')}
 <path d="M42 371H918" stroke="#8eb5ac"/>
 ${text(480, 419, 'VC = ' + log.bias.toFixed(2) + ' V DC     ·     |Av| = 800 / 20 = ' + job.actions[0].target, 27)}
 ${text(480, 464, t('Simulated gain −40 V/V  ·  180° inversion', 'ආදර්ශ ලාභය −40 V/V  ·  180° පෙරළීම'), 23, '#067369')}`);
}
