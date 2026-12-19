import handbook from './handbook.json' with { type: 'json' };
export const districts = [
  ['Construction', 'ඉදිකිරීම්', 10],
  ['Automobile systems', 'මෝටර් රථ පද්ධති', 6],
  ['DC circuits', 'සරල ධාරා පරිපථ', 5],
  ['AC measurements', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්', 7],
  ['Installation models', 'විදුලි ස්ථාපන', 3],
  ['Manufacturing', 'නිෂ්පාදන තාක්ෂණය', 5],
  ['Electrical machines', 'විදුලි යන්ත්‍ර', 7],
  ['Analogue electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව', 8],
  ['Digital electronics', 'අංකිත ඉලෙක්ට්‍රොනික විද්‍යාව', 6],
  ['Fluid machinery', 'තරල යන්ත්‍ර', 1],
  ['Land surveying', 'බිම් මැනීම', 7],
  ['Water supply', 'ජල සැපයුම', 1],
];
const drills = [
  [
    5,
    'Draw a stepped block',
    'පියවර හැඩැති ඝනකය',
    'Sketch the 60 × 40 × 30 mm solid.|Project the front view and mark a 20 mm wide step.|Transfer edges to the plan and right view.|Subtract the missing front rectangle.',
  ],
  [
    5,
    'Audit a work area',
    'වැඩබිමේ ආරක්ෂාව',
    'Inspect the virtual bench with all equipment off.|Flag the trailing cable, loose work, absent guard and spill.|Assign one control and owner per hazard.|Check the revised plan with a partner.',
  ],
  [
    5,
    'Read a vernier calliper',
    'වර්නියර් කැලිපරය',
    'Check the closed reading for zero error.|Read the main scale immediately left of the vernier zero.|Find the coincident division and multiply by 0.02 mm.|Add the readings and subtract the signed zero error.',
  ],
  [
    5,
    'Use an outside micrometer',
    'මයික්‍රෝමීටරය',
    'Calculate resolution from pitch and divisions.|Read the last exposed sleeve mark.|Count thimble divisions at the datum.|Combine readings and apply the zero correction.',
  ],
  [
    5,
    'Predict a gear ratio',
    'දැති රෝද අනුපාතය',
    'Identify the 12-tooth driver.|Set the input speed to 120 rpm.|Calculate teeth passing per minute.|Divide by the driven tooth count and check direction.',
  ],
  [
    9,
    'Hydraulic force and travel',
    'ද්‍රව පීඩනය හා විස්ථාපනය',
    'Note both piston diameters.|Square the diameter ratio to compare areas.|Set the small piston stroke to 20 mm.|Compare the swept volumes and travel.',
  ],
  [
    1,
    'Check valve contact',
    'කපාට පරතරය',
    'Inspect the detached model seat.|Look for breaks in the contact mark.|Read the model clearance gauge.|Compare with the specified training gap.',
  ],
  [
    1,
    'Torque and brake return',
    'ව්‍යාවර්තය හා තිරිංග',
    'Read the trainer torque target.|Identify the perpendicular lever length.|Calculate the corresponding simulated force.|Check that the model returns on release.',
  ],
  [
    0,
    'Prepare a bill of quantities',
    'ප්‍රමාණ පත්‍රය',
    'Record the wall dimensions.|Calculate the gross face area.|Measure and subtract the door opening.|Multiply the net area by thickness for volume.',
  ],
  [
    5,
    'Price a batch of trays',
    'නිෂ්පාදන පිරිවැය',
    'Identify fixed and variable costs.|Subtract the unit cost from the sale price.|Multiply contribution by units sold.|Subtract fixed costs to find the surplus.',
  ],
  [
    4,
    'Estimate energy use',
    'විදුලි ශක්ති පරිභෝජනය',
    'Read the model power rating.|Convert watts to kilowatts.|Calculate the total hours per month.|Multiply by time and compare alternatives.',
  ],
  [
    11,
    'Measure flow and waste',
    'ජල ප්‍රවාහය',
    'Choose the 1.5 L measuring vessel.|Time the simulated fill.|Divide volume by elapsed seconds.|Convert to litres per minute and compare.',
  ],
];
const exam = [
  [7, 'Sand bulking'],
  [9, 'Brick corner'],
  [18, 'Ignition bench'],
  [14, 'Timber joint'],
  [26, 'Fault diagnosis'],
  [60, 'Logic control'],
  [70, 'Levelling'],
  [72, 'Water connection'],
];
const zones = districts.flatMap((d, i) => Array(d[2]).fill(i));
export const missions = [
  ...handbook.map((m, i) => ({ ...m, zone: zones[i], kind: 'core' })),
  ...drills.map(([zone, title, si, steps], i) => ({
    zone,
    title,
    si,
    steps: steps.split('|'),
    code: 'S' + (i + 1),
    kind: 'skill',
    page: 73 + Math.floor(i / 2),
  })),
  ...exam.map(([page, title], i) => ({
    ...handbook[page - 7],
    zone: zones[page - 7],
    title,
    kind: 'exam',
    code: String.fromCharCode(65 + i),
    page: 79 + Math.floor(i / 2),
  })),
].map((m, id) => ({ ...m, id, key: m.kind + '-' + (m.grade || '') + '-' + m.code }));
export function progress(student, m) {
  const key = m.key;
  const result = student.etLab?.[key];
  return [30, 70, 100].includes(result) ? result : 0;
}
export function award(student, m, score) {
  if (![30, 70, 100].includes(score)) return 0;
  const best = progress(student, m);
  student.etLab ??= {};
  student.etLab[m.key] = Math.max(score, best);
  return Math.max(0, score - best);
}
export function shuffled(items, avoidOriginal = false) {
  const list = [...items];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  if (avoidOriginal && list.length > 1 && list.every((v, i) => v === items[i])) list.push(list.shift());
  return list;
}
