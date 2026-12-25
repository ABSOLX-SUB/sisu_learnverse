import { newPhaseR, phases, periodMs, phaseAction } from './phase-r-state.js';
import { timeAt, phaseTrace } from './phase-r-trace.js';
import { phaseView } from './phase-r-view.js';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';

export function openPhaseR({ t, saveScore, storage, locked, back }) {
  const s = newPhaseR(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Phase lab', 'කලා වෙනස');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-phase="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.5.1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><canvas class="scScreen" width="1200" height="900"></canvas></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('board', t('Board', 'පුවරුව'))}${b('screen', t('Screen', 'තිරය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('AC MEASUREMENTS', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Resistor phase', 'ප්‍රතිරෝධකයේ කලා වෙනස')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation · Centred sine · 100 Ω load', 'අනුකරණය · සයින් තරංගය · 100 Ω භාරය')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage'),
    screen = $('.scScreen');

  const btn = (k) => $('[data-phase="' + k + '"]');
  const model = phaseView(stage, screen, act, s);
  const views = ['home', 'top', 'board', 'screen'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let view,
    frame,
    playing = !reduced.matches,
    ms = 0.5;
  const preview = locked
    ? t('Complete 7.4.2 to save stars here.', 'මෙහි තරු සුරැකීමට 7.4.2 නිම කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const lessons = {
    demo: [
      t('Follow the two traces', 'තරංග දෙක බලමු'),
      t(
        'Yellow shows voltage across a 100 Ω resistor. Blue shows current. Pause at a crest or drag across the enlarged screen to compare the readings.',
        'කහ ඉරෙන් 100 Ω ප්‍රතිරෝධකය හරහා වෝල්ටීයතාවත් නිල් ඉරෙන් ධාරාවත් පෙන්වයි. ශීර්ෂයේදී නවතා හෝ විශාල කළ තිරය මත ඇද පාඨාංක සසඳන්න.',
      ),
    ],
    cross: [
      t('Which crosses first?', 'මුලින් ශුන්‍යය පසු කරන්නේ කුමක්ද?'),
      t(
        'Look at the upward crossings near 0 ms. Compare the timing of the solid voltage trace and the dashed current trace.',
        '0 ms ආසන්නයේ ඉහළට ශුන්‍යය පසු කරන තැන් බලන්න. වෝල්ටීයතාව දක්වන අඛණ්ඩ ඉරත් ධාරාව දක්වන කඩ ඉරත් සසඳන්න.',
      ),
    ],
    delay: [
      t('Measure the delay', 'ප්‍රමාදය මනිමු'),
      t(
        'A marks the rising voltage crossing at 0 ms. Drag B to the rising current crossing in the same cycle. Each division is 0.25 ms.',
        'A මඟින් 0 ms දී වෝල්ටීයතාව ඉහළට ශුන්‍යය පසු කරන තැන දැක්වේ. එම චක්‍රයේම ධාරාව ඉහළට ශුන්‍යය පසු කරන තැනට B අදින්න. කොටුවක් 0.25 ms යි.',
      ),
    ],
    angle: [
      t('Convert time to phase', 'කලා කෝණය සොයමු'),
      t(
        'One cycle takes 2 ms. Your markers line up at 0 ms. What is the phase difference? Use 360° × Δt ÷ T.',
        'චක්‍රයක කාලය 2 ms යි. සලකුණු දෙකම 0 ms දී සමපාත වේ. 360° × Δt ÷ T යොදා කලා වෙනස සොයන්න.',
      ),
    ],
    invert: [
      t('Reverse the display', 'පෙන්වන දිශාව මාරු කරමු'),
      t(
        'Switch on CH 2 INV to flip the current trace. At 0.50 ms, compare the voltage crest with the current trace. What phase difference appears on screen?',
        'CH 2 INV සක්‍රිය කර ධාරා තරංගය ප්‍රතිලෝම කරන්න. 0.50 ms දී වෝල්ටීයතා ශීර්ෂය හා ධාරාව සසඳන්න. තිරයේ පෙනෙන කලා වෙනස කීයද?',
      ),
    ],
    tune: [
      t('Double the frequency', 'සංඛ්‍යාතය දෙගුණ කරමු'),
      t(
        'The apparent half-cycle shift came from the display. Switch CH 2 INV off and double the original 500 Hz. Check where the traces cross zero again.',
        'චක්‍ර භාගයක වෙනස පෙනුණේ තිරයේ ප්‍රතිලෝමය නිසයි. CH 2 INV අක්‍රිය කර මුල් 500 Hz දෙගුණ කරන්න. තරංග යළි ශුන්‍යය පසු කරන තැන් බලන්න.',
      ),
    ],
    won: [
      t('Both stay in phase', 'දෙකම සමකලාවේ'),
      t(
        'At 1,000 Hz the period halves from 2 ms to 1 ms. The delay stays at 0 ms. For this ideal resistor, I = V/R at every instant, so both traces change sign together.',
        '1,000 Hz දී ආවර්ත කාලය 2 ms සිට 1 ms දක්වා අඩු වුවත් ප්‍රමාදය 0 ms යි. පරිපූර්ණ ප්‍රතිරෝධකයක සෑම මොහොතකම I = V/R නිසා දෙකම එකවර ලකුණ මාරු කරයි.',
      ),
    ],
  };
  const hints = {
    cross: t(
      'Both cross together. Dividing voltage by a positive resistance changes the scale and keeps the sign. When V is zero, I is zero too.',
      'දෙකම එකවර ශුන්‍යය පසු කරයි. ධන ප්‍රතිරෝධයකින් බෙදූ විට ලකුණ වෙනස් නොවේ. V ශුන්‍ය විට I ද ශුන්‍යයි.',
    ),
    falling: t(
      'At 1 ms the current is falling through zero. Move B left by four divisions to the upward crossing at 0 ms.',
      '1 ms දී ධාරාව පහළට ශුන්‍යය පසු කරයි. B කොටු හතරක් වමට ගෙන 0 ms දී ඉහළට යන තැන තබන්න.',
    ),
    repeat: t(
      '2 ms is the next cycle. It repeats the same phase. Use the nearest rising crossing at 0 ms to measure the delay.',
      '2 ms දී ඊළඟ චක්‍රය ඇරඹේ. එම කලාවම යළි ලැබේ. ප්‍රමාදය මැනීමට ආසන්නම ඉහළට යන තැන වන 0 ms ගන්න.',
    ),
    delay: t(
      'The dashed line must cross its centre line going up. That happens directly below A at 0 ms.',
      'කඩ ඉර මැද රේඛාව පසු කර ඉහළට යන තැන A ට කෙළින්ම පහළින් 0 ms දී ඇත.',
    ),
    angle: t(
      'Δt = 0 ms, so 360° × 0 ÷ 2 = 0°. The two channels use different units but reach zero together.',
      'Δt = 0 ms නිසා 360° × 0 ÷ 2 = 0° යි. ඒකක වෙනස් වුවත් දෙකම එකවර ශුන්‍ය වේ.',
    ),
    switch: t(
      'Turn CH 2 INV on to see the reversed trace.',
      'ප්‍රතිලෝම තරංගය බැලීමට CH 2 INV සක්‍රිය කරන්න.',
    ),
    apparent: t(
      'The actual phase difference is still 0°. The inverted display turns a crest into a trough, making the traces look 180° apart.',
      'සැබෑ කලා වෙනස තවමත් 0° යි. තිරයේ ශීර්ෂය නිම්නයක් වීම නිසා 180° ක වෙනසක් පෙනේ.',
    ),
    invert: t(
      'A crest lines up with a trough. That is half a cycle, so the display shows 360° ÷ 2 = 180°.',
      'ශීර්ෂය හා නිම්නය සමපාත වේ. මෙය චක්‍ර භාගයක් නිසා තිරයේ 360° ÷ 2 = 180° ලෙස පෙනේ.',
    ),
    restore: t(
      'Turn CH 2 INV off to see the actual current direction again.',
      'ධාරාවේ සැබෑ දිශාව යළි බැලීමට CH 2 INV අක්‍රිය කරන්න.',
    ),
    tune: t(
      '2 × 500 Hz = 1,000 Hz. Set the dial to 1,000 Hz. One cycle now takes 1 ms.',
      '2 × 500 Hz = 1,000 Hz යි. 1,000 Hz තෝරන්න. දැන් එක් චක්‍රයකට 1 ms ගත වේ.',
    ),
  };
  function draw() {
    phaseTrace(screen, s, ms);
    if (view !== 'screen') model?.refresh();
  }
  function animate() {
    cancelAnimationFrame(frame);
    draw();
    if (!playing || s.stage !== 'demo' || view === 'board') return;
    let prev = performance.now();
    function step(now) {
      if (now - prev >= 60) {
        ms = (ms + Math.min(160, now - prev) / 3500) % 2;
        prev = now;
        draw();
      }
      frame = requestAnimationFrame(step);
    }
    frame = requestAnimationFrame(step);
  }
  function show(k) {
    view = model ? k : 'screen';
    stage.classList.toggle('scFlat', view === 'screen');
    $('.mtViewport > .mtTools').style.display = view === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of views) btn(id).setAttribute('aria-pressed', view === id);
    if (view !== 'screen') model.view(view);
    animate();
  }
  function sync() {
    const k = s.stage;
    const range = $('input[type=range]');
    if (range) {
      range.value = s[range.name];
      const value = range.name === 'hz' ? s.hz + ' Hz' : s.cursor.toFixed(2) + ' ms';
      range.setAttribute('aria-valuetext', value);
      range.nextElementSibling.textContent = value;
    }
    $('.mtState').innerHTML = `<i class="on"></i> ${s.hz} Hz · ${s.inverted ? 'INV' : '100 Ω'}`;
    const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;
    $('.rmRead').innerHTML =
      item(t('Period T', 'ආවර්ත කාලය T'), periodMs(s.hz).toFixed(2) + ' ms') +
      (['delay', 'angle', 'won'].includes(k)
        ? item(t('Delay Δt', 'ප්‍රමාදය Δt'), s.cursor.toFixed(2) + ' ms')
        : item(
            t('Current · CH 2', 'ධාරාව · CH 2'),
            s.inverted ? t('Inverted', 'ප්‍රතිලෝම') : t('Normal', 'සාමාන්‍ය'),
          ));
    d.classList.toggle('prInv', s.inverted);
    if (btn('invert')) {
      btn('invert').setAttribute('aria-pressed', s.inverted);
      btn('invert').textContent = 'CH 2 INV · ' + (s.inverted ? 'ON' : 'OFF');
    }
    if (btn('play'))
      btn('play').textContent = playing ? t('Ⅱ Pause', 'Ⅱ නවතන්න') : t('▷ Play', '▷ අරඹන්න');
    if (k === 'invert')
      d.querySelectorAll('.rmChoices button').forEach((el) => (el.disabled = !s.inverted));
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      hints[s.note] ||
      (k === 'demo'
        ? s.inverted
          ? hints.apparent
          : t(
              'At +4 V, the current is 4 ÷ 100 = 0.04 A, or 40 mA. Try CH 2 INV to reverse the current display.',
              '+4 V දී ධාරාව 4 ÷ 100 = 0.04 A හෙවත් 40 mA යි. CH 2 INV මඟින් ධාරාව පෙන්වන දිශාව වෙනස් කර බලන්න.',
            )
        : k === 'won'
          ? saveScore && storage?.()
            ? t('Best stars saved to AC Measurements.', 'හොඳම තරු සුරැකුණි.')
            : preview
          : locked
            ? preview
            : '');
    model?.update();
    animate();
  }
  function render() {
    const k = s.stage,
      [heading, detail] = lessons[k];
    screen.classList.toggle('rmScrub', k === 'demo' || k === 'delay');
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : phases.indexOf(k) + ' / 5';
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;
    const hz = `<label>${t('Frequency', 'සංඛ්‍යාතය')}<input name="hz" type="range" min="250" max="1500" step="250"><output></output></label>`;
    const cursor = `<label>B<input name="cursor" type="range" min="0" max="2" step="0.25"><output></output></label>`;
    const inv = b('invert', '', 'scTrigger');
    const row = (html) => '<div class="rmChoices">' + html + '</div>';
    const answers = (values) =>
      row(values.map((n) => b('ans' + n, n + '°', 'mtSecondary')).join(''));
    $('.scControls').innerHTML = {
      demo: hz + row(inv + b('play', '', 'mtSecondary')),
      cross: row(
        b('voltage', t('Voltage', 'වෝල්ටීයතාව'), 'mtSecondary') +
          b('both', t('Together', 'එකවර'), 'mtSecondary') +
          b('current', t('Current', 'ධාරාව'), 'mtSecondary'),
      ),
      delay: cursor,
      angle: answers([90, 180, 0]),
      invert: inv + answers([180, 0, 90]),
      tune: inv + hz,
      won: '',
    }[k];
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? b('reset', t('Try again', 'නැවත උත්සාහ කරන්න'), 'mtSecondary') +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : ['delay', 'tune'].includes(k)
            ? b('check', t('Check', 'පරීක්ෂා කරන්න') + ' →', 'mtMain')
            : '';
    sync();
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) return show(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    if (k === 'play') {
      playing = !playing;
      if (view === 'board') show('home');
    } else if (k === 'more' || k === 'less')
      phaseAction(s, 'hz', s.hz + (k === 'more' ? 250 : -250));
    else if (k.startsWith('ans')) phaseAction(s, 'check', Number(k.slice(3)));
    else if (['voltage', 'both', 'current'].includes(k)) phaseAction(s, 'check', k);
    else phaseAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') {
        ms = 0.5;
        playing = !reduced.matches;
        show('home');
      }
      if (k === 'start') show(stage.clientWidth < 680 ? 'screen' : 'home');
      if (view === 'board') show('home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.mtNotice').scrollIntoView({ block: 'nearest' });
  }
  screen.onpointerdown = screen.onpointermove = (e) => {
    if (
      !e.isPrimary ||
      !['demo', 'delay'].includes(s.stage) ||
      (e.type === 'pointermove' && !screen.hasPointerCapture(e.pointerId))
    )
      return;
    const r = screen.getBoundingClientRect();
    screen.setPointerCapture(e.pointerId);
    const u = (e.clientX - r.left) / r.width;
    if (s.stage === 'delay') act('cursor', timeAt(u, 0.25));
    else {
      ms = timeAt(u, 0.01);
      if (playing) {
        playing = false;
        sync();
      } else draw();
    }
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    cancelAnimationFrame(frame);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.phase;
    if (k) act(k);
  };
  d.oninput = (e) => {
    if (e.target.type === 'range') act(e.target.name, Number(e.target.value));
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  show('home');
  render();
  return close;
}
