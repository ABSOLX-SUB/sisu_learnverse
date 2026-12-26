import { produceBench } from '../ag/produce-bench.js';
import { ink, steel, white, sky, teal, gold, red } from '../ag/field.js';
import { number, screen, mint, violet, dark, shell } from './bench.js';
import { netCourse, binary } from './network.js';
const lessons = netCourse((x) => x);
const mix = (a, b, k) => a + (b - a) * k;
const phase = (k, i, n) => Math.max(0, Math.min(1, n * k - i));
const colours = [mint, sky, gold, violet],
  tau = 2 * Math.PI;
export function subnet(prefix, octet) {
  const size = 2 ** (32 - prefix),
    network = Math.floor(octet / size) * size;
  return { network, broadcast: network + size - 1, hosts: size - 2, size };
}
export function ports(mask) {
  return [1, 2, 3].filter((i) => mask & (8 >> i));
}
export function netState(id, n, v, p = 1) {
  const q = lessons[id].steps[n],
    d = q.dial;
  const k = d || v === q.answer ? p : 0;
  let x = d ? d.start + Math.round(((v - d.start) * k) / d.step) * d.step : Math.round(k);
  if (q.switchOnly) {
    const changes = q.bitLabels
      .map((_, i) => 1 << (q.bitLabels.length - 1 - i))
      .filter((bit) => (d.start ^ v) & bit);
    x = changes.slice(0, Math.round(k * changes.length)).reduce((a, bit) => a ^ bit, d.start);
  }
  const s = { id, n, x, k };
  switch (id) {
    case 'waveScope': {
      const cycles = n === 0 ? x : n === 1 ? x / 125 : n === 2 ? 4 : 4 + 4 * k;
      return { ...s, cycles, f: 125 * cycles, lag: n === 2 ? x : 0 };
    }
    case 'toneModem': {
      const word = binary(n < 2 ? x : n === 2 ? 10 : 0, 4);
      return { ...s, word, tones: [...word].map((ch) => (ch === '1' ? 4 : 2)) };
    }
    case 'fibreRun':
      return { ...s, bits: n === 0 ? x : 64, rate: n === 1 ? x : 16, km: n === 2 ? x : 100 };
    case 'parityRack': {
      const word = n === 0 ? '1011001' : n === 1 ? '1011001' + x : binary(x, 8);
      const count = [...word].filter((c) => c === '1').length;
      return { ...s, word, count, even: count % 2 === 0 };
    }
    case 'meshTown': {
      const nodes = n === 0 ? x : 5;
      const links =
        n === 0 ? (nodes * (nodes - 1)) / 2 : n === 1 ? x : n === 2 ? 5 - x : k < 0.5 ? 5 : 0;
      return { ...s, nodes, links };
    }
    case 'frameSwitch':
      return { ...s, active: n === 0 ? [x] : ports(x) };
    case 'subnetTiles': {
      const prefix = n === 0 ? x : 26,
        ip = n === 3 && k >= 0.5 ? 130 : 77;
      return { ...s, prefix, ip, ...subnet(prefix, ip) };
    }
    case 'hopRelay':
      return { ...s, hop: n === 0 ? 0 : n === 3 ? Math.round(2 * k) : x };
    case 'streamQueue':
      return { ...s, received: n === 0 ? x : n === 1 ? 5 | (4 >> (x - 1)) : 5 };
    case 'layerStack':
      return { ...s, depth: n === 3 ? 7 : x };
    default:
      return s;
  }
}
function display(s, t) {
  const { id, n, x, k } = s;
  switch (id) {
    case 'waveScope':
      return [
        [
          ['T', +(1000 / s.f).toFixed(3) + ' ms'],
          ['f', +s.f.toFixed(1) + ' Hz'],
          [t('Lag', 'පමාව'), s.lag + '°'],
        ],
        ['0 ms', t('Cycles', 'චක්‍ර') + ' × ' + +s.cycles.toFixed(2), '8 ms'],
      ];
    case 'fibreRun':
      return [
        [
          ['Mb', s.bits],
          ['Mb/s', s.rate],
          ['km', s.km],
        ],
        [
          'TX · ' + +(s.bits / s.rate).toFixed(3) + ' s',
          t('Travel', 'ගමන') + ' · ' + s.km / 200 + ' ms',
        ],
      ];
    case 'parityRack':
      return [
        [
          [t('Word', 'බිටු'), s.word],
          ['1 ×', n === 0 ? x : s.count],
          [t('Parity', 'සමතාව'), n === 0 ? '?' : s.even ? t('Even', 'ඉරට්ටේ') : t('Odd', 'ඔත්තේ')],
        ],
        [n === 0 ? '1011001' : '10110010 → ' + s.word],
      ];
    case 'toneModem':
      return [
        [
          ['0', 2],
          ['1', 4],
          ['FSK', n === 3 ? 'PSTN' : s.word],
        ],
        n === 3 ? ['PSTN', t('Reserved', 'වෙන් කළ')] : s.tones.map((c, i) => s.word[i] + ' → ' + c),
      ];
    case 'meshTown':
      return [
        [
          [t('Nodes', 'නෝඩ'), s.nodes],
          [t('Links up', 'සබැඳි'), s.links],
          [t('Pairs', 'යුගල'), n === 0 ? s.links : (s.links * (s.links - 1)) / 2],
        ],
        n === 0
          ? ['n(n − 1) / 2', s.nodes + ' × ' + (s.nodes - 1) + ' ÷ 2']
          : ['★', t('Isolated', 'වෙන් වූ') + ' · ' + (5 - s.links)],
      ];
    case 'frameSwitch':
      return [
        [
          ['A', '1'],
          ['B', n < 2 ? '?' : '2'],
          ['C', n < 3 ? '?' : '3'],
        ],
        [
          ['A → B', 'A → B', 'B → A', 'C → ALL'][n],
          (n === 0 ? 'IN' : 'OUT') + ' · ' + (s.active.join(' + ') || '—'),
        ],
      ];
    case 'subnetTiles':
      return [
        [
          ['IPv4', '.' + s.ip + '/' + s.prefix],
          [t('Network', 'ජාලය'), '.' + s.network],
          [t('Hosts', 'ධාරක'), s.hosts],
        ],
        [
          '255.255.255.' + (256 - s.size),
          '.' + (s.network + 1) + ' – .' + (s.broadcast - 1),
          n === 2 ? '→ .' + x : 'BC .' + s.broadcast,
        ],
      ];
    case 'hopRelay':
      return [
        [
          ['IP', 'A → B'],
          ['MAC', ['—', 'A → R1', 'R2 → B'][s.hop]],
          [t('Hop', 'පියවර'), s.hop],
        ],
        ['A', 'R1 · R2', 'B'],
      ];
    case 'streamQueue':
      return [
        [
          ['TX', '1 2 3'],
          ['RX', ports(s.received).join(' ') || '—'],
          [t('Missing', 'නැති'), ports(7 ^ s.received).join(' ') || '—'],
        ],
        n === 3
          ? ['A · 5001', 'A · 5002', 'B · 443']
          : [
              n === 2 ? 'UDP' : 'TCP',
              ...[1, 2, 3].map((i) => (ports(s.received).includes(i) ? i : '—')),
            ],
      ];
    case 'webJourney': {
      const missing = n === 2 ? x === 2 : n === 3;
      return [
        [
          [
            'URL',
            n === 0 ? ['', 'https', 'school.example', '/ict/list.html'][x] : 'school.example',
          ],
          ['DNS', n === 0 || (n === 1 && k < 1) ? '—' : '192.0.2.8'],
          ['HTTP', n < 2 ? '—' : missing ? 404 : 200],
        ],
        n === 0
          ? ['https', 'school.example', '/ict/list.html']
          : n === 1
            ? ['school.example', 'DNS', k === 1 ? '192.0.2.8' : '…']
            : ['/ict/list.html · 200', 'logo.png · 404'],
      ];
    }
    case 'layerStack': {
      const layer = n === 3 ? x : 0;
      return [
        [
          [n === 3 ? 'OSI' : 'TCP/IP', x],
          [
            t('Layer', 'ස්තරය'),
            n === 3
              ? ['', 'PHY', 'Link', 'Network', 'Transport', 'Session', 'Presentation', 'App'][layer]
              : ['', 'App', 'Transport', 'Internet', 'Link'][x],
          ],
          [
            'PDU',
            n === 3
              ? ['', 'Bit', 'Frame', 'Packet', 'Segment', 'Data', 'Data', 'Data'][x]
              : ['', 'Data', 'Segment', 'Packet', 'Frame'][x],
          ],
        ],
        n === 3
          ? ['7–5 App', '4 TCP', '3 IP', '2–1 Link']
          : ['HTTP', 'TCP', 'IP', 'Ethernet'].slice(0, x),
      ];
    }
    case 'recordSafe':
      return [
        [
          ...['C', 'I', 'A'].map((c, i) => [
            c,
            n === 3 ? (k > i / 3 ? '✓' : '—') : x & (4 >> i) ? 1 : 0,
          ]),
        ],
        [
          t('Confidentiality', 'රහස්‍යතාව'),
          t('Integrity', 'අඛණ්ඩතාව'),
          t('Availability', 'ලබා ගත හැකි බව'),
        ],
      ];
    case 'sharedLink': {
      const device = n < 2 ? x : 3;
      return [
        [
          ['LAN', '.' + device],
          ['Port', 5000],
          ['PAT', 41000 + device - 1],
        ],
        n === 3 ? ['LAN', 'Proxy', t('Cache hit', 'පිටපත ඇත')] : ['.2 ↔ 41001', '.3 ↔ 41002'],
      ];
    }
  }
}
function scope(b, s) {
  const modem = s.id === 'toneModem';
  b.box(0, 1.318, -0.467, 5.58, 2.06, 0.553, ink);
  b.box(0, 1.346, -0.16, 5.232, 1.753, 0.098, dark);
  for (let j = -4; j <= 4; j++)
    b.box(j * 0.622, 1.356, -0.1, 0.02, 1.602, 0.012, j % 2 ? ink : teal);
  for (let j = -2; j <= 2; j++)
    b.box(0, 1.356 + 0.348 * j, -0.095, 5.1, 0.018, 0.012, j ? ink : teal);
  function trace(i, cycles, lag, c, z) {
    const count = modem ? 4 : 1,
      w = 4.98 / count,
      steps = modem ? 56 : 144;
    const start = -2.49 + w * i;
    const y = (j) => 1.356 + 0.648 * Math.sin(tau * ((cycles * j) / steps - lag / 360));
    for (let j = 0; j < steps; j++) {
      const dy = y(j + 1) - y(j),
        dx = w / steps;
      b.box(
        start + dx * (j + 0.5),
        y(j) + dy / 2,
        z,
        Math.hypot(dx, dy) + 0.017,
        0.041,
        0.032,
        c,
        -1,
        Math.atan2(dy, dx),
      );
    }
  }
  if (modem) s.tones.forEach((v, i) => trace(i, v, 0, v === 4 ? gold : mint, -0.047));
  else {
    trace(0, s.cycles, 0, mint, -0.057);
    if (s.n === 2) trace(0, 4, s.lag, gold, -0.017);
  }
  b.box(0, 0.394, 0.649, 5.461, 0.25, 1.046, ink);
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 1.23;
    b.box(x, 0.544, 0.681, 0.995, 0.082, 0.736, modem && s.word[i] === '1' ? violet : teal);
    if (modem) number(b, x, 0.412, 1.19, s.word[i], white, 0.448);
    b.tube(x, 0.659, 0.67, 0.474, 0.164, steel);
    b.tube(x, 0.779, 0.67, 0.416, 0.095, modem && s.word[i] === '1' ? gold : mint);
  }
  b.box(mix(-2.49, 2.49, s.k), 2.308, -0.099, 0.122, 0.128, 0.105, white);
}
function path(b, a, z, c, y = 0.339, w = 0.085) {
  const dx = z[0] - a[0],
    dz = z[1] - a[1];
  b.box(
    (a[0] + z[0]) / 2,
    y,
    (a[1] + z[1]) / 2,
    Math.hypot(dx, dz),
    0.054,
    w,
    c,
    -1,
    0,
    -Math.atan2(dz, dx),
  );
}
function packet(b, a, z, k, c = gold, y = 0.522) {
  const x = mix(a[0], z[0], k),
    pos = mix(a[1], z[1], k);
  b.box(x, y, pos, 0.302, 0.241, 0.256, c);
  b.box(x, y + 0.133, pos, 0.083, 0.026, 0.224, white);
}
function terminal(b, x, z, c) {
  b.box(x, 0.428, z, 0.681, 0.283, 0.55, ink);
  b.box(x, 0.844, z - 0.105, 0.792, 0.64, 0.144, dark);
  b.box(x, 0.882, z - 0.024, 0.669, 0.478, 0.032, c);
  for (let j = 0; j < 2; j++)
    b.box(x - 0.084, 0.952 - j * 0.148, z, 0.342 - j * 0.1, 0.061, 0.027, white);
  b.box(x, 0.608, z + 0.131, 0.609, 0.059, 0.217, steel);
}
function hub(b, x, z, c) {
  b.box(x, 0.546, z, 1.137, 0.534, 0.813, ink);
  b.box(x, 0.848, z, 1.17, 0.114, 0.837, c);
  for (let i = -2; i <= 2; i++)
    b.box(x + i * 0.196, 0.594, z + 0.421, 0.126, 0.127, 0.033, i === 0 ? gold : steel);
  for (const side of [-1, 1]) b.tube(x + side * 0.468, 1.235, z - 0.216, 0.078, 0.712, dark);
}
function topology(b, s) {
  const mesh = s.id === 'meshTown' && s.n === 0,
    lan = s.id === 'frameSwitch',
    count = lan ? 3 : s.nodes;
  const pts = Array.from({ length: count }, (_, i) => [
    2.34 * Math.sin((tau * i) / count),
    -1.03 * Math.cos((tau * i) / count),
  ]);
  if (lan) pts.splice(0, 3, [-2, 0.836], [0, -1.126], [2, 0.836]);
  const centre = [0, lan ? 0.326 : 0];
  if (!mesh) hub(b, ...centre, !lan && s.links === 0 ? red : teal);
  pts.forEach((a, i) => {
    const on = lan ? s.active.includes(i + 1) : mesh || i < s.links;
    terminal(b, ...a, on ? teal : steel);
    if (mesh) {
      for (let j = 0; j < i; j++) path(b, a, pts[j], teal, 0.323 + 0.007 * j, 0.067);
    } else {
      path(b, centre, a, on ? teal : steel);
      if (on)
        packet(
          b,
          centre,
          a,
          lan && s.n === 0 ? 1 - s.k : s.k,
          gold,
          0.72 + 0.583 * Math.sin(Math.PI * s.k),
        );
    }
  });
}
function rack(b, s) {
  const parity = s.id === 'parityRack';
  const len = parity ? s.word.length : 256 / s.size;
  const w = 5.21 / len;
  b.box(0, 0.4, 0, 5.65, 0.27, 2.299, ink);
  for (let i = 0; i < len; i++) {
    const x = w * (i - (len - 1) / 2);
    const on = parity ? s.word[i] === '1' : i === Math.floor(s.ip / s.size);
    const c = on ? mint : steel;
    const val = parity ? s.word[i] : i * s.size;
    const h = on ? 1.47 : 1;
    b.box(x, 0.546 + h / 2, -0.287, w * 0.905, h, 0.974, on ? teal : dark);
    b.box(x, 0.592 + h, -0.287, w * 0.909, 0.098, 0.99, c);
    number(
      b,
      x,
      0.54 + h * 0.603,
      0.215,
      val,
      on ? white : steel,
      Math.min(1.11, (w * 2.16) / String(val).length),
    );
    b.box(x, 0.696, 0.218, w * 0.674, 0.082, 0.044, c);
    b.box(x, 0.611, 0.714, w * 0.89, 0.147, 0.52, c);
  }
  const at = parity ? (s.n === 0 ? s.x / 7 : s.k) : s.n === 1 || s.n === 2 ? s.x / 256 : s.ip / 256;
  b.box(mix(-2.52, 2.52, at), 0.503, 1.199, 0.24, 0.194, 0.206, gold);
}
function safe(b, s) {
  // Three padlocks in the same order as the C, I and A controls.
  for (let i = 0; i < 3; i++) {
    const x = 1.8 * (i - 1),
      on = s.n === 3 ? s.k > i / 3 : Boolean(s.x & (4 >> i));
    const y = on ? 1.66 : 1.944;
    b.box(x, 0.388, 0, 1.692, 0.243, 1.876, ink);
    for (const side of [-1, 1]) b.tube(x + side * 0.397, y, 0, 0.206, 0.844, steel);
    b.box(x, y + 0.422, 0, 0.995, 0.188, 0.206, steel);
    b.box(x, 1.02, 0, 1.31, 1.096, 0.784, on ? teal : dark);
    b.box(x, 1.438, 0.407, 1.241, 0.154, 0.057, on ? colours[i] : steel);
    b.box(x, 1.067, 0.44, 0.277, 0.257, 0.076, white);
    b.box(x, 0.875, 0.44, 0.122, 0.207, 0.076, white);
    b.box(x, 0.521, 0.664, 1.298, 0.073, 0.301, on ? colours[i] : steel);
  }
}
function layers(b, s) {
  const osi = s.n === 3;
  const len = osi ? 7 : 4;
  for (let i = 0; i < len; i++) {
    const x = -1.52,
      y = 0.531 + (len - 1 - i) * (osi ? 0.278 : 0.484);
    const on = osi ? 7 - i === s.x : i < s.depth;
    const c = on ? colours[(osi ? 7 - i : i) % 4] : steel;
    b.box(x, y, -0.211, 2.207, osi ? 0.245 : 0.412, 1.51, on ? ink : dark);
    b.box(x, y, 0.562, 1.976, osi ? 0.143 : 0.257, 0.048, c);
  }
  // Open each successive wrapper to expose the payload inside.
  for (let i = 0; i < 4; i++) {
    const w = 1.032 + i * 0.473,
      h = 0.642 + i * 0.381;
    const active = osi ? (s.x >= 5 ? 0 : s.x === 4 ? 1 : s.x === 3 ? 2 : 3) : s.depth - 1;
    if (i > active) break;
    const x = 1.332,
      y = 1.388;
    const c = colours[i];
    for (const side of [-1, 1]) {
      b.box(x, y + (side * h) / 2, 0, w + 0.12, 0.128, 0.243, c);
      b.box(x + (side * w) / 2, y, 0, 0.118, h, 0.243, c);
    }
  }
  b.box(1.332, 1.388, 0, 0.856, 0.511, 0.245, ink);
  for (let i = 0; i < 3; i++) b.box(1.319, 1.51 - i * 0.124, 0.134, 0.583, 0.056, 0.043, white);
  for (let i = 0; i < 4; i++)
    b.box(0.389 + i * 0.632, 0.394, 0.787, 0.53, 0.184, 0.464, i < s.depth ? colours[i] : steel);
}
function transport(b, s) {
  server(b, -2.268, -0.222, teal);
  server(b, 2.268, -0.222, violet);
  const active = ports(s.received);
  for (let i = 1; i <= 3; i++) {
    const x = (i - 2) * 1.062;
    const received = active.includes(i);
    const y = received ? 1.182 : 0.842;
    b.box(x, 0.428, 0, 0.984, 0.305, 1.573, ink);
    b.box(x, y, -0.201, 0.939, received ? 1.182 : 0.53, 0.927, received ? teal : dark);
    number(b, x, y, 0.282, i, received ? white : steel, received ? 1.35 : 0.811);
    b.box(x, 0.606, 0.572, 0.816, 0.053, 0.29, received ? mint : red);
  }
  path(b, [-2, 1.028], [2, 1.028], teal);
  const end = s.n === 1 ? 0 : 2;
  packet(b, [-2, 1.028], [end, 1.028], s.k, s.n === 1 ? mint : gold);
}
function server(b, x, z, c) {
  b.box(x, 1.105, z, 1.047, 1.68, 0.952, ink);
  b.box(x, 1.986, z, 1.076, 0.13, 0.99, c);
  for (let j = 0; j < 4; j++) {
    b.box(x, 1.69 - 0.355 * j, z + 0.491, 0.934, 0.298, 0.09, dark);
    b.box(x - 0.27, 1.69 - 0.355 * j, z + 0.555, 0.206, 0.111, 0.036, j % 2 ? gold : c);
    for (let i = 0; i < 3; i++)
      b.box(x + 0.102 + i * 0.09, 1.69 - 0.355 * j, z + 0.556, 0.043, 0.164, 0.031, steel);
  }
}
function link(b, s) {
  const { id, n, k } = s;
  const a = [-2.243, 0],
    mid = [0, 0],
    z = [2.243, 0];
  if (id === 'fibreRun') {
    server(b, ...a, teal);
    server(b, ...z, violet);
    for (let i = 0; i < 3; i++) {
      const pos = (i - 1) * 0.593;
      path(b, [a[0], pos], [z[0], pos], ink, 0.434, 0.212);
      path(b, [a[0], pos], [z[0], pos], sky, 0.477, 0.064);
      packet(b, [-1.542, pos], [1.542, pos], phase(k, i, 3), [gold, mint, sky][i]);
    }
    for (let i = 0; i < 8; i++)
      b.box(
        (i - 3.5) * 0.41,
        0.361,
        1.082,
        0.345,
        0.168,
        0.273,
        i < (n === 0 ? s.bits / 8 : n === 1 ? s.rate / 4 : n === 2 ? s.km / 25 : 8) ? teal : steel,
      );
    return;
  }
  if (id === 'webJourney') {
    screen(b, -2, 1.32, -0.23, teal);
    b.box(-2.21, 1.289, -0.07, 0.806, 0.575, 0.051, shell);
    for (let i = 0; i < 3; i++)
      b.box(-2.28, 1.452 - i * 0.147, -0.032, 0.532 - 0.055 * i, 0.064, 0.05, teal);
    if (n >= 2)
      number(
        b,
        -1.481,
        1.285,
        -0.051,
        s.x === 1 && n === 2 ? 200 : 404,
        n === 2 && s.x === 1 ? mint : gold,
        0.48,
      );
    server(b, 2.194, -0.216, teal);
    hub(b, 0, -0.218, violet);
    for (let i = 0; i < 3; i++)
      b.box(
        -2.5 + i * 0.513,
        0.379,
        0.728,
        0.452,
        0.213,
        0.442,
        n === 0 ? (s.x === i + 1 ? gold : ink) : k > i / 3 ? (n === 3 ? gold : mint) : ink,
      );
    path(b, [-1.28, 0.728], [2.306, 0.728], teal);
    packet(b, [-1.24, 0.728], [n === 1 ? 0 : 2.222, 0.728], 1 - Math.abs(1 - 2 * k), gold, 0.58);
    return;
  }
  const shared = id === 'sharedLink';
  if (shared) {
    server(b, ...z, teal);
    for (let i = 0; i < 2; i++) {
      const pos = [a[0], i ? 0.768 : -0.768],
        on = n < 2 ? s.x === i + 2 : i === 1;
      terminal(b, ...pos, on ? teal : steel);
      path(b, pos, mid, on ? teal : steel);
      if (on)
        packet(
          b,
          [-1.71, pos[1]],
          [-0.715, 0],
          n === 3 ? 1 - Math.abs(1 - 2 * k) : n === 1 ? 1 - phase(k, 1, 2) : phase(k, 0, 2),
        );
    }
  } else {
    terminal(b, ...a, teal);
    terminal(b, ...z, violet);
    path(b, a, mid, teal);
    if (s.hop < 2)
      packet(
        b,
        [-1.682, 0],
        [-0.748, 0],
        n === 0 ? k : n === 1 ? Math.min(1, k * s.x) : s.hop,
        mint,
      );
  }
  hub(b, ...mid, shared && n === 3 && k > 0.5 ? gold : teal);
  path(b, mid, z, n === 3 && shared ? steel : teal);
  if (shared ? n !== 3 : s.hop === 2)
    packet(
      b,
      [0.745, 0],
      [1.572, 0],
      shared ? (n === 1 ? 1 - phase(k, 0, 2) : phase(k, 1, 2)) : phase(k, 1, 2),
    );
  for (let i = 0; i < 2; i++) {
    const x = (i - 0.5) * 1.176;
    b.box(x, 0.478, 0.989, 1.108, 0.405, 0.504, dark);
    number(
      b,
      x,
      0.488,
      1.25,
      shared ? i + 41001 : i + 1,
      shared ? ((n < 2 ? s.x : 3) === i + 2 ? gold : sky) : s.hop === i + 1 ? gold : sky,
      0.521,
    );
  }
}
const models = {
  waveScope: scope,
  toneModem: scope,
  meshTown: topology,
  frameSwitch: topology,
  subnetTiles: rack,
  streamQueue: transport,
  layerStack: layers,
  recordSafe: safe,
  parityRack: rack,
};
export function netModel(id, n, v, angle = 0, p = 1) {
  const s = netState(id, n, v, p);
  return produceBench(
    angle,
    0.785,
    (b) => (models[id] || link)(b, s),
    (t) => display(s, t)[0],
  );
}
export function netView(id, n, v, t, course, p = 1) {
  const s = netState(id, n, v, p);
  return {
    title: course.steps[n].label,
    content:
      '<div class="ictTable netStrip">' +
      display(s, t)[1]
        .map((text) => '<span><b>' + text + '</b></span>')
        .join('') +
      '</div>',
  };
}
