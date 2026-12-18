export const teachers = [
  [
    'Kavin Perera',
    'Calm and clear',
    'Let’s break this down together, one step at a time.',
    '#e4dcff',
    0.97,
    'assets/mentor0.png',
  ],
  [
    'Anjali Silva',
    'Patient and supportive',
    'Take your time. I’ll help you find a good starting point.',
    '#fce5d5',
    0.93,
    'assets/mentor1.png',
  ],
  [
    'Ravi Fernando',
    'Energetic and curious',
    'Ready to test an idea? Let’s make a prediction.',
    '#d7eeff',
    1.06,
    'assets/mentor2.png',
  ],
  [
    'Maya Rajan',
    'Warm and practical',
    'Let’s see how this works in everyday life.',
    '#d7f3e5',
    1,
    'assets/mentor3.png',
  ],
  [
    'Dilan Jayasuriya',
    'Direct and focused',
    'Find the key information first. Then choose your approach.',
    '#ffe5be',
    1.03,
    'assets/mentor4.png',
  ],
  [
    'Nimali Dias',
    'Gentle and encouraging',
    'Give it a try. We can always work through it again.',
    '#fadce9',
    0.96,
    'assets/mentor5.png',
  ],
  [
    'Arun Nathan',
    'Precise and methodical',
    'Let’s reason through each step and check our result.',
    '#d9e8fa',
    0.9,
    'assets/mentor6.png',
  ],
  [
    'Shalini Costa',
    'Lively and creative',
    'Picture the problem in your mind. What do you notice?',
    '#ffe3d7',
    1.06,
    'assets/mentor7.png',
  ],
  [
    'Malik Rahman',
    'Relaxed and thoughtful',
    'There’s no rush. What do we know so far?',
    '#d9f0eb',
    0.95,
    'assets/mentor8.png',
  ],
  [
    'Tara Wijesinghe',
    'Upbeat and inquisitive',
    'What do you think will happen? Let’s find out together.',
    '#ede0ff',
    1.02,
    'assets/mentor9.png',
  ],
].map(([name, style, intro, tint, speed, portrait], id) => ({
  id,
  name,
  style,
  intro,
  tint,
  speed,
  portrait,
  voice: id % 2,
}));
export const levels = ['Beginner', 'Medium', 'Hard'];
export function settings(p) {
  const { name, teacher, difficulty } = p.classroom ?? {};
  return {
    name: typeof name === 'string' ? name : p.name === 'Guest' ? '' : (p.name ?? ''),
    teacher: Number.isInteger(teacher) && teachers[teacher] ? teacher : 0,
    difficulty: levels.includes(difficulty) ? difficulty : levels[0],
  };
}
const hints = {
  chemistry: [
    'Multiply the mass of one mole by the number of moles.',
    'මවුලයක ස්කන්ධය මවුල ගණනින් ගුණ කරන්න.',
  ],
  physics: [
    'Each degree the mirror turns moves the reflected beam by two degrees.',
    'දර්පණය අංශකයකින් හරවන විට පරාවර්තිත කිරණය අංශක දෙකකින් හැරේ.',
  ],
  maths: [
    'The fountain is highest when the squared term is zero.',
    'වර්ග පදය බිංදුව වන විට උස උපරිම වේ.',
  ],
  biology: [
    'How many groups of 15 seconds fit in 60 seconds?',
    'තත්පර 60කට තත්පර 15 කොටස් කීයක් තිබේද?',
  ],
  science: [
    'Energy in watt-hours is power in watts times time in hours.',
    'වොට් පැය ලබා ගැනීමට වොට් ගණන පැය ගණනින් ගුණ කරන්න.',
  ],
  engineering: [
    'Count the teeth that pass the contact point. Divide by 36.',
    'ස්පර්ශ ස්ථානය පසු කරන දැති ගණන 36න් බෙදන්න.',
  ],
  biosystems: [
    'Multiply the rainwater volume by 0.8 to find the amount collected.',
    'රැස් වන ජල ප්‍රමාණය සෙවීමට වැසි ජල පරිමාව 0.8න් ගුණ කරන්න.',
  ],
  it: [
    'Start with two colours for one bit. Each extra bit doubles the count.',
    'එක් බිටුවකට වර්ණ දෙකයි. එක් එක් අමතර බිටුවෙන් ගණන දෙගුණ වේ.',
  ],
  agriculture: [
    'First find the water for both beds for one day. Then multiply by five.',
    'පාත්ති දෙකටම දිනකට අවශ්‍ය ජල ප්‍රමාණය පහෙන් ගුණ කරන්න.',
  ],
  'ol-science': [
    'An hour contains two half-hour trips at the same speed.',
    'පැයකට පැය භාග දෙකක් ඇත.',
  ],
  'ol-maths': ['Multiply the length by the width.', 'දිග පළලින් ගුණ කරන්න.'],
};
export const hint = (s, medium) => hints[s.source][medium === 'si' ? 1 : 0];
export function answerValue(s) {
  return s.source === 'engineering' ? 1 : Number(s.options[s.correct].match(/\d+/)?.[0]);
}

const units = {
  chemistry: ['g', 'grams'],
  physics: ['°', 'degree', 'degrees'],
  maths: [''],
  biology: ['bpm'],
  science: ['wh'],
  engineering: ['turn', 'turns'],
  biosystems: ['l', 'litres', 'liters', 'ලීටර්'],
  it: ['bit', 'bits'],
  agriculture: ['l', 'litres'],
  'ol-science': ['km/h'],
  'ol-maths': ['m²', 'm2'],
};
export function gradeAnswer(s, q, hard) {
  if (!hard && /^[ab]$/.test(q)) return q === 'ab'[s.correct];
  const exact = s.options.findIndex((option) => option.toLowerCase() === q);
  if (exact >= 0) return exact === s.correct;
  const match = q.match(/^(?:x\s*=\s*)?([+-]?\d+(?:\.\d+)?)\s*([^.!]*?)[.!]?$/);
  if (!match) return null;
  if (match[2] && !units[s.source].includes(match[2])) return null;
  return Number(match[1]) === answerValue(s);
}
