import { lessonTools } from '../bst/lesson-tools.js';

// SFT Theory & Practice, Grade 12, lessons 01–03, pp. 4–6.
export const floor = { length: 6, width: 4, cut: 2, side: 0.5, waste: 0.08 };
export const tileArea = floor.side ** 2;
export const netArea = floor.length * floor.width - floor.cut;
export const tiles = netArea / tileArea;
export const order = Math.ceil(tiles * (1 + floor.waste));
export const radius = 3.5,
  height = 10,
  pi = 22 / 7;
export const rim = 2 * pi * radius,
  base = pi * radius ** 2,
  wall = rim * height;
export const volume = (depth) => 20 * 10 * depth;

export const jobs = [
  {
    id: 'tiles',
    code: '01',
    page: 4,
    topic: '1.1',
    name: 'Tile a floor~බිමකට උළු අල්ලමු',
    check: {
      prompt: 'Why round 95.04 up when ordering tiles?~උළු මිලදී ගැනීමේදී 95.04 ඉහළට වටයන්නේ ඇයි?',
      options: [
        'Only whole tiles are sold and 95 falls short~සම්පූර්ණ උළු පමණක් විකිණෙන අතර 95 ක් මදි',
        'The room is rectangular~කාමරය සෘජුකෝණාස්‍රාකාර නිසා',
        'The area doubles~වර්ගඵලය දෙගුණ වන නිසා',
      ],
      reason:
        '95 is below the target including the allowance. Buying 96 covers it.~අමතර ප්‍රමාණය සමඟ අවශ්‍ය ගණනට 95 ක් මදි. 96 ක් ගත් විට එය සපිරේ.',
    },
  },
  {
    id: 'sheet',
    code: '02',
    page: 5,
    topic: '1.1',
    name: 'Shape a sheet into a container~තහඩුවකින් භාජනයක් තනමු',
    check: {
      prompt:
        'Where would a seam allowance go on the flat sheet?~පැතලි තහඩුවේ මූට්ටුවට අමතර ඉඩක් තබන්නේ කොතැනද?',
      options: [
        'Along a joining edge~සම්බන්ධ කරන දාරයක් දිගේ',
        'In the radius measurement~අරයේ මිනුමට',
        'In the value of π~π අගයට',
      ],
      reason:
        'Overlap uses extra material along the joint. Mark it separately from the ideal surface area.~මූට්ටුවේ අතිච්ඡාදනයට අමතර ද්‍රව්‍ය අවශ්‍යයි. ගණනය කළ පෘෂ්ඨ වර්ගඵලයට පිටින් එය ලකුණු කරන්න.',
    },
  },
  {
    id: 'tank',
    code: '03',
    page: 6,
    topic: '1.2',
    name: 'Measure capacity and material volume~ධාරිතාව හා ද්‍රව්‍ය පරිමාව මනිමු',
    check: {
      prompt:
        'A 10 cm pipe has outer radius 3 cm and inner radius 2 cm. What volume is solid material?~දිග සෙ.මී. 10 ක් වූ නළයක පිටත අරය සෙ.මී. 3 යි. ඇතුළත අරය සෙ.මී. 2 යි. ඝන ද්‍රව්‍ය පරිමාව කීයද?',
      options: ['50π cm³', '10π cm³', '90π cm³'],
      reason:
        'Subtract the hollow cylinder. π × (3² − 2²) × 10 = 50π cm³. Square each radius before subtracting.~හිස් සිලින්ඩරය අඩු කරන්න. π × (3² − 2²) × 10 = 50π cm³. අඩු කිරීමට පෙර අර දෙක වෙන් වෙන්ව වර්ග කරන්න.',
    },
  },
].map((j) => ({ ...j, grade: 12, zone: 0 }));

