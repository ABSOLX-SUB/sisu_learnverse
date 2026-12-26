import { lessonTools } from '../bst/lesson-tools.js';

// Three stations within lesson 20 (6.1), page 23 of the Grade 12 guide.
export const jobs = [
  {
    id: 'bookLift',
    name: 'Lift and carry a book~පොතක් ඔසවා ගෙන යමු',
    check: {
      prompt:
        'The lift lowers the book steadily by 0.8 m. What work does its upward force do?~පොත නියත වේගයෙන් 0.8 m පහළට ගෙන යයි. ඉහළට යෙදෙන ආධාරක බලය කරන කාර්යය කීයද?',
      options: ['−4 J', '4 J', '0 J'],
      reason:
        'The 5 N support force points opposite to the displacement. W = 5 × 0.8 × cos 180° = −4 J.~5 N ආධාරක බලය විස්ථාපනයට ප්‍රතිවිරුද්ධයි. W = 5 × 0.8 × cos 180° = −4 J යි.',
    },
  },
  {
    id: 'twinHoists',
    name: 'Race two lifting motors~මෝටර් දෙකක ජවය සසඳමු',
    check: {
      prompt:
        'Where does the rest of the 20 J input go if only 4 J raises the book?~ලැබෙන 20 J න් පොත එසවීමට වැය වන්නේ 4 J නම් ඉතිරියට කුමක් වේද?',
      options: [
        '16 J goes to heat, sound and other losses~16 J තාපය, ශබ්දය හා වෙනත් හානි බවට පත් වේ',
        '16 J disappears~16 J අතුරුදන් වේ',
        'The book gains a further 20 J~පොතට තවත් 20 J ලැබේ',
      ],
      reason:
        'Energy is conserved. The useful output is 4 J, so 20 − 4 = 16 J goes into other forms.~ශක්තිය සංස්ථිතික වේ. ප්‍රයෝජනවත් ප්‍රතිදානය 4 J නිසා 20 − 4 = 16 J වෙනත් ආකාරවලට හැරේ.',
    },
  },
  {
    id: 'bookDrop',
    name: 'Follow a falling book~වැටෙන පොතේ ශක්තිය සොයමු',
    check: {
      prompt:
        'What happens to the impact speed from the same height if you double the mass and ignore air resistance?~වායු ප්‍රතිරෝධය නොසලකා එකම උසකින් අතහරින ස්කන්ධය දෙගුණ කළ විට ගැටීමට මොහොතකට පෙර වේගය කෙසේ වෙනස් වේද?',
      options: ['It stays the same~එය වෙනස් නොවේ', 'It doubles~දෙගුණ වේ', 'It halves~අඩක් වේ'],
      reason:
        'In mgh = ½mv² the mass cancels. Both books reach the same speed, although the heavier one has more kinetic energy.~mgh = ½mv² හි ස්කන්ධය දෙපසින් අවලංගු වේ. පොත් දෙකේ වේගය සමාන වුවත් වැඩි ස්කන්ධයක් ඇති පොතේ චාලක ශක්තිය වැඩියි.',
    },
  },
].map((job, i) => ({ ...job, code: '20' + 'ABC'[i], grade: 12, page: 23, topic: '6.1', zone: 0 }));

