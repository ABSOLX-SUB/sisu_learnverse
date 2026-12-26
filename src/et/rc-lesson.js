export function rcLesson(t) {
  const lessons = {
    demo: [
      t('Why do 3 V and 4 V give 5 V?', '3 V හා 4 V එකතු වී 5 V ලැබෙන්නේ ඇයි?'),
      t(
        'Follow the yellow resistor wave and the blue capacitor wave. They peak a quarter cycle apart. Adjust the capacitor drop and watch the pink supply voltage change.',
        'කහ ප්‍රතිරෝධක තරංගය හා නිල් ධාරිත්‍රක තරංගය බලන්න. ඒවා උපරිම වන්නේ චක්‍රයෙන් හතරෙන් එකක පරතරයකිනි. ධාරිත්‍රක වෝල්ටීයතාව වෙනස් කර රෝස සැපයුම් තරංගය බලන්න.',
      ),
    ],
    link: [
      t('Complete the series path', 'ශ්‍රේණි පථය සම්පූර්ණ කරමු'),
      t(
        'The output is off. A and D go to the source. Tap the two free ends of R and C to fit the jumper. Use the board or the terminal buttons.',
        'සැපයුම විසන්ධි කර ඇත. A හා D සැපයුමට සම්බන්ධයි. R හා C හි නිදහස් කෙළවර දෙක යා කිරීමට පුවරුවේ හෝ පහත අග්‍ර දෙක තෝරන්න.',
      ),
    ],
    scale: [
      t('Choose compatible readings', 'ගැළපෙන පාඨාංක තෝරමු'),
      t(
        'Which two readings can you use together to build the RMS voltage triangle?',
        'RMS වෝල්ටීයතා ත්‍රිකෝණය ඇඳීමට එකට යොදා ගත හැකි පාඨාංක දෙක කුමක්ද?',
      ),
    ],
    tune: [
      t('Set the capacitor drop', 'ධාරිත්‍රක වෝල්ටීයතාව සකසමු'),
      t(
        'The simulator holds 10 mA through 300 Ω, keeping VR at 3 V. Turn the dial until the blue vertical side reaches 4 V RMS. Each square is 1 V.',
        '300 Ω තුළින් 10 mA ගලන නිසා VR අගය 3 V යි. නිල් සිරස් පැත්ත 4 V RMS වන තෙක් බොත්තම කරකවන්න. එක් කොටුවක් 1 V යි.',
      ),
    ],
    source: [
      t('Measure the supply', 'සැපයුම මනිමු'),
      t(
        'Select the two outer ends of the whole circuit. Read the RMS voltage on the meter and record it. Tap a selected terminal again to clear it.',
        'මුළු පරිපථයේ පිටත කෙළවර දෙක තෝරන්න. මීටරයේ RMS වෝල්ටීයතාව කියවා සටහන් කරන්න. තේරීම ඉවත් කිරීමට අග්‍රය නැවත ඔබන්න.',
      ),
    ],
    resistor: [
      t('Measure across R', 'R දෙපස මනිමු'),
      t(
        'Place one probe at each end of the striped resistor. B1 and B2 are joined, so either one reaches the middle of the circuit.',
        'වර්ණ පටි ඇති ප්‍රතිරෝධකයේ දෙකෙළවර තෝරන්න. B1 හා B2 සම්බන්ධ නිසා ඒ දෙකෙන් ඕනෑම එකක් මැද ලක්ෂ්‍යය ලෙස ගත හැකියි.',
      ),
    ],
    capacitor: [
      t('Measure across C', 'C දෙපස මනිමු'),
      t(
        'Measure only the red capacitor. Keep the same 1 kHz frequency and RMS setting.',
        'රතු ධාරිත්‍රකය දෙපස පමණක් මනින්න. 1 kHz සංඛ්‍යාතය හා RMS සැකසුම එලෙසම තබන්න.',
      ),
    ],
    formula: [
      t('Choose the voltage sum', 'වෝල්ටීයතා එකතුව සොයමු'),
      t(
        'VR points right and VC points down. The angle between them is 90°. Which expression gives the length of the diagonal?',
        'VR දකුණටත් VC පහළටත් යොමු වේ. ඒවා අතර කෝණය 90° යි. විකර්ණයේ දිග ලබා දෙන ප්‍රකාශය කුමක්ද?',
      ),
    ],
    vector: [
      t('Draw the supply arrow', 'සැපයුම් ඊතලය අඳිමු'),
      t(
        'Use the dial or drag on the screen to extend the pink arrow to the white ring. Compare its length with the supply reading you recorded.',
        'බොත්තමෙන් හෝ තිරය මත ඇදීමෙන් රෝස ඊතලය සුදු වළල්ල දක්වා දිගු කරන්න. එහි දිග සටහන් කළ සැපයුම් පාඨාංකය සමඟ සසඳන්න.',
      ),
    ],
    limits: [
      t('Compare with a real meter', 'සැබෑ මීටරයක් සමඟ සසඳමු'),
      t(
        'The ideal triangle gives 5.00 V. Why might a real measurement differ slightly?',
        'පරිපූර්ණ ත්‍රිකෝණයෙන් 5.00 V ලැබේ. සැබෑ මිනුම සුළු වශයෙන් වෙනස් විය හැක්කේ ඇයි?',
      ),
    ],
    won: [
      t('Three, four and five', 'තුන, හතර හා පහ'),
      t(
        'The instantaneous voltages add at every moment. Their peaks occur at different times, so the RMS supply is √(3² + 4²) = 5 V. A 7 V sum would require both waves to peak together.',
        'සෑම මොහොතකම ක්ෂණික වෝල්ටීයතා එකතු වේ. ශීර්ෂ වෙනස් වේලාවල ඇති වන නිසා RMS සැපයුම √(3² + 4²) = 5 V යි. 7 V ලැබීමට තරංග දෙක එකවර උපරිම විය යුතුයි.',
      ),
    ],
  };
  const choices = {
    scale: [
      t('One peak and one RMS', 'ශීර්ෂ අගයක් හා RMS අගයක්'),
      t('Both RMS at 1 kHz', 'දෙකම 1 kHz දී RMS අගයන්'),
      t('RMS at two different frequencies', 'සංඛ්‍යාත දෙකක RMS අගයන්'),
    ],
    formula: ['3 + 4', '4 − 3', '√(3² + 4²)'],
    limits: [
      t('Component losses and meter accuracy', 'උපාංගවල හානි හා මීටරයේ නිරවද්‍යතාව'),
      t('The two RMS values must add to 7 V', 'RMS අගයන්ගේ එකතුව 7 V විය යුතුයි'),
      t('The current divides between R and C', 'R හා C අතර ධාරාව බෙදේ'),
    ],
  };
  const hints = {
    select: t('Select two different terminals first.', 'පළමුව වෙනස් අග්‍ර දෙකක් තෝරන්න.'),
    link: t(
      'Join B1 to B2. This makes a single path from A through R, then C, to D.',
      'B1 හා B2 යා කරන්න. එවිට A සිට R හා C හරහා D දක්වා තනි පථයක් සෑදේ.',
    ),
    scale0: t(
      'For a sine wave, peak voltage is √2 times RMS. Use two RMS readings at 1 kHz to keep the same scale.',
      'සයින් තරංගයක ශීර්ෂ අගය RMS අගය මෙන් √2 ගුණයකි. දෙකම 1 kHz දී RMS ලෙස ගන්න.',
    ),
    scale2: t(
      'Capacitive reactance changes with frequency. Use both RMS readings at the same 1 kHz setting.',
      'සංඛ්‍යාතය සමඟ ධාරිත්‍රක ප්‍රතික්‍රියාකතාව වෙනස් වේ. RMS අගයන් දෙකම 1 kHz දී ගන්න.',
    ),
    tune: t(
      'Set VC to 4.0 V. The blue arrow should span four squares down from the yellow tip.',
      'VC අගය 4.0 V කරන්න. නිල් ඊතලය කහ ඊතලයේ අග සිට කොටු හතරක් පහළට යා යුතුයි.',
    ),
    same: t(
      'B1 and B2 are joined. Both probes are at the same potential, so the meter reads zero.',
      'B1 හා B2 යා කර ඇත. දෙකම එකම විභවයේ නිසා මීටරය ශුන්‍යය පෙන්වයි.',
    ),
    source: t(
      'Select A and D to include both components. The meter should read 5 V RMS.',
      'උපාංග දෙකම ඇතුළත් කිරීමට A හා D තෝරන්න. මීටරයේ 5 V RMS ලැබේ.',
    ),
    resistor: t(
      'Choose A and B1. The 300 Ω resistor carries 0.010 A, so VR = 0.010 × 300 = 3 V.',
      'A හා B1 තෝරන්න. 300 Ω හරහා 0.010 A ගලන නිසා VR = 0.010 × 300 = 3 V යි.',
    ),
    capacitor: t(
      'Choose B2 and D. This spans only the capacitor, so the meter shows 4 V RMS.',
      'B2 හා D තෝරන්න. එවිට ධාරිත්‍රකය දෙපස පමණක් මනින නිසා 4 V RMS ලැබේ.',
    ),
    formula0: t(
      '3 + 4 assumes both peaks occur together. These voltages are 90° apart. Use √(3² + 4²).',
      '3 + 4 සඳහා ශීර්ෂ එකවර ඇති විය යුතුයි. මෙහි කලා වෙනස 90° නිසා √(3² + 4²) යොදන්න.',
    ),
    formula1: t(
      'Subtraction applies to opposite arrows. These are perpendicular, so use √(3² + 4²).',
      'අඩු කිරීම අදාළ වන්නේ ප්‍රතිවිරුද්ධ ඊතලවලටයි. මෙහි ඊතල ලම්බ නිසා √(3² + 4²) යොදන්න.',
    ),
    sum: t(
      '7 V is the path along both sides. The diagonal is shorter. √(9 + 16) = 5 V.',
      '7 V යනු පැති දෙක දිගේ දුරයි. විකර්ණය කෙටියි. √(9 + 16) = 5 V යි.',
    ),
    vector: t(
      'Square the sides, add and take the square root. √(9 + 16) = √25 = 5 V.',
      'පැති දෙකේ වර්ග එකතු කර වර්ගමූලය ගන්න. √(9 + 16) = √25 = 5 V යි.',
    ),
    limits1: t(
      '7 V requires matching phases. Small differences from 5 V can come from losses in the capacitor and the meter’s limited accuracy.',
      '7 V සඳහා සමකලාව අවශ්‍යයි. ධාරිත්‍රකයේ හානි හා මීටරයේ සීමිත නිරවද්‍යතාව නිසා 5 V ට සුළු වෙනසක් ඇති විය හැකියි.',
    ),
    limits2: t(
      'The same current flows through both series components. Component losses and meter accuracy can explain a small difference.',
      'ශ්‍රේණිගත උපාංග දෙක තුළින් එකම ධාරාව ගලයි. උපාංගවල හානි හා මීටරයේ නිරවද්‍යතාව නිසා සුළු වෙනසක් ඇති විය හැකියි.',
    ),
  };
  return { lessons, choices, hints };
}
