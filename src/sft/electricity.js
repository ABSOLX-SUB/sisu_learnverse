import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'ohmBench',
    name: 'Measure current and resistance~ධාරාව හා ප්‍රතිරෝධය මනිමු',
    check: {
      prompt:
        'Double the length and diameter of a wire. Material and temperature stay fixed. What is the new resistance?~ද්‍රව්‍යය හා උෂ්ණත්වය නියතව තබා කම්බියේ දිග හා විෂ්කම්භය දෙගුණ කළ විට නව ප්‍රතිරෝධය කීයද?',
      options: ['R/2', '2R', '4R'],
      reason:
        'The area grows fourfold. In R = ρL/A the new factor is 2/4 = ½.~හරස්කඩ වර්ගඵලය හතර ගුණයක් වේ. R = ρL/A අනුව නව ගුණකය 2/4 = ½ යි.',
    },
  },
  {
    id: 'splitCurrent',
    name: 'Trace a parallel circuit~සමාන්තර පරිපථයක ධාරාව සොයමු',
    check: {
      prompt:
        'Disconnect the load from the 6 V cell. What is its terminal voltage now?~6 V කෝෂයෙන් භාරය විසන්ධි කළ විට අග්‍ර අතර වෝල්ටීයතාව කීයද?',
      options: ['6 V', '4 V', '0 V'],
      reason:
        'No current flows, so the internal voltage drop Ir is zero. The terminal voltage equals the emf.~ධාරාව නොගලන නිසා අභ්‍යන්තර විභව බැස්ම Ir ශූන්‍යයි. අග්‍ර අතර වෝල්ටීයතාව විද්‍යුත්ගාමක බලයට සමානයි.',
    },
  },
  {
    id: 'energyBill',
    name: 'Compare appliance energy use~උපකරණවල ශක්ති වැය සසඳමු',
    check: {
      prompt:
        'A 10 Ω resistor carries 2 A for 30 s. How much heat is produced?~10 Ω ප්‍රතිරෝධකයක් හරහා 2 A ධාරාවක් 30 s ගලයි. ජනනය වන තාපය කීයද?',
      options: ['1,200 J', '600 J', '40 J'],
      reason:
        'Power is I²R = 40 W. Multiply by 30 s to get 1,200 J.~ජවය I²R = 40 W යි. තත්පර 30 න් ගුණ කළ විට 1,200 J ලැබේ.',
    },
  },
  {
    id: 'magneticDrive',
    name: 'Explore motors and generators~මෝටර හා ජනක අධ්‍යයනය කරමු',
    check: {
      prompt:
        'What keeps the torque in the same direction in a simple DC motor?~සරල DC මෝටරයක ඝූර්ණය එකම දිශාවට පවත්වා ගන්නේ කෙසේද?',
      options: [
        'Reverse coil current each half-turn~සෑම අර්ධ වටයකදීම දඟරයේ ධාරාව හරවයි',
        'Reverse the field once per turn~වටයකට වරක් ක්ෂේත්‍රය හරවයි',
        'Keep the coil stationary~දඟරය නිශ්චලව තබයි',
      ],
      reason:
        'The split ring swaps contacts every half-turn. Each side changes force direction as it crosses to the other side.~දෙබෙදුම් වළල්ල සෑම අර්ධ වටයකදීම සම්බන්ධතා මාරු කරයි. දඟරයේ එක් එක් පැත්ත මාරු වන විට එහි බලයේ දිශාවත් මාරු වේ.',
    },
  },
  {
    id: 'turnsRatio',
    name: 'Change transformer turns~පරිණාමකයේ පොට ගණන වෙනස් කරමු',
    check: {
      prompt:
        'A real transformer delivers 12 W from a 15 W input. Find its efficiency.~සැබෑ පරිණාමකයක ආදානය 15 W හා ප්‍රතිදානය 12 W නම් කාර්යක්ෂමතාව කීයද?',
      options: ['80%', '125%', '20%'],
      reason:
        'Divide useful output by input. 12/15 × 100 = 80%. The other 3 W is lost.~ප්‍රයෝජනවත් ප්‍රතිදානය ආදානයෙන් බෙදන්න. 12/15 × 100 = 80% යි. හානිය 3 W යි.',
    },
  },
].map((j, i) => ({
  ...j,
  code: String(i + 26),
  page: i + 29,
  topic: i < 3 ? '9.1' : '9.2',
  zone: 0,
  grade: 12,
}));

