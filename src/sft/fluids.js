import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'depthProbes',
    name: 'Compare pressure at depth~ගැඹුර අනුව පීඩනය සසඳමු',
    check: {
      prompt:
        'A wider tank holds the same water at the same depth. What happens to the gauge pressure at the bottom?~වඩා පළල් ටැංකියක එම ගැඹුරටම ජලය පුරවයි. පතුලේ අමතර පීඩනය කෙසේ වෙනස් වේද?',
      options: ['It stays the same~වෙනස් නොවේ', 'It increases~වැඩි වේ', 'It decreases~අඩු වේ'],
      reason:
        'The pressure increase ρgh depends on density and depth for a fixed g. Tank width does not enter the equation.~g නියත විට පීඩන වැඩිවීම ρgh රඳා පවතින්නේ ඝනත්වය හා ගැඹුර මතයි. ටැංකියේ පළල එයට බලපාන්නේ නැත.',
    },
  },
  {
    id: 'hydraulicLift',
    name: 'Raise a hydraulic platform~ද්‍රව පීඩනයෙන් වේදිකාව ඔසවමු',
    check: {
      prompt:
        'If friction increases, how much useful work can the lift deliver for 1 J of input work?~ඝර්ෂණය වැඩි වුවහොත් 1 J ආදාන කාර්යයකින් ලැබෙන ප්‍රයෝජනවත් කාර්යය කීයද?',
      options: [
        'Less than 1 J~1 J ට අඩුයි',
        'Exactly 1 J~හරියටම 1 J යි',
        'More than 1 J~1 J ට වැඩියි',
      ],
      reason:
        'Friction converts part of the input energy to heat. The ideal lift gives equal input and output work only when losses are absent.~ඝර්ෂණය නිසා ආදාන ශක්තියෙන් කොටසක් තාපයට හැරේ. ආදාන හා ප්‍රතිදාන කාර්ය සමාන වන්නේ හානි නැති විට පමණයි.',
    },
  },
  {
    id: 'buoyantLoad',
    name: 'Weigh a block and float a boat~කුට්ටියක් කිරා බෝට්ටුවක් පා කරමු',
    check: {
      prompt:
        'A boat floats freely after a load is added. What is the upthrust now?~භාරයක් එක් කළ පසු බෝට්ටුව නිදහසේ පාවෙයි. දැන් උඩුකුරු තෙරපුම කීයද?',
      options: [
        'Weight of boat plus load~බෝට්ටුවේ හා භාරයේ මුළු බර',
        'Weight of the boat alone~බෝට්ටුවේ බර පමණයි',
        'Weight of the load alone~භාරයේ බර පමණයි',
      ],
      reason:
        'At rest the upward and downward forces balance. The extra submerged volume displaces water equal in weight to the added load.~නිශ්චල විට ඉහළට හා පහළට ඇති බල තුලනය වේ. වැඩිපුර ගිලුණු කොටසින් එකතු කළ භාරයේ බරට සමාන ජල බරක් විස්ථාපනය වේ.',
    },
  },
  {
    id: 'venturiFlow',
    name: 'Follow water through a narrow pipe~පටු නළයක ජල ගැලීම බලමු',
    check: {
      prompt:
        'If the outlet is higher than the inlet, which extra term must be included in the pressure calculation?~පිටවන කෙළවර ඇතුළු වන කෙළවරට වඩා ඉහළ නම් පීඩනය ගණනයට ඇතුළත් කළ යුතු අමතර පදය කුමක්ද?',
      options: [
        'Height term ρgh~උසට අදාළ ρgh පදය',
        'Pipe colour~නළයේ වර්ණය',
        'Only the inlet area~ඇතුළු වන හරස්කඩේ වර්ගඵලය පමණයි',
      ],
      reason:
        'Bernoulli’s equation includes pressure, kinetic energy per volume and ρgh. The height terms cancel only at equal elevations.~බර්නූලි සමීකරණයේ පීඩනය, ඒකක පරිමාවක චාලක ශක්තිය හා ρgh අඩංගුයි. උසට අදාළ පද කැපී යන්නේ උස සමාන විට පමණයි.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  page: 50 + i,
  code: String(47 + i),
  topic: i === 3 ? '16.2' : '16.1',
}));

