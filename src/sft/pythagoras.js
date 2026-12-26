import { lessonTools } from '../bst/lesson-tools.js';

// Lesson 07 (3.1), page 10. A–C are stations within the same lesson.
export const jobs = [
  {
    id: 'rope',
    name: 'Set out a 3–4–5 corner~3–4–5 ක්‍රමයෙන් මුල්ලක් සකසමු',
    check: {
      prompt: 'What if the rope stretches unevenly?~නූල තැනින් තැන වෙනස් ලෙස ඇදුණොත් කුමක් වේද?',
      options: [
        'The corner may shift away from 90°~කෝණය 90° න් වෙනස් විය හැකියි',
        'It is always 90°~සෑම විටම 90° යි',
        'Only the colour changes~වර්ණය පමණක් වෙනස් වේ',
      ],
      reason:
        'Counting intervals only works if they have equal lengths. Stretching one section changes the side ratios.~කොටස් ගණන යොදාගත හැක්කේ ඒවා සමාන දිගින් යුක්ත නම් පමණයි. එක් කොටසක් ඇදීමෙන් පාද අතර අනුපාතය වෙනස් වේ.',
    },
  },
  {
    id: 'squares',
    name: 'Build the three squares~සමචතුරස්‍ර තුන ගොඩනගමු',
    check: {
      prompt: 'Which side of a right triangle is the hypotenuse?~සෘජුකෝණී ත්‍රිකෝණයක කර්ණය කුමක්ද?',
      options: [
        'The side opposite the right angle~සෘජු කෝණයට විරුද්ධ පාදය',
        'The shortest side~කෙටිම පාදය',
        'The horizontal side in every drawing~සෑම රූපයකම තිරස් පාදය',
      ],
      reason:
        'The hypotenuse is opposite 90° and is always the longest side, even when the model turns.~ආකෘතිය හැරවුවත් 90° කෝණයට විරුද්ධ කර්ණය සෑම විටම දිගම පාදයයි.',
    },
  },
  {
    id: 'frame',
    name: 'Square a hinged frame~රාමුවක මුල්ල සෘජු කරමු',
    check: {
      prompt:
        'The same 6 m and 8 m rails give a 9.8 m diagonal. Classify the angle opposite it.~එම 6 m හා 8 m පැති අතර විකර්ණය 9.8 m නම් එයට විරුද්ධ කෝණය කුමක්ද?',
      options: ['Acute~සුළු කෝණයකි', 'Right~සෘජු කෝණයකි', 'Obtuse~මහා කෝණයකි'],
      reason:
        '9.8² = 96.04, below 6² + 8² = 100. With these rails fixed, a shorter diagonal means a smaller angle than 90°.~9.8² = 96.04 නිසා එය 6² + 8² = 100 ට අඩුයි. පැති දිග නියත විට කෙටි විකර්ණයට විරුද්ධ කෝණය 90° ට අඩුයි.',
    },
  },
].map((job, i) => ({ ...job, code: '07' + 'ABC'[i], grade: 12, page: 10, topic: '3.1', zone: 0 }));

