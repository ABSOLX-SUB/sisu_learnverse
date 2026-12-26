import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'tensileTest',
    name: 'Stretch a wire~කම්බියක් අදිමු',
    check: {
      prompt:
        'At 100 N the stress is 10⁸ Pa and the strain is 0.0005. What is Young’s modulus?~100 N දී ප්‍රත්‍යාබලය 10⁸ Pa හා වික්‍රියාව 0.0005 යි. යං මාපාංකය කීයද?',
      options: ['2 × 10¹¹ Pa', '5 × 10⁴ Pa', '2 × 10⁵ Pa'],
      reason:
        'In the linear elastic region Y = σ/ε. Divide 10⁸ Pa by 5 × 10⁻⁴ to get 2 × 10¹¹ Pa.~රේඛීය ප්‍රත්‍යාස්ථ ප්‍රදේශයේ Y = σ/ε යි. 10⁸ Pa අගය 5 × 10⁻⁴ න් බෙදූ විට 2 × 10¹¹ Pa ලැබේ.',
    },
  },
  {
    id: 'wirePair',
    name: 'Compare two wires~කම්බි දෙකක් සසඳමු',
    check: {
      prompt:
        'Cut the length of a uniform wire in half without changing its cross-section. What happens to its stiffness k?~ඒකාකාර කම්බියක හරස්කඩ වෙනස් නොකර දිග අඩක් කළ විට එහි දුනු නියතය k කෙසේ වෙනස් වේද?',
      options: ['It doubles~දෙගුණ වේ', 'It halves~අඩක් වේ', 'It stays constant~නියතව පවතී'],
      reason:
        'For a wire k = YA/L. Halving L doubles k, so the same force produces half the extension.~කම්බියක k = YA/L යි. L අඩක් කළ විට k දෙගුණ වේ. එවිට එකම බලයට ලැබෙන විතතිය අඩක් වේ.',
    },
  },
  {
    id: 'springWork',
    name: 'Store energy in a spring~දුන්නක ශක්තිය ගබඩා කරමු',
    check: {
      prompt:
        'Which quantity is the initial slope of a stress–strain graph for the wire?~කම්බියේ ප්‍රත්‍යාබලය හා වික්‍රියාව අතර ප්‍රස්තාරයේ මුල් අනුක්‍රමණයෙන් ලැබෙන්නේ කුමක්ද?',
      options: [
        'Young’s modulus Y~යං මාපාංකය Y',
        'Spring constant k~දුනු නියතය k',
        'Stored energy E~ගබඩා වූ ශක්තිය E',
      ],
      reason:
        'Check the axes. Stress divided by strain gives Y in Pa. Force divided by extension gives k in N/m.~අක්ෂ දෙක බලන්න. ප්‍රත්‍යාබලය වික්‍රියාවෙන් බෙදූ විට Y පැස්කල්වලින් ලැබේ. බලය විතතියෙන් බෙදූ විට k අගය N/m වලින් ලැබේ.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  page: i === 2 ? 49 : 48,
  code: ['45A', '45B', '46'][i],
  topic: '15.1',
}));

