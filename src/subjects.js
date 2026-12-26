import { access, available, start } from './credits.js';
import { modulesFor, moduleOf } from './modules.js';
export const products = {
  lesson: { name: 'Virtual Classroom', scene: 'teacher' },
  game: { name: 'Practical World', scene: 'experiment' },
};

// Each course has one teacher example and one independent practical preview.
// Activities use an integer control, a live calculation, and a target reading.
const advanced = [
  {
    id: 'chemistry',
    name: 'Chemistry',
    title: 'Molar mass',
    question: 'One mole of water has a mass of about 18 g. How much do three moles weigh?',
    options: ['36 g', '54 g'],
    correct: 1,
    explain: 'Multiply the number of moles by the molar mass. Three lots of 18 g weigh 54 g.',
    lab: {
      name: 'Mole balance',
      prompt: 'Balance a 90 g weight using a virtual sample of water.',
      control: 'Amount of water',
      unit: 'mol',
      max: 8,
      goal: 90,
      output: 'Mass',
      measure: 'g',
      value: (x) => 18 * x,
      rule: 'Each mole of water adds about 18 g.',
    },
  },
  {
    id: 'physics',
    name: 'Physics',
    title: 'Mirror angles',
    question:
      'A beam strikes a flat mirror. If you turn the mirror by 10° and keep the light source still, how far does the reflected beam turn?',
    options: ['10°', '20°'],
    correct: 1,
    explain:
      'The reflected beam turns twice as far as the mirror. That’s why even a tiny adjustment to a rear-view mirror changes so much of what you see.',
    lab: {
      name: 'Light Lab',
      prompt: 'Rotate mirrors to guide a beam of light through five challenges.',
    },
  },
  {
    id: 'maths',
    name: 'Combined Maths',
    title: 'Turning points',
    question:
      'A fountain jet follows the curve y = 9 − (x − 3)². Where does the water reach its highest point?',
    options: ['x = 3', 'x = 9'],
    correct: 0,
    explain:
      'At x = 3 the squared term is zero. Everywhere else we subtract a positive amount, so the jet is lower.',
    lab: {
      name: 'Fountain design',
      prompt: 'Move a sensor across the fountain to find the highest point of the jet.',
      control: 'Horizontal position',
      unit: 'm',
      max: 6,
      min: 0,
      goal: 9,
      output: 'Height',
      measure: 'm',
      value: (x) => 9 - (x - 3) ** 2,
      rule: 'The water follows y = 9 − (x − 3)².',
    },
  },
  {
    id: 'biology',
    name: 'Bio Science',
    title: 'Heart rhythm',
    question:
      'A runner counts 18 heartbeats in 15 seconds. At a steady rhythm, how many beats would you expect in a minute?',
    options: ['54', '72'],
    correct: 1,
    explain:
      'A minute has four 15-second intervals. Multiplying 18 by four gives 72 beats per minute.',
    lab: {
      name: 'Pulse monitor',
      prompt:
        'Match a simulated heart rate of 84 beats per minute by adjusting a 15-second pulse count.',
      control: 'Beats in 15 seconds',
      unit: 'beats',
      min: 10,
      max: 35,
      goal: 84,
      output: 'Heart rate',
      measure: 'bpm',
      value: (x) => 4 * x,
      rule: 'At a steady rate, multiply the 15-second count by four.',
    },
  },
  {
    id: 'science',
    name: 'Science for Technology',
    title: 'Solar power',
    question: 'A solar panel produces 200 watts for three hours. How much energy does it supply?',
    options: ['600 Wh', '200 Wh'],
    correct: 0,
    explain:
      'Power tells you how quickly energy is supplied. Multiply 200 W by three hours to get 600 watt-hours.',
    lab: {
      name: 'Solar array',
      workshop: 'SFT · 25 workshops · 92 practicals',
      prompt: 'Choose enough panels to supply 4,000 Wh in five hours of steady sunshine.',
      control: 'Panels',
      unit: 'panels',
      max: 8,
      goal: 4000,
      output: 'Energy',
      measure: 'Wh',
      value: (x) => 1000 * x,
      rule: 'Each panel supplies 200 W for five hours. Assume no losses.',
    },
  },
  {
    id: 'engineering',
    name: 'Engineering Technology',
    title: 'Gear ratios',
    question:
      'A 12-tooth gear drives a 36-tooth gear. When the small gear turns three times, how many turns does the large gear make?',
    options: ['1 turn', '9 turns'],
    correct: 0,
    explain:
      'Three turns of the small gear move 36 teeth past the contact point. That’s one turn of the large gear.',
    lab: {
      name: 'Engineering campus · 86 stations',
      prompt: 'Size the driven gear to reduce the output speed to 40 rpm.',
      control: 'Driven gear',
      unit: 'teeth',
      min: 12,
      max: 60,
      step: 4,
      goal: 40,
      output: 'Output speed',
      measure: 'rpm',
      value: (x) => 1440 / x,
      rule: 'The 12-tooth input gear turns at 120 rpm. More teeth on the driven gear reduce its speed.',
    },
  },
  {
    id: 'biosystems',
    name: 'Biosystems Technology',
    title: 'Rainwater harvesting',
    question:
      'A roof receives 100 litres of rain. If the tank collects 80 percent of that water, how many litres reach the tank?',
    options: ['80 L', '100 L'],
    correct: 0,
    explain:
      'For every 10 litres that fall, the tank collects 8. Ten groups of 8 give us 80 litres.',
    lab: {
      name: 'Biosystems campus',
      prompt: 'Find the rainfall needed to collect 160 litres for the school garden.',
      rule: 'Each millimetre of rain brings 20 litres to the 20 m² roof. The gutters collect 80% of that water.',
      control: 'Rainfall',
      unit: 'mm',
      max: 20,
      goal: 160,
      output: 'Water collected',
      measure: 'L',
      value: (x) => 16 * x,
    },
  },
  {
    id: 'it',
    name: 'IT',
    title: 'Binary numbers',
    question:
      'A pixel can display one of eight colours. What is the smallest number of bits needed to store its colour?',
    options: ['2 bits', '3 bits'],
    correct: 1,
    explain:
      'Each bit doubles the choices. Two bits give four combinations and three bits give eight.',
    lab: {
      name: 'Colour palette',
      prompt: 'Find the bit depth that gives a pixel exactly 64 possible colours.',
      control: 'Bit depth',
      unit: 'bits',
      max: 8,
      goal: 64,
      output: 'Palette size',
      measure: 'colours',
      value: (x) => 2 ** x,
      rule: 'The number of colours doubles with each extra bit.',
    },
  },
  {
    id: 'agriculture',
    name: 'Agricultural Science',
    title: 'Water use',
    question:
      'Two garden beds each use 6 litres of water per day. How much water do they use together over five days?',
    options: ['30 L', '60 L'],
    correct: 1,
    explain: 'The two beds use 12 litres each day. Multiply by five days to get 60 litres.',
    lab: {
      name: 'Garden irrigation',
      prompt: 'Set a timer to deliver 24 litres to a school garden at a steady flow.',
      control: 'Watering time',
      unit: 'min',
      max: 20,
      goal: 24,
      output: 'Water delivered',
      measure: 'L',
      value: (x) => 2 * x,
      rule: 'The system delivers 2 litres per minute.',
    },
  },
];

