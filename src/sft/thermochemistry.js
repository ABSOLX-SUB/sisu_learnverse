import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'coldBottle',
    name: 'Where did the drops come from?~ජල බිඳු ආවේ කොහෙන්ද?',
    check: {
      prompt:
        'A sealed bottle warms up without leaking. What crossed its boundary?~කාන්දු නොවන වසා ඇති බෝතලයක් උණුසුම් වේ. එහි මායිම හරහා ගියේ කුමක්ද?',
      options: ['Energy only~ශක්තිය පමණයි', 'Matter only~ද්‍රව්‍ය පමණයි', 'Neither~කිසිවක් නැත'],
      reason:
        'The cap keeps matter inside, but heat can pass through the wall. This is a closed system.~පියන නිසා ද්‍රව්‍ය ඇතුළත රැඳෙයි. බිත්තිය හරහා තාපය ගමන් කළ හැකි නිසා මෙය සංවෘත පද්ධතියකි.',
    },
  },
  {
    id: 'phaseChamber',
    name: 'Follow the water molecules~ජල අණු හඹා යමු',
    check: {
      prompt:
        'Frost forms directly from water vapour. Which way does heat flow?~ජල වාෂ්ප සෘජුවම තුහින බවට පත් වේ. තාපය ගමන් කරන්නේ කුමන දිශාවටද?',
      options: [
        'To the surroundings~පරිසරයට',
        'Into the water vapour~ජල වාෂ්ප වෙත',
        'No heat flows~තාපය ගමන් නොකරයි',
      ],
      reason:
        'Gas becomes solid without a liquid stage. Deposition releases heat, the reverse of sublimation.~ද්‍රව අවස්ථාවක් නැතිව වායුව ඝන වේ. ඌර්ධ්වපාතනයේ ප්‍රතිවිරුද්ධ ක්‍රියාව වන ප්‍රතිඌර්ධ්වපාතනයේදී තාපය මුදා හැරේ.',
    },
  },
  {
    id: 'reactionCup',
    name: 'Measure the heat of neutralisation~උදාසීනකරණ තාපය මනිමු',
    check: {
      prompt:
        'If some heat escapes to the room, how will the calculated ΔH change for this reaction?~තාපයෙන් කොටසක් කාමරයට ගියහොත් මෙම ප්‍රතික්‍රියාව සඳහා ගණනය කරන ΔH අගයට කුමක් වේද?',
      options: [
        'Less negative~සෘණ බව අඩු වේ',
        'More negative~සෘණ බව වැඩි වේ',
        'Becomes positive~ධන වේ',
      ],
      reason:
        'The solution warms less. A smaller positive mcΔT means that −q/n is closer to zero.~ද්‍රාවණයේ උෂ්ණත්වය අඩුවෙන් ඉහළ යයි. ධන mcΔT අගය අඩු වන විට −q/n ශූන්‍යයට ළං වේ.',
    },
  },
].map((j, i) => ({
  ...j,
  code: ['34A', '34B', '35'][i],
  page: i === 2 ? 38 : 37,
  topic: i === 2 ? '11.2' : '11.1',
  zone: 0,
  grade: 12,
}));

