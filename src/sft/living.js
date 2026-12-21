import { lessonTools } from '../bst/lesson-tools.js';

// Guide pp. 11–17. Each station closes with a separate transfer question.
export const jobs = [
  [
    'cells',
    'Compare two cells~සෛල දෙකක් සසඳමු',
    'No chloroplasts are visible in an onion bulb cell. Is it an animal cell?~ළූණු බල්බ සෛලයක හරිතලව නොපෙනේ. එය සත්ත්ව සෛලයක් ද?',
    [
      'No, look for a wall and a large vacuole~නැහැ, බිත්තිය හා විශාල රික්තකය බලන්න',
      'Yes, it must be~ඔව්, අනිවාර්යයෙන්ම',
      'It must be bacterial~එය බැක්ටීරියාවක්මයි',
    ],
    'A bulb stores food underground. Plant cells there can lack chloroplasts.~බල්බය පොළොව යට ආහාර ගබඩා කරයි. එහි ශාක සෛලවල හරිතලව නැති විය හැකියි.',
  ],
  [
    'sources',
    'Sort energy and carbon sources~ශක්ති හා කාබන් ප්‍රභව වෙන් කරමු',
    'Does using oxygen tell us the carbon source?~ඔක්සිජන් භාවිතයෙන් කාබන් ප්‍රභවය දැනගත හැකිද?',
    [
      'No, we need separate evidence~බැහැ, වෙනම දත්ත අවශ්‍යයි',
      'Always CO₂~සැමවිටම CO₂',
      'Always organic~සැමවිටම කාබනිකයි',
    ],
    'Oxygen use describes respiration. Carbon source describes where the material for new cell structures comes from.~ඔක්සිජන් භාවිතය ශ්වසනයට අදාළයි. නව සෛල ව්‍යුහවල කාබන් ලැබෙන මාර්ගය වෙනම සොයන්න.',
  ],
  [
    'products',
    'Plot a yoghurt pH record~යෝගට්වල pH ප්‍රස්තාරය අඳිමු',
    'Can this graph identify the species involved?~මේ ප්‍රස්තාරයෙන් ක්ෂුද්‍රජීවී විශේෂය හඳුනාගත හැකිද?',
    [
      'No~බැහැ',
      'Yes, from the first point~ඔව්, මුල් ලක්ෂ්‍යයෙන්',
      'Yes, from the last point~ඔව්, අවසන් ලක්ෂ්‍යයෙන්',
    ],
    'Different organisms can produce similar changes in acidity. The record only shows pH.~විවිධ ජීවීන් නිසා සමාන ආම්ලිකතා වෙනස්කම් ඇති විය හැකියි. සටහනෙන් දැක්වෙන්නේ pH අගය පමණයි.',
  ],
  [
    'stems',
    'Trace water through a plant~ශාකයේ ජල ගමන සොයමු',
    'Which part stores food in a potato?~අර්තාපල් ගෙඩියක ආහාර ගබඩා වන්නේ කොතැනද?',
    ['Underground stem~භූගත කඳ', 'Root hair~මූලකේශය', 'Leaf blade~පත්‍ර තලය'],
    'The eyes are buds on a modified stem. Cassava stores food in roots instead.~අර්තාපල්වල ඇස් යනු විකරණය වූ කඳේ අංකුරයි. මඤ්ඤොක්කාවල ආහාර ගබඩා වන්නේ මුල්වලයි.',
  ],
  [
    'runoff',
    'Test forest floor cover~පත්‍ර ආවරණය පරීක්ෂා කරමු',
    'How do mangrove roots protect a shore?~කඩොලාන මුල් වෙරළ රකින්නේ කෙසේද?',
    [
      'Trap sediment~රොන්මඩ රඳවයි',
      'Remove all salt~සියලු ලුණු ඉවත් කරයි',
      'Stop rainfall~වැස්ස නවතයි',
    ],
    'The root network slows water and holds sediment, reducing erosion.~මුල් ජාලය ජල වේගය අඩු කර රොන්මඩ රඳවයි. එයින් ඛාදනය අඩු වේ.',
  ],
  [
    'plantlets',
    'Read a banana nursery report~කෙසෙල් පැළ වාර්තාව කියවමු',
    'Does the count explain why some plants were lost?~පැළ අහිමි වූ හේතුව ගණනින් පමණක් කිව හැකිද?',
    [
      'More evidence is needed~තවත් දත්ත අවශ්‍යයි',
      'It proves drought~නියඟය නිසාමයි',
      'It proves disease~රෝගයක් නිසාමයි',
    ],
    'The report counts survivors. It gives no observations about the cause of loss.~වාර්තාවේ ඇත්තේ පැවතුණු පැළ ගණනයි. අහිමි වීමට හේතුව පිළිබඳ නිරීක්ෂණ එහි නැහැ.',
  ],
  [
    'animals',
    'Match animals to their roles~සතුන් හා ඔවුන්ගේ දායකත්වය',
    'Honey yield stays the same. How else can bees help a farmer?~මී පැණි අස්වැන්න එලෙසමයි. ගොවියාට ලැබෙන වෙනත් වාසිය කුමක්ද?',
    [
      'Pollinate flowers~මල් පරාගණය',
      'Produce milk~කිරි දීම',
      'Absorb water for roots~මුල් වෙනුවෙන් ජලය උරා ගැනීම',
    ],
    'Moving pollen between flowers can improve fruit set in crops that depend on pollinators.~මල් අතර පරාග ගෙන යාමෙන් පරාගකාරකයන් මත යැපෙන බෝගවල ඵල හටගැනීම වැඩි විය හැකියි.',
  ],
].map(([id, name, prompt, options, reason], i) => ({
  id,
  name,
  check: { prompt, options, reason },
  code: String(i + 8).padStart(2, '0'),
  grade: 12,
  topic: '4.' + (i + 1),
  page: i + 11,
  zone: 0,
}));

