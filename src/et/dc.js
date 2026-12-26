import { missions } from './course.js';
import { dial, tool, place } from './workshop.js';

// Sign refers to M1 relative to M2, observed from the marked shaft end.
const motor = [
  place(
    'Connect both motor leads on the unpowered simulator. / විදුලිය විසන්ධි කළ ආකෘතියේ මෝටරයේ අග්‍ර දෙකම සම්බන්ධ කරන්න.',
    2,
    'Tap each marked terminal once. / ලකුණු කළ එක් එක් අග්‍රය වරක් ඔබන්න.',
    'The winding needs a path in and a path back. One lead alone leaves an open circuit. / දඟරය හරහා ධාරාව යාමටත් ආපසු ඒමටත් මාර්ගයක් අවශ්‍යයි. එක් අග්‍රයක් පමණක් සම්බන්ධ කළ විට පරිපථය විවෘතයි.',
  ),
  {
    ...dial(
      'Set M1 to +3 V relative to M2 for the first run. / පළමු වටයට M2 ට සාපේක්ෂව M1 අගය +3 V කරන්න.',
      -3,
      3,
      3,
      3,
      'V',
      'Move right from zero. / ශුන්‍යයේ සිට දකුණට යන්න.',
      'Positive voltage makes M1 the positive terminal. This model turns clockwise when viewed from above. / ධන වෝල්ටීයතාවේදී M1 ධන අග්‍රයයි. ඉහළින් බැලූ විට මෙම ආකෘතිය දක්ෂිණාවර්තව කැරකේ.',
    ),
    start: 0,
  },
  tool(
    'What comes before changing direction? / භ්‍රමණ දිශාව මාරු කිරීමට පෙර කළ යුත්තේ කුමක්ද?',
    'Select centre off and wait for a stop / මැද අක්‍රිය පිහිටුම තෝරා නවතින තෙක් සිටීම|Turn the model around / ආකෘතිය අනෙක් පැත්තට හැරවීම|Raise the voltage / වෝල්ටීයතාව වැඩි කිරීම',
    'Keep the same viewing angle. / එකම පැත්තෙන් බලන්න.',
    'Centre off disconnects the supply. The rotor can stop before the torque changes direction. / මැද පිහිටුමෙන් සැපයුම විසන්ධි වේ. එවිට ව්‍යාවර්ත දිශාව මාරු වීමට පෙර භ්‍රමකයට නතර විය හැකිය.',
  ),
  {
    ...dial(
      'The rotor has stopped. Reverse the polarity at the same voltage magnitude. / භ්‍රමකය නතර වී ඇත. වෝල්ටීයතා විශාලත්වය එලෙසම තබා ධ්‍රැවීයතාව මාරු කරන්න.',
      -3,
      3,
      3,
      -3,
      'V',
      'Keep 3 and change its sign. / 3 එලෙසම තබා ලකුණ මාරු කරන්න.',
      'M1 must be 3 V below M2. Reversing armature current in the fixed field reverses torque. / M1 අගය M2 ට වඩා 3 V අඩු විය යුතුයි. නියත ක්ෂේත්‍රයේ ආමේචර ධාරාව ආපසු හැරීමෙන් ව්‍යාවර්ත දිශාව මාරු වේ.',
    ),
    start: 0,
  },
];
const meter = [
  tool(
    'Which specimen is ready for an ohms reading? / ප්‍රතිරෝධය මැනීමට සුදුසු නියැදිය කුමක්ද?',
    'Isolated resistor / වෙන් කළ ප්‍රතිරෝධකය|Powered branch / සැපයුම සහිත ශාඛාව|Resistor in a parallel network / සමාන්තර ජාලයක ප්‍රතිරෝධකය',
    'Look for a single current path. / එකම ධාරා මාර්ගයක් සොයන්න.',
    'The meter supplies its own test current. Other paths would change the reading. / මීටරයම පරීක්ෂණ ධාරාව සපයයි. වෙනත් මාර්ග තිබුණොත් පාඨාංකය වෙනස් වේ.',
  ),
  tool(
    'The ×100 range is selected. The probe tips touch. Where should the pointer sit? / ×100 පරාසයේ පරීක්ෂක තුඩු එකිනෙක ස්පර්ශ වේ. දර්ශකය තිබිය යුත්තේ කොතැනද?',
    '0 Ω · right / 0 Ω · දකුණ|∞ · left / ∞ · වම|Midscale / පරිමාණයේ මැද',
    'Touching tips have very little resistance. / ස්පර්ශ වන තුඩු අතර ප්‍රතිරෝධය ඉතා අඩුයි.',
    'Shorted probes pass the greatest test current, moving the pointer to zero ohms on the right. / තුඩු එක් කළ විට උපරිම පරීක්ෂණ ධාරාව ගලා දර්ශකය දකුණේ ශුන්‍යයට යයි.',
  ),
  place(
    'Place the two probes on opposite ends of the resistor. / ප්‍රතිරෝධකයේ දෙකෙළවරට තුඩු දෙක තබන්න.',
    2,
    'Use the two different contacts. / වෙනස් ස්පර්ශ ලක්ෂ්‍ය දෙක භාවිත කරන්න.',
    'The test current must travel through the resistor between the probes. / තුඩු දෙක අතරින් පරීක්ෂණ ධාරාව ප්‍රතිරෝධකය හරහා යා යුතුය.',
  ),
  dial(
    'The pointer shows 47 on ×100. Enter the resistance in kΩ. / ×100 පරාසයේ පාඨාංකය 47 යි. ප්‍රතිරෝධය kΩ වලින් දක්වන්න.',
    0,
    10,
    0.1,
    4.7,
    'kΩ',
    'Multiply first, then convert Ω to kΩ. / පළමුව ගුණ කර පසුව Ω සිට kΩ වෙත හරවන්න.',
    '47 × 100 = 4,700 Ω. Each kΩ is 1,000 Ω, so 4,700 ÷ 1,000 = 4.7 kΩ. / 47 × 100 = 4,700 Ω. 1 kΩ යනු 1,000 Ω නිසා 4,700 ÷ 1,000 = 4.7 kΩ වේ.',
  ),
];
const led = [
  tool(
    'A red LED drops 2 V on a 5 V supply. What remains across its series resistor? / 5 V සැපයුමක රතු LED එකේ විභව බැස්ම 2 V යි. ශ්‍රේණි ප්‍රතිරෝධකයේ විභව බැස්ම කීයද?',
    '3 V|5 V|7 V',
    'Follow the drops around the loop. / පුඩුවේ විභව බැස්ම සලකන්න.',
    'The drops add up to the supply. Subtract the LED drop to get 5 − 2 = 3 V. / විභව බැස්මවල එකතුව සැපයුමට සමානයි. LED බැස්ම අඩු කළ විට 5 − 2 = 3 V වේ.',
  ),
  dial(
    'Adjust the simulated series resistor for 10 mA with 3 V across it. / 3 V විභව බැස්මකදී 10 mA ලැබීමට ශ්‍රේණි ප්‍රතිරෝධය සකසන්න.',
    100,
    600,
    50,
    300,
    'Ω',
    '10 mA is 0.010 A. Use R = V ÷ I. / 10 mA යනු 0.010 A වේ. R = V ÷ I යොදන්න.',
    '3 V ÷ 0.010 A = 300 Ω. A smaller resistance lets more current through. / 3 V ÷ 0.010 A = 300 Ω. ප්‍රතිරෝධය අඩු වන විට ධාරාව වැඩි වේ.',
  ),
  tool(
    'Where should the resistor go in the model? / ආකෘතියේ ප්‍රතිරෝධකය යෙදිය යුත්තේ කොතැනටද?',
    'In series with the LED / LED එක සමඟ ශ්‍රේණිගතව|Across the LED / LED එකට සමාන්තරව|Across the source / සැපයුමට සමාන්තරව',
    'Both components must carry 10 mA. / උපාංග දෙකෙන්ම 10 mA ගලා යා යුතුයි.',
    'Only a shared series path forces all LED current through the resistor. / LED ධාරාව සම්පූර්ණයෙන්ම ප්‍රතිරෝධකය හරහා යන්නේ පොදු ශ්‍රේණි මාර්ගයකදීයි.',
  ),
  dial(
    'Find the resistor power at 3 V and 10 mA. / 3 V හා 10 mA සඳහා ප්‍රතිරෝධකයේ ජවය සොයන්න.',
    0,
    60,
    5,
    30,
    'mW',
    'Use P = V × I. / P = V × I යොදන්න.',
    '3 V × 10 mA = 30 mW. The other 20 mW goes to the LED. / 3 V × 10 mA = 30 mW. ඉතිරි 20 mW ලැබෙන්නේ LED එකටයි.',
  ),
];

