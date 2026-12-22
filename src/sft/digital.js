import { bench } from '../bst/bench.js';
import { lessonTools } from '../bst/lesson-tools.js';
import { shuffled } from '../et/course.js';

const specs = [
  [
    'binarySwitch',
    'Binary switches~ද්විමය ස්විච',
    'Bits~බිටු',
    'Patterns~රටා',
    'bits',
    '',
    8,
    (x) => 2 ** x,
    'Each switch has two states. Every extra switch doubles the number of possible patterns.~එක් ස්විචයකට අවස්ථා දෙකකි. අමතර ස්විචයක් සමඟ රටා ගණන දෙගුණ වේ.',
    'How many different patterns can these bits store?~මෙම බිටුවලින් වෙනස් රටා කීයක් ගබඩා කළ හැකිද?',
    '2ⁿ',
  ],
  [
    'pixelGrid',
    'Display resolution~තිර විභේදනය',
    'Rows~පේළි',
    'Pixels~පික්සල',
    '',
    'px',
    8,
    (x) => 8 * x,
    'Each row of this display has eight pixels. Multiply the number of rows by eight to count every pixel.~තිරයේ පේළියක පික්සල අටකි. මුළු පික්සල ගණනට පේළි ගණන අටෙන් ගුණ කරන්න.',
    'How many pixels are on this eight-column display?~තීරු අටක මෙම තිරයේ පික්සල කීයද?',
    '8 × n',
  ],
  [
    'byteRack',
    'Data storage~දත්ත ගබඩාව',
    'Bytes~බයිට',
    'Bits~බිටු',
    'B',
    'bits',
    10,
    (x) => 8 * x,
    'Each memory module represents one byte. Count eight bits per byte. B stands for bytes and b for bits.~එක් මතක ඒකකයකින් බයිටයක් දැක්වේ. බයිටයකට බිටු අටකි. B යනු බයිට හා b යනු බිටුයි.',
    'How many bits do these bytes contain?~මෙම බයිටවල බිටු කීයක් තිබේද?',
    '8 × B',
  ],
  [
    'networkLink',
    'Data transfer~දත්ත හුවමාරුව',
    'Duration~කාලය',
    'Data~දත්ත',
    's',
    'Mbit',
    12,
    (x) => 5 * x,
    'A link sends 5 megabits each second at a constant rate. Ignore protocol overhead. Track the data arriving at the other end.~සබැඳියකින් තත්පරයකට මෙගාබිටු 5 බැගින් යවයි. අමතර දත්ත නොසලකා අනෙක් කෙළවරට ලැබෙන දත්ත ප්‍රමාණය බලමු.',
    'How much data arrives at 5 Mbit/s?~5 Mbit/s වේගයෙන් ලැබෙන දත්ත ප්‍රමාණය කීයද?',
    '5 × t',
  ],
  [
    'soundMeter',
    'Digital audio~අංකිත ශ්‍රව්‍ය',
    'Duration~කාලය',
    'Samples~සාම්පල',
    'ms',
    '',
    10,
    (x) => 8 * x,
    'An 8 kHz mono recorder takes 8,000 samples each second. One millisecond is one thousandth of a second, so each strip holds eight samples.~8 kHz තනි නාලිකා පටිගත කිරීමක තත්පරයට සාම්පල 8,000 කි. මිලිතත්පරයක් තත්පරයෙන් දහසෙන් එකක් නිසා එක් තීරුවක සාම්පල අටකි.',
    'How many samples does the recorder take at 8 kHz?~8 kHz දී ලබාගන්නා සාම්පල ගණන කීයද?',
    '8 × t',
  ],
  [
    'frameStrip',
    'Animation frames~සජීවීකරණ රාමු',
    'Duration~කාලය',
    'Frames~රාමු',
    's',
    '',
    10,
    (x) => 24 * x,
    'The player shows 24 frames each second. Each highlighted tile represents one second of playback.~තත්පරයකට රාමු 24 ක් පෙන්වයි. ආලෝකමත් වූ එක් කොටුවකින් තත්පරයක් දැක්වේ.',
    'How many frames play at 24 frames per second?~තත්පරයට රාමු 24 බැගින් පෙන්වන මුළු රාමු ගණන කීයද?',
    '24 × t',
  ],
];
// Apply each rule to a new situation after the three equipment tasks.
const applications = {
  binarySwitch: [
    'A keypad needs 20 distinct codes. What is the minimum number of bits?~යතුරු පුවරුවකට වෙනස් කේත 20 ක් අවශ්‍යයි. අවම බිටු ගණන කීයද?',
    ['5', '4', '6'],
    'Four bits give 16 patterns. Five give 32, the first power of two large enough for 20 codes.~බිටු හතරෙන් රටා 16 ක් ලැබේ. පහෙන් 32 ක් ලැබේ. කේත 20 ට ප්‍රමාණවත් අවම බිටු ගණන 5 යි.',
  ],
  pixelGrid: [
    'An 8 × 4 display doubles both dimensions. How many pixels does it need?~8 × 4 තිරයක දිග හා පළල දෙගුණ කළ විට පික්සල කීයක් අවශ්‍යද?',
    ['128', '64', '32'],
    'The new grid has 16 columns and 8 rows. Doubling both dimensions gives four times as many pixels.~නව ජාලයේ තීරු 16 ක් හා පේළි 8 කි. මාන දෙකම දෙගුණ කිරීමෙන් පික්සල ගණන සිව් ගුණ වේ.',
  ],
  byteRack: [
    'An image has 16 pixels with 4 bits per pixel. How many bytes hold just the pixel data?~රූපයක පික්සල 16 කි. එක් පික්සලයකට බිටු 4 කි. පික්සල දත්ත පමණක් ගබඩා කිරීමට බයිට කීයක් අවශ්‍යද?',
    ['8', '64', '4'],
    'Multiply 16 by 4 to get 64 bits. Divide by 8 bits per byte to get 8 bytes.~16 × 4 = බිටු 64 යි. බයිටයකට බිටු 8 බැගින් බෙදූ විට බයිට 8 යි.',
  ],
  networkLink: [
    'A 5 MB file travels at 5 Mbit/s with no overhead. How long does it take?~අමතර දත්ත රහිතව 5 MB ගොනුවක් 5 Mbit/s වේගයෙන් යැවීමට ගතවන කාලය කීයද?',
    ['8 s', '1 s', '5 s'],
    'First convert bytes to bits. 5 MB is 40 Mbit. Divide 40 by 5 to get 8 seconds.~මුලින් බයිට බිටු බවට හරවන්න. 5 MB යනු 40 Mbit යි. 40 අගය 5 න් බෙදූ විට තත්පර 8 යි.',
  ],
  soundMeter: [
    'Record two channels at 8 kHz for 1 ms. How many samples are there in total?~8 kHz දී නාලිකා දෙකක් 1 ms කට පටිගත කළ විට මුළු සාම්පල ගණන කීයද?',
    ['16', '8', '4'],
    'Each channel contributes eight samples per millisecond. Two channels give 2 × 8 = 16.~එක් නාලිකාවකින් මිලිතත්පරයකට සාම්පල 8 ක් ලැබේ. නාලිකා දෙකෙන් 2 × 8 = 16 යි.',
  ],
  frameStrip: [
    'Play the same 120 frames at 30 frames per second. How long is the clip?~එම රාමු 120 ම තත්පරයට රාමු 30 බැගින් පෙන්වූ විට දර්ශනයේ කාලය කීයද?',
    ['4 s', '5 s', '3 s'],
    'Divide the frame count by the new frame rate. 120 ÷ 30 = 4 seconds.~රාමු ගණන නව රාමු ශීඝ්‍රතාවෙන් බෙදන්න. 120 ÷ 30 = තත්පර 4 යි.',
  ],
};
const lookup = new Map(specs.map((row) => [row[0], row]));
function equation(row, x) {
  const [, , , , , out, , fn] = row;
  return (row[0] === 'binarySwitch' ? '2^' + x : fn(1) + ' × ' + x) + ' = ' + fn(x) + ' ' + out;
}
export function digitalWorkshops(t) {
  const tr = (s) => t(...s.split('~'));
  return specs.map((row, i) => {
    const [id, name, input, output, unit, out, max, fn, intro, prompt, formula] = row;
    const question = (x) =>
      prompt
        .split('~')
        .map((s, k) => s + ' (' + input.split('~')[k] + ' = ' + x + ' ' + unit + ')')
        .join('~');
    const options = (x) => [x, x + 1, x - 1].map((a) => String(fn(a)));
    const reason = (x) =>
      input
        .split('~')
        .map(
          (s, k) =>
            s +
            ' = ' +
            x +
            ' ' +
            unit +
            ' → ' +
            output.split('~')[k] +
            ' = ' +
            equation(row, x),
        )
        .join('~');
    const [apply, answers, why] = applications[id];
    const check = { prompt: apply, options: answers, reason: why };
    const job = { id, name, zone: 0, code: 'IT ' + String(i + 1).padStart(2, '0'), check };
    const course = (translate) => {
      const { lesson, set, pick } = lessonTools((a, b = a) => translate(a, b));
      const target = (x) =>
        set(
          input,
          'Adjust the input to reach the target. ' +
            output.split('~')[0] +
            ' = ' +
            fn(x) +
            ' ' +
            out +
            '~ඉලක්කයට ළඟා වීමට ආදානය වෙනස් කරන්න. ' +
            output.split('~')[1] +
            ' = ' +
            fn(x) +
            ' ' +
            out,
          1,
          max,
          1,
          1,
          unit,
          x,
          reason(x),
        );
      const steps = [
        target(3),
        pick(output, question(4), [options(4)[2], options(4)[0], options(4)[1]], 1, reason(4)),
        target(7),
      ];
      return {
        [id]: lesson(
          name,
          intro,
          steps.map((q) => ({
            ...q,
            replay: translate('Replay', 'නැවත බලන්න'),
            stopOnInput: true,
            animateAnswer: true,
          })),
          [0, 1, 2],
        ),
      };
    };
    const questions = () =>
      [2, 3, 5, 6, 7].map((x, j) => {
        const inverse = j % 2 === 1;
        const choices = inverse ? [x, x - 1, x + 1].map(String) : options(x);
        return {
          prompt: inverse
            ? tr(output) + ' = ' + fn(x) + ' ' + out + ' · ' + tr(input) + ' = ?'
            : tr(question(x)),
          answer: choices[0],
          options: shuffled(choices),
          reason: tr(reason(x)),
          rows: [],
          type: tr(name),
        };
      });
    function view(id, n, v, t, lesson, p = 1) {
      const x = Math.round(p * (n === 1 ? 4 : v));
      const content = [
        [tr(input), x + ' ' + unit],
        [t('Rule', 'නියමය'), formula],
        [tr(output), fn(x) + ' ' + out],
      ]
        .map(([k, a]) => '<span>' + k + '<b>' + a + '</b></span>')
        .join('');
      return { title: lesson.steps[n].label, content };
    }
    return {
      name,
      jobs: [job],
      course,
      model: digitalModel,
      view,
      questions,
      scrub: true,
      timing: { duration: 2.6, frame: 48 },
    };
  });
}

function digitalModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.38),
    max = lookup.get(id)[6],
    limit = n === 1 ? 4 : v;
  const navy = '18344d',
    teal = '0e827c',
    mint = '43f1cc',
    gold = 'ffbb2f',
    blue = '4279e0',
    steel = '91a9ba';
  const lit = Math.round(p * limit);
  const at = (i) => 5.2 * ((i + 0.5) / max - 0.5);
  b.box(0, 0.1, 0, 5.78, 0.16, 2.96, navy);
  for (let j = 0; j < 3; j++)
    b.tube(-2.53 + j * 0.24, 0.2, 1.27, 0.12, 0.06, [mint, gold, blue][j]);
  if (id === 'networkLink') {
    for (const s of [-1, 1]) {
      for (let j = 0; j < 4; j++) {
        b.box(2.16 * s, 0.46 + j * 0.51, 0, 1.1, 0.48, 1.72, j % 2 ? steel : teal);
        b.box(2.16 * s, 0.47 + j * 0.51, 0.87, 0.98, 0.34, 0.05, navy);
        for (let k = -1; k <= 1; k++)
          b.box(
            2.16 * s + k * 0.24,
            0.48 + j * 0.51,
            0.91,
            0.14,
            0.11,
            0.04,
            k === 1 ? gold : mint,
          );
      }
    }
    for (let i = 0; i < 3; i++) {
      b.box(0, 0.36, i * 0.65 - 0.65, 3.26, 0.15, 0.16, steel);
      b.box(
        3 * ((p * limit + i / 3) % 1) - 1.5,
        0.48,
        i * 0.65 - 0.65,
        0.44,
        0.27,
        0.32,
        i === 1 ? gold : mint,
      );
    }
    for (let i = 0; i < max; i++)
      b.box((i - 5.5) * 0.24, 0.21, 1.19, 0.18, 0.08, 0.23, i < lit ? mint : steel);
  } else if (id === 'pixelGrid') {
    b.box(0, 1.46, -0.06, 4.28, 2.92, 0.3, navy);
    for (let y = 0; y < 8; y++)
      for (let x = 0; x < 8; x++)
        b.box(
          (x - 3.5) * 0.48,
          0.44 + y * 0.32,
          0.115,
          0.428,
          0.277,
          0.06,
          y >= lit ? '34526c' : [blue, mint, gold, 'fc775c'][(x + Math.floor(y / 2)) % 4],
        );
  } else
    for (let i = 0; i < max; i++) {
      const x = at(i),
        on = i < lit,
        c = on ? mint : '43647d';
      if (id === 'binarySwitch') {
        b.box(x, 0.31, 0, 0.57, 0.24, 1.77, steel);
        b.box(x, 0.44, 0, 0.4, 0.06, 1.46, navy);
        b.box(x, 0.57, on ? -0.42 : 0.42, 0.44, 0.23, 0.55, on ? gold : steel);
        b.tube(x, on ? 1 : 0.57, -1.1, 0.35, on ? 1.59 : 0.74, c);
      } else if (id === 'byteRack') {
        b.box(x, 0.93, 0, 0.39, 1.53, 1.98, on ? teal : '33526d');
        for (let j = 0; j < 8; j++)
          b.box(x, 1.75, (j - 3.5) * 0.232, 0.29, 0.1, 0.165, on ? gold : steel);
        b.box(x, 0.92, 1.01, 0.17, 1.2, 0.045, c);
      } else if (id === 'soundMeter') {
        const h = on ? 0.5 + 1.75 * Math.abs(Math.sin(i * 1.23)) : 0.12;
        b.tube(x, 0.22 + h / 2, 0, 0.4, h, on ? teal : steel);
        b.tube(x, 0.26 + h, 0, 0.42, 0.11, on ? gold : c);
        for (let j = 0; j < 8; j++) b.box(x, 0.222, 0.44 + j * 0.112, 0.3, 0.05, 0.075, c);
      } else {
        const row = Math.floor(i / 5),
          a = ((i % 5) - 2) * 1.06,
          z = row * 1.29 - 0.83;
        b.box(a, 0.89, z, 1, 1.38, 0.115, steel);
        b.box(a, 0.89, z + 0.07, 0.89, 1.24, 0.06, on ? blue : navy);
        b.box(
          a,
          0.57 + 0.65 * Math.abs(Math.sin(i)),
          z + 0.14,
          0.32,
          0.32,
          0.11,
          on ? gold : c,
          -1,
          i,
        );
        for (let k = 0; k < 4; k++)
          b.box(a + (k - 1.5) * 0.21, 1.45, z + 0.109, 0.105, 0.09, 0.04, c);
      }
    }
  return b;
}
