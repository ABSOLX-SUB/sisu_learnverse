export function lcrLesson(t) {
  const lessons = {
    demo: [
      t('Explore the frequency sweep', 'සංඛ්‍යාතය වෙනස් කර බලමු'),
      t(
        'Turn the dial or move the slider. The coil and capacitor keep their values, but their reactances change. Select a component to follow its reading.',
        'බොත්තම කරකවන්න හෝ සරන පාලකය ගෙන යන්න. ප්‍රේරණතාව හා ධාරිතාව නොවෙනස් වුවත් ප්‍රතික්‍රියාකතාව වෙනස් වේ. පාඨාංකය බැලීමට උපාංගයක් තෝරන්න.',
      ),
    ],
    zero: [
      t('Zero the fixture', 'මීටරය ශුන්‍ය කරමු'),
      t(
        'All three components are disconnected. Press ZERO to run the simulated open and short compensation before measuring at 1 kHz.',
        'උපාංග තුනම පරිපථයෙන් වෙන් කර ඇත. 1 kHz දී මැනීමට පෙර විවෘත හා ලුහු පරිපථ දෝෂ ඉවත් කිරීමට ZERO ඔබන්න.',
      ),
    ],
    R: [
      t('Measure resistance', 'ප්‍රතිරෝධය මනිමු'),
      t(
        'Select the banded resistor on the board or choose its bay below. Select the meter mode for resistance and record the reading.',
        'වර්ණ පටි ඇති ප්‍රතිරෝධකය හෝ ඊට අදාළ අංකය තෝරන්න. ප්‍රතිරෝධය මැනීමට සුදුසු මීටර ක්‍රමය තෝරා පාඨාංකය සටහන් කරන්න.',
      ),
    ],
    L: [
      t('Measure inductance', 'ප්‍රේරණතාව මනිමු'),
      t(
        'Find the copper winding. Select its bay and the mode for inductance. Check the unit next to the digits before recording.',
        'තඹ කම්බියෙන් එතූ දඟරය සොයන්න. එහි අංකය හා ප්‍රේරණතාව මැනීමේ ක්‍රමය තෝරන්න. සටහන් කිරීමට පෙර ඒකකය බලන්න.',
      ),
    ],
    C: [
      t('Measure capacitance', 'ධාරිතාව මනිමු'),
      t(
        'The red film capacitor is already discharged in this simulation. Select it, choose the capacitance mode and record the reading.',
        'මෙම අනුකරණයේ රතු ධාරිත්‍රකය විසර්ජනය කර ඇත. එය තෝරා ධාරිතාව මැනීමේ ක්‍රමයෙන් පාඨාංකය සටහන් කරන්න.',
      ),
    ],
    henry: [
      t('Convert the coil reading', 'දඟරයේ පාඨාංකය හරවමු'),
      t(
        'You measured 10 mH. Which value in henries belongs in the reactance formula?',
        'ඔබ මැනගත් 10 mH අගය සූත්‍රයට යෙදීමට හෙන්රිවලින් ලියන්නේ කෙසේද?',
      ),
    ],
    xl: [
      t('Find inductive reactance', 'ප්‍රේරක ප්‍රතික්‍රියාකතාව සොයමු'),
      t(
        'Use Xʟ = 2πfL with f = 1,000 Hz and L = 0.010 H. Round to the nearest ohm.',
        'Xʟ = 2πfL සඳහා f = 1,000 Hz හා L = 0.010 H යොදන්න. ආසන්න ඕමයට වටයන්න.',
      ),
    ],
    farad: [
      t('Convert the capacitor reading', 'ධාරිතාව ෆැරඩ්වලට හරවමු'),
      t(
        'The meter showed 1 µF. Which value in farads represents the same capacitance?',
        'මීටරය 1 µF පෙන්වීය. එම ධාරිතාව ෆැරඩ්වලින් දක්වන අගය කුමක්ද?',
      ),
    ],
    xc: [
      t('Find capacitive reactance', 'ධාරිත්‍රක ප්‍රතික්‍රියාකතාව සොයමු'),
      t(
        'Use Xᴄ = 1 ÷ (2πfC) with f = 1,000 Hz and C = 0.000001 F. Round to the nearest ohm.',
        'Xᴄ = 1 ÷ (2πfC) සඳහා f = 1,000 Hz හා C = 0.000001 F යොදන්න. ආසන්න ඕමයට වටයන්න.',
      ),
    ],
    predict: [
      t('Predict the change', 'වෙනස අනුමාන කරමු'),
      t(
        'If frequency doubles, what happens to the coil reactance Xʟ and capacitor reactance Xᴄ? ↑ means increases and ↓ means decreases.',
        'සංඛ්‍යාතය දෙගුණ කළ විට Xʟ හා Xᴄ වෙනස් වන්නේ කෙසේද? ↑ වැඩි වීමත් ↓ අඩු වීමත් පෙන්වයි.',
      ),
    ],
    tune: [
      t('Test your prediction', 'අනුමානය පරීක්ෂා කරමු'),
      t(
        'Turn the dial until Xʟ is twice its 1 kHz value and Xᴄ is half. Look for about 125.7 Ω and 79.6 Ω, then check.',
        '1 kHz දී ලැබුණු Xʟ අගය දෙගුණ වී Xᴄ අගය අඩක් වන තෙක් සංඛ්‍යාතය වෙනස් කරන්න. 125.7 Ω හා 79.6 Ω ආසන්න අගයන් ලැබුණු විට පරීක්ෂා කරන්න.',
      ),
    ],
    won: [
      t('One dial, opposite changes', 'ප්‍රතිවිරුද්ධ වෙනස්කම්'),
      t(
        'At 2 kHz, Xʟ doubled from 62.8 to 125.7 Ω and Xᴄ halved from 159.2 to 79.6 Ω. The ideal resistor stayed at 100 Ω.',
        '2 kHz දී Xʟ අගය 62.8 සිට 125.7 Ω දක්වා දෙගුණ විය. Xᴄ අගය 159.2 සිට 79.6 Ω දක්වා අඩක් විය. පරිපූර්ණ ප්‍රතිරෝධකය 100 Ω හිම පැවතුණි.',
      ),
    ],
  };
  const hints = {
    setup: t(
      'Select both a numbered bay and a meter mode before recording.',
      'සටහන් කිරීමට පෙර උපාංගයේ අංකය හා මීටර ක්‍රමය යන දෙකම තෝරන්න.',
    ),
    partR: t(
      'Choose bay 02. The brown, black and brown bands mean 10 × 10 Ω. The gold band means ±5%.',
      '02 තෝරන්න. දුඹුරු, කළු හා දුඹුරු පටි 10 × 10 Ω දක්වයි. රන් පටියෙන් ±5% දැක්වේ.',
    ),
    partL: t(
      'Choose bay 01. The copper turns form the inductor, drawn as a series of loops.',
      '01 තෝරන්න. තඹ කම්බි වට සහිත දඟරය ප්‍රේරකයයි. සංකේතයේ වක්‍ර කිහිපයක් ඇත.',
    ),
    partC: t(
      'Choose bay 03. The capacitor symbol has two separate plates and its marking 1µ0 means 1 µF.',
      '03 තෝරන්න. ධාරිත්‍රකයේ සංකේතය වෙන් වූ තහඩු දෙකකි. 1µ0 යනු 1 µF යි.',
    ),
    modeR: t(
      'Select R. The resistor is measured in ohms (Ω).',
      'R තෝරන්න. ප්‍රතිරෝධය ඕම් (Ω) වලින් මනියි.',
    ),
    modeL: t(
      'Select L. The coil stores energy in a magnetic field. Its inductance is measured in henries.',
      'L තෝරන්න. දඟරය චුම්බක ක්ෂේත්‍රයේ ශක්තිය ගබඩා කරයි. ප්‍රේරණතාව හෙන්රිවලින් මනියි.',
    ),
    modeC: t(
      'Select C. Capacitance is measured in farads. The µ prefix means one millionth.',
      'C තෝරන්න. ධාරිතාව ෆැරඩ්වලින් මනියි. µ යනු මිලියනයෙන් එකකි.',
    ),
    henry0: t(
      '0.10 H would be 100 mH. Divide 10 by 1,000 to get 0.010 H.',
      '0.10 H යනු 100 mH යි. 10 අගය 1,000 න් බෙදූ විට 0.010 H ලැබේ.',
    ),
    henry2: t(
      'Milli means one thousandth. 10 mH is 10 ÷ 1,000 = 0.010 H.',
      'මිලි යනු දහසෙන් එකකි. 10 mH = 10 ÷ 1,000 = 0.010 H යි.',
    ),
    xl0: t(
      '6 Ω is close to the result for 1 mH. Here 2π × 1,000 × 0.010 = 62.83 Ω, about 63 Ω.',
      '6 Ω ලැබෙන්නේ 1 mH සඳහායි. මෙහි 2π × 1,000 × 0.010 = 62.83 Ω හෙවත් 63 Ω පමණ වේ.',
    ),
    xl1: t(
      '628 Ω would require about 0.10 H. Use 0.010 H instead. The result is 62.83 Ω, rounded to 63 Ω.',
      '628 Ω සඳහා 0.10 H පමණ අවශ්‍යයි. 0.010 H යොදා ලැබෙන 62.83 Ω ආසන්න ඕමයට 63 Ω යි.',
    ),
    farad1: t(
      '10⁻³ is milli. Micro means one millionth, so 1 µF = 10⁻⁶ F.',
      '10⁻³ යනු මිලි යි. මයික්‍රෝ යනු මිලියනයෙන් එකක් නිසා 1 µF = 10⁻⁶ F යි.',
    ),
    farad2: t(
      '10⁻⁹ is nano. The µ prefix means 10⁻⁶, so choose 10⁻⁶ F.',
      '10⁻⁹ යනු නැනෝ යි. µ යනු 10⁻⁶ නිසා 10⁻⁶ F තෝරන්න.',
    ),
    xc0: t(
      '63 Ω was the coil result. For the capacitor, divide 1 by 2π × 1,000 × 10⁻⁶ to get about 159 Ω.',
      '63 Ω දඟරයේ අගයයි. ධාරිත්‍රකය සඳහා 1 අගය 2π × 1,000 × 10⁻⁶ න් බෙදා 159 Ω පමණ ලැබේ.',
    ),
    xc2: t(
      '1,592 Ω corresponds to 100 Hz. At 1,000 Hz the denominator is ten times larger, giving about 159 Ω.',
      '1,592 Ω ලැබෙන්නේ 100 Hz දී යි. 1,000 Hz දී හරය දස ගුණයක් වන නිසා 159 Ω පමණ ලැබේ.',
    ),
    predict0: t(
      'Frequency multiplies L but appears in the denominator for C. Xʟ rises and Xᴄ falls.',
      'සංඛ්‍යාතය L සමඟ ගුණ වන නමුත් C සඳහා හරයේ ඇත. Xʟ වැඩි වී Xᴄ අඩු වේ.',
    ),
    predict1: t(
      'Xʟ rises. For Xᴄ the denominator doubles, so Xᴄ falls to half its value.',
      'Xʟ වැඩි වේ. Xᴄ සඳහා හරය දෙගුණ වන නිසා Xᴄ අඩක් වේ.',
    ),
    lower: t(
      'You lowered the frequency. Increase it from 1 to 2 kHz to double Xʟ and halve Xᴄ.',
      'සංඛ්‍යාතය අඩු වී ඇත. Xʟ දෙගුණ කර Xᴄ අඩක් කිරීමට 1 සිට 2 kHz දක්වා වැඩි කරන්න.',
    ),
    tune: t(
      'Xʟ is proportional to frequency. Set 2 × 1 kHz = 2 kHz. Xᴄ falls by half at the same setting.',
      'Xʟ සංඛ්‍යාතයට සමානුපාතිකයි. 2 × 1 kHz = 2 kHz තෝරන්න. එවිට Xᴄ අඩක් වේ.',
    ),
  };
  return { lessons, hints };
}
