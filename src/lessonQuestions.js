import { waterLesson } from './molecule.js';
import { gearAnswer } from './gearQuestions.js';

// These are the worked values and reverse problems shown by the guided diagrams.
// Keep the teacher's longer spoken explanation separate from the calculation.
const topics = {
  chemistry: {
    terms:
      /\b(?:balanc(?:e|ed|ing)(?: the)? equations?|coefficients?|subscripts?|h2o|hydrogen|oxygen|water molecules?|conservation of mass)\b|ජල අණු|හයිඩ්‍?රජන්|ඔක්සිජන්|පරමාණු|සමීකරණ|තුලන|තුලිත/,
  },
  physics: {
    terms:
      /\b(?:mirrors?|reflection|reflected|rays?|normal|deflection)\b|දර්පණ|කිරණ|පරාවර්ත|අභිලම්බ/,
    rule: ['Ray turn = 2 × mirror turn', 'කිරණයේ හැරීම = 2 × දර්පණයේ හැරීම'],
    example: '2 × 10° = 20°',
    solution: '30° ÷ 2 = 15°',
  },
  maths: {
    terms:
      /\b(?:parabola|fountain|curve|turning point|vertex|peak|highest point)\b|වක්‍?ර|වතුර මල|ඉහළම/,
    rule: ['Highest point (3, 9)', 'ඉහළම ලක්ෂ්‍යය (3, 9)'],
    example: '9 − (2 − 3)² = 8 m',
    solution: 'x = 3 ± √(9 − 5) = 3 ± 2\nx = 1 m, 5 m',
  },
  biology: {
    terms: /\b(?:pulse|beats?|heart rate|bpm)\b|නාඩි|ස්පන්දන/,
    rule: [
      'Beats per minute = beats in 15 seconds × 4',
      'මිනිත්තුවක ස්පන්දන ගණන = තත්පර 15ක ස්පන්දන ගණන × 4',
    ],
    example: '18 × 4 = 72 bpm',
    solution: '84 ÷ 4 = 21',
  },
  science: {
    terms:
      /\b(?:solar (?:energy|power)|watts?|panels?|watt[ -]hours?|sunshine)\b|සූර්ය ශක්තිය|පැනල|වොට්/,
    rule: ['Energy = total power × time', 'ශක්තිය = මුළු බලය × කාලය'],
    example: '3 × 200 W × 5 h = 3,000 Wh',
    solution: '4,000 Wh ÷ (200 W × 5 h) = 4',
  },
  engineering: {}, // Specific gear questions use gearAnswer before the generic prompts below.
  it: {
    terms: /\b(?:bits?|binary|colou?rs?|pixels?|palette)\b|බිටු|වර්ණ|පික්සල|ද්විමය/,
    rule: ['With n bits, there are 2ⁿ possible colours.', 'බිටු n ක් සඳහා වර්ණ ගණන 2ⁿ යි.'],
    example: '2⁴ = 16',
    solution: '2⁶ = 64\n2⁷ = 128',
  },
  agriculture: {
    terms: /\b(?:watering|irrigation|flow rate|water flow)\b|ප්‍?රවාහ|වගාවට ජලය|පරිමාව/,
    example: '2 L/min × 8 min = 16 L',
    solution: '24 L ÷ (2 L/min) = 12 min',
  },
  biosystems: {
    terms: /\b(?:rain|rainfall|rainwater|roof|tank)\b|වැසි|වර්ෂා|වහල|ටැංකි/,
    rule: [
      'Litres collected = rain (mm) × area (m²) × fraction collected',
      'ජල පරිමාව (L) = වර්ෂාපතනය (mm) × වර්ගඵලය (m²) × එකතු වන කොටස',
    ],
    example: '5 × 20 × 0.8 = 80 L',
    solution: '160 ÷ (20 × 0.8) = 10 mm',
  },
  'ol-science': {
    terms: /\b(?:speed|distance|cyclist|cycling)\b|වේග|දුර|පාපැදි/,
    example: '12 km/h × 0.5 h = 6 km',
    solution: '9 km ÷ 0.5 h = 18 km/h',
  },
  'ol-maths': {
    terms: /\b(?:area|floor|rectangle|width)\b|වර්ගඵල|පළල|බිම/,
    rule: ['Area = length × width', 'වර්ගඵලය = දිග × පළල'],
    example: '6 m × 6 m = 36 m²',
    solution: '48 m² ÷ 6 m = 8 m',
  },
};

