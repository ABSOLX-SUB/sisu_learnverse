import { newPhaseC, capacitorSteps, capacitorAction, capacitorSample } from './phase-c-state.js';
import { openPhaseLab } from './phase-lab.js';

export function openPhaseC(options) {
  return openPhaseLab(options, {
    create: newPhaseC,
    phases: capacitorSteps,
    action: capacitorAction,
    sample: capacitorSample,
    load: 'capacitor',
    meter: ({ chargeUC }) => (Math.abs(chargeUC) < 0.005 ? 0 : chargeUC).toFixed(2) + ' µC',
    code: '7.5.2',
    previous: '7.5.1',
    step: 0.05,
    cursorMax: 0.5,
    checks: ['delay', 'angle'],
    title: ['Capacitor phase', 'ධාරිත්‍රකයේ කලා වෙනස'],
    subtitle: [
      'Simulation · Ideal 1 µF capacitor · 4 V peak',
      'අනුකරණය · පරිපූර්ණ 1 µF ධාරිත්‍රකය · ශීර්ෂය 4 V',
    ],
    badge: () => '1 µF',
    content,
  });
}

function content({ s, t, b, btn, row, item }) {
  const lessons = {
    demo: [
      t('Watch the capacitor charge', 'ආරෝපණය වන අයුරු බලමු'),
      t(
        'Yellow shows voltage and blue shows current. Pause at the voltage crest. The plates hold the most charge there. What happens to the current?',
        'කහ ඉරෙන් වෝල්ටීයතාවත් නිල් ඉරෙන් ධාරාවත් දැක්වේ. වෝල්ටීයතා ශීර්ෂයේදී නවතන්න. එවිට තහඩුවල ආරෝපණය උපරිමයි. ධාරාවට කුමක් සිදු වේද?',
      ),
    ],
    cross: [
      t('Which signal leads?', 'පෙරට යන්නේ කුමක්ද?'),
      t(
        'Time runs from left to right. Compare the two marked upward zero crossings. Which signal reaches its crossing first?',
        'කාලය වමේ සිට දකුණට වැඩි වේ. ඉහළට ශුන්‍යය පසු කරන සලකුණු දෙක සසඳන්න. මුලින්ම ශුන්‍යය පසු කරන්නේ කුමක්ද?',
      ),
    ],
    delay: [
      t('Measure the lead', 'කාල පරතරය මනිමු'),
      t(
        'A marks the rising current crossing. Drag B to the next rising voltage crossing on the yellow trace. Each large division is 0.25 ms.',
        'A මඟින් ධාරාව ඉහළට ශුන්‍යය පසු කරන තැන දැක්වේ. කහ ඉර ඊළඟට ඉහළට ශුන්‍යය පසු කරන තැනට B අදින්න. විශාල කොටුවක් 0.25 ms යි.',
      ),
    ],
    angle: [
      t('Match the pink trace', 'රෝස තරංගය ගළපමු'),
      t(
        'The gap is 0.25 ms in a 1 ms cycle. Use 360° × Δt ÷ T to set the lead. Align the dashed pink trial wave with the blue current trace.',
        '1 ms චක්‍රයක කාල පරතරය 0.25 ms යි. 360° × Δt ÷ T මඟින් කලා කෝණය සොයන්න. රෝස කඩ ඉර නිල් ධාරා තරංගයට ගළපන්න.',
      ),
    ],
    peak: [
      t('At the voltage crest', 'වෝල්ටීයතා ශීර්ෂයේදී'),
      t(
        'The current leads by 90°. At 0.50 ms the voltage reaches +4 V and the charge reaches +4 µC. What is the current at that instant?',
        'ධාරාව 90° ක් පෙරට යයි. 0.50 ms දී වෝල්ටීයතාව +4 V වන අතර ආරෝපණය +4 µC වේ. ඒ මොහොතේ ධාරාව කීයද?',
      ),
    ],
    tune: [
      t('Double the frequency', 'සංඛ්‍යාතය දෙගුණ කරමු'),
      t(
        'Set the generator to 2,000 Hz. The current still leads by a quarter cycle. What time gap now separates A and B?',
        'ජනකය 2,000 Hz ට සකසන්න. ධාරාව තවමත් චක්‍රයෙන් හතරෙන් එකක් පෙරට යයි. දැන් A හා B අතර කාල පරතරය කීයද?',
      ),
    ],
    won: [
      t('One quarter of a cycle', 'චක්‍රයෙන් හතරෙන් එකක්'),
      t(
        'At 1 kHz the lead was 0.25 ms. At 2 kHz it is 0.125 ms. Both represent 90°. Current peaks when voltage rises fastest and falls to zero at the voltage crest.',
        '1 kHz දී කාල පරතරය 0.25 ms යි. 2 kHz දී එය 0.125 ms යි. දෙකේම කලා වෙනස 90° යි. වෝල්ටීයතාව වේගයෙන්ම ඉහළ යන විට ධාරාව උපරිම වන අතර වෝල්ටීයතා ශීර්ෂයේදී ධාරාව ශුන්‍ය වේ.',
      ),
    ],
  };
  const hints = {
    cross: t(
      'The blue crossing at A is to the left of B. Current crosses first. When the voltage rises through zero, the current is already at its positive peak.',
      'නිල් ඉරේ A සලකුණ B ට වම් පසින් ඇත. ධාරාව මුලින් ශුන්‍යය පසු කරයි. වෝල්ටීයතාව ඉහළට ශුන්‍යය පසු කරන විට ධාරාව ධන උපරිමයේ ඇත.',
    ),
    together: t(
      'In a capacitor, current depends on how quickly voltage changes. The current crosses zero at A, before the voltage crosses at B.',
      'ධාරිත්‍රකයේ ධාරාව වෝල්ටීයතාව වෙනස් වන වේගය මත රඳා පවතී. වෝල්ටීයතාව B හි ශුන්‍යය පසු කිරීමට පෙර ධාරාව A හි ශුන්‍යය පසු කරයි.',
    ),
    delay: t(
      'Move one large division right from A. The yellow line rises through zero at 0.25 ms.',
      'A සිට දකුණට විශාල කොටුවක් යන්න. 0.25 ms දී කහ ඉර ඉහළට ශුන්‍යය පසු කරයි.',
    ),
    half: t(
      '0.50 ms marks the voltage peak. Move one division left to the upward crossing at 0.25 ms.',
      '0.50 ms දී ඇත්තේ වෝල්ටීයතා ශීර්ෂයයි. එක් කොටුවක් වමට ගොස් 0.25 ms දී ශුන්‍යය පසු කරන තැන තෝරන්න.',
    ),
    opposite: t(
      '180° would mean half a cycle. The measured gap is a quarter of a cycle, so use 360° ÷ 4 = 90°.',
      '180° යනු චක්‍ර භාගයකි. මෙහි පරතරය චක්‍රයෙන් හතරෙන් එකක් නිසා 360° ÷ 4 = 90° යි.',
    ),
    angle: t(
      'Divide the measured gap by the period. 360° × 0.25 ÷ 1 = 90°. Set the lead to 90°.',
      'කාල පරතරය ආවර්ත කාලයෙන් බෙදන්න. 360° × 0.25 ÷ 1 = 90° නිසා 90° තෝරන්න.',
    ),
    peak: t(
      'Current is the rate of change of charge. At the crest, charge stops increasing before it decreases, so current is 0 mA.',
      'ධාරාව යනු ආරෝපණය වෙනස් වීමේ ශීඝ්‍රතාවයි. ශීර්ෂයේදී ආරෝපණය වැඩි වීම නතර වී අඩු වීමට පෙර ඒ මොහොතේ ධාරාව 0 mA යි.',
    ),
    frequency: t(
      'Double 1,000 Hz to 2,000 Hz before comparing the time gap.',
      'කාල පරතරය සැසඳීමට පෙර 1,000 Hz දෙගුණ කර 2,000 Hz තෝරන්න.',
    ),
    period: t(
      '0.50 ms is the whole period at 2 kHz. Divide it by four to find the 0.125 ms lead.',
      '2 kHz දී 0.50 ms යනු මුළු ආවර්ත කාලයයි. එය හතරෙන් බෙදූ විට 0.125 ms ලැබේ.',
    ),
    tune: t(
      'Doubling frequency halves the period. The lead halves too, from 0.25 ms to 0.125 ms.',
      'සංඛ්‍යාතය දෙගුණ කළ විට ආවර්ත කාලය අඩක් වේ. කාල පරතරයත් 0.25 ms සිට 0.125 ms දක්වා අඩු වේ.',
    ),
  };
  const frequency = `<label>${t('Frequency', 'සංඛ්‍යාතය')}<input name="hz" type="range" min="500" max="2000" step="250"><output></output></label>`;
  const answers = (values, unit) =>
    row(values.map((n) => b('ans' + n, n + unit, 'mtSecondary')).join(''));
  function tools(k) {
    return {
      demo:
        frequency +
        row(
          b('play', '', 'mtSecondary') +
            b('crest', t('Find crest', 'ශීර්ෂය සොයන්න'), 'mtSecondary'),
        ),
      cross: row(
        b('voltage', t('Voltage', 'වෝල්ටීයතාව'), 'mtSecondary') +
          b('current', t('Current', 'ධාරාව'), 'mtSecondary') +
          b('both', t('Together', 'එකවර'), 'mtSecondary'),
      ),
      delay:
        '<label>B<input name="cursor" type="range" min="0" max="0.5" step="0.05"><output></output></label>',
      angle: `<label>${t('Lead', 'කලා කෝණය')}<input name="angle" type="range" min="0" max="180" step="15"><output></output></label>`,
      peak: answers([-25.1, 0, 25.1], ' mA'),
      tune: frequency + answers([0.25, 0.125, 0.5], ' ms'),
      won: '',
    }[k];
  }
  function readout(k) {
    if (k === 'delay' || k === 'angle' || k === 'won')
      return item(
        t('Lead Δt', 'කාල පරතරය Δt'),
        k === 'won' ? '0.125 ms' : s.cursor.toFixed(2) + ' ms',
      );
    if (k === 'tune') {
      for (const gap of [0.25, 0.125, 0.5]) btn('ans' + gap).disabled = s.hz !== 2000;
      return item(t('Phase lead', 'කලා කෝණය'), '90°');
    }
    if (k === 'cross') return item(t('Scale', 'පරිමාණය'), '0.25 ms/div');
    return item(t('Charge Q', 'ආරෝපණය Q'), k === 'peak' ? '4.00 µC' : '');
  }
  const tip = () =>
    t(
      'Q = CV. Current measures how fast charge changes. Use Find crest to freeze the readings at maximum positive charge.',
      'Q = CV. ධාරාවෙන් මැනෙන්නේ ආරෝපණය වෙනස් වන වේගයයි. උපරිම ධන ආරෝපණයේදී පාඨාංක නැවත්වීමට ශීර්ෂය සොයන්න තෝරන්න.',
    );
  return { lessons, hints, tools, readout, tip };
}
