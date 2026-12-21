import { lessonTools } from '../bst/lesson-tools.js';

// SFT Theory & Practice, Grade 12, competency 2.1, pp. 7–9.
export const jobs = [
  {
    id: 'paper',
    name: 'Measure a stack of paper~කඩදාසි මිටියක් මනිමු',
    check: {
      prompt: 'Why measure 100 sheets together?~කඩදාසි 100 ක් එකවර මනින්නේ ඇයි?',
      options: [
        'A 1 mm division is small compared with the stack~මිටියේ ඝනකමට සාපේක්ෂව 1 mm බෙදීම කුඩා නිසා',
        'The ruler gains more divisions~කෝදුවේ බෙදීම් වැඩි වන නිසා',
        'A zero error disappears~ශූන්‍ය දෝෂය නැති වන නිසා',
      ],
      reason:
        'One division is larger than a single sheet. Dividing the stack reading by 100 gives a finer estimate per sheet.~එක් බෙදීමක් තනි පතකට වඩා විශාලයි. මිටියේ මිනුම 100 න් බෙදූ විට තනි පතක ඝනකම වඩා හොඳින් ඇස්තමේන්තු කළ හැකියි.',
    },
  },
  {
    id: 'calipers',
    name: 'Read precision instruments~වර්නියරය හා මයික්‍රොමීටරය කියවමු',
    check: {
      prompt:
        'Which control helps keep the force on a wire consistent?~කම්බියට යෙදෙන බලය ස්ථාවරව තබා ගැනීමට යොදා ගන්නේ කුමක්ද?',
      options: [
        'Micrometer ratchet~මයික්‍රොමීටරයේ රැචටය',
        'Depth rod~ගැඹුරු දණ්ඩ',
        'Vernier zero~වර්නියර් ශූන්‍යය',
      ],
      reason:
        'The ratchet slips at a set torque. This reduces variation caused by overtightening.~නියමිත ව්‍යාවර්තයේදී රැචටය ලිස්සා යයි. එවිට අධිකව තද කිරීම නිසා ඇති වන වෙනස්කම් අඩු වේ.',
    },
  },
  {
    id: 'pendulum',
    name: 'Time, mass and displacement~කාලය, ස්කන්ධය හා පරිමාව',
    check: {
      prompt:
        'An air bubble sticks to the stone. What happens to the measured volume?~ගලට වායු බුබුලක් ඇලුණොත් මැනෙන පරිමාවට කුමක් වේද?',
      options: ['Too high~වැඩි වේ', 'Too low~අඩු වේ', 'No change~වෙනසක් නැත'],
      reason:
        'The bubble also displaces water. Its volume is mistakenly counted as part of the stone.~බුබුලත් ජලය විස්ථාපනය කරන නිසා එහි පරිමාවත් ගලේ පරිමාවට එකතු වේ.',
    },
  },
].map((j, i) => ({ ...j, code: '0' + (i + 4), page: i + 7, grade: 12, topic: '2.1', zone: 0 }));

