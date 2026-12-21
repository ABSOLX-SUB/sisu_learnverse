import { lessonTools } from '../bst/lesson-tools.js';

// Grade 12, lessons 21–23. One practical and one transfer question per guide page.
export const jobs = [
  {
    id: 'angleBoard',
    name: 'Explore special angles~විශේෂ කෝණ සොයමු',
    check: {
      prompt:
        'The arm has length 1. At any angle, what is sin² θ + cos² θ?~බාහුවේ දිග 1 යි. ඕනෑම කෝණයකදී sin² θ + cos² θ කීයද?',
      options: ['1', '0', '2'],
      reason:
        'The two shorter sides measure sin θ and cos θ. By Pythagoras their squares add to the square of the arm length, 1² = 1.~කෙටි පාද දෙකේ දිග sin θ හා cos θ යි. පයිතගරස් සම්බන්ධයෙන් ඒවායේ වර්ගවල එකතුව කර්ණයේ දිගෙහි වර්ගය වන 1² = 1 යි.',
    },
  },
  {
    id: 'treeSurvey',
    name: 'Measure a tree from the ground~බිම සිට ගසක උස මනිමු',
    check: {
      prompt:
        'Two sides of a triangular plot measure 12 m and 8 m. The angle between them is 30°. Find the area.~ත්‍රිකෝණාකාර ඉඩමක පාද දෙකක් 12 m හා 8 m යි. ඒ අතර කෝණය 30° නම් වර්ගඵලය කීයද?',
      options: ['24 m²', '48 m²', '96 m²'],
      reason:
        'The perpendicular height is 8 sin 30° = 4 m. Area = ½ × 12 × 4 = 24 m².~ලම්බ උස 8 sin 30° = 4 m යි. වර්ගඵලය = ½ × 12 × 4 = 24 m² යි.',
    },
  },
  {
    id: 'sectorWheel',
    name: 'Measure an arc and a sector~චාපය හා කේන්ද්‍රික ඛණ්ඩය මනිමු',
    check: {
      prompt:
        'Keep the angle fixed and double the radius. How do the arc length and sector area change?~කෝණය නියතව තබා අරය දෙගුණ කළ විට චාප දිග හා ඛණ්ඩයේ වර්ගඵලය වෙනස් වන්නේ කෙසේද?',
      options: [
        'Length doubles, area quadruples~දිග දෙගුණ වේ, වර්ගඵලය සිව් ගුණ වේ',
        'Both double~දෙකම දෙගුණ වේ',
        'Length quadruples, area doubles~දිග සිව් ගුණ වේ, වර්ගඵලය දෙගුණ වේ',
      ],
      reason:
        'Arc length s = rθ scales with r. Sector area A = ½r²θ scales with r², so its multiplier is 2² = 4.~චාප දිග s = rθ අරයට අනුලෝමව සමානුපාතිකයි. ඛණ්ඩයේ වර්ගඵලය A = ½r²θ අරයේ වර්ගයට සමානුපාතික නිසා එය 2² හෙවත් 4 ගුණයක් වේ.',
    },
  },
].map((j, i) => ({
  ...j,
  code: String(21 + i),
  grade: 12,
  topic: '7.' + (i + 1),
  page: 24 + i,
  zone: 0,
}));

