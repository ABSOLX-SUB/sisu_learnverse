import { initialScope, controls, settings, scopeAction } from './scope-state.js';
import { drawTrace, cursorAt } from './scope-trace.js';
import { scopeView } from './scope-view.js';
import { earned } from './workshop.js';
import './scope.css';

export function openScope({ t, saveScore, storage, back }) {
  const s = initialScope(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Oscilloscope', 'දෝලනේක්ෂය');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-scope="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.4.1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><canvas class="scScreen" width="1200" height="900"></canvas></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('screen', t('Screen', 'තිරය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('AC MEASUREMENTS', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Read a sine wave', 'සයින් තරංගය කියවමු')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation · Ideal sine wave · 1× probe', 'අනුකරණය · පරිපූර්ණ සයින් තරංගය · 1× ප්‍රෝබය')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage'),
    screen = $('.scScreen'),
    ctx = screen.getContext('2d');
  const model = scopeView(stage, screen, s, adjust);
  const btn = (k) => $('[data-scope="' + k + '"]');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const units = {
    volts: 'V/div',
    time: 'ms/div',
    hz: 'Hz',
    amplitude: 'V',
    high: 'V',
    low: 'V',
    cursor: 'ms',
  };
  const labels = {
    volts: t('Vertical', 'සිරස් පරිමාණය'),
    time: t('Time base', 'කාල පරිමාණය'),
    hz: t('Generator', 'සංඥා ජනකය'),
    amplitude: t('Amplitude', 'විස්තාරය'),
    high: t('A · Crest', 'A · ශීර්ෂය'),
    low: t('B · Trough', 'B · නිම්නය'),
    cursor: t('Time guide', 'කාල රේඛාව'),
  };
  const lessons = {
    demo: [
      t('Explore the controls', 'පාලක අත්හදා බලමු'),
      t(
        'Raise the generator frequency to fit more cycles on screen. Now change the time base. Does the signal itself change?',
        'සංඥා ජනකයේ සංඛ්‍යාතය වැඩි කර තිරයේ චක්‍ර ගණන බලන්න. දැන් කාල පරිමාණය වෙනස් කරන්න. සංඥාවත් වෙනස් වේද?',
      ),
    ],
    setup: [
      t('Stabilise the trace', 'තරංගය ස්ථාවර කරමු'),
      t(
        'Turn on the rising-edge trigger. Set the vertical scale to 2 V/div and the time base to 0.25 ms/div so the whole wave fits.',
        'තරංගය ඉහළ යන විට ක්‍රියා කරන TRIG බොත්තම සක්‍රිය කරන්න. සිරස් පරිමාණය 2 V/div හා කාල පරිමාණය 0.25 ms/div ලෙස සකසන්න.',
      ),
    ],
    span: [
      t('Measure peak to peak', 'ශීර්ෂ අතර වෝල්ටීයතාව මනිමු'),
      t(
        'Drag A to a crest and B to a trough. Count the vertical divisions between them. What is the voltage difference?',
        'A ශීර්ෂයටත් B නිම්නයටත් ඇද ගෙන යන්න. අතර ඇති සිරස් කොටස් ගණන් කරන්න. වෝල්ටීයතා වෙනස කීයද?',
      ),
    ],
    peak: [
      t('Find the amplitude', 'විස්තාරය සොයමු'),
      t(
        'You measured 8 V peak to peak. B is now on the zero line. How far above zero is the crest?',
        'ශීර්ෂ අතර වෝල්ටීයතාව 8 V යි. දැන් B ඇත්තේ ශුන්‍ය රේඛාව මතයි. එතැන් සිට ශීර්ෂයට වෝල්ටීයතා වෙනස කීයද?',
      ),
    ],
    period: [
      t('Mark one period', 'එක් ආවර්තයක් ලකුණු කරමු'),
      t(
        'The trace starts at zero and rises. Move the second guide to the next point where the trace crosses zero going up.',
        'තරංගය ශුන්‍යයේ සිට ඉහළ යයි. නැවත ඉහළ යමින් ශුන්‍යය පසු කරන පළමු තැනට දෙවැනි රේඛාව ගෙන යන්න.',
      ),
    ],
    match: [
      t('Match the frequency', 'සංඛ්‍යාතය ගළපමු'),
      t(
        'One cycle spans 4 divisions × 0.25 ms = 1 ms. Use f = 1/T with T in seconds. Tune the pink reference until every crest matches the yellow signal.',
        'එක් චක්‍රයක කාලය කොටස් 4 × 0.25 ms = 1 ms යි. T තත්පරවලින් ගෙන f = 1/T යොදන්න. රෝස තරංගයේ සියලු ශීර්ෂ කහ තරංගය සමඟ ගළපන්න.',
      ),
    ],
    won: [
      t('Signal matched', 'තරංග ගැළපුණා'),
      t(
        'The wave swings from −4 V to +4 V. Its amplitude is 4 V and its peak-to-peak voltage is 8 V. One cycle takes 0.001 s, so 1,000 cycles fit in one second.',
        'තරංගය −4 V සිට +4 V දක්වා වෙනස් වේ. විස්තාරය 4 V හා ශීර්ෂ අතර වෝල්ටීයතාව 8 V යි. චක්‍රයකට තත්පර 0.001 ක් ගත වන නිසා තත්පරයකට චක්‍ර 1,000 ක් ඇත.',
      ),
    ],
  };
  const feedback = {
    trigger: t(
      'TRIG starts each sweep at the same rising zero crossing. Switch it on to align the sweeps.',
      'සෑම වාරයකම තරංගය ඉහළ යමින් ශුන්‍යය පසු කරන විට ඇඳීම ඇරඹීමට TRIG සක්‍රිය කරන්න.',
    ),
    scale: t(
      'Each square should represent 2 V vertically and 0.25 ms horizontally. The scales change the view, not the source.',
      'එක් කොටුවක සිරස් අගය 2 V හා තිරස් අගය 0.25 ms ලෙස සකසන්න. පරිමාණ වෙනස් කළත් සංඥාව එලෙසම පවතී.',
    ),
    guides: t(
      'The highest point is two squares above zero (+4 V). The lowest is two below (−4 V). Place both guides there.',
      'ඉහළම ලක්ෂ්‍යය ශුන්‍යයට කොටු දෙකක් ඉහළින් (+4 V) හා පහළම ලක්ෂ්‍යය කොටු දෙකක් පහළින් (−4 V) ඇත. රේඛා එහි තබන්න.',
    ),
    number: t('Enter the voltage difference in volts.', 'වෝල්ටීයතා වෙනස වෝල්ට්වලින් ඇතුළත් කරන්න.'),
    span: t(
      'Subtract the trough from the crest. 4 − (−4) = 8 V. That’s four divisions at 2 V each.',
      'ශීර්ෂයෙන් නිම්නයේ අගය අඩු කරන්න. 4 − (−4) = 8 V. එනම් 2 V බැගින් කොටස් හතරකි.',
    ),
    peak: t(
      'Amplitude measures just one side of this centred wave. 8 V ÷ 2 = 4 V.',
      'විස්තාරය යනු මැද සිට එක් පැත්තකට ඇති අගයයි. 8 V ÷ 2 = 4 V.',
    ),
    half: t(
      'At 0.5 ms the trace is falling. That is half a cycle. Go two more squares to the rising crossing at 1 ms.',
      '0.5 ms දී තරංගය පහළ යයි. එය චක්‍ර භාගයකි. තවත් කොටු දෙකකින් 1 ms දී තරංගය ඉහළ යයි.',
    ),
    double: t(
      '2 ms covers two cycles. Stop at the first repeat, 1 ms.',
      '2 ms තුළ චක්‍ර දෙකක් ඇත. පළමු චක්‍රය අවසන් වන 1 ms තෝරන්න.',
    ),
    period: t(
      'Move four squares from the left. At 4 × 0.25 ms = 1 ms the wave crosses zero in the same direction.',
      'වමේ සිට කොටු හතරක් යන්න. 4 × 0.25 ms = 1 ms දී එකම දිශාවට ශුන්‍යය පසු වේ.',
    ),
    match: t(
      'Convert 1 ms to 0.001 s. Then 1 ÷ 0.001 = 1,000 Hz. Set the generator to 1,000 Hz.',
      '1 ms යනු තත්පර 0.001 යි. එවිට 1 ÷ 0.001 = 1,000 Hz. ජනකය 1,000 Hz ට සකසන්න.',
    ),
  };
  let frame, mode, held;
  function draw() {
    cancelAnimationFrame(frame);
    const moving = !s.trigger && !reduced.matches;
    drawTrace(ctx, s, moving ? (performance.now() / 2600) % 1 : 0);
    if (mode !== 'screen') model?.update();
    if (moving) {
      const start = performance.now();
      function tick(now) {
        if (now - start >= 50) draw();
        else frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    }
  }
  function view(k) {
    mode = model ? k : 'screen';
    stage.classList.toggle('scFlat', mode === 'screen');
    $('.mtViewport > .mtTools').style.display = mode === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of ['home', 'top', 'screen']) btn(id).setAttribute('aria-pressed', id === mode);
    if (mode !== 'screen') model.view(mode);
    draw();
  }
  function adjust(k, value) {
    if (!controls[s.stage].includes(k)) return;
    if (value === undefined && settings[k]) {
      const a = settings[k];
      value = a[(a.indexOf(s[k]) + 1) % a.length];
    }
    if (value !== undefined && value === s[k] && !s.note) return;
    scopeAction(s, k, value);
    sync();
  }
  function sync() {
    for (const el of d.querySelectorAll('input[type=range]')) {
      const k = el.name;
      el.value = settings[k].indexOf(s[k]);
      const value = s[k] + ' ' + units[k];
      el.setAttribute('aria-valuetext', value);
      el.nextElementSibling.textContent = value;
    }
    if (btn('trigger')) {
      btn('trigger').setAttribute('aria-pressed', s.trigger);
      btn('trigger').textContent = '↑ TRIG   ·   ' + (s.trigger ? 'ON' : 'OFF');
    }
    $('.mtState').innerHTML =
      `<i class="${s.trigger ? 'on' : ''}"></i> CH 1 · ${s.trigger ? 'TRIG' : 'AUTO'}`;
    const notice = $('.mtNotice');
    notice.classList.toggle('mtWarn', !!s.note);
    notice.textContent =
      feedback[s.note] ||
      (s.stage === 'won'
        ? saveScore && storage?.()
          ? t('Best stars saved to AC Measurements.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.')
        : s.stage === 'demo'
          ? s.amplitude > 3 * s.volts
            ? t(
                'The peaks are off screen. Increase V/div to see the full wave.',
                'ශීර්ෂ තිරයෙන් පිටතයි. සම්පූර්ණ තරංගය බැලීමට V/div වැඩි කරන්න.',
              )
            : t(
                'The generator changes the signal. The two scales change how much of it you see.',
                'ජනකය සංඥාව වෙනස් කරයි. පරිමාණ දෙකෙන් වෙනස් වන්නේ තිරයේ පෙනෙන ප්‍රමාණයයි.',
              )
          : '');
    draw();
  }
  function render() {
    const k = s.stage,
      [heading, detail] = lessons[k];
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : Object.keys(lessons).indexOf(k) + ' / 5';
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;
    let tools = controls[k]
      .map((key) =>
        key === 'trigger'
          ? b('trigger', '', 'scTrigger')
          : `<label>${labels[key]}<input type="range" name="${key}" min="0" max="${settings[key].length - 1}" step="1"><output></output></label>`,
      )
      .join('');
    if (k === 'span')
      tools += `<label>Vpp<input name="answer" type="text" inputmode="decimal" autocomplete="off" maxlength="8"><b>V</b></label>`;
    $('.scControls').innerHTML = tools;
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? b('again', t('Try again', 'නැවත උත්සාහ කරන්න'), 'mtSecondary') +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : k === 'peak'
            ? [2, 8, 4].map((v) => b('peak' + v, v + ' V', 'mtSecondary')).join('')
            : b('check', t('Check', 'පරීක්ෂා කරන්න') + ' →', 'mtMain');
    sync();
  }
  function act(k) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (['home', 'screen', 'top'].includes(k)) return view(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    if (k === 'trigger') return adjust(k);
    const prev = s.stage;
    const raw = $('[name=answer]')?.value.trim().replace(',', '.');
    if (k.startsWith('peak')) scopeAction(s, 'check', Number(k.slice(4)));
    else scopeAction(s, k === 'again' ? 'reset' : k, raw ? Number(raw) : undefined);
    if (s.stage !== prev || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (s.stage === 'demo') view('home');
      if (s.stage === 'span' && stage.clientWidth < 720) view('screen');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.mtNotice').scrollIntoView({ block: 'nearest' });
  }
  screen.onpointerdown = screen.onpointermove = (e) => {
    if (!e.isPrimary || (!held && e.type === 'pointermove')) return;
    const r = screen.getBoundingClientRect();
    const pos = cursorAt(s, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height, held);
    if (pos) {
      held = pos[0];
      screen.setPointerCapture(e.pointerId);
      adjust(...pos);
    }
  };
  screen.onlostpointercapture = () => (held = null);
  d.onclick = (e) => {
    const key = e.target.closest('button')?.dataset.scope;
    if (key) act(key);
  };
  d.oninput = (e) => {
    const { name, value } = e.target;
    if (settings[name]) adjust(name, settings[name][Number(value)]);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.name === 'answer') act('check');
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    cancelAnimationFrame(frame);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  view('home');
  render();
  return close;
}
