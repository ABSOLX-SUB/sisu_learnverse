import { missions } from './course.js';
import { dial, tool } from './workshop.js';

// Each instrument setting and answer belongs to a single virtual experiment.
const amplitude = [
  dial(
    'Move the two horizontal guides to the crest and trough. What is Vpp? / තිරස් රේඛා දෙක ශීර්ෂයට හා නිම්නයට ගෙන යන්න. Vpp කීයද?',
    0,
    12,
    1,
    8,
    'V',
    'Count the vertical divisions between the two extremes. / උපරිමය හා අවමය අතර සිරස් කොටස් ගණන් කරන්න.',
    'The crest is at +4 V and the trough at −4 V. Their separation is 4 − (−4) = 8 V. / ශීර්ෂය +4 V හා නිම්නය −4 V වේ. පරතරය 4 − (−4) = 8 V යි.',
  ),
  tool(
    'What is the amplitude of this centred sine wave? / ශුන්‍යය වටා දෝලනය වන මෙම සයින් තරංගයේ විස්තාරය කීයද?',
    '4 V|8 V|2 V',
    'Measure from zero to the crest. / ශුන්‍යයේ සිට ශීර්ෂයට මනින්න.',
    'Amplitude is half the peak-to-peak voltage. 8 ÷ 2 = 4 V. / විස්තාරය ශීර්ෂ අතර වෝල්ටීයතාවෙන් අඩකි. 8 ÷ 2 = 4 V වේ.',
  ),
  dial(
    'Start at 0 ms. Move the cursor to the next rising zero crossing to measure one period. / 0 ms සිට ඊළඟට ඉහළට ශුන්‍යය හරහා යන තැනට සලකුණ ගෙන ආවර්ත කාලය මනින්න.',
    0,
    2,
    0.25,
    1,
    'ms',
    'Match the crossing direction as well as the height. / උස මෙන්ම ශුන්‍යය පසු කරන දිශාවත් ගළපන්න.',
    'The crossing at 0.5 ms goes down. Four divisions later than the start, the wave rises through zero again. 4 × 0.25 = 1 ms. / 0.5 ms දී තරංගය පහළට යයි. ආරම්භයෙන් කොටස් හතරකට පසු නැවත ඉහළට ශුන්‍යය පසු කරයි. 4 × 0.25 = 1 ms වේ.',
  ),
  dial(
    'Tune the dashed reference wave to match the measured wave. / මනින ලද තරංගයට ගැළපෙන ලෙස කඩ ඉරි තරංගයේ සංඛ්‍යාතය සකසන්න.',
    250,
    2000,
    250,
    1000,
    'Hz',
    'Convert milliseconds to seconds before using f = 1 ÷ T. / f = 1 ÷ T යෙදීමට පෙර මිලිතත්පර තත්පරවලට හරවන්න.',
    '1 ms is 0.001 s. One cycle every 0.001 s gives 1,000 cycles per second. / 1 ms යනු 0.001 s යි. සෑම 0.001 s කටම එක් චක්‍රයක් බැගින් තත්පරයට චක්‍ර 1,000 ක් ලැබේ.',
  ),
];
const rms = [
  tool(
    'This sine wave measures 8 V peak to peak. Which value goes into Vpeak ÷ √2? / මෙම සයින් තරංගයේ Vpp අගය 8 V යි. Vpeak ÷ √2 සඳහා ගන්නා අගය කීයද?',
    '4 V|8 V|16 V',
    'Vpeak starts at zero. / Vpeak මනින්නේ ශුන්‍යයේ සිටයි.',
    'The sine wave is centred on zero. Its positive peak is 8 ÷ 2 = 4 V. / තරංගයේ මධ්‍යය ශුන්‍යය නිසා ධන ශීර්ෂ අගය 8 ÷ 2 = 4 V යි.',
  ),
  tool(
    'Which DC voltage would give the same average heating in a resistor? / ප්‍රතිරෝධකයක එම සාමාන්‍ය තාපන බලයම ලබාදෙන සරල ධාරා වෝල්ටීයතාව කීයද?',
    '2.83 V|5.66 V|4 V',
    'Divide the peak by √2 for a centred sine. / සයින් තරංගයේ ශීර්ෂ අගය √2 න් බෙදන්න.',
    '4 ÷ √2 ≈ 2.83 V RMS. Using 8 V here would double the result. / 4 ÷ √2 ≈ 2.83 V RMS. මෙහි 8 V යෙදුවොත් පිළිතුර දෙගුණ වේ.',
  ),
  dial(
    'Adjust the generator until the ideal RMS meter reads 4.24 V. Set Vpp. / පරිපූර්ණ මීටරයේ RMS අගය 4.24 V වන තෙක් ජනකයේ Vpp අගය සකසන්න.',
    2,
    12,
    1,
    12,
    'V',
    'The meter responds to peak voltage divided by √2. / මීටරය පෙන්වන්නේ ශීර්ෂ අගය √2 න් බෙදූ විට ලැබෙන අගයයි.',
    '12 V peak to peak gives a 6 V peak. 6 ÷ √2 ≈ 4.24 V RMS. / Vpp අගය 12 V නම් ශීර්ෂ අගය 6 V යි. 6 ÷ √2 ≈ 4.24 V RMS වේ.',
  ),
  tool(
    'A second meter reads 4.20 V. Using 4.24 V as the reference, find the absolute percentage difference. / දෙවන මීටරය 4.20 V පෙන්වයි. 4.24 V ට සාපේක්ෂව වෙනසේ විශාලත්වය ප්‍රතිශතයක් ලෙස සොයන්න.',
    '0.94%|4%|9.4%',
    'Divide the absolute difference by the reference. / වෙනසේ විශාලත්වය සමුද්දේශ අගයෙන් බෙදන්න.',
    'The difference is 0.04 V. 100 × 0.04 ÷ 4.24 ≈ 0.94%. / වෙනස 0.04 V යි. 100 × 0.04 ÷ 4.24 ≈ 0.94% වේ.',
  ),
];