const normalize = (text) =>
  text
    .toLowerCase()
    .trim()
    .replace(/[?!.]+$/, '')
    .replaceAll('₂', '2')
    .replace(/(\d),(\d)/g, '$1$2');
const greeting = /^(?:hi|hello|hey|good morning|ආයුබෝවන්|හායි)(?: teacher| sir| miss)?$/;
const followup =
  /^(?:why|how|why is that|how does (?:it|this|that) work|again|explain(?: (?:it|this|that|more|again|simply|step by step))*|teach me|help me|i don['’]?t understand|ඇයි|කොහොමද|තේරෙන්නේ නෑ|(?:ආයෙත් |නැවත |සරලව |මේක )?පැහැදිලි කරන්න)$/;
const example = /^(?:a |an )?(?:worked )?example$|^උදාහරණය(?:ක්)?(?: දෙන්න| පෙන්වන්න)?$/;
const challenge =
  /^(?:solve (?:it|this)|(?:the )?(?:challenge|answer|solution)|another example|one more example|තව උදාහරණයක්(?: දෙන්න)?|පිළිතුර|උත්තරය)$/;
const formula =
  /^(?:formula|equation|rule|key idea|concept|lesson|topic|සූත්‍?රය(?: කියන්න| මොකක්ද)?|මූලික අදහස)$/;

const values = (text) => normalize(text).match(/\d+(?:\.\d+)?/g) ?? [];
const calculationQuestion =
  /^(?:why|how did (?:you|we) get|how do (?:you|we) get|why is it|explain|ඇයි) \d+(?:\.\d+)?\s*(?:°|m|km|l|wh|bpm)?$/;

const civilIntro =
  /^(?:(?:explain |teach me |tell me about |define )?(?:the )?(?:basic concepts? of |basics of |introduction to )?civil engineering(?: basics| in simple terms)?|සිවිල් ඉංජිනේරු (?:විද්‍යාව|තාක්ෂණය|ශිල්පය)(?: යනු කුමක්ද| කියන්නේ මොකක්ද| පැහැදිලි කරන්න)?)$/;

function civilEngineering(si) {
  return si
    ? [
        {
          note: 'සිවිල් ඉංජිනේරු විද්‍යාව යනු මාර්ග, පාලම්, ගොඩනැගිලි සහ ජල සැපයුම් පද්ධති වැනි යටිතල පහසුකම් සැලසුම් කිරීම, ඉදිකිරීම සහ නඩත්තු කිරීමයි.',
          voice:
            'ඔබ පාසලට යන පාර ගැන සිතන්න. වාහනවල බර දරාගන්නා විදිහත් වැසි ජලය ගලා යන විදිහත් ඉදිකිරීමට පෙර සිවිල් ඉංජිනේරුවකු සලකා බලනවා.',
        },
        {
          note: 'පාලමක් මත ඇති වාහනයක බර පාලමේ තට්ටුව හරහා ආධාරකවලටත් එතැනින් අත්තිවාරම හරහා පොළොවටත් සම්ප්‍රේෂණය වේ.',
          voice:
            'පොත් දෙකක් මත කෝදුවක් තබා මැදට මකනයක් තැබුවා යැයි සිතමු. කෝදුව පාලමේ තට්ටුව වගේ. මකනයේ බර දරාගන්න කෝදුවට උදව් කරන්නේ දෙපස ඇති පොත් දෙකයි.',
        },
      ]
    : [
        {
          note: 'Civil engineers design, build and maintain infrastructure such as roads, bridges, buildings and water systems.',
          voice:
            'Think of the road you take to school. Before construction starts, a civil engineer asks how much traffic the road will carry and where rainwater will drain.',
        },
        {
          note: 'A bridge carries the weight of a vehicle through its deck and supports to the foundations and the ground.',
          voice:
            'Picture a ruler resting across two books with an eraser in the middle. The ruler acts like a bridge deck. The books support its ends and carry the weight down to the table.',
        },
      ];
}

export function lessonAnswer(question, subject, si, frames, history = [], afterGenerated = false) {
  const topic = topics[subject.source];
  if (!topic || /[<>]|https?:/i.test(question)) return null;
  if (subject.source === 'engineering') {
    const answer = gearAnswer(question, si, history);
    if (answer) return answer;
  }
  if (!frames?.length) return null;
  const q = normalize(question)
    .replace(
      /^(?:(?:can|could|would) you |please |(?:give|show) me |what(?:'s| is) (?:the )?)+/,
      '',
    )
    .replace(/(?: please|, please)$/, '');
  const [idea, worked, problem] = frames;
  const matchesProblem = problem && normalize(problem.note) === q;
  const prior = history.at(-1)?.a?.split('\n')[0] ?? '';
  const revisit = followup.test(q);
  const solve =
    challenge.test(q) || matchesProblem || (revisit && problem && prior.includes(problem.note));
  const hello = greeting.test(q);
  if (subject.source === 'engineering') {
    if (civilIntro.test(q)) return civilEngineering(si);
    if (
      (example.test(q) || revisit) &&
      civilIntro.test(normalize(history.at(-1)?.q ?? '').replace(/^what is /, ''))
    )
      return civilEngineering(si).slice(1);
  }
  // "Why?" after a discussion of bridges refers to that discussion, even
  // if the guided lesson for this class is about gear ratios.
  if (afterGenerated && (revisit || solve || example.test(q) || formula.test(q))) return null;
  if (
    !hello &&
    !solve &&
    !revisit &&
    !formula.test(q) &&
    !example.test(q) &&
    !topic.terms?.test(q) &&
    !calculationQuestion.test(q)
  )
    return null;
  // A different scenario or unfamiliar value needs reasoning beyond this diagram.
  if (
    /\b(?:what if|instead|suppose|invented|made of|history of|types of)\b|වෙනුවට|[-−]\s*\d/.test(q)
  )
    return null;
  const numbers = values(q);
  const known = values(
    [topic.example, topic.solution, ...frames.map((f) => f.equation || f.note)].join(' '),
  );
  if (numbers.some((n) => !known.includes(n))) return null;

  if (subject.source === 'chemistry') {
    const { steps, idea: principle } = waterLesson(si);
    if (frames.length !== steps.length) return null;
    const indices = hello ? [0] : formula.test(q) ? [3] : [1, 2, 3];
    const hi = hello ? (si ? 'ආයුබෝවන්! ' : 'Hello! ') : '';
    return indices.map((i) => ({
      note: [i === indices[0] && hi + principle, frames[i].equation, steps[i].voice]
        .filter(Boolean)
        .join('\n'),
      voice: hi + frames[i].voice,
    }));
  }
  if (!worked || !problem) return null;
  if (hello) {
    const hi = si ? 'ආයුබෝවන්! ' : 'Hello! ';
    return [{ note: hi + idea.note, voice: hi + idea.voice }];
  }
  if (subject.source === 'engineering') {
    return gearAnswer(solve ? 'How many teeth to slow down to 40 rpm?' : 'gear speed', si);
  }

  const reverse = values(problem.note).some(
    (n) => numbers.includes(n) && !values(worked.note).includes(n),
  );
  if (solve || reverse)
    return [{ note: problem.note + '\n' + topic.solution, voice: problem.voice }];
  const rule = topic.rule?.[si ? 1 : 0];
  const concept = { note: [idea.note, rule].filter(Boolean).join('\n'), voice: idea.voice };
  const calculation = { note: worked.note + '\n' + topic.example, voice: worked.voice };
  return example.test(q) ? [calculation] : [concept, calculation];
}
