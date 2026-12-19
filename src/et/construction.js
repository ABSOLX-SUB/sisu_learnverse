import { missions } from './course.js';

// All dimensions are exercise values. Each checkpoint describes an action on the virtual bench.
const dial = (prompt, min, max, step, target, unit, hint) => ({
  prompt,
  min,
  max,
  step,
  target,
  unit,
  hint,
  kind: 'dial',
});
const tool = (prompt, options, hint, count = 1) => ({
  prompt,
  options: options.split('|'),
  hint,
  count,
  kind: 'tool',
});
const place = (prompt, count, hint) => ({ prompt, count, hint, kind: 'place' });
const sand = (mock = false) => [
  dial(
    mock
      ? 'Fill the damp sample to 150 mL. / තෙත් වැලි 150 mL දක්වා පුරවන්න.'
      : 'Match the 120 mL damp sample on the left. / වම්පස නියැදිය මෙන් තෙත් වැලි 120 mL දක්වා පුරවන්න.',
    80,
    160,
    5,
    mock ? 150 : 120,
    'mL',
    mock ? 'D = 150 mL' : 'D = 120 mL',
  ),
  tool(
    'Remove the air between the grains. / වැලි අතර වාතය ඉවත් කරන්න.',
    'Add water / ජලය දමන්න|Tap cylinder / තට්ටු කරන්න|Add sand / වැලි දමන්න',
    'Cover the grains before stirring. / කලවම් කිරීමට පෙර වැලි වැසෙන සේ ජලය දමන්න.',
  ),
  tool(
    'Settle the sample. / වැලි නිරවුල් කරන්න.',
    'Stir & settle / කලවම් කර තබන්න|Drain / ජලය ඉවත් කරන්න|Compact / තද කරන්න',
    'Stir gently and wait for the level to stop changing. / සෙමින් කලවම් කර මට්ටම ස්ථාවර වන තෙක් සිටින්න.',
  ),
  mock
    ? dial(
        'Correct a 24 L batch. D = 150 mL, d = 120 mL. / ලීටර් 24 සඳහා නිවැරදි පරිමාව සොයන්න. D = 150 mL, d = 120 mL.',
        22,
        34,
        1,
        30,
        'L',
        '24 × D ÷ d',
      )
    : dial(
        'Find bulking. Damp 120 mL, settled 100 mL. / පිපුම සොයන්න. තෙත් 120 mL, නිරවුල් 100 mL.',
        0,
        40,
        1,
        20,
        '%',
        '100 × (120 − 100) ÷ 100',
      ),
];
const corner = (mock = false) => [
  dial(
    'Set the return for a square corner. Base 300 mm, diagonal 500 mm. / පාදය 300 mm හා විකර්ණය 500 mm වන සෘජුකෝණී මුල්ලේ අනෙක් පැත්ත සකසන්න.',
    300,
    500,
    10,
    400,
    'mm',
    '300² + ?² = 500²',
  ),
  tool(
    'Start the header course at the corner. / මුල්ලෙන් බඩගල් වරිය අරඹන්න.',
    'Quoin header / මුල් බඩගල|Stretcher / දිග්ගල|Half bat / අඩ ගල',
    'Show the short end of the brick. / ගඩොලේ කෙටි මුහුණ පෙන්වන්න.',
  ),
  tool(
    'Break the vertical joint beside the first header. / පළමු බඩගල අසල සිරස් මූට්ටුව කඩන්න.',
    'Queen closer / දිගට පළු කළ ගල|Full header / සම්පූර්ණ බඩගල|Leave gap / ඉඩ තබන්න',
    'Use a brick cut lengthwise. / දිග අතට දෙකට වෙන් කළ ගල යොදන්න.',
  ),
  place(
    'Lay the remaining corner sections. / මුල්ලේ ඉතිරි කොටස් තබන්න.',
    4,
    'Select each vacant section. / හිස් කොටස් තෝරන්න.',
  ),
  tool(
    'Complete the second course on this face. / මේ මුහුණේ දෙවැනි වරිය සම්පූර්ණ කරන්න.',
    'Stretchers / දිග්ගල්|Headers again / නැවත බඩගල්|Stack joints / මූට්ටු එක පෙළට',
    'Alternate header and stretcher courses. / බඩගල් හා දිග්ගල් වරි මාරුවෙන් මාරුවට යොදන්න.',
  ),
  ...(mock
    ? [
        tool(
          'Check the vertical face. / සිරස් බව පරීක්ෂා කරන්න.',
          'Plumb bob / ලඹය|Measuring tape / මිනුම් පටිය|Gauge box / මිනුම් පෙට්ටිය',
          'Use gravity to establish a vertical line. / සිරස් රේඛාව ලැබීමට ගුරුත්වය භාවිත කරන්න.',
        ),
      ]
    : []),
];
const joint = (mock = false) => [
  tool(
    'Transfer the crossing width. / හරස් වන පළල ලකුණු කරන්න.',
    'Use mating piece / අනෙක් කැබැල්ල|Guess / අනුමාන කරන්න|Use length / දිග ගන්න',
    'Mark both shoulders using the actual piece. / සැබෑ කැබැල්ලෙන් දෙපස ලකුණු කරන්න.',
  ),
  dial(
    mock
      ? 'First recess 14 mm. Set the other for a flush 30 mm joint. / මුල් කැපුම 14 mm. 30 mm මූට්ටුව සමතලා කරන්න.'
      : 'Mark half the 50 mm timber thickness. / 50 mm දැවයේ ඝනකමෙන් අඩක් ලකුණු කරන්න.',
    5,
    30,
    1,
    mock ? 16 : 25,
    'mm',
    mock ? '14 + ? = 30' : '50 ÷ 2',
  ),
  tool(
    'Choose the face of the second recess. / දෙවන කැපුම සඳහා මුහුණ තෝරන්න.',
    'Opposite face / විරුද්ධ මුහුණ|Same face / එකම මුහුණ|Both edges / දාර දෙක',
    'One opening faces up and the other down. / එක් කැපුමක් ඉහළට හා අනෙක පහළට යොදන්න.',
  ),
  tool(
    'Check the joint before fastening. / සවි කිරීමට පෙර මූට්ටුව පරීක්ෂා කරන්න.',
    'Dry fit / සවි කර බලන්න|Glue first / මුලින් අලවන්න|Force fit / තදින් ගසන්න',
    'The two top faces should be flush. / ඉහළ මුහුණු සමතලා විය යුතුය.',
  ),
];
const tasks = {
  0: sand(),
  1: [
    tool(
      'Prepare the first 50 mL in the cylinder. / සිලින්ඩරයේ මුල් 50 mL සකසන්න.',
      'Solution / ද්‍රාවණය|Dry sand / වියළි වැලි|Silt / රොන්මඩ',
      'Start with the liquid. / ද්‍රාවණයෙන් ආරම්භ කරන්න.',
    ),
    dial('Add the sample up to 100 mL. / නියැදිය 100 mL දක්වා දමන්න.', 50, 140, 5, 100, 'mL', '100 mL'),
    tool(
      'Top up to 150 mL and mix. / 150 mL දක්වා පුරවා මිශ්‍ර කරන්න.',
      'Seal & shake / වසා සොලවන්න|Drain / හිස් කරන්න|Read now / දැන් මනින්න',
      'Disperse the fines. / සියුම් අංශු මිශ්‍ර කරන්න.',
    ),
    dial(
      'Advance the simulation clock for settling. / නිරවුල් වීමට කාලය සකසන්න.',
      0,
      6,
      1,
      3,
      'h',
      '180 min',
    ),
    dial(
      'Sand depth 80 mm. Silt layer 4 mm. Find the silt percentage. / වැලි උස 80 mm. රොන්මඩ තට්ටුව 4 mm. රොන්මඩ ප්‍රතිශතය සොයන්න.',
      0,
      12,
      1,
      5,
      '%',
      '100 × 4 ÷ 80',
    ),
  ],
  2: corner(),
  3: [
    tool(
      'Prepare the 400 × 300 mm mould. / 400 × 300 mm අච්චුව සකසන්න.',
      'Check diagonals / විකර්ණ බලන්න|Pour first / මුලින් වත් කරන්න|Oil the mesh / කම්බිවල තෙල් ගාන්න',
      'Check the mould is square. / අච්චුවේ සෘජුකෝණී බව බලන්න.',
    ),
    place(
      'Seat the four cover spacers. / ආවරණ දුර තබන ආධාරක හතර සවි කරන්න.',
      4,
      'Support each corner. / කොන් හතරට ආධාර දෙන්න.',
    ),
    tool(
      'Fit the reinforcement. / වැරගැන්වුම සවි කරන්න.',
      'Secure mesh / දැල බඳින්න|Remove spacers / ආධාරක ඉවත් කරන්න|Fill mould / අච්චුව පුරවන්න',
      'Maintain cover below the steel. / කම්බිවලට යටින් ආවරණ දුර තබන්න.',
    ),
    dial(
      'Set the concrete volume for a 400 × 300 × 50 mm lid. / 400 × 300 × 50 mm පියනට කොන්ක්‍රීට් පරිමාව සකසන්න.',
      1,
      12,
      0.5,
      6,
      'L',
      '400 × 300 × 50 ÷ 1 000 000',
    ),
    tool(
      'Finish the casting. / වාත්තු කිරීම නිම කරන්න.',
      'Compact, level & cure / තද කර මට්ටම් කර පදම් කරන්න|Strip now / දැන් ගලවන්න|Lift the mesh / දැල ඔසවන්න',
      'Avoid voids and moisture loss. / හිස්තැන් හා තෙතමනය අහිමි වීම වළක්වන්න.',
    ),
  ],
  4: [
    dial(
      'Cut four 169 mm legs. Add 150 mm for hooks and deduct 60 mm. / 169 mm පාද හතරට 150 mm එකතු කර 60 mm අඩු කරන්න.',
      730,
      790,
      2,
      766,
      'mm',
      '4 × 169 + 150 − 60',
    ),
    tool(
      'Form each corner of the square loop. / සමචතුරස්‍රයේ කොන් නවන්න.',
      'Bend 90° / 90° නවන්න|Bend 60° / 60° නවන්න|Bend 45° / 45° නවන්න',
      'Each turn is a quarter circle. / එක් වංගුවක් වටයෙන් හතරෙන් එකකි.',
      3,
    ),
    tool(
      'Check the closed loop against the template. / ආකෘතිය මත වළල්ල පරීක්ෂා කරන්න.',
      'Check diagonals & hooks / විකර්ණ හා කොකු|Check colour / වර්ණය|Measure one side / එක් පැත්තක්',
      'Opposite corners reveal skew. / විරුද්ධ කොන් මැනීමෙන් ඇදය හඳුනාගන්න.',
    ),
  ],
  5: [
    tool(
      'Identify the 150 mm cube before filling. / පිරවීමට පෙර 150 mm කුට්ටිය හඳුනාගන්න.',
      'Label batch / කාණ්ඩය ලකුණු කරන්න|Remove mould / අච්චුව ඉවත් කරන්න|Test load / බර යොදන්න',
      'Keep a sample ID. / නියැදි අංකය තබා ගන්න.',
    ),
    dial(
      'Set strokes per layer for this classroom model. / මෙම ආකෘතියේ එක් තට්ටුවකට පහර ගණන සකසන්න.',
      15,
      50,
      5,
      35,
      '×',
      '105 ÷ 3',
    ),
    tool(
      'Fill and compact three equal layers. / සමාන තට්ටු තුනක් පුරවා තද කරන්න.',
      'Add layer / තට්ටුවක් දමන්න|Test now / දැන් පරීක්ෂා කරන්න|Demould / අච්චුව ගලවන්න',
      'Fill one third per turn. / එක් වාරයකදී තුනෙන් එකක් පුරවන්න.',
      3,
    ),
    tool(
      'Prepare the sample for testing. / පරීක්ෂණයට නියැදිය සකසන්න.',
      'Level, label & cure / මට්ටම් කර ලකුණු කර පදම් කරන්න|Dry in sun / අව්වේ වියළන්න|Test wet mix / මිශ්‍රණය පරීක්ෂා කරන්න',
      'Advance through the simulated curing period. / පදම් වන කාලය අවසන් කරන්න.',
    ),
    dial(
      'Failure load 450 kN. Find stress on the 150 × 150 mm face. / බිඳුම් භාරය 450 kN. 150 × 150 mm මුහුණේ ආතතිය සොයන්න.',
      5,
      35,
      1,
      20,
      'MPa',
      '450 000 ÷ (150 × 150)',
    ),
  ],
  6: [
    dial(
      'Set strokes per layer for the slump cone. / බැහුම් කේතුවේ එක් තට්ටුවක පහර ගණන සකසන්න.',
      10,
      40,
      5,
      25,
      '×',
      '75 ÷ 3',
    ),
    tool(
      'Fill the cone in three layers. / කේතුව තට්ටු තුනකින් පුරවන්න.',
      'Fill & rod / පුරවා කූරෙන් තද කරන්න|Lift / ඔසවන්න|Tilt / ඇල කරන්න',
      'Compact each layer evenly. / සෑම තට්ටුවක්ම සමානව තද කරන්න.',
      3,
    ),
    tool(
      'Strike off and remove the mould. / මට්ටම් කර අච්චුව ඉවත් කරන්න.',
      'Lift vertically / සිරස්ව ඔසවන්න|Twist / කරකවන්න|Slide / තල්ලු කරන්න',
      'Do not disturb the shape. / හැඩය වෙනස් නොකරන්න.',
    ),
    dial(
      'Cone 300 mm. Centre height 235 mm. Record the drop. / කේතුව 300 mm. මැද උස 235 mm. බැහුම සටහන් කරන්න.',
      0,
      100,
      5,
      65,
      'mm',
      '300 − 235',
    ),
  ],
  7: joint(),
  8: [
    tool(
      'Locate the roof batten joint. / රීප්ප මූට්ටුව පිහිටුවන්න.',
      'Over rafter / පරාලය මත|Between rafters / පරාල අතර|Past edge / දාරයෙන් පිටත',
      'Both ends need support. / කෙළවර දෙකටම ආධාර අවශ්‍යයි.',
    ),
    dial(
      'Set the bevel for equal rise and run. / සමාන උස හා දිග සඳහා කෝණය සකසන්න.',
      15,
      75,
      5,
      45,
      '°',
      '90° ÷ 2',
    ),
    dial(
      'Mark the run on a 25 mm thick batten. / ඝනකම 25 mm නම් තිරස් දිග සකසන්න.',
      10,
      45,
      1,
      25,
      'mm',
      'At 45°, run = rise. / 45° දී දිග = උස.',
    ),
    tool(
      'Fit the two sloping faces. / බෑවුම් මුහුණු සම්බන්ධ කරන්න.',
      'Match over support / ආධාරකය මත ගළපන්න|Leave a gap / හිඩැසක් තබන්න|Turn sideways / පැත්තට හරවන්න',
      'The seam should close above the rafter. / මූට්ටුව පරාලය මත වැසිය යුතුය.',
    ),
  ],
  9: [
    dial(
      'Fit three 300 mm tiles across 904 mm. Choose the joint width. / 904 mm තුළ 300 mm උළු තුනක් සඳහා මූට්ටුවේ පළල සකසන්න.',
      0,
      8,
      1,
      2,
      'mm',
      '(904 − 900) ÷ 2',
    ),
    tool(
      'Prepare the adhesive bed. / ඇලවුම් ස්තරය සකසන්න.',
      'Comb in one direction / එක දිශාවකට අදින්න|Swirl / වටයට අදින්න|Spot dots / තිත් තබන්න',
      'Air needs an escape path. / වාතය පිටවීමට මාර්ගයක් අවශ්‍යයි.',
    ),
    place(
      'Lay the six tiles with spacers. / පරතර තබා උළු හය අතුරන්න.',
      6,
      'Fill every empty position. / හිස් තැන් සියල්ල පුරවන්න.',
    ),
    tool(
      'Inspect before grouting. / මූට්ටු පිරවීමට පෙර පරීක්ෂා කරන්න.',
      'Check level & edges / මට්ටම හා දාර බලන්න|Grout now / දැන් පුරවන්න|Remove tiles / උළු ඉවත් කරන්න',
      'Check for raised edges. / ඉහළට මතු වූ දාර බලන්න.',
    ),
  ],
  74: [
    dial(
      'Measure the gross area of a 4 × 2.8 m wall. / 4 × 2.8 m බිත්තියේ මුළු වර්ගඵලය සොයන්න.',
      9,
      13,
      0.1,
      11.2,
      'm²',
      '4 × 2.8',
    ),
    tool(
      'Adjust the bill for a 0.9 × 2.1 m door. / 0.9 × 2.1 m දොර සඳහා ප්‍රමාණය සකසන්න.',
      'Deduct opening / විවරය අඩු කරන්න|Add opening / විවරය එකතු කරන්න|Ignore / නොසලකන්න',
      'Only count the solid wall. / බිත්තිය පමණක් ගණන් කරන්න.',
    ),
    dial(
      'Wall 11.2 m², door 0.9 × 2.1 m. Enter the net wall area. / බිත්තිය 11.2 m², දොර 0.9 × 2.1 m. ශුද්ධ වර්ගඵලය සොයන්න.',
      9.01,
      10.01,
      0.01,
      9.31,
      'm²',
      '11.2 − (0.9 × 2.1)',
    ),
  ],
  78: sand(true),
  79: corner(true),
  81: joint(true),
};
const theory = {
  0: 'තෙත් වැලි කැට වටා ඇති තුනී ජල පටල නිසා කැට අතර පරතරය වැඩි වේ. ජලයේ ගිල්වූ පසු වැලි කැට ළං වේ. පිපුම ගණනය කිරීමට පරිමා වෙනස නිරවුල් වූ වැලි පරිමාවෙන් බෙදන්න.',
  1: 'විශාල වැලි කැට මුලින්ම පතුලට වැටේ. සියුම් රොන්මඩ පසුව ඒ මත තැන්පත් වේ. රොන්මඩ තට්ටුවේ ඝනකම වැලි තට්ටුවේ උසට සාපේක්ෂව මනින්න.',
  2: 'ඉංග්‍රීසි බැම්මක දිග්ගල් හා බඩගල් වරි මාරුවෙන් මාරුවට යෙදේ. සිරස් මූට්ටු එකම රේඛාවකට නොපැමිණීම නිසා ගඩොල් එකිනෙක බැඳේ.',
  3: 'ආධාරක මඟින් කම්බි දැල අච්චුවේ පතුලට ඉහළින් රඳවා ගනී. එවිට දැලට යටින් ද කොන්ක්‍රීට් ආවරණයක් ලැබේ. පරිමාව දිග, පළල හා ඝනකම ගුණ කර සොයන්න.',
  4: 'කම්බිය නැමෙන තැන වක්‍රයක් ඇති වේ. අවශ්‍ය මුළු දිග ගණනය කරන විට කොකු සඳහා දිග එකතු කර ආකෘතියේ සඳහන් නැමුම් අඩු කිරීම් යොදන්න.',
  5: 'සමාන තට්ටු වශයෙන් කොන්ක්‍රීට් තද කිරීමෙන් වායු හිස්තැන් අඩු වේ. සම්පීඩන ශක්තිය සෙවීමට බිඳුම් භාරය භාරය යෙදූ මුහුණේ වර්ගඵලයෙන් බෙදන්න.',
  6: 'කේතුව ඉවත් කළ පසු මිශ්‍රණය පහළට බසී. මුල් උස හා කොන්ක්‍රීට් මැද අවසාන උස අතර වෙනස බැහුමයි.',
  7: 'කැපුම් දෙක එකිනෙකට මුහුණලා තැබූ විට දැව කැබලි දෙක හරස් වී බැඳේ. කැපුම් ගැඹුරු දෙකේ එකතුව දැවයේ ඝනකමට සමාන වූ විට ඉහළ මුහුණු සමතලා වේ.',
  8: 'රීප්ප දෙකේ කෙළවර පරාලය මත තැබූ විට දෙකටම ආධාර ලැබේ. අංශක 45ක කැපුමේ සිරස් හා තිරස් දුර සමාන වේ.',
  9: 'එක පේළියක උළු තුනක් අතර ඇත්තේ අභ්‍යන්තර මූට්ටු දෙකයි. උළු තුනේ පළල අඩු කර ඉතිරි දුර දෙකට බෙදා එක් මූට්ටුවක පළල සොයන්න.',
  74: 'දොර තිබෙන කොටසට බිත්ති ද්‍රව්‍ය අවශ්‍ය නැත. බිත්තියේ මුළු වර්ගඵලයෙන් දොර විවරයේ වර්ගඵලය අඩු කර ශුද්ධ වර්ගඵලය ලබාගන්න.',
};
export const builds = missions
  .filter((m) => m.zone === 0)
  .map((m) => ({ ...m, actions: tasks[m.id], theorySi: theory[{ 78: 0, 79: 2, 81: 7 }[m.id] ?? m.id] }));
export function attempt(action, state, value) {
  if (action.kind === 'dial') return value === action.target;
  if (action.kind === 'place')
    return Number.isInteger(value) && value >= 0 && value < action.count && !state.includes(value);
  return value === 0;
}
export const earned = (errors) => (errors === 0 ? 3 : errors < 3 ? 2 : 1);
export function bank(student, item, score) {
  student.yard ??= {};
  student.yard[item.key] = Math.max(score, best(student, item));
}
export function best(student, item) {
  const score = student.yard?.[item.key];
  return [1, 2, 3].includes(score) ? score : 0;
}
