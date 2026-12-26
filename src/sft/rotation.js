import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'wheelTimer',
    name: 'Time a spinning wheel~රෝදයේ වට කාලය මනිමු',
    check: {
      prompt:
        'A wheel turns at 600 rpm. What is its frequency?~රෝදයක් මිනිත්තුවට වට 600 ක් භ්‍රමණය වේ. සංඛ්‍යාතය කීයද?',
      options: ['10 Hz', '600 Hz', '60 Hz'],
      reason:
        'Divide turns per minute by 60 seconds. The wheel makes 10 turns each second.~මිනිත්තුවේ වට ගණන තත්පර 60 න් බෙදන්න. තත්පරයකට වට 10 කි.',
    },
  },
  {
    id: 'slidingMasses',
    name: 'Move the weights~ස්කන්ධවල පිහිටීම වෙනස් කරමු',
    check: {
      prompt:
        'Which change doubles the moment of inertia of this pair?~මෙම යුගලයේ අවස්ථිති ඝූර්ණය දෙගුණ වන්නේ කෙසේද?',
      options: [
        'Double both masses at fixed radius~අරය එලෙසම තබා ස්කන්ධ දෙකම දෙගුණ කරන්න',
        'Double both radii~අරය දෙගුණ කරන්න',
        'Halve both radii~අරය අඩක් කරන්න',
      ],
      reason:
        'In I = 2mr², mass enters once. Doubling m doubles I, while doubling r multiplies I by four.~I = 2mr² හි m දෙගුණ කළ විට I දෙගුණ වේ. r දෙගුණ කළ විට I හතර ගුණයක් වේ.',
    },
  },
  {
    id: 'flywheelDrive',
    name: 'Power a flywheel~ජව රෝදයක් කරකවමු',
    check: {
      prompt:
        'The wheel gains 16 J while friction dissipates 3 J. How much work does the motor do?~රෝදයට 16 J ලැබෙන අතර ඝර්ෂණයෙන් 3 J හානි වේ. මෝටරය කළ කාර්යය කීයද?',
      options: ['19 J', '13 J', '16 J'],
      reason:
        'The motor supplies both the stored energy and the loss. W = 16 + 3 = 19 J.~මෝටරය ගබඩා වන ශක්තියත් හානි වන ශක්තියත් සපයයි. W = 16 + 3 = 19 J.',
    },
  },
].map((j, i) => ({
  ...j,
  code: ['24', '25A', '25B'][i],
  page: i === 0 ? 27 : 28,
  topic: i === 0 ? '8.1' : '8.2',
  zone: 0,
  grade: 12,
}));

