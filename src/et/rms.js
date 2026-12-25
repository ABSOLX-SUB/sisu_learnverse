import { initialRms, rmsAction, rmsValues, phases } from './rms-state.js';
import { rmsView } from './rms-view.js';
import { rmsTrace } from './rms-trace.js';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';

export function openRms({ t, saveScore, storage, locked, back }) {
  const s = initialRms(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('RMS lab', 'RMS පරීක්ෂණය');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-rms="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.4.2</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><canvas class="scScreen" width="1200" height="900"></canvas></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('meter', t('Meter', 'මීටරය'))}${b('screen', t('Screen', 'තිරය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('AC MEASUREMENTS', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Peak and RMS voltage', 'ශීර්ෂ හා RMS වෝල්ටීයතා')}</h2>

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

  const btn = (k) => $('[data-rms="' + k + '"]');
  const model = rmsView(stage, screen, act, s);
  const views = ['home', 'top', 'meter', 'screen'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let view,
    frame,
    playing = !reduced.matches,
    ms = 0.25;
  const preview = locked
    ? t('Complete 7.4.1 to save stars here.', 'මෙහි තරු සුරැකීමට 7.4.1 නිම කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const lessons = {
    demo: [
      t('Follow one cycle', 'එක් චක්‍රයක් බලමු'),
      t(
        'Yellow shows voltage. Pink shows power in a 100 Ω resistor. Watch the dots as voltage goes negative. Why does the resistor still heat up?',
        'කහ රේඛාව වෝල්ටීයතාවත් රෝස රේඛාව 100 Ω ප්‍රතිරෝධකයේ බලයත් පෙන්වයි. වෝල්ටීයතාව ඍණ වන විටත් ප්‍රතිරෝධකය රත් වන්නේ ඇයි?',
      ),
    ],
    peak: [
      t('Read the peak', 'ශීර්ෂ අගය කියවමු'),
      t(
        'The sine wave spans 8 V from trough to crest. Measure from zero to the crest on the yellow trace. Which voltage goes into Vpeak ÷ √2?',
        'සයින් තරංගයේ නිම්නයේ සිට ශීර්ෂය දක්වා වෙනස 8 V යි. කහ තරංගයේ ශුන්‍යයේ සිට ශීර්ෂයට මනින්න. Vpeak ÷ √2 සඳහා යොදන අගය කීයද?',
      ),
    ],
    heat: [
      t('Match the heating', 'තාපන බලය ගළපමු'),
      t(
        'The peak is 4 V. What steady DC voltage would produce the same average heating in this resistor? For a centred sine wave, divide the peak by √2.',
        'ශීර්ෂ අගය 4 V යි. එම සාමාන්‍ය තාපන බලයම ලබා දෙන DC වෝල්ටීයතාව කීයද? ශුන්‍යය වටා දෝලනය වන සයින් තරංගයට ශීර්ෂ අගය √2 න් බෙදන්න.',
      ),
    ],
    mode: [
      t('Check the meter mode', 'මීටරය සකසමු'),
      t(
        'You predicted 2.83 V RMS. The meter starts in DC mode and reads zero. Turn the selector to measure the AC voltage, then check the reading.',
        'ඔබ ගණනය කළ RMS අගය 2.83 V යි. DC මාදිලියේ මීටරය ශුන්‍යය පෙන්වයි. AC වෝල්ටීයතාව මැනීමට තේරීම් ස්විචය හරවා පාඨාංකය පරීක්ෂා කරන්න.',
      ),
    ],
    tune: [
      t('Tune the generator', 'ජනකය සකසමු'),
      t(
        'Set the peak-to-peak voltage until meter A reads 4.24 V AC. Watch the dashed lines for RMS voltage and average power as you turn the dial.',
        'A මීටරය 4.24 V AC පෙන්වන තෙක් Vpp වෙනස් කරන්න. කඩ ඉරි මඟින් RMS වෝල්ටීයතාව හා සාමාන්‍ය බලය වෙනස් වන අයුරු බලන්න.',
      ),
    ],
    compare: [
      t('Compare two meters', 'මීටර දෙක සසඳමු'),
      t(
        'Keep the input fixed and switch to meter B. Using the displayed 4.24 V as the reference, what is the absolute percentage difference?',
        'ආදානය වෙනස් නොකර B මීටරයට මාරු වන්න. තිරයේ 4.24 V සමුද්දේශ අගය ලෙස ගෙන වෙනසේ විශාලත්වය ප්‍රතිශතයක් ලෙස සොයන්න.',
      ),
    ],
    won: [
      t('Measurement complete', 'මිනුම සම්පූර්ණයි'),
      t(
        '12 Vpp gives a 6 V peak. For this sine wave, 6 ÷ √2 ≈ 4.24 V RMS. Meter B reads 4.20 V, which is 0.04 V lower. 100 × 0.04 ÷ 4.24 ≈ 0.94%.',
        '12 Vpp සඳහා ශීර්ෂය 6 V යි. එවිට 6 ÷ √2 ≈ 4.24 V RMS යි. B මීටරය 4.20 V පෙන්වයි. වෙනස 0.04 V යි. 100 × 0.04 ÷ 4.24 ≈ 0.94% යි.',
      ),
    ],
  };
  const hints = {
    peak: t(
      '8 V includes both halves of the swing. The centre is at zero, so the positive peak is 8 ÷ 2 = 4 V.',
      '8 V තුළ දෙපැත්තම ඇතුළත් වේ. මැද ශුන්‍යය නිසා ධන ශීර්ෂය 8 ÷ 2 = 4 V යි.',
    ),
    constant: t(
      '4 V is the highest voltage. A constant 4 V gives 160 mW, twice the 80 mW average here. Use 4 ÷ √2 ≈ 2.83 V.',
      '4 V යනු උපරිම අගයයි. නියත 4 V දී බලය 160 mW යි. එය මෙහි සාමාන්‍ය බලය වන 80 mW මෙන් දෙගුණයකි. 4 ÷ √2 ≈ 2.83 V ගන්න.',
    ),
    twice: t(
      '5.66 V comes from using the full 8 V span. First halve it to get 4 V, then divide by √2 to get 2.83 V.',
      '8 V සම්පූර්ණ අගය යෙදුවොත් 5.66 V ලැබේ. පළමුව 8 ÷ 2 = 4 V ගන්න. පසුව √2 න් බෙදූ විට 2.83 V යි.',
    ),
    dc: t(
      'DC mode averages the signed voltage. The two halves cancel. Select V AC to measure 2.83 V RMS.',
      'DC මාදිලියේදී ධන හා ඍණ අගයන්ගේ සාමාන්‍යය ශුන්‍යයයි. 2.83 V RMS මැනීමට V AC තෝරන්න.',
    ),
    tune: t(
      'Work backwards. 4.24 × √2 ≈ 6 V peak. The span is twice the peak, so set Vpp to 12 V.',
      'ආපසු ගණනය කරන්න. 4.24 × √2 ≈ 6 V යි. Vpp ශීර්ෂයේ දෙගුණයක් නිසා 12 V සකසන්න.',
    ),
    swap: t(
      'Switch to B to see its reading before comparing.',
      'සැසඳීමට පෙර B මීටරයේ පාඨාංකය බලන්න.',
    ),
    compare: t(
      'Subtract the readings first. 4.24 − 4.20 = 0.04 V. Divide by the reference, then multiply by 100. The result is 0.94%.',
      'පාඨාංක දෙකේ වෙනස 4.24 − 4.20 = 0.04 V යි. එය 4.24 න් බෙදා 100 න් ගුණ කළ විට 0.94% ලැබේ.',
    ),
  };
  function draw() {
    rmsTrace(screen, s, s.stage === 'demo' ? ms : null);
    if (view !== 'screen') model?.refresh();
  }
  function animate() {
    cancelAnimationFrame(frame);
    draw();
    if (s.stage !== 'demo' || !playing || view === 'meter') return;
    let prev = performance.now();
    function step(now) {
      if (now - prev >= 60) {
        ms = (ms + Math.min(160, now - prev) / 4000) % 2;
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
    const { reading, peak, meanMW } = rmsValues(s);
    const k = s.stage;
    screen.classList.toggle('rmScrub', k === 'demo');
    const slider = $('[name=vpp]');
    if (slider) {
      slider.value = s.vpp;
      slider.nextElementSibling.textContent = s.vpp + ' V';
    }
    const meterLabel = t('Meter', 'මීටරය') + ' ' + s.meter + ' · ' + (s.ac ? 'AC' : 'DC');
    $('.mtState').innerHTML = `<i class="on"></i> 1 kHz · ${s.vpp} Vpp`;
    const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;
    $('.rmRead').innerHTML =
      k === 'peak'
        ? item('Vpp', '8 V') + item(t('Scale', 'පරිමාණය'), '2 V/div')
        : k === 'heat'
          ? item(t('Peak', 'ශීර්ෂය'), '4 V') + item(t('Mean power', 'සාමාන්‍ය බලය'), '80 mW')
          : item(meterLabel, reading.toFixed(2) + ' V') +
            (['compare', 'won'].includes(k)
              ? item(t('Reference', 'සමුද්දේශය'), '4.24 V')
              : item(t('Mean power', 'සාමාන්‍ය බලය'), Number(meanMW.toFixed(2)) + ' mW'));
    if (btn('mode')) {
      btn('mode').textContent = s.ac ? 'V AC  →  V DC' : 'V DC  →  V AC';
      btn('mode').classList.toggle('rmAc', s.ac);
    }
    if (btn('swap')) {
      btn('swap').textContent =
        s.meter === 'A'
          ? t('Switch to meter B', 'B මීටරයට මාරු වන්න')
          : t('Switch to meter A', 'A මීටරයට මාරු වන්න');
      d.querySelectorAll('.rmChoices button').forEach((el) => (el.disabled = s.meter !== 'B'));
    }
    if (btn('play'))
      btn('play').textContent = playing ? t('Ⅱ Pause', 'Ⅱ නවතන්න') : t('▷ Play', '▷ අරඹන්න');
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      hints[s.note] ||
      (k === 'demo'
        ? t(
            'Power is V²/R. Both +' +
              peak +
              ' V and −' +
              peak +
              ' V give ' +
              peak * peak * 10 +
              ' mW. The dashed lines mark RMS voltage and average power.',
            'බලය V²/R යි. +' +
              peak +
              ' V හා −' +
              peak +
              ' V දෙකේදීම බලය ' +
              peak * peak * 10 +
              ' mW යි. කඩ ඉරිවලින් RMS වෝල්ටීයතාව හා සාමාන්‍ය බලය දැක්වේ.',
          )
        : k === 'won'
          ? saveScore && storage?.()
            ? t('Best stars saved to AC Measurements.', 'හොඳම තරු සුරැකුණි.')
            : preview
          : k === 'compare'
            ? '100 × |A − B| / A'
            : locked
              ? preview
              : '');
    model?.update(s);
    animate();
  }
  function render() {
    const k = s.stage,
      [title, desc] = lessons[k];
    const badge =
      k === 'won'
        ? '★ ' + earned(s.errors) + ' / 3'
        : k === 'demo'
          ? t('Free play', 'නිදහස් පුහුණුව')
          : phases.indexOf(k) + ' / 5';
    $('.mtGuide').innerHTML = `<span class="mtStep">${badge}</span><h3>${title}</h3><p>${desc}</p>`;
    const slider = `<label>Vpp<input name="vpp" type="range" min="2" max="12" step="1"><output></output></label>`;
    const mode = b('mode', '', 'scTrigger'),
      swap = b('swap', '', 'mtSecondary');
    const choices = (arr, unit) =>
      '<div class="rmChoices">' +
      arr.map((v) => b('ans' + v, v + unit, 'mtSecondary')).join('') +
      '</div>';
    $('.scControls').innerHTML = {
      demo: slider + '<div class="rmChoices">' + mode + b('play', '', 'mtSecondary') + '</div>',
      peak: choices([8, 4, 16], ' V'),
      heat: choices([2.83, 5.66, 4], ' V'),
      mode,
      tune: slider,
      compare: swap + choices([4, 9.4, 0.94], '%'),
      won: swap,
    }[k];
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? b('reset', t('Try again', 'නැවත උත්සාහ කරන්න'), 'mtSecondary') +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : ['mode', 'tune'].includes(k)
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
      if (view === 'meter') show('home');
    } else if (k === 'more' || k === 'less') rmsAction(s, 'vpp', s.vpp + (k === 'more' ? 1 : -1));
    else if (k.startsWith('ans')) rmsAction(s, 'check', Number(k.slice(3)));
    else rmsAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') {
        playing = !reduced.matches;
        ms = 0.25;
        show('home');
      }
      if (k === 'start') show(stage.clientWidth < 680 ? 'screen' : 'home');
      if (s.stage === 'mode' && model) show('home');
      if (s.stage === 'tune' && view === 'meter') show('home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.mtNotice').scrollIntoView({ block: 'nearest' });
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    cancelAnimationFrame(frame);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  screen.onpointerdown = screen.onpointermove = (e) => {
    if (
      !e.isPrimary ||
      s.stage !== 'demo' ||
      (e.type === 'pointermove' && !screen.hasPointerCapture(e.pointerId))
    )
      return;
    const rect = screen.getBoundingClientRect();
    screen.setPointerCapture(e.pointerId);
    ms = Math.max(0, Math.min(2, ((1200 * (e.clientX - rect.left)) / rect.width - 105) / 510));
    if (playing) {
      playing = false;
      sync();
    } else draw();
  };
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.rms;
    if (k) act(k);
  };
  d.oninput = (e) => {
    if (e.target.name === 'vpp') act('vpp', Number(e.target.value));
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