export function pythagorasCourse(t) {
  const { pick, set, lesson } = lessonTools((en, si = en) => t(en, si));
  const animate = (...args) => ({ ...pick(...args), animateAnswer: true });
  const intervals = t('intervals', 'කොටස්'),
    tiles = t('tiles', 'කැට');
  return {
    rope: lesson(
      jobs[0].name,
      'You need a square corner for a garden bed. Mark a rope in 12 equal intervals, then pull it taut around three stakes.~වගා පාත්තියක සෘජු මුල්ලක් සකසමු. නූල සමාන කොටස් 12 කට ලකුණු කර කූඤ්ඤ තුනක් වටා තදින් අදින්න.',
      [
        pick(
          'Mark the rope~නූල ලකුණු කරමු',
          'How should you mark a 12 m rope for a 3–4–5 triangle?~3–4–5 ත්‍රිකෝණයක් සඳහා 12 m නූල ලකුණු කළ යුත්තේ කෙසේද?',
          [
            '12 marks including both ends~දෙකෙළවර ඇතුළුව ලකුණු 12 ක්',
            '12 equal intervals of 1 m~1 m බැගින් සමාන කොටස් 12 ක්',
            'Three equal lengths~සමාන දිග තුනක්',
          ],
          1,
          'Mark 0 through 12 m. That gives 13 marks on the open rope and 12 equal intervals.~0 සිට 12 m දක්වා ලකුණු කරන්න. විවෘත නූලේ ලකුණු 13 කින් සමාන කොටස් 12 ක් ලැබේ.',
        ),
        set(
          'First stake~පළමු කූඤ්ඤය',
          'Start at the left end. Set aside the shortest side of the 3–4–5 triangle.~වම් කෙළවරින් අරඹන්න. 3–4–5 ත්‍රිකෝණයේ කෙටිම පාදයට අවශ්‍ය කොටස් වෙන් කරන්න.',
          1,
          6,
          1,
          1,
          intervals,
          3,
          'The shortest side takes three intervals. Place the first bend at the 3 m mark.~කෙටිම පාදයට කොටස් තුනක් අවශ්‍යයි. පළමු නැම්ම 3 m ලකුණේ තබන්න.',
        ),
        set(
          'Second stake~දෙවන කූඤ්ඤය',
          'Keep the first 3 m. Move the next stake to leave 5 m for the last side. Set the distance from the left end.~මුල් 3 m තබා අවසන් පාදයට 5 m ඉතිරි වන සේ ඊළඟ කූඤ්ඤය තබන්න. වම් කෙළවරේ සිට දුර සකසන්න.',
          4,
          11,
          1,
          5,
          'm',
          7,
          '12 − 5 = 7 m. The distance between the marks at 3 m and 7 m is 4 m.~12 − 5 = 7 m. 3 m සහ 7 m ලකුණු අතර දිග 4 m යි.',
        ),
        {
          ...pick(
            'Close the loop~දෙකෙළවර එක් කරමු',
            'Join the ends and pull the rope taut. Which two runs form the right angle?~දෙකෙළවර එක් කර නූල තදින් අදින්න. සෘජු කෝණය සාදන පාද දෙක කුමක්ද?',
            ['3 m + 5 m', '4 m + 5 m', '3 m + 4 m'],
            2,
            'The 3 m and 4 m runs meet at the corner opposite the 5 m side. Check it with a protractor.~3 m හා 4 m පාද හමුවන්නේ 5 m පාදයට විරුද්ධ මුල්ලේ යි. කෝණමානයෙන් එය පරීක්ෂා කරන්න.',
          ),
          replay: t('Fold the rope again', 'නූල නැවත නවන්න'),
        },
        pick(
          'Corner check~මුල්ල පරීක්ෂා කරමු',
          'What should the protractor read between the teal and blue sides?~නිල් කොළ හා නිල් පැති අතර කෝණමාන පාඨාංකය කීයද?',
          ['45°', '90°', '60°'],
          1,
          '3² + 4² = 9 + 16 = 25 = 5². By the converse of Pythagoras, the angle opposite 5 m is 90°.~3² + 4² = 9 + 16 = 25 = 5². පයිතගරස් ප්‍රමේයයේ විලෝමය අනුව 5 m පාදයට විරුද්ධ කෝණය 90° යි.',
        ),
      ],
      [0, 2, 4],
    ),
    squares: lesson(
      jobs[1].name,
      'Cover a square on each side of the triangle with 1 m² tiles. Compare the two smaller areas with the largest.~ත්‍රිකෝණයේ එක් එක් පාදය මත වූ සමචතුරස්‍රය 1 m² කැටවලින් පුරවන්න. කුඩා වර්ගඵල දෙක විශාලම වර්ගඵලය සමඟ සසඳන්න.',
      [
        set(
          'Teal square~නිල් කොළ සමචතුරස්‍රය',
          'Fill the square on the 3 m side. How many unit tiles fit?~3 m පාදයේ සමචතුරස්‍රය පුරවන්න. ඒකක කැට කීයක් අවශ්‍යද?',
          0,
          9,
          1,
          2,
          tiles,
          9,
          'Three rows of three tiles cover 3 × 3 = 9 m².~එක් පේළියකට කැට තුන බැගින් පේළි තුනක වර්ගඵලය 3 × 3 = 9 m² යි.',
        ),
        set(
          'Blue square~නිල් සමචතුරස්‍රය',
          'Now cover the square on the 4 m side. Count only the blue tiles.~දැන් 4 m පාදයේ සමචතුරස්‍රය පුරවන්න. නිල් කැට පමණක් ගණන් කරන්න.',
          0,
          16,
          1,
          4,
          tiles,
          16,
          'Four rows of four tiles give 4² = 16 m².~එක් පේළියකට කැට හතර බැගින් පේළි හතරක වර්ගඵලය 4² = 16 m² යි.',
        ),
        set(
          'Combined area~මුළු වර්ගඵලය',
          'Use the same total number of tiles as the two smaller squares to fill the gold square.~කුඩා සමචතුරස්‍ර දෙකේ මුළු කැට ගණනම රන් පැහැ සමචතුරස්‍රයට යොදන්න.',
          0,
          25,
          1,
          12,
          tiles,
          25,
          '9 + 16 = 25 tiles. They fill a 5 × 5 square exactly. For a right triangle, a² + b² = c².~9 + 16 = 25 යි. එම කැට 5 × 5 සමචතුරස්‍රය හරියටම පුරවයි. සෘජුකෝණී ත්‍රිකෝණයක a² + b² = c².',
        ),
        pick(
          'Length or area?~දිග ද වර්ගඵලය ද?',
          'The gold square covers 25 m². What is the length of the hypotenuse?~රන් පැහැ සමචතුරස්‍රයේ වර්ගඵලය 25 m² යි. කර්ණයේ දිග කීයද?',
          ['25 m', '5 m', '12.5 m'],
          1,
          'The area is c². Take its positive square root to get c = √25 = 5 m.~වර්ගඵලය c² යි. එහි ධන වර්ගමූලය ගත් විට c = √25 = 5 m.',
        ),
        animate(
          'Scale up~විශාල කරමු',
          'Double both short sides to 6 m and 8 m. What happens to the area of the largest square?~කෙටි පාද 6 m හා 8 m වන සේ දෙගුණ කරන්න. විශාලම සමචතුරස්‍රයේ නව වර්ගඵලය කීයද?',
          ['50 m²', '10 m²', '100 m²'],
          2,
          'Doubling a length multiplies its square by four. 6² + 8² = 36 + 64 = 100 m².~දිග දෙගුණ කළ විට වර්ගඵලය සිව් ගුණයක් වේ. 6² + 8² = 36 + 64 = 100 m².',
        ),
      ],
      [0, 1, 2],
    ),
    frame: lesson(
      jobs[2].name,
      'A hinged frame has 6 m and 8 m sides. Measure across the marked corner, then adjust the hinge until the frame is rectangular.~සරනේරු සහිත රාමුවක පැති 6 m හා 8 m යි. ලකුණු කළ මුල්ලට විරුද්ධ විකර්ණය මැන රාමුව සෘජුකෝණාස්‍රයක් වන සේ සකසන්න.',
      [
        pick(
          'Reference diagonal~අපේක්ෂිත විකර්ණය',
          'Which expression gives the diagonal for a 90° corner?~මුල්ල 90° නම් විකර්ණයේ දිග ලැබෙන ප්‍රකාශනය කුමක්ද?',
          ['6 + 8', '√(8² − 6²)', '√(6² + 8²)'],
          2,
          'The diagonal lies opposite the right angle. d² = 6² + 8² = 100 m², so d = 10 m.~විකර්ණය සෘජු කෝණයට විරුද්ධව ඇත. d² = 6² + 8² = 100 m² නිසා d = 10 m.',
        ),
        set(
          'Read the tape~පටිය කියවමු',
          'Read the gold tape between the two free ends. Set the measured diagonal.~නිදහස් කෙළවර දෙක අතර රන් පැහැ පටිය කියවන්න. මැනූ විකර්ණය සකසන්න.',
          9,
          11,
          0.1,
          9.5,
          'm',
          10.2,
          'The tape reads 10.2 m. That is 0.2 m longer than the 10 m reference.~පටියේ අගය 10.2 m යි. එය 10 m සම්මත අගයට වඩා 0.2 m වැඩියි.',
        ),
        pick(
          'Inspect the hinge~සරනේරුව පරීක්ෂා කරමු',
          'The tape reads 10.2 m. What can you say about the marked angle opposite the tape?~පටියේ අගය 10.2 m යි. එයට විරුද්ධ ලකුණු කළ කෝණය ගැන කුමක් කිව හැකිද?',
          ['Less than 90°~90° ට අඩුයි', 'Greater than 90°~90° ට වැඩියි', 'Exactly 90°~හරියටම 90° යි'],
          1,
          '10.2² = 104.04, greater than 6² + 8² = 100. With the rails fixed, the wider angle gives the longer diagonal.~10.2² = 104.04 අගය 6² + 8² = 100 ට වැඩියි. පැති දිග නියත විට කෝණය වැඩි කළ විට විකර්ණය දිගු වේ.',
        ),
        set(
          'Adjust the hinge~සරනේරුව සකසමු',
          'Slide the diagonal setting until the marked corner is 90°. Watch the rails pivot.~ලකුණු කළ කෝණය 90° වන තෙක් විකර්ණයේ දිග සකසන්න. පැති හැරෙන ආකාරය බලන්න.',
          8,
          12,
          0.1,
          10.2,
          'm',
          10,
          'Shorten the diagonal by 0.2 m. At 10 m the two rails meet at 90° because 10² = 6² + 8².~විකර්ණය 0.2 m කින් කෙටි කරන්න. 10² = 6² + 8² නිසා දිග 10 m වන විට කෝණය 90° යි.',
        ),
        animate(
          'Cross-check~නැවත මනිමු',
          'Now measure the second diagonal of the corrected rectangular frame. What should it read?~නිවැරදි කළ සෘජුකෝණාස්‍රාකාර රාමුවේ අනෙක් විකර්ණය මැන බලන්න. අගය කීයද?',
          ['10.2 m', '9.8 m', '10 m'],
          2,
          'Both diagonals of a rectangle are equal. Each crosses a right triangle with legs 6 m and 8 m.~සෘජුකෝණාස්‍රයක විකර්ණ සමානයි. දෙකම 6 m හා 8 m පාද සහිත සෘජුකෝණී ත්‍රිකෝණයක කර්ණය වේ.',
        ),
      ],
      [0, 2, 3],
    ),
  };
}
