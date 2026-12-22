import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';
import { safetyBank } from './safety-quiz.js';

// Agricultural Science Theory & Practice, Grade 13, p. 82.
const unit = agUnits[17];
const [prompt, a, b, c, reason] = safetyBank.farmHazards.check;
export const jobs = [
  {
    id: 'farmHazards',
    topic: '18.1–18.2',
    name: 'Map the hazards before a school visit~පාසල් සංචාරයට පෙර අනතුරු සිතියම්ගත කරමු',
    grade: unit.grade,
    page: unit.first,
    code: String(unit.first - agUnits[0].first + 1),
    zone: 0,
    check: { prompt, options: [a, b, c], reason },
  },
];

// Map pin order. Each entry records the hazard, people at risk, control and person responsible.
export const register = [
  [
    'A · Machine~A · යන්ත්‍රය',
    'Exposed belt~විවෘත පටිය',
    'Operators~ක්‍රියාකරුවන්',
    'Fixed guard~ස්ථිර ආවරණය',
    'Technician~කාර්මිකයා',
  ],
  [
    'B · Walkway~B · පදික මඟ',
    'Wet tiles~තෙත් උළු',
    'Walkers~පදිකයන්',
    'Block access~මඟ වසන්න',
    'Site supervisor~වැඩ අධීක්ෂක',
  ],
  [
    'C · Cattle pen~C · ගව ගාල',
    'Shared route~පොදු මඟ',
    'Visitors~අමුත්තන්',
    'Separate paths~මං වෙන් කරන්න',
    'Visit leader~සංචාර භාරකරු',
  ],
  [
    'D · Store~D · ගබඩාව',
    'Open store~විවෘත ගබඩාව',
    'Children~දරුවන්',
    'Lock store~අගුළු දමන්න',
    'Storekeeper~ගබඩා භාරකරු',
  ],
];
export function safetyCourse(t) {
  const { lesson, mark, pick } = lessonTools((a, b = a) => t(a, b));
  const places = register.map((r) => r[0]);
  const steps = [
    mark(
      'Slipping~ලිස්සීම',
      'Rain has left a puddle on smooth tiles. Mark the place where a pupil walking to class could slip.~වැස්සෙන් සිනිඳු බිම් උළු මත වතුර රැඳිලා. පන්තියට යන සිසුවකු ලිස්සා යා හැකි ස්ථානය ලකුණු කරන්න.',
      places,
      1,
      'Water on the tiles at B reduces grip. The site supervisor closes the path, directs walkers elsewhere and checks it is dry before reopening.~B හි උළු මත ජලය නිසා පාදයේ ග්‍රහණය අඩු වේ. අධීක්ෂක මඟ වසා පදිකයන් වෙනත් මඟකට යොමු කරයි. යළි විවෘත කිරීමට පෙර මඟ වියළි බව බලයි.',
    ),
    mark(
      'Moving parts~චලනය වන කොටස්',
      'A drive is stopped, but its belt and pulleys are exposed. Where could an operator’s sleeve get caught if it starts?~නවතා ඇති යන්ත්‍රයක පටිය හා කප්පි නිරාවරණය වී ඇත. එය ක්‍රියාත්මක වුවහොත් කමිස අත පැටලිය හැක්කේ කොතැනද?',
      places,
      0,
      'At A the belt can pull clothing into a pulley. Stay away and report it. The machine stays out of use until a qualified technician fits and checks the guard.~A හි පටියට ඇඳුම් හසු වී කප්පියට ඇදී යා හැකියි. ඈතින් සිට දැනුම් දෙන්න. සුදුසුකම් ලත් කාර්මිකයකු ආවරණය සවි කර පරීක්ෂා කරන තෙක් යන්ත්‍රය භාවිත නොකරයි.',
    ),
    mark(
      'Access~ප්‍රවේශය',
      'A child could reach pesticide containers through an open door. Which area should the storekeeper secure?~විවෘත දොරකින් දරුවකුට පළිබෝධනාශක බඳුන් වෙත ළඟා විය හැකියි. ගබඩා භාරකරු ආරක්ෂා කළ යුතු ස්ථානය තෝරන්න.',
      places,
      3,
      'D is the chemical store. The storekeeper locks it and limits entry to authorised staff. The containers keep their original labels. Pupils stay outside.~D රසායනික ද්‍රව්‍ය ගබඩාවයි. භාරකරු එය අගුළු දමා අවසර ලත් සේවකයන්ට පමණක් ප්‍රවේශය දෙයි. මුල් ලේබල බඳුන්වලම තබයි. සිසුන් පිටත රැඳිය යුතුයි.',
    ),
    mark(
      'Visitor route~අමුත්තන්ගේ මඟ',
      'Visitors and livestock share a gate. Where should the visit leader separate the two routes?~අමුත්තන් හා සතුන් එකම ගේට්ටුව භාවිත කරනවා. සංචාර භාරකරු මාර්ග දෙක වෙන් කළ යුතු ස්ථානය තෝරන්න.',
      places,
      2,
      'At C, dirt from the pen can reach visitors’ hands via rails and gates. The leader keeps visitors on a separate path and supervises handwashing with soap and running water on exit and before eating.~C හි ගාලේ අපද්‍රව්‍ය වැට හා ගේට්ටුව හරහා අත්වල තැවරිය හැකියි. භාරකරු අමුත්තන් වෙනම මඟක යවා පිටවීමේදී හා කෑමට පෙර සබන් සහ ගලා යන ජලයෙන් අත් සේදීම අධීක්ෂණය කරයි.',
    ),
    pick(
      'Responsibility~වගකීම',
      'Who should verify the guard before the machine can return to service?~යන්ත්‍රය නැවත භාවිතයට පෙර ආවරණය පරීක්ෂා කළ යුත්තේ කවුද?',
      [
        'A visiting pupil~සංචාරයට ආ සිසුවෙක්',
        'The class photographer~පන්තියේ ඡායාරූප ශිල්පියා',
        'A qualified machinery technician~සුදුසුකම් ලත් යන්ත්‍ර කාර්මිකයෙක්',
      ],
      2,
      'The technician can check that the guard is secure and prevents contact. The visit leader keeps the group away while that check is pending.~ආවරණය ස්ථිරව සවි කර ඇති බවත් පටිය ස්පර්ශ කළ නොහැකි බවත් කාර්මිකයා පරීක්ෂා කරයි. එතෙක් සංචාර භාරකරු කණ්ඩායම ඈතින් තබයි.',
    ),
    pick(
      'Prevent a repeat~යළි ඇතිවීම වළකමු',
      'The tiles get wet after every shower because a drain is blocked. Which action addresses the cause?~කාණුව අවහිර නිසා හැම වැස්සකටම උළු තෙත් වෙනවා. හේතුවට පිළියම කුමක්ද?',
      [
        'Put up another sign~තවත් පුවරුවක් සවි කිරීම',
        'Have maintenance restore drainage and check the path~නඩත්තු කණ්ඩායම ලවා ජලවහනය යථා තත්ත්වයට පත් කර මඟ පරීක්ෂා කිරීම',
        'Rely only on footwear~පාවහන් මත පමණක් රඳා සිටීම',
      ],
      1,
      'Drainage carries rainwater away. The supervisor keeps the path closed until it is dry and checks again after rain. Signs and shoes alone leave the puddle in place.~ජලවහනයෙන් වැසි ජලය ඉවත් වේ. අධීක්ෂක මඟ වියළෙන තෙක් වසා තබා වැස්සෙන් පසුව යළි බලයි. පුවරු හා පාවහන් පමණක් යෙදුවත් ජලය රැඳෙනවා.',
    ),
  ];
  return {
    farmHazards: lesson(
      jobs[0].name,
      'Use this imaginary farm map to plan a school visit. Tap a letter or choose a location. Watch how adults control each risk. In real life, stay away from hazards and tell your teacher.~මේ මනඃකල්පිත ගොවිපොළේ පාසල් සංචාරයක් සැලසුම් කරන්න. අකුරක් හෝ ස්ථානයක් තෝරන්න. වැඩිහිටියන් අවදානම පාලනය කරන අයුරු බලන්න. සැබෑ අනතුරකින් ඈත්ව සිට ගුරුවරයාට දන්වන්න.',
      steps.map((q) => ({ ...q, animateAnswer: true })),
      steps.map((_, i) => i),
    ),
  };
}