export function rotationCourse(t) {
  const { lesson, pick, set } = lessonTools((en, si = en) => t(en, si));
  const motion = (steps) =>
    steps.map((q) => ({
      ...q,
      replay: t('Replay motion', 'චලිතය නැවත බලන්න'),
      animateAnswer: true,
      stopOnInput: true,
    }));
  return {
    wheelTimer: lesson(
      jobs[0].name,
      'Follow the gold mark at the rim and the red mark halfway out. Use the simulated timer to measure ten turns.~දාරයේ රන් පැහැති ලකුණ හා අරය මැද රතු ලකුණ නිරීක්ෂණය කරන්න. කාලමාපකයෙන් වට දහයක කාලය මනින්න.',
      motion([
        pick(
          'Two paths~වෘත්ත පථ දෙක',
          'In one turn, how far does the gold mark travel compared with the red mark?~එක් වටයකදී රන් ලකුණ ගමන් කරන දුර රතු ලකුණේ දුරට සාපේක්ෂව කොපමණද?',
          ['Twice as far~දෙගුණයක්', 'The same distance~එකම දුරක්', 'Half as far~අඩක්'],
          0,
          'Both turn through 2π radians. The rim has twice the radius, so its path 2πr is twice as long.~ලකුණු දෙකම රේඩියන 2π ක් හැරේ. දාරයේ අරය දෙගුණයක් නිසා එහි 2πr පථයේ දිගත් දෙගුණයකි.',
        ),
        set(
          'Count turns~වට ගණිමු',
          'Slide the timer until the gold mark completes exactly 10 turns. Each light counts one full turn.~රන් ලකුණ හරියටම වට 10 ක් සම්පූර්ණ කරන තෙක් කාලය සකසන්න. එක් පහනක් දැල්වෙන්නේ එක් වටයකටයි.',
          0,
          6,
          0.1,
          1,
          's',
          5,
          'The tenth light comes on at 5 s. Timing several turns makes a small timing error less significant.~දසවැනි පහන දැල්වෙන්නේ 5 s දීයි. වට කිහිපයක් එකවර මැනීමෙන් කුඩා කාල දෝෂයක බලපෑම අඩු වේ.',
        ),
        pick(
          'Frequency~සංඛ්‍යාතය',
          'The wheel made 10 turns in 5 s. How many turns does it make per second?~රෝදය 5 s තුළ වට 10 ක් ගියේය. තත්පරයකට වට කීයද?',
          ['0.5 Hz', '5 Hz', '2 Hz'],
          2,
          'Divide the turn count by elapsed time. f = 10 ÷ 5 = 2 Hz.~වට ගණන ගත වූ කාලයෙන් බෙදන්න. f = 10 ÷ 5 = 2 Hz.',
        ),
        set(
          'Period~ආවර්ත කාලය',
          'Set the timer for exactly one turn at 2 Hz.~2 Hz දී එක් වටයකට ගත වන කාලය සකසන්න.',
          0,
          1.5,
          0.1,
          0.2,
          's',
          0.5,
          'Two turns take a second, so one takes T = 1/f = 0.5 s.~වට දෙකකට තත්පරයක් ගත වේ. එක් වටයකට T = 1/f = 0.5 s.',
        ),
        pick(
          'Angular speed~කෝණික වේගය',
          'What angular speed do both marks share at 2 Hz?~2 Hz දී ලකුණු දෙකටම පොදු කෝණික වේගය කීයද?',
          ['2π rad/s', '4π rad/s', '8π rad/s'],
          1,
          'One turn spans 2π radians. At two turns per second, ω = 2πf = 4π rad/s for both marks.~එක් වටයක් රේඩියන 2π කි. තත්පරයට වට දෙකක් නිසා ලකුණු දෙකටම ω = 2πf = 4π rad/s.',
        ),
      ]),
      [0, 2, 4],
    ),
    slidingMasses: lesson(
      jobs[1].name,
      'Slide two 0.10 kg weights along a light bar. Ignore the mass of the bar and hub. Compare starts under the same torque.~සැහැල්ලු දණ්ඩ මත 0.10 kg බැගින් වූ ස්කන්ධ දෙක ගෙන යන්න. දණ්ඩේ හා මධ්‍ය කොටසේ ස්කන්ධ නොසලකා එකම ඝූර්ණය යටතේ චලිතය සසඳන්න.',
      motion([
        set(
          'Inner position~ඇතුළත පිහිටීම',
          'Place each weight 10 cm from the axis. Set the radius in metres.~එක් එක් ස්කන්ධය අක්ෂයෙන් 10 cm දුරින් තබන්න. අරය මීටරවලින් සකසන්න.',
          0.08,
          0.2,
          0.01,
          0.16,
          'm',
          0.1,
          'Measure from the axis to one weight. 10 cm ÷ 100 = 0.10 m.~අක්ෂයේ සිට එක් ස්කන්ධයක් දක්වා දුර මනින්න. 10 cm ÷ 100 = 0.10 m.',
        ),
        pick(
          'Moment of inertia~අවස්ථිති ඝූර්ණය',
          'Each mass is 0.10 kg at r = 0.10 m. Find I = Σmr² for the pair.~එක් එක් ස්කන්ධය 0.10 kg වන අතර r = 0.10 m වේ. යුගලය සඳහා I = Σmr² සොයන්න.',
          ['0.001 kg·m²', '0.002 kg·m²', '0.020 kg·m²'],
          1,
          'Each weight contributes 0.10 × 0.10² = 0.001 kg·m². Add both to get 0.002 kg·m².~එක් ස්කන්ධයක දායකත්වය 0.10 × 0.10² = 0.001 kg·m² යි. දෙකේ එකතුව 0.002 kg·m² යි.',
        ),
        set(
          'Outer position~පිටත පිහිටීම',
          'Double each radius from 0.10 m. Watch how far the bar turns in the first second under the same torque.~0.10 m වූ අරය දෙගුණ කරන්න. එකම ඝූර්ණය යටතේ මුල් තත්පරයේ දණ්ඩ හැරෙන කෝණය බලන්න.',
          0.08,
          0.2,
          0.01,
          0.1,
          'm',
          0.2,
          'At 0.20 m the pair resists a change in speed more strongly. From rest the bar sweeps a smaller angle.~0.20 m දී කෝණික වේගය වෙනස් කිරීමට ඇති ප්‍රතිරෝධය වැඩියි. නිශ්චලතාවෙන් ඇරඹූ දණ්ඩ හැරෙන කෝණය අඩුයි.',
        ),
        pick(
          'Square the radius~අරයේ වර්ගය',
          'At r = 0.20 m, what is the new I for two 0.10 kg masses?~r = 0.20 m විට 0.10 kg බැගින් වූ ස්කන්ධ දෙකේ නව I අගය කීයද?',
          ['0.008 kg·m²', '0.004 kg·m²', '0.002 kg·m²'],
          0,
          'I = 2 × 0.10 × 0.20² = 0.008 kg·m². Doubling r multiplies r² by four.~I = 2 × 0.10 × 0.20² = 0.008 kg·m². අරය දෙගුණ කළ විට එහි වර්ගය හතර ගුණයකි.',
        ),
        pick(
          'Compare starts~ත්වරණ සසඳමු',
          'With net torque fixed at 0.008 N·m, how does angular acceleration change when r doubles?~සම්ප්‍රයුක්ත ඝූර්ණය 0.008 N·m ලෙස තබා r දෙගුණ කළ විට කෝණික ත්වරණය වෙනස් වන්නේ කෙසේද?',
          ['It doubles~දෙගුණ වේ', 'It halves~අඩක් වේ', 'It falls to one quarter~හතරෙන් එකක් වේ'],
          2,
          'Use α = τ/I. As I rises from 0.002 to 0.008 kg·m², α falls from 4 to 1 rad/s².~α = τ/I භාවිත කරන්න. I අගය 0.002 සිට 0.008 kg·m² දක්වා වැඩි වන විට α අගය 4 සිට 1 rad/s² දක්වා අඩු වේ.',
        ),
      ]),
      [1, 2, 4],
    ),
    flywheelDrive: lesson(
      jobs[2].name,
      'Start a flywheel from rest. Track its speed, then adjust the drive torque to see how much energy it stores. I = 0.50 kg·m².~නිශ්චල ජව රෝදය කරකවන්න. වේගය නිරීක්ෂණය කර ඝූර්ණය වෙනස් කරන විට ගබඩා වන ශක්තිය බලන්න. I = 0.50 kg·m².',
      motion([
        set(
          'Run time~ගත වූ කාලය',
          'The speed rises by 2 rad/s every second. Run the motor until the wheel reaches 8 rad/s.~සෑම තත්පරයකම වේගය 2 rad/s කින් වැඩි වේ. 8 rad/s ලැබෙන තෙක් මෝටරය ධාවනය කරන්න.',
          0,
          6,
          0.5,
          1,
          's',
          4,
          'Starting from zero, the speed reaches 8 rad/s after 8 ÷ 2 = 4 s.~බිංදුවෙන් ඇරඹී 8 ÷ 2 = 4 s කදී වේගය 8 rad/s වේ.',
        ),
        pick(
          'Angular acceleration~කෝණික ත්වරණය',
          'Speed rises uniformly from 0 to 8 rad/s in 4 s. Find α.~4 s තුළ වේගය ඒකාකාරව 0 සිට 8 rad/s දක්වා වැඩි වේ. α සොයන්න.',
          ['32 rad/s²', '2 rad/s²', '0.5 rad/s²'],
          1,
          'The slope of the speed graph is α = Δω/Δt = (8 − 0)/4 = 2 rad/s².~වේග ප්‍රස්තාරයේ අනුක්‍රමණය α = Δω/Δt = (8 − 0)/4 = 2 rad/s² යි.',
        ),
        set(
          'Net torque~සම්ප්‍රයුක්ත ඝූර්ණය',
          'Set the net torque to produce α = 2 rad/s² with I = 0.50 kg·m².~I = 0.50 kg·m² විට α = 2 rad/s² ලැබෙන ලෙස සම්ප්‍රයුක්ත ඝූර්ණය සකසන්න.',
          0,
          2,
          0.25,
          0.5,
          'N·m',
          1,
          'Net torque τ = Iα = 0.50 × 2 = 1 N·m. This brings the wheel to 8 rad/s in 4 s.~සම්ප්‍රයුක්ත ඝූර්ණය τ = Iα = 0.50 × 2 = 1 N·m. එවිට 4 s තුළ වේගය 8 rad/s වේ.',
        ),
        pick(
          'Stored energy~ගබඩා වූ ශක්තිය',
          'At 8 rad/s, how much energy is stored? Use E = ½Iω² and I = 0.50 kg·m².~8 rad/s දී ගබඩා වූ ශක්තිය කීයද? E = ½Iω² හා I = 0.50 kg·m² භාවිත කරන්න.',
          ['4 J', '32 J', '16 J'],
          2,
          'Square the speed first. E = ½ × 0.50 × 64 = 16 J.~පළමුව වේගය වර්ග කරන්න. E = ½ × 0.50 × 64 = 16 J.',
        ),
        set(
          'Half speed~වේගයෙන් අඩක්',
          'Shorten the run to store just 4 J at the original acceleration of 2 rad/s².~මුල් ත්වරණය 2 rad/s² ලෙස තබා 4 J පමණක් ගබඩා වන ලෙස කාලය අඩු කරන්න.',
          0,
          4,
          0.5,
          4,
          's',
          2,
          'At 2 s the wheel reaches 4 rad/s. Halving speed leaves a quarter of the energy, 16 ÷ 4 = 4 J.~2 s දී වේගය 4 rad/s වේ. වේගය අඩක් වූ විට ඉතිරි වන්නේ ශක්තියෙන් හතරෙන් එකකි. 16 ÷ 4 = 4 J.',
        ),
      ]),
      [0, 2, 4],
    ),
  };
}
