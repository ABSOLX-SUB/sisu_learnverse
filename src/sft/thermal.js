import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'bridgeJoint',
    name: 'Size a bridge expansion gap~පාලමක ප්‍රසාරණ පරතරය සොයමු',
    check: {
      prompt:
        'A liquid expands by 6 mL while the container capacity increases by 2 mL. What expansion do you observe?~ද්‍රවයක් 6 mL ප්‍රසාරණය වන විට බඳුනේ ධාරිතාව 2 mL වැඩි වේ. දෘශ්‍ය ප්‍රසාරණය කීයද?',
      options: ['4 mL', '8 mL', '6 mL'],
      reason:
        'The container makes room for 2 mL of the increase. The apparent expansion is 6 − 2 = 4 mL.~බඳුන පුළුල් වීමෙන් 2 mL කට ඉඩ ලැබේ. දෘශ්‍ය ප්‍රසාරණය 6 − 2 = 4 mL යි.',
    },
  },
  {
    id: 'iceLab',
    name: 'Mix water and melt ice~ජලය මිශ්‍ර කර අයිස් දිය කරමු',
    check: {
      prompt:
        'At the same pressure, what happens to the temperature of pure ice and water while the ice is melting?~පීඩනය නියත විට පිරිසිදු අයිස් හා ජල මිශ්‍රණයක අයිස් දිය වන අතරතුර උෂ්ණත්වයට කුමක් වේද?',
      options: [
        'It stays at the melting point~ද්‍රවාංකයේම පවතී',
        'It rises steadily~ක්‍රමයෙන් ඉහළ යයි',
        'It falls steadily~ක්‍රමයෙන් පහළ යයි',
      ],
      reason:
        'The energy changes ice to water. Temperature begins rising once all the ice has melted and heating continues.~ශක්තිය වැය වන්නේ අයිස් ජලය බවට පත් කිරීමටයි. සියලු අයිස් දිය වූ පසු තවදුරටත් තාපය ලැබෙන විට උෂ්ණත්වය ඉහළ යයි.',
    },
  },
  {
    id: 'insulatedCups',
    name: 'Compare heat transfer~තාප සංක්‍රමණය සසඳමු',
    check: {
      prompt:
        'Why does a vacuum flask also have shiny inner surfaces?~රික්ත බෝතලයක ඇතුළත පෘෂ්ඨ ද දිලිසෙන ලෙස සකසන්නේ ඇයි?',
      options: [
        'To reduce radiation~විකිරණය අඩු කිරීමට',
        'To stop evaporation only~වාෂ්පීභවනය පමණක් නැවැත්වීමට',
        'To increase conduction~සන්නයනය වැඩි කිරීමට',
      ],
      reason:
        'The vacuum limits conduction and convection across the gap. Shiny surfaces reduce the remaining transfer by radiation.~රික්තය නිසා පරතරය හරහා සන්නයනය හා සංවහනය අඩු වේ. දිලිසෙන පෘෂ්ඨ විකිරණයෙන් සිදුවන තාප හුවමාරුව අඩු කරයි.',
    },
  },
].map((j, i) => ({
  ...j,
  code: String(i + 31),
  page: i + 34,
  topic: '10.' + (i + 1),
  zone: 0,
  grade: 12,
}));

