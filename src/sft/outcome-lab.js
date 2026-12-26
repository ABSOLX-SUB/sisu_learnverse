import { lessonTools } from '../bst/lesson-tools.js';
import { shuffled } from '../et/course.js';
import { outcomes } from './outcomes.js';
import { outcomeModel, gates, signal } from './outcome-models.js';

// Each task gives an instrument setting and the observation it should produce.
// The final transfer question also appears in the five-question practice set.
const lessons = {
  carbonLab: {
    title: 'Build three carbon isotopes~කාබන් සමස්ථානික තුනක් සාදමු',
    intro:
      'Keep the six red protons fixed. Add blue neutrons and watch the mass number change. The model shows only the nucleus.~රතු ප්‍රෝටෝන හය ස්ථිරව තබන්න. නිල් නියුට්‍රෝන එකතු කර ස්කන්ධ ක්‍රමාංකය වෙනස් වන හැටි බලන්න. ආකෘතියෙන් පෙන්වන්නේ න්‍යෂ්ටිය පමණි.',
    dial: ['Neutrons~නියුට්‍රෝන', 6, 8, 1, 7],
    tasks: [
      [
        6,
        'Build carbon-12.~කාබන්-12 සාදන්න.',
        'A = Z + N. Six protons and six neutrons give 12 nucleons.~A = Z + N. ප්‍රෝටෝන 6 ක් හා නියුට්‍රෝන 6 ක් එක්ව නියුක්ලියෝන 12 ක් ලැබේ.',
      ],
      [
        7,
        'Keep Z = 6 and raise the mass number to 13.~Z = 6 තබා ස්කන්ධ ක්‍රමාංකය 13 කරන්න.',
        '13 − 6 = 7 neutrons. The proton count still identifies carbon.~13 − 6 = නියුට්‍රෝන 7 යි. ප්‍රෝටෝන ගණන අනුව මෙය තවමත් කාබන් ය.',
      ],
      [
        8,
        'Make an isotope with two more neutrons than protons.~ප්‍රෝටෝන ගණනට වඩා නියුට්‍රෝන දෙකක් වැඩි සමස්ථානිකය සාදන්න.',
        'N = 6 + 2 = 8. The mass number is 6 + 8 = 14.~N = 6 + 2 = 8 යි. ස්කන්ධ ක්‍රමාංකය 6 + 8 = 14 යි.',
      ],
    ],
    readings: (n, v) => [
      ['Z', 6],
      ['N', v],
      ['A', 6 + v],
    ],
    quiz: [
      [
        'How many neutrons are in carbon-13?~කාබන්-13 හි නියුට්‍රෝන කීයද?',
        '7|6|13',
        'Subtract the six protons from 13.~13 න් ප්‍රෝටෝන 6 අඩු කරන්න.',
      ],
      [
        'What stays the same in all carbon nuclei?~සියලු කාබන් න්‍යෂ්ටිවල නොවෙනස් වන්නේ කුමක්ද?',
        'Z|N|A',
        'Z counts protons and defines the element.~Z යනු මූලද්‍රව්‍යය තීරණය කරන ප්‍රෝටෝන ගණනයි.',
      ],
      [
        'A nucleus has 8 protons and 10 neutrons. Find A.~ප්‍රෝටෝන 8 ක් හා නියුට්‍රෝන 10 ක් ඇති න්‍යෂ්ටියක A කීයද?',
        '18|10|8',
        'Mass number counts all nucleons. 8 + 10 = 18.~සියලු නියුක්ලියෝන එකතු කරන්න. 8 + 10 = 18 යි.',
      ],
      [
        'How many electrons are in a neutral carbon-14 atom?~උදාසීන කාබන්-14 පරමාණුවක ඉලෙක්ට්‍රෝන කීයද?',
        '6|8|14',
        'For zero net charge, the electrons balance the six protons.~මුළු ආරෝපණය ශූන්‍ය වීමට ප්‍රෝටෝන 6 ට ඉලෙක්ට්‍රෝන 6 ක් අවශ්‍යය.',
      ],
      [
        'Which pair are isotopes? Each pair of numbers is (Z, N).~සමස්ථානික යුගලය තෝරන්න. සංඛ්‍යා දක්වා ඇත්තේ (Z, N) ලෙසයි.',
        '(7,7) & (7,8)|(6,8) & (7,7)|(5,6) & (6,6)',
        'Isotopes share Z but have different neutron counts.~සමස්ථානිකවල Z සමාන වුවත් නියුට්‍රෝන ගණන වෙනස් වේ.',
      ],
    ],
  },
  stringLab: {
    title: 'Tune a vibrating string~කම්පනය වන තන්තුවක් සුසර කරමු',
    intro:
      'The string is 1 m long and fixed at both ends. The wave speed is 120 m/s. Count the loops as you change the harmonic. The motion is slowed down.~දිග 1 m වූ තන්තුවේ දෙකෙළවර සවි කර ඇත. තරංග වේගය 120 m/s යි. සුසංවාදය වෙනස් කර පුඩු ගණන් කරන්න. චලිතය මන්දගාමී කර පෙන්වයි.',
    dial: ['Harmonic n~සුසංවාදය n', 1, 5, 1, 2],
    tasks: [
      [
        1,
        'Find the lowest resonant frequency.~අවම අනුනාද සංඛ්‍යාතය සොයන්න.',
        'One loop spans half a wavelength. λ = 2 m, so f = 120 ÷ 2 = 60 Hz.~එක පුඩුවක දිග තරංග ආයාමයෙන් අඩකි. λ = 2 m නිසා f = 120 ÷ 2 = 60 Hz යි.',
      ],
      [
        3,
        'Create two stationary nodes between the ends.~කෙළවර දෙක අතර නිෂ්පන්ද දෙකක් සාදන්න.',
        'Three loops meet at two interior nodes. The third harmonic is 3 × 60 = 180 Hz.~පුඩු තුන අතර නිෂ්පන්ද දෙකකි. තුන්වන සුසංවාදය 3 × 60 = 180 Hz යි.',
      ],
      [
        4,
        'Tune the string to 240 Hz.~තන්තුව 240 Hz ට සුසර කරන්න.',
        '240 ÷ 60 = 4 loops. The wavelength is now 2 ÷ 4 = 0.5 m.~240 ÷ 60 = පුඩු 4 යි. තරංග ආයාමය 2 ÷ 4 = 0.5 m යි.',
      ],
    ],
    readings: (n, v) => [
      ['n', v],
      ['λ', +(2 / v).toFixed(3) + ' m'],
      ['f', 60 * v + ' Hz'],
    ],
    quiz: [
      [
        'For a 1 m string with fixed ends, what is the fundamental wavelength?~දෙකෙළවර සවි කළ 1 m තන්තුවේ මූලික තානයේ තරංග ආයාමය කීයද?',
        '2 m|1 m|0.5 m',
        'The length holds half a wave. λ = 2L.~තන්තුවේ දිග තරංග ආයාමයෙන් අඩකි. λ = 2L.',
      ],
      [
        'The fundamental is 60 Hz. Find the fifth harmonic.~මූලික තානය 60 Hz නම් පස්වන සුසංවාදය කීයද?',
        '300 Hz|240 Hz|12 Hz',
        'Multiply 60 Hz by five.~60 Hz අගය පහෙන් ගුණ කරන්න.',
      ],
      [
        'Four loops form. Count all nodes including the ends.~පුඩු හතරක් සෑදේ. දෙකෙළවර සමඟ මුළු නිෂ්පන්ද ගණන කීයද?',
        '5|3|4',
        'Three inner nodes plus two ends give five.~ඇතුළත තුන හා දෙකෙළවර එකතුව පහකි.',
      ],
      [
        'A wave travels at 120 m/s with frequency 240 Hz. Find λ.~120 m/s වේගයෙන් යන 240 Hz තරංගයක λ කීයද?',
        '0.5 m|2 m|1 m',
        'λ = v/f = 120/240 m.~λ = v/f = 120/240 m.',
      ],
      [
        'At the same wave speed, halve the string length. The original fundamental was 60 Hz. What is it now?~තරංග වේගය එලෙසම තබා තන්තුවේ දිග අඩක් කළ විට 60 Hz වූ මූලික සංඛ්‍යාතය කීයද?',
        '120 Hz|30 Hz|60 Hz',
        'f = v/(2L). Halving L doubles f.~f = v/(2L). L අඩක් වන විට f දෙගුණ වේ.',
      ],
    ],
  },
  curveLab: {
    title: 'Move a parabola through the axis~පරාවලය අක්ෂය හරහා ගෙන යමු',
    intro:
      'Move the graph of y = x² − k vertically. The gold markers show the real roots where the graph meets the x-axis.~y = x² − k ප්‍රස්තාරය සිරස්ව ගෙන යන්න. x අක්ෂය හමුවන තැන්වල රන් ලකුණුවලින් තාත්වික මූල පෙන්වයි.',
    dial: ['Shift k~විස්ථාපනය k', -2, 4, 1, 1],
    tasks: [
      [
        0,
        'Make the curve just touch the x-axis.~වක්‍රය x අක්ෂය ස්පර්ශ කරන ලෙස සකසන්න.',
        'At k = 0 the vertex lies at the origin. Both roots coincide.~k = 0 විට ශීර්ෂය මූල ලක්ෂ්‍යයේ පිහිටයි. මූල දෙක සමාන වේ.',
      ],
      [
        4,
        'Place the crossings at x = −2 and 2.~ඡේදන ලක්ෂ්‍ය x = −2 හා 2 හි තබන්න.',
        'At y = 0 we need x² = k. Both (−2)² and 2² equal 4.~y = 0 විට x² = k වේ. (−2)² හා 2² දෙකම 4 යි.',
      ],
      [
        -2,
        'Raise the minimum to y = 2.~අවම අගය y = 2 දක්වා ඔසවන්න.',
        'The minimum is −k. At k = −2, y = x² + 2 stays above zero.~අවමය −k යි. k = −2 විට y = x² + 2 සෑම විටම ධන වේ.',
      ],
    ],
    readings: (n, v) => [
      ['k', v],
      ['y min', -v],
      [
        'y = 0',
        v < 0
          ? '∅'
          : v === 0
            ? 'x = 0'
            : Number.isInteger(Math.sqrt(v))
              ? 'x = ±' + Math.sqrt(v)
              : 'x = ±√' + v,
      ],
    ],
    quiz: [
      [
        'Find the vertex of y = x² − 3.~y = x² − 3 හි ශීර්ෂය සොයන්න.',
        '(0, −3)|(3, 0)|(0, 3)',
        'At x = 0 the square is smallest, so y = −3.~x = 0 විට වර්ගය අවම නිසා y = −3 යි.',
      ],
      [
        'How many real roots has x² + 1 = 0?~x² + 1 = 0 හි තාත්වික මූල ගණන කීයද?',
        '0|1|2',
        'Every real square is nonnegative, so the sum is at least 1.~තාත්වික සංඛ්‍යාවක වර්ගය ඍණ නොවන නිසා එකතුව අවම වශයෙන් 1 යි.',
      ],
      [
        'Which k gives a repeated root for x² − k = 0?~x² − k = 0 හි සමාන මූල ලැබෙන k කීයද?',
        '0|1|−1',
        'Only k = 0 puts the vertex on the axis.~ශීර්ෂය අක්ෂය මත තබන්නේ k = 0 පමණි.',
      ],
      [
        'What are the roots of x² − 9 = 0?~x² − 9 = 0 හි මූල මොනවාද?',
        '±3|±9|±81',
        'Both 3 and −3 square to 9.~3 හා −3 දෙකෙහිම වර්ගය 9 යි.',
      ],
      [
        'For y = x² − k, the graph passes through (3, 5). Find k.~y = x² − k ප්‍රස්තාරය (3, 5) හරහා යයි. k සොයන්න.',
        '4|14|−4',
        'Substitute the point. 5 = 9 − k, giving k = 4.~ලක්ෂ්‍යය ආදේශ කළ විට 5 = 9 − k නිසා k = 4 යි.',
      ],
    ],
  },
  lensLab: {
    title: 'Compare microscope views~අන්වීක්ෂ දර්ශන සසඳමු',
    intro:
      'Keep the 10× objective in place. Change the eyepiece and compare the same cells in the circular view. Enlarging an image alone cannot reveal unresolved detail.~10× අවනෙත එලෙසම තබන්න. උපනෙත වෙනස් කර වෘත්තාකාර දර්ශනයේ එකම සෛල සසඳන්න. රූපය විශාල කිරීමෙන් පමණක් කලින් වෙන් කර නොපෙනුණු විස්තර හෙළි නොවේ.',
    dial: ['Eyepiece~උපනෙත', 5, 15, 5, 10, '×'],
    tasks: [
      [
        5,
        'Find the widest view in this model.~ආකෘතියේ පුළුල්ම දර්ශනය සොයන්න.',
        'The 5× eyepiece gives 5 × 10 = 50×. More cells fit across this view.~5× උපනෙතෙන් 5 × 10 = 50× ලැබේ. දර්ශනය හරහා වැඩි සෛල ගණනක් පෙනේ.',
      ],
      [
        10,
        'Set total magnification to 100×.~මුළු විශාලනය 100× කරන්න.',
        'Divide 100 by the objective power of 10 to select the 10× eyepiece.~100 අගය අවනෙතේ බලය වන 10 න් බෙදූ විට 10× උපනෙත ලැබේ.',
      ],
      [
        15,
        'Triple the original 50× magnification.~මුල් 50× විශාලනය තුන් ගුණයක් කරන්න.',
        'The 15× eyepiece gives 150×. The same central cell appears three times as wide as at 50×.~15× උපනෙතෙන් 150× ලැබේ. මැද සෛලයේ පළල 50× දී මෙන් තුන් ගුණයක් පෙනේ.',
      ],
    ],
    readings: (n, v) => [
      ['Objective~අවනෙත', '10×'],
      ['Eyepiece~උපනෙත', v + '×'],
      ['Total~මුළු විශාලනය', 10 * v + '×'],
    ],
    quiz: [
      [
        'A 10× eyepiece is paired with a 40× objective. Find total magnification.~10× උපනෙතක් හා 40× අවනෙතක් භාවිත කළ විට මුළු විශාලනය කීයද?',
        '400×|50×|4×',
        'Multiply the two lens powers. 10 × 40 = 400.~කාච දෙකේ බල ගුණ කරන්න. 10 × 40 = 400 යි.',
      ],
      [
        'Which eyepiece gives 60× with a 4× objective?~4× අවනෙත සමඟ 60× ලැබෙන උපනෙත කුමක්ද?',
        '15×|10×|5×',
        '60 ÷ 4 = 15.~60 ÷ 4 = 15 යි.',
      ],
      [
        'The same cell appears 2 mm wide at 50×. How wide does it appear at 150×?~50× දී පළල 2 mm ලෙස පෙනෙන සෛලය 150× දී කෙසේ පෙනේද?',
        '6 mm|3 mm|2 mm',
        'Magnification triples. Multiply the apparent width by three.~විශාලනය තුන් ගුණයක් නිසා පෙනෙන පළලත් තුන් ගුණයකි.',
      ],
      [
        'An image at 100× is 5 mm long. Find the actual length.~100× රූපයේ දිග 5 mm නම් සැබෑ දිග කීයද?',
        '50 µm|500 µm|5 µm',
        '5 mm ÷ 100 = 0.05 mm = 50 µm.~5 mm ÷ 100 = 0.05 mm = 50 µm.',
      ],
      [
        'Which property lets you distinguish two very close points?~ඉතා සමීප ලක්ෂ්‍ය දෙකක් වෙන් කර හඳුනා ගැනීමට උපකාරී වන්නේ කුමක්ද?',
        'Resolution~විභේදන බලය|Image size~රූපයේ විශාලත්වය|Field width~දර්ශන ක්ෂේත්‍රයේ පළල',
        'Resolution describes how closely spaced two points can be while still appearing separate.~විභේදන බලය අනුව සමීප ලක්ෂ්‍ය දෙකක් වෙන්ව දැකිය හැකි අවම පරතරය තීරණය වේ.',
      ],
    ],
  },
  rowLab: {
    title: 'Lay out a planting grid~පැළ සිටුවීමේ රටාව සකසමු',
    intro:
      'Plan a 2 m × 2 m plot with four rows. Place one plant at the centre of each equal space. Compare plant density when the spacing changes.~2 m × 2 m බිමක පේළි හතරක් සැලසුම් කරන්න. එක් එක් සමාන කොටසේ මැද පැළයක් තබන්න. පරතරය වෙනස් කර පැළ ඝනත්වය සසඳන්න.',
    dial: ['Plants per row~පේළියක පැළ', 1, 8, 1, 3],
    tasks: [
      [
        2,
        'Place eight plants across the four rows.~පේළි හතර පුරා පැළ අටක් තබන්න.',
        '8 ÷ 4 = 2 plants in each row. Adjacent centres are 1 m apart.~8 ÷ 4 = එක් පේළියක පැළ 2 යි. යාබද මධ්‍යස්ථාන අතර දුර 1 m යි.',
      ],
      [
        4,
        'Space the plants 50 cm apart along each row.~එක් පේළියේ පැළ අතර පරතරය 50 cm කරන්න.',
        'A 200 cm row holds four 50 cm spaces. Leave half a space at each edge.~200 cm පේළියක 50 cm කොටස් හතරකි. එක් එක් කෙළවරට පරතරයෙන් අඩක් තබන්න.',
      ],
      [
        6,
        'Reach six plants per square metre.~වර්ග මීටරයකට පැළ හයක් වන ලෙස සකසන්න.',
        'Four square metres need 24 plants. Divide them among four rows to get six per row.~වර්ග මීටර හතරට පැළ 24 කි. පේළි හතර අතර බෙදූ විට පේළියකට හය බැගින් ලැබේ.',
      ],
    ],
    readings: (n, v) => [
      ['Spacing~පරතරය', +(200 / v).toFixed(1) + ' cm'],
      ['Plants~පැළ', 4 * v],
      ['Density~ඝනත්වය', v + ' /m²'],
    ],
    quiz: [
      [
        'Four rows have five plants each. Find the total.~පේළි හතරක පැළ පහ බැගින් තිබේ. මුළු ගණන කීයද?',
        '20|9|25',
        'Multiply rows by plants per row. 4 × 5 = 20.~පේළි ගණන පේළියක පැළ ගණනින් ගුණ කරන්න. 4 × 5 = 20 යි.',
      ],
      [
        'A 200 cm row has eight equal planting spaces. How wide is each?~200 cm පේළියක් සමාන කොටස් අටකට බෙදූ විට එක් කොටසක පළල කීයද?',
        '25 cm|50 cm|40 cm',
        '200 ÷ 8 = 25 cm.~200 ÷ 8 = 25 cm යි.',
      ],
      [
        'How many plants per m² if 32 plants occupy 4 m²?~4 m² තුළ පැළ 32 ක් තිබේ නම් 1 m² ට පැළ කීයද?',
        '8|4|16',
        'Density = plant count ÷ plot area = 32 ÷ 4.~ඝනත්වය = පැළ ගණන ÷ වර්ගඵලය = 32 ÷ 4.',
      ],
      [
        'With centres 40 cm apart, what half-spacing margin is needed at each end?~පැළ අතර පරතරය 40 cm නම් ඉන් අඩක් ලෙස කෙළවරේ තබන දුර කීයද?',
        '20 cm|40 cm|10 cm',
        '40 ÷ 2 places the plant at the centre of its space.~40 ÷ 2 මගින් පැළය එහි කොටසේ මැදට පැමිණේ.',
      ],
      [
        'Keep row spacing fixed and double the spacing within each row. What happens to density in a full grid?~පේළි අතර දුර එලෙසම තබා පේළියේ පැළ අතර දුර දෙගුණ කළ විට සම්පූර්ණ රටාවේ ඝනත්වයට කුමක් වේද?',
        'Halves~අඩක් වේ|Doubles~දෙගුණ වේ|Unchanged~වෙනස් නොවේ',
        'Each plant now occupies twice the area, so half as many fit per square metre.~පැළයකට වෙන්වන වර්ගඵලය දෙගුණ වන නිසා වර්ග මීටරයක පැළ ගණන අඩක් වේ.',
      ],
    ],
  },
  gateLab: {
    title: 'Switch a logic circuit~තාර්කික පරිපථයක් පාලනය කරමු',
    intro:
      'Input A stays at 1. Switch input B between 0 and 1 and follow the signal to the output lamp. A lit lamp means 1.~A ආදානය 1 ලෙස තබා B ආදානය 0 හා 1 අතර මාරු කරන්න. සංඥාව ප්‍රතිදාන පහනට යන හැටි බලන්න. දැල්වුණු පහනෙන් 1 දැක්වේ.',
    dial: ['B~B', 0, 1, 1, 0],
    tasks: [
      [
        1,
        'AND gate. Turn the lamp on.~AND ද්වාරය. පහන දල්වන්න.',
        'AND needs two high inputs. A = 1 and B = 1 give 1.~AND සඳහා ආදාන දෙකම 1 විය යුතුයි. A = 1 හා B = 1 විට ප්‍රතිදානය 1 යි.',
      ],
      [
        0,
        'XOR gate. Keep the lamp on.~XOR ද්වාරය. පහන දැල්වෙන ලෙස සකසන්න.',
        'XOR gives 1 when its inputs differ. With A = 1 set B to 0.~XOR ආදාන වෙනස් විට 1 ලැබේ. A = 1 නිසා B අගය 0 කරන්න.',
      ],
      [
        1,
        'NAND gate. Turn the lamp off.~NAND ද්වාරය. පහන නිවන්න.',
        'NAND inverts AND, so only two high inputs produce 0.~NAND යනු AND හි ප්‍රතිලෝමයයි. ආදාන දෙකම 1 වූ විට පමණක් 0 ලැබේ.',
      ],
    ],
    readings: (n, v) => [
      [gates[n], 'A = 1'],
      ['B', v],
      ['Y', signal(n, v)],
    ],
    quiz: [
      [
        'How many rows give a high output in a two-input AND truth table?~ආදාන දෙකක AND සත්‍යතා වගුවේ ප්‍රතිදානය 1 වන පේළි කීයද?',
        '1|0|2',
        'Only (1, 1) gives a high output.~ප්‍රතිදානය 1 වන්නේ (1, 1) සඳහා පමණි.',
      ],
      [
        'Which gate gives 0 for (1, 1) and 1 for (0, 0)?~(1, 1) සඳහා 0 ද (0, 0) සඳහා 1 ද දෙන ද්වාරය කුමක්ද?',
        'NAND|AND|XOR',
        'NAND gives 0 only when both inputs are 1.~NAND හි 0 ලැබෙන්නේ දෙකම 1 විට පමණි.',
      ],
      [
        'Which gate gives 1 only for unequal inputs?~අසමාන ආදාන සඳහා පමණක් 1 ලබා දෙන්නේ කුමන ද්වාරයද?',
        'XOR|OR|AND',
        'XOR is high for (1, 0) and (0, 1) only.~XOR හි 1 ලැබෙන්නේ (1, 0) හා (0, 1) සඳහා පමණි.',
      ],
      [
        'Which input pair turns an AND lamp on?~AND පහන දල්වන ආදාන යුගලය කුමක්ද?',
        '(1, 1)|(1, 0)|(0, 1)',
        'Both inputs must be high.~ආදාන දෙකම 1 විය යුතුයි.',
      ],
      [
        'Connect both inputs of NAND to one switch. Which gate does it now act like?~NAND ආදාන දෙකම එකම ස්විචයකට සම්බන්ධ කළ විට එය ක්‍රියා කරන්නේ කුමන ද්වාරය ලෙසද?',
        'NOT|OR|AND',
        'NAND(0, 0) = 1 and NAND(1, 1) = 0. The output inverts the switch.~NAND(0, 0) = 1 හා NAND(1, 1) = 0 නිසා ස්විචයේ අගයේ ප්‍රතිලෝමය ලැබේ.',
      ],
    ],
  },
};