export function fluidsCourse(t) {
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
    depthProbes: lab(
      0,
      'Lower two sensors together. Blue marks water and amber marks oil of relative density 0.8. Both sensors read zero at the surface. Use g = 10 m/s².~සංවේදක දෙක එකවර පහත් කරමු. නිල් පැහැයෙන් ජලය ද කහ පැහැයෙන් සාපේක්ෂ ඝනත්වය 0.8 වූ තෙල් ද දැක්වේ. මතුපිටදී පාඨාංක දෙකම ශුන්‍යයි. g = 10 m/s² ගන්න.',
      [
        pick(
          'Water density~ජලයේ ඝනත්වය',
          'An empty cup has mass 40 g. With 100 mL of water it reads 140 g. What is the density of the water?~හිස් කෝප්පයේ ස්කන්ධය 40 g යි. ජලය 100 mL සමඟ එය 140 g යි. ජලයේ ඝනත්වය කීයද?',
          ['1 g/cm³', '1.4 g/cm³', '0.4 g/cm³'],
          0,
          'Subtract the cup first. The water has mass 140 − 40 = 100 g in 100 cm³. So ρ = 1 g/cm³ = 1,000 kg/m³.~මුලින් කෝප්පයේ ස්කන්ධය අඩු කරන්න. ජලය 100 cm³ ක ස්කන්ධය 140 − 40 = 100 g යි. එබැවින් ρ = 1 g/cm³ = 1,000 kg/m³ යි.',
        ),
        set(
          'Depth in water~ජලයේ ගැඹුර',
          'Lower the probes until the water pressure is 3,000 Pa above atmospheric pressure.~ජලයේ පීඩනය වායුගෝලීය පීඩනයට වඩා 3,000 Pa කින් වැඩි වන තෙක් සංවේදක පහත් කරන්න.',
          0,
          40,
          5,
          5,
          'cm',
          30,
          'Convert 30 cm to 0.30 m. The pressure increase in water is ρgh = 1,000 × 10 × 0.30 = 3,000 Pa.~30 cm යනු 0.30 m යි. ජලයේ පීඩන වැඩිවීම ρgh = 1,000 × 10 × 0.30 = 3,000 Pa යි.',
        ),
        pick(
          'Equal depths~සමාන ගැඹුරු',
          'Why is the oil reading lower at 30 cm?~30 cm දී තෙල්වල පාඨාංකය අඩු ඇයි?',
          [
            'Less gravity in oil~තෙල් තුළ ගුරුත්වය අඩු නිසා',
            'Oil has lower density~තෙල්වල ඝනත්වය අඩු නිසා',
            'Oil has no mass~තෙල්වලට ස්කන්ධයක් නැති නිසා',
          ],
          1,
          'Oil density is 0.8 × 1,000 = 800 kg/m³. At equal depth it gives 80% of the water reading, or 2,400 Pa.~තෙල්වල ඝනත්වය 0.8 × 1,000 = 800 kg/m³ යි. එකම ගැඹුරේදී ලැබෙන්නේ ජලයේ පාඨාංකයෙන් 80% ක් හෙවත් 2,400 Pa යි.',
        ),
        set(
          'Oil pressure~තෙල්වල පීඩනය',
          'Find the depth where the oil probe reads 1,600 Pa.~තෙල්වල පාඨාංකය 1,600 Pa වන ගැඹුර සොයන්න.',
          0,
          40,
          5,
          35,
          'cm',
          20,
          'For oil, h = 1,600 ÷ (800 × 10) = 0.20 m. At the same depth the water sensor reads 2,000 Pa.~තෙල් සඳහා h = 1,600 ÷ (800 × 10) = 0.20 m යි. එම ගැඹුරේදී ජලයේ පාඨාංකය 2,000 Pa යි.',
        ),
        pick(
          'Absolute pressure~නිරපේක්ෂ පීඩනය',
          'Atmospheric pressure is 100,000 Pa. Find the absolute pressure 30 cm below the water surface.~වායුගෝලීය පීඩනය 100,000 Pa යි. ජල මතුපිටට 30 cm පහළින් නිරපේක්ෂ පීඩනය කීයද?',
          ['3,000 Pa', '97,000 Pa', '103,000 Pa'],
          2,
          'Add the surface pressure to the gauge reading. p = p₀ + ρgh = 100,000 + 3,000 Pa.~මානයේ පාඨාංකයට මතුපිට පීඩනය එකතු කරන්න. p = p₀ + ρgh = 100,000 + 3,000 Pa යි.',
        ),
      ],
      [1, 3, 4],
    ),

    hydraulicLift: lab(
      1,
      'Push piston A down and watch B rise. A has area 2 cm² and B has area 10 cm². The model uses an incompressible liquid and ignores friction and height effects.~A පිස්ටනය පහළට තල්ලු කළ විට B ඉහළ යන හැටි බලමු. A හි වර්ගඵලය 2 cm² ද B හි 10 cm² ද වේ. මෙම ආදර්ශයේ ද්‍රවය අසම්පීඩ්‍යයි. ඝර්ෂණය හා උසෙහි වෙනස නිසා ඇති බලපෑම් නොසලකමු.',
      [
        pick(
          'Pascal’s principle~පැස්කල් මූලධර්මය',
          'Which quantity is transmitted unchanged through the enclosed liquid?~සංවෘත ද්‍රවය තුළ වෙනස් නොවී සම්ප්‍රේෂණය වන්නේ කුමක්ද?',
          ['Piston travel~පිස්ටනය ගමන් කරන දුර', 'Pressure change~පීඩන වෙනස', 'Force~බලය'],
          1,
          'The pressure change is shared throughout the liquid. B has five times the area, so the same pressure change gives five times the force.~පීඩන වෙනස ද්‍රවය පුරා සම්ප්‍රේෂණය වේ. B හි වර්ගඵලය පස් ගුණයක් නිසා එම පීඩන වෙනසින් බලය පස් ගුණයක් ලැබේ.',
        ),
        set(
          'Piston travel~පිස්ටනයේ ගමන',
          'Adjust the downward travel of A to lift B by 1 cm.~B පිස්ටනය 1 cm කින් එසවීමට A පහළට යන දුර සකසන්න.',
          0,
          5,
          1,
          2,
          'cm',
          5,
          'A displaces 2 × 5 = 10 cm³. That same volume raises B by 10 ÷ 10 = 1 cm.~A මගින් 2 × 5 = 10 cm³ විස්ථාපනය කරයි. එම පරිමාවෙන් B ඉහළ යන්නේ 10 ÷ 10 = 1 cm යි.',
        ),
        pick(
          'Force gain~බල වාසිය',
          'What force does B deliver when A receives 20 N?~A ට 20 N යෙදූ විට B මගින් ලැබෙන බලය කීයද?',
          ['100 N', '4 N', '20 N'],
          0,
          'F₁/A₁ = F₂/A₂. Multiply 20 N by the area ratio 10/2 to obtain 100 N.~F₁/A₁ = F₂/A₂ යි. 20 N අගය 10/2 වර්ගඵල අනුපාතයෙන් ගුණ කර 100 N ලබා ගන්න.',
        ),
        set(
          'Match the load~භාරයට ගළපමු',
          'Set the force on A to balance a 60 N load on B.~B මත 60 N භාරයක් සමතුලිත කිරීමට A මත බලය සකසන්න.',
          0,
          20,
          2,
          6,
          'N',
          12,
          'Divide the required force by five. An input of 12 N gives 60 N at B.~අවශ්‍ය බලය පහෙන් බෙදන්න. A ට 12 N යෙදූ විට B හි 60 N ලැබේ.',
        ),
        pick(
          'Compare work~කාර්යය සසඳමු',
          'A moves 5 cm under 20 N. B lifts 100 N by 1 cm. How much work does B deliver?~20 N යටතේ A ගමන් කරන දුර 5 cm යි. B මගින් 100 N භාරයක් 1 cm ඔසවයි. ප්‍රතිදාන කාර්යය කීයද?',
          ['5 J', '100 J', '1 J'],
          2,
          'Input work is 20 × 0.05 = 1 J. Output work is 100 × 0.01 = 1 J. The larger force acts over a shorter distance.~ආදාන කාර්යය 20 × 0.05 = 1 J යි. ප්‍රතිදාන කාර්යය 100 × 0.01 = 1 J යි. වැඩි බලය ක්‍රියා කරන්නේ අඩු දුරක් තුළයි.',
        ),
      ],
      [0, 1, 4],
    ),

    buoyantLoad: lab(
      2,
      'Lower a 12 N block into water using a force meter. Then load a floating boat. Compare the upward force with the weight of water displaced. Use g = 10 m/s².~බල මානයකින් 12 N බර කුට්ටියක් ජලයට පහත් කරමු. පසුව පාවෙන බෝට්ටුවකට භාර එක් කරමු. උඩුකුරු තෙරපුම හා විස්ථාපිත ජලයේ බර සසඳන්න. g = 10 m/s² ගන්න.',
      [
        pick(
          'Apparent weight~පෙනෙන බර',
          'The submerged block gives a meter reading of 7 N. What is the upthrust?~ගිලුණු කුට්ටිය සඳහා මානයේ පාඨාංකය 7 N යි. උඩුකුරු තෙරපුම කීයද?',
          ['19 N', '7 N', '5 N'],
          2,
          'The meter and the water together support the 12 N weight. Upthrust U = 12 − 7 = 5 N.~මානය හා ජලය එක්ව 12 N බර දරයි. උඩුකුරු තෙරපුම U = 12 − 7 = 5 N යි.',
        ),
        set(
          'Partial immersion~අර්ධ වශයෙන් ගිල්වීම',
          'Adjust the submerged percentage until the meter reads 9 N.~මානයේ පාඨාංකය 9 N වන තෙක් ගිලුණු පරිමා ප්‍රතිශතය සකසන්න.',
          0,
          100,
          10,
          20,
          '%',
          60,
          'At 60% immersion the block displaces 300 cm³ of water. Upthrust is 3 N, leaving 12 − 3 = 9 N on the meter.~60% ක් ගිලුණු විට ජලය 300 cm³ විස්ථාපනය වේ. තෙරපුම 3 N බැවින් මානයේ 12 − 3 = 9 N ලැබේ.',
        ),
        pick(
          'Displaced volume~විස්ථාපිත පරිමාව',
          'A fully submerged block experiences 5 N upthrust in water. Find its volume.~ජලයේ සම්පූර්ණයෙන් ගිලුණු කුට්ටියකට 5 N තෙරපුමක් ලැබේ. පරිමාව කීයද?',
          ['500 cm³', '50 cm³', '5,000 cm³'],
          0,
          'V = U/(ρg) = 5 ÷ (1,000 × 10) = 0.0005 m³ = 500 cm³. Moving deeper after full immersion leaves this volume unchanged.~V = U/(ρg) = 5 ÷ (1,000 × 10) = 0.0005 m³ = 500 cm³ යි. සම්පූර්ණයෙන් ගිලුණු පසු තවත් පහළට ගියත් මෙම පරිමාව වෙනස් නොවේ.',
        ),
        set(
          'Load the boat~බෝට්ටුවට භාර එක් කරමු',
          'The empty boat weighs 1 N. Add 1 N blocks until it displaces 300 cm³ of water.~හිස් බෝට්ටුවේ බර 1 N යි. ජලය 300 cm³ විස්ථාපනය වන තෙක් 1 N බැගින් වූ කුට්ටි එක් කරන්න.',
          0,
          3,
          1,
          0,
          '',
          2,
          'The displaced water weighs 3 N. The boat contributes 1 N and two blocks add 2 N.~විස්ථාපිත ජලයේ බර 3 N යි. බෝට්ටුවෙන් 1 N හා කුට්ටි දෙකෙන් 2 N ලැබේ.',
        ),
        pick(
          'Floating balance~ඉපිලීමේ සමතුලිතතාව',
          'Why does the boat sit lower when a third block is added?~තුන්වන කුට්ටිය එක් කළ විට බෝට්ටුව තවත් ගිලෙන්නේ ඇයි?',
          [
            'Water density falls~ජලයේ ඝනත්වය අඩු වේ',
            'It must displace more water~වැඩිපුර ජලය විස්ථාපනය කළ යුතුයි',
            'Gravity becomes weaker~ගුරුත්වය අඩු වේ',
          ],
          1,
          'The boat sinks a little until it displaces another 100 cm³ of water. That supplies the extra 1 N of upthrust.~තවත් ජලය 100 cm³ විස්ථාපනය වන තෙක් බෝට්ටුව මඳක් ගිලේ. එයින් අවශ්‍ය අමතර 1 N තෙරපුම ලැබේ.',
        ),
      ],
      [1, 2, 4],
    ),

    venturiFlow: lab(
      3,
      'Follow the tracers through a horizontal pipe. Inlet A has area 4 cm². Outlet B starts at 2 cm². The vertical columns show static pressure. Assume steady water flow without leaks or friction.~තිරස් නළය දිගේ යන සලකුණු බලමු. A පිවිසුමේ වර්ගඵලය 4 cm² හා B පිටවුමේ මුල් වර්ගඵලය 2 cm² යි. සිරස් ජල කඳන් මගින් ස්ථිතික පීඩනය පෙන්වයි. ගැලීම ස්ථිරයි. කාන්දු හෝ ඝර්ෂණ හානි නැත.',
      [
        pick(
          'Flow rate~ප්‍රවාහ ශීඝ්‍රතාව',
          'Water fills a 2 L container in 10 s. What is the volume flow rate?~2 L භාජනයක් ජලයෙන් පිරීමට 10 s ගත වේ. පරිමා ප්‍රවාහ ශීඝ්‍රතාව කීයද?',
          ['0.002 m³/s', '0.0002 m³/s', '0.2 m³/s'],
          1,
          'Convert 2 L to 0.002 m³ and divide by 10 s. The same 0.0002 m³ passes through each section every second.~2 L යනු 0.002 m³ යි. එය 10 s න් බෙදන්න. සෑම තත්පරයකදීම එක් එක් හරස්කඩ හරහා 0.0002 m³ බැගින් ගමන් කරයි.',
        ),
        set(
          'Filling time~පිරෙන කාලය',
          'Change the time to collect 2 L so the speed at A is 0.25 m/s.~A හි වේගය 0.25 m/s වීමට ජලය 2 L එකතු වන කාලය සකසන්න.',
          10,
          25,
          5,
          10,
          's',
          20,
          'Q = Av = 0.0004 × 0.25 = 0.0001 m³/s. Collecting 0.002 m³ takes 20 s.~Q = Av = 0.0004 × 0.25 = 0.0001 m³/s යි. 0.002 m³ එකතු වීමට 20 s ගත වේ.',
        ),
        pick(
          'Continuity~සන්තති සමීකරණය',
          'With 2 L in 10 s, water enters at 0.5 m/s. What speed does it reach in the 2 cm² section?~10 s තුළ 2 L ගලන විට ඇතුළු වන වේගය 0.5 m/s යි. 2 cm² කොටසේ වේගය කීයද?',
          ['1 m/s', '0.25 m/s', '0.5 m/s'],
          0,
          'The area halves, so speed doubles to keep A₁v₁ = A₂v₂. The tracers move faster through the narrow part.~A₁v₁ = A₂v₂ පවත්වා ගැනීමට වර්ගඵලය අඩක් වන විට වේගය දෙගුණ වේ. පටු කොටසේ සලකුණු වේගයෙන් යයි.',
        ),
        set(
          'Match the columns~ජල මට්ටම් සම කරමු',
          'Adjust the outlet area until both pressure columns have equal heights.~පීඩන නළ දෙකේ ජල මට්ටම් සමාන වන තෙක් පිටවුමේ වර්ගඵලය සකසන්න.',
          2,
          4,
          0.5,
          2,
          'cm²',
          4,
          'With both areas at 4 cm², both speeds are 0.5 m/s. At the same elevation the ideal pressure difference is zero.~වර්ගඵල දෙකම 4 cm² වූ විට වේග දෙකම 0.5 m/s යි. එකම උසකදී මෙම ආදර්ශයේ පීඩන වෙනස ශුන්‍යයි.',
        ),
        pick(
          'Pressure drop~පීඩන අඩුවීම',
          'At A the speed is 0.5 m/s and at B it is 1 m/s. For water of density 1,000 kg/m³, find pA − pB.~A හි වේගය 0.5 m/s හා B හි වේගය 1 m/s යි. ජලයේ ඝනත්වය 1,000 kg/m³ නම් pA − pB කීයද?',
          ['750 Pa', '125 Pa', '375 Pa'],
          2,
          'At equal height, pA − pB = ½ρ(vB² − vA²) = 500 × (1 − 0.25) = 375 Pa. The lower column at B shows the lower pressure.~සමාන උසේදී pA − pB = ½ρ(vB² − vA²) = 500 × (1 − 0.25) = 375 Pa යි. B හි අඩු ජල මට්ටමෙන් අඩු පීඩනය පෙනේ.',
        ),
      ],
      [2, 1, 3],
    ),
  };
}