export const readings = [6.6, 5.4, 4.6];
export const nursery = { total: 80, survived: 68 };
export const sourcePairs = [
  'Light + CO₂~ආලෝකය + CO₂',
  'Light + organic carbon~ආලෝකය + කාබනික කාබන්',
  'Chemical energy + CO₂~රසායනික ශක්තිය + CO₂',
  'Chemical energy + organic carbon~රසායනික ශක්තිය + කාබනික කාබන්',
];
export function livingCourse(t) {
  const { pick, mark, set, lesson } = lessonTools((a, b = a) => t(a, b));
  const pins = (...args) => ({ ...mark(...args), animateAnswer: true });
  const replay = (...args) => ({ ...pick(...args), replay: t('Replay motion', 'නැවත නරඹන්න') });
  const specimens = ['A · Leaf~A · පත්‍රය', 'B · Animal~B · සත්ත්වයා'];
  const trays = ['A · Bare soil~A · නිරාවරණ පස', 'B · Leaf litter~B · පත්‍ර ආවරණය'];
  const count = t('plants', 'පැළ');
  const plot = (i) =>
    set(
      ['First reading~මුල් පාඨාංකය', 'Second reading~දෙවන පාඨාංකය', 'Third reading~තුන්වන පාඨාංකය'][
        i
      ],
      'Plot point ' +
        (i + 1) +
        ' from the printed record. Move the gold marker.~වාර්තාවේ ' +
        (i + 1) +
        ' වන අගයට රන් ලකුණ ගෙන යන්න.',
      4,
      7,
      0.1,
      i === 0 ? 4 : readings[i - 1],
      'pH',
      readings[i],
      [
        'The first reading is 6.6. This is our reference point.~මුල් අගය 6.6 යි. අනෙක් අගයන් සමඟ සැසඳීමට මෙය යොදාගන්න.',
        '5.4 lies 1.2 pH units below 6.6.~5.4 යනු 6.6 ට වඩා pH ඒකක 1.2 ක් අඩු අගයකි.',
        'The last point is 4.6. The second drop is 5.4 − 4.6 = 0.8.~අවසන් අගය 4.6 යි. දෙවන අඩුව 5.4 − 4.6 = 0.8 යි.',
      ][i],
    );
  return {
    cells: lesson(
      jobs[0].name,
      'Compare enlarged models of a green leaf cell and an animal cell. Turn the slides to see their boundaries.~හරිත පත්‍ර සෛලයක හා සත්ත්ව සෛලයක විශාල කළ ආකෘති සසඳන්න. සීමා බැලීමට ඒවා හරවන්න.',
      [
        pins(
          'Cell wall~සෛල බිත්තිය',
          'Tap the slide with a rigid outer wall.~දෘඪ පිටත බිත්තියක් ඇති ස්ලයිඩය තෝරන්න.',
          specimens,
          0,
          'The thick green rim represents a cellulose wall around the leaf cell.~ඝන කොළ දාරය පත්‍ර සෛලය වටා ඇති සෙලියුලෝස් බිත්තියයි.',
        ),
        pins(
          'Membrane~පටලය',
          'Which model has a membrane but no cell wall?~පටලයක් තිබුණත් සෛල බිත්තියක් නැත්තේ කුමන ආකෘතියේද?',
          specimens,
          1,
          'Both have membranes that control exchange. Only the plant here has a wall.~දෙකේම ද්‍රව්‍ය හුවමාරුව පාලනය කරන පටල ඇත. මෙහි බිත්තියක් ඇත්තේ ශාක සෛලයට පමණයි.',
        ),
        set(
          'Chloroplast count~හරිතලව ගණන',
          'Count the small green discs around the blue space in A.~A හි නිල් අවකාශය වටා ඇති කුඩා කොළ තැටි ගණන් කරන්න.',
          1,
          10,
          1,
          1,
          t('discs', 'තැටි'),
          6,
          'Six chloroplasts are drawn here. They absorb light. The number varies between cells.~මෙහි ආලෝකය අවශෝෂණය කරන හරිතලව හයක් පෙන්වා ඇත. ගණන සෛල අනුව වෙනස් වේ.',
        ),
        pick(
          'Central space~මධ්‍ය අවකාශය',
          'What is the large blue region in A?~A හි විශාල නිල් කොටස කුමක්ද?',
          ['Cell wall~සෛල බිත්තිය', 'Central vacuole~මධ්‍ය රික්තකය', 'Nucleus~න්‍යෂ්ටිය'],
          1,
          'The central vacuole stores cell sap and helps maintain pressure against the wall.~මධ්‍ය රික්තකය සෛල යුෂ ගබඩා කර බිත්තිය මත පීඩනය පවත්වා ගැනීමට දායක වේ.',
        ),
        pick(
          'Purple bodies~දම් පැහැති කොටස්',
          'Which structure holds most DNA in both models?~ආකෘති දෙකේම DNA වැඩි කොටසක් ඇත්තේ කොතැනද?',
          ['Chloroplast~හරිතලවය', 'Ribosome~රයිබොසෝමය', 'Nucleus~න්‍යෂ්ටිය'],
          2,
          'Each purple body represents a membrane-bound nucleus. Bacteria lack this structure.~දම් කොටස පටලයකින් වට වූ න්‍යෂ්ටියයි. බැක්ටීරියාවල එවැනි න්‍යෂ්ටියක් නැහැ.',
        ),
      ],
      [0, 3, 4],
    ),
    sources: lesson(
      jobs[1].name,
      'Sort four observation cards. Rows show energy and columns show carbon. Tap a square for each card.~නිරීක්ෂණ කාඩ් හතර වෙන් කරන්න. පේළිවලින් ශක්තියත් තීරුවලින් කාබන් ප්‍රභවයත් දැක්වේ. අදාළ කොටුව තෝරන්න.',
      [
        pins(
          'Card A~කාඩ්පත A',
          'A gets energy from sunlight and carbon from CO₂. Place A.~A ට ශක්තිය හිරු එළියෙන් ද කාබන් CO₂ වලින් ද ලැබේ. A තබන්න.',
          sourcePairs,
          0,
          'A is a photoautotroph. Light supplies energy and CO₂ supplies carbon.~A ප්‍රභා ස්වයංපෝෂියෙක්. ආලෝකය ශක්තියත් CO₂ කාබන් ද සපයයි.',
        ),
        pins(
          'Card B~කාඩ්පත B',
          'B gets both energy and carbon from organic food. Place B.~B ට ශක්තිය හා කාබන් දෙකම කාබනික ආහාරයෙන් ලැබේ. B තබන්න.',
          sourcePairs,
          3,
          'B is a chemoheterotroph. Organic matter supplies carbon and releases energy through reactions.~B රසායනික විෂමපෝෂියෙක්. කාබනික ද්‍රව්‍ය කාබන් සපයන අතර ප්‍රතික්‍රියා මගින් ශක්තිය ලැබේ.',
        ),
        pins(
          'Card C~කාඩ්පත C',
          'C uses light but takes carbon from organic matter. Place C.~C ආලෝකය භාවිත කළත් කාබන් ගන්නේ කාබනික ද්‍රව්‍යවලිනි. C තබන්න.',
          sourcePairs,
          1,
          'C is a photoheterotroph. It shares the light row with A and the organic carbon column with B.~C ප්‍රභා විෂමපෝෂියෙක්. එය A සමඟ එකම පේළියේත් B සමඟ එකම තීරුවේත් පිහිටයි.',
        ),
        pins(
          'Card D~කාඩ්පත D',
          'D uses chemical reactions for energy and CO₂ for carbon. Place D.~D ට ශක්තිය රසායනික ප්‍රතික්‍රියාවලින් ද කාබන් CO₂ වලින් ද ලැබේ. D තබන්න.',
          sourcePairs,
          2,
          'D is a chemoautotroph. A and D share a carbon source but obtain energy differently.~D රසායනික ස්වයංපෝෂියෙක්. A හා D එකම කාබන් ප්‍රභවය භාවිත කළත් ශක්තිය ලැබෙන මාර්ග වෙනස්.',
        ),
        pick(
          'Compare rows~පේළි සසඳමු',
          'Which two cards use light?~ආලෝකය භාවිත කරන කාඩ් දෙක කුමක්ද?',
          ['A + D', 'A + C', 'C + B'],
          1,
          'A and C share the light row. The carbon source separates them.~A හා C ආලෝක පේළියේ ඇත. ඒවායේ කාබන් ප්‍රභව වෙනස් වේ.',
        ),
      ],
      [0, 1, 3],
    ),
    products: lesson(
      jobs[2].name,
      'Use the three supplied yoghurt readings. Plot them in order, then explain what changed.~යෝගට් සඳහා දී ඇති pH අගයන් තුන පිළිවෙළින් ලකුණු කර වෙනස පැහැදිලි කරන්න.',
      [
        plot(0),
        plot(1),
        plot(2),
        set(
          'Overall drop~මුළු අඩුව',
          'Calculate the fall in pH from the first to the last reading.~මුල් හා අවසන් අගයන් අතර pH අඩුව ගණනය කරන්න.',
          0,
          3,
          0.1,
          0,
          '',
          2,
          'Subtract the final value from the first. 6.6 − 4.6 = 2.0.~මුල් අගයෙන් අවසන් අගය අඩු කරන්න. 6.6 − 4.6 = 2.0.',
        ),
        pick(
          'Product label~නිෂ්පාදන ලේබලය',
          'Which observation fits this graph?~ප්‍රස්තාරයට ගැළපෙන නිරීක්ෂණය කුමක්ද?',
          [
            'Acidity fell~ආම්ලිකතාව අඩු විය',
            'Acidity increased~ආම්ලිකතාව වැඩි විය',
            'No change~වෙනසක් නැත',
          ],
          1,
          'Lower pH means higher acidity. Lactic acid helps milk proteins form a gel in yoghurt.~pH අඩු විට ආම්ලිකතාව වැඩියි. ලැක්ටික් අම්ලය නිසා යෝගට්වල කිරි ප්‍රෝටීන මිදෙයි.',
        ),
      ],
      [0, 1, 2],
    ),
    stems: lesson(
      jobs[3].name,
      'Match the vein patterns on two leaves to their stem sections. Then follow water through wood.~පත්‍ර දෙකේ නාරටි රටා කඳ හරස්කඩ සමඟ ගළපන්න. ඉන්පසු දැව තුළ ජල ගමන බලන්න.',
      [
        pins(
          'Leaf veins~පත්‍ර නාරටි',
          'Select the grass leaf with parallel veins.~සමාන්තර නාරටි ඇති තණ පත්‍රය තෝරන්න.',
          ['A · Narrow~A · පටු', 'B · Broad~B · පළල්'],
          0,
          'The long veins in the grass blade run side by side. The mango leaf has branching veins.~තණ පත්‍රයේ දිගු නාරටි සමාන්තරයි. අඹ පත්‍රයේ නාරටි අතු බෙදී ඇත.',
        ),
        pins(
          'Stem sections~කඳ හරස්කඩ',
          'Choose the stem with vascular bundles arranged in a ring.~සනාල කලාප වළල්ලක් සේ ඇති කඳ තෝරන්න.',
          ['A · Scattered~A · විසිරුණු', 'B · Ring~B · වළල්ල'],
          1,
          'A ring is typical of dicot stems. In many monocots the bundles are scattered.~ද්වීබීජපත්‍රී කඳක සාමාන්‍යයෙන් සනාල කලාප වළල්ලක් ඇත. බොහෝ ඒකබීජපත්‍රී කඳන්වල ඒවා විසිරී ඇත.',
        ),
        set(
          'Bundle count~කලාප ගණන',
          'Count the gold bundles in the ring on B.~B හි වළල්ලේ රන් පැහැති සනාල කලාප ගණන් කරන්න.',
          4,
          12,
          1,
          4,
          t('bundles', 'කලාප'),
          8,
          'This model has eight bundles in a ring. The arrangement is more useful than the exact number.~මෙහි කලාප අටක් වළල්ලක් සේ ඇත. ගණනට වඩා පිහිටන රටාව වැදගත්.',
        ),
        replay(
          'Water path~ජල ගමන',
          'Watch the blue drops rise. Which tissue carries water and minerals?~නිල් බිඳු ඉහළ යන අයුරු බලන්න. ජලය හා ඛනිජ ගෙන යන පටකය කුමක්ද?',
          ['Phloem~ප්ලෝයමය', 'Xylem~සයිලමය', 'Epidermis~අපිචර්මය'],
          1,
          'Xylem carries water from the roots. Phloem transports sugars to other parts of the plant.~සයිලමය මුල්වලින් ජලය ගෙන යයි. ප්ලෝයමය ශාකයේ අනෙක් කොටස් වෙත සීනි ගෙන යයි.',
        ),
        pick(
          'Wood sample~දැව නියැදිය',
          'Which zone carries most water in this trunk?~කඳේ වැඩිපුර ජලය ගෙන යන කොටස කුමක්ද?',
          ['Pale sapwood~ලා පැහැති එළය', 'Dark heartwood~තද පැහැති අරටුව', 'Outer bark~පිට පොත්ත'],
          0,
          'Younger xylem in sapwood conducts water. Older heartwood mainly supports the trunk.~එළයේ ළපටි සයිලමය ජලය ගෙන යයි. පැරණි අරටුව ප්‍රධාන වශයෙන් කඳට ආධාර සපයයි.',
        ),
      ],
      [0, 1, 3],
    ),
    runoff: lesson(
      jobs[4].name,
      'Compare equal slopes with and without leaf litter. Match the rain and watch the collection cups.~සමාන බෑවුම් දෙකක පත්‍ර ආවරණයේ බලපෑම බලමු. වැසි ප්‍රමාණ සමාන කර කෝප්ප සසඳන්න.',
      [
        pins(
          'Surface cover~මතුපිට ආවරණය',
          'Choose the tray that represents a forest floor.~වනාන්තර බිම නිරූපණය කරන බඳුන තෝරන්න.',
          trays,
          1,
          'B has a layer of fallen leaves. A is the bare comparison tray.~B මත වැටුණු පත්‍ර තට්ටුවක් ඇත. සැසඳීම සඳහා A හි පස නිරාවරණය කර ඇත.',
        ),
        set(
          'Match the rain~ජල ප්‍රමාණය සමාන කරමු',
          'A receives 200 mL. Set the volume for B over the same time.~A ට 200 mL ලැබේ. එම කාලය තුළ B සඳහා ජල පරිමාව සකසන්න.',
          50,
          350,
          25,
          100,
          'mL',
          200,
          'Both receive 200 mL over the same time. Only the cover differs.~එකම කාලය තුළ දෙකටම 200 mL බැගින් ලැබේ. වෙනස් වන්නේ ආවරණය පමණයි.',
        ),
        replay(
          'Rainfall~වර්ෂාව',
          'Which cup collects muddier water in this model?~මෙහි වැඩිපුර මඩ සහිත ජලය එකතු වූ කෝප්පය කුමක්ද?',
          [...trays, 'Both equal~දෙකම සමානයි'],
          0,
          'Cup A is browner. More loose soil travelled with the runoff in this example.~A කෝප්පය වඩා දුඹුරුයි. මෙහි ගලා යන ජලය සමඟ වැඩිපුර පස් ගසාගෙන ගියා.',
        ),
        pick(
          'Rain impact~වැසි බිඳු පහර',
          'Why is less sediment visible in B?~B හි රොන්මඩ අඩු ඇයි?',
          [
            'It got less rain~වැස්ස අඩුයි',
            'Leaves soften the impact~පත්‍ර පහර අඩු කරයි',
            'It has no slope~බෑවුමක් නැහැ',
          ],
          1,
          'Leaves intercept drops, so fewer soil particles are dislodged.~පත්‍ර වැසි බිඳු පහර අවම කරන නිසා පස් අංශු ගැලවීම අඩුයි.',
        ),
        pick(
          'Conclusion~නිගමනය',
          'What can this comparison support?~මෙම සැසඳීමෙන් කිව හැක්කේ කුමක්ද?',
          [
            'All erosion stops~සියලු ඛාදනය නවතී',
            'Trees never need water~ගස්වලට ජලය අවශ්‍ය නැහැ',
            'Cover can reduce erosion~ආවරණයෙන් ඛාදනය අඩු විය හැක',
          ],
          2,
          'The covered tray lost less soil here. A small model cannot predict every hillside.~මෙහි ආවරණය කළ බඳුනෙන් පස් අහිමි වීම අඩුයි. සෑම බෑවුමක් ගැනම මේ කුඩා ආකෘතියෙන් කිව නොහැකියි.',
        ),
      ],
      [0, 1, 2],
    ),
    plantlets: lesson(
      jobs[5].name,
      'Compare banana plantlets in an illustrated nursery report. Each row in the register holds ten plants.~කෙසෙල් පැළ තවානක රූප සටහන් හා වාර්තාව සසඳමු. ලේඛනයේ එක් පේළියකට පැළ දහයයි.',
      [
        pins(
          'Picture cards~රූප කාඩ්',
          'Which picture shows a young plant with visible roots?~මුල් පෙනෙන ළපටි පැළය කුමක්ද?',
          ['A · Shoot~A · අංකුරය', 'B · Rooted plant~B · මුල් සහිත පැළය'],
          1,
          'The pale branches below B are roots. A shows only a shoot.~B යට ලා පැහැති අතු මුල් වේ. A හි පෙනෙන්නේ අංකුරයක් පමණයි.',
        ),
        set(
          'Register~ලේඛනය',
          'Eight rows hold ten records each. Enter the original total.~පේළි අටක එක් පේළියකට වාර්තා දහය බැගින් ඇත. මුල් එකතුව ඇතුළත් කරන්න.',
          10,
          100,
          10,
          20,
          count,
          nursery.total,
          '8 × 10 = 80 plants were recorded.~8 × 10 = පැළ 80 ක් සටහන් කර ඇත.',
        ),
        set(
          'Survivors~පැවතුණු පැළ',
          'Count the green entries. Six rows are full and eight more are green.~කොළ ලකුණු ගණන් කරන්න. සම්පූර්ණ පේළි හයක් හා තවත් අටක් කොළ පාටයි.',
          50,
          80,
          1,
          60,
          count,
          nursery.survived,
          '6 × 10 + 8 = 68 survivors. The remaining entries are amber.~6 × 10 + 8 = පැළ 68 ක් පැවතුණා. ඉතිරි ලකුණු කහ පාටයි.',
        ),
        set(
          'Losses~අහිමි වූ පැළ',
          'How many of the original 80 were lost?~මුල් පැළ 80 න් කීයක් අහිමි වීද?',
          0,
          30,
          1,
          0,
          count,
          nursery.total - nursery.survived,
          'Subtract the survivors. 80 − 68 = 12 plants.~පැවතුණු ගණන අඩු කරන්න. 80 − 68 = පැළ 12 යි.',
        ),
        set(
          'Survival rate~සාර්ථකත්වය',
          'Express 68 survivors out of 80 as a percentage.~80 න් 68 ක් පැවතීම ප්‍රතිශතයක් ලෙස දක්වන්න.',
          0,
          100,
          1,
          50,
          '%',
          (100 * nursery.survived) / nursery.total,
          'Use the original 80 as the denominator. 68 ÷ 80 × 100 = 85%.~හරය ලෙස මුල් 80 යොදන්න. 68 ÷ 80 × 100 = 85%.',
        ),
      ],
      [0, 2, 4],
    ),
    animals: lesson(
      jobs[6].name,
      'Inspect a bee and a tilapia. Compare body structures, then connect each animal to a farm product or service.~මී මැස්සා හා තිලාපියාගේ දේහ ලක්ෂණ සසඳන්න. ඉන්පසු සතුන් ගොවිපළට දෙන නිෂ්පාදන හා සේවා හඳුනාගන්න.',
      [
        pins(
          'Backbone~කොඳු ඇට පෙළ',
          'Select the vertebrate.~පෘෂ්ඨවංශියා තෝරන්න.',
          ['A · Bee~A · මී මැස්සා', 'B · Tilapia~B · තිලාපියා'],
          1,
          'Tilapia has a backbone and fins. A bee has a supporting outer skeleton.~තිලාපියාට කොඳු ඇට පෙළක් හා වරල් ඇත. මී මැස්සාට බාහිර සැකිල්ලක් ඇත.',
        ),
        set(
          'Leg pairs~පාද යුගල',
          'Rotate the bee. Count pairs of legs, excluding antennae.~මී මැස්සා හරවන්න. ස්පර්ශක හැර පාද යුගල ගණන් කරන්න.',
          1,
          6,
          1,
          1,
          t('pairs', 'යුගල'),
          3,
          'Six legs make three pairs. The two feelers on the head are antennae.~පාද හයකින් යුගල තුනක් ලැබේ. හිසේ ඇත්තේ ස්පර්ශක දෙකයි.',
        ),
        pick(
          'Aquatic animals~ජලජ සතුන්',
          'A prawn also lives in water. Which trait separates it from tilapia?~ඉස්සාත් ජලයේ ජීවත් වේ. එය තිලාපියාගෙන් වෙන් කරන ලක්ෂණය කුමක්ද?',
          [
            'Fins and backbone~වරල් හා කොඳු ඇට පෙළ',
            'Jointed legs and exoskeleton~සන්ධි සහිත පාද හා බාහිර සැකිල්ල',
            'Feathers~පිහාටු',
          ],
          1,
          'Prawns are arthropods with five pairs of walking legs. Habitat alone does not classify an animal.~ඉස්සන් ඇවිදින පාද යුගල පහක් ඇති සන්ධිපාදකයන්ය. වාසස්ථානය පමණක් වර්ග කිරීමට ප්‍රමාණවත් නැහැ.',
        ),
        pick(
          'Farm products~ගොවිපළ නිෂ්පාදන',
          'Which pair links an animal to a product?~සතකු හා නිෂ්පාදනයක් නිවැරදිව ගළපා ඇත්තේ කුමන යුගලයේද?',
          [
            'Hen and milk~කිකිළිය හා කිරි',
            'Cow and eggs~ගවයා හා බිත්තර',
            'Bee and honey~මී මැස්සා හා මී පැණි',
          ],
          2,
          'Bees produce honey. Hens lay eggs and cows produce milk.~මී මැස්සන් මී පැණි නිපදවයි. කිකිළියන් බිත්තර දමන අතර එළදෙනුන් කිරි ලබා දෙයි.',
        ),
        replay(
          'Flower visit~මලකට පැමිණීම',
          'Watch the bee move between flowers. What can it carry?~මල් අතර යන මී මැස්සා බලන්න. ඌ ගෙන යා හැක්කේ මොනවාද?',
          ['Pollen~පරාග', 'Fish scales~මාළු කොරපොතු', 'Roots~මුල්'],
          0,
          'Pollen can stick to a bee and reach a second flower on its body.~මී මැස්සාගේ සිරුරට ඇලෙන පරාග තවත් මලකට ළඟා විය හැකියි.',
        ),
      ],
      [0, 1, 4],
    ),
  };
}