function fault(exam) {
  return [
    dial(
      'Four 100 Ω resistors in series, 6 V supply. Find the healthy current. / 100 Ω ප්‍රතිරෝධක හතරක් ශ්‍රේණිගතව 6 V සැපයුමකට සම්බන්ධයි. සාමාන්‍ය ධාරාව සොයන්න.',
      0,
      60,
      5,
      15,
      'mA',
      'Add all four resistances. / ප්‍රතිරෝධ හතරම එකතු කරන්න.',
      'R = 400 Ω. I = 6 ÷ 400 = 0.015 A, or 15 mA. / R = 400 Ω. I = 6 ÷ 400 = 0.015 A එනම් 15 mA වේ.',
    ),
    dial(
      exam
        ? 'Slide the probes from R1 to R4. Find the zero drop while current flows. / R1 සිට R4 දක්වා තුඩු ගෙන යන්න. ධාරාව ගලන විට විභව බැස්ම ශුන්‍ය වන ස්ථානය සොයන්න.'
        : 'Scan R1 to R4 with the probes. Find the full 6 V drop. / R1 සිට R4 දක්වා තුඩු ගෙන යන්න. 6 V සම්පූර්ණ බැස්ම ඇති ස්ථානය සොයන්න.',
      1,
      4,
      1,
      exam ? 2 : 3,
      '',
      'Check the voltage at each position. / එක් එක් ස්ථානයේ වෝල්ටීයතාව බලන්න.',
      exam
        ? 'R2 reads 0 V while the other three each drop 2 V. Together they account for all 6 V. / R2 හි 0 V යි. අනෙක් තුනේ 2 V බැගින් ඇති නිසා සම්පූර්ණ බැස්ම 6 V වේ.'
        : 'Only R3 reads 6 V. With no current, the three intact resistors each drop 0 V. / R3 පමණක් 6 V පෙන්වයි. ධාරාව ශුන්‍ය නිසා ඉතිරි ප්‍රතිරෝධක තුනේම විභව බැස්ම 0 V වේ.',
    ),
    exam
      ? tool(
          'R2 reads 0 V at 20 mA. Identify the simulated fault. / 20 mA ගලන විට R2 හි 0 V යි. දෝෂය හඳුනාගන්න.',
          'Short across R2 / R2 දෙකෙළවර ලුහු වී ඇත|Open R2 / R2 විවෘතයි|Healthy R2 / R2 නිවැරදියි',
          'The current is greater than normal. / ධාරාව සාමාන්‍යයට වඩා වැඩියි.',
          'A bypass removes 100 Ω. The remaining 300 Ω gives 6 ÷ 300 = 20 mA, with zero drop across the bypass. / අතුරු මාර්ගය නිසා 100 Ω ඉවත් වේ. ඉතිරි 300 Ω සඳහා 6 ÷ 300 = 20 mA ලැබේ. අතුරු මාර්ගයේ බැස්ම ශුන්‍යයි.',
        )
      : tool(
          'R3 reads 6 V and the current is zero. Identify the fault. / R3 හි 6 V යි. ධාරාව ශුන්‍යයි. දෝෂය හඳුනාගන්න.',
          'Open R3 / R3 විවෘතයි|Short across R3 / R3 දෙකෙළවර ලුහු වී ඇත|Healthy R3 / R3 නිවැරදියි',
          'Which fault breaks the path? / මාර්ගය කැඩෙන්නේ කුමන දෝෂයෙන්ද?',
          'An open R3 interrupts the only path. The whole supply voltage appears across the break. / R3 විවෘත වීමෙන් එකම මාර්ගය කැඩේ. සැපයුමේ මුළු වෝල්ටීයතාවම එම බිඳීම දෙපස පවතී.',
        ),
    dial(
      'The simulator has restored all four 100 Ω resistors. Predict the drop across each. / ආකෘතියේ 100 Ω ප්‍රතිරෝධක හතරම දැන් නිවැරදියි. එක් එක් විභව බැස්ම සොයන්න.',
      0,
      6,
      0.5,
      1.5,
      'V',
      'Four equal resistors share the voltage. / සමාන ප්‍රතිරෝධක හතරට වෝල්ටීයතාව බෙදේ.',
      'The current is equal everywhere, so each identical resistor drops 6 ÷ 4 = 1.5 V. / සෑම තැනම ධාරාව සමාන නිසා එක් එක් සමාන ප්‍රතිරෝධකයේ බැස්ම 6 ÷ 4 = 1.5 V වේ.',
    ),
  ];
}
const lamps = [
  tool(
    'At 6 V each, which lamp needs more current? / එකකට 6 V බැගින් දෙන විට වැඩි ධාරාවක් අවශ්‍ය කුමන පහනටද?',
    '6 W|3 W|Equal currents / ධාරා සමානයි',
    'Use I = P ÷ V. / I = P ÷ V යොදන්න.',
    '6 W ÷ 6 V = 1 A. The 3 W lamp needs just 3 ÷ 6 = 0.5 A. / 6 W ÷ 6 V = 1 A. 3 W පහනට අවශ්‍ය 3 ÷ 6 = 0.5 A පමණයි.',
  ),
  tool(
    'Which lamp should the extra current bypass? / අතිරේක ධාරාව මඟහැර යා යුත්තේ කුමන පහනද?',
    '3 W|6 W|Both lamps / පහන් දෙකම',
    'Protect the smaller current path. / අඩු ධාරාවක් අවශ්‍ය මාර්ගය සලකන්න.',
    'The 6 W lamp takes 1 A. Split this into 0.5 A through the 3 W lamp and 0.5 A through a parallel resistor. / 6 W පහනේ 1 A ධාරාවෙන් 0.5 A බැගින් 3 W පහන හා සමාන්තර ප්‍රතිරෝධකය අතර බෙදිය යුතුයි.',
  ),
  dial(
    'Tune the bypass for 0.5 A at 6 V. Watch both lamp voltages. / 6 V දී 0.5 A ගැලීමට අතුරු ප්‍රතිරෝධය සකසා පහන් දෙකේ වෝල්ටීයතා බලන්න.',
    4,
    24,
    2,
    12,
    'Ω',
    'Divide the desired voltage by the bypass current. / අවශ්‍ය වෝල්ටීයතාව අතුරු ධාරාවෙන් බෙදන්න.',
    'R = 6 ÷ 0.5 = 12 Ω. In parallel with the 12 Ω lamp this gives 6 Ω, matching the other lamp. / R = 6 ÷ 0.5 = 12 Ω. 12 Ω පහනට සමාන්තරව එය යෙදූ විට 6 Ω ලැබී අනෙක් පහනට සමාන වේ.',
  ),
  dial(
    'How much power does the bypass use at 6 V and 0.5 A? / 6 V හා 0.5 A දී අතුරු ප්‍රතිරෝධකයේ ජවය කීයද?',
    0,
    12,
    1,
    3,
    'W',
    'Only count the bypass current. / අතුරු ධාරාව පමණක් ගන්න.',
    '6 × 0.5 = 3 W. The 12 W source supplies 9 W to the lamps and 3 W to the resistor. / 6 × 0.5 = 3 W. සැපයුමේ 12 W වලින් 9 W පහන්වලටත් 3 W ප්‍රතිරෝධකයටත් ලැබේ.',
  ),
];