const ordinary = [
  {
    id: 'ol-science',
    name: 'Science',
    title: 'Average speed',
    question:
      'A cyclist travels 12 km in 30 minutes. What is the average speed in kilometres per hour?',
    options: ['6 km/h', '24 km/h'],
    correct: 1,
    explain: 'Thirty minutes is half an hour. Divide 12 km by 0.5 hours to get 24 km/h.',
    lab: {
      name: 'Cycling speed',
      prompt: 'Set the speed of a bicycle so it covers 9 km in half an hour.',
      rule: 'Distance equals speed multiplied by time. The ride lasts 0.5 hours.',
      control: 'Speed',
      unit: 'km/h',
      max: 30,
      goal: 9,
      output: 'Distance',
      measure: 'km',
      value: (x) => x / 2,
    },
  },
  {
    id: 'ol-maths',
    name: 'Maths',
    title: 'Area of a rectangle',
    question: 'A classroom is 8 m long and 5 m wide. How much floor space does it have?',
    options: ['40 m²', '26 m²'],
    correct: 0,
    explain: 'Multiply length by width. The floor covers 8 × 5 = 40 square metres.',
    lab: {
      name: 'Floor planning',
      prompt: 'Design a rectangular classroom with 48 square metres of floor space.',
      rule: 'The room is 6 m long. Multiply its length by its width to find the area.',
      control: 'Room width',
      unit: 'm',
      max: 12,
      goal: 48,
      output: 'Area',
      measure: 'm²',
      value: (x) => 6 * x,
    },
  },
];
export const choices = {
  syllabus: { local: 'Local syllabus', international: 'International' },
  level: { ol: 'Ordinary Level (O/L)', al: 'Advanced Level (A/L)' },
  medium: { en: 'English', si: 'Sinhala' },
};
// Streams reference the same courses, so switching streams keeps purchases and boards intact.
export const technologyStreams = {
  'Engineering Technology': { code: 'ET', subject: 'engineering' },
  'Biosystems Technology': { code: 'BT', subject: 'biosystems' },
};
const localGroups = {
  Science: ['chemistry', 'physics', 'biology', 'agriculture'],
  Maths: ['maths', 'physics', 'chemistry', 'it'],
  ...Object.fromEntries(
    Object.entries(technologyStreams).map(([name, { subject }]) => [
      name,
      [subject, 'science', 'it', 'agriculture'],
    ]),
  ),
};
const internationalGroups = {
  Science: ['chemistry', 'physics', 'biology'],
  Maths: ['physics', 'maths'],
  Technology: ['it'],
};
const groupsFor = (syllabus) => (syllabus === 'international' ? internationalGroups : localGroups);
function selectedStream({ level, syllabus, stream }) {
  if (level === 'al' && typeof stream === 'string' && Object.hasOwn(groupsFor(syllabus), stream))
    return stream;
}
export const categories = ['All subjects', ...Object.keys(localGroups)];
export function categoriesFor({ syllabus, level }) {
  if (level === 'ol') return [categories[0]];
  return syllabus === 'international'
    ? [categories[0], ...Object.keys(internationalGroups)]
    : categories;
}
// Keep existing local A/L links and purchases intact. Practical access covers both languages.
const intlNames = {
  chemistry: 'Chemistry',
  physics: 'Physics',
  maths: 'Mathematics',
  biology: 'Biology',
  it: 'IT',
};
export const subjects = advanced.map((s) => ({
  ...s,
  level: 'al',
  syllabus: 'local',
  source: s.id,
}));
const localOL = ordinary.map((s) => ({ ...s, level: 'ol', syllabus: 'local', source: s.id }));
export const courses = [...subjects, ...localOL].flatMap((s) => {
  const variants = [s];
  if (s.level === 'ol' || Object.hasOwn(intlNames, s.id)) {
    variants.push({
      ...s,
      syllabus: 'international',
      id: 'intl-' + s.id,
      name: intlNames[s.id] ?? s.name,
    });
  }
  return variants;
});
export function preferences(learner) {
  const pref = learner.catalog ?? {};
  const result = {
    syllabus: pref.syllabus === 'international' ? 'international' : 'local',
    level: pref.level === 'ol' ? 'ol' : 'al',
    medium: pref.medium === 'si' ? 'si' : 'en',
  };
  const stream = selectedStream({ ...result, stream: pref.stream });
  if (stream) result.stream = stream;
  return result;
}
export function subjectsFor(pref, category = categories[0]) {
  const { syllabus, level } = pref;
  const stream = selectedStream(pref);
  if (stream && category !== categories[0] && category !== stream) return [];
  const list = courses.filter((s) => s.syllabus === syllabus && s.level === level);
  const group = stream ?? category;
  if (group === categories[0]) return list;
  const groups = groupsFor(syllabus);
  if (level !== 'al' || !Object.hasOwn(groups, group)) return [];
  return groups[group].map((id) => list.find((s) => s.source === id));
}
// A stream limits the courses a learner sees and can open, without changing
// their saved subjects, purchases or progress when they switch streams.
export function profileCourses(learner) {
  const pref = preferences(learner);
  return pref.stream ? subjectsFor(pref) : courses;
}
export function hasAccess(learner, product, subject, now = Date.now()) {
  return (
    Object.hasOwn(products, product) &&
    profileCourses(learner).includes(subject) &&
    available(access(learner, product, subject, now))
  );
}
export function confirmStart(learner, product, subject, expected, now = Date.now(), medium) {
  return (
    Object.hasOwn(products, product) &&
    profileCourses(learner).includes(subject) &&
    start(learner, product, subject, expected, now, medium)
  );
}
export function selection(hash, learner) {
  const [path, id, part] = hash.split('/');
  // Old subject setup bookmarks now follow the normal lesson access checks.
  const product = path === 'setup' ? 'lesson' : path;
  const found = courses.find((s) => s.id === id);
  if (!Object.hasOwn(products, product)) return null;
  const subject = found && hasAccess(learner, product, found) ? found : null;
  // A lesson in a subject with a module list opens its contents, one module,
  // or (with /ask) the board for free questions.
  const listed = product === 'lesson' && !!modulesFor(subject);
  const ask = listed && part === 'ask';
  const module = listed && /^\d+$/.test(part ?? '') ? moduleOf(subject, Number(part)) : null;
  return { product, subject, contents: listed && !module && !ask, module, ask };
}