export function outcomeWorkshop(source, t) {
  if (!Object.hasOwn(outcomes, source)) return;
  const [outcome, id, name] = outcomes[source],
    spec = lessons[id];
  const tr = (s) => {
    const [en, si = en] = s.split('~');
    return t(en, si);
  };
  const [prompt, choices, reason] = spec.quiz.at(-1);
  const job = {
    id,
    zone: 0,
    name: spec.title,
    outcome,
    check: { prompt, options: choices.split('|'), reason },
  };
  const course = (translate) => {
    const { lesson, set } = lessonTools((en, si = en) => translate(en, si));
    const [label, min, max, step, start, unit = ''] = spec.dial;
    const steps = spec.tasks.map(([answer, task, why]) => ({
      ...set(label, task, min, max, step, start === answer ? max : start, unit, answer, why),
      replay: translate('Replay', 'නැවත බලන්න'),
      stopOnInput: true,
      animateAnswer: true,
    }));
    return { [id]: lesson(spec.title, spec.intro, steps, [0, 1, 2]) };
  };
  return {
    name,
    jobs: [job],
    intro: tr(spec.intro),
    course,
    model: outcomeModel,
    scrub: true,
    timing: { duration: 3.2, frame: 42 },
    view(id, n, v, t, lesson) {
      const content = spec
        .readings(n, v)
        .map(([key, val]) => '<span>' + tr(key) + '<b>' + val + '</b></span>')
        .join('');
      return { title: id === 'gateLab' ? gates[n] : lesson.steps[n].label, content };
    },
    questions: () =>
      spec.quiz.map(([prompt, list, reason]) => {
        const options = list.split('|').map(tr);
        return {
          prompt: tr(prompt),
          answer: options[0],
          options: shuffled(options),
          reason: tr(reason),
          rows: [],
          type: tr(name),
        };
      }),
  };
}
