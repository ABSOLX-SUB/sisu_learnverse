import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'pipeRoute',
    name: 'Compare two pipe routes~නළ මාර්ග දෙකක් සසඳමු',
    check: {
      prompt:
        'The map scale doubles from 5 m to 10 m per square. What is the new direct distance?~කොටුවකට 5 m වූ පරිමාණය 10 m දක්වා දෙගුණ කළොත් නව සෘජු දුර කීයද?',
      options: ['100 m', '50 m', '200 m'],
      reason:
        'The diagonal still spans 10 grid units. Multiply by the new scale once to get 10 × 10 = 100 m.~විකර්ණයේ දිග තවමත් ඒකක 10 යි. නව පරිමාණයෙන් එක් වරක් ගුණ කළ විට 10 × 10 = 100 m යි.',
    },
  },
  {
    id: 'bridgeCentre',
    name: 'Place the midpoint of a bridge~පාලමේ මැද ලකුණ තබමු',
    check: {
      prompt:
        'If a fold brings endpoint A exactly onto B, what does the crease represent?~කඩදාසිය නමා A හරියටම B මත තැබූ විට නැමුම් රේඛාව කුමක්ද?',
      options: [
        'The perpendicular bisector of AB~AB හි ලම්බ සමච්ඡේදකය',
        'A line parallel to AB~AB ට සමාන්තර රේඛාවක්',
        'The horizontal axis in every case~සෑම විටම තිරස් අක්ෂය',
      ],
      reason:
        'Every point on the crease is equally far from A and B. The crease crosses AB at its midpoint at a right angle.~නැමුම් රේඛාවේ සෑම ලක්ෂ්‍යයක්ම A හා B ට සම දුරින් පිහිටයි. එය AB හි මැද ලක්ෂ්‍යයේදී AB ට ලම්බ වේ.',
    },
  },
  {
    id: 'sensorLine',
    name: 'Calibrate a sensor with a straight line~සරල රේඛාවකින් සංවේදකයක් ක්‍රමාංකනය කරමු',
    check: {
      prompt:
        'For the calibrated sensor y = 2x + 3, which input gives an output of 7?~y = 2x + 3 ලෙස ක්‍රමාංකනය කළ සංවේදකයේ ප්‍රතිදානය 7 වීමට යෙදිය යුතු ආදානය කීයද?',
      options: ['2', '3.5', '5'],
      reason:
        'First subtract the offset of 3. Then divide by the gradient of 2. The input is (7 − 3) ÷ 2 = 2.~මුලින් 3 අඩු කරන්න. ඉන්පසු අනුක්‍රමණය වන 2 න් බෙදන්න. ආදානය (7 − 3) ÷ 2 = 2 යි.',
    },
  },
  {
    id: 'fencePlot',
    name: 'Find the largest fenced area~වැටකින් වට කළ හැකි උපරිම වර්ගඵලය සොයමු',
    check: {
      prompt:
        'The width limit tightens to 3 m. What is the largest area with the same 20 m of fencing?~පළල 3 m ට සීමා කළහොත් එම 20 m වැටෙන්ම වට කළ හැකි විශාලතම වර්ගඵලය කීයද?',
      options: ['21 m²', '25 m²', '9 m²'],
      reason:
        'Area increases up to x = 5. With x limited to 3, use 3 m by 7 m. The area is 3 × 7 = 21 m².~x = 5 තෙක් වර්ගඵලය වැඩි වේ. x උපරිමය 3 නිසා පැති 3 m හා 7 m ගන්න. වර්ගඵලය 3 × 7 = 21 m² යි.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  page: 61 + i,
  code: String(58 + i),
  topic: '19.' + (i + 1),
}));

