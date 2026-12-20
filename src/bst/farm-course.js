import { lessonTools } from './lesson-tools.js';

// Grade 13 practical 03, pp. 91–92. Dimensions in mm for the virtual rig.
export const crankRadius = 30;
export const rodLength = 86;
export const clearance = 5;
export const stroke = 2 * crankRadius;

export function farmCourse(t) {
  const { lesson, mark, pick, set } = lessonTools(t);
  const parts = [
    'A · Piston pin~A · පිස්ටන් ඇණය',
    'B · Compression rings~B · සම්පීඩක වළලු',
    'C · Oil control ring~C · තෙල් පාලක වළල්ල',
  ];
  const fit = (label, prompt, answer, why) => ({
    ...mark(label, prompt, parts, answer, why),
    animateAnswer: true,
  });
  return {
    36: lesson(
      'Piston and crankshaft~පිස්ටනය හා දඟර කඳ',
      'Assemble a virtual piston, turn the crank and use the depth gauge to measure one stroke. The dimensions are examples for this model.~ආදර්ශ පිස්ටනය එකලස් කර දඟර කඳ හරවන්න. ගැඹුර මැන එක් පහරක දුර සොයන්න. මෙහි මිනුම් මෙම ආකෘතියට අදාළ උදාහරණ වේ.',
      [
        fit(
          'Upper grooves~ඉහළ කට්ට',
          'Select the pair that fits the two upper grooves and helps seal gases above the piston.~පිස්ටනයට ඉහළින් ඇති වායු කාන්දු වීම අඩු කිරීමට ඉහළ කට්ට දෙකට සවි කරන යුගලය තෝරන්න.',
          1,
          'The two compression rings sit near the piston crown. They limit gas leakage between the piston and the cylinder wall.~සම්පීඩක වළලු දෙක පිස්ටන් මුදුන අසල සවි වේ. පිස්ටනය හා සිලින්ඩර බිත්තිය අතරින් වායු කාන්දු වීම ඒවා නිසා අඩු වේ.',
        ),
        fit(
          'Lower groove~පහළ කට්ට',
          'Which part fits the lower groove to control the oil film on the cylinder wall?~සිලින්ඩර බිත්තියේ තෙල් පටලය පාලනය කිරීමට පහළ කට්ටට සවි කරන්නේ කුමක්ද?',
          2,
          'The oil control ring removes excess oil while leaving a thin lubricating film. It sits below the compression rings.~තෙල් පාලක වළල්ල අතිරික්ත තෙල් ඉවත් කර තුනී ලිහිසි තෙල් පටලයක් ඉතිරි කරයි. එය සම්පීඩක වළලුවලට පහළින් පිහිටයි.',
        ),
        fit(
          'Piston joint~පිස්ටන් සන්ධිය',
          'Select the part that lets the small end of the connecting rod pivot inside the piston.~සම්බන්ධක දණ්ඩේ කුඩා කෙළවරට පිස්ටනය තුළ හැරීමට ඉඩ දෙන කොටස තෝරන්න.',
          0,
          'The pin passes through the piston and the small end of the rod. This joint lets the rod swing while the piston slides straight up and down.~පිස්ටන් ඇණය පිස්ටනය හා දණ්ඩේ කුඩා කෙළවර හරහා යයි. පිස්ටනය සිරස්ව ගමන් කරන විට මෙම සන්ධිය නිසා දණ්ඩට දෙපසට හැරිය හැකියි.',
        ),
        {
          ...pick(
            'Crank joint~දඟර කඳේ සන්ධිය',
            'Where should the large end of the connecting rod turn so that the piston moves as the shaft rotates?~දඟර කඳ කැරකෙන විට පිස්ටනය චලනය වීමට සම්බන්ධක දණ්ඩේ විශාල කෙළවර සම්බන්ධ කළ යුත්තේ කොතැනටද?',
            [
              'At the shaft centre~දඟර කඳේ මධ්‍යයට',
              'On the cylinder wall~සිලින්ඩර බිත්තියට',
              'On the offset crankpin~මධ්‍යයෙන් ඉවතට පිහිටි දඟර ඇණයට',
            ],
            2,
            'The gold crankpin travels in a circle around the shaft centre. Its offset makes the rod lift and lower the piston.~රන් පැහැති දඟර ඇණය දඟර කඳේ මධ්‍යය වටා වෘත්තාකාරව ගමන් කරයි. එය මධ්‍යයෙන් ඉවතට පිහිටන නිසා දණ්ඩ පිස්ටනය ඉහළ පහළ ගෙන යයි.',
          ),
          animateAnswer: true,
        },
        {
          ...pick(
            'One revolution~එක් වටයක්',
            'Watch the gold pin complete one turn. How many one-way strokes does the piston make?~රන් පැහැති ඇණය එක් වටයක් යන විට පිස්ටනය එක් දිශාවකට කරන පහර ගණන කීයද?',
            ['One stroke~එක් පහරක්', 'Two strokes~පහර දෙකක්', 'Four strokes~පහර හතරක්'],
            1,
            'From 0° to 180° the piston moves down. From 180° to 360° it returns to the top. That is two strokes in one turn.~0° සිට 180° දක්වා පිස්ටනය පහළටත් 180° සිට 360° දක්වා නැවත ඉහළටත් යයි. එක් වටයකදී පහර දෙකකි.',
          ),
          replay: t('Replay one turn', 'එක් වටයක් නැවත බලන්න'),
        },
        set(
          'Top dead centre · TDC~ඉහළ මළ සීමාව · TDC',
          'Move the crank to the highest piston position in the first half-turn. Read the depth from the fixed top edge to the piston crown.~පළමු වට භාගය තුළ පිස්ටනය ඉහළම ස්ථානයට ගෙන එන්න. ස්ථාවර ඉහළ දාරයේ සිට පිස්ටන් මුදුනට ගැඹුර කියවන්න.',
          0,
          180,
          5,
          90,
          '°',
          0,
          'At 0° the crankpin is directly above the shaft. The crown is closest to the top edge, so the depth reading is only 5 mm.~0° දී දඟර ඇණය අක්ෂයට කෙළින්ම ඉහළින් ඇත. පිස්ටන් මුදුන ඉහළ දාරයට වඩාත්ම ආසන්න නිසා ගැඹුර මි.මී. 5 ක් පමණි.',
        ),
        set(
          'Bottom dead centre · BDC~පහළ මළ සීමාව · BDC',
          'Starting at TDC, turn the crank until the piston first reaches its lowest point. Check the new depth.~ඉහළ මළ සීමාවේ සිට පිස්ටනය පළමු වරට පහළම ස්ථානයට එන තෙක් දඟර කඳ හරවන්න. අලුත් ගැඹුර කියවන්න.',
          0,
          360,
          5,
          0,
          '°',
          180,
          'Half a turn places the crankpin directly below the shaft. At 180° the depth reaches its maximum of 65 mm.~වට භාගයකදී දඟර ඇණය අක්ෂයට කෙළින්ම පහළින් ඇත. 180° දී උපරිම ගැඹුර මි.මී. 65 කි.',
        ),
        set(
          'Stroke length~පහරක දුර',
          'The same gauge reads 5 mm at TDC and 65 mm at BDC. Set the distance travelled in one stroke.~එකම මිනුම් උපකරණයේ ඉහළ මළ සීමාවේදී මි.මී. 5 ක් හා පහළ මළ සීමාවේදී මි.මී. 65 ක් ලැබේ. එක් පහරක දුර සකසන්න.',
          0,
          80,
          1,
          0,
          'mm',
          stroke,
          'Subtract the two depths measured from the same edge. The stroke is 65 − 5 = 60 mm, twice the 30 mm crank radius.~එකම දාරයේ සිට මැනූ ගැඹුරු දෙකේ වෙනස සොයන්න. පහරක දුර 65 − 5 = 60 mm යි. එය මි.මී. 30 ක් වූ දඟර අරය මෙන් දෙගුණයකි.',
        ),
      ],
      [2, 4, 7],
    ),
  };
}