const jobs = {
  16: [
    motor,
    'ස්ථිර චුම්බක ක්ෂේත්‍රයක් තුළ ආමේචර ධාරාව ආපසු හැරූ විට ව්‍යාවර්ත දිශාව මාරු වේ.',
    'A toy car can reverse with the same battery. Its switch swaps which motor terminal is positive. / සෙල්ලම් රථයකට එකම බැටරියෙන් ආපසු යා හැකියි. ස්විචය මෝටරයේ ධන අග්‍රය මාරු කරයි.',
  ],
  17: [
    meter,
    'මීටරයේ බැටරිය පරීක්ෂණ ධාරාව සපයයි. ඕම් පරිමාණයේ ශුන්‍යය දකුණේ පිහිටයි. පාඨාංකය තෝරාගත් ගුණකයෙන් ගුණ කරන්න.',
    'On ×100 a scale mark of 22 means 2,200 Ω. The same mark on ×10 means 220 Ω. / ×100 පරාසයේ 22 යනු 2,200 Ω වේ. ×10 පරාසයේ එම ලකුණ 220 Ω වේ.',
  ],
  18: [
    led,
    'LED එකේ විභව බැස්මෙන් පසු ඉතිරි වෝල්ටීයතාව ශ්‍රේණි ප්‍රතිරෝධකය මත පවතී. එය ධාරාව සීමා කරයි.',
    'With 3 V across 600 Ω the current is 5 mA. Halve the resistance and the current doubles. / 600 Ω දෙපස 3 V ඇති විට ධාරාව 5 mA වේ. ප්‍රතිරෝධය අඩක් කළ විට ධාරාව දෙගුණ වේ.',
  ],
  19: [
    fault(false),
    'ශ්‍රේණි පරිපථයක එකම ධාරාව ගලයි. මාර්ගය කැඩුණොත් සැපයුම් වෝල්ටීයතාවම බිඳීම දෙපස පවතී.',
    'One broken link stops current through a whole string of series lights. The break can still have voltage across it. / එක් සබැඳියක් කැඩුණොත් ශ්‍රේණි පහන් වැලේම ධාරාව නතර වේ. එහෙත් බිඳීම දෙපස වෝල්ටීයතාව තිබිය හැකියි.',
  ],
  20: [
    lamps,
    'එකම වෝල්ටීයතාවේ වෙනස් ජව ඇති පහන්වලට අවශ්‍ය ධාරා වෙනස්ය. සමාන්තර ප්‍රතිරෝධයක් හරහා අතිරේක ධාරාව ගෙන යා හැකිය.',
    'We model the hot lamps as fixed resistances. In series, 6 Ω and 12 Ω divide 12 V into 4 V and 8 V. Real filaments change resistance as they warm. / මෙහි රත් වූ පහන් නියත ප්‍රතිරෝධ ලෙස සලකමු. 6 Ω හා 12 Ω අතර 12 V බෙදෙන්නේ 4 V හා 8 V ලෙසයි. සැබෑ සූත්‍රිකා රත් වන විට ප්‍රතිරෝධය වෙනස් වේ.',
  ],
  82: [
    fault(true),
    'ශ්‍රේණි පරිපථයක ධාරාව ගලද්දී එක් ප්‍රතිරෝධකයක විභව බැස්ම ශුන්‍ය නම් එය ලුහු වී ඇති දැයි සලකන්න.',
    'A zero drop has two possible clues. Check the current to tell a bypass from an interrupted loop. / විභව බැස්ම ශුන්‍ය වීමට හේතු දෙකක් තිබිය හැකියි. ලුහු මාර්ගයක් සහ බිඳුණු පුඩුවක් වෙන්කර හඳුනාගැනීමට ධාරාව බලන්න.',
  ],
};
export const dcJobs = missions
  .filter((m) => m.zone === 2)
  .map((m) => {
    const [actions, theorySi, example] = jobs[m.id];
    return { ...m, actions, theorySi, example, si: m.id === 82 ? 'දෝෂ නිර්ණය' : m.si };
  });