export function electricityCourse(t) {
  const { lesson, pick, set } = lessonTools((en, si = en) => t(en, si));
  function lab(i, intro, steps, frames = [0, 2, 4]) {
    return lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({
        ...q,
        replay: t('Replay', 'නැවත බලන්න'),
        animateAnswer: true,
        animateInput: i === 3,
        stopOnInput: true,
      })),
      frames,
    );
  }
  return {
    ohmBench: lab(
      0,
      'Follow the moving dots to trace conventional current. Change the supply voltage and plot voltage against current at a fixed temperature.~තිත් ගමන් කරන දිශාවෙන් සම්මත ධාරාවේ දිශාව බලන්න. උෂ්ණත්වය නියතව තබා සැපයුම් වෝල්ටීයතාව වෙනස් කර ධාරාවට එරෙහිව වෝල්ටීයතාව ප්‍රස්තාරගත කරන්න.',
      [
        pick(
          'Meter connections~මීටර සම්බන්ධය',
          'How should the meters measure the current through the resistor and the voltage across it?~ප්‍රතිරෝධකය හරහා ධාරාව හා එහි දෙකෙළවර විභව අන්තරය මැනීමට මීටර සම්බන්ධ කරන්නේ කෙසේද?',
          [
            'A in series, V in parallel~A ශ්‍රේණිගතව හා V සමාන්තරව',
            'Both in series~දෙකම ශ්‍රේණිගතව',
            'Both in parallel~දෙකම සමාන්තරව',
          ],
          0,
          'The ammeter shares the current path. The voltmeter compares the two ends of the resistor.~ඇමීටරය හරහා ප්‍රතිරෝධකයේ ධාරාවම ගලයි. වෝල්ට්මීටරය ප්‍රතිරෝධකයේ දෙකෙළවර විභව සසඳයි.',
        ),
        set(
          'First reading~පළමු පාඨාංකය',
          'Adjust the supply until the ammeter reads 10 mA.~ඇමීටරය 10 mA පෙන්වන තෙක් සැපයුම සකසන්න.',
          0,
          3,
          0.5,
          0,
          'V',
          1,
          'At 1 V the reading is 10 mA. Divide by 1,000 to get 0.010 A.~1 V දී පාඨාංකය 10 mA යි. 1,000 න් බෙදූ විට 0.010 A ලැබේ.',
        ),
        set(
          'Second reading~දෙවන පාඨාංකය',
          'Double the current from 10 mA to 20 mA. Find the required voltage.~ධාරාව 10 mA සිට 20 mA දක්වා දෙගුණ කිරීමට අවශ්‍ය වෝල්ටීයතාව සොයන්න.',
          0,
          3,
          0.5,
          1,
          'V',
          2,
          'At constant resistance, doubling the voltage to 2 V doubles the current to 20 mA.~ප්‍රතිරෝධය නියත බැවින් වෝල්ටීයතාව 2 V දක්වා දෙගුණ කළ විට ධාරාවත් 20 mA දක්වා දෙගුණ වේ.',
        ),
        set(
          'Third reading~තෙවන පාඨාංකය',
          'Set the supply for a current of 0.030 A.~0.030 A ධාරාවක් සඳහා සැපයුම සකසන්න.',
          0,
          3,
          0.5,
          2,
          'V',
          3,
          '0.030 A is 30 mA. At 3 V the point lies on the same straight line.~0.030 A යනු 30 mA යි. 3 V දී ලක්ෂ්‍යය එම සරල රේඛාව මතම පිහිටයි.',
        ),
        pick(
          'Graph slope~ප්‍රස්තාරයේ අනුක්‍රමණය',
          'Use the readings at 1 V and 3 V. What resistance does the slope ΔV/ΔI give in ohms?~1 V හා 3 V පාඨාංක භාවිත කරන්න. ΔV/ΔI අනුක්‍රමණයෙන් ලැබෙන ප්‍රතිරෝධය ඕම් කීයද?',
          ['0.1 Ω', '100 Ω', '10 Ω'],
          1,
          'The rise is 2 V and the current change is 20 mA = 0.020 A. R = 2/0.020 = 100 Ω.~වෝල්ටීයතා වෙනස 2 V හා ධාරා වෙනස 20 mA = 0.020 A යි. එනිසා R = 2/0.020 = 100 Ω.',
        ),
      ],
      [1, 2, 4],
    ),
    splitCurrent: lab(
      1,
      'A 6 V cell feeds 6 Ω and 3 Ω branches. Change the internal resistance and follow the current as it splits and rejoins.~6 V කෝෂයකට 6 Ω හා 3 Ω ශාඛා සම්බන්ධයි. අභ්‍යන්තර ප්‍රතිරෝධය වෙනස් කර ධාරාව බෙදී නැවත එකතු වන අයුරු බලන්න.',
      [
        pick(
          'Parallel load~සමාන්තර භාරය',
          'Find the combined external resistance of the two branches.~ශාඛා දෙකේ සමක බාහිර ප්‍රතිරෝධය කීයද?',
          ['9 Ω', '3 Ω', '2 Ω'],
          2,
          'Both branches share the same terminals. 1/R = 1/6 + 1/3 = 1/2, so R = 2 Ω.~ශාඛා දෙකම එකම අග්‍ර යුගලයට සම්බන්ධයි. 1/R = 1/6 + 1/3 = 1/2 නිසා R = 2 Ω.',
        ),
        set(
          'Internal resistance~අභ්‍යන්තර ප්‍රතිරෝධය',
          'Adjust the internal resistance r until the total current is 2 A.~මුළු ධාරාව 2 A වන තෙක් අභ්‍යන්තර ප්‍රතිරෝධය r සකසන්න.',
          0,
          4,
          0.5,
          0,
          'Ω',
          1,
          'Total resistance must be 6/2 = 3 Ω. The load accounts for 2 Ω, leaving 1 Ω inside the cell.~මුළු ප්‍රතිරෝධය 6/2 = 3 Ω විය යුතුයි. භාරයට 2 Ω නිසා කෝෂය තුළ 1 Ω ඉතිරි වේ.',
        ),
        pick(
          'Terminal voltage~අග්‍ර වෝල්ටීයතාව',
          'With 2 A flowing through r = 1 Ω, what voltage appears across each branch?~r = 1 Ω හරහා 2 A ගලන විට එක් එක් ශාඛාව දෙකෙළවර වෝල්ටීයතාව කීයද?',
          ['4 V', '6 V', '2 V'],
          0,
          'Subtract the internal drop Ir = 2 V from the emf. Both branches receive 6 − 2 = 4 V.~අභ්‍යන්තර විභව බැස්ම Ir = 2 V අඩු කරන්න. ශාඛා දෙකටම 6 − 2 = 4 V ලැබේ.',
        ),
        pick(
          'Branch currents~ශාඛා ධාරා',
          'At 4 V, which branch carries more current?~4 V දී වැඩි ධාරාවක් ගලන්නේ කුමන ශාඛාවේද?',
          ['6 Ω', '3 Ω', 'Equal currents~ධාරා සමානයි'],
          1,
          'The 3 Ω branch carries 4/3 A and the 6 Ω branch carries 2/3 A. They add to 2 A at the junction.~3 Ω ශාඛාවේ 4/3 A හා 6 Ω ශාඛාවේ 2/3 A ගලයි. සන්ධියේ එකතුව 2 A යි.',
        ),
        set(
          'Load test~භාර පරීක්ෂාව',
          'Raise r until the terminal voltage falls to 3 V.~අග්‍ර වෝල්ටීයතාව 3 V වන තෙක් r වැඩි කරන්න.',
          0,
          4,
          0.5,
          1,
          'Ω',
          2,
          'The load and cell each drop 3 V at the same total current. Their resistances are equal at 2 Ω.~භාරයේ හා කෝෂය තුළ එකම මුළු ධාරාවට 3 V බැගින් වැටේ. දෙකේම ප්‍රතිරෝධය 2 Ω යි.',
        ),
      ],
      [0, 1, 3],
    ),
    energyBill: lab(
      2,
      'Compare a 60 W lamp with a 1,000 W heater. The bars show accumulated energy, so watch both power and time.~60 W පහනක් හා 1,000 W තාපකයක් සසඳමු. තීරුවලින් මුළු ශක්ති වැය පෙන්වන නිසා ජවය හා කාලය දෙකම බලන්න.',
      [
        pick(
          'Power label~ජව ලේබලය',
          'Convert the 60 W lamp rating to kilowatts.~පහනේ 60 W ජවය කිලෝවොට්වලට හරවන්න.',
          ['0.6 kW', '0.060 kW', '6 kW'],
          1,
          'One kilowatt is 1,000 W. Divide 60 by 1,000 to get 0.060 kW.~කිලෝවොට් එකක් 1,000 W යි. 60 අගය 1,000 න් බෙදූ විට 0.060 kW ලැබේ.',
        ),
        set(
          'Lamp timer~පහනේ කාලය',
          'Run the lamp until it uses 0.30 kWh.~0.30 kWh වැය වන තෙක් පහන දල්වන්න.',
          0,
          6,
          0.5,
          1,
          'h',
          5,
          'Energy equals power times time. 0.060 kW × 5 h = 0.30 kWh.~ශක්තිය ජවය හා කාලයෙහි ගුණිතයයි. 0.060 kW × 5 h = 0.30 kWh.',
        ),
        set(
          'Heater timer~තාපකයේ කාලය',
          'Set the 1 kW heater to use 0.20 kWh. The dial is in minutes.~1 kW තාපකයට 0.20 kWh වැය වන කාලය මිනිත්තුවලින් සකසන්න.',
          0,
          24,
          1,
          6,
          'min',
          12,
          'At 1 kW the heater needs 0.20 h. Multiply by 60 to get 12 minutes.~1 kW තාපකයට පැය 0.20 ක් අවශ්‍යයි. 60 න් ගුණ කළ විට මිනිත්තු 12 යි.',
        ),
        pick(
          'Compare totals~මුළු ශක්තිය සසඳමු',
          'Which uses more energy, the lamp in 5 hours or the heater in 12 minutes?~පැය 5 ක් දැල්වූ පහන හා මිනිත්තු 12 ක් ක්‍රියා කළ තාපකය අතරින් වැඩි ශක්තියක් වැය කළේ කුමක්ද?',
          ['Lamp~පහන', 'Heater~තාපකය', 'Both the same~දෙකම සමානයි'],
          0,
          'The lamp uses 0.30 kWh and the heater 0.20 kWh. The longer run outweighs the lower power.~පහනට 0.30 kWh හා තාපකයට 0.20 kWh වැය වේ. පහනේ ජවය අඩු වුවත් කාලය වැඩියි.',
        ),
        set(
          'Match energy~ශක්ති වැය සම කරමු',
          'How many minutes of heating match the lamp’s five-hour energy use?~පහනේ පැය පහක ශක්ති වැයට සමාන වීමට තාපකය මිනිත්තු කීයක් ක්‍රියා කළ යුතුද?',
          0,
          24,
          1,
          12,
          'min',
          18,
          'The heater uses 0.30 kWh in 0.30 h, or 18 minutes. Both bars now match.~තාපකය පැය 0.30 කදී එනම් මිනිත්තු 18 කදී 0.30 kWh වැය කරයි. තීරු දෙක දැන් සමානයි.',
        ),
      ],
      [1, 2, 3],
    ),
    magneticDrive: lab(
      3,
      'Move a magnet relative to a coil and read the centre-zero meter. Then use a current to make a motor turn.~දඟරයට සාපේක්ෂව චුම්බකය ගෙන යමින් මැද බිංදුව ඇති මීටරය බලන්න. ඉන්පසු ධාරාවෙන් මෝටරය කරකවමු.',
      [
        set(
          'Magnet entering~චුම්බකය ඇතුළට',
          'Set the motion to +1 to move the red pole into the coil. Watch the needle during the pass.~රතු ධ්‍රැවය දඟරය තුළට යැවීමට චලිතය +1 ට සකසන්න. ගමන අතරතුර කටුව බලන්න.',
          -1,
          1,
          1,
          0,
          '',
          1,
          'In this connection the needle swings right as flux increases. It returns to zero when the magnet stops.~මෙම සම්බන්ධයේ ස්‍රාවය වැඩි වන විට කටුව දකුණට හැරේ. චුම්බකය නැවතුණු විට එය බිංදුවට එයි.',
        ),
        pick(
          'Stationary magnet~නිශ්චල චුම්බකය',
          'Hold the magnet still inside the coil. What does the meter show after it settles?~චුම්බකය දඟරය තුළ නිශ්චලව තැබූ විට මීටරය ස්ථාවර වූ පසු පෙන්වන්නේ කුමක්ද?',
          ['Right~දකුණට', 'Zero~බිංදුව', 'Left~වමට'],
          1,
          'A steady flux gives no induced emf. The rate of change of flux is zero.~ස්‍රාවය වෙනස් නොවන නිසා එහි වෙනස් වීමේ ශීඝ්‍රතාව ශූන්‍යයි. විද්‍යුත්ගාමක බලයක් ප්‍රේරණය නොවේ.',
        ),
        set(
          'Reverse the motion~චලිතය හරවමු',
          'Use −1, 0 or +1 to produce the opposite deflection to insertion.~ඇතුළට යැවූ විට ලැබුණු වික්ෂේපයට විරුද්ධ වික්ෂේපයක් ලබා ගැනීමට −1, 0 හෝ +1 තෝරන්න.',
          -1,
          1,
          1,
          1,
          '',
          -1,
          'Withdrawing the magnet reverses the flux change. The needle now swings left during motion.~චුම්බකය පිටතට ගත් විට ස්‍රාවය වෙනස් වන දිශාව මාරු වේ. චලිතයේදී කටුව වමට හැරේ.',
        ),
        set(
          'Motor force~මෝටරයේ බලය',
          'One 0.10 m side of the coil is perpendicular to a 0.20 T field. Set a positive current for a force of 0.06 N.~දඟරයේ 0.10 m පැත්තක් 0.20 T ක්ෂේත්‍රයට ලම්බයි. 0.06 N බලයක් සඳහා ධන ධාරාව සකසන්න.',
          -4,
          4,
          1,
          1,
          'A',
          3,
          'For a perpendicular wire F = BIL. Here 0.20 × 3 × 0.10 = 0.06 N on one side.~ලම්බ කම්බියකට F = BIL යි. මෙහි එක් පැත්තක බලය 0.20 × 3 × 0.10 = 0.06 N වේ.',
        ),
        set(
          'Reverse the motor~මෝටරය ආපසු හරවමු',
          'Reverse the drive from +3 A while keeping the same force magnitude.~බලයේ විශාලත්වය නොවෙනස්ව තබා +3 A ධාරාවේ දිශාව හරවන්න.',
          -4,
          4,
          1,
          3,
          'A',
          -3,
          'At −3 A the field stays fixed and each force reverses. The motor starts in the opposite direction.~−3 A දී ක්ෂේත්‍රය නොවෙනස්ව තිබියදී බල දෙකෙහි දිශා මාරු වේ. මෝටරය විරුද්ධ දිශාවට කැරකෙන්නට පටන් ගනී.',
        ),
      ],
      [0, 2, 3],
    ),
    turnsRatio: lab(
      4,
      'The primary has 600 turns and a 12 V AC supply. Each band represents 50 turns. Change the secondary winding and compare the voltages.~ප්‍රාථමිකයේ පොට 600 ක් හා 12 V AC සැපයුමක් ඇත. එක් පටියක් පොට 50 ක් පෙන්වයි. ද්විතීයික පොට ගණන වෙනස් කර වෝල්ටීයතා සසඳන්න.',
      [
        set(
          'Step down~වෝල්ටීයතාව අඩු කරමු',
          'Set the secondary turns to produce 3 V from the ideal transformer.~පරිපූර්ණ පරිණාමකයෙන් 3 V ලබා ගැනීමට ද්විතීයික පොට ගණන සකසන්න.',
          50,
          900,
          50,
          600,
          '',
          150,
          '3 V is a quarter of 12 V. Use one quarter of 600 turns, or 150 turns.~3 V යනු 12 V න් හතරෙන් එකකි. එනිසා පොට 600 න් හතරෙන් එකක් වන පොට 150 ක් අවශ්‍යයි.',
        ),
        set(
          'Half voltage~වෝල්ටීයතාවෙන් අඩක්',
          'Find the number of secondary turns needed for 6 V.~6 V ලබා ගැනීමට අවශ්‍ය ද්විතීයික පොට ගණන සොයන්න.',
          50,
          900,
          50,
          150,
          '',
          300,
          'Vs/Vp = Ns/Np. For half the voltage use half the turns, 300.~Vs/Vp = Ns/Np නිසා වෝල්ටීයතාවෙන් අඩකට පොට ගණනින් අඩක් එනම් 300 ක් යොදන්න.',
        ),
        set(
          'Equal windings~සමාන දඟර',
          'Match the output voltage to the 12 V input.~ප්‍රතිදාන වෝල්ටීයතාව 12 V ආදානයට සමාන කරන්න.',
          50,
          900,
          50,
          300,
          '',
          600,
          'With 600 turns on each side the turns ratio is 1 and the secondary voltage is 12 V.~දෙපසම පොට 600 බැගින් ඇති විට අනුපාතය 1 යි. ද්විතීයික වෝල්ටීයතාව 12 V යි.',
        ),
        pick(
          'Changing flux~වෙනස් වන ස්‍රාවය',
          'Why does the model use AC for continuous transformer action?~පරිණාමකය අඛණ්ඩව ක්‍රියා කිරීමට ආකෘතියේ AC භාවිත කරන්නේ ඇයි?',
          [
            'It changes the core flux~හරයේ ස්‍රාවය වෙනස් කරයි',
            'It adds turns~පොට ගණන වැඩි කරයි',
            'It removes all losses~සියලු හානි නැති කරයි',
          ],
          0,
          'Changing flux induces voltage in the secondary. A steady DC current produces constant flux after the transient.~වෙනස් වන ස්‍රාවය ද්විතීයිකයේ වෝල්ටීයතාවක් ප්‍රේරණය කරයි. මුල් වෙනසෙන් පසු ස්ථාවර DC ධාරාවකින් ඇති වන්නේ නියත ස්‍රාවයකි.',
        ),
        pick(
          'Ideal power~පරිපූර්ණ ජව හුවමාරුව',
          'The secondary delivers 6 V at 2 A to a resistive load. What current does the ideal 12 V primary draw?~ද්විතීයිකය ප්‍රතිරෝධී භාරයකට 6 V දී 2 A සපයයි. පරිපූර්ණ 12 V ප්‍රාථමිකයේ ධාරාව කීයද?',
          ['4 A', '2 A', '1 A'],
          2,
          'The output is 6 × 2 = 12 W. An ideal transformer draws the same power, so Ip = 12/12 = 1 A.~ප්‍රතිදානය 6 × 2 = 12 W යි. පරිපූර්ණ පරිණාමකයේ ආදාන ජවයත් එයම නිසා Ip = 12/12 = 1 A.',
        ),
      ],
      [0, 1, 2],
    ),
  };
}
