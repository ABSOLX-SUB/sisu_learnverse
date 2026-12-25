import { plantCourse } from './plant-course.js';
import { aquaCourse } from './aqua-course.js';
import { poultryCourse } from './poultry-course.js';
import { foodCourse } from './food-course.js';
import { cropCourse, samples, mangoReadings } from './crop-course.js';
import { pumpCourse } from './pump-course.js';
import { gardenCourse } from './garden-course.js';
import { smartCourse, readings, watering } from './smart-course.js';
import { farmCourse, crankRadius, rodLength, clearance } from './farm-course.js';

// Depth from the fixed top edge to the piston crown, in mm, at a crank angle in degrees.
export const crankDepth = (deg) => {
  const a = (deg * Math.PI) / 180,
    x = crankRadius * Math.sin(a);
  return clearance + crankRadius + rodLength - (crankRadius * Math.cos(a) + Math.sqrt(rodLength ** 2 - x ** 2));
};

// Practicals built on the shared lesson bench. Each record names the job, its lesson
// and the bilingual texts the lesson does not already hold. No three.js in this file.
//   close: step indexes that open in the close-up view     closeEnd: close-up for the ending
//   hints: per step, either [en, si] for a dial or a list of [en, si] per wrong choice
//   finale: unscored closing animation { time, unit, title, prompt }
const plant = ['Plant propagation', 'ශාක ප්‍රචාරණය'],
  aqua = ['Aquaculture', 'ජලජීවී වගාව'],
  poultry = ['Poultry', 'කුකුළු පාලනය'],
  food = ['Food technology', 'ආහාර තාක්ෂණය'],
  crop = ['Post-harvest quality', 'පසු අස්වනු ගුණාත්මකභාවය'];
const abc = ['A', 'B', 'C'],
  water = ['Irrigation and spraying', 'ජල සම්පාදනය හා ඉසීම'],
  farm = ['Farm machinery', 'ගොවිපළ යන්ත්‍ර'],
  smart = ['Electronics and automation', 'ඉලෙක්ට්‍රොනික හා ස්වයංක්‍රීයකරණය'],
  flora = ['Floriculture and landscaping', 'මල් වගාව හා භූ දර්ශන නිර්මාණය'];