export function elasticityCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const lab = (i, intro, steps, frames) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({
        ...q,
        replay: t('Replay', 'නැවත බලන්න'),
        animateAnswer: true,
        stopOnInput: true,
      })),
      frames,
    );
  return {
    tensileTest: lab(
      0,
      'The blue grip holds a 2 m wire with a cross-sectional area of 1 mm². Adjust the force to move the orange grip. The model magnifies the extension so you can see it. Use the readings for calculations.~නිල් පැහැති අඬුවේ දිග 2 m හා හරස්කඩ වර්ගඵලය 1 mm² වූ කම්බියක් සවි කර ඇත. තැඹිලි පැහැති අඬුව චලනය කිරීමට බලය සකසන්න. විතතිය පැහැදිලිව පෙනීමට විශාල කර දක්වා ඇත. ගණනයට පාඨාංක ගන්න.',
      [
        pick(
          'Tension~ආතතිය',
          'What happens to the distance between the two grips when the wire is under tension?~කම්බියට ආතතියක් යෙදූ විට අඬු දෙක අතර දුරට කුමක් සිදුවේද?',
          ['It increases~වැඩි වේ', 'It decreases~අඩු වේ', 'It stays the same~වෙනස් නොවේ'],
          0,
          'The orange grip moves away from the blue one. This increase in length is the extension ΔL. At 100 N it is 1 mm.~තැඹිලි අඬුව නිල් අඬුවෙන් ඈත් වේ. දිගෙහි මෙම වැඩිවීම විතතිය ΔL යි. 100 N දී එය 1 mm යි.',
        ),
        set(
          'Half the stretch~විතතියෙන් අඩක්',
          'Adjust the pull until the wire extends by 0.50 mm.~කම්බියේ විතතිය 0.50 mm වන තෙක් අදින බලය සකසන්න.',
          0,
          100,
          10,
          20,
          'N',
          50,
          'In this linear range, halving the pull from 100 N to 50 N halves the extension from 1.00 mm to 0.50 mm.~මෙම රේඛීය පරාසයේ බලය 100 N සිට 50 N දක්වා අඩක් කළ විට විතතියත් 1.00 mm සිට 0.50 mm දක්වා අඩක් වේ.',
        ),
        pick(
          'Stress~ප්‍රත්‍යාබලය',
          'At 100 N, which calculation gives stress in pascals? The area is 1 mm².~වර්ගඵලය 1 mm² යි. 100 N දී ප්‍රත්‍යාබලය පැස්කල්වලින් ලබා දෙන ගණනය කුමක්ද?',
          ['100 ÷ 10⁻³', '100 ÷ 10⁻⁶', '100 × 10⁻⁶'],
          1,
          'Convert both dimensions of area. 1 mm² = (10⁻³ m)² = 10⁻⁶ m². Stress σ = F/A = 10⁸ Pa, or 100 MPa.~වර්ගඵලයේ මාන දෙකම පරිවර්තනය කරන්න. 1 mm² = (10⁻³ m)² = 10⁻⁶ m² යි. ප්‍රත්‍යාබලය σ = F/A = 10⁸ Pa හෙවත් 100 MPa යි.',
        ),
        pick(
          'Strain~වික්‍රියාව',
          'A 2 m wire extends by 1 mm. What is its strain?~දිග 2 m වූ කම්බියක් 1 mm කින් දිගු වේ. එහි වික්‍රියාව කීයද?',
          ['0.5', '0.002', '0.0005'],
          2,
          'Use the same units for both lengths. Strain ε = ΔL/L = 1 mm ÷ 2,000 mm = 0.0005. The units cancel.~දිග දෙකටම එකම ඒකක යොදන්න. වික්‍රියාව ε = ΔL/L = 1 mm ÷ 2,000 mm = 0.0005 යි. ඒකක කැපී යයි.',
        ),
        set(
          'Elastic recovery~ප්‍රත්‍යාස්ථතාව',
          'Reduce the force until the grips return to their original separation.~අඬු අතර දුර මුල් අගයට එන තෙක් බලය අඩු කරන්න.',
          0,
          100,
          10,
          100,
          'N',
          0,
          'This simulation stays within the elastic limit. Removing the load returns the wire to 2 m with no permanent extension.~මෙම ආදර්ශය ප්‍රත්‍යාස්ථ සීමාව තුළ පවතී. භාරය ඉවත් කළ පසු ස්ථිර විතතියක් නොමැතිව දිග යළි 2 m වේ.',
        ),
      ],
      [0, 1, 4],
    ),

    wirePair: lab(
      1,
      'Both wires are the same material and each carries 100 N. A is always 2 m long with area 1 mm². Change only B. The dashed marks show the unloaded ends. Extension is magnified.~එකම ද්‍රව්‍යයෙන් සෑදූ කම්බි දෙකට 100 N බැගින් යොදමු. A හි දිග 2 m හා වර්ගඵලය 1 mm² ලෙස තබා B පමණක් වෙනස් කරන්න. කඩ ඉරිවලින් භාරය යෙදීමට පෙර කෙළවර පෙන්වයි. විතතිය විශාල කර දක්වා ඇත.',
      [
        pick(
          'Double the diameter~විෂ්කම්භය දෙගුණ කිරීම',
          'Both wires are 2 m long. B has twice the diameter of A. Which wire extends less?~දෙකේම දිග 2 m යි. B හි විෂ්කම්භය A මෙන් දෙගුණයකි. විතතිය අඩු කම්බිය කුමක්ද?',
          ['A', 'B', 'Equal extension~දෙකේම සමානයි'],
          1,
          'The thicker wire B spreads the same load over a larger area. Its stress and strain are both smaller.~වඩා මහත B කම්බියේ එකම භාරය වැඩි වර්ගඵලයක් මත බෙදී යයි. එහි ප්‍රත්‍යාබලය හා වික්‍රියාව යන දෙකම අඩුයි.',
        ),
        set(
          'Diameter ratio~විෂ්කම්භ අනුපාතය',
          'Set B’s diameter as a multiple of A’s to make B extend by 0.25 mm. Keep both lengths at 2 m.~දිග දෙකම 2 m ලෙස තබන්න. B හි විතතිය 0.25 mm වීමට එහි විෂ්කම්භය A මෙන් කී ගුණයක් විය යුතුද?',
          1,
          2,
          0.25,
          1,
          '×',
          2,
          'Circular area varies with diameter squared. Doubling the diameter makes the area four times as large. B extends by 1.00 ÷ 4 = 0.25 mm.~වෘත්තාකාර හරස්කඩේ වර්ගඵලය විෂ්කම්භයේ වර්ගයට සමානුපාතිකයි. විෂ්කම්භය දෙගුණ කළ විට වර්ගඵලය සිව් ගුණයකි. B හි විතතිය 1.00 ÷ 4 = 0.25 mm යි.',
        ),
        pick(
          'Shorter wire~කෙටි කම්බිය',
          'Now both areas are 1 mm². B is 1 m long. How does its extension compare with A?~දැන් දෙකේම වර්ගඵලය 1 mm² යි. B හි දිග 1 m යි. A සමඟ සසඳන විට B හි විතතිය කෙසේද?',
          ['Half as much~අඩකි', 'Twice as much~දෙගුණයකි', 'The same~සමානයි'],
          0,
          'With equal force, area and material, ΔL = FL/(AY) is proportional to L. Halving the length halves the extension to 0.50 mm.~බලය, වර්ගඵලය හා ද්‍රව්‍යය සමාන විට ΔL = FL/(AY) අනුව විතතිය L ට සමානුපාතිකයි. දිග අඩක් කළ විට විතතියත් අඩක් වී 0.50 mm වේ.',
        ),
        set(
          'Choose the length~දිග තෝරමු',
          'Keep the same diameter as A. Adjust B’s original length to get 0.75 mm of extension.~A හි විෂ්කම්භයම භාවිත කර B හි විතතිය 0.75 mm වන ලෙස එහි මුල් දිග සකසන්න.',
          1,
          2,
          0.25,
          1,
          'm',
          1.5,
          'The target extension is three quarters of A’s. Use three quarters of 2 m, which is 1.50 m.~අවශ්‍ය විතතිය A හි විතතියෙන් හතරෙන් තුනකි. එබැවින් 2 m න් හතරෙන් තුනක් වන 1.50 m ගන්න.',
        ),
        pick(
          'Material or shape?~ද්‍රව්‍යය හෝ හැඩය?',
          'The wires have different diameters but the same length and material. Which quantity stays equal?~දිග හා ද්‍රව්‍යය සමාන වූ කම්බිවල විෂ්කම්භ වෙනස්ය. සමානව පවතින රාශිය කුමක්ද?',
          ['Stress σ~ප්‍රත්‍යාබලය σ', 'Extension ΔL~විතතිය ΔL', 'Young’s modulus Y~යං මාපාංකය Y'],
          2,
          'Young’s modulus describes the material. The stiffness of an individual wire also depends on area and length through k = YA/L.~යං මාපාංකය ද්‍රව්‍යයේ ගුණයකි. කම්බියේ දෘඪතාව k = YA/L අනුව වර්ගඵලය හා දිග මතත් රඳා පවතී.',
        ),
      ],
      [1, 2, 3],
    ),

    springWork: lab(
      2,
      'Load the spring slowly. Watch its pointer move down the scale as the graph traces force against extension. Use metres on the horizontal axis. This ideal spring stays within its proportional limit.~දුන්නට සෙමින් භාරය යොදන්න. දර්ශකය පහළ යන විට විතතියට එරෙහිව බලය ප්‍රස්තාරයේ ලකුණු වන හැටි බලන්න. තිරස් අක්ෂයට මීටර් යොදන්න. මෙම ආදර්ශ දුන්න සමානුපාතික සීමාව තුළ පවතී.',
      [
        pick(
          'Read the scale~පරිමාණය කියවමු',
          'A 2 N load extends the spring by 1 cm. What is this in metres?~2 N භාරයෙන් දුන්න 1 cm කින් දිගු වේ. මෙම විතතිය මීටර්වලින් කීයද?',
          ['0.1 m', '0.01 m', '0.001 m'],
          1,
          'There are 100 cm in a metre. The first reading is x = 0.01 m at F = 2 N.~මීටරයක සෙන්ටිමීටර් 100 කි. මුල් පාඨාංකය F = 2 N දී x = 0.01 m යි.',
        ),
        set(
          'Hooke’s law~හුක් නියමය',
          'Choose a load that makes the pointer reach 2 cm.~දර්ශකය 2 cm සලකුණට එන ලෙස භාරය තෝරන්න.',
          0,
          6,
          2,
          0,
          'N',
          4,
          'Hooke’s law gives F = kx. Doubling the extension from 1 cm to 2 cm requires twice the load, 4 N.~හුක් නියමයට අනුව F = kx යි. විතතිය 1 cm සිට 2 cm දක්වා දෙගුණ කිරීමට භාරයත් දෙගුණ කර 4 N කළ යුතුයි.',
        ),
        pick(
          'Graph slope~ප්‍රස්තාරයේ අනුක්‍රමණය',
          'The line passes through the origin and (0.03 m, 6 N). What is the spring constant?~සරල රේඛාව මූල ලක්ෂ්‍යය හා (0.03 m, 6 N) හරහා යයි. දුනු නියතය කීයද?',
          ['2 N/m', '0.005 N/m', '200 N/m'],
          2,
          'The slope is the change in force divided by the change in extension. k = 6 ÷ 0.03 = 200 N/m.~අනුක්‍රමණය යනු බලයේ වෙනස විතතියේ වෙනසින් බෙදූ අගයයි. k = 6 ÷ 0.03 = 200 N/m යි.',
        ),
        set(
          'Area and energy~වර්ගඵලය හා ශක්තිය',
          'Set the extension to store 0.09 J. Watch the shaded triangle grow.~0.09 J ශක්තියක් ගබඩා කිරීමට විතතිය සකසන්න. පාට කළ ත්‍රිකෝණය වැඩෙන අයුරු බලන්න.',
          0,
          3,
          1,
          1,
          'cm',
          3,
          'The area under the line is the work done. E = ½Fx = ½ × 6 × 0.03 = 0.09 J. The force increases from zero, so its average is 3 N.~රේඛාව යට වර්ගඵලය කළ කාර්යයයි. E = ½Fx = ½ × 6 × 0.03 = 0.09 J යි. බලය ශුන්‍යයේ සිට වැඩි වන නිසා සාමාන්‍ය බලය 3 N යි.',
        ),
        set(
          'Release the energy~ශක්තිය මුදා හරිමු',
          'Reduce the load until all the stored energy has been released.~ගබඩා වූ ශක්තිය සම්පූර්ණයෙන් මුදා හැරෙන තෙක් භාරය අඩු කරන්න.',
          0,
          6,
          2,
          6,
          'N',
          0,
          'At zero extension the triangle has no area. The ideal spring returns to its original length. Beyond the elastic limit a real spring may stay stretched.~විතතිය ශුන්‍ය විට ත්‍රිකෝණයේ වර්ගඵලය ශුන්‍යයි. ආදර්ශ දුන්න මුල් දිගට පැමිණේ. ප්‍රත්‍යාස්ථ සීමාව ඉක්මවූ සැබෑ දුන්නක ස්ථිර විතතියක් ඉතිරි විය හැකියි.',
        ),
      ],
      [0, 1, 3],
    ),
  };
}