export function energyCourse(t) {
  const { pick, set, lesson } = lessonTools((en, si = en) => t(en, si));
  const replay = (q) => ({
    ...q,
    replay: t('Replay motion', 'චලිතය නැවත බලන්න'),
    stopOnInput: true,
    animateAnswer: true,
  });
  const race = (q) => ({ ...replay(q), animateInput: true });
  return {
    bookLift: lesson(
      jobs[0].name,
      'Raise a 0.5 kg book to a shelf 0.8 m higher. Compare the work of the upward force as the book rises and as it moves sideways. Use g = 10 m/s².~0.5 kg පොතක් 0.8 m ඉහළ රාක්කයකට ඔසවමු. පොත ඉහළට හා තිරස්ව ගෙන යන විට ඉහළට යෙදෙන බලය කරන කාර්යය සසඳමු. g = 10 m/s² ලෙස ගන්න.',
      [
        pick(
          'Book weight~පොතේ බර',
          'The book has a mass of 0.5 kg. With g = 10 m/s², what is its weight?~පොතේ ස්කන්ධය 0.5 kg යි. g = 10 m/s² නම් එහි බර කීයද?',
          ['5 N', '0.5 N', '10 N'],
          0,
          'Weight is mg = 0.5 × 10 = 5 N downward. At constant speed the platform pushes up with 5 N.~බර mg = 0.5 × 10 = 5 N පහළට යෙදේ. නියත වේගයේදී වේදිකාව 5 N බලයක් ඉහළට යොදයි.',
        ),
        replay(
          set(
            'Shelf height~රාක්කයේ උස',
            'Raise the book by 80 cm. Set the height in metres so the platform lines up with the shelf.~පොත 80 cm ඔසවන්න. වේදිකාව රාක්කයට සම වන සේ උස මීටරවලින් සකසන්න.',
            0,
            1,
            0.05,
            0.3,
            'm',
            0.8,
            'Divide centimetres by 100. The shelf is 0.80 m above the starting level.~සෙන්ටිමීටර ගණන 100 න් බෙදන්න. රාක්කය ආරම්භක මට්ටමට වඩා 0.80 m ඉහළින් ඇත.',
          ),
        ),
        set(
          'Work done~කළ කාර්යය',
          'A steady 5 N force lifts the book straight up by 0.8 m. Calculate the work done by that force.~5 N නියත බලයකින් පොත සිරස්ව 0.8 m ඔසවයි. එම බලය කළ කාර්යය සොයන්න.',
          0,
          8,
          0.5,
          1,
          'J',
          4,
          'Force and displacement point up together. W = Fs cos 0° = 5 × 0.8 = 4 J. The book gains 4 J of gravitational potential energy.~බලය හා විස්ථාපනය දෙකම ඉහළටයි. W = Fs cos 0° = 5 × 0.8 = 4 J යි. ගුරුත්ව විභව ශක්තිය 4 J කින් වැඩි වේ.',
        ),
        replay(
          pick(
            'Horizontal carry~තිරස් ගමන',
            'The book moves horizontally onto the shelf. What angle does the upward support force make with its displacement?~පොත රාක්කය මතට තිරස්ව ගෙන යයි. ඉහළට යෙදෙන ආධාරක බලය හා විස්ථාපනය අතර කෝණය කීයද?',
            ['0°', '90°', '180°'],
            1,
            'The support points up while the displacement is horizontal. Those directions meet at a right angle.~ආධාරක බලය සිරස්ව ඉහළටත් විස්ථාපනය තිරස්වත් පිහිටයි. ඒ අතර කෝණය 90° යි.',
          ),
        ),
        set(
          'Work along the shelf~රාක්කය දිගේ කාර්යය',
          'During the horizontal move, how much work does the upward support force do?~තිරස් චලිතයේදී ඉහළට යෙදෙන ආධාරක බලය කරන කාර්යය කීයද?',
          0,
          6,
          0.5,
          3,
          'J',
          0,
          'Only the component along the motion does work. Since cos 90° = 0, the upward force does 0 J of work. The book stays at the same height.~කාර්යය කරන්නේ චලිතය දිගේ ඇති බල සංරචකය පමණයි. cos 90° = 0 නිසා ඉහළට ඇති බලය කරන කාර්යය 0 J යි. උස වෙනස් නොවේ.',
        ),
      ],
      [1, 2, 3],
    ),
    twinHoists: lesson(
      jobs[1].name,
      'Both motors lift a 0.5 kg book through 0.8 m. Each delivers 4 J of useful work. Compare their timers in the sped-up replay.~මෝටර් දෙකම 0.5 kg බැගින් වූ පොත් 0.8 m ඔසවයි. එක් එක් මෝටරය කරන ප්‍රයෝජනවත් කාර්යය 4 J යි. වේගවත් කළ දර්ශනයේ කාලමාන සසඳන්න.',
      [
        race(
          set(
            'Motor A~A මෝටරය',
            'Motor B takes 4 s. Set A to finish in half that time and replay the lifts.~B සඳහා තත්පර 4 ක් ගත වේ. එම කාලයෙන් අඩකදී A අවසන් වන ලෙස සකසා නැවත නරඹන්න.',
            1,
            6,
            1,
            5,
            's',
            2,
            'A finishes in 2 s. At that moment B has risen only 0.4 m, halfway to the top.~A තත්පර 2 කදී අවසන් වේ. ඒ වන විට B ඉහළ ගොස් ඇත්තේ උසින් අඩක් වන 0.4 m පමණයි.',
          ),
        ),
        set(
          'Power of A~A හි ජවය',
          'Motor A does 4 J of useful work in 2 s. Find its average useful power.~A මෝටරය තත්පර 2 කදී 4 J ප්‍රයෝජනවත් කාර්යයක් කරයි. එහි සාමාන්‍ය ප්‍රයෝජනවත් ජවය සොයන්න.',
          0,
          5,
          0.5,
          1,
          'W',
          2,
          'Power is work per unit time. For A, P = 4 J ÷ 2 s = 2 W.~ජවය යනු ඒකක කාලයකදී කරන කාර්යයයි. A සඳහා P = 4 J ÷ 2 s = 2 W යි.',
        ),
        race(
          set(
            'Motor B~B මෝටරය',
            'Set B to lift at 0.2 m/s. How long should it take to travel 0.8 m?~B හි එසවීමේ වේගය 0.2 m/s වන සේ කාලය සකසන්න. 0.8 m යාමට කොපමණ කාලයක් අවශ්‍යද?',
            1,
            6,
            1,
            2,
            's',
            4,
            'Time = distance ÷ speed = 0.8 ÷ 0.2 = 4 s. Both motors finish at the same height.~කාලය = දුර ÷ වේගය = 0.8 ÷ 0.2 = 4 s යි. අවසානයේ දෙකම එකම උසකයි.',
          ),
        ),
        set(
          'Power of B~B හි ජවය',
          'B also does 4 J of useful work, but takes 4 s. Set its average useful power.~B ද 4 J ප්‍රයෝජනවත් කාර්යයක් කරයි. ඒ සඳහා තත්පර 4 ක් ගත වේ. එහි සාමාන්‍ය ප්‍රයෝජනවත් ජවය සකසන්න.',
          0,
          5,
          0.5,
          3,
          'W',
          1,
          'B delivers 4 ÷ 4 = 1 W. The same work takes twice as long, so B delivers half the power of A.~B හි ජවය 4 ÷ 4 = 1 W යි. එකම කාර්යය කිරීමට දෙගුණයක් කාලය ගන්නා නිසා B හි ජවය A හි ජවයෙන් අඩකි.',
        ),
        set(
          'Efficiency~කාර්යක්ෂමතාව',
          'A motor uses 20 J of electrical energy to lift the book. What percentage becomes the 4 J of useful output?~පොත එසවීමට මෝටරයක් 20 J විද්‍යුත් ශක්තියක් භාවිත කරයි. ප්‍රයෝජනවත් ප්‍රතිදානය වන 4 J එයින් කොපමණ ප්‍රතිශතයක්ද?',
          0,
          100,
          5,
          50,
          '%',
          20,
          'Efficiency = useful output ÷ input × 100%. Here 4 ÷ 20 × 100% = 20%.~කාර්යක්ෂමතාව = ප්‍රයෝජනවත් ප්‍රතිදානය ÷ ආදානය × 100%. මෙහි 4 ÷ 20 × 100% = 20% යි.',
        ),
      ],
      [0, 3, 4],
    ),
    bookDrop: lesson(
      jobs[2].name,
      'Watch the book fall from rest in slow motion. The two bars show how its 4 J shifts from gravitational potential energy to kinetic energy. Ignore air resistance and use g = 10 m/s².~නිශ්චල පොත වැටෙන අයුරු මන්ද චලනයෙන් බලමු. ගුරුත්ව විභව ශක්තිය වූ 4 J චාලක ශක්තිය බවට හැරෙන අයුරු තීරු දෙකෙන් බලන්න. වායු ප්‍රතිරෝධය නොසලකා g = 10 m/s² ගන්න.',
      [
        set(
          'Release height~අතහරින උස',
          'Choose the height above the pad that gives the 0.5 kg book 4 J of potential energy.~0.5 kg පොතට 4 J විභව ශක්තියක් ලැබෙන සේ පෑඩයට ඉහළින් උස සකසන්න.',
          0.1,
          1,
          0.05,
          0.4,
          'm',
          0.8,
          'Use Eₚ = mgh. A 5 N weight needs a height of 4 ÷ 5 = 0.8 m to store 4 J.~Eₚ = mgh යොදන්න. බර 5 N නිසා 4 J විභව ශක්තියක් ලැබීමට උස 4 ÷ 5 = 0.8 m විය යුතුයි.',
        ),
        replay(
          set(
            'Pause the fall~වැටීම නවතමු',
            'Move through the fall from 0.8 m. Set the distance fallen so the two energy bars are equal.~0.8 m උසකින් වැටෙන පොතේ ශක්ති තීරු සමාන වන සේ වැටුණු දුර සකසන්න.',
            0,
            0.8,
            0.05,
            0.15,
            'm',
            0.4,
            'Halfway down, half the original potential energy remains. The other half has become kinetic energy.~දුරින් අඩක් වැටුණු විට මුල් විභව ශක්තියෙන් අඩක් ඉතිරි වේ. අනෙක් අඩ චාලක ශක්තිය බවට පත් වී ඇත.',
          ),
        ),
        set(
          'Halfway down~අතරමැදදී',
          'The book has fallen 0.4 m. Calculate its kinetic energy using the drop in potential energy.~පොත 0.4 m වැටී ඇත. විභව ශක්තියේ අඩුවීමෙන් චාලක ශක්තිය සොයන්න.',
          0,
          5,
          0.5,
          0,
          'J',
          2,
          'The loss of potential energy is mgΔh = 0.5 × 10 × 0.4 = 2 J. All 2 J becomes kinetic energy.~විභව ශක්තියේ අඩුවීම mgΔh = 0.5 × 10 × 0.4 = 2 J යි. එම 2 J ම චාලක ශක්තිය බවට පත් වේ.',
        ),
        replay(
          pick(
            'Just before impact~ගැටීමට මොහොතකට පෙර',
            'Take the pad as zero height. Just before contact, what is the kinetic energy of the book?~පෑඩයේ උස ශූන්‍ය ලෙස ගන්න. ගැටීමට මොහොතකට පෙර පොතේ චාලක ශක්තිය කීයද?',
            ['0 J', '2 J', '4 J'],
            2,
            'The book has lost all 4 J of its initial potential energy. Before contact the full 4 J is kinetic.~මුල් විභව ශක්තිය වූ 4 J ම අඩු වී ඇත. ගැටීමට පෙර එම 4 J ම චාලක ශක්තියයි.',
          ),
        ),
        replay(
          set(
            'Final speed~අවසන් වේගය',
            'Use ½mv² = 4 J to find the speed just before the 0.5 kg book reaches the pad.~0.5 kg පොත පෑඩයට ළඟා වීමට මොහොතකට පෙර වේගය ½mv² = 4 J ඇසුරින් සොයන්න.',
            0,
            8,
            0.5,
            1,
            'm/s',
            4,
            '½ × 0.5 × v² = 4 gives v² = 16. Take the positive square root for speed, 4 m/s.~½ × 0.5 × v² = 4 නිසා v² = 16 යි. වේගය සඳහා ධන වර්ග මූලය ගත් විට 4 m/s ලැබේ.',
          ),
        ),
      ],
      [0, 1, 3],
    ),
  };
}