export function coordinatesCourse(t) {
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
    pipeRoute: lab(
      0,
      'Connect A(−2, 1) to B(4, 9). The orange pipe follows the grid. The teal pipe crosses directly. Each square represents 5 m on the ground.~A(−2, 1) හා B(4, 9) යා කරමු. තැඹිලි නළය ජාල රේඛා දිගේ යයි. නිල් කොළ නළය සෘජුව යයි. එක් කොටුවක පැත්තක් බිමේ 5 m නිරූපණය කරයි.',
      [
        pick(
          'Horizontal change~තිරස් වෙනස',
          'How many grid units do you move to the right from x = −2 to x = 4?~x = −2 සිට x = 4 දක්වා දකුණට යන ඒකක ගණන කීයද?',
          ['6', '2', '8'],
          0,
          'Subtract the starting x from the final x. Travel two units to zero, then four more. Δx = 4 − (−2) = 6.~අවසන් x අගයෙන් මුල් x අගය අඩු කරන්න. ශුන්‍යයට ඒකක දෙකයි. එතැන් සිට තව හතරයි. Δx = 4 − (−2) = 6 යි.',
        ),
        set(
          'Raise point B~B ඉහළට ගෙන යමු',
          'A is at y = 1. Move B vertically until the rise is 8 units. Set the y coordinate of B.~A හි y = 1 යි. සිරස් වෙනස ඒකක 8 වන තෙක් B ගෙන යන්න. B හි y ඛණ්ඩාංකය සකසන්න.',
          2,
          10,
          1,
          4,
          '',
          9,
          'The rise is the difference in heights. Starting at 1 and moving up 8 gives y = 9. Check that 9 − 1 = 8.~සිරස් වෙනස යනු උස දෙකේ වෙනසයි. 1 සිට 8 ක් ඉහළට ගිය විට y = 9 යි. 9 − 1 = 8 දැයි බලන්න.',
        ),
        pick(
          'Diagonal~විකර්ණය',
          'The two legs measure 6 and 8 units. How long is the straight pipe in grid units?~ලම්බ පාද දෙක ඒකක 6 හා 8 කි. සෘජු නළයේ දිග ඒකක කීයද?',
          ['14', '100', '10'],
          2,
          'The legs form a right angle. Square both lengths, add and take the square root. √(36 + 64) = 10 units.~පාද අතර කෝණය සෘජු කෝණයකි. දිග දෙක වර්ග කර එකතු කර වර්ගමූලය ගන්න. √(36 + 64) = ඒකක 10 යි.',
        ),
        set(
          'Map scale~සිතියම් පරිමාණය',
          'The 10-unit diagonal represents 50 m. Set the number of metres per grid unit.~ඒකක 10 ක විකර්ණයෙන් 50 m නිරූපණය වේ. ඒකකයකට අදාළ මීටර ගණන සකසන්න.',
          1,
          10,
          1,
          2,
          'm',
          5,
          'Divide the ground length by the number of units. 50 ÷ 10 = 5 m per unit. Both routes use this scale.~බිමේ දිග ඒකක ගණනින් බෙදන්න. ඒකකයකට 50 ÷ 10 = 5 m යි. මාර්ග දෙකටම මෙම පරිමාණය යොදන්න.',
        ),
        pick(
          'Extra pipe~අමතර නළ දිග',
          'How much extra pipe is needed if it must follow the grid lines?~ජාල රේඛා දිගේ පමණක් නළය ගෙන ගියොත් අවශ්‍ය අමතර දිග කීයද?',
          ['70 m', '20 m', '4 m'],
          1,
          'The shortest grid route uses 6 + 8 = 14 units, or 70 m. The direct route uses 50 m. The difference is 20 m.~ජාලය දිගේ කෙටිම මාර්ගය ඒකක 6 + 8 = 14 හෙවත් 70 m යි. සෘජු දුර 50 m යි. වෙනස 20 m යි.',
        ),
      ],
      [1, 2, 4],
    ),
    bridgeCentre: lab(
      1,
      'First find the midpoint of a bridge from A(−2, 3) to B(6, 7). Then use the midpoint of a second bridge to locate its missing endpoint.~පළමුව A(−2, 3) සිට B(6, 7) දක්වා පාලමේ මැද ලක්ෂ්‍යය සොයමු. ඉන්පසු දෙවන පාලමක මැද ලක්ෂ්‍යය ඇසුරින් නොදන්නා කෙළවර සොයමු.',
      [
        set(
          'Balance the spans~දිග දෙක සමාන කරමු',
          'Move the marker until AM and MB are equal. Set the x coordinate of M.~AM හා MB සමාන වන තෙක් ලකුණ ගෙන යන්න. M හි x ඛණ්ඩාංකය සකසන්න.',
          -2,
          6,
          1,
          0,
          '',
          2,
          'Average the two x coordinates. (−2 + 6) ÷ 2 = 2. The marker is four horizontal units from either end.~x ඛණ්ඩාංක දෙකේ සාමාන්‍යය ගන්න. (−2 + 6) ÷ 2 = 2 යි. දෙකෙළවරේ සිට ලකුණට තිරස් දුර ඒකක හතර බැගිනි.',
        ),
        pick(
          'Midpoint height~මැද ලක්ෂ්‍යයේ උස',
          'The endpoints have y coordinates 3 and 7. What is the y coordinate of M?~කෙළවරවල y ඛණ්ඩාංක 3 හා 7 යි. M හි y ඛණ්ඩාංකය කීයද?',
          ['2', '5', '4'],
          1,
          'Average the y coordinates separately. (3 + 7) ÷ 2 = 5. Together the averages give M(2, 5).~y ඛණ්ඩාංක වෙනම සාමාන්‍ය කරන්න. (3 + 7) ÷ 2 = 5 යි. සාමාන්‍ය දෙකෙන් M(2, 5) ලැබේ.',
        ),
        pick(
          'Check the lengths~දිග පරීක්ෂා කරමු',
          'From A to M you move 4 across and 2 up. How long is each half of the bridge in grid units?~A සිට M දක්වා තිරස්ව 4 ක් හා ඉහළට 2 ක් යයි. පාලමේ එක් අඩක දිග ඒකක කීයද?',
          ['√20', '6', '√80'],
          0,
          'AM = √(4² + 2²) = √20. From M to B the changes are also 4 and 2, so MB is the same length.~AM = √(4² + 2²) = √20 යි. M සිට B දක්වා වෙනස්කම් ද 4 හා 2 නිසා MB දිගත් එයමයි.',
        ),
        set(
          'Recover the endpoint~අනෙක් කෙළවර සොයමු',
          'On another bridge A(1, 4) and midpoint M(5, 3) are known. Extend the line through M until B mirrors A. Set the x coordinate of B.~වෙනත් පාලමක A(1, 4) හා මැද ලක්ෂ්‍යය M(5, 3) දනී. AM දිගටම තවත් එම දුර යන සේ B හි x ඛණ්ඩාංකය සකසන්න.',
          6,
          11,
          1,
          7,
          '',
          9,
          'A to M is four units to the right. Go another four from M. The endpoint has x = 2 × 5 − 1 = 9.~A සිට M දක්වා දකුණට ඒකක හතරකි. M සිට තවත් හතරක් යන්න. කෙළවරේ x = 2 × 5 − 1 = 9 යි.',
        ),
        pick(
          'Complete B~B සම්පූර්ණ කරමු',
          'For A(1, 4) and M(5, 3), which point completes the bridge?~A(1, 4) හා M(5, 3) නම් පාලමේ අනෙක් කෙළවර කුමක්ද?',
          ['(9, 3)', '(9, 5)', '(9, 2)'],
          2,
          'The y coordinate drops by one from A to M and by one more from M to B. So y = 2 × 3 − 4 = 2. Check that (4 + 2) ÷ 2 = 3.~A සිට M වෙත y එකකින් අඩු වේ. M සිට B වෙත තවත් එකකින් අඩු වේ. y = 2 × 3 − 4 = 2 යි. (4 + 2) ÷ 2 = 3 යි.',
        ),
      ],
      [0, 2, 4],
    ),
    sensorLine: lab(
      2,
      'The sensor gives three readings, (1, 5), (3, 9) and (5, 13). Fit a line y = mx + c. The dial sets input x and the gauge shows output y.~සංවේදක පාඨාංක තුන (1, 5), (3, 9) හා (5, 13) යි. y = mx + c රේඛාව ගළපමු. කරකවන බොත්තමෙන් x ආදානයත් මීටරයෙන් y ප්‍රතිදානයත් පෙන්වයි.',
      [
        pick(
          'Gradient~අනුක්‍රමණය',
          'Between the first and last readings, y rises by 8 as x rises by 4. What is m?~පළමු හා අවසන් පාඨාංක අතර x 4 කින් වැඩි වන විට y 8 කින් වැඩි වේ. m කීයද?',
          ['0.5', '2', '8'],
          1,
          'Divide the change in output by the change in input. m = (13 − 5) ÷ (5 − 1) = 8 ÷ 4 = 2.~ප්‍රතිදාන වෙනස ආදාන වෙනසින් බෙදන්න. m = (13 − 5) ÷ (5 − 1) = 8 ÷ 4 = 2 යි.',
        ),
        set(
          'Fit the line~රේඛාව ගළපමු',
          'Slide the line y = 2x + c up or down to pass through all three readings. Set c.~පාඨාංක තුනම හරහා යන ලෙස y = 2x + c රේඛාව ඉහළට හෝ පහළට ගෙන යන්න. c සකසන්න.',
          0,
          5,
          1,
          1,
          '',
          3,
          'At (1, 5), substitute x = 1 and y = 5. Then 5 = 2 + c, so c = 3. This is the output at zero input.~(1, 5) සඳහා x = 1 හා y = 5 ආදේශ කරන්න. 5 = 2 + c නිසා c = 3 යි. ආදානය ශුන්‍ය විට ප්‍රතිදානය මෙයයි.',
        ),
        set(
          'Test the middle point~මැද ලක්ෂ්‍යය පරීක්ෂා කරමු',
          'Set the sensor input so that y = 2x + 3 gives an output of 9.~y = 2x + 3 අනුව ප්‍රතිදානය 9 වීමට සංවේදකයේ ආදානය සකසන්න.',
          0,
          5,
          1,
          1,
          '',
          3,
          'Solve 9 = 2x + 3. Subtract 3, then divide 6 by 2. The measured point (3, 9) lies on the line.~9 = 2x + 3 විසඳමු. 3 අඩු කර 6 අගය 2 න් බෙදන්න. මැනූ (3, 9) ලක්ෂ්‍යය රේඛාව මත පිහිටයි.',
        ),
        set(
          'Crossing point~ඡේදන ලක්ෂ්‍යය',
          'The second sensor follows y = 15 − x. Move the input until both sensors show the same output.~දෙවන සංවේදකය y = 15 − x අනුව ක්‍රියා කරයි. ප්‍රතිදාන දෙක සමාන වන තෙක් ආදානය වෙනස් කරන්න.',
          0,
          5,
          1,
          2,
          '',
          4,
          'Set 2x + 3 = 15 − x. Collect terms to get 3x = 12, so x = 4. Both sensors read 11 at the intersection (4, 11).~2x + 3 = 15 − x ලෙස ගන්න. පද එකතු කළ විට 3x = 12 නිසා x = 4 යි. (4, 11) හි පාඨාංක දෙකම 11 යි.',
        ),
        pick(
          'Perpendicular line~ලම්බ රේඛාව',
          'Which gradient gives a line perpendicular to y = 2x + 3?~y = 2x + 3 රේඛාවට ලම්බ රේඛාවක අනුක්‍රමණය කීයද?',
          ['−½', '−1', '½'],
          0,
          'Take the negative reciprocal. The product of the two gradients is 2 × (−½) = −1. The second sensor has gradient −1, so it is not perpendicular.~පරස්පර අගයේ ලකුණ මාරු කරන්න. අනුක්‍රමණ ගුණිතය 2 × (−½) = −1 යි. දෙවන සංවේදකයේ අනුක්‍රමණය −1 නිසා එය ලම්බ නොවේ.',
        ),
      ],
      [0, 1, 3],
    ),
    fencePlot: lab(
      3,
      'Use 20 m of fencing for all four sides. If the width is x, the length is 10 − x. Follow the point on the area graph as the rectangle changes shape.~පැති හතරටම වැට 20 m භාවිත කරමු. පළල x නම් දිග 10 − x යි. සෘජුකෝණාස්‍රයේ හැඩය වෙනස් වන විට වර්ගඵල ප්‍රස්තාරයේ ලක්ෂ්‍යය බලන්න.',
      [
        set(
          'Build a rectangle~සෘජුකෝණාස්‍රයක් සාදමු',
          'Set the width so the other side is 7 m. Use all 20 m of fencing.~වැටේ 20 m ම යොදා අනෙක් පැත්ත 7 m වන ලෙස පළල සකසන්න.',
          1,
          9,
          1,
          1,
          'm',
          3,
          'One width and one length use half the perimeter. 20 ÷ 2 = 10 m, so x = 10 − 7 = 3 m. The area is 3 × 7 = 21 m².~පළලක් හා දිගක් සඳහා පරිමිතියෙන් අඩක් යෙදේ. 20 ÷ 2 = 10 m නිසා x = 10 − 7 = 3 m යි. වර්ගඵලය 3 × 7 = 21 m² යි.',
        ),
        set(
          'Mirror width~සමමිතික පළල',
          'Find the width greater than 5 m that also gives an area of 21 m².~වර්ගඵලය 21 m² ම ලැබෙන 5 m ට වැඩි පළල සොයන්න.',
          6,
          9,
          1,
          9,
          'm',
          7,
          'Swapping 3 and 7 keeps their product unchanged. The widths 3 and 7 are equally far from the symmetry axis x = 5.~3 හා 7 මාරු කළත් ගුණිතය වෙනස් නොවේ. 3 හා 7 යන පළල දෙක x = 5 සමමිති අක්ෂයට සම දුරින් පිහිටයි.',
        ),
        set(
          'Maximum area~උපරිම වර්ගඵලය',
          'Move the width to the highest point on the graph. Which width gives the most space?~ප්‍රස්තාරයේ ඉහළම ලක්ෂ්‍යයට යන ලෙස පළල සකසන්න. වැඩිම ඉඩ ලැබෙන පළල කීයද?',
          1,
          9,
          1,
          2,
          'm',
          5,
          'A = −x² + 10x. The vertex is at x = −b ÷ (2a) = −10 ÷ (−2) = 5. The square gives 5 × 5 = 25 m².~A = −x² + 10x යි. ශීර්ෂයේ x = −b ÷ (2a) = −10 ÷ (−2) = 5 යි. සමචතුරස්‍රයේ වර්ගඵලය 5 × 5 = 25 m² යි.',
        ),
        pick(
          'Area rule~වර්ගඵල සූත්‍රය',
          'Which expression gives the area for any allowed width x?~ඉඩ දී ඇති ඕනෑම පළලක් x සඳහා වර්ගඵලය දෙන ප්‍රකාශනය කුමක්ද?',
          ['x(20 − x)', '2x + 2(10 − x)', 'x(10 − x)'],
          2,
          'Multiply the two adjacent sides. Their sum is 10 m. Their product is x(10 − x), which expands to 10x − x².~යාබද පැති දෙක ගුණ කරන්න. ඒවායේ එකතුව 10 m යි. ගුණිතය x(10 − x) යි. විහිදූ විට 10x − x² ලැබේ.',
        ),
        set(
          'Width limit~පළල සීමාව',
          'The site is at most 4 m wide. Find the width that now gives the largest possible area.~භූමියේ පළල උපරිම 4 m කි. දැන් ලැබිය හැකි විශාලතම වර්ගඵලයට අදාළ පළල සොයන්න.',
          1,
          4,
          1,
          2,
          'm',
          4,
          'The peak at 5 m is outside the site. The graph rises throughout the allowed range, so use 4 m. The area is 4 × 6 = 24 m².~5 m හි ශීර්ෂය සීමාවෙන් පිටතයි. අවසර ඇති පරාසය පුරා ප්‍රස්තාරය ඉහළ යන නිසා 4 m ගන්න. වර්ගඵලය 4 × 6 = 24 m² යි.',
        ),
      ],
      [0, 2, 4],
    ),
  };
}
