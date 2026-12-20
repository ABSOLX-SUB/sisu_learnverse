import { lessonTools } from './lesson-tools.js';

// Grade 12, Sinhala practical guide pp. 74–76. The control examples are simulations.
export const chamber = { side: 40, height: 30, clearance: 3 };
export const penRadius = 57;
export function poultryCourse(t) {
  const { set, mark, pick, lesson } = lessonTools(t);
  return {
    21: lesson(
      'Build an egg incubator~බිත්තර රක්කවනයක් සාදමු',
      'Explore a cutaway model. Size the chamber, position the mesh and see how an automatic controller responds to a temperature change.~හරස්කඩ ආකෘතිය බලන්න. කුටියේ ප්‍රමාණය සකසා දැල තබන්න. උෂ්ණත්වය වෙනස් වන විට ස්වයංක්‍රීය පාලකය ක්‍රියා කරන ආකාරය බලන්න.',
      [
        set(
          'Chamber height~කුටියේ උස',
          'The square base is 40 cm wide. Raise the walls to three quarters of that width.~සමචතුරස්‍රාකාර පතුලේ පළල 40 cm වේ. බිත්තිවල උස එම පළලින් හතරෙන් තුනකට සකසන්න.',
          10,
          40,
          1,
          15,
          'cm',
          chamber.height,
          '40 ÷ 4 × 3 = 30 cm. The model now measures 40 × 40 × 30 cm. The front is open so you can see inside.~40 ÷ 4 × 3 = 30 cm. දැන් ආකෘතියේ මිනුම් 40 × 40 × 30 cm වේ. ඇතුළත බැලීමට ඉදිරිපස විවෘතව පෙන්වා ඇත.',
        ),
        mark(
          'Parts bench~කොටස් හඳුනාගනිමු',
          'Which part supports the eggs while allowing air through the gaps?~බිත්තර රඳවාගෙන හිඩැස් අතරින් වාතය යාමට ඉඩ දෙන්නේ කුමන කොටසද?',
          [
            'A · Water tray~A · ජල තැටිය',
            'B · Thermometer~B · උෂ්ණත්වමානය',
            'C · Wire mesh~C · කම්බි දැල',
          ],
          2,
          'The crossing wires of C support the eggs. The tray holds water and the thermometer shows the temperature.~C කම්බි දැල මත බිත්තර රැඳේ. තැටිය ජලය රඳවා ගනී. උෂ්ණත්වමානයෙන් උෂ්ණත්වය දැක්වේ.',
        ),
        set(
          'Mesh height~දැලේ උස',
          'Raise the mesh above the floor by one tenth of the 30 cm wall height. Use the side scale.~පතුලේ සිට දැලේ උස 30 cm උස බිත්තියෙන් දහයෙන් එකක් වන සේ සකසන්න. පැත්තේ පරිමාණය බලන්න.',
          1,
          9,
          1,
          8,
          'cm',
          chamber.clearance,
          '30 ÷ 10 = 3 cm. The gap leaves room for the shallow tray below the mesh.~30 ÷ 10 = 3 cm. දැල යට නොගැඹුරු තැටිය තැබීමට මෙම ඉඩ ඉතිරි වේ.',
        ),
        pick(
          'Inspection window~නිරීක්ෂණ කවුළුව',
          'The lid is in place. Why is there a clear panel in it?~පියන සවි කර ඇත. එහි විනිවිද පෙනෙන කොටසක් ඇත්තේ ඇයි?',
          [
            'To see inside without lifting the lid~පියන නොඔසවා ඇතුළත බැලීමට',
            'To measure the mass of the eggs~බිත්තරවල ස්කන්ධය මැනීමට',
            'To replace the heat source~තාප ප්‍රභවය වෙනුවට භාවිත කිරීමට',
          ],
          0,
          'The window lets you inspect the chamber while keeping the lid closed. Opening the lid lets warm air escape.~කවුළුවෙන් පියන වසා තිබියදීම කුටිය නිරීක්ෂණය කළ හැකියි. පියන විවෘත කළ විට උණුසුම් වාතය පිටවේ.',
        ),
        {
          animateAnswer: true,
          ...pick(
            'Automatic control~ස්වයංක්‍රීය පාලනය',
            'In this automatic model the sensor reads 2 °C above the target. What should the controller do?~ස්වයංක්‍රීය ආකෘතියේ සංවේදක පාඨාංකය ඉලක්කයට වඩා 2 °C වැඩියි. පාලකය කුමක් කළ යුතුද?',
            [
              'Increase the heat~තාපය වැඩි කිරීම',
              'Switch the heater off~තාපකය නිවා දැමීම',
              'Ignore the sensor~සංවේදකය නොසලකා හැරීම',
            ],
            1,
            'Switching off the heater stops adding heat. As the chamber loses heat, the reading moves back towards the target. This is negative feedback.~තාපකය නිවූ විට තාපය සැපයීම නවතී. කුටියෙන් තාපය පිටවන විට පාඨාංකය ඉලක්කයට ළඟා වේ. මෙය ඍණ ප්‍රතිපෝෂණයයි.',
          ),
        },
      ],
      [0, 2, 3],
    ),
    22: lesson(
      'Explore a floor brooder~බිම් බෲඩරය නිරීක්ෂණය කරමු',
      'Size a circular enclosure for 20 model chicks. Watch how their positions change around the central lamp. The slider uses game levels only.~ආදර්ශ පැටවුන් 20ක් සඳහා වෘත්තාකාර ආවරණයේ ප්‍රමාණය සකසන්න. මැද ලාම්පුව වටා පැටවුන්ගේ පිහිටීම වෙනස් වන අයුරු බලන්න. පාලකයේ අගයන් ක්‍රීඩාවට පමණි.',
      [
        set(
          'Circular guard~වෘත්තාකාර ආවරණය',
          'The guide gives a radius of 57 cm. Set the distance from one edge through the centre to the opposite edge.~අත්වැලේ අරය 57 cm ලෙස දී ඇත. එක් දාරයක සිට කේන්ද්‍රය හරහා විරුද්ධ දාරයට දුර සකසන්න.',
          60,
          130,
          1,
          80,
          'cm',
          2 * penRadius,
          'The diameter spans two radii. 57 + 57 = 114 cm. The dotted line marks the target circle.~විෂ්කම්භය අරය මෙන් දෙගුණයකි. 57 + 57 = 114 cm. තිත් රේඛාවෙන් ඉලක්ක වෘත්තය පෙන්වයි.',
        ),
        mark(
          'Equipment~උපකරණ',
          'Which item holds water for the chicks? Look for the blue channel around the base.~පැටවුන් සඳහා ජලය රඳවන උපකරණය කුමක්ද? පතුල වටා නිල් පාට කානුව බලන්න.',
          ['A · Feeder~A · ආහාර බඳුන', 'B · Heat lamp~B · තාප ලාම්පුව', 'C · Drinker~C · ජල බඳුන'],
          2,
          'C has a reservoir above a shallow water channel. A holds feed and B represents the heat source.~C හි නොගැඹුරු ජල කානුවකට ඉහළින් ජල ටැංකියක් ඇත. A ආහාර බඳුනයි. B තාප ප්‍රභවයයි.',
        ),
        pick(
          'Near the lamp~ලාම්පුව අසල',
          'The chicks move close together under the lamp. What could this pattern suggest?~පැටවුන් ලාම්පුව යට එකට රැස් වේ. මෙම රටාවෙන් කුමක් හැඟේද?',
          [
            'The surrounding area may be cool~අවට ප්‍රදේශය සිසිල් විය හැකියි',
            'The centre is too warm~මැද අධිකව උණුසුම්ය',
            'The chicks are spread evenly~පැටවුන් ඒකාකාරව විසිරී ඇත',
          ],
          0,
          'In the model the centre is warmer. When the surrounding area cools, the chicks move closer to the lamp.~ආකෘතියේ මැද වඩා උණුසුම්ය. අවට සිසිල් වන විට පැටවුන් ලාම්පුවට ළං වේ.',
        ),
        pick(
          'Near the edge~දාරය අසල',
          'Now the chicks leave an empty circle under the lamp. What changed in the model?~දැන් ලාම්පුව යට හිස් වෘත්තයක් ඉතිරි වේ. ආකෘතියේ වෙනස් වූයේ කුමක්ද?',
          [
            'The lamp disappeared~ලාම්පුව ඉවත් විය',
            'The centre became too warm~මැද අධිකව උණුසුම් විය',
            'The enclosure became smaller~ආවරණය කුඩා විය',
          ],
          1,
          'The chicks moved outwards as the centre warmed. A pattern is a clue. A thermometer is needed to measure temperature.~මැද උණුසුම් වූ නිසා පැටවුන් පිටතට ගියහ. රටාව ඉඟියක් පමණි. උෂ්ණත්වය මැනීමට උෂ්ණත්වමානයක් අවශ්‍යයි.',
        ),
        set(
          'Balance the groups~කණ්ඩායම් සමබර කරමු',
          'Adjust the simulated warmth until ten chicks are inside the dotted circle and ten are outside.~තිත් වෘත්තය ඇතුළත පැටවුන් දහයක් හා පිටත දහයක් සිටින සේ ආදර්ශ උණුසුම් මට්ටම වෙනස් කරන්න.',
          0,
          4,
          1,
          4,
          '',
          2,
          'At game level 2 the model shows ten chicks on each side of the line. These counts are a game target, not a real temperature setting.~ක්‍රීඩාවේ දෙවැනි මට්ටමේදී රේඛාව දෙපස පැටවුන් දහය බැගින් සිටී. මෙය ක්‍රීඩාවේ ඉලක්කයක් පමණි. සැබෑ උෂ්ණත්ව අගයක් නොවේ.',
        ),
      ],
      [0, 2, 3],
    ),
  };
}