export function thermochemistryCourse(t) {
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
  const systems = ['Open~විවෘත', 'Closed~සංවෘත', 'Isolated~හුදකලා'];
  return {
    coldBottle: lab(
      0,
      'Start with a dry, sealed bottle of ice water in warm, humid air. The contents are the system. Watch both sides of the wall.~පිටත වියළි, පියන වසා ඇති අයිස් ජල බෝතලයක් උණුසුම් තෙත් වාතයේ තබමු. පද්ධතිය බෝතලයේ අන්තර්ගතයයි. බිත්තියේ දෙපසම බලන්න.',
      [
        pick(
          'Outside the bottle~බෝතලයෙන් පිටත',
          'Drops appear on the outside. Where was that water a moment ago?~පිටත ජල බිඳු මතු වේ. ඒ ජලය මොහොතකට පෙර තිබුණේ කොහේද?',
          [
            'In the air as water vapour~වාතයේ ජල වාෂ්ප ලෙස',
            'In the ice cubes~අයිස් කැට තුළ',
            'Under the cap~පියන යට',
          ],
          0,
          'Air next to the cold wall cools below its dew point. Water vapour in the air condenses on the outside. The seal is intact.~සීතල බිත්තිය අසල වාතය පිනි අංකයට වඩා සිසිල් වේ. වාතයේ ජල වාෂ්ප පිටත ඝනීභවනය වේ. බෝතලය තවමත් වසා ඇත.',
        ),
        set(
          'Observe over time~කාලය සමඟ නිරීක්ෂණය',
          'Move through the recording. Stop when half of the original 40 g of ice remains. Each interval melts 5 g in this model.~දර්ශනය ඉදිරියට ගෙන ගොස් මුල් අයිස් 40 g න් අඩක් ඉතිරි වූ විට නවතන්න. ආකෘතියේ එක් කාල පියවරකදී 5 g බැගින් දිය වේ.',
          0,
          8,
          1,
          1,
          t('intervals', 'පියවර'),
          4,
          'Half of 40 g is 20 g. After four intervals 4 × 5 g has melted. The liquid gains exactly the mass the ice loses.~40 g න් අඩක් 20 g යි. පියවර හතරකදී 4 × 5 g දිය වේ. අයිස්වලින් අඩු වූ ස්කන්ධයම ද්‍රවයට එකතු වේ.',
        ),
        pick(
          'Across the wall~බිත්තිය හරහා',
          'Heat enters from the room and melts the ice. No water crosses the wall or cap. Which system is this?~කාමරයෙන් ලැබෙන තාපය අයිස් දිය කරයි. බිත්තිය හෝ පියන හරහා ජලය ගමන් නොකරයි. මේ කුමන පද්ධතියක්ද?',
          systems,
          1,
          'The wall is the boundary. Heat crosses it but matter stays inside, so the system is closed.~බිත්තිය මායිමයි. ඒ හරහා තාපය ගියත් ද්‍රව්‍ය ඇතුළත රැඳෙන නිසා පද්ධතිය සංවෘතයි.',
        ),
        pick(
          'Lift the cap~පියන ඔසවමු',
          'With the cap off, air can enter or leave and heat can still pass. How would you classify the contents now?~පියන ඉවත් කළ විට වාතය ඇතුළු වීමට හෝ පිටවීමට හැකියි. තාපයද ගමන් කරයි. දැන් මෙය කුමන පද්ධතියක්ද?',
          systems,
          0,
          'Opening the bottle allows both matter and energy to cross the boundary. The system is open.~බෝතලය විවෘත කළ විට ද්‍රව්‍ය හා ශක්තිය යන දෙකම මායිම හරහා හුවමාරු විය හැකියි. මෙය විවෘත පද්ධතියකි.',
        ),
        pick(
          'Ideal insulation~පරිපූර්ණ පරිවරණය',
          'Imagine a rigid, perfectly insulated, sealed container. Neither matter nor energy can pass. What is this ideal system?~දෘඪ, සම්පූර්ණයෙන් පරිවරණය කළ වැසූ බඳුනක ද්‍රව්‍ය හෝ ශක්තිය හුවමාරු නොවේ. මෙය කුමන පද්ධතියක්ද?',
          systems,
          2,
          'An isolated system exchanges neither matter nor energy. A real flask only slows heat transfer.~හුදකලා පද්ධතියක් ද්‍රව්‍ය හෝ ශක්තිය හුවමාරු නොකරයි. සැබෑ උණුවතුර බෝතලයක් තාප හුවමාරුව මන්දගාමී කරයි.',
        ),
      ],
      [0, 2, 3],
    ),
    phaseChamber: lab(
      1,
      'Each red and white group represents one H₂O molecule. Follow the same 18 molecules through each change. Distances and speeds are illustrative.~රතු හා සුදු ගෝල සමූහයකින් එක් H₂O අණුවක් නිරූපණය වේ. වෙනස්වීම් තුළ එකම අණු 18 නිරීක්ෂණය කරන්න. දුර හා වේග ආදර්ශ ලෙස දක්වා ඇත.',
      [
        pick(
          'Melting~විලයනය',
          'The ordered ice structure breaks up. What happens to the molecules?~අයිස්වල ක්‍රමවත් සැකැස්ම බිඳ වැටේ. අණුවලට කුමක් වේද?',
          [
            'They turn into atoms~පරමාණු බවට පත් වේ',
            'They move past one another~එකිනෙක පසු කර චලනය වේ',
            'They stop moving~චලනය නවතී',
          ],
          1,
          'Melting absorbs heat. The molecules leave their fixed positions and can slide past one another. Each molecule is still H₂O.~විලයනයේදී තාපය අවශෝෂණය වේ. අණු නියත ස්ථානවලින් ඉවත් වී එකිනෙක පසු කර ගමන් කරයි. සෑම අණුවක්ම තවමත් H₂O යි.',
        ),
        set(
          'Vaporisation~වාෂ්පීකරණය',
          'Use the model to move one third of the 18 molecules into the vapour. How many must leave the liquid?~අණු 18 න් තුනෙන් එකක් වාෂ්ප තත්ත්වයට ගෙන යන්න. ද්‍රවයෙන් ඉවත් විය යුතු අණු ගණන කීයද?',
          0,
          18,
          1,
          2,
          t('molecules', 'අණු'),
          6,
          '18 ÷ 3 = 6 molecules in the vapour and 12 in the liquid. Vaporisation needs energy to separate molecules.~18 ÷ 3 = 6 යි. වාෂ්පයේ අණු 6 ක් හා ද්‍රවයේ 12 ක් තිබේ. වාෂ්පීකරණයේදී අණු වෙන් කිරීමට ශක්තිය අවශ්‍යයි.',
        ),
        pick(
          'Condensation~ඝනීභවනය',
          'Watch the gas collect as liquid on cooling. What happens to the surroundings?~සිසිල් වන වායුව ද්‍රවයක් ලෙස එකතු වන අයුරු බලන්න. පරිසරයට කුමක් සිදු වේද?',
          [
            'It receives heat~තාපය ලැබේ',
            'It loses heat~තාපය අහිමි වේ',
            'No heat transfer~තාප හුවමාරුවක් නැත',
          ],
          0,
          'As the vapour condenses, it gives heat to its surroundings. This is what happened on the cold bottle.~වාෂ්ප ඝනීභවනය වන විට පරිසරයට තාපය මුදා හැරේ. සීතල බෝතලය මත සිදු වූයේ මෙයයි.',
        ),
        pick(
          'Freezing~මිදීම',
          'The molecules settle into an ordered solid. Which process reverses this change?~අණු ක්‍රමවත් ඝන සැකැස්මකට එක් වේ. මෙය ආපසු හරවන ක්‍රියාව කුමක්ද?',
          ['Condensation~ඝනීභවනය', 'Deposition~ප්‍රතිඌර්ධ්වපාතනය', 'Melting~විලයනය'],
          2,
          'Freezing releases heat as the solid forms. Supplying heat melts the ice again.~මිදීමේදී ඝන ද්‍රව්‍යය සෑදෙන විට තාපය මුදා හැරේ. නැවත තාපය දුන් විට අයිස් දිය වේ.',
        ),
        pick(
          'Skip the liquid~ද්‍රව අවස්ථාව මඟ හරිමු',
          'Ice changes directly to vapour. Name the change and its heat direction.~අයිස් සෘජුවම වාෂ්ප වේ. වෙනස සහ තාපය ගමන් කරන දිශාව තෝරන්න.',
          [
            'Melting · heat in~විලයනය · තාපය ඇතුළට',
            'Sublimation · heat in~ඌර්ධ්වපාතනය · තාපය ඇතුළට',
            'Deposition · heat out~ප්‍රතිඌර්ධ්වපාතනය · තාපය පිටතට',
          ],
          1,
          'Sublimation takes in heat and goes directly from solid to gas. No liquid forms along this path.~ඌර්ධ්වපාතනයේදී තාපය අවශෝෂණය කර ඝන අවස්ථාවෙන් සෘජුවම වායු අවස්ථාවට පත් වේ. ද්‍රවයක් නොසෑදේ.',
        ),
      ],
      [0, 1, 4],
    ),
    reactionCup: lab(
      2,
      'Use the guide’s neutralisation data at constant pressure. The solution has a mass of 100 g and c = 4.2 J/(g·K). Ignore heat taken up by the cup.~නියත පීඩනයේදී පොතේ උදාසීනකරණ දත්ත භාවිත කරමු. ද්‍රාවණයේ ස්කන්ධය 100 g හා c = 4.2 J/(g·K) යි. කෝප්පය ලබා ගන්නා තාපය නොසලකමු.',
      [
        set(
          'Temperature rise~උෂ්ණත්ව වැඩිවීම',
          'The thermometer starts at 25.0 °C. Adjust the rise until the reading reaches 31.5 °C.~උෂ්ණත්වමානයේ මුල් පාඨාංකය 25.0 °C යි. පාඨාංකය 31.5 °C වන තෙක් වැඩිවීම සකසන්න.',
          0,
          10,
          0.5,
          2,
          'K',
          6.5,
          'ΔT = 31.5 − 25.0 = 6.5 K. The solution gets warmer because the reaction releases heat.~ΔT = 31.5 − 25.0 = 6.5 K යි. ප්‍රතික්‍රියාව තාපය මුදා හරින නිසා ද්‍රාවණය උණුසුම් වේ.',
        ),
        pick(
          'Heat gained by solution~ද්‍රාවණයට ලැබුණු තාපය',
          'Use q = mcΔT. How much heat does the solution gain for a 6.5 K rise?~q = mcΔT යොදන්න. 6.5 K වැඩිවීමකදී ද්‍රාවණයට ලැබෙන තාපය කීයද?',
          ['+273 J', '−2,730 J', '+2,730 J'],
          2,
          '100 × 4.2 × 6.5 = 2,730 J = 2.73 kJ. The solution gains heat, so its q is positive.~100 × 4.2 × 6.5 = 2,730 J = 2.73 kJ යි. ද්‍රාවණයට තාපය ලැබෙන බැවින් එහි q ධනයි.',
        ),
        set(
          'Amount reacting~ප්‍රතික්‍රියා කරන ප්‍රමාණය',
          'For a 1:1 reaction, choose the volume of 1.0 mol/L limiting reactant that forms 0.050 mol of water. Use n = cV with V in litres.~1:1 ප්‍රතික්‍රියාවක ජලය 0.050 mol සෑදීමට අවශ්‍ය 1.0 mol/L සීමාකාරී ප්‍රතික්‍රියකයේ පරිමාව තෝරන්න. V ලීටරවලින් ගෙන n = cV යොදන්න.',
          10,
          80,
          5,
          20,
          'mL',
          50,
          '50 mL = 0.050 L. At 1.0 mol/L that gives 0.050 mol of limiting reactant and hence 0.050 mol of water.~50 mL = 0.050 L යි. 1.0 mol/L දී සීමාකාරී ප්‍රතික්‍රියකය 0.050 mol ලැබෙන නිසා ජලය 0.050 mol සෑදේ.',
        ),
        pick(
          'Enthalpy per mole~මවුලයකට එන්තැල්පිය',
          'The solution gained 2.73 kJ and 0.050 mol of water formed. What is ΔH per mole of water?~ද්‍රාවණයට 2.73 kJ ලැබී ජලය 0.050 mol සෑදිණි. ජල මවුලයකට ΔH කීයද?',
          ['−54.6 kJ/mol', '+54.6 kJ/mol', '−2.73 kJ/mol'],
          0,
          'The reaction lost the heat the solution gained. ΔH ≈ −2.73 ÷ 0.050 = −54.6 kJ/mol. A negative sign means exothermic.~ද්‍රාවණයට ලැබුණු තාපය ප්‍රතික්‍රියාවෙන් මුදා හැරිණි. ΔH ≈ −2.73 ÷ 0.050 = −54.6 kJ/mol යි. සෘණ ලකුණෙන් තාපදායක බව පෙන්වයි.',
        ),
        set(
          'Heat loss~තාප හානිය',
          'Let some heat escape. What percentage loss reduces the measured rise from 6.5 K to 5.2 K?~තාපයෙන් කොටසක් පිටවීමට ඉඩ දෙන්න. මනින ලද උෂ්ණත්ව වැඩිවීම 6.5 K සිට 5.2 K දක්වා අඩු වන්නේ කුමන හානි ප්‍රතිශතයේදීද?',
          0,
          50,
          5,
          0,
          '%',
          20,
          'The missing rise is 1.3 K. That is 1.3 ÷ 6.5 = 20%. Only 80% of the released heat reaches the solution.~අඩු වූ උෂ්ණත්ව වෙනස 1.3 K යි. එය 1.3 ÷ 6.5 = 20% යි. මුදා හැරුණු තාපයෙන් 80% ක් පමණක් ද්‍රාවණයට ලැබේ.',
        ),
      ],
      [0, 3, 4],
    ),
  };
}
