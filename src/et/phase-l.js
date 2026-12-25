import {
  newPhaseL,
  inductorSteps,
  inductorAction,
  inductorSample,
  coilModel,
  windingLabel,
} from './phase-l-state.js';
import { openPhaseLab } from './phase-lab.js';

export function openPhaseL(options) {
  return openPhaseLab(options, {
    create: newPhaseL,
    phases: inductorSteps,
    action: inductorAction,
    sample: inductorSample,
    load: 'inductor',
    model: coilModel,
    meter: ({ energyUJ }) => energyUJ.toFixed(2) + ' µJ',
    crest: (s) => coilModel(s).delay + 250 / s.hz,
    code: '7.5.3',
    previous: '7.5.2',
    step: 0.05,
    cursorMax: 0.5,
    checks: ['delay', 'angle', 'winding'],
    title: ['Inductor phase', 'ප්‍රේරකයේ කලා වෙනස'],
    subtitle: [
      'Simulation · Series RL model · 4 V peak',
      'අනුකරණය · ශ්‍රේණිගත RL ආකෘතිය · ශීර්ෂය 4 V',
    ],
    badge: (s) => '20 mH · ' + (s.winding ? windingLabel : '0 Ω'),
    content,
  });
}

function content({ s, t, b, btn, row, item }) {
  const lessons = {
    demo: [
      t('Watch the magnetic field', 'චුම්බක ක්ෂේත්‍රය බලමු'),
      t(
        'Yellow shows voltage and blue shows current. Pause at peak current to see the energy stored in the coil. Switch on winding resistance and compare the two waves.',
        'කහ ඉර වෝල්ටීයතාවත් නිල් ඉර ධාරාවත් පෙන්වයි. ධාරාව උපරිම වන විට නවත්වා දඟරයේ ගබඩා වූ ශක්තිය බලන්න. දඟරයේ ප්‍රතිරෝධය එක් කර තරංග සසඳන්න.',
      ),
    ],
    cross: [
      t('Which signal leads?', 'පෙරට යන්නේ කුමක්ද?'),
      t(
        'Start with the ideal coil. Read from left to right. Which signal rises through zero first, the yellow voltage or the blue current?',
        'පරිපූර්ණ දඟරයෙන් අරඹමු. වමේ සිට දකුණට බලන්න. මුලින්ම ඉහළට ශුන්‍යය පසු කරන්නේ කහ වෝල්ටීයතා තරංගය ද නිල් ධාරා තරංගය ද?',
      ),
    ],
    delay: [
      t('Measure the delay', 'ප්‍රමාදය මනිමු'),
      t(
        'A marks the rising voltage crossing. Drag B to the next rising zero crossing of the blue current. Each large division is 0.25 ms.',
        'A හිදී වෝල්ටීයතාව ඉහළට ශුන්‍යය පසු කරයි. නිල් ධාරා තරංගය ඊළඟට ඉහළට ශුන්‍යය පසු කරන තැනට B ගෙන යන්න. එක් විශාල කොටුවක් 0.25 ms යි.',
      ),
    ],
    angle: [
      t('Match the pink trace', 'රෝස තරංගය ගළපමු'),
      t(
        'The delay is 0.25 ms in a 1 ms cycle. Calculate 360° × Δt ÷ T. Set the lag until the dashed pink wave matches the blue current.',
        '1 ms චක්‍රයේ ප්‍රමාදය 0.25 ms යි. 360° × Δt ÷ T මඟින් කලා කෝණය සොයන්න. රෝස කඩ ඉර නිල් ධාරා තරංගයට ගළපන්න.',
      ),
    ],
    winding: [
      t('Add winding resistance', 'දඟරයේ ප්‍රතිරෝධය එක් කරමු'),
      t(
        'Press + R. The grey trace keeps the ideal current for comparison. With frequency still at 1 kHz, move B to the new rising zero crossing of the blue trace.',
        '+ R ඔබන්න. අළු ඉරෙන් පරිපූර්ණ දඟරයේ ධාරාව දැක්වේ. සංඛ්‍යාතය 1 kHz හි තබා නිල් තරංගය දැන් ඉහළට ශුන්‍යය පසු කරන තැනට B ගෙන යන්න.',
      ),
    ],
    lag: [
      t('Find the new lag', 'නව කලා කෝණය සොයමු'),
      t(
        'With resistance, the delay has fallen to 0.20 ms. How many degrees does current now lag voltage in a 1 ms cycle?',
        'ප්‍රතිරෝධය නිසා ප්‍රමාදය 0.20 ms දක්වා අඩු වී ඇත. 1 ms චක්‍රයේ දැන් ධාරාව වෝල්ටීයතාවට වඩා අංශක කීයක් පසුපසින් තිබේද?',
      ),
    ],
    explain: [
      t('Why did the lag shrink?', 'කලා වෙනස අඩු වූයේ ඇයි?'),
      t(
        'The green dashed trace shows the voltage across the resistance. Compare its peaks with the blue current. Which voltage is in phase with current?',
        'කොළ කඩ ඉරෙන් ප්‍රතිරෝධය දෙපස වෝල්ටීයතාව දැක්වේ. එහි ශීර්ෂ නිල් ධාරා තරංගය සමඟ සසඳන්න. ධාරාව සමඟ සමකලාවේ ඇත්තේ කුමන වෝල්ටීයතාව ද?',
      ),
    ],
    won: [
      t('From 90° to 72°', '90° සිට 72° දක්වා'),
      t(
        'In the ideal coil, voltage leads current by a quarter cycle. Winding resistance adds a voltage that peaks with current. The total voltage now leads by 72°, a delay of 0.20 ms at 1 kHz.',
        'පරිපූර්ණ දඟරයේ වෝල්ටීයතාව චක්‍රයෙන් හතරෙන් එකක් ඉදිරියෙන් සිටී. ප්‍රතිරෝධය නිසා ධාරාව සමඟම උපරිම වන වෝල්ටීයතාවක් එකතු වේ. මුළු වෝල්ටීයතාව දැන් 72° ක් ඉදිරියෙන් සිටී. 1 kHz දී ධාරාවේ ප්‍රමාදය 0.20 ms යි.',
      ),
    ],
  };
  const hints = {
    cross: t(
      'A is left of B. Voltage crosses zero first. Current is still negative at A and reaches zero later at B.',
      'A පිහිටන්නේ B ට වමින්. වෝල්ටීයතාව මුලින්ම ශුන්‍යය පසු කරයි. A හිදී ධාරාව තවමත් ඍණයි. එය B හිදී ශුන්‍ය වේ.',
    ),
    together: t(
      'The crossings are separate. Voltage rises through zero at A while current is at its negative peak. Choose voltage.',
      'ශුන්‍යය පසු කරන තැන් වෙනස්. A හිදී වෝල්ටීයතාව ශුන්‍යය පසු කරන විට ධාරාව ඍණ ශීර්ෂයේ ඇත. වෝල්ටීයතාව තෝරන්න.',
    ),
    delay: t(
      'Follow the blue curve upwards to zero, one large division after A. Set B to 0.25 ms.',
      'A ට පසු එක් විශාල කොටුවක දුරින් නිල් ඉර ඉහළට ශුන්‍යය පසු කරයි. B සලකුණ 0.25 ms ට ගෙන යන්න.',
    ),
    half: t(
      'At 0.50 ms current is at its peak. Move left to the zero crossing at 0.25 ms.',
      '0.50 ms දී ධාරාව උපරිමයි. වමට ගොස් ශුන්‍යය පසු කරන 0.25 ms තෝරන්න.',
    ),
    opposite: t(
      '180° is half a cycle. The delay is a quarter cycle, so set 360° ÷ 4 = 90°.',
      '180° යනු චක්‍ර භාගයකි. ප්‍රමාදය චක්‍රයෙන් හතරෙන් එකක් නිසා 360° ÷ 4 = 90° තෝරන්න.',
    ),
    angle: t(
      'Divide the delay by the period. 360° × 0.25 ÷ 1 = 90°. Set the lag to 90°.',
      'ප්‍රමාදය ආවර්ත කාලයෙන් බෙදන්න. 360° × 0.25 ÷ 1 = 90° නිසා 90° තෝරන්න.',
    ),
    switch: t(
      'Press + R to include the winding resistance before measuring again.',
      'නැවත මැනීමට පෙර + R ඔබා දඟරයේ ප්‍රතිරෝධය එක් කරන්න.',
    ),
    winding: t(
      'The grey crossing is the old one. The blue crossing moved 0.05 ms left. Set B to 0.25 − 0.05 = 0.20 ms.',
      'අළු ඉර පැරණි තරංගයයි. නිල් ඉර ශුන්‍යය පසු කරන තැන 0.05 ms වමට ගොස් ඇත. B සඳහා 0.25 − 0.05 = 0.20 ms තෝරන්න.',
    ),
    lag: t(
      '90° was the ideal lag. With resistance use the new delay. 360° × 0.20 ÷ 1 = 72°.',
      '90° යනු පරිපූර්ණ දඟරයේ කලා වෙනසයි. නව ප්‍රමාදයට අනුව 360° × 0.20 ÷ 1 = 72° යි.',
    ),
    difference: t(
      '18° is the decrease. Subtract it from the original 90° to get the new lag of 72°.',
      '18° යනු අඩු වූ කෝණයයි. එය මුල් 90° න් අඩු කළ විට නව කෝණය 72° වේ.',
    ),
    inductive: t(
      'The ideal inductive voltage leads by 90°. The resistor voltage follows V = IR and peaks with current. Choose R.',
      'පරිපූර්ණ ප්‍රේරකයේ වෝල්ටීයතාව 90° ක් ඉදිරියෙන් ඇත. V = IR අනුව ප්‍රතිරෝධයේ වෝල්ටීයතාව ධාරාව සමඟ උපරිම වේ. R තෝරන්න.',
    ),
    sum: t(
      'Total voltage leads by 72°. Only the resistive part V = IR crosses zero with the current. Choose R.',
      'මුළු වෝල්ටීයතාව 72° ක් ඉදිරියෙන් ඇත. ධාරාව සමඟ ශුන්‍යය පසු කරන්නේ V = IR වන ප්‍රතිරෝධක කොටසයි. R තෝරන්න.',
    ),
  };
  const choice = (id, label) => b(id, label, 'mtSecondary');
  const toggle = b('coil', '+ R', 'scTrigger', false);
  const cursor =
    '<label>B<input name="cursor" type="range" min="0" max="0.5" step="0.05"><output></output></label>';
  function tools(k) {
    return {
      demo:
        `<label>${t('Frequency', 'සංඛ්‍යාතය')}<input name="hz" type="range" min="500" max="2000" step="250"><output></output></label>` +
        row(choice('play', '') + choice('crest', t('Peak current', 'උපරිම ධාරාව'))) +
        toggle,
      cross: row(
        choice('voltage', t('Voltage', 'වෝල්ටීයතාව')) +
          choice('current', t('Current', 'ධාරාව')) +
          choice('both', t('Together', 'එකවර')),
      ),
      delay: cursor,
      angle: `<label>${t('Lag', 'කලා කෝණය')}<input name="angle" type="range" min="0" max="180" step="15"><output></output></label>`,
      winding: toggle + cursor,
      lag: row([90, 72, 18].map((n) => choice('ans' + n, n + '°')).join('')),
      explain: row(
        choice('ans2', t('Across L', 'L දෙපස')) +
          choice('ans3', t('Total', 'මුළු අගය')) +
          choice('ans1', t('Across R', 'R දෙපස')),
      ),
      won: '',
    }[k];
  }
  function readout(k) {
    if (btn('coil')) {
      btn('coil').setAttribute('aria-pressed', s.winding);
      btn('coil').classList.toggle('rmAc', s.winding);
      btn('coil').textContent = s.winding
        ? t('✓ Winding resistance on', '✓ දඟරයේ ප්‍රතිරෝධය එක් කර ඇත') + ' · ' + windingLabel
        : t('+ R   Add winding resistance', '+ R   දඟරයේ ප්‍රතිරෝධය එක් කරන්න');
    }
    if (k === 'demo') return item(t('Field energy', 'ක්ෂේත්‍ර ශක්තිය'), '');
    if (k === 'cross') return item(t('Scale', 'පරිමාණය'), '0.25 ms/div');
    if (k === 'won' || k === 'explain') return item(t('Current lag', 'කලා වෙනස'), '72°');
    return item(t('Delay Δt', 'ප්‍රමාදය Δt'), s.cursor.toFixed(2) + ' ms');
  }
  const tip = () =>
    t(
      'Energy = ½LI². The field reverses with current. Energy peaks in either direction and falls to zero when current is zero.',
      'ශක්තිය = ½LI². ධාරාවේ දිශාව මාරු වන විට ක්ෂේත්‍රයේ දිශාව ද මාරු වේ. දෙදිශාවේම උපරිම ධාරාවේදී ශක්තිය උපරිමයි. ධාරාව ශුන්‍ය වන විට ශක්තිය ද ශුන්‍ය වේ.',
    );
  return { lessons, hints, tools, readout, tip };
}