export function measurementCourse(t) {
  const { lesson, pick, set } = lessonTools((en, si = en) => t(en, si));
  const action = (...args) => ({ ...pick(...args), animateAnswer: true });
  return {
    paper: lesson(
      jobs[0].name,
      'A sheet is thinner than the spacing on the ruler. Measure a stack at three points, then estimate the thickness of one sheet.~කඩදාසියක් කෝදුවේ කුඩාම බෙදීමට වඩා තුනී යි. මිටියේ ස්ථාන තුනකින් මැන එක් පතක ඝනකම සොයමු.',
      [
        action(
          'Reading position~කියවන ස්ථානය',
          'Where should your eye be to read the top of the stack?~මිටියේ ඉහළ දාරය කියවීමට ඇස තැබිය යුත්තේ කොතැනද?',
          [
            'Above the edge~දාරයට ඉහළින්',
            'Level with the edge~දාරය මට්ටමේ',
            'Below the edge~දාරයට පහළින්',
          ],
          1,
          'Look straight across at the scale. Looking down or up shifts the apparent reading (parallax).~පරිමාණය දෙස කෙළින් බලන්න. ඉහළින් හෝ පහළින් බැලීමෙන් අසම්පාත දෝෂයක් ඇති වේ.',
        ),
        set(
          'Stack height~මිටියේ උස',
          'Slide the orange marker to the top of the 100 sheets at B. Each tick is 1 mm.~තැඹිලි සලකුණ B හි පත් 100 මිටියේ ඉහළ දාරයට ගෙන යන්න. එක් බෙදීමක් 1 mm යි.',
          0,
          15,
          1,
          4,
          'mm',
          10,
          'The stack starts at zero. The top edge at B meets the tenth tick, so the stack measures 10 mm.~මිටියේ පතුල ශූන්‍යයේ යි. B හි ඉහළ දාරය දසවන රේඛාවට ගැළපෙන නිසා උස 10 mm යි.',
        ),
        set(
          'Mean height~මධ්‍යන්‍ය උස',
          'At equal pressure the readings are 9, 10 and 11 mm. Set the mean height.~සමාන පීඩනයකදී පාඨාංක 9, 10 හා 11 mm යි. මධ්‍යන්‍ය උස සකසන්න.',
          6,
          14,
          1,
          8,
          'mm',
          10,
          'Add the three readings and divide by three. (9 + 10 + 11) ÷ 3 = 10 mm.~පාඨාංක තුනේ එකතුව තුනෙන් බෙදන්න. (9 + 10 + 11) ÷ 3 = 10 mm.',
        ),
        set(
          'One sheet~එක් පතක්',
          'The mean for 100 sheets is 10 mm. Set the estimated thickness of one sheet.~පත් 100 ක මධ්‍යන්‍ය ඝනකම 10 mm යි. තනි පතක ඝනකම සකසන්න.',
          0.01,
          0.25,
          0.01,
          0.05,
          'mm',
          0.1,
          'Divide the mean by the number of sheets. 10 mm ÷ 100 = 0.10 mm.~මධ්‍යන්‍යය පත් ගණනෙන් බෙදන්න. 10 mm ÷ 100 = 0.10 mm.',
        ),
        pick(
          'Percentage error~ප්‍රතිශත දෝෂය',
          'A 20.0 cm reference reads 20.2 cm. What is the percentage error?~20.0 cm සම්මතයක් 20.2 cm ලෙස කියවයි. ප්‍රතිශත දෝෂය කීයද?',
          ['0.2%', '10%', '1%'],
          2,
          'Use the reference as the denominator. |20.2 − 20.0| ÷ 20.0 × 100 = 1%.~හරයට සම්මත අගය ගන්න. |20.2 − 20.0| ÷ 20.0 × 100 = 1%.',
        ),
      ],
      [1, 2, 3],
    ),
    calipers: lesson(
      jobs[1].name,
      'Measure a rod with a vernier, then a wire with a micrometer. Check the zero of each instrument before correcting its reading.~වර්නියරයෙන් දණ්ඩක් හා මයික්‍රොමීටරයෙන් කම්බියක් මනිමු. පාඨාංකය නිවැරදි කිරීමට පෙර එක් එක් උපකරණයේ ශූන්‍යය බලන්න.',
      [
        pick(
          'Least count~කුඩාම මිනුම',
          'Ten vernier divisions span 9 mm. One main division is 1 mm. What is the least count?~වර්නියර් කොටස් 10 ක් 9 mm යි. ප්‍රධාන කොටසක් 1 mm නම් කුඩාම මිනුම කීයද?',
          ['0.9 mm', '0.1 mm', '0.01 mm'],
          1,
          'One vernier division is 9 ÷ 10 = 0.9 mm. The difference is 1 − 0.9 = 0.1 mm.~වර්නියර් කොටසක් 9 ÷ 10 = 0.9 mm යි. වෙනස 1 − 0.9 = 0.1 mm යි.',
        ),
        set(
          'Aligned line~සමපාත රේඛාව',
          'Move the pointer to the lower line that aligns exactly with an upper tick. Which division is it?~ඉහළ රේඛාවකට හරියටම සමපාත වන පහළ රේඛාවට සලකුණ ගෙන යන්න. එහි අංකය කීයද?',
          0,
          10,
          1,
          1,
          '',
          6,
          'Line 6 meets the 18 mm tick. The lower zero is past 12 mm, so the reading is 12 + 6 × 0.1 = 12.6 mm.~6 රේඛාව 18 mm ට සමපාතයි. පහළ ශූන්‍යය 12 mm පසු කර ඇති නිසා පාඨාංකය 12 + 6 × 0.1 = 12.6 mm.',
        ),
        set(
          'Corrected diameter~නිවැරදි විෂ්කම්භය',
          'The vernier reads 12.6 mm and shows +0.2 mm when closed. Set the corrected diameter.~වර්නියර් පාඨාංකය 12.6 mm යි. වැසූ විට +0.2 mm පෙන්වයි. නිවැරදි විෂ්කම්භය සකසන්න.',
          12,
          13,
          0.1,
          12.6,
          'mm',
          12.4,
          'The instrument reads high. Subtract the signed zero error. 12.6 − (+0.2) = 12.4 mm.~උපකරණය වැඩියෙන් පෙන්වයි. ශූන්‍ය දෝෂය ලකුණ සමඟ අඩු කරන්න. 12.6 − (+0.2) = 12.4 mm.',
        ),
        pick(
          'Micrometer pitch~ඉස්කුරුප්පු ආමානය',
          'A turn advances the spindle 0.5 mm. The thimble has 50 divisions. How far does one division move it?~එක් වටයකදී ඉදිරියට යන දුර 0.5 mm යි. වටයේ කොටස් 50 ක් නම් එක් කොටසකට දුර කීයද?',
          ['0.1 mm', '0.05 mm', '0.01 mm'],
          2,
          'Divide the pitch by 50. Each tick represents 0.5 ÷ 50 = 0.01 mm.~ආමානය 50 න් බෙදන්න. එක් කොටසක් 0.5 ÷ 50 = 0.01 mm යි.',
        ),
        set(
          'Wire diameter~කම්බියේ විෂ්කම්භය',
          'Sleeve 3.5 mm, thimble 23, zero error −0.02 mm. Set the corrected diameter.~ප්‍රධාන පරිමාණය 3.5 mm, වෘත්තාකාර පාඨාංකය 23, ශූන්‍ය දෝෂය −0.02 mm යි. නිවැරදි විෂ්කම්භය සකසන්න.',
          3.6,
          3.9,
          0.01,
          3.7,
          'mm',
          3.75,
          'The reading is 3.5 + 23 × 0.01 = 3.73 mm. Subtracting a negative adds 0.02 mm, giving 3.75 mm.~පාඨාංකය 3.5 + 23 × 0.01 = 3.73 mm යි. ඍණ දෝෂය අඩු කළ විට 0.02 mm එකතු වී 3.75 mm ලැබේ.',
        ),
      ],
      [1, 2, 4],
    ),
    pendulum: lesson(
      jobs[2].name,
      'Follow a pendulum through a full swing, weigh a sample and find the volume of a stone by immersing it in water.~අවලම්බයක සම්පූර්ණ දෝලනයක් නිරීක්ෂණය කරමු. නියැදියක ස්කන්ධය මැන ජලයේ ගිල්වා ගලක පරිමාව සොයමු.',
      [
        {
          ...pick(
            'One cycle~එක් දෝලනයක්',
            'Start at the centre moving right. When is one full oscillation complete?~මැදින් දකුණට යන විට ආරම්භ කරන්න. එක් දෝලනයක් අවසන් වන්නේ කවදාද?',
            [
              'At the right end~දකුණු කෙළවරේදී',
              'Back at the centre moving left~මැදින් වමට යන විට',
              'Back at the centre moving right~නැවත මැදින් දකුණට යන විට',
            ],
            2,
            'Return to the same point in the same direction. The first return through the centre is only half a cycle.~එකම දිශාවට එකම ලක්ෂ්‍යය නැවත පසු කළ යුතුයි. පළමු වරට මැදට පැමිණෙන්නේ අර්ධ දෝලනයකින්.',
          ),
          replay: t('Replay swing', 'දෝලනය නැවත බලන්න'),
        },
        set(
          'Mean time~මධ්‍යන්‍ය කාලය',
          'Three runs of 20 oscillations take 29.8, 30.0 and 30.2 s. Set their mean time.~දෝලන 20 බැගින් තෙවරක් මැනූ කාල 29.8, 30.0 හා 30.2 s යි. මධ්‍යන්‍ය කාලය සකසන්න.',
          29,
          31,
          0.1,
          29.5,
          's',
          30,
          'Average the three trials first. (29.8 + 30.0 + 30.2) ÷ 3 = 30.0 s.~පළමුව වාර තුනේ මධ්‍යන්‍යය ගන්න. (29.8 + 30.0 + 30.2) ÷ 3 = 30.0 s.',
        ),
        set(
          'Period~ආවර්ත කාලය',
          'Twenty complete oscillations take 30.0 s. Set the time for one.~සම්පූර්ණ දෝලන 20 කට තත්පර 30.0 ක් ගත වේ. එකකට කාලය සකසන්න.',
          0.5,
          3,
          0.05,
          1,
          's',
          1.5,
          'Divide elapsed time by complete cycles. T = 30.0 ÷ 20 = 1.50 s.~මුළු කාලය සම්පූර්ණ දෝලන ගණනෙන් බෙදන්න. T = 30.0 ÷ 20 = 1.50 s.',
        ),
        action(
          'Balance~තරාදිය',
          'An empty tray reads 35 g. How can you read just the sample mass when you add it?~හිස් තැටියේ ස්කන්ධය 35 g යි. නියැදිය එක් කළ විට එහි ස්කන්ධය පමණක් පෙන්වීමට කළ යුත්තේ කුමක්ද?',
          [
            'Remove the tray after weighing~කිරීමෙන් පසු තැටිය ඉවත් කරන්න',
            'Tare with the empty tray in place~හිස් තැටිය තබා ශූන්‍ය කරන්න',
            'Add 35 g~35 g එකතු කරන්න',
          ],
          1,
          'Taring cancels the tray. A combined 75 g then displays as 75 − 35 = 40 g.~තැටිය සමඟ ශූන්‍ය කළ විට මුළු ස්කන්ධය 75 g නම් 75 − 35 = 40 g ලෙස පෙන්වයි.',
        ),
        {
          ...set(
            'Displacement~විස්ථාපනය',
            'A submerged stone raises the water level from 42 to 57 mL. Set the volume of the stone.~ගලක් සම්පූර්ණයෙන් ගිල්වූ විට ජල මට්ටම 42 සිට 57 mL දක්වා වැඩි වේ. ගලේ පරිමාව සකසන්න.',
            0,
            60,
            1,
            5,
            'cm³',
            15,
            'Read the bottom of the meniscus at eye level both times. 57 − 42 = 15 mL = 15 cm³.~දෙවරම ජල වක්‍රයේ පහළම ලක්ෂ්‍යය ඇස් මට්ටමින් කියවන්න. 57 − 42 = 15 mL = 15 cm³.',
          ),
          replay: t('Immerse again', 'නැවත ගිල්වන්න'),
        },
      ],
      [0, 3, 4],
    ),
  };
}