const meter = (job) => ({
  label: (k, t) => abc[Math.floor(k / 2)] + ' · ' + (k % 2 ? t('Current', 'ධාරාව') : t('Voltage', 'වෝල්ටීයතාව')),
  value: (k) => readings[job][Math.floor(k / 2)][k % 2] + (k % 2 ? ' mA' : ' V'),
});
export const defs = {
  pot: {
    bench: 'bst-paper-pot',
    job: 15,
    course: plantCourse,
    file: 'paper-nursery-pot',
    title: ['Paper nursery pot', 'කඩදාසි තවාන් බඳුන'],
    topic: plant,
    close: [0, 1, 3],
    closeEnd: true,
    hints: {
      0: ['The 2 cm overlap is counted once around the pot.', 'බඳුන වටා 2 cm අතිච්ඡාදනය ගණන් ගන්නේ එක් වරක් පමණි.'],
      1: [
        ['A closed top leaves no opening for the seed or for water.', 'ඉහළ වැසුවහොත් බීජයට හෝ ජලයට විවරයක් නැත.'],
        null,
        ['With both ends open the mix falls out when the pot is lifted.', 'දෙකෙළවරම විවෘත නම් බඳුන එසවූ විට මිශ්‍රණය වැටේ.'],
      ],
      2: ['Equal parts means half of the 300 mL.', 'සමාන කොටස් යනු 300 mL න් අඩකි.'],
      3: [
        ['Under the base the seed is outside the mix.', 'පතුලට යටින් තැබුවහොත් බීජය මිශ්‍රණයෙන් පිටතය.'],
        ['Outside the wall the seed has no moist mix around it.', 'බිත්තියෙන් පිටත බීජය වටා තෙත මිශ්‍රණයක් නැත.'],
      ],
    },
    finale: {
      time: 4,
      unit: ['Growth', 'වර්ධනය'],
      title: ['The seed germinates', 'බීජය පැළ වෙයි'],
      prompt: ['The seed sits in moist mix under a light cover. A seedling grows from the pot.', 'බීජය සැහැල්ලු ආවරණයක් යට තෙත මිශ්‍රණයේ ඇත. බඳුනෙන් පැළයක් වැඩෙයි.'],
    },
    done: [
      'A 24 cm strip with a 2 cm overlap made a 22 cm pot. A folded base held a 1 ∶ 1 mix, and the seed sat in a shallow hollow.',
      '2 cm අතිච්ඡාදනයක් සහිත 24 cm තීරුවකින් 22 cm බඳුනක් සෑදිණි. නැවූ පතුල 1 ∶ 1 මිශ්‍රණය රඳවා ගත් අතර බීජය නොගැඹුරු වළක තැබිණි.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 0 || h.free(s)
        ? ui.cell(t('Strip', 'තීරුව'), '24 cm') + ui.cell(t('Overlap', 'අතිච්ඡාදනය'), 24 - h.val(s, 0) + ' cm')
        : h.at(s) === 2
          ? ui.cell(t('Compost', 'කොම්පෝස්ට්'), '150 mL') + ui.cell(t('Sand', 'වැලි'), h.val(s, 2) + ' mL')
          : '',
  },
  bag: {
    bench: 'bst-nursery-bag',
    job: 16,
    course: plantCourse,
    file: 'nursery-bag',
    title: ['Polythene nursery bag', 'පොලිතීන් තවාන් මල්ල'],
    topic: plant,
    hints: {
      0: ['Convert 100 mm to centimetres.', '100 mm සෙන්ටිමීටරවලට හරවන්න.'],
      1: [
        null,
        ['A sealed base traps water around the roots.', 'මුද්‍රා කළ පතුලක් මුල් වටා ජලය රඳවා ගනී.'],
        ['A taller rim holds more water in. It lets none out.', 'උස් දාරයක් වැඩි ජලයක් රඳවා ගනී. කිසිවක් පිට නොකරයි.'],
      ],
      2: ['Take the 2 cm space away from the 10 cm bag.', '10 cm මල්ලෙන් 2 cm ඉඩ අඩු කරන්න.'],
      3: ['Convert 5 mm to centimetres.', '5 mm සෙන්ටිමීටරවලට හරවන්න.'],
      4: [
        ['A strong jet washes the seed out of place.', 'ප්‍රබල ජල පහරකින් බීජය තැනින් ඉවතට යයි.'],
        null,
        ['Sealed holes trap water in the root zone.', 'සිදුරු මුද්‍රා කළහොත් මුල් කලාපයේ ජලය රැඳේ.'],
      ],
    },
    finale: {
      time: 4,
      unit: ['Watering', 'ජලය දැමීම'],
      title: ['Water gently', 'මෘදුව ජලය දමන්න'],
      prompt: ['A fine spray wets the surface. Extra water drains from the lower holes and the seed sprouts.', 'සියුම් ඉසීමකින් මතුපිට තෙත් වෙයි. වැඩි ජලය පහළ සිදුරුවලින් බැස යන අතර බීජය පැළ වෙයි.'],
    },
    done: [
      'A 10 cm bag with drainage holes was filled to 8 cm, the seed was covered by 5 mm of mix and it was watered with a gentle spray.',
      'ජලවහන සිදුරු සහිත 10 cm මල්ල 8 cm දක්වා පුරවා, බීජය 5 mm මිශ්‍රණයකින් වසා, මෘදු ඉසීමකින් ජලය දමන ලදී.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) >= 2 || h.free(s)
        ? ui.cell(t('Bag', 'මල්ල'), h.val(s, 0) + ' cm') + ui.cell(t('Space below rim', 'දාරයට පහළ ඉඩ'), Math.max(0, h.val(s, 0) - h.val(s, 2)) + ' cm')
        : '',
  },
  tray: {
    bench: 'bst-seed-trays',
    job: 33,
    course: plantCourse,
    file: 'sponge-and-cell-trays',
    title: ['Sponge and cell trays', 'ස්පොන්ජ් හා කුටීර තැටි'],
    topic: plant,
    hints: {
      0: [null, ['B has cells filled with potting mix, not sponge.', 'B හි ඇත්තේ බඳුන් මිශ්‍රණය පිරවූ කුටීරයි, ස්පොන්ජ් නොවේ.']],
      1: ['Divide 20 places by 5 per row.', 'ස්ථාන 20, පේළියකට 5 න් බෙදන්න.'],
      2: ['There are two trays with 20 positions each.', 'එක් එක් තැටියේ ස්ථාන 20 බැගින් තැටි දෙකක් ඇත.'],
      3: [['Sponge blocks are for hydroponics. They hold no potting mix.', 'ස්පොන්ජ් කුට්ටි ජල රෝපණය සඳහාය. ඒවායේ බඳුන් මිශ්‍රණයක් නැත.'], null],
      4: ['Multiply 6 rows by 8 cells.', 'පේළි 6, කුටීර 8 න් ගුණ කරන්න.'],
    },
    finale: {
      time: 4,
      unit: ['Growth', 'වර්ධනය'],
      title: ['The seedlings come up', 'පැළ මතු වෙයි'],
      prompt: ['One seed was placed in each position. Seedlings grow in the sponge blocks and in the cells.', 'එක් එක් ස්ථානයේ එක් බීජයක් තැබිණි. ස්පොන්ජ් කුට්ටිවල හා කුටීරවල පැළ වැඩෙයි.'],
    },
    done: [
      'Four rows of five gave 20 places in each tray, so 40 seeds were needed. The larger 6 × 8 tray has 48 places.',
      'පහ බැගින් පේළි හතරකින් එක් තැටියක ස්ථාන 20 ක් ලැබුණු බැවින් බීජ 40 ක් අවශ්‍ය විය. විශාල 6 × 8 තැටියේ ස්ථාන 48 කි.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 1 || h.at(s) === 2 || h.free(s)
        ? ui.cell(t('Places per tray', 'තැටියක ස්ථාන'), h.val(s, 1) * 5) + ui.cell(t('Seeds placed', 'තැබූ බීජ'), h.at(s) === 1 ? 0 : Math.min(h.val(s, 2), h.val(s, 1) * 10))
        : '',
  },
  tank: {
    bench: 'bst-aquarium',
    job: 17,
    course: aquaCourse,
    file: 'aquarium-setup',
    title: ['Aquarium set-up', 'මින් මැදිරිය සැකසීම'],
    topic: aqua,
    fixed: [0, 3],
    hints: {
      0: ['Find one third of the six divisions.', 'කොටස් හයෙන් තුනෙන් එකක් සොයන්න.'],
      1: [
        ['The plant has no hose leading to it.', 'ශාකයට නළයක් සම්බන්ධ නැත.'],
        null,
        ['The filter hangs at the back. The hose from the pump does not end there.', 'පෙරහන පිටුපස ඇත. පොම්පයේ නළය එතැනින් අවසන් නොවේ.'],
      ],
      2: ['Find two thirds of the six divisions.', 'කොටස් හයෙන් තුනෙන් දෙකක් සොයන්න.'],
      3: ['Subtract the bag reading from the tank reading.', 'මැදිරියේ පාඨාංකයෙන් මල්ලේ පාඨාංකය අඩු කරන්න.'],
      4: [
        ['A sealed bag cannot filter the tank water.', 'මුද්‍රා කළ මල්ලකට මැදිරියේ ජලය පෙරීමට නොහැක.'],
        ['The bag is there for the fish, not to change the level.', 'මල්ල ඇත්තේ මාළුවා සඳහාය, මට්ටම වෙනස් කිරීමට නොවේ.'],
      ],
    },
    finale: {
      time: 5,
      unit: ['Acclimatising', 'හුරු වීම'],
      title: ['Float the bag', 'මල්ල පා කරන්න'],
      prompt: ['Heat crosses the bag wall until the bag water is close to the tank temperature. Then the fish is released.', 'මල්ලේ ජලය මැදිරියේ උෂ්ණත්වයට ළං වන තෙක් තාපය මල්ලේ බිත්තිය හරහා ගමන් කරයි. ඉන්පසු මාළුවා මුදා හැරේ.'],
    },
    done: [
      'The tank was filled to one third, planted, then raised to two thirds. The bag floated until the 4 °C gap closed before the fish moved in.',
      'මැදිරිය තුනෙන් එකක් පුරවා, ශාක සිටුවා, තුනෙන් දෙක දක්වා පුරවන ලදී. 4 °C වෙනස අඩු වන තෙක් මල්ල පා කර මාළුවා මුදා හරින ලදී.',
    ],
    cells: (s, ui, t, h) =>
      s.stage === 'run'
        ? ui.cell(t('Bag', 'මල්ල'), (23 + 4 * s.g).toFixed(1) + ' °C') + ui.cell(t('Tank', 'මැදිරිය'), '27 °C')
        : h.at(s) === 3 || h.at(s) === 4
          ? ui.cell(t('Bag', 'මල්ල'), '23 °C') + ui.cell(t('Tank', 'මැදිරිය'), '27 °C')
          : h.at(s) === 0 || h.at(s) === 2 || h.free(s)
            ? ui.cell(t('Water level', 'ජල මට්ටම'), (h.at(s) === 0 ? h.val(s, 0) : h.val(s, 2)) + ' / 6')
            : '',
  },
  feed: {
    bench: 'bst-feed-mix',
    job: 18,
    course: aquaCourse,
    file: 'fish-feed-mix',
    title: ['Fish feed mix', 'මත්ස්‍ය ආහාර මිශ්‍රණය'],
    topic: aqua,
    close: [0, 1, 2, 3],
    hints: {
      0: [
        null,
        ['Adding 12 g to each reading makes every value too large.', 'එක් එක් පාඨාංකයට 12 g එකතු කළහොත් සියලු අගයන් වැඩි වේ.'],
        ['Weighing the bowl twice still leaves its mass in the reading.', 'භාජනය දෙවරක් කිරා බැලුවද එහි ස්කන්ධය පාඨාංකයේ පවතී.'],
      ],
      1: ['Find 20% of 50 g.', '50 g න් 20% සොයන්න.'],
      2: ['Subtract the 10 g of binder from the 50 g batch.', '50 g කාණ්ඩයෙන් බන්ධක 10 g අඩු කරන්න.'],
      3: [
        ['More material does not spread the binder.', 'තවත් ද්‍රව්‍ය එක් කිරීමෙන් බන්ධකය පැතිරෙන්නේ නැත.'],
        null,
        ['The top layer alone has a different composition from the batch.', 'ඉහළ ස්තරයේ සංයුතිය සමස්ත කාණ්ඩයට වඩා වෙනස්ය.'],
      ],
      4: [
        ['Large pellets do not fit a fry’s mouth.', 'විශාල පෙති පැටවුන්ගේ මුඛයට නොගැළපේ.'],
        ['Mixed sizes are not an even grade.', 'මිශ්‍ර ප්‍රමාණ ඒකාකාර ශ්‍රේණියක් නොවේ.'],
      ],
    },
    done: [
      'The balance was zeroed with the bowl on it. 10 g of binder and 40 g of other ingredients made a 50 g batch, mixed evenly and graded fine.',
      'භාජනය තබා තරාදිය ශුන්‍ය කරන ලදී. බන්ධක 10 g හා අනෙකුත් ද්‍රව්‍ය 40 g න් 50 g කාණ්ඩයක් සාදා, ඒකාකාරව මිශ්‍ර කර සියුම් ශ්‍රේණියට වෙන් කරන ලදී.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) <= 3 || h.free(s)
        ? ui.cell(t('Balance reading', 'තරාදි පාඨාංකය'), (h.at(s) <= 0 ? 12 : (h.at(s) >= 1 || h.free(s) ? h.val(s, 1) : 0) + (h.at(s) >= 2 || h.free(s) ? h.val(s, 2) : 0)) + ' g') +
          ui.cell(t('Batch target', 'කාණ්ඩ ඉලක්කය'), '50 g')
        : '',
  },
  track: {
    bench: 'bst-live-feed',
    job: 19,
    course: aquaCourse,
    file: 'live-feed-movement',
    title: ['Live feed movement', 'සජීවී ආහාර චලනය'],
    topic: aqua,
    fixed: [2],
    hints: {
      0: ['Watch B. Find the last second before it turns back.', 'B දෙස බලන්න. එය ආපසු හැරීමට පෙර අවසන් තත්පරය සොයන්න.'],
      1: [
        ['A only sinks in a straight line, as a pellet would.', 'A සරල රේඛාවක ගිලෙනවා පමණි, පෙත්තක් මෙන්.'],
        null,
        ['C does not move at all.', 'C කිසිසේත් චලනය නොවේ.'],
      ],
      2: ['Count the gaps between the dots, not the dots.', 'තිත් නොව තිත් අතර අන්තර ගණන් කරන්න.'],
      3: [
        null,
        ['A pellet drifts too, so drifting does not show life.', 'පෙත්තක් ද පාවී යන බැවින් පාවීමෙන් ජීවය නොපෙන්වයි.'],
        ['The positions are still changing, so time is passing.', 'ස්ථාන තවමත් වෙනස් වන බැවින් කාලය ගත වෙමින් පවතී.'],
      ],
    },
    done: [
      'B changed direction several times in still water, which suggests active movement. Seven positions span six seconds, and a shared drift points to a current.',
      'නිසල ජලයේ B කිහිප වරක් දිශාව වෙනස් කළ බැවින් සක්‍රීය චලනයක් පෙන්වයි. ස්ථාන හතක් තත්පර හයක් ආවරණය කරන අතර පොදු පාවීම ජල ධාරාවක් දක්වයි.',
    ],
    status: (s, t, h) => (h.at(s) === 0 || h.free(s) ? 't = ' + h.val(s, 0) + ' s' : ''),
  },
  pack: {
    bench: 'bst-plant-packs',
    job: 20,
    course: aquaCourse,
    file: 'aquatic-plant-packs',
    title: ['Aquatic plant packing', 'ජලජ ශාක ඇසුරුම'],
    topic: aqua,
    hints: {
      0: [null, ['B has yellow leaves.', 'B හි පත්‍ර කහ පැහැතිය.'], ['C has broken stems.', 'C හි කඳන් කැඩී ඇත.']],
      1: ['Divide 20 plants by 5 per bundle.', 'ශාක 20, මිටියකට 5 න් බෙදන්න.'],
      2: [
        ['Tight binding crushes the leaf tips and leaves the cut ends dry.', 'තදින් බැඳීමෙන් පත්‍ර අග තැළෙන අතර කැපූ කෙළවර වියළී යයි.'],
        null,
        ['Exposed cut ends dry out.', 'නිරාවරණ වූ කැපූ කෙළවර වියළී යයි.'],
      ],
      3: ['Divide 42 plants by 6 per pack.', 'ශාක 42, ඇසුරුමකට 6 න් බෙදන්න.'],
      4: [
        ['Without labels the receiver cannot check the order.', 'ලේබල් නොමැතිව ලබන්නාට ඇණවුම පරීක්ෂා කළ නොහැක.'],
        ['Mixed orders cannot be counted against either list.', 'මිශ්‍ර ඇණවුම් කිසිදු ලැයිස්තුවක් සමඟ ගණන් කළ නොහැක.'],
      ],
    },
    done: [
      'Intact plants were sorted, 20 were tied in four bundles of five and 42 in seven packs of six. Each base was wrapped in damp cotton and every group was labelled.',
      'නිරෝගී ශාක තෝරා, 20 ක් පහ බැගින් මිටි හතරකට ද 42 ක් හය බැගින් ඇසුරුම් හතකට ද බැඳ, පාදම තෙත් පුළුන්වලින් ඔතා සෑම කණ්ඩායමක්ම ලේබල් කරන ලදී.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 1
        ? ui.cell(t('Plants bundled', 'මිටි කළ ශාක'), h.val(s, 1) * 5 + ' / 20')
        : h.at(s) === 3
          ? ui.cell(t('Plants packed', 'ඇසුරුම් කළ ශාක'), h.val(s, 3) * 6 + ' / 42')
          : h.free(s)
            ? ui.cell(t('Order 1', 'ඇණවුම 1'), h.val(s, 1) * 5) + ui.cell(t('Order 2', 'ඇණවුම 2'), h.val(s, 3) * 6)
            : '',
  },
  incubator: {
    bench: 'bst-incubator',
    job: 21,
    course: poultryCourse,
    file: 'egg-incubator',
    title: ['Egg incubator', 'බිත්තර රක්කවනය'],
    topic: poultry,
    close: [2, 3, 4],
    closeEnd: true,
    hints: {
      0: ['Find three quarters of 40 cm.', '40 cm න් හතරෙන් තුනක් සොයන්න.'],
      1: [
        ['The tray holds water. Eggs would sit in it.', 'තැටිය ජලය රඳවයි. බිත්තර එහි ගිලී යයි.'],
        ['The thermometer only shows the temperature.', 'උෂ්ණත්වමානය උෂ්ණත්වය පෙන්වනවා පමණි.'],
      ],
      2: ['Find one tenth of 30 cm.', '30 cm න් දහයෙන් එකක් සොයන්න.'],
      3: [
        null,
        ['A window cannot measure mass.', 'කවුළුවකින් ස්කන්ධය මැනිය නොහැක.'],
        ['A clear panel gives no heat.', 'පාරදෘශ්‍ය පුවරුවකින් තාපය නොලැබේ.'],
      ],
      4: [
        ['More heat pushes the reading further above the target.', 'තවත් තාපයෙන් පාඨාංකය ඉලක්කයට වඩා තවත් ඉහළ යයි.'],
        null,
        ['A controller that ignores its sensor cannot hold a target.', 'සංවේදකය නොසලකන පාලකයකට ඉලක්කයක් පවත්වා ගත නොහැක.'],
      ],
    },
    finale: {
      time: 4,
      unit: ['Cooling', 'සිසිල් වීම'],
      title: ['Heater off', 'තාපකය නිවා ඇත'],
      prompt: ['With the heater off the chamber loses heat and the reading moves back towards the target.', 'තාපකය නිවූ විට කුටීරයෙන් තාපය පිට වී පාඨාංකය ඉලක්කය දෙසට ආපසු යයි.'],
    },
    done: [
      'The 40 × 40 × 30 cm chamber has a mesh 3 cm above the water tray, a lid with a window, and a controller that switches the heater off above the target.',
      '40 × 40 × 30 cm කුටීරයේ ජල තැටියට 3 cm ඉහළින් දැලක් ද, කවුළුවක් සහිත පියනක් ද, ඉලක්කයට ඉහළින් තාපකය නිවන පාලකයක් ද ඇත.',
    ],
    cells: (s, ui, t, h) =>
      s.stage === 'run'
        ? ui.cell(t('Above target', 'ඉලක්කයට ඉහළින්'), (2 * (1 - s.g)).toFixed(1) + ' °C')
        : h.at(s) === 0
          ? ui.cell(t('Base', 'පාදම'), '40 × 40 cm') + ui.cell(t('Wall height', 'බිත්ති උස'), h.val(s, 0) + ' cm')
          : h.at(s) === 2
            ? ui.cell(t('Wall height', 'බිත්ති උස'), '30 cm') + ui.cell(t('Mesh height', 'දැලේ උස'), h.val(s, 2) + ' cm')
            : '',
  },
  brooder: {
    bench: 'bst-brooder',
    job: 22,
    course: poultryCourse,
    file: 'floor-brooder',
    title: ['Floor brooder', 'බිම් බෲඩරය'],
    topic: poultry,
    hints: {
      0: ['The diameter is two radii of 57 cm.', 'විෂ්කම්භය යනු 57 cm අරයන් දෙකකි.'],
      1: [
        ['A is the feeder. It holds feed, not water.', 'A යනු ආහාර බඳුනයි. එහි ඇත්තේ ආහාරයි, ජලය නොවේ.'],
        ['B hangs above the centre and gives heat.', 'B මැදට ඉහළින් එල්ලී තාපය සපයයි.'],
      ],
      2: [
        null,
        ['If the centre were too warm the chicks would move away from it.', 'මැද ඉතා උණුසුම් නම් පැටවුන් එයින් ඉවතට යයි.'],
        ['They are all in one place, so they are not spread evenly.', 'ඔවුන් සියල්ල එක තැනක සිටින බැවින් ඒකාකාරව විසිරී නැත.'],
      ],
      3: [
        ['The lamp is still hanging over the centre.', 'ලාම්පුව තවමත් මැදට ඉහළින් ඇත.'],
        null,
        ['The guard has not moved.', 'ආරක්ෂක වළල්ල චලනය වී නැත.'],
      ],
      4: ['Count the chicks inside the dotted circle and adjust again.', 'තිත් වළල්ල තුළ සිටින පැටවුන් ගණන් කර නැවත සකසන්න.'],
    },
    done: [
      'The guard is 114 cm across. Chicks crowding under the lamp suggest a cool surround, and chicks at the edge suggest a warm centre. Level 2 balanced the groups.',
      'ආරක්ෂක වළල්ලේ විෂ්කම්භය 114 cm කි. ලාම්පුව යට රොක් වීමෙන් වටපිටාව සිසිල් බවත්, දාරයට යාමෙන් මැද උණුසුම් බවත් හැඟවේ. 2 මට්ටමේදී කණ්ඩායම් සමතුලිත විය.',
    ],
    status: (s, t, h) => (h.at(s) === 0 ? t('Diameter ', 'විෂ්කම්භය ') + h.val(s, 0) + ' cm' : ''),
    cells: (s, ui, t, h) =>
      h.at(s) === 0
        ? ui.cell(t('Radius', 'අරය'), '57 cm') + ui.cell(t('Diameter', 'විෂ්කම්භය'), h.val(s, 0) + ' cm')
        : h.at(s) === 4 || h.free(s)
          ? ui.cell(t('Inside the circle', 'වළල්ල තුළ'), 20 - 5 * h.val(s, 4)) + ui.cell(t('Outside', 'පිටත'), 5 * h.val(s, 4))
          : '',
  },
  acidity: {
    bench: 'bst-milk-acidity',
    job: 23,
    course: foodCourse,
    file: 'milk-acidity',
    title: ['Milk acidity', 'කිරි ආම්ලිකතාව'],
    topic: food,
    close: [0, 1],
    closeName: ['Burette', 'බියුරෙට්ටුව'],
    fixed: [1, 3],
    hints: {
      0: ['Read the bottom of the curved surface against the scale.', 'වක්‍ර පෘෂ්ඨයේ පතුල පරිමාණයට එරෙහිව කියවන්න.'],
      1: ['Subtract the initial reading from the final reading.', 'අවසාන පාඨාංකයෙන් ආරම්භක පාඨාංකය අඩු කරන්න.'],
      2: [['A has the shortest bar.', 'A හි ඇත්තේ කෙටිම තීරුවයි.'], null, ['C is taller than A but shorter than B.', 'C, A ට වඩා උස නමුත් B ට වඩා කෙටිය.']],
      3: ['Subtract the value of A from the value of B.', 'B හි අගයෙන් A හි අගය අඩු කරන්න.'],
    },
    done: [
      'The burette moved from 1.2 mL to 2.6 mL, so 1.4 mL was delivered. Report B had the highest acidity, 0.04 percentage points above A.',
      'බියුරෙට්ටුව 1.2 mL සිට 2.6 mL දක්වා ගිය බැවින් 1.4 mL නිකුත් විය. B වාර්තාවේ ආම්ලිකතාව ඉහළම වූ අතර එය A ට වඩා ප්‍රතිශත ඒකක 0.04 කින් වැඩිය.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 0 || h.at(s) === 1 || h.free(s)
        ? ui.cell(t('Initial reading', 'ආරම්භක පාඨාංකය'), '1.2 mL') + ui.cell(t('Meniscus', 'මෙනිස්කය'), h.val(s, 0).toFixed(1) + ' mL')
        : h.at(s) === 3
          ? ui.cell('A', '0.14%') + ui.cell('B', '0.18%')
          : '',
  },
  density: {
    bench: 'bst-milk-density',
    job: 24,
    course: foodCourse,
    file: 'milk-density',
    title: ['Milk density', 'කිරි ඝනත්වය'],
    topic: food,
    noFree: true,
    hints: {
      0: [
        ['Temperature does not make the masses equal.', 'උෂ්ණත්වයෙන් ස්කන්ධ සමාන නොවේ.'],
        null,
        ['The colour does not depend on a reference temperature.', 'වර්ණය යොමු උෂ්ණත්වයක් මත රඳා නොපවතී.'],
      ],
      1: [['A sits between the other two.', 'A අනෙක් දෙක අතර පිහිටයි.'], ['B sits lowest. Most of its stem is under the milk.', 'B පහළින්ම ඇත. එහි දණ්ඩෙන් වැඩි කොටසක් කිරි තුළය.'], null],
      2: ['Divide 32 by 1000, then add 1.', '32, 1000 න් බෙදා 1 එකතු කරන්න.'],
      3: ['Use the readings 32 and 26.', '32 හා 26 පාඨාංක භාවිත කරන්න.'],
    },
    done: [
      'At the same 20 °C the three readings can be compared. C floated highest and read 32, a specific gravity of 1.032. The range was 0.006.',
      'එකම 20 °C දී පාඨාංක තුන සැසඳිය හැක. C ඉහළින්ම පා වී 32 ක් දැක්වූ අතර එහි විශිෂ්ට ගුරුත්වය 1.032 කි. පරාසය 0.006 කි.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 2
        ? ui.cell(t('C reads', 'C පාඨාංකය'), 32) + ui.cell(t('Specific gravity', 'විශිෂ්ට ගුරුත්වය'), h.val(s, 2).toFixed(3))
        : h.at(s) === 3
          ? ui.cell(t('Highest', 'ඉහළම'), '1.032') + ui.cell(t('Lowest', 'පහළම'), '1.026')
          : '',
  },
  juice: {
    bench: 'bst-juice-records',
    job: 25,
    course: foodCourse,
    file: 'juice-quality-records',
    title: ['Juice quality records', 'යුෂ ගුණාත්මක වාර්තා'],
    topic: food,
    noFree: true,
    hints: {
      0: [['A is the reference itself.', 'A යනු යොමු සාම්පලයමයි.'], null, ['C has the same pH as A.', 'C හි pH අගය A හා සමානය.']],
      1: ['Subtract the pH of B from the pH of A.', 'A හි pH අගයෙන් B හි pH අගය අඩු කරන්න.'],
      2: [['A is the reference itself.', 'A යනු යොමු සාම්පලයමයි.'], ['B has the same Brix as A.', 'B හි බ්‍රික්ස් අගය A හා සමානය.'], null],
      3: [
        null,
        ['The pH and Brix readings are not all the same.', 'pH හා බ්‍රික්ස් පාඨාංක සියල්ල සමාන නොවේ.'],
        ['The records show a difference. They do not show its cause.', 'වාර්තා වෙනසක් පෙන්වයි. එහි හේතුව නොපෙන්වයි.'],
      ],
    },
    done: [
      'B had a pH 0.6 below the reference at the same Brix. C matched the pH but read 9 °Bx instead of 12. The records show differences, not their causes.',
      'B හි බ්‍රික්ස් සමාන වුවද pH අගය යොමුවට වඩා 0.6 කින් අඩුය. C හි pH සමාන වුවද බ්‍රික්ස් 12 වෙනුවට 9 කි. වාර්තා වෙනස්කම් පෙන්වයි, හේතු නොවේ.',
    ],
  },
  cabbage: {
    bench: 'bst-cabbage-ph',
    job: 26,
    course: foodCourse,
    file: 'cabbage-ph-graph',
    title: ['Cabbage pH graph', 'ගෝවා pH ප්‍රස්තාරය'],
    topic: food,
    fixed: [2],
    hints: {
      0: ['Find the first dot under the dashed line at pH 5.', 'pH 5 කඩ ඉරට යටින් ඇති පළමු තිත සොයන්න.'],
      1: [['The line is not level, so the acidity changed.', 'රේඛාව සමතලා නොවන බැවින් ආම්ලිකතාව වෙනස් විය.'], ['A falling pH means more acid, not less.', 'pH පහළ යාම යනු අම්ලය වැඩි වීමයි, අඩු වීම නොවේ.'], null],
      2: ['Subtract the last value from the first.', 'පළමු අගයෙන් අවසාන අගය අඩු කරන්න.'],
      3: [null, ['The two dots are at the same height.', 'තිත් දෙක එකම උසක ඇත.'], ['Two level readings cannot predict every later one.', 'සමාන පාඨාංක දෙකකින් පසුව එන සියල්ල පුරෝකථනය කළ නොහැක.']],
    },
    done: [
      'Record 3 was the first below pH 5. The pH fell by 2.0 units from 6.2 to 4.2, showing rising acidity, and the last two records were level.',
      'pH 5 ට පහළ පළමු වාර්තාව 3 වැන්නයි. pH අගය 6.2 සිට 4.2 දක්වා ඒකක 2.0 කින් පහළ ගොස් ආම්ලිකතාව වැඩි වූ බව පෙන්වූ අතර අවසාන වාර්තා දෙක සමාන විය.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 0 || h.free(s)
        ? ui.cell(t('Record', 'වාර්තාව'), h.val(s, 0)) + ui.cell('pH', [6.2, 5.7, 4.8, 4.2, 4.2][h.val(s, 0) - 1].toFixed(1))
        : '',
  },
  blanch: {
    bench: 'bst-blanching',
    job: 27,
    course: foodCourse,
    file: 'blanching-vegetables',
    title: ['Blanching vegetables', 'එළවළු බ්ලාන්ච් කිරීම'],
    topic: food,
    noFree: true,
    hints: {
      0: [null, ['Thickness does not double a mass.', 'ඝනකමින් ස්කන්ධය දෙගුණ නොවේ.'], ['Acidity is not measured in this step.', 'මෙම පියවරේදී ආම්ලිකතාව මනින්නේ නැත.']],
      1: [['The same pieces stay in the basket.', 'කූඩයේ ඇත්තේ එම කැබලිමය.'], null, ['The graph scale does not depend on the bath.', 'ප්‍රස්තාර පරිමාණය තටාකය මත රඳා නොපවතී.']],
      2: [['A is the untreated reference with the tallest bar.', 'A යනු උසම තීරුව සහිත ප්‍රතිකාර නොකළ යොමුවයි.'], ['B is lower than A but higher than C.', 'B, A ට වඩා අඩු නමුත් C ට වඩා වැඩිය.'], null],
      3: ['Subtract the units left in C from the units in A.', 'A හි ඒකකවලින් C හි ඉතිරි ඒකක අඩු කරන්න.'],
    },
    done: [
      'Even pieces were heated, then cooled to limit further cooking. Sample C kept 20 of 100 relative units, a loss of 80.',
      'ඒකාකාර කැබලි රත් කර, තවදුරටත් පිසීම සීමා කිරීමට සිසිල් කරන ලදී. C සාම්පලයේ සාපේක්ෂ ඒකක 100 න් 20 ක් ඉතිරි වූ අතර 80 ක් අඩු විය.',
    ],
    cells: (s, ui, t, h) => (h.at(s) === 3 ? ui.cell(t('A · untreated', 'A · ප්‍රතිකාර නොකළ'), 100) + ui.cell(t('C · remaining', 'C · ඉතිරි'), 20) : ''),
  },
  pasteur: {
    bench: 'bst-pasteur-graph',
    job: 28,
    course: foodCourse,
    file: 'pasteurisation-graph',
    title: ['Pasteurisation graph', 'පැස්චරීකරණ ප්‍රස්තාරය'],
    topic: food,
    fixed: [2],
    hints: {
      0: [['The graph does not show mass.', 'ප්‍රස්තාරයේ ස්කන්ධය නොපෙන්වයි.'], ['Read from left to right. Time moves forward.', 'වමේ සිට දකුණට කියවන්න. කාලය ඉදිරියට යයි.'], null],
      1: ['Find the first dot on the highest level.', 'ඉහළම මට්ටමේ ඇති පළමු තිත සොයන්න.'],
      2: ['Count the gaps between the dots, not the dots.', 'තිත් නොව තිත් අතර අන්තර ගණන් කරන්න.'],
      3: [null, ['A hold is level. This part slopes.', 'රඳවා ගැනීම සමතලාය. මෙම කොටස බෑවුම් සහිතය.'], ['Heating slopes upwards. This part falls.', 'රත් වීමේදී රේඛාව ඉහළ යයි. මෙම කොටස පහළ යයි.']],
    },
    done: [
      'The curve rises during heating, stays level from observation 3 to 5 for two intervals, then falls during cooling.',
      'රත් කිරීමේදී වක්‍රය ඉහළ ගොස්, 3 සිට 5 දක්වා නිරීක්ෂණවල අන්තර දෙකක් සමතලාව පැවත, සිසිල් කිරීමේදී පහළ යයි.',
    ],
    cells: (s, ui, t, h) => (h.at(s) === 1 || h.free(s) ? ui.cell(t('Observation', 'නිරීක්ෂණය'), h.val(s, 1)) + ui.cell(t('Relative level', 'සාපේක්ෂ මට්ටම'), [1, 3, 5, 5, 5, 3, 1][h.val(s, 1) - 1]) : ''),
  },
  label: {
    bench: 'bst-food-label',
    job: 29,
    course: foodCourse,
    file: 'food-label',
    title: ['Food label', 'ආහාර ලේබලය'],
    topic: food,
    fixed: [3],
    hints: {
      0: [['M07 identifies the batch.', 'M07 කාණ්ඩය හඳුන්වයි.'], null, ['Sisu Dairy is the brand of the producer.', 'Sisu Dairy යනු නිෂ්පාදකයාගේ සන්නාමයයි.']],
      1: ['One litre is 1000 mL. Find half of it.', 'ලීටරයක් 1000 mL කි. එයින් අඩක් සොයන්න.'],
      2: [['g and mL are units of amount.', 'g හා mL යනු ප්‍රමාණයේ ඒකකයි.'], null, ['pH and °Bx are quality readings.', 'pH හා °Bx යනු ගුණාත්මක පාඨාංකයි.']],
      3: ['Subtract the empty jar from the total.', 'මුළු ස්කන්ධයෙන් හිස් භාජනය අඩු කරන්න.'],
    },
    done: [
      'The label names the product, prints a net volume of 500 mL and carries MFD and EXP dates. The jar holds a net mass of 300 g.',
      'ලේබලයේ නිෂ්පාදනයේ නම, 500 mL ශුද්ධ පරිමාව සහ MFD හා EXP දින ඇතුළත්ය. භාජනයේ ශුද්ධ ස්කන්ධය 300 g කි.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 1 || h.free(s)
        ? ui.cell(t('Bottle', 'බෝතලය'), '½ L') + ui.cell(t('Printed', 'මුද්‍රිත'), h.val(s, 1) + ' mL')
        : h.at(s) === 3
          ? ui.cell(t('With jar', 'භාජනය සමඟ'), '420 g') + ui.cell(t('Empty jar', 'හිස් භාජනය'), '120 g')
          : '',
  },
  powder: {
    bench: 'bst-powder-records',
    job: 30,
    course: foodCourse,
    file: 'food-sample-records',
    title: ['Food sample records', 'ආහාර සාම්පල වාර්තා'],
    topic: food,
    noFree: true,
    hints: {
      0: [['A has a blue part on top of the gold.', 'A හි රන්වන් කොටසට ඉහළින් නිල් කොටසක් ඇත.'], null, ['C has a blue part on top of the gold.', 'C හි රන්වන් කොටසට ඉහළින් නිල් කොටසක් ඇත.']],
      1: ['The two parts add up to 100%.', 'කොටස් දෙකේ එකතුව 100% කි.'],
      2: ['Find 20% of 250 g.', '250 g න් 20% සොයන්න.'],
      3: [['Looks alone cannot give a mass.', 'පෙනුමෙන් පමණක් ස්කන්ධයක් දැනගත නොහැක.'], ['Looks alone cannot name a substance.', 'පෙනුමෙන් පමණක් ද්‍රව්‍යයක් නම් කළ නොහැක.'], null],
    },
    done: [
      'Record B was 100% declared ingredient. A and C held 20% of a second ingredient, which is 50 g in a 250 g sample. Appearance alone needs further evidence.',
      'B වාර්තාවේ 100% ක්ම ප්‍රකාශිත අමුද්‍රව්‍යයයි. A හා C හි 20% ක් දෙවන අමුද්‍රව්‍යයක් වූ අතර එය 250 g සාම්පලයක 50 g කි. පෙනුම පමණක් ප්‍රමාණවත් සාක්ෂියක් නොවේ.',
    ],
  },
  maturity: {
    bench: 'bst-harvest-maturity',
    job: 31,
    course: cropCourse,
    file: 'harvest-maturity',
    title: ['Harvest maturity', 'අස්වනු පරිණතභාවය'],
    topic: crop,
    noFree: true,
    tally: {
      1: {
        label: (k, t) => abc[Math.floor(k / 3)] + ' · ' + [t('pH', 'pH'), t('Firmness', 'දැඩි බව'), t('Brix', 'බ්‍රික්ස්')][k % 3],
        value: (k) => [samples[Math.floor(k / 3)].ph.toFixed(1), samples[Math.floor(k / 3)].firmness + ' N', samples[Math.floor(k / 3)].brix + ' °Bx'][k % 3],
      },
    },
    hints: {
      0: [['A pH meter measures acidity, not force.', 'pH මීටරය මනින්නේ ආම්ලිකතාවයි, බලය නොවේ.'], null, ['A refractometer reads soluble solids.', 'වර්තනමානය ද්‍රාව්‍ය ඝන ද්‍රව්‍ය කියවයි.']],
      2: [null, ['B read 16 N. Look for a larger value.', 'B හි පාඨාංකය 16 N කි. ඊට විශාල අගයක් සොයන්න.'], ['C read the smallest force.', 'C හි බලය අඩුම විය.']],
      3: [['A is firmer than 20 N and below 10 °Brix.', 'A, 20 N ට වඩා දැඩි වන අතර 10 °Brix ට අඩුය.'], null, ['C is softer than 12 N and above 17 °Brix.', 'C, 12 N ට වඩා මෘදු වන අතර 17 °Brix ට වැඩිය.']],
      4: ['Divide 16 by 20, then multiply by 100.', '16, 20 න් බෙදා 100 න් ගුණ කරන්න.'],
    },
    done: [
      'Nine readings were saved. A was firmest at 26 N, B met the order at 13 °Brix and 16 N, and 16 of 20 fruit matched the colour card, which is 80%.',
      'පාඨාංක නවයක් සුරැකිණි. A, 26 N සමඟ දැඩිම විය. B, 13 °Brix හා 16 N සමඟ ඇණවුමට ගැළපිණි. ගෙඩි 20 න් 16 ක් වර්ණ කාඩ්පතට ගැළපුණු අතර එය 80% කි.',
    ],
    cells: (s, ui, t, h) => (h.at(s) === 3 ? ui.cell('°Brix', '10–17') + ui.cell(t('Firmness', 'දැඩි බව'), '12–20 N') : h.at(s) === 4 ? ui.cell(t('Match the card', 'කාඩ්පතට ගැළපෙන'), '16 / 20') : ''),
  },
  refract: {
    bench: 'bst-refractometer',
    job: 32,
    course: cropCourse,
    file: 'mango-refractometer',
    title: ['Mango refractometer', 'අඹ වර්තනමානය'],
    topic: crop,
    fixed: [3],
    tally: { 2: { label: (k, t) => t('Test sample ', 'සාම්පලය පරීක්ෂා කරන්න ') + abc[k], value: (k) => mangoReadings[k] + ' °Brix' } },
    hints: {
      0: [['This scale starts at 42, above the whole target interval.', 'මෙම පරිමාණය ඇරඹෙන්නේ 42 න් වන අතර එය ඉලක්ක පරාසයට ඉහළිනි.'], ['This scale stops at 10, so 17 is off the end.', 'මෙම පරිමාණය 10 න් අවසන් වන බැවින් 17 ඉන් පිටතය.'], null],
      1: ['Water should read zero. Move the boundary onto the 0 line.', 'ජලය ශුන්‍ය දැක්විය යුතුය. මායිම 0 රේඛාවට ගෙන එන්න.'],
      3: ['Add the three readings and divide by three.', 'පාඨාංක තුන එකතු කර තුනෙන් බෙදන්න.'],
      4: [['A reads exactly 10, and the endpoints are included.', 'A හරියටම 10 ක් දක්වන අතර අන්ත ලක්ෂ්‍ය ද ඇතුළත්ය.'], null, ['A and C are also inside 10–17.', 'A හා C ද 10–17 තුළ ඇත.']],
    },
    done: [
      'The 0–32 scale was zeroed with water. The samples read 10, 12 and 14 °Brix, a mean of 12, and all three fall within 10–17.',
      '0–32 පරිමාණය ජලයෙන් ශුන්‍ය කරන ලදී. සාම්පල 10, 12 හා 14 °Brix දැක්වූ අතර මධ්‍යන්‍යය 12 කි. තුනම 10–17 පරාසයේ ඇත.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 1 || h.free(s)
        ? ui.cell(t('Water reference', 'ජල යොමුව'), (h.val(s, 1) > 0 ? '+' : '') + h.val(s, 1) + ' °Brix')
        : h.at(s) === 3
          ? ui.cell(t('Readings', 'පාඨාංක'), '10 · 12 · 14')
          : '',
  },
  latex: {
    bench: 'bst-latex-gel',
    job: 38,
    course: cropCourse,
    file: 'papaya-latex-aloe-gel',
    title: ['Papaya latex and aloe gel', 'පැපොල් කිරි හා කෝමාරිකා ජෙල්'],
    topic: crop,
    noFree: true,
    hints: {
      0: [['A is orange, so it is ripe.', 'A තැඹිලි පැහැති බැවින් එය ඉදී ඇත.'], ['B is a leaf, not a fruit.', 'B යනු පත්‍රයකි, ගෙඩියක් නොවේ.'], null],
      1: [null, ['The drops are liquid, not fibres.', 'බිංදු ද්‍රවයකි, තන්තු නොවේ.'], ['The drops are liquid, not a shell.', 'බිංදු ද්‍රවයකි, කටුවක් නොවේ.']],
      2: [['A is the green upper skin.', 'A යනු කොළ පැහැති ඉහළ පොත්තයි.'], null, ['C is the green lower skin.', 'C යනු කොළ පැහැති පහළ පොත්තයි.']],
      3: ['Subtract the empty jar from the jar with gel.', 'ජෙල් සහිත භාජනයෙන් හිස් භාජනය අඩු කරන්න.'],
      4: [['The milky sample came from the papaya, not the aloe.', 'කිරි පැහැති සාම්පලය ලැබුණේ පැපොල්වලින්, කෝමාරිකාවලින් නොවේ.'], null, ['Neither sample is a juice.', 'සාම්පල දෙකෙන් එකක්වත් යුෂයක් නොවේ.']],
    },
    done: [
      'Milky latex was collected from the mature green papaya, and clear gel from the inner aloe leaf. The gel alone weighed 80 g, and each jar was labelled.',
      'මේරූ කොළ පැහැති පැපොල් ගෙඩියෙන් කිරි පැහැති ලේටෙක්ස් ද, කෝමාරිකා පත්‍රයේ ඇතුළතින් පාරදෘශ්‍ය ජෙල් ද එකතු කරන ලදී. ජෙල්වල ස්කන්ධය 80 g වූ අතර සෑම භාජනයක්ම ලේබල් කරන ලදී.',
    ],
    cells: (s, ui, t, h) => (h.at(s) === 3 ? ui.cell(t('Jar with gel', 'ජෙල් සහිත භාජනය'), '125 g') + ui.cell(t('Empty jar', 'හිස් භාජනය'), '45 g') : ''),
  },
  pump: {
    bench: 'bst-centrifugal-pump',
    job: 34,
    course: pumpCourse,
    file: 'centrifugal-pump',
    title: ['Centrifugal pump', 'කේන්ද්‍රාපසාරී පොම්පය'],
    topic: water,
    noFree: true,
    hints: {
      0: [['An elbow only changes the direction of the pipe.', 'වැලමිටක් කරන්නේ නළයේ දිශාව වෙනස් කිරීම පමණි.'], null, ['A tee splits the flow into two pipes.', 'ටී සන්ධියක් ප්‍රවාහය නළ දෙකකට බෙදයි.']],
      1: [['The suction pipe is already on the inlet.', 'චූෂණ නළය දැනටමත් ඇතුළු කවුළුවට සවි කර ඇත.'], ['The motor turns the shaft. Water does not pass through it.', 'මෝටරය කරන්නේ ඊෂාව කරකැවීමයි. ජලය ඒ තුළින් නොයයි.'], null],
      2: [['Air is what has to be removed.', 'ඉවත් කළ යුත්තේ වාතයයි.'], null, ['Sand would damage the impeller.', 'වැලි මගින් ඉම්පෙලරයට හානි වේ.']],
      3: [['The tank wall does not move.', 'ටැංකි බිත්තිය චලනය නොවේ.'], ['The foot valve only stops reverse flow.', 'පාද කපාටය කරන්නේ ආපසු ගැලීම නැවැත්වීම පමණි.'], null],
      4: ['Add the height below the pump to the height above it.', 'පොම්පයට පහළ උස හා ඉහළ උස එකතු කරන්න.'],
    },
    done: [
      'A foot valve was fitted on the suction pipe, the delivery pipe on the upper outlet, and the casing primed with water. The impeller lifts water through a static head of 4 + 9 = 13 m.',
      'චූෂණ නළයට පාද කපාටයක් ද, ඉහළ පිටවුමට බෙදාහැරීමේ නළය ද සවි කර, කවරය ජලයෙන් පුරවන ලදී. ඉම්පෙලරය 4 + 9 = 13 m ක ස්ථිතික හිසක් හරහා ජලය ඔසවයි.',
    ],
    cells: (s, ui, t, h) => (h.at(s) === 4 ? ui.cell(t('Below the pump', 'පොම්පයට පහළ'), '4 m') + ui.cell(t('Above the pump', 'පොම්පයට ඉහළ'), '9 m') : ''),
  },
  drip: {
    bench: 'bst-drip-line',
    job: 35,
    course: pumpCourse,
    file: 'drip-line',
    title: ['Drip line', 'බිංදු ජල සම්පාදන රේඛාව'],
    topic: water,
    fixed: [4],
    hints: {
      0: [null, ['An end cap closes a pipe.', 'අන්ත පියනක් නළයක් වසා දමයි.'], ['An elbow turns the main and leaves no branch.', 'වැලමිටක් ප්‍රධාන නළය හරවන අතර ශාඛාවක් ඉතිරි නොකරයි.']],
      1: ['Half of 90 cm, measured from the tee.', 'ටී සන්ධියේ සිට මැනූ 90 cm න් අඩක්.'],
      2: ['Add one more 90 cm gap to 135 cm.', '135 cm ට තවත් 90 cm පරතරයක් එකතු කරන්න.'],
      3: ['Add 45 cm to the last dripper at 225 cm.', '225 cm හි අවසන් බිංදුකයට 45 cm එකතු කරන්න.'],
      4: ['Three drippers at 2 L/h each.', 'එකක් 2 L/h බැගින් බිංදුක තුනකි.'],
    },
    done: [
      'A reducing tee feeds the lateral. Drippers sit at 45, 135 and 225 cm, the end cap at 270 cm, and the line delivers 6 L/h.',
      'අඩු කිරීමේ ටී සන්ධියක් පාර්ශ්වික නළයට ජලය සපයයි. බිංදුක 45, 135 හා 225 cm හි ද, අන්ත පියන 270 cm හි ද ඇති අතර රේඛාව 6 L/h සපයයි.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) >= 1 && h.at(s) <= 3 || h.free(s)
        ? ui.cell(t('Drippers', 'බිංදුක'), [h.val(s, 1), 135, h.val(s, 2)].slice(0, h.free(s) || h.at(s) >= 2 ? 3 : 1).join(' · ') + ' cm') +
          (h.free(s) || h.at(s) === 3 ? ui.cell(t('End cap', 'අන්ත පියන'), h.val(s, 3) + ' cm') : '')
        : h.at(s) === 4
          ? ui.cell(t('Drippers', 'බිංදුක'), '3') + ui.cell(t('Each', 'එකක්'), '2 L/h')
          : '',
  },
  spray: {
    bench: 'bst-knapsack-sprayer',
    job: 37,
    course: pumpCourse,
    file: 'knapsack-sprayer',
    title: ['Knapsack sprayer', 'උරහිස් ඉසින යන්ත්‍රය'],
    topic: water,
    noFree: true,
    hints: {
      0: [['The strainer stays still and traps particles.', 'පෙරනය නිශ්චලව සිට අංශු රඳවා ගනී.'], null, ['The lid closes the filling opening.', 'පියන පිරවුම් කවුළුව වසයි.']],
      1: [null, ['The straps only carry the tank.', 'පටි කරන්නේ ටැංකිය දරා සිටීම පමණි.'], ['The lid is not inside the pump.', 'පියන පොම්පය තුළ නැත.']],
      2: [['The tank stores the water.', 'ටැංකිය ජලය ගබඩා කරයි.'], ['The trigger opens and closes the flow.', 'ට්‍රිගරය ප්‍රවාහය විවෘත කර වසයි.'], null],
      3: [['A leak at the handle means a joint is not sealed.', 'මිටෙන් කාන්දු වීමෙන් පෙනෙන්නේ සන්ධියක් මුද්‍රා වී නැති බවයි.'], null, ['No water at the tip means the model is not working.', 'තුඩෙන් ජලය නොඒම යනු ආකෘතිය ක්‍රියා නොකරන බවයි.']],
      4: ['One minute is two 30-second intervals.', 'මිනිත්තුවක් යනු තත්පර 30 කාල පරාස දෙකකි.'],
    },
    done: [
      'The piston and its one-way valves move water from the tank through the hose and trigger to the nozzle. The test collected 300 mL in 30 s, which is 600 mL per minute.',
      'පිස්ටනය හා එහි ඒක දිශා කපාට ජලය ටැංකියේ සිට හෝස් නළය හා ට්‍රිගරය හරහා තුණ්ඩයට ගෙන යයි. පරීක්ෂණයේදී තත්පර 30 කදී 300 mL එකතු වූ අතර එය මිනිත්තුවකට 600 mL කි.',
    ],
    cells: (s, ui, t, h) => (h.at(s) === 4 ? ui.cell(t('Collected', 'එකතු වූ'), '300 mL') + ui.cell(t('Time', 'කාලය'), '30 s') : ''),
  },
  crank: {
    bench: 'bst-piston-crank',
    job: 36,
    course: farmCourse,
    file: 'piston-crankshaft',
    title: ['Piston and crankshaft', 'පිස්ටනය හා දඟර කඳ'],
    topic: farm,
    fixed: [5, 7],
    hints: {
      0: [['The pin joins the piston to the rod. It does not sit in a groove.', 'පින්න පිස්ටනය දණ්ඩට සම්බන්ධ කරයි. එය කට්ටයක නොපිහිටයි.'], null, ['There is only one oil ring, and it sits lower down.', 'ඇත්තේ එක් තෙල් වළල්ලක් පමණි. එය පිහිටන්නේ ඊට පහළිනි.']],
      1: [['The pin joins the piston to the rod. It does not sit in a groove.', 'පින්න පිස්ටනය දණ්ඩට සම්බන්ධ කරයි. එය කට්ටයක නොපිහිටයි.'], ['The compression rings are already in the upper grooves.', 'සම්පීඩන වළලු දැනටමත් ඉහළ කට්ටවල ඇත.'], null],
      2: [null, ['Rings seal against the cylinder wall. They are not a pivot.', 'වළලු සිලින්ඩර බිත්තිය මුද්‍රා කරයි. ඒවා විවර්තනයක් නොවේ.'], ['Rings seal against the cylinder wall. They are not a pivot.', 'වළලු සිලින්ඩර බිත්තිය මුද්‍රා කරයි. ඒවා විවර්තනයක් නොවේ.']],
      3: [['At the centre the rod end would not move up or down.', 'මධ්‍යයේදී දණ්ඩේ කෙළවර ඉහළ පහළ චලනය නොවේ.'], ['The cylinder wall does not rotate.', 'සිලින්ඩර බිත්තිය භ්‍රමණය නොවේ.'], null],
      4: [['The piston goes down and also comes back.', 'පිස්ටනය පහළට ගොස් නැවත ඉහළට ද එයි.'], null, ['Four strokes need two turns of the crank.', 'පහර හතරකට දඟරයේ වට දෙකක් අවශ්‍ය වේ.']],
      5: ['The piston is highest when the crankpin is straight above the shaft.', 'දඟර පින්න ඊෂාවට කෙළින්ම ඉහළින් ඇති විට පිස්ටනය ඉහළම තැන සිටී.'],
      6: ['Half a turn from TDC puts the pin straight below the shaft.', 'TDC සිට වට භාගයක් කරකැවූ විට පින්න ඊෂාවට කෙළින්ම පහළින් පිහිටයි.'],
      7: ['Subtract the depth at TDC from the depth at BDC.', 'BDC හි ගැඹුරෙන් TDC හි ගැඹුර අඩු කරන්න.'],
    },
    done: [
      'Two compression rings, an oil control ring and the piston pin were fitted, and the rod turns on the offset crankpin. One revolution gives two strokes. The depth is 5 mm at TDC and 65 mm at BDC, a stroke of 60 mm.',
      'සම්පීඩන වළලු දෙකක්, තෙල් පාලන වළල්ලක් හා පිස්ටන් පින්න සවි කළ අතර දණ්ඩ විකේන්ද්‍රික දඟර පින්න මත කරකැවේ. එක් වටයකින් පහර දෙකක් ලැබේ. ගැඹුර TDC හි 5 mm ද BDC හි 65 mm ද වන අතර පහරේ දිග 60 mm කි.',
    ],
    cells: (s, ui, t, h) => {
      const i = h.at(s),
        deg = h.free(s) || i === 6 ? h.val(s, 6) : h.val(s, 5);
      return h.free(s) || i === 5 || i === 6
        ? ui.cell(t('Crank angle', 'දඟර කෝණය'), deg + '°') + ui.cell(t('Depth', 'ගැඹුර'), crankDepth(deg).toFixed(0) + ' mm')
        : i === 7
          ? ui.cell('TDC', '5 mm') + ui.cell('BDC', '65 mm')
          : '';
    },
  },
  series: {
    bench: 'bst-series-led',
    job: 39,
    course: smartCourse,
    file: 'series-led-circuit',
    title: ['Series LED circuit', 'ශ්‍රේණිගත LED පරිපථය'],
    topic: smart,
    noFree: true,
    tally: { 4: meter(39) },
    hints: {
      0: [['The battery supplies the energy.', 'බැටරිය ශක්තිය සපයයි.'], null, ['The LED is the part being protected.', 'ආරක්ෂා කෙරෙන කොටස LED එකයි.']],
      1: [['Across the LED a meter reads its voltage, not the loop current.', 'LED එක හරහා සවි කළ මීටරයක් කියවන්නේ එහි වෝල්ටීයතාවයි, පරිපථ ධාරාව නොවේ.'], ['Across the battery a meter reads the supply voltage.', 'බැටරිය හරහා සවි කළ මීටරයක් කියවන්නේ සැපයුම් වෝල්ටීයතාවයි.'], null],
      2: ['Subtract the LED drop from the supply.', 'සැපයුමෙන් LED වෝල්ටීයතා බැස්ම අඩු කරන්න.'],
      3: ['Divide 7 V by 1 kΩ. Volts over kilohms gives milliamps.', '7 V, 1 kΩ න් බෙදන්න. වෝල්ට් කිලෝඕම්වලින් බෙදූ විට මිලිඇම්පියර ලැබේ.'],
      5: [null, ['The voltages are 9 V, 7 V and 2 V.', 'වෝල්ටීයතා 9 V, 7 V හා 2 V වේ.'], ['Only one of the two stays the same.', 'දෙකෙන් එකක් පමණක් නොවෙනස්ව පවතී.']],
    },
    done: [
      'The 1 kΩ resistor limits the current. It has 9 − 2 = 7 V across it, so 7 mA flows. The meter read 7 mA at the battery, the resistor and the LED.',
      '1 kΩ ප්‍රතිරෝධකය ධාරාව සීමා කරයි. එය හරහා 9 − 2 = 7 V ඇති බැවින් 7 mA ගලයි. බැටරිය, ප්‍රතිරෝධකය හා LED යන තුනේදීම මීටරය 7 mA දැක්වීය.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 2 ? ui.cell(t('Supply', 'සැපයුම'), '9 V') + ui.cell('LED', '2 V') : h.at(s) === 3 ? ui.cell(t('Resistor', 'ප්‍රතිරෝධකය'), '1 kΩ') + ui.cell(t('Across it', 'එය හරහා'), '7 V') : '',
  },
  parallel: {
    bench: 'bst-parallel-led',
    job: 40,
    course: smartCourse,
    file: 'parallel-led-circuit',
    title: ['Parallel LED branches', 'සමාන්තර LED ශාඛා'],
    topic: smart,
    noFree: true,
    tally: { 4: meter(40) },
    hints: {
      0: [['A sits before the junction, in series.', 'A පිහිටා ඇත්තේ සන්ධියට පෙර, ශ්‍රේණිගතවය.'], null, ['C is the LED itself.', 'C යනු LED එකමයි.']],
      1: [null, ['7 V is across the 1 kΩ resistor.', '7 V ඇත්තේ 1 kΩ ප්‍රතිරෝධකය හරහාය.'], ['9 V is the whole supply.', '9 V යනු සම්පූර්ණ සැපයුමයි.']],
      2: ['Divide 2 V by 10 kΩ.', '2 V, 10 kΩ න් බෙදන්න.'],
      3: ['Subtract the 0.2 mA of branch B from 7 mA.', '7 mA න් B ශාඛාවේ 0.2 mA අඩු කරන්න.'],
      5: [['B − C would be −6.6 mA, not 7 mA.', 'B − C යනු −6.6 mA වන අතර 7 mA නොවේ.'], null, ['The three currents are 7, 0.2 and 6.8 mA.', 'ධාරා තුන 7, 0.2 හා 6.8 mA වේ.']],
    },
    done: [
      'The 10 kΩ resistor and the LED share the same two junctions, so each has 2 V across it. Branch B carries 0.2 mA and the LED 6.8 mA, which add to the 7 mA in A.',
      '10 kΩ ප්‍රතිරෝධකය හා LED එක එකම සන්ධි දෙක බෙදා ගන්නා බැවින් දෙකම හරහා 2 V ඇත. B ශාඛාවේ 0.2 mA ද LED හි 6.8 mA ද ගලන අතර ඒවායේ එකතුව A හි 7 mA ට සමාන වේ.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 2 ? ui.cell(t('Across B', 'B හරහා'), '2 V') + ui.cell('B', '10 kΩ') : h.at(s) === 3 ? ui.cell(t('Into the junction', 'සන්ධියට'), '7 mA') + ui.cell(t('Branch B', 'B ශාඛාව'), '0.2 mA') : '',
  },
  irrigation: {
    bench: 'bst-auto-irrigation',
    job: 41,
    course: smartCourse,
    file: 'automatic-irrigation',
    title: ['Automatic irrigation', 'ස්වයංක්‍රීය ජල සම්පාදනය'],
    topic: smart,
    fixed: [3],
    hints: {
      0: [null, ['The controller reads the signal. It does not touch the soil.', 'පාලකය සංඥාව කියවයි. එය පස ස්පර්ශ නොකරයි.'], ['The indicator shows the output.', 'දර්ශකය ප්‍රතිදානය පෙන්වයි.']],
      1: [['GND is the reference, not a signal input.', 'GND යනු යොමුවයි, සංඥා ආදානයක් නොවේ.'], ['D6 is used as the output.', 'D6 භාවිත වන්නේ ප්‍රතිදානය ලෙසය.'], null],
      2: [['A5 is the sensor input.', 'A5 යනු සංවේදක ආදානයයි.'], null, ['GND never changes state.', 'GND කිසි විටෙක තත්ත්වය වෙනස් නොකරයි.']],
      3: ['The LED turns on only above 750. Find the largest value that is not above it.', 'LED එක දැල්වෙන්නේ 750 ට වැඩි වූ විට පමණි. ඊට වැඩි නොවන විශාලතම අගය සොයන්න.'],
      4: ['Find the first whole number greater than 750.', '750 ට වැඩි පළමු පූර්ණ සංඛ්‍යාව සොයන්න.'],
      5: [['42% is above 30%.', '42%, 30% ට වැඩිය.'], ['Exactly 30% is not below 30%.', 'හරියටම 30% යනු 30% ට අඩු අගයක් නොවේ.'], null],
    },
    done: [
      'The probe signal enters on A5 and D6 drives the indicator. A reading of 750 keeps D6 LOW, and 751 is the first that turns the watering command on.',
      'සංවේදක සංඥාව A5 හරහා ඇතුළු වන අතර D6 මගින් දර්ශකය ක්‍රියාත්මක වේ. 750 පාඨාංකයේදී D6, LOW ලෙස පවතින අතර ජල සැපයුම් විධානය සක්‍රිය කරන පළමු අගය 751 වේ.',
    ],
    cells: (s, ui, t, h) => {
      const i = h.at(s),
        raw = h.free(s) || i === 4 ? h.val(s, 4) : h.val(s, 3);
      return h.free(s) || i === 3 || i === 4 ? ui.cell('A5', String(raw)) + ui.cell('D6', watering(raw) ? 'HIGH' : 'LOW') : '';
    },
  },
  orchid: {
    bench: 'bst-orchid-pot',
    job: 42,
    course: gardenCourse,
    file: 'pot-an-orchid',
    title: ['Pot an orchid', 'ඕකිඩ් බඳුන්ගත කිරීම'],
    topic: flora,
    hints: {
      0: [['A sealed pot traps water around the roots.', 'සිදුරු නැති බඳුනක මුල් වටා ජලය රැඳේ.'], null, ['A glass vase has no drainage openings.', 'වීදුරු මල් බඳුනක ජලය බැස යාමට සිදුරු නැත.']],
      1: [['Healthy exposed roots still take up water.', 'නිරෝගී නිරාවරණ මුල් තවමත් ජලය උරා ගනී.'], ['Firm green roots are alive. Keep them.', 'තද කොළ පැහැති මුල් ජීවමානයි. ඒවා තබා ගන්න.'], null],
      2: ['A 1∶1 ratio means equal parts. Halve the six scoops.', '1∶1 අනුපාතය යනු සමාන කොටස්ය. හැඳි හය දෙකට බෙදන්න.'],
      3: ['Find two thirds of six scoops.', 'හැඳි හයෙන් තුනෙන් දෙකක් සොයන්න.'],
      4: [['Tight packing keeps the crown wet and airless.', 'තදින් ඇසිරීමෙන් කිරුළ තෙත්ව හා වාතය නොමැතිව පවතී.'], null, ['Roots left under water get no air.', 'ජලයේ ගිලී ඇති මුල්වලට වාතය නොලැබේ.']],
    },
    done: [
      'The slotted pot was chosen and dead roots removed. Three scoops of charcoal and three of tile made the medium, four scoops went in first, and the orchid was topped up, tied loosely to the stake and watered.',
      'සිදුරු සහිත බඳුන තෝරා මළ මුල් ඉවත් කරන ලදී. අඟුරු හැඳි තුනක් හා උළු කැබලි හැඳි තුනකින් මාධ්‍යය සාදා, පළමුව හැඳි හතරක් පුරවා, ඕකිඩ් පැළය වටා ඉතිරිය පුරවා, රිටට ලිහිල්ව බැඳ ජලය දමන ලදී.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 2 || h.free(s)
        ? ui.cell(t('Charcoal', 'අඟුරු'), String(h.val(s, 2))) + ui.cell(t('Tile', 'උළු කැබලි'), String(6 - h.val(s, 2)))
        : h.at(s) === 3
          ? ui.cell(t('In the pot', 'බඳුනේ'), h.val(s, 3) + ' / 6')
          : '',
  },
  foliage: {
    bench: 'bst-cut-foliage',
    job: 43,
    course: gardenCourse,
    file: 'cut-foliage',
    title: ['Cut foliage', 'කැපූ පත්‍ර'],
    topic: flora,
    fixed: [3],
    hints: {
      0: [['Spots lower the grade.', 'ලප නිසා ශ්‍රේණිය පහත වැටේ.'], ['Yellowing shows the leaf is ageing.', 'කහ වීමෙන් පෙනෙන්නේ පත්‍රය වයසට යන බවයි.'], null],
      1: [['Hard rubbing scratches the leaf surface.', 'තදින් ඇතිල්ලීමෙන් පත්‍ර මතුපිට සීරේ.'], null, ['Wrapping keeps the dust on the leaves.', 'එතීමෙන් දූවිලි පත්‍ර මතම රැඳේ.']],
      2: ['Subtract the final length from the starting length.', 'ආරම්භක දිගෙන් අවසාන දිග අඩු කරන්න.'],
      3: ['Divide the 10 g lost by 200 g, then multiply by 100.', 'අඩු වූ 10 g, 200 g න් බෙදා 100 න් ගුණ කරන්න.'],
      4: [['The paper cannot pass the solution into the stem.', 'කඩදාසියට ද්‍රාවණය නටුව තුළට යැවිය නොහැක.'], ['Folding damages the leaves.', 'නැමීමෙන් පත්‍රවලට හානි වේ.'], null],
    },
    done: [
      'The even green leaf was chosen and rinsed gently. Cutting 5 cm underwater left a 30 cm stem, the sample lost 5% of its mass, and the cut ends stood in solution before sleeving.',
      'ඒකාකාර කොළ පැහැති පත්‍රය තෝරා මෘදුව සෝදන ලදී. ජලය යට 5 cm කැපීමෙන් 30 cm නටුවක් ඉතිරි විය. සාම්පලයේ ස්කන්ධයෙන් 5% අඩු වූ අතර, කැපූ කෙළවර ද්‍රාවණයේ තබා පසුව ආවරණ කරන ලදී.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 2 || h.free(s)
        ? ui.cell(t('Removed', 'ඉවත් කළ'), h.val(s, 2) + ' cm') + ui.cell(t('Stem left', 'ඉතිරි නටුව'), 35 - h.val(s, 2) + ' cm')
        : h.at(s) === 3
          ? ui.cell(t('Start', 'ආරම්භය'), '200 g') + ui.cell(t('Now', 'දැන්'), '190 g')
          : '',
  },
  anthurium: {
    bench: 'bst-anthurium-pack',
    job: 44,
    course: gardenCourse,
    file: 'pack-anthuriums',
    title: ['Pack anthuriums', 'ඇන්තූරියම් ඇසිරීම'],
    topic: flora,
    hints: {
      0: [null, ['The buyer asked for long stems.', 'ගැනුම්කරු ඉල්ලුවේ දිගු නටුය.'], ['A bruise stays visible after packing.', 'තැළුමක් ඇසිරීමෙන් පසුවත් පෙනේ.']],
      1: [['Crushing blocks the water-conducting vessels.', 'තැළීමෙන් ජලය ගෙන යන නාල අවහිර වේ.'], ['The coloured spathe is the part being sold.', 'විකිණෙන කොටස වර්ණවත් ස්පේතයයි.'], null],
      2: [['Loose water soaks the carton.', 'නිදහස් ජලය පෙට්ටිය තෙත් කරයි.'], null, ['A bare cut end dries out.', 'නිරාවරණ කැපුම් කෙළවර වියළේ.']],
      3: ['Divide 15 flowers by 5 per carton.', 'මල් 15, පෙට්ටියකට 5 බැගින් බෙදන්න.'],
      4: [['Heads stacked together rub and bruise.', 'එකට ගොඩ ගැසූ මල් එකිනෙක ඇතිල්ලී තැළේ.'], ['Blocked holes stop the air moving.', 'සිදුරු අවහිර කළ විට වාතය ගමන් නොකරයි.'], null],
    },
    done: [
      'Flower A met the grade. The base was recut 5 cm underwater and wrapped in damp cotton. Fifteen flowers at five per carton need three cartons, each sleeved with heads alternating.',
      'A මල ශ්‍රේණියට ගැළපිණි. නටුවේ පාදම ජලය යට 5 cm නැවත කපා තෙත් පුළුන්වලින් ඔතන ලදී. පෙට්ටියකට පහ බැගින් මල් පහළොවකට පෙට්ටි තුනක් අවශ්‍ය වන අතර, මල් ආවරණ කර හිස් මාරුවෙන් මාරුවට තබන ලදී.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 3 || h.free(s) ? ui.cell(t('Flowers', 'මල්'), '15') + ui.cell(t('Cartons', 'පෙට්ටි'), h.val(s, 3) + ' × 5 = ' + h.val(s, 3) * 5) : '',
  },
  centre: {
    bench: 'bst-centrepiece',
    job: 45,
    course: gardenCourse,
    file: 'table-centrepiece',
    title: ['Table centrepiece', 'මේස මධ්‍ය සැරසිල්ල'],
    topic: flora,
    hints: {
      0: [['A tall vase blocks the view across the table.', 'උස මල් බඳුනක් මේසය හරහා දර්ශනය අවහිර කරයි.'], null, ['A narrow stand tips over easily.', 'පටු ආධාරකයක් පහසුවෙන් පෙරළේ.']],
      1: [['Dry foam gives the stems no water.', 'වියළි ෆෝම් නටුවලට ජලය නොසපයයි.'], ['Foam on the rim can slide off.', 'ගැට්ට මත තැබූ ෆෝම් ලිස්සා වැටිය හැක.'], null],
      2: ['Subtract the 8 cm base from the 24 cm total.', '24 cm මුළු උසෙන් 8 cm පාදම අඩු කරන්න.'],
      3: [['Foliage above the flowers hides them.', 'මල්වලට ඉහළින් ඇති පත්‍ර ඒවා වසයි.'], null, ['From the other seats the foam would still show.', 'අනෙක් ආසනවලට ෆෝම් තවමත් පෙනේ.']],
      4: [['Accents hidden behind a bloom cannot be seen.', 'මලක් පිටුපස සැඟවුණු උච්චාරණ මල් නොපෙනේ.'], ['Guests on the right would see no accent colour.', 'දකුණු පස අමුත්තන්ට උච්චාරණ වර්ණය නොපෙනේ.'], null],
    },
    done: [
      'A low wide bowl holds soaked, secured foam. The flowers stand 16 cm above the 8 cm base for a 24 cm total, foliage rings the rim and accent flowers repeat around the centre.',
      'පහත් පළල් බඳුනක තෙමා සවි කළ ෆෝම් ඇත. 8 cm පාදමට ඉහළින් මල් 16 cm ක් උසින් පිහිටන අතර මුළු උස 24 cm කි. ගැට්ට වටා පත්‍ර ද මධ්‍යය වටා උච්චාරණ මල් ද යොදා ඇත.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 2 || h.free(s) ? ui.cell(t('Above the rim', 'ගැට්ටට ඉහළින්'), h.val(s, 2) + ' cm') + ui.cell(t('Total', 'මුළු උස'), 8 + h.val(s, 2) + ' cm') : '',
  },
  garden: {
    bench: 'bst-home-garden',
    job: 46,
    course: gardenCourse,
    file: 'home-garden-plan',
    title: ['Home garden plan', 'ගෙවතු සැලැස්ම'],
    topic: flora,
    hints: {
      0: [null, ['The front door must stay clear.', 'ඉදිරි දොර අවහිර නොවිය යුතුය.'], ['The driveway must stay clear for vehicles.', 'රථ ගාල් මාර්ගය වාහන සඳහා නිදහස්ව තිබිය යුතුය.']],
      1: ['Convert 6 m to centimetres, then divide by 100.', '6 m සෙන්ටිමීටරවලට හරවා 100 න් බෙදන්න.'],
      2: [['Loose stones are hard and unstable for play.', 'ලිහිල් ගල් සෙල්ලමට තද හා අස්ථාවරය.'], null, ['A hedge across the space would close it off.', 'ඉඩ හරහා වැටක් යෙදුවහොත් එය වැසී යයි.']],
      3: [['The entrance must stay clear.', 'පිවිසුම නිදහස්ව තිබිය යුතුය.'], ['The middle of the lawn is the play space.', 'තණ පිටියේ මැද සෙල්ලම් ඉඩයි.'], null],
      4: [['Flowers behind the house cannot be seen from the road.', 'නිවස පිටුපස ඇති මල් පාරට නොපෙනේ.'], null, ['Pots would block the driveway.', 'මල් පෝච්චිවලින් රථ ගාල් මාර්ගය අවහිර වේ.']],
    },
    done: [
      'The bench sits in the shade of the tree. A 6 m path is 6 cm on the 1∶100 plan. An open lawn gives play space, kitchen beds use the sunny rear strip, and low borders face the road and the east window.',
      'බංකුව ගසේ සෙවණේ තබා ඇත. 6 m මාවත 1∶100 සැලැස්මේ 6 cm කි. විවෘත තණ පිටිය සෙල්ලම් ඉඩ සපයන අතර, එළවළු පාත්ති හිරු එළිය ලැබෙන පසුපස තීරුවේ ද, පහත් මල් මායිම් පාර හා නැගෙනහිර ජනේලය දෙසට ද යොදා ඇත.',
    ],
    cells: (s, ui, t, h) =>
      h.at(s) === 1 || h.free(s) ? ui.cell(t('On the plan', 'සැලැස්මේ'), h.val(s, 1) + ' cm') + ui.cell(t('On the ground', 'බිම මත'), h.val(s, 1) + ' m') : '',
  },
};
