import { autoJobs } from './automobile.js';
import * as garage from './auto-model.js';
import { worktop } from './worktop.js';
import { builds } from './construction.js';
import * as yard from './yard-model.js';
import { waterJobs } from './water.js';
import { model as waterModel } from './water-model.js';
import { sockets as valves, waterState, outlets } from './water-state.js';
import { waterPanel } from './water-display.js';
import { surveyJobs } from './survey.js';
import * as survey from './survey-model.js';
import { surveyPanel } from './survey-display.js';
import { treeHeight, opposite, mmOnPlan, rad, site } from './survey-state.js';
import { fluidJobs } from './fluid.js';
import * as fluid from './fluid-model.js';
import { fluidPanel } from './fluid-display.js';
import { hydraulic } from './fluid-state.js';
import { digitalJobs } from './digital.js';
import * as digital from './digital-model.js';
import { digitalPanel } from './digital-display.js';
import { timer, counter, divide, gates, maskForRow } from './digital-state.js';
import { analogueJobs, threshold, gain } from './analogue.js';
import * as analogue from './analogue-model.js';
import { analoguePanel } from './analogue-display.js';
import { attempt, earned } from './workshop.js';

// A trial is independent of the graded steps. Numbers are in the displayed units.
// pose maps the free control onto the same apparatus used in the guided exercise.
export function trial(stepIndex, input, output, unit, evaluate, formula, range) {
  return { stepIndex, input, output, unit, evaluate, formula, range };
}
export function workshop(slug, jobs, apparatus, panel, entries) {
  return jobs.map((job) => {
    const [id, mark, experiment] = entries[job.id];
    const a = job.actions[experiment.stepIndex];
    const range = experiment.range || a;
    return {
      slug,
      job:
        job.id === 74
          ? {
              ...job,
              why: 'Subtract the door opening from the gross wall area to find the area requiring materials.',
            }
          : job,
      id,
      mark,
      code: job.code,
      label: ['3D · ' + job.title, '3D · ' + job.si],
      model: apparatus.model,
      sockets: apparatus.sockets,
      panel,
      experiment: {
        ...experiment,
        min: range.min,
        max: range.max,
        step: range.step,
        start: range.start ?? range.min,
      },
    };
  });
}
export const opticalLabs = workshop('analogue', analogueJobs.slice(6), analogue, analoguePanel, {
  49: [
    'light-sensor',
    'LDR  /  COMPARATOR',
    trial(2, 'Sensor / සංවේදකය', 'LED', 'V', (x) => Number(x > threshold), 'V+ > 5.6 V → LED = 1'),
  ],
  50: [
    'inverting-amp',
    'OP AMP  /  INVERT',
    trial(1, 'Feedback / ප්‍රතිපෝෂණය', 'Gain / ලාභය', 'kΩ', gain, 'Av = −Rf / 10 kΩ'),
  ],
});