export function areaCourse(t) {
  const { lesson, pick, set, mark } = lessonTools((en, si = en) => t(en, si));
  const action = (...args) => ({ ...pick(...args), animateAnswer: true });
  const count = t('tiles', 'උළු');
  return {
    tiles: lesson(
      jobs[0].name,
      'Measure a 6 m × 4 m room. Leave the 2 m × 1 m corner bare, then order square tiles with a cutting allowance.~මීටර් 6 × 4 ක කාමරය මනින්න. මීටර් 2 × 1 කොටස හැර ඉතිරියට කැපීමේ අමතර ප්‍රමාණයත් සමඟ උළු ඇණවුම් කරන්න.',
      [
        set(
          'Room plan~කාමර සැලැස්ම',
          'The room is 4 m wide and covers 24 m² before the corner is removed. Set its length.~මුල්ල ඉවත් කිරීමට පෙර පළල මීටර් 4 යි. වර්ගඵලය වර්ග මීටර් 24 යි. දිග සකසන්න.',
          3,
          7,
          1,
          4,
          'm',
          floor.length,
          'Divide the area by the width. 24 ÷ 4 = 6 m. Each large square covers 1 m².~වර්ගඵලය පළලින් බෙදන්න. 24 ÷ 4 = මීටර් 6 යි. විශාල කොටුවක වර්ගඵලය වර්ග මීටර් 1 යි.',
        ),
        action(
          'Cut out the corner~මුල්ල ඉවත් කරමු',
          'The orange corner measures 2 m × 1 m. How much floor will be tiled?~තැඹිලි කොටස මීටර් 2 × 1 යි. උළු ඇල්ලිය යුතු වර්ගඵලය කීයද?',
          ['24 m²', '22 m²', '20 m²'],
          1,
          'Remove two square metres from the 24 m² rectangle. The remaining L shape covers 22 m².~වර්ග මීටර් 24 න් වර්ග මීටර් 2 ක් ඉවත් කරන්න. ඉතිරි L හැඩයේ වර්ගඵලය වර්ග මීටර් 22 යි.',
        ),
        action(
          'One square metre~වර්ග මීටරයක්',
          'How many 0.5 m × 0.5 m tiles fit in the highlighted 1 m square?~වර්ණවත් කර ඇති මීටර් 1 ක පැත්තක් ඇති කොටුවට මීටර් 0.5 × 0.5 උළු කීයක් අවශ්‍යද?',
          ['2', '8', '4'],
          2,
          'Two tiles fit along each side. 2 × 2 = 4 tiles, each covering 0.25 m².~පැත්තකට උළු දෙකක් ගැළපේ. 2 × 2 = උළු 4 යි. එකක වර්ගඵලය වර්ග මීටර් 0.25 යි.',
        ),
        set(
          'Lay the tiles~උළු අල්ලමු',
          'Cover exactly 22 m² with 0.25 m² tiles. Set the quantity before allowing for cuts.~වර්ග මීටර් 0.25 බැගින් වූ උළුවලින් වර්ග මීටර් 22 හරියටම වසන්න. කැපීමට අමතර උළු තවම එක් නොකරන්න.',
          0,
          96,
          1,
          36,
          count,
          tiles,
          '22 ÷ 0.25 = 88 tiles. The last two rows stop at the cutout.~22 ÷ 0.25 = උළු 88 යි. අවසන් පේළි දෙක ඉවත් කළ කොටස අසල නවතී.',
        ),
        set(
          'Order with allowance~අමතර උළු ගණන',
          'Allow 8% extra for cuts. Set the smallest whole order that covers the requirement.~කැපීමට 8% ක් වැඩිපුර එක් කරන්න. අවශ්‍යතාව සපුරන අවම සම්පූර්ණ උළු ගණන සකසන්න.',
          88,
          100,
          1,
          88,
          count,
          order,
          '88 × 1.08 = 95.04. Round up to 96 tiles. Eight are spare.~88 × 1.08 = 95.04. ඉහළට වටයා උළු 96 ක් ගන්න. අමතර උළු 8 යි.',
        ),
      ],
      [1, 3, 4],
    ),
    sheet: lesson(
      jobs[1].name,
      'Roll a sheet around a circular base of radius 3.5 cm. Use π = 22/7 and ignore seams.~අරය සෙ.මී. 3.5 ක් වූ වෘත්ත පාදමක් වටා තහඩුවක් නමන්න. π = 22/7 ගන්න. මූට්ටුවලට ඉඩ නොසලකන්න.',
      [
        mark(
          'Choose the net~පතරොම තෝරමු',
          'Each strip is 10 cm tall. Tap the width that fits once around the base.~සෑම තහඩුවකම උස සෙ.මී. 10 යි. පාදම වටා එක්වරක් හරියටම ගැළපෙන පළල තෝරන්න.',
          ['A · 11 cm', 'B · 22 cm', 'C · 28 cm'],
          1,
          'The width becomes the circumference. 2 × 22/7 × 3.5 = 22 cm.~පළල වෘත්ත පරිධියට සමානයි. 2 × 22/7 × 3.5 = සෙ.මී. 22 යි.',
        ),
        set(
          'Roll the wall~බිත්තිය නමමු',
          'Bend the strip until the edges just meet. Set the angle for one full turn.~දාර දෙක හමුවන තෙක් තහඩුව නමන්න. සම්පූර්ණ වටයක කෝණය සකසන්න.',
          0,
          360,
          15,
          45,
          '°',
          360,
          'A full turn is 360°. Bending changes the shape while the area remains 22 × 10 = 220 cm².~සම්පූර්ණ වටයක් 360° යි. නැමීමෙන් හැඩය වෙනස් වුවත් වර්ගඵලය 22 × 10 = 220 cm² ලෙස පවතී.',
        ),
        action(
          'Fit the base~පාදම සවි කරමු',
          'How much sheet is needed for one circular base?~එක් වෘත්ත පාදමකට අවශ්‍ය තහඩු වර්ගඵලය කීයද?',
          ['22 cm²', '77 cm²', '38.5 cm²'],
          2,
          'Use the area of a circle. π × 3.5² = 38.5 cm². The rim length is measured in cm.~වෘත්ත වර්ගඵලය යොදන්න. π × 3.5² = 38.5 cm². පරිධිය මනින්නේ සෙ.මී. වලිනි.',
        ),
        pick(
          'Open container~විවෘත භාජනය',
          'Add the curved wall and one base. What is the open container’s area?~වක්‍ර බිත්තියට එක් පාදමක් එකතු කරන්න. විවෘත භාජනයේ පෘෂ්ඨ වර්ගඵලය කීයද?',
          ['297 cm²', '258.5 cm²', '220 cm²'],
          1,
          '220 + 38.5 = 258.5 cm². The top remains open.~220 + 38.5 = 258.5 cm². ඉහළ මුහුණත විවෘතයි.',
        ),
        action(
          'Dome lid~අර්ධ ගෝලාකාර පියන',
          'Add a hollow hemispherical lid. What is the new external area?~කුහර අර්ධ ගෝලාකාර පියනක් එක් කරන්න. නව බාහිර පෘෂ්ඨ වර්ගඵලය කීයද?',
          ['297 cm²', '374 cm²', '335.5 cm²'],
          2,
          'Only the curved dome adds area. 2πr² = 77 cm². Add 77 to 258.5 to get 335.5 cm².~එක් වන්නේ පියනේ වක්‍ර පෘෂ්ඨය පමණයි. 2πr² = 77 cm². 258.5 ට 77 එකතු කළ විට 335.5 cm² ලැබේ.',
        ),
      ],
      [0, 1, 4],
    ),
    tank: lesson(
      jobs[2].name,
      'Fill a tank with internal dimensions 20 × 10 × 8 cm. Then compare a solid cylinder with a hollow pipe.~ඇතුළත මාන සෙ.මී. 20 × 10 × 8 වූ ටැංකිය පුරවන්න. ඉන්පසු ඝන සිලින්ඩරයක් හා කුහර නළයක් සසඳන්න.',
      [
        pick(
          'Inside dimensions~ඇතුළත මාන',
          'Which measurements give the space available for water?~ජලයට තිබෙන ඉඩ ගණනය කිරීමට අවශ්‍ය මිනුම් මොනවාද?',
          [
            'Outside lengths~පිටත දිග මිනුම්',
            'Inside lengths~ඇතුළත දිග මිනුම්',
            'Wall thickness alone~බිත්ති ඝනකම පමණි',
          ],
          1,
          'The walls take up space. Internal length × width gives a base area of 20 × 10 = 200 cm².~බිත්තිවලට ඉඩක් වැය වේ. ඇතුළත දිග × පළල අනුව පාදමේ වර්ගඵලය 20 × 10 = 200 cm² යි.',
        ),
        set(
          'Water depth~ජල ගැඹුර',
          'Fill the tank to three quarters of its 8 cm height.~සෙ.මී. 8 ක උසින් හතරෙන් තුනක් දක්වා ටැංකිය පුරවන්න.',
          0,
          8,
          1,
          2,
          'cm',
          6,
          '8 × 3/4 = 6 cm. Two centimetres remain above the water.~8 × 3/4 = සෙ.මී. 6 යි. ජලයට ඉහළින් සෙ.මී. 2 ක් ඉතිරි වේ.',
        ),
        pick(
          'Convert units~ඒකක හරවමු',
          'At a depth of 6 cm, how many litres are in the tank?~සෙ.මී. 6 ක ගැඹුරේදී ටැංකියේ ජලය ලීටර් කීයද?',
          ['12 L', '0.12 L', '1.2 L'],
          2,
          '20 × 10 × 6 = 1,200 cm³. Divide by 1,000 to get 1.2 L.~20 × 10 × 6 = 1,200 cm³. 1,000 න් බෙදූ විට ලීටර් 1.2 යි.',
        ),
        set(
          'Count the cups~කෝප්ප ගණන',
          'Refill the empty model to the same mark using 200 mL cups. Set the cup count.~මිලිලීටර් 200 ක කෝප්පවලින් හිස් ටැංකිය එම ලකුණටම පුරවන්න. කෝප්ප ගණන සකසන්න.',
          0,
          8,
          1,
          0,
          t('cups', 'කෝප්ප'),
          6,
          '1,200 mL ÷ 200 mL = 6 cups. Each cup raises the water by 1 cm.~1,200 mL ÷ 200 mL = කෝප්ප 6 යි. සෑම කෝප්පයකින්ම ජල මට්ටම සෙ.මී. 1 කින් ඉහළ යයි.',
        ),
        set(
          'Hollow pipe~කුහර නළය',
          'A pipe has an outer radius of 3 cm and a wall 1 cm thick. Set the inner radius.~නළයක පිටත අරය සෙ.මී. 3 යි. බිත්ති ඝනකම සෙ.මී. 1 යි. ඇතුළත අරය සකසන්න.',
          0,
          2.5,
          0.5,
          0,
          'cm',
          2,
          'Subtract one wall thickness from the radius. 3 − 1 = 2 cm. The hollow part runs the full length of the pipe.~අරයෙන් එක් බිත්තියක ඝනකම අඩු කරන්න. 3 − 1 = සෙ.මී. 2 යි. කුහරය නළයේ මුළු දිග පුරාම ඇත.',
        ),
      ],
      [1, 3, 4],
    ),
  };
}
