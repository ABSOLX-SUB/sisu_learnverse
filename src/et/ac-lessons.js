import { experiment, screen, describe, sample } from './ac-display.js';

export function acLessons(t) {
  const view = (label, body, example, id, step, value = 0) => ({
    label,
    body,
    example,
    state: experiment(id, step, value),
  });
  return [
    {
      kind: 'scope',
      title: t('Read an oscilloscope', 'දෝලනේක්ෂය කියවමු'),
      quiz: [
        t('Why match two rising crossings?', 'ඉහළට ශුන්‍යය පසු කරන තැන් දෙකක් ගළපන්නේ ඇයි?'),
        t(
          'The next falling crossing is only half a cycle away. Matching the direction gives a complete cycle.',
          'ඊළඟට පහළට ශුන්‍යය පසු කරන්නේ චක්‍ර අඩකදීයි. එකම දිශාව ගළපන විට සම්පූර්ණ චක්‍රයක් ලැබේ.',
        ),
      ],
      views: [
        view(
          t('Height', 'උස'),
          t(
            'The green trace shows voltage over time. Each vertical division represents 2 V. Compare the distance from zero to the crest with the full distance between the gold lines.',
            'කොළ රේඛාව කාලය සමඟ වෝල්ටීයතාව වෙනස් වන අයුරු පෙන්වයි. එක් සිරස් කොටසක් 2 V යි. ශුන්‍යයේ සිට ශීර්ෂයට දුර හා රන් රේඛා අතර මුළු දුර සසඳන්න.',
          ),
          t(
            'A crest two divisions above zero gives a 4 V peak. The trough is equally far below zero.',
            'ශුන්‍යයට කොටස් දෙකක් ඉහළින් ශීර්ෂය ඇති නිසා එහි අගය 4 V යි. නිම්නය එම දුරම පහළින් ඇත.',
          ),
          21,
          0,
          8,
        ),
        view(
          t('Period', 'ආවර්තය'),
          t(
            'Start at the left edge where the voltage rises through zero. The white cursor marks the next upward crossing. Count the horizontal divisions in between.',
            'වම් කෙළවරේ ඉහළට ශුන්‍යය පසු කරන තැනින් පටන් ගන්න. සුදු සලකුණ ඊළඟ එවැනි ස්ථානයයි. අතර ඇති තිරස් කොටස් ගණන් කරන්න.',
          ),
          t(
            'The graph spans 2 ms and contains two cycles. Each takes 1 ms.',
            '2 ms ක කාලය තුළ චක්‍ර දෙකක් ඇත. එකකට 1 ms ගත වේ.',
          ),
          21,
          2,
          1,
        ),
        view(
          t('RMS', 'සඵල අගය'),
          t(
            'RMS tells us which steady DC voltage gives the same heating in a fixed resistor. For a centred sine wave, divide the peak by √2.',
            'නියත ප්‍රතිරෝධකයක සමාන තාපන බලයක් දෙන සරල ධාරා වෝල්ටීයතාව RMS අගයයි. ශුන්‍යය වටා දෝලනය වන සයින් තරංගයක ශීර්ෂ අගය √2 න් බෙදන්න.',
          ),
          t(
            'At a peak of 6 V, the RMS meter reads 4.24 V. The average signed voltage over a full cycle is zero.',
            'ශීර්ෂ අගය 6 V දී RMS පාඨාංකය 4.24 V යි. සම්පූර්ණ චක්‍රයක ලකුණ සහිත වෝල්ටීයතාවේ සාමාන්‍යය ශුන්‍ය වේ.',
          ),
          22,
          2,
          12,
        ),
      ],
    },
    {
      kind: 'phase',
      title: t('Which trace comes first?', 'පළමුව එන්නේ කුමන තරංගයද?'),
      quiz: [
        t('What does a quarter cycle mean in degrees?', 'චක්‍රයකින් හතරෙන් එකක් අංශක කීයද?'),
        t(
          '360° ÷ 4 = 90°. Doubling frequency halves the time interval for this same angle.',
          '360° ÷ 4 = 90° යි. සංඛ්‍යාතය දෙගුණ කළ විට එම කෝණයේ කාල පරතරය අඩක් වේ.',
        ),
      ],
      views: [
        view(
          t('Resistor', 'ප්‍රතිරෝධකය'),
          t(
            'The solid green trace is voltage. The dashed gold trace is current on its own scale. Compare the times of the peaks. In a resistor they coincide.',
            'අඛණ්ඩ කොළ රේඛාව වෝල්ටීයතාවයි. රන් කඩ ඉර වෙනම පරිමාණයකින් දැක්වූ ධාරාවයි. ප්‍රතිරෝධකයක ශීර්ෂ එකම මොහොතේ ඇති වේ.',
          ),
          t(
            'Both traces rise through zero together, even though they have different heights.',
            'උස වෙනස් වුවත් තරංග දෙකම එකවර ඉහළට ශුන්‍යය පසු කරයි.',
          ),
          23,
          3,
          1000,
        ),
        view(
          t('Capacitor', 'ධාරිත්‍රකය'),
          t(
            'At A the current rises through zero. At B the voltage does the same. Current leads because it depends on the rate of change of voltage.',
            'A හිදී ධාරාවත් B හිදී වෝල්ටීයතාවත් ඉහළට ශුන්‍යය පසු කරයි. ධාරාව වෝල්ටීයතා වෙනස් වීමේ ශීඝ්‍රතාව මත රඳා පවතින නිසා ඉදිරියෙන් පවතී.',
          ),
          t(
            'At the voltage crest the slope vanishes. The capacitor current is zero there.',
            'වෝල්ටීයතාව උපරිම වන තැන බෑවුම ශුන්‍යයි. එහිදී ධාරාවත් ශුන්‍ය වේ.',
          ),
          24,
          0,
        ),
        view(
          t('Coil', 'දඟරය'),
          t(
            'Here A marks the voltage crossing. The current crossing at B is later because the coil opposes changes in current.',
            'මෙහි A වලින් වෝල්ටීයතාව ශුන්‍යය පසු කරන තැන පෙන්වයි. දඟරය ධාරා වෙනස් වීමට විරුද්ධ වන නිසා ධාරාව B හිදී පසුව ශුන්‍යය පසු කරයි.',
          ),
          t(
            'At 1 kHz a delay of 0.25 ms is a quarter cycle. Switch back to the capacitor to compare the order.',
            '1 kHz දී 0.25 ms ප්‍රමාදය චක්‍රයෙන් හතරෙන් එකකි. අනුපිළිවෙළ සැසඳීමට නැවත ධාරිත්‍රකය තෝරන්න.',
          ),
          25,
          0,
        ),
      ],
    },
    {
      kind: 'components',
      title: t('Frequency and reactance', 'සංඛ්‍යාතය හා ප්‍රතික්‍රියාකතාව'),
      quiz: [
        t(
          'Which reactance falls as frequency rises?',
          'සංඛ්‍යාතය වැඩි වන විට අඩු වන්නේ කුමන ප්‍රතික්‍රියාකතාවද?',
        ),
        t(
          'Capacitive reactance. Frequency appears in the denominator of XC = 1 ÷ (2πfC).',
          'ධාරිත්‍රක ප්‍රතික්‍රියාකතාවයි. XC = 1 ÷ (2πfC) හි සංඛ්‍යාතය හරයේ ඇත.',
        ),
      ],
      views: [
        view(
          '1 kHz',
          t(
            'The three bars compare resistance, inductive reactance and capacitive reactance in ohms. Note the units on the left before calculating.',
            'තීරු තුනෙන් ප්‍රතිරෝධය, ප්‍රේරක හා ධාරිත්‍රක ප්‍රතික්‍රියාකතා ඕම්වලින් සසඳයි. ගණනයට පෙර වමේ ඒකක බලන්න.',
          ),
          t(
            'The same 10 mH coil can be written as 0.010 H. A 1 µF capacitor is 0.000001 F.',
            '10 mH දඟරය 0.010 H ලෙසත් 1 µF ධාරිත්‍රකය 0.000001 F ලෙසත් ලිවිය හැකියි.',
          ),
          26,
          3,
          1,
        ),
        view(
          '2 kHz',
          t(
            'Compare the bars after doubling frequency. XL = 2πfL grows while XC = 1 ÷ (2πfC) shrinks.',
            'සංඛ්‍යාතය දෙගුණ කළ පසු තීරු සසඳන්න. XL = 2πfL වැඩි වන අතර XC = 1 ÷ (2πfC) අඩු වේ.',
          ),
          t(
            'The ideal resistor stays at 100 Ω in both tests.',
            'පරීක්ෂණ දෙකේදීම පරිපූර්ණ ප්‍රතිරෝධකය 100 Ω ලෙස පවතී.',
          ),
          26,
          3,
          2,
        ),
        view(
          t('RC triangle', 'RC ත්‍රිකෝණය'),
          t(
            'In a series RC circuit, the resistor voltage points right and the capacitor voltage points down. Their vector sum is the white diagonal.',
            'ශ්‍රේණි RC පරිපථයේ ප්‍රතිරෝධක වෝල්ටීයතාව දකුණටත් ධාරිත්‍රක වෝල්ටීයතාව පහළටත් දක්වමු. ඒවායේ දෛශික එකතුව සුදු විකර්ණයයි.',
          ),
          t(
            'Find its length with VS = √(VR² + VC²). Keep all three voltages in RMS units.',
            'VS = √(VR² + VC²) මඟින් දිග සොයන්න. වෝල්ටීයතා තුනම RMS ලෙස ගන්න.',
          ),
          27,
          4,
        ),
      ],
    },
  ];
}
export function lessonDisplay(view, t) {
  const cursor = view.state.id < 26
    ? '<g data-sweep><path d="M0 54V210" stroke="#fff" opacity=".72" stroke-width="2"/><circle r="7" fill="#59edca" stroke="#fff" stroke-width="2"/><circle r="6" fill="#ffcb60" stroke="#fff" stroke-width="2"/></g>'
    : '';
  return `<g transform="translate(0 55)">${screen(view.state)}${cursor}</g><text x="320" y="365" fill="#b4d6fa" font-size="24" text-anchor="middle">${describe(view.state, t)}</text>`;
}
export function sweep(plot, state, ms) {
  const cursor = plot.querySelector('[data-sweep]');
  const { volts, current } = sample(state, ms);
  cursor.setAttribute('transform', `translate(${64 + ms * 256},0)`);
  cursor.children[1].setAttribute('cy', 132 - 13 * volts);
  cursor.children[2].setAttribute('visibility', state.dual ? 'visible' : 'hidden');
  cursor.children[2].setAttribute('cy', 132 - 13 * 2.6 * current);
}