const logicRange = { min: 0, max: 7, step: 1 };
function logicTrial(index, xor) {
  return {
    ...trial(
      index,
      'ABC₂ / ABC₂',
      'Y',
      '',
      (x) => gates(maskForRow(x), xor).y,
      xor ? 'Y = A ⊕ B ⊕ C' : 'Y = A ∨ B ∨ C',
      logicRange,
    ),
    toModel: maskForRow,
    format: (x) => x.toString(2).padStart(3, '0'),
    discrete: true,
  };
}
const latch = (x) => (x & 2 && (x & 4 || x & 1) ? 1 : 0);
export const logicLabs = workshop('digital', digitalJobs, digital, digitalPanel, {
  51: ['door-logic', 'OR  /  ALARM', logicTrial(0, false)],
  52: [
    'logic-latch',
    'LOGIC  /  HOLD',
    {
      ...trial(0, 'S E Q₀', 'Q', '', latch, 'Q = E ∧ (S ∨ Q₀)', logicRange),
      toModel: (x) => (x >> 2) | (x & 2) | (latch(x) << 2),
      format: (x) => x.toString(2).padStart(3, '0'),
      discrete: true,
    },
  ],
  53: ['xor-lamp', 'XOR  /  LIGHT', logicTrial(0, true)],
  54: [
    'timer-555',
    'NE555  /  TIME',
    trial(1, 'C', 'T (ms)', 'µF', (x) => timer(x).period, 'T (ms) = 20.79 × C (µF)'),
  ],
  55: [
    'up-counter',
    '4 BIT  /  COUNT',
    {
      ...trial(0, 'Edges / දාර', 'Q₁₀', '↑', (x) => counter(x).decimal, 'Q₁₀ = n mod 10'),
      discrete: true,
    },
  ],
  56: [
    'divider-50',
    '50 Hz  /  DIV',
    trial(2, 'N', 'f (Hz)', '', (x) => divide(x).hz, 'f = 50 Hz ÷ 10 ÷ N'),
  ],
  83: ['logic-exam', 'XOR  /  TEST', logicTrial(9, true)],
});
export const pumpLabs = workshop('fluid', fluidJobs, fluid, fluidPanel, {
  57: [
    'pump-service',
    'PUMP  /  IMPELLER',
    trial(
      2,
      'Cycle / චක්‍රය',
      'Travel (%) / තිරස් ගමන (%)',
      '%',
      (x) => Math.min(100, Math.max(0, ((x - 20) * 100) / 60)),
      '↑ 0–20%    → 20–80%    ↓ 80–100%',
    ),
  ],
  71: [
    'hydraulic-lift',
    'LIFT  /  PASCAL',
    trial(
      1,
      'Stroke / පහර',
      'Rise (mm) / එසවීම (mm)',
      'mm',
      (x) => hydraulic(20, x, 30).rise,
      'h₂ = h₁ × (10 / 20)²',
    ),
  ],
});
function compass(parts, angle) {
  const direction = rad(angle),
    [x, z] = site.A;
  const length = 1.7;
  return [
    ...parts,
    [
      x + (length / 2) * Math.sin(direction),
      0.26,
      z - (length / 2) * Math.cos(direction),
      0.039,
      0.044,
      length,
      'ffbe38',
      -1,
      -direction,
    ],
    [
      x + length * Math.sin(direction),
      0.26,
      z - length * Math.cos(direction),
      0.17,
      0.13,
      0.17,
      '55ffd2',
      1,
      0,
    ],
  ];
}
export const surveyLabs = workshop(
  'survey',
  surveyJobs,
  survey,
  (id, s, v, done, t, still, pulse, explore) => {
    const svg = surveyPanel(id, s, v, done, t, still);
    return id === 58 && explore
      ? svg.replace(
          '</svg>',
          '<path stroke="#ffbe38" stroke-width="4" d="M168 169V85" transform="rotate(' +
            v +
            ' 168 169)"/></svg>',
        )
      : svg;
  },
  {
    58: [
      'site-sketch',
      'SITE  /  NORTH',
      {
        ...trial(
          0,
          'Bearing / දිගංශය',
          'East (%) / නැගෙනහිර (%)',
          '°',
          (x) => 100 * Math.sin(rad(x)),
          'E (%) = 100 sin θ   ·   N = 0°',
          { min: -90, max: 90, step: 5, start: 0 },
        ),
        decorate: compass,
      },
    ],
    59: [
      'offset-tape',
      'TAPE  /  OFFSET',
      trial(0, 'AB (m)', 'T (m)', 'm', (x) => Math.hypot(12 - x, 3), 'd = √((12 − x)² + 3²)'),
    ],
    60: [
      'tree-height',
      'SIGHT  /  HEIGHT',
      trial(0, 'θ', 'H (m)', '°', (x) => treeHeight(10, x), 'H = 1.50 + 10 tan θ'),
    ],
    61: [
      'bank-width',
      'SIGHT  /  WIDTH',
      trial(1, 'θ', 'AB (m)', '°', (x) => opposite(12, x), 'AB = 12 tan θ'),
    ],
    62: [
      'chain-plot',
      'CHAIN  /  SCALE',
      trial(
        0,
        'Plan / සැලැස්ම',
        'AB (m)',
        'mm',
        (x) => x / mmOnPlan(1, 500),
        '1 ∶ 500    ·    1 mm → 0.5 m',
      ),
    ],
    63: [
      'route-profile',
      'LEVEL  /  PROFILE',
      trial(1, 'Staff / දණ්ඩ', 'RL (m)', 'm', (x) => 101.25 - x, 'RL = 101.25 − r'),
    ],
    64: [
      'radial-plot',
      'ANGLE  /  RAY',
      trial(1, 'θ', 'x (m)', '°', (x) => 16 * Math.sin(rad(x)), 'x = OB sin θ    ·    OB = 16 m'),
    ],
    84: [
      'level-exam',
      'LEVEL  /  BOOK',
      trial(1, 'BS', 'HI (m)', 'm', (x) => 50 + x, 'HI = 50.000 + BS'),
    ],
  },
);
function valveTrial(dry) {
  return {
    ...trial(
      5,
      'ABC₂',
      dry ? 'Paths / මාර්ග' : 'Outlets / පිටවුම්',
      '',
      (x) => {
        const { tap, shower } = outlets(maskForRow(x));
        return Number(tap) + Number(shower);
      },
      'Y = (A ∧ B) + (A ∧ C)',
      logicRange,
    ),
    toModel: maskForRow,
    format: (x) => x.toString(2).padStart(3, '0'),
    discrete: true,
  };
}
export const waterLabs = workshop(
  'water',
  waterJobs,
  { model: waterModel, sockets: valves },
  waterPanel,
  {
    65: ['tap-valves', 'VALVES  /  FLOW', valveTrial(false)],
    77: [
      'flow-rate',
      'VOLUME  /  TIME',
      trial(
        0,
        'Time / කාලය',
        'V (L)',
        's',
        (x) => waterState(77, 0, x).litres,
        'V = 6 L/min × t / 60',
      ),
    ],
    85: ['water-exam', 'DRY  /  TRACE', valveTrial(true)],
  },
);
const corner = {
  ...trial(
    0,
    'Return / අනෙක් පාදය',
    'Diagonal (mm) / විකර්ණය (mm)',
    'mm',
    (x) => Math.hypot(300, x),
    'd² = 300² + b²',
    { min: 300, max: 400, step: 5 },
  ),
  decorate: (parts, x) => {
    const d = x / 100;
    return [
      ...parts,
      [-0.4, 0.14, d / 2 - 1.86, Math.hypot(3, d), 0.04, 0.04, '47d6a0', -1, Math.atan2(d, 3)],
    ];
  },
};
const concrete = trial(
  3,
  'Volume / පරිමාව',
  'Depth (mm) / ගැඹුර (mm)',
  'L',
  (x) => x / 0.12,
  'h = V / (0.4 × 0.3)',
);
export const buildingLabs = workshop('construction', builds, yard, null, {
  0: [
    'damp-sand',
    'SAND  /  BULKING',
    trial(0, 'D', 'Bulking (%) / පිපුම (%)', 'mL', (x) => x - 100, '100 × (D − 100) / 100', {
      min: 100,
      max: 160,
      step: 5,
      start: 120,
    }),
  ],
  1: [
    'sand-silt',
    'SILT  /  DEPTH',
    {
      ...trial(
        4,
        'Silt / රොන්මඩ',
        'Silt (%) / රොන්මඩ (%)',
        'mm',
        (x) => (100 * x) / 80,
        '100 × h / 80',
        { min: 0, max: 10, step: 0.5, start: 4 },
      ),
      decorate: (parts, x) => {
        const layer = parts.find((p) => p[6] === '8c4f35');
        layer[4] = 0.018 * x;
        layer[1] = 0.23 + 80 * 0.018 + layer[4] / 2;
        const water = parts.find((p) => p[6] === '4bc9ee' && p[0] > 0);
        water[1] += layer[4] / 2;
        water[4] -= layer[4];
        return parts;
      },
    },
  ],
  2: ['brick-bond', 'MASONRY  /  BOND', corner],
  3: ['concrete-lid', 'CAST  /  LID', concrete],
  4: [
    'column-stirrup',
    'STEEL  /  BENDS',
    trial(
      0,
      'Bar / කම්බිය',
      'Leg (mm) / පාදය (mm)',
      'mm',
      (x) => (x - 150 + 60) / 4,
      'a = (L − 150 + 60) / 4',
    ),
  ],
  5: [
    'test-cube',
    'CUBE  /  PRESS',
    {
      ...trial(
        4,
        'Load / භාරය',
        'σ (MPa)',
        'kN',
        (x) => (x * 1000) / 22500,
        'σ = F × 1000 / 150²',
        { min: 0, max: 675, step: 15, start: 450 },
      ),
      decorate: (parts, x) => [
        ...parts,
        [-1.65, 0.05 + x / 450, 0.18, 0.12, x / 225, 0.06, 'ffb729', -1, 0],
      ],
    },
  ],
  6: [
    'slump-cone',
    'SLUMP  /  CONE',
    {
      ...trial(3, 'Drop / බැස්ම', 'Height (mm) / උස (mm)', 'mm', (x) => 300 - x, 'H = 300 − Δh'),
      decorate: (parts, x) => {
        const sample = parts.find((p) => p[6] === '8999a4');
        sample[4] = 3 - x / 100;
        sample[1] = 0.2 + sample[4] / 2;
        return parts;
      },
    },
  ],
  7: [
    'cross-halving',
    'TIMBER  /  HALF',
    trial(1, 'Cut / කැපුම', 'Δh (mm)', 'mm', (x) => 50 - 2 * x, 'Δh = 50 − 2d'),
  ],
  8: [
    'batten-joint',
    'TIMBER  /  BEVEL',
    trial(1, 'θ', 'Run (mm) / දිග (mm)', '°', (x) => 25 / Math.tan(rad(x)), 'L = 25 / tan θ'),
  ],
  9: [
    'tile-panel',
    'TILE  /  JOINT',
    trial(0, 'Gap / පරතරය', 'Width (mm) / පළල (mm)', 'mm', (x) => 900 + 2 * x, 'W = 3 × 300 + 2g'),
  ],
  74: [
    'wall-quantity',
    'WALL  /  AREA',
    {
      ...trial(
        2,
        'Door (m) / දොර (m)',
        'Net (m²) / ශුද්ධ (m²)',
        'm',
        (x) => 11.2 - x * 2.1,
        'A = 4 × 2.8 − 2.1w',
        { min: 0.6, max: 1.8, step: 0.05, start: 0.9 },
      ),
      decorate: (parts, x) => {
        for (const p of parts.filter((p) => p[6] === 'd87546')) {
          if (!p[0]) p[3] = x;
          else {
            p[0] = Math.sign(p[0]) * (1 + x / 4);
            p[3] = 2 - x / 2;
          }
        }
        return parts;
      },
    },
  ],
  78: [
    'sand-exam',
    'BULKING  /  TEST',
    trial(0, 'D', 'Batch (L) / පරිමාව (L)', 'mL', (x) => (24 * x) / 120, 'V = 24 × D / 120', {
      min: 120,
      max: 160,
      step: 5,
    }),
  ],
  79: ['brick-exam', 'CORNER  /  TEST', corner],
  81: [
    'timber-exam',
    'JOINT  /  TEST',
    trial(1, 'Cut / කැපුම', 'Δh (mm)', 'mm', (x) => 30 - 14 - x, 'Δh = 30 − 14 − d'),
  ],
});
// Cutaway demonstration. 100 mm per model unit, one full crank revolution.
export function sliderCrank(angle) {
  const x = 40 * Math.sin(rad(angle)),
    y = 40 * Math.cos(rad(angle));
  return { x, y, travel: 184 - y - Math.sqrt(144 ** 2 - x ** 2) };
}
function rotatingAssembly(_, angle) {
  const p = worktop('1c3048', '9fbfc9', '38556c');
  const steel = 'c7d7df',
    dark = '182435',
    bronze = 'cc692e',
    gold = 'ffb32e';
  const { x, y, travel } = sliderCrank(angle);
  const cx = x / 100,
    cy = 1 + y / 100,
    pin = 2.84 - travel / 100;
  const axle = (x, y, z, d, len, c) => p.push([x, y, z, d, len, d, c, 1, Math.PI / 2, Math.PI / 2]);
  const disk = (y, d, h, c) => p.push([0, y, 0, d, h, d, c, 1, 0]);
  for (const side of [-1, 1]) {
    p.push(
      [side * 1.07, 1.91, 0, 0.12, 3.68, 1.48, steel, -1, 0],
      [side * 1.17, 1.94, 0, 0.08, 3.68, 1.53, dark, -1, 0],
    );
    for (let i = 0; i < 6; i++)
      p.push([side * 1.27, 2.21 + 0.24 * i, 0, 0.33, 0.053, 1.28, steel, -1, 0]);
  }
  axle(0, 1, -0.4, 1.41, 0.22, steel);
  axle(0, 1, -0.25, 0.98, 0.09, dark);
  axle(0, 1, -0.15, 0.39, 0.12, bronze);
  axle(cx, cy, 0, 0.34, 0.56, steel);
  p.push([cx / 2, 1 + y / 200, -0.126, 0.23, 0.5, 0.11, gold, -1, 0, -rad(angle)]);
  const tilt = Math.asin(cx / 1.44);
  p.push(
    [cx / 2, (cy + pin) / 2, 0.16, 0.255, 1.44, 0.22, bronze, -1, 0, tilt],
    [cx / 2, (cy + pin) / 2, 0.285, 0.11, 1.2, 0.03, gold, -1, 0, tilt],
  );
  for (const [u, v, d] of [
    [cx, cy, 0.51],
    [0, pin, 0.39],
  ]) {
    axle(u, v, 0.17, d, 0.29, bronze);
    axle(u, v, 0.34, d * 0.7, 0.073, steel);
    axle(u, v, 0.39, d * 0.38, 0.056, dark);
  }
  disk(pin + 0.47, 1.97, 0.47, steel);
  for (let i = 0; i < 3; i++) disk(pin + 0.37 + i * 0.116, 1.994, 0.048, dark);
  disk(pin + 0.72, 1.94, 0.04, '91a9ba');
  axle(0, pin, -0.31, 0.29, 0.63, steel);
  for (const k of [-1, 1]) p.push([k * 0.78, pin, 0, 0.31, 0.55, 1.1, steel, -1, 0]);
  p.push(
    [1.84, 2.75, 0, 0.16, 1.87, 0.15, steel, -1, 0],
    [1.84, pin + 0.72, 0.1, 0.52, 0.055, 0.12, gold, -1, 0],
  );
  for (let i = 0; i <= 8; i++)
    p.push([1.84, 3.56 - i * 0.1, 0.09, i % 2 ? 0.2 : 0.34, 0.02, 0.02, dark, -1, 0]);
  return p;
}
export const garageLabs = workshop('automobile', autoJobs, garage, null, {
  10: [
    'piston-pin',
    'PISTON  /  CRANK',
    {
      ...trial(
        3,
        'θ',
        'Travel (mm) / ගමන (mm)',
        '°',
        (x) => sliderCrank(x).travel,
        'r = 40 mm    ·    L = 144 mm    ·    2r = 80 mm',
        { min: 0, max: 360, step: 5 },
      ),
      decorate: rotatingAssembly,
    },
  ],
  11: [
    'ignition-points',
    'IGNITION  /  GAP',
    trial(1, 'Gap / පරතරය', 'Δ (mm)', 'mm', (x) => x - 0.4, 'Δ = d − 0.40 mm'),
  ],
  12: [
    'belt-test',
    'BELT  /  TRAVEL',
    trial(1, 'Deflection / නැමීම', 'Δ (mm)', 'mm', (x) => x - 9, 'Δ = d − 9 mm    ·    8–10 mm'),
  ],
  13: [
    'oil-pump',
    'OIL  /  GEAR',
    trial(1, 'Gap / පරතරය', 'Δ (mm)', 'mm', (x) => x - 0.15, 'Δ = d − 0.15 mm'),
  ],
  14: [
    'master-cylinder',
    'BRAKE  /  RETURN',
    trial(2, 'Return / ආපසු', 'Left (mm) / ඉතිරි (mm)', 'mm', (x) => 18 - x, 'd = 18 − x'),
  ],
  15: [
    'horn-relay',
    'RELAY  /  HORN',
    {
      ...trial(2, 'K L', 'Lamp / පහන', '', (x) => Number(x === 3), 'K ∧ L → 1', {
        min: 0,
        max: 3,
        step: 1,
      }),
      toModel: (x) => (x >> 1) | ((x & 1) << 1),
      discrete: true,
      format: (x) => x.toString(2).padStart(2, '0'),
    },
  ],
  72: [
    'valve-contact',
    'VALVE  /  SEAT',
    trial(1, 'Gap / පරතරය', 'Δ (mm)', 'mm', (x) => x - 0.2, 'Δ = d − 0.20 mm'),
  ],
  73: [
    'torque-return',
    'TORQUE  /  LEVER',
    trial(1, 'Force / බලය', 'τ (N·m)', 'N', (x) => x * 0.25, 'τ = F × 0.25 m'),
  ],
  80: [
    'ignition-exam',
    'PLUG  /  TEST',
    trial(2, 'Gap / පරතරය', 'Δ (mm)', 'mm', (x) => x - 0.85, 'Δ = d − 0.85 mm'),
  ],
});
export const fieldLabs = [
  ...opticalLabs,
  ...logicLabs,
  ...pumpLabs,
  ...surveyLabs,
  ...waterLabs,
  ...buildingLabs,
  ...garageLabs,
];
export function initialStep(job, index = 0) {
  const action = job.actions[index];
  return { index, action, value: action?.start ?? action?.min ?? 0, done: [] };
}
export function newSession(job) {
  return { ...initialStep(job), errors: 0, log: [], finished: false };
}
export function submit(job, state, choice) {
  const { action, done, index } = state;
  if (state.finished || !action) return;
  if (!attempt(action, done, choice)) {
    state.errors++;
    return 'retry';
  }
  done.push(choice);
  if (done.length < (action.count || 1)) return 'partial';
  state.log.push({ action, answer: done.slice() });
  if (index + 1 === job.actions.length) {
    state.finished = true;
    state.score = earned(state.errors);
    return 'complete';
  }
  Object.assign(state, initialStep(job, index + 1));
  return 'next';
}
export function frame(lab, state, explore, pulse = false) {
  const { job, experiment: e, model, sockets } = lab;
  const s = explore ? e.stepIndex : state.finished ? job.actions.length : state.index;
  const a = explore || state.finished ? null : state.action;
  const value = explore
    ? (e.toModel?.(state.trialValue) ?? state.trialValue)
    : state.finished
      ? 0
      : state.value;
  const done = explore || state.finished ? [] : state.done;
  const anchors =
    a?.anchors ??
    a?.pins?.map(([, ...position]) => position) ??
    (a?.labels || a?.kind === 'place' ? sockets(job.id) : []);
  const pose = job.pose ?? s;
  const parts = model(job.id, pose, done, value, pulse);
  return {
    parts: explore && e.decorate ? e.decorate(parts, value) : parts,
    pose,
    anchors,
    done,
    value,
  };
}
