import { shuffled } from '../et/course.js';
import { allJobs as jobs } from './progress.js';
import { pythagorasBank } from './pythagoras-quiz.js';
import { environmentBank } from './environment-quiz.js';
import { internetBank } from './internet-quiz.js';
import { applicationsBank } from './applications-quiz.js';
import { osBank } from './os-quiz.js';
import { hardwareBank } from './hardware-quiz.js';
import { statisticsBank } from './statistics-quiz.js';
import { coordinatesBank } from './coordinates-quiz.js';
import { naturalBank } from './natural-quiz.js';
import { industryBank } from './industry-quiz.js';
import { fluidsBank } from './fluids-quiz.js';
import { elasticityBank } from './elasticity-quiz.js';
import { polymersBank } from './polymers-quiz.js';
import { biomoleculesBank } from './biomolecules-quiz.js';
import { kineticsBank } from './kinetics-quiz.js';
import { thermochemistryBank } from './thermochemistry-quiz.js';
import { thermalBank } from './thermal-quiz.js';
import { electricityBank } from './electricity-quiz.js';
import { rotationBank } from './rotation-quiz.js';
import { trigBank } from './trig-quiz.js';
import { energyBank } from './energy-quiz.js';
import { forcesBank } from './forces-quiz.js';
import { livingBank } from './living-quiz.js';
import { measurementBank } from './measurement-quiz.js';