export function thermalCourse(t) {
  const { lesson, pick, set } = lessonTools((en, si = en) => t(en, si));
  function lab(i, intro, steps, frames) {
    return lesson(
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
  }
  const modes = ['Conduction~සන්නයනය', 'Convection~සංවහනය', 'Radiation~විකිරණය'];
  return {
    bridgeJoint: lab(
      0,
      'The left end of a 20 m steel deck is fixed. Heat the deck and watch the joint on the right. The movement is magnified.~මීටර් 20 ක් දිග වානේ පාලමේ වම් කෙළවර සවි කර ඇත. පාලම රත් කර දකුණු කෙළවරේ පරතරය බලන්න. චලනය විශාල කර පෙන්වා ඇත.',
      [
        pick(
          'Expansion joint~ප්‍රසාරණ පරතරය',
          'Why leave a gap at the free end of the bridge?~පාලමේ නිදහස් කෙළවරේ පරතරයක් තබන්නේ ඇයි?',
          [
            'To allow thermal expansion~තාප ප්‍රසාරණයට ඉඩ දීමට',
            'To increase the steel mass~වානේ ස්කන්ධය වැඩි කිරීමට',
            'To prevent a temperature rise~උෂ්ණත්වය වැඩි වීම වැළැක්වීමට',
          ],
          0,
          'As steel warms, the deck lengthens. The joint gives the free end room to move.~වානේ රත් වන විට පාලම දිගු වේ. පරතරය නිසා නිදහස් කෙළවරට චලනය වීමට ඉඩ ලැබේ.',
        ),
        set(
          'Temperature rise~උෂ්ණත්ව වැඩිවීම',
          'The steel starts at 20 °C. Set the temperature rise in kelvin to reach 50 °C.~වානේ මුලදී 20 °C යි. 50 °C දක්වා රත් කිරීමට අවශ්‍ය උෂ්ණත්ව වැඩිවීම කෙල්වින්වලින් සකසන්න.',
          0,
          40,
          5,
          10,
          'K',
          30,
          'The change is 50 − 20 = 30 °C. A temperature difference of 30 °C equals 30 K.~වෙනස 50 − 20 = 30 °C යි. සෙල්සියස් අංශක 30 ක උෂ්ණත්ව වෙනසක් 30 K ට සමානයි.',
        ),
        pick(
          'Deck extension~දිග වැඩිවීම',
          'For steel, α = 12 × 10⁻⁶ K⁻¹. Use ΔL = αL₀ΔT for 20 m and 30 K. How far does the end move?~වානේ සඳහා α = 12 × 10⁻⁶ K⁻¹ යි. 20 m හා 30 K සඳහා ΔL = αL₀ΔT යොදා කෙළවර ගමන් කරන දුර සොයන්න.',
          ['0.72 mm', '72 mm', '7.2 mm'],
          2,
          '12 × 10⁻⁶ × 20 × 30 = 0.0072 m. Multiply by 1,000 to get 7.2 mm.~12 × 10⁻⁶ × 20 × 30 = 0.0072 m යි. 1,000 න් ගුණ කළ විට 7.2 mm ලැබේ.',
        ),
        set(
          'Test a gap~පරතරය පරීක්ෂා කරමු',
          'Choose the smallest whole number of millimetres that leaves some space after 7.2 mm of expansion in this model.~මෙම ආකෘතියේ 7.2 mm ක ප්‍රසාරණයෙන් පසුවත් යම් ඉඩක් ඉතිරි වන කුඩාම පූර්ණ මිලිමීටර ගණන තෝරන්න.',
          0,
          12,
          1,
          4,
          'mm',
          8,
          'A 7 mm gap closes too soon. An 8 mm gap leaves 8 − 7.2 = 0.8 mm of space.~7 mm පරතරය කලින්ම වැසෙයි. 8 mm පරතරයක් තැබූ විට 8 − 7.2 = 0.8 mm ඉතිරි වේ.',
        ),
        pick(
          'Blocked joint~වැසුණු පරතරය',
          'Here the gap is only 4 mm. What builds up when the deck can no longer expand freely?~මෙහි පරතරය 4 mm පමණයි. තවදුරටත් නිදහසේ ප්‍රසාරණය විය නොහැකි විට ඇති වන්නේ කුමක්ද?',
          [
            'More clearance~වැඩි පරතරයක්',
            'Compressive stress~සම්පීඩක ප්‍රත්‍යාබලය',
            'A lower steel mass~අඩු වානේ ස්කන්ධයක්',
          ],
          1,
          'After contact the support resists further expansion. The heated deck is compressed.~කෙළවර ආධාරකයට ස්පර්ශ වූ පසු එය තවදුරටත් ප්‍රසාරණයට බාධා කරයි. එවිට රත් වූ කොටස සම්පීඩනයට ලක් වේ.',
        ),
      ],
      [0, 2, 3],
    ),
    iceLab: lab(
      1,
      'First mix water in an insulated cup. Then give 100 g of ice energy in stages. Assume no energy is lost to the cup or the room.~පළමුව පරිවරණය කළ කෝප්පයක ජලය මිශ්‍ර කරමු. ඉන්පසු අයිස් 100 g කට අදියරෙන් අදියර ශක්තිය ලබා දෙමු. කෝප්පයට හෝ වටපිටාවට තාපය හානි නොවේ යැයි ගනිමු.',
      [
        pick(
          'Equal masses~සමාන ස්කන්ධ',
          'Mix 100 g of water at 20 °C with 100 g at 40 °C. Predict the final temperature.~20 °C ජලය 100 g හා 40 °C ජලය 100 g මිශ්‍ර කළ විට අවසාන උෂ්ණත්වය කීයද?',
          ['20 °C', '30 °C', '60 °C'],
          1,
          'Equal masses of water change temperature by equal amounts. The warm water cools by 10 °C and the cold water warms by 10 °C.~සමාන ජල ස්කන්ධවල උෂ්ණත්ව වෙනස්වීම් සමානයි. උණු ජලය 10 °C කින් සිසිල් වන අතර සිසිල් ජලය 10 °C කින් රත් වේ.',
        ),
        set(
          'Change the mixture~මිශ්‍රණය වෙනස් කරමු',
          'Keep 100 g at 20 °C. How much water at 40 °C gives a mixture at 32 °C?~20 °C ජලය 100 g තබා ගන්න. 32 °C මිශ්‍රණයක් ලැබීමට 40 °C ජලය කොපමණ එකතු කළ යුතුද?',
          50,
          250,
          25,
          100,
          'g',
          150,
          'Heat lost equals heat gained. The warm water loses 8 K and the cold water gains 12 K, so m = 100 × 12/8 = 150 g.~අහිමි තාපය ලැබූ තාපයට සමානයි. උණු ජලයේ උෂ්ණත්වය 8 K අඩුවී සිසිල් ජලයේ 12 K වැඩි වේ. එනිසා m = 100 × 12/8 = 150 g.',
        ),
        set(
          'Melt half~අඩක් දිය කරමු',
          'Start with 100 g of ice at 0 °C. Supply enough energy to melt 50 g. Use L = 334 kJ/kg.~0 °C අයිස් 100 g කින් අරඹන්න. ඉන් 50 g දිය කිරීමට අවශ්‍ය ශක්තිය සපයන්න. L = 334 kJ/kg යි.',
          0,
          33.4,
          0.1,
          10,
          'kJ',
          16.7,
          'Use Q = mL with 50 g = 0.050 kg. It takes 0.050 × 334 = 16.7 kJ while the mixture stays at 0 °C.~50 g = 0.050 kg නිසා Q = mL අනුව 0.050 × 334 = 16.7 kJ අවශ්‍යයි. මිශ්‍රණය 0 °C හි පවතී.',
        ),
        set(
          'Last ice crystal~අවසන් අයිස් කැටය',
          'Find the minimum total energy needed to melt all 100 g of ice at 0 °C.~0 °C අයිස් 100 g සියල්ල දිය කිරීමට අවශ්‍ය අවම මුළු ශක්තිය සොයන්න.',
          0,
          42,
          0.1,
          16.7,
          'kJ',
          33.4,
          'Melting 0.10 kg needs 0.10 × 334 = 33.4 kJ. The last ice melts before the water starts to warm.~0.10 kg දිය කිරීමට 0.10 × 334 = 33.4 kJ අවශ්‍යයි. ජලය රත් වීමට පෙර අවසන් අයිස් කැටයත් දිය වේ.',
        ),
        set(
          'Warm the water~ජලය රත් කරමු',
          'Set the total energy from the start to reach 10 °C. For water, c = 4.2 kJ/(kg·K).~ආරම්භයේ සිට 10 °C දක්වා අවශ්‍ය මුළු ශක්තිය සකසන්න. ජලය සඳහා c = 4.2 kJ/(kg·K) යි.',
          33.4,
          41.8,
          0.1,
          33.4,
          'kJ',
          37.6,
          'Warming the water takes mcΔT = 0.10 × 4.2 × 10 = 4.2 kJ. Add the melting energy to get 33.4 + 4.2 = 37.6 kJ.~ජලය රත් කිරීමට mcΔT = 0.10 × 4.2 × 10 = 4.2 kJ වැය වේ. දිය කිරීමට වැය වූ ශක්තිය එකතු කළ විට 33.4 + 4.2 = 37.6 kJ යි.',
        ),
      ],
      [0, 2, 4],
    ),
    insulatedCups: lab(
      2,
      'Spot three ways heat moves. Then compare two identical covered cups with equal water masses at 80 °C. Only one has a cloth wrap. Readings are simulated.~තාපය ගමන් කරන ක්‍රම තුන හඳුනාගන්න. පසුව සමාන ජල ස්කන්ධ 80 °C දී ඇති එක සමාන පියන් සහිත කෝප්ප දෙක සසඳන්න. එකක් පමණක් රෙදිවලින් ඔතා ඇත. මේවා ආකෘතියේ පාඨාංකයි.',
      [
        pick(
          'Metal spoon~ලෝහ හැන්ද',
          'The tip of a spoon is in hot water. How does heat reach the handle through the metal?~හැන්දේ කෙළවර උණු ජලයේ ඇත. ලෝහය හරහා මිටට තාපය ලැබෙන්නේ කෙසේද?',
          modes,
          0,
          'Energy travels along the solid spoon without the metal moving as a whole. This is conduction.~ලෝහය සමස්තයක් ලෙස ගමන් නොකර ඝන හැන්ද දිගේ ශක්තිය පැතිරීම සන්නයනයයි.',
        ),
        pick(
          'Circulating water~ජල සංසරණය',
          'Warmer water rises above the heater and cooler water sinks at the side. Which process carries heat with the water?~තාපකයට ඉහළින් උණු ජලය නැඟී පැත්තෙන් සිසිල් ජලය පහළ යයි. ජලය සමඟ තාපය ගමන් කරන ක්‍රමය කුමක්ද?',
          modes,
          1,
          'Heating reduces the density of this warm water. Rising and sinking water carries energy in a convection current.~මෙම උණු ජලය රත් කළ විට ඝනත්වය අඩු වේ. ඉහළ හා පහළ යන ජලය සංවහන ධාරාවක් ලෙස ශක්තිය ගෙන යයි.',
        ),
        pick(
          'Across a gap~පරතරයක් හරහා',
          'Which transfer from the glowing element to the dark plate could still occur across a vacuum?~දිලිසෙන තාපකයේ සිට අඳුරු තහඩුවට රික්තයක් හරහාත් තාපය ගමන් කළ හැකි ක්‍රමය කුමක්ද?',
          modes,
          2,
          'Thermal radiation travels as electromagnetic waves. It can cross empty space.~තාප විකිරණය විද්‍යුත් චුම්බක තරංග ලෙස ගමන් කරයි. එය හිස් අවකාශය හරහාත් ගමන් කරයි.',
        ),
        set(
          'Cooling test~සිසිලනය මනිමු',
          'Record the initial temperatures at 0 min. Move the timer forward by three intervals of 2 minutes each.~මුල් උෂ්ණත්ව විනාඩි 0 දී සටහන් කරන්න. විනාඩි 2 බැගින් කාල පරාස තුනක් ඉදිරියට යන්න.',
          0,
          10,
          2,
          0,
          'min',
          6,
          'After readings at 2, 4 and 6 minutes, the wrapped cup is warmer. Trapped air slows heat loss.~විනාඩි 2, 4 හා 6 දී පාඨාංක ගන්න. ඔතා ඇති කෝප්පයේ උෂ්ණත්වය වැඩියි. රෙදි අතර සිර වූ වාතය තාප හානිය අඩු කරයි.',
        ),
        pick(
          'Compare the cups~කෝප්ප සසඳමු',
          'At 6 minutes the wrapped cup reads 71.4 °C and the bare cup 63.7 °C. How much warmer is the wrapped cup?~විනාඩි 6 දී ඔතා ඇති කෝප්පයේ 71.4 °C හා අනෙක් කෝප්පයේ 63.7 °C යි. ඔතා ඇති කෝප්පය කොපමණ වැඩියෙන් උණුසුම්ද?',
          ['16.3 °C', '7.7 °C', '8.6 °C'],
          1,
          'Subtract the simultaneous readings. 71.4 − 63.7 = 7.7 °C. Both cups cooled, but the wrap slowed the loss.~එකම මොහොතේ පාඨාංක අඩු කරන්න. 71.4 − 63.7 = 7.7 °C යි. දෙකම සිසිල් වුවත් ආවරණය නිසා තාප හානිය අඩු විය.',
        ),
      ],
      [0, 1, 3],
    ),
  };
}