export function trigCourse(t) {
  const { lesson, pick, set } = lessonTools((en, si = en) => t(en, si));
  const move = (q) => ({
    ...q,
    replay: t('Replay motion', 'චලිතය නැවත බලන්න'),
    animateAnswer: true,
    stopOnInput: true,
  });
  return {
    angleBoard: lesson(
      jobs[0].name,
      'Turn the gold arm around its left pivot. Its length H stays at 1. Watch the vertical side O and the horizontal side A change as the angle grows.~වම් කෙළවර වටා රන් පැහැති බාහුව හරවමු. එහි දිග H = 1 ලෙස පවතී. කෝණය වැඩි වන විට සිරස් පාදය O හා තිරස් පාදය A වෙනස් වන අයුරු බලන්න.',
      [
        pick(
          'Read the triangle~ත්‍රිකෝණය කියවමු',
          'At the left pivot, O is opposite the angle, A is adjacent and H is the hypotenuse. Which ratio gives sin θ?~වම් කෙළවරේ කෝණයට විරුද්ධ පාදය O, බද්ධ පාදය A හා කර්ණය H යි. sin θ ලබා දෙන අනුපාතය කුමක්ද?',
          ['O / H', 'A / H', 'O / A'],
          0,
          'Sine is opposite divided by hypotenuse. A / H gives cosine, and O / A gives tangent.~සයිනය යනු විරුද්ධ පාදයේ දිග කර්ණයේ දිගෙන් බෙදූ අගයයි. A / H කෝසයිනයත් O / A ටැංජනයත් ලබා දෙයි.',
        ),
        move(
          set(
            'Half an equilateral triangle~සමපාද ත්‍රිකෝණයෙන් අඩක්',
            'Turn the arm until the opposite side is half the hypotenuse. Set the angle at the pivot.~විරුද්ධ පාදය කර්ණයෙන් අඩක් වන තෙක් බාහුව හරවා කෝණය සකසන්න.',
            0,
            90,
            5,
            15,
            '°',
            30,
            'An altitude splits an equilateral triangle into two right triangles. Across from 30° is half the original base, so sin 30° = ½.~සමපාද ත්‍රිකෝණයේ උස ඇඳීමෙන් සෘජුකෝණී ත්‍රිකෝණ දෙකක් ලැබේ. 30° ට විරුද්ධව ඇත්තේ මුල් පාදයෙන් අඩක් නිසා sin 30° = ½ යි.',
          ),
        ),
        move(
          set(
            'Square diagonal~සමචතුරස්‍රයේ විකර්ණය',
            'Make the gold arm the diagonal of a square. Set the angle where the horizontal and vertical sides are equal.~රන් බාහුව සමචතුරස්‍රයක විකර්ණය වන සේ තිරස් හා සිරස් පාද සමාන වන කෝණය සකසන්න.',
            0,
            90,
            5,
            65,
            '°',
            45,
            'The diagonal bisects a 90° corner. At 45°, sin θ = cos θ = √2/2 and tan θ = 1.~විකර්ණය 90° කෝණය දෙකට බෙදයි. 45° දී sin θ = cos θ = √2/2 හා tan θ = 1 යි.',
          ),
        ),
        move(
          pick(
            'Degrees to radians~අංශක රේඩියනවලට',
            'The arm turns to 60°. What is that angle in radians?~බාහුව 60° දක්වා හැරේ. එම කෝණය රේඩියනවලින් කීයද?',
            ['π/6', 'π/4', 'π/3'],
            2,
            'A half-turn is 180° or π radians. Multiply by π/180 to get 60π/180 = π/3 radians.~අඩ වටය 180° හෙවත් රේඩියන π යි. π/180 න් ගුණ කළ විට 60π/180 = π/3 රේඩියන ලැබේ.',
          ),
        ),
        move(
          set(
            'Tangent limit~ටැංජනය අර්ථ නොදැක්වෙන විට',
            'Find the angle between 0° and 90° where the adjacent length becomes zero and tan θ is undefined.~0° සිට 90° දක්වා බද්ධ පාදයේ දිග ශූන්‍ය වී tan θ අර්ථ දැක්විය නොහැකි වන කෝණය සොයන්න.',
            0,
            90,
            5,
            60,
            '°',
            90,
            'When the arm is vertical, cos 90° = 0. The ratio sin θ / cos θ would divide by zero, so tan 90° is undefined.~බාහුව සිරස් වූ විට cos 90° = 0 යි. sin θ / cos θ සඳහා ශූන්‍යයෙන් බෙදීමට සිදුවන නිසා tan 90° අර්ථ දැක්විය නොහැකියි.',
          ),
        ),
      ],
      [1, 2, 3],
    ),
    treeSurvey: lesson(
      jobs[1].name,
      'Set a sighting instrument 1.5 m above level ground. Aim the gold line at the treetop. The dashed line marks the horizontal through the instrument.~සමතලා බිමෙන් 1.5 m ඉහළින් උපකරණය තබමු. රන් පැහැති රේඛාව ගස මුදුනට එල්ල කරන්න. කඩ ඉරෙන් උපකරණය හරහා යන තිරස පෙන්වයි.',
      [
        move(
          set(
            'Set the baseline~තිරස් දුර සකසමු',
            'Move the tripod to a point 1,200 cm from the trunk. Set the horizontal distance in metres.~ගසේ කඳෙන් 1,200 cm දුරින් ත්‍රිපාදය තබන්න. තිරස් දුර මීටරවලින් සකසන්න.',
            8,
            20,
            1,
            16,
            'm',
            12,
            'There are 100 cm in a metre. The horizontal baseline is 1,200 ÷ 100 = 12 m.~මීටරයකට සෙන්ටිමීටර 100 යි. තිරස් දුර 1,200 ÷ 100 = 12 m යි.',
          ),
        ),
        move(
          set(
            'Aim at the treetop~ගස මුදුනට එල්ල කරමු',
            'Tilt the instrument until the gold line reaches the red tip. Measure the angle of elevation from the horizontal.~රන් පැහැති රේඛාව රතු ලකුණට ළඟා වන තෙක් උපකරණය හරවන්න. තිරසේ සිට ආරෝහණ කෝණය මනින්න.',
            0,
            55,
            1,
            20,
            '°',
            45,
            'The line reaches the tip at 45° above the horizontal. At this angle the rise equals the horizontal distance.~තිරසට ඉහළින් 45° දී රේඛාව ගස මුදුනට ළඟා වේ. එවිට සිරස් නැග්ම තිරස් දුරට සමානයි.',
          ),
        ),
        set(
          'Rise above eye level~ඇස් මට්ටමට ඉහළ උස',
          'Use d tan θ to find the rise above the instrument when d = 12 m and θ = 45°. Match the blue marker to the tip.~d = 12 m හා θ = 45° විට d tan θ යොදා උපකරණයට ඉහළ උස සොයන්න. නිල් ලකුණ ගස මුදුනට ගළපන්න.',
          0,
          16,
          0.5,
          6,
          'm',
          12,
          'tan θ = rise ÷ distance. The rise is 12 × tan 45° = 12 × 1 = 12 m, measured from eye level.~tan θ = සිරස් නැග්ම ÷ තිරස් දුරයි. ඇස් මට්ටමේ සිට උස 12 × tan 45° = 12 × 1 = 12 m යි.',
        ),
        set(
          'Full height~මුළු උස',
          'Now measure from the ground. Add the instrument height of 1.5 m to the rise. Set the full tree height.~දැන් බිම සිට මනින්න. සිරස් නැග්මට උපකරණයේ උස 1.5 m එකතු කර ගසේ මුළු උස සකසන්න.',
          0,
          17,
          0.5,
          12,
          'm',
          13.5,
          'The tree starts 1.5 m below the dashed line. Total height = 12 + 1.5 = 13.5 m.~ගසේ පාමුල කඩ ඉරට වඩා 1.5 m පහළින් ඇත. මුළු උස = 12 + 1.5 = 13.5 m යි.',
        ),
        move(
          set(
            'Second observation~දෙවන නිරීක්ෂණය',
            'Step back to 12√3 m (about 20.78 m). Aim at the same tip. What is the new angle of elevation?~12√3 m (ආසන්නව 20.78 m) දුරට පසුපසට යන්න. එම මුදුනටම එල්ල කරන්න. නව ආරෝහණ කෝණය කීයද?',
            0,
            40,
            1,
            15,
            '°',
            30,
            'The rise stays at 12 m. Now tan θ = 12 / (12√3) = 1/√3, so θ = 30°. Moving farther away reduces the angle.~සිරස් නැග්ම 12 m ලෙසම පවතී. දැන් tan θ = 12 / (12√3) = 1/√3 නිසා θ = 30° යි. ඈතට යන විට කෝණය අඩු වේ.',
          ),
        ),
      ],
      [0, 1, 4],
    ),
    sectorWheel: lesson(
      jobs[2].name,
      'Trace a sector on a disc of radius 7 cm. Straighten the gold thread to measure the arc, then find the area and perimeter. Use π ≈ 22/7.~අරය 7 cm වන තැටියේ කේන්ද්‍රික ඛණ්ඩයක් අඳිමු. රන් පැහැති නූල දිගහැර චාප දිග මැන වර්ගඵලය හා පරිමිතිය සොයමු. π ≈ 22/7 ගන්න.',
      [
        move(
          set(
            'Sweep a sector~ඛණ්ඩය අඳිමු',
            'Turn the pointer through one quarter of a full circle. Set the central angle in degrees.~දර්ශකය සම්පූර්ණ වටයකින් හතරෙන් එකක් හරවන්න. කේන්ද්‍ර කෝණය අංශකවලින් සකසන්න.',
            0,
            180,
            5,
            45,
            '°',
            90,
            'One complete turn is 360°. A quarter-turn sweeps through 360° ÷ 4 = 90°.~පූර්ණ වටයක් 360° යි. වටයෙන් හතරෙන් එකක් 360° ÷ 4 = 90° යි.',
          ),
        ),
        pick(
          'Central angle~කේන්ද්‍ර කෝණය',
          'Which value in radians belongs in s = rθ for this quarter circle?~මෙම වෘත්තයේ හතරෙන් එක සඳහා s = rθ හි යෙදිය යුතු රේඩියන අගය කුමක්ද?',
          ['π/4', 'π/2', '2π'],
          1,
          'A full turn is 2π radians. Divide by four to get π/2 radians.~පූර්ණ වටයක් රේඩියන 2π යි. හතරෙන් බෙදූ විට රේඩියන π/2 ලැබේ.',
        ),
        move(
          set(
            'Straighten the thread~නූල දිගහරිමු',
            'Set the blue ruler marker to the length of the straightened thread. Use r = 7 cm and π ≈ 22/7.~දිගහැරූ නූලේ දිගට නිල් ලකුණ ගෙන යන්න. r = 7 cm හා π ≈ 22/7 ගන්න.',
            0,
            16,
            0.5,
            6,
            'cm',
            11,
            'The thread follows only the curve. Arc length s = rθ ≈ 7 × (22/7) ÷ 2 = 11 cm.~නූල වක්‍රය දිගේ පමණක් තබයි. චාප දිග s = rθ ≈ 7 × (22/7) ÷ 2 = 11 cm යි.',
          ),
        ),
        set(
          'Sector area~ඛණ්ඩයේ වර්ගඵලය',
          'Find the shaded area using A = ½rs with radius 7 cm and arc length 11 cm.~අරය 7 cm හා චාප දිග 11 cm නම් A = ½rs යොදා පාට කළ කොටසේ වර්ගඵලය සොයන්න.',
          0,
          80,
          0.5,
          25,
          'cm²',
          38.5,
          'Multiply the radius by the arc length and halve it. A ≈ ½ × 7 × 11 = 38.5 cm².~අරය චාප දිගෙන් ගුණ කර දෙකෙන් බෙදන්න. A ≈ ½ × 7 × 11 = 38.5 cm² යි.',
        ),
        move(
          set(
            'Walk the boundary~මායිම දිගේ යමු',
            'Trace the full boundary. Add the curved edge and both straight edges to find the perimeter.~සම්පූර්ණ මායිම දිගේ යන්න. වක්‍ර දාරය හා සෘජු දාර දෙකම එකතු කර පරිමිතිය සොයන්න.',
            0,
            32,
            1,
            11,
            'cm',
            25,
            'Each straight edge is a radius. The perimeter is about 11 + 7 + 7 = 25 cm.~එක් එක් සෘජු දාරයේ දිග අරයට සමානයි. පරිමිතිය ආසන්නව 11 + 7 + 7 = 25 cm යි.',
          ),
        ),
      ],
      [0, 2, 4],
    ),
  };
}