const resistor = [
  tool(
    'Compare the two rising zero crossings for an ideal resistor. Which trace comes first? / පරිපූර්ණ ප්‍රතිරෝධකයේ ඉහළට ශුන්‍යය පසු කරන තැන් සසඳන්න. පළමුව පැමිණෙන්නේ කුමක්ද?',
    'Both together / දෙකම එකවර|Voltage / වෝල්ටීයතාව|Current / ධාරාව',
    'Compare the timing, ignoring the different scales. / පරිමාණ වෙනස නොසලකා කාලය සසඳන්න.',
    'I = V ÷ R at each instant. Both change sign at the same time. / සෑම මොහොතකම I = V ÷ R වේ. දෙකේම ලකුණ එකවර මාරු වේ.',
  ),
  {
    ...dial(
      'Move the time cursor to the current crossing that matches the voltage crossing at 0 ms. / 0 ms දී වෝල්ටීයතාව ශුන්‍යය පසු කරන දිශාවටම ධාරාවත් ශුන්‍යය පසු කරන තැන සලකුණු කරන්න.',
      0,
      2,
      0.25,
      0,
      'ms',
      'Look for the same slope. / එකම බෑවුම් දිශාව සොයන්න.',
      'Both traces rise through zero at 0 ms. The delay is zero, so 360° × 0 ÷ 2 = 0°. / දෙකම 0 ms දී ඉහළට ශුන්‍යය පසු කරයි. ප්‍රමාදය ශුන්‍ය බැවින් 360° × 0 ÷ 2 = 0° යි.',
    ),
    start: 1,
  },
  tool(
    'The current channel is now inverted. What apparent phase difference does the screen show? / දැන් ධාරා නාලිකාව ප්‍රතිලෝම කර ඇත. තිරයේ පෙනෙන කලා වෙනස කීයද?',
    '180°|90°|0°',
    'Compare a crest with a trough. / ශීර්ෂයක් හා නිම්නයක් සසඳන්න.',
    'Inversion swaps the sign. A half-cycle shift looks like 180°, even though the resistor itself has no phase shift. / ලකුණ මාරු වීම නිසා චක්‍ර අඩක එනම් 180° ක වෙනසක් පෙනේ. ප්‍රතිරෝධකයේ සැබෑ කලා වෙනසක් නැත.',
  ),
  dial(
    'Polarity restored. Double the original 500 Hz and watch both traces stay in phase. / ධ්‍රැවීයතාව නිවැරදි කර ඇත. මුල් 500 Hz දෙගුණ කර තරංග දෙක සමකලාවේ පවතින අයුරු බලන්න.',
    250,
    1500,
    250,
    1000,
    'Hz',
    'Halve the original 2 ms period. / මුල් 2 ms ආවර්ත කාලය අඩක් කරන්න.',
    '2 × 500 Hz = 1,000 Hz. The period halves to 1 ms and the resistor still gives zero delay. / 2 × 500 Hz = 1,000 Hz යි. ආවර්ත කාලය අඩක් වී 1 ms වුවත් ප්‍රමාදය ශුන්‍යයි.',
  ),
];
function phase(cap) {
  return [
    tool(
      'Compare the marked rising crossings. Which signal crosses first? / සලකුණු කළ ඉහළට ශුන්‍යය පසු කරන තැන් සසඳන්න. පළමුව පසු කරන්නේ කුමක්ද?',
      cap
        ? 'Current / ධාරාව|Voltage / වෝල්ටීයතාව|Both together / දෙකම එකවර'
        : 'Voltage / වෝල්ටීයතාව|Current / ධාරාව|Both together / දෙකම එකවර',
      'Time increases to the right. Follow the dashed current trace. / කාලය දකුණට වැඩි වේ. ධාරාව දක්වන කඩ ඉර බලන්න.',
      cap
        ? 'The capacitor current rises through zero before voltage. It is greatest when voltage rises fastest. / ධාරිත්‍රකයේ ධාරාව වෝල්ටීයතාවට පෙර ඉහළට ශුන්‍යය පසු කරයි. වෝල්ටීයතාව වේගයෙන්ම වැඩි වන විට ධාරාව උපරිමයි.'
        : 'Voltage rises through zero first. A coil opposes changes in current, so the current follows later. / වෝල්ටීයතාව මුලින් ඉහළට ශුන්‍යය පසු කරයි. දඟරය ධාරා වෙනස් වීම්වලට විරුද්ධ වන නිසා ධාරාව පසුව පැමිණේ.',
    ),
    dial(
      'Move the cursor from marker A to B. Find the time difference Δt. / A සිට B දක්වා සලකුණ ගෙන යන්න. Δt කාල පරතරය සොයන්න.',
      0,
      0.5,
      0.05,
      0.25,
      'ms',
      'One large horizontal division is 0.25 ms. / එක් විශාල තිරස් කොටසක් 0.25 ms යි.',
      'The two upward crossings are one division apart. The separation is 0.25 ms, a quarter of the 1 ms cycle. / ඉහළට ශුන්‍යය පසු කරන තැන් අතර පරතරය එක් කොටසකි. එය 0.25 ms හෙවත් 1 ms චක්‍රයෙන් හතරෙන් එකකි.',
    ),
    dial(
      'Set the phase angle for Δt = 0.25 ms and T = 1 ms. Match the dashed trial trace to the current. / Δt = 0.25 ms හා T = 1 ms සඳහා කලා කෝණය සකසන්න. පරීක්ෂණ තරංගය ධාරාවට ගළපන්න.',
      0,
      180,
      15,
      90,
      '°',
      'One whole cycle spans 360°. / සම්පූර්ණ චක්‍රයකට 360° ඇත.',
      cap
        ? '360° × 0.25 ÷ 1 = 90°. Current leads the voltage by 90°. / 360° × 0.25 ÷ 1 = 90° යි. ධාරාව වෝල්ටීයතාවට වඩා 90° ක් ඉදිරියෙනි.'
        : '360° × 0.25 ÷ 1 = 90°. Current lags the voltage by 90°. / 360° × 0.25 ÷ 1 = 90° යි. ධාරාව වෝල්ටීයතාවට වඩා 90° ක් පසුපසිනි.',
    ),
    cap
      ? tool(
          'The frequency doubles to 2 kHz. What time gap still represents a 90° lead? / සංඛ්‍යාතය දෙගුණ වී 2 kHz වේ. 90° ක පෙරට යාමට දැන් අදාළ කාල පරතරය කීයද?',
          '0.125 ms|0.25 ms|0.5 ms',
          'Find one quarter of the new period. / නව ආවර්ත කාලයෙන් හතරෙන් එකක් සොයන්න.',
          'At 2 kHz a cycle lasts 0.5 ms. 0.5 ÷ 4 = 0.125 ms. The phase angle stays the same. / 2 kHz දී චක්‍රයක කාලය 0.5 ms යි. 0.5 ÷ 4 = 0.125 ms වේ. කලා කෝණය වෙනස් නොවේ.',
        )
      : tool(
          'The winding now has resistance. The measured delay is 0.20 ms over a 1 ms cycle. Find the new lag. / දැන් දඟරයට ප්‍රතිරෝධයක් ඇත. 1 ms චක්‍රයක ප්‍රමාදය 0.20 ms යි. නව පසුබැසීම කීයද?',
          '72°|90°|18°',
          'The delay is less than a quarter cycle. / ප්‍රමාදය චක්‍රයකින් හතරෙන් එකකට අඩුයි.',
          '360° × 0.20 ÷ 1 = 72°. The resistive voltage is in phase with current, reducing the lag below 90°. / 360° × 0.20 ÷ 1 = 72° යි. ප්‍රතිරෝධක වෝල්ටීයතාව ධාරාව සමඟ සමකලාවේ නිසා පසුබැසීම 90° ට අඩු වේ.',
        ),
  ];
}
const lcr = [
  tool(
    'Read the LCR panel. Convert the 10 mH coil to henries. / LCR පුවරුව බලන්න. දඟරයේ 10 mH අගය හෙන්රිවලට හරවන්න.',
    '0.010 H|0.10 H|10 H',
    'Milli means one thousandth. / මිලි යනු දහසෙන් එකකි.',
    '10 mH = 10 ÷ 1,000 = 0.010 H. The other channels measure resistance and capacitance. / 10 mH = 10 ÷ 1,000 = 0.010 H යි. අනෙක් නාලිකාවලින් ප්‍රතිරෝධය හා ධාරිතාව මනියි.',
  ),
  tool(
    'At 1 kHz, find the reactance of the 10 mH coil to the nearest ohm. / 1 kHz දී 10 mH දඟරයේ ප්‍රතික්‍රියාකතාව ආසන්න ඕමයට සොයන්න.',
    '63 Ω|6 Ω|628 Ω',
    'Use XL = 2πfL with Hz and H. / Hz හා H යොදා XL = 2πfL ගණනය කරන්න.',
    '2π × 1,000 × 0.010 ≈ 62.83 Ω. Rounded to the nearest ohm this is 63 Ω. / 2π × 1,000 × 0.010 ≈ 62.83 Ω යි. ආසන්න ඕමයට 63 Ω වේ.',
  ),
  tool(
    'What is the reactance of the 1 µF capacitor at 1 kHz, to the nearest ohm? / 1 kHz දී 1 µF ධාරිත්‍රකයේ ප්‍රතික්‍රියාකතාව ආසන්න ඕමයට කීයද?',
    '159 Ω|63 Ω|1,592 Ω',
    'Use XC = 1 ÷ (2πfC). A microfarad is one millionth of a farad. / XC = 1 ÷ (2πfC) යොදන්න. මයික්‍රොෆැරඩයක් යනු ෆැරඩයකින් මිලියනයෙන් එකකි.',
    '1 ÷ (2π × 1,000 × 0.000001) ≈ 159 Ω. The frequency is in the denominator. / 1 ÷ (2π × 1,000 × 0.000001) ≈ 159 Ω වේ. සංඛ්‍යාතය හරයේ ඇත.',
  ),
  {
    ...dial(
      'Tune the frequency to double XL and halve XC from their 1 kHz values. / 1 kHz දී ඇති අගයන්ට සාපේක්ෂව XL දෙගුණ කර XC අඩක් වීමට සංඛ්‍යාතය සකසන්න.',
      0.5,
      3,
      0.25,
      2,
      'kHz',
      'XL rises with frequency. XC falls as frequency rises. / සංඛ්‍යාතය වැඩි වන විට XL වැඩි වී XC අඩු වේ.',
      'At 2 kHz, XL ≈ 125.7 Ω and XC ≈ 79.6 Ω. The ideal resistor stays at 100 Ω. / 2 kHz දී XL ≈ 125.7 Ω සහ XC ≈ 79.6 Ω වේ. පරිපූර්ණ ප්‍රතිරෝධකයේ අගය 100 Ω ම වේ.',
    ),
    start: 1,
  },
];
const rc = [
  tool(
    'Which readings can be used together in a series RC voltage triangle? / ශ්‍රේණි RC පරිපථයේ වෝල්ටීයතා ත්‍රිකෝණයට එකට භාවිත කළ හැක්කේ කුමන අගයන්ද?',
    'Both RMS at the same frequency / එකම සංඛ්‍යාතයේ RMS අගයන් දෙක|One peak and one RMS / එක් ශීර්ෂ අගයක් හා එක් RMS අගයක්|Two different frequencies / වෙනස් සංඛ්‍යාත දෙකක්',
    'Use one measurement convention. / එකම මිනුම් ක්‍රමය භාවිත කරන්න.',
    'The two sides must use the same scale and frequency. A peak value is √2 times the RMS of a centred sine. / දෙපසට එකම පරිමාණය හා සංඛ්‍යාතය අවශ්‍යයි. සයින් තරංගයක ශීර්ෂ අගය RMS අගය මෙන් √2 ගුණයකි.',
  ),
  dial(
    'Keep VR at 3 V. Adjust the simulated capacitor drop until VC is 4 V RMS. / VR අගය 3 V ලෙස තබා VC අගය 4 V RMS දක්වා සකසන්න.',
    0,
    6,
    0.5,
    4,
    'V',
    'Follow the vertical side. / සිරස් පැත්ත බලන්න.',
    'The capacitor voltage lags the resistor voltage by 90°. A 4 V drop extends four units downward. / ධාරිත්‍රකයේ වෝල්ටීයතාව ප්‍රතිරෝධකයේ වෝල්ටීයතාවට වඩා 90° ක් පසුපසිනි. 4 V සඳහා ඒකක හතරක් පහළට යන්න.',
  ),
  tool(
    'Which expression gives the source RMS voltage? / සැපයුමේ RMS වෝල්ටීයතාව ලබාදෙන ප්‍රකාශනය කුමක්ද?',
    '√(3² + 4²)|3 + 4|4 − 3',
    'The sides meet at a right angle. / පැති දෙක සෘජු කෝණයකින් හමුවේ.',
    'The two voltages peak at different times. Their perpendicular directions give a right triangle, so use Pythagoras. / වෝල්ටීයතා දෙක උපරිම වන්නේ වෙනස් වේලාවලයි. දිශා ලම්බ නිසා සෘජුකෝණී ත්‍රිකෝණයට පයිතගරස් ප්‍රමේයය යොදන්න.',
  ),
  dial(
    'Extend the source arrow to the end of the triangle. Enter the source RMS voltage. / සැපයුම් ඊතලය ත්‍රිකෝණයේ කෙළවරට දිගු කර සැපයුමේ RMS වෝල්ටීයතාව දෙන්න.',
    0,
    8,
    0.5,
    5,
    'V',
    'Square the readings before adding. / එකතු කිරීමට පෙර අගයන් වර්ග කරන්න.',
    '√(3² + 4²) = √(9 + 16) = √25 = 5 V RMS. Adding the two lengths gives 7 V, which would require in-phase voltages. / √(3² + 4²) = √(9 + 16) = √25 = 5 V RMS වේ. 7 V ලැබෙන්නේ වෝල්ටීයතා සමකලාවේ නම් පමණි.',
  ),
];