// Each row contains the prompt, the correct answer, two distractors and feedback.
const bank = [
  [
    [
      'A 6 m by 4 m room loses a 2 m by 1 m corner. What area remains?~මීටර් 6 × 4 ක කාමරයෙන් මීටර් 2 × 1 මුල්ලක් ඉවත් කළ විට ඉතිරි වර්ගඵලය කීයද?',
      '22 m²',
      '24 m²',
      '20 m²',
      'Subtract the missing rectangle. 6 × 4 − 2 × 1 = 22 m².~ඉවත් කළ කොටස අඩු කරන්න. 6 × 4 − 2 × 1 = 22 m².',
    ],
    [
      'Which area does a 50 cm square tile cover?~පැත්තක් සෙ.මී. 50 වූ සමචතුරස්‍ර උළුවක වර්ගඵලය කීයද?',
      '0.25 m²',
      '0.5 m²',
      '2.5 m²',
      '50 cm is 0.5 m. Multiply 0.5 by 0.5.~සෙ.මී. 50 යනු මීටර් 0.5 යි. 0.5 න් 0.5 ගුණ කරන්න.',
    ],
    [
      'How many 0.25 m² tiles cover 12 m² exactly?~වර්ග මීටර් 12 ක් වැසීමට 0.25 m² උළු කීයක් අවශ්‍යද?',
      '48',
      '3',
      '24',
      'Each square metre needs four tiles. 12 × 4 = 48.~වර්ග මීටරයකට උළු 4 යි. 12 × 4 = 48.',
    ],
    [
      'A tiler needs 88 tiles plus 8% extra. What is the smallest order?~උළු 88 කට 8% ක් වැඩිපුර එක් කළ විට අවම ඇණවුම කීයද?',
      '96',
      '95',
      '94',
      '88 × 1.08 = 95.04. Round up to a whole tile.~88 × 1.08 = 95.04. සම්පූර්ණ උළුවකට ඉහළට වටයන්න.',
    ],
    [
      'A triangular step has base 4 m and perpendicular height 1.5 m. Find its area.~ත්‍රිකෝණාකාර පඩියක පාදය මීටර් 4 යි. ලම්බ උස මීටර් 1.5 යි. වර්ගඵලය සොයන්න.',
      '3 m²',
      '6 m²',
      '5.5 m²',
      'A triangle covers half the corresponding rectangle. 4 × 1.5 ÷ 2 = 3.~අදාළ සෘජුකෝණාස්‍රයෙන් අඩක් ගන්න. 4 × 1.5 ÷ 2 = 3.',
    ],
  ],
  [
    [
      'Which length becomes the width of the unrolled wall?~දිග හැරූ බිත්තියේ පළල වන්නේ කුමන දිගද?',
      'Circumference~පරිධිය',
      'Radius~අරය',
      'Diameter~විෂ්කම්භය',
      'The sheet must go around the circular base once.~තහඩුව වෘත්ත පාදම වටා එක් වරක් යා යුතුයි.',
    ],
    [
      'For a 3.5 cm radius, what is the rim length? Use π = 22/7.~අරය සෙ.මී. 3.5 නම් පරිධිය කීයද? π = 22/7 ගන්න.',
      '22 cm',
      '11 cm',
      '44 cm',
      '2πr = 2 × 22/7 × 3.5 = 22 cm.',
    ],
    [
      'A 22 cm strip is 10 cm tall. Find its area before bending.~දිග සෙ.මී. 22 හා උස සෙ.මී. 10 තහඩුව නැමීමට පෙර වර්ගඵලය සොයන්න.',
      '220 cm²',
      '32 cm²',
      '110 cm²',
      'Multiply the two perpendicular dimensions. 22 × 10 = 220.~ලම්බ මාන දෙක ගුණ කරන්න. 22 × 10 = 220.',
    ],
    [
      'The wall covers 220 cm². Each end disc covers 38.5 cm². How much sheet makes a cylinder with two flat ends?~බිත්තිය 220 cm² යි. එක් වෘත්තයක් 38.5 cm² යි. පැතලි මුහුණත් දෙකම සහිත සිලින්ඩරයට තහඩු කොපමණ අවශ්‍යද?',
      '297 cm²',
      '258.5 cm²',
      '220 cm²',
      'Count both discs once. 220 + 2 × 38.5 = 297.~වෘත්ත දෙකම එක් වර බැගින් ගන්න. 220 + 2 × 38.5 = 297.',
    ],
    [
      'A hollow dome covers an open container. Which area is added?~විවෘත භාජනයකට කුහර අර්ධ ගෝලාකාර පියනක් එක් කළ විට වැඩි වන වර්ගඵලය කීයද?',
      '2πr²',
      '3πr²',
      '4πr²',
      'Half of a sphere has curved area 2πr². The opening needs no extra disc.~ගෝලයෙන් අඩක වක්‍ර වර්ගඵලය 2πr² යි. විවරයට වෙනම වෘත්තයක් අවශ්‍ය නැත.',
    ],
  ],
  [
    [
      'A tank is 8 cm tall inside. What depth is three quarters full?~ඇතුළත උස සෙ.මී. 8 ක ටැංකියක් හතරෙන් තුනක් පිරුණු විට ගැඹුර කීයද?',
      '6 cm',
      '4 cm',
      '2 cm',
      '8 × 3/4 = 6 cm.',
    ],
    [
      'A tank with a 20 × 10 cm base holds water 6 cm deep. Find the volume.~පාදම සෙ.මී. 20 × 10 හා ජල ගැඹුර සෙ.මී. 6 නම් පරිමාව සොයන්න.',
      '1,200 cm³',
      '200 cm³',
      '1,600 cm³',
      'Multiply the base area by the water depth. 200 × 6 = 1,200.~පාදමේ වර්ගඵලය ජල ගැඹුරින් ගුණ කරන්න. 200 × 6 = 1,200.',
    ],
    [
      'How many 200 mL cups fill 1.2 L?~ලීටර් 1.2 ක් පිරවීමට මිලිලීටර් 200 කෝප්ප කීයක් අවශ්‍යද?',
      '6',
      '8',
      '12',
      '1.2 L = 1,200 mL. 1,200 ÷ 200 = 6.',
    ],
    [
      'A 10 cm pipe has radii 3 cm and 2 cm. Which expression gives the material volume?~දිග සෙ.මී. 10 ක් හා අර සෙ.මී. 3 හා 2 වූ නළයේ ද්‍රව්‍ය පරිමාව දක්වන්නේ කුමක්ද?',
      '10π(3² − 2²)',
      '10π(3 − 2)²',
      '10π(3² + 2²)',
      'Subtract inner cross-sectional area from outer area, then multiply by length.~පිටත හරස්කඩ වර්ගඵලයෙන් ඇතුළත වර්ගඵලය අඩු කර දිගින් ගුණ කරන්න.',
    ],
    [
      'How many full cones fill a cylinder of the same base and height?~එකම පාදම හා උස ඇති සිලින්ඩරයක් පිරවීමට සම්පූර්ණ කේතු කීයක් අවශ්‍යද?',
      '3',
      '2',
      '4',
      'The cone holds πr²h/3. Three such volumes equal πr²h.~කේතුවක පරිමාව πr²h/3 යි. එවැනි පරිමා තුනක් πr²h ට සමානයි.',
    ],
  ],
  ...measurementBank,
  ...pythagorasBank,
  ...livingBank,
  ...forcesBank,
  ...energyBank,
  ...trigBank,
  ...rotationBank,
  ...electricityBank,
  ...thermalBank,
  ...thermochemistryBank,
  ...kineticsBank,
  ...biomoleculesBank,
  ...polymersBank,
  ...elasticityBank,
  ...fluidsBank,
  ...industryBank,
  ...naturalBank,
  ...coordinatesBank,
  ...statisticsBank,
  ...hardwareBank,
  ...osBank,
  ...applicationsBank,
  ...internetBank,
  ...environmentBank,
];
export function questions(i, t) {
  return lessonQuestions(bank[i], jobs[i].code, t);
}
export function lessonQuestions(rows, code, t) {
  const tr = (s) => {
    const [en, si = en] = s.split('~');
    return t(en, si);
  };
  return rows.map(([q, a, b, c, why]) => ({
    type: t('Lesson', 'පාඩම') + ' ' + code,
    prompt: tr(q),
    answer: tr(a),
    options: shuffled([a, b, c].map(tr)),
    reason: tr(why),
    rows: [],
  }));
}