const jobs = {
  21: [
    amplitude,
    'සංඛ්‍යාතය හා විස්තාරය මැනීම',
    'දෝලනේක්ෂයේ සිරස් අක්ෂය වෝල්ටීයතාවත් තිරස් අක්ෂය කාලයත් පෙන්වයි. තත්පරයකට චක්‍ර ගණන සංඛ්‍යාතයයි.',
    'If two cycles take 4 ms, one takes 2 ms. The frequency is 1 ÷ 0.002 = 500 Hz. / චක්‍ර දෙකකට 4 ms ගත වේ නම් එකකට 2 ms ගත වේ. සංඛ්‍යාතය 1 ÷ 0.002 = 500 Hz වේ.',
  ],
  22: [
    rms,
    'RMS හා ශීර්ෂ වෝල්ටීයතා සැසඳීම',
    'ප්‍රතිරෝධකයක එම සාමාන්‍ය තාපන බලයම ලබා දෙන සරල ධාරා වෝල්ටීයතාව RMS අගයයි. ශුන්‍යය වටා දෝලනය වන සයින් තරංගයක RMS අගය ශීර්ෂ අගය √2 න් බෙදූ විට ලැබේ.',
    'A 10 V peak-to-peak sine wave has a 5 V peak. It heats a resistor like 3.54 V DC. / 10 V ශීර්ෂ අතර වෝල්ටීයතාවක් ඇති සයින් තරංගයක ශීර්ෂ අගය 5 V වේ. එහි තාපන බලය 3.54 V සරල ධාරා සැපයුමකට සමානයි.',
  ],
  23: [
    resistor,
    'ප්‍රතිරෝධකයේ කලා වෙනස',
    'පරිපූර්ණ ප්‍රතිරෝධකයක ධාරාව වෝල්ටීයතාව සමඟ එකවර වෙනස් වේ. ඉහළට ශුන්‍යය පසු කරන තැන් සසඳන්න.',
    'Double the voltage across a fixed resistor and the current doubles at the same instant. The peaks stay aligned. / නියත ප්‍රතිරෝධයක වෝල්ටීයතාව දෙගුණ කළ විට එසැණින් ධාරාවත් දෙගුණ වේ. ශීර්ෂ එකම වේලාවට ඇති වේ.',
  ],
  24: [
    phase(true),
    'ධාරිත්‍රකයේ ධාරාව පෙරට යාම',
    'ධාරිත්‍රක ධාරාව රඳා පවතින්නේ වෝල්ටීයතාව වෙනස් වීමේ ශීඝ්‍රතාව මතයි. වෝල්ටීයතාව ඉහළට ශුන්‍යය පසු කරන විට ධාරාව උපරිම වේ.',
    'At the voltage peak the slope is zero, so the ideal capacitor current is zero. / වෝල්ටීයතා ශීර්ෂයේ බෑවුම ශුන්‍ය නිසා පරිපූර්ණ ධාරිත්‍රකයේ ධාරාවද ශුන්‍ය වේ.',
  ],
  25: [
    phase(false),
    'ප්‍රේරකයේ ධාරාව පසුපසට යාම',
    'ප්‍රේරකයේ ධාරාව වෙනස් වන විට වෝල්ටීයතාවක් ඇති වේ. පරිපූර්ණ දඟරයක ධාරාව චක්‍රයකින් හතරෙන් එකක් පසුපසිනි.',
    'A real winding has resistance. Some of its voltage is in phase with current, so the lag is smaller than a quarter cycle. / සැබෑ දඟරයක ප්‍රතිරෝධයක් ඇත. වෝල්ටීයතාවෙන් කොටසක් ධාරාව සමඟ සමකලාවේ නිසා පසුබැසීම චක්‍රයකින් හතරෙන් එකකට අඩුය.',
  ],
  26: [
    lcr,
    'R, L හා C මැනීම',
    'ප්‍රතිරෝධකයක ශක්තිය තාපය බවට හැරේ. සංඛ්‍යාතය වැඩි වෙද්දී ප්‍රේරක ප්‍රතික්‍රියාකතාව වැඩි වන අතර ධාරිත්‍රක ප්‍රතික්‍රියාකතාව අඩු වේ.',
    'A 1 µF capacitor has twice as much reactance at 500 Hz as at 1 kHz. Its capacitance stays the same. / 1 µF ධාරිත්‍රකයක 500 Hz දී ප්‍රතික්‍රියාකතාව 1 kHz දී අගය මෙන් දෙගුණයකි. ධාරිතාව වෙනස් නොවේ.',
  ],
  27: [
    rc,
    'ශ්‍රේණි RC පරිපථයේ වෝල්ටීයතා',
    'ප්‍රතිරෝධකය හා පරිපූර්ණ ධාරිත්‍රකය දෙපස වෝල්ටීයතා අතර චක්‍රයකින් හතරෙන් එකක වෙනසක් ඇත. RMS අගයන් ලම්බ පැති දෙකක් ලෙස දක්වන්න.',
    'At a fixed current, changing the capacitance changes the vertical side. The diagonal shows how the required supply changes. / ධාරාව නියත විට ධාරිතාව වෙනස් කිරීමෙන් සිරස් පැත්ත වෙනස් වේ. අවශ්‍ය සැපයුම වෙනස් වන අයුරු විකර්ණයෙන් පෙන්වයි.',
  ],
};
export const acJobs = missions
  .filter((m) => m.zone === 3)
  .map((m) => {
    const [actions, si, theorySi, example] = jobs[m.id];
    return { ...m, si, theorySi, example, actions };
  });
