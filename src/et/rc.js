import {
  newRc,
  steps,
  rcAction,
  pairs,
  ports,
  active,
  adjustable,
  maxDial,
  rcValues,
  meter,
} from './rc-state.js';
import { drawRc, sockets, plotDial } from './rc-screen.js';
import { rcLesson } from './rc-lesson.js';
import { rcView } from './rc-view.js';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openRc({ t, saveScore, storage, locked, back }) {
  const s = newRc(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Voltage lab', 'වෝල්ටීයතා මිනුම්');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-rc="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab rcLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.6.2</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><canvas class="scScreen" width="1200" height="900"></canvas></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('board', t('Parts', 'උපාංග'))}${b('screen', t('Screen', 'තිරය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('AC MEASUREMENTS', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Series RC circuit', 'ශ්‍රේණි RC පරිපථය')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation · Ideal RC · 1 kHz sine', 'අනුකරණය · පරිපූර්ණ RC · 1 kHz සයින් තරංගය')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage'),
    screen = $('.scScreen');

  const btn = (k) => $('[data-rc="' + k + '"]');
  const model = rcView(stage, screen, act, s);
  const views = ['home', 'top', 'board', 'screen'];
  let view;
  const previous = '7.6.1';
  const preview = locked
    ? t(
        'Complete ' + previous + ' to save stars here.',
        'මෙහි තරු සුරැකීමට ' + previous + ' නිම කරන්න.',
      )
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const row = (html) => '<div class="rmChoices">' + html + '</div>';
  const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;

  const { lessons, choices, hints } = rcLesson(t);
  const button = (key, label) => b(key, label, 'mtSecondary');

  function show(k) {
    view = model ? k : 'screen';
    stage.classList.toggle('scFlat', view === 'screen');
    $('.mtViewport > .mtTools').style.display = view === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of views) btn(id).setAttribute('aria-pressed', view === id);
    if (view !== 'screen') model.view(view);
  }

  let frame,
    playing = !matchMedia('(prefers-reduced-motion: reduce)').matches,
    cycles = 0;
  function draw() {
    drawRc(screen, s, cycles);
    if (view !== 'screen') model?.update();
  }
  function animate() {
    cancelAnimationFrame(frame);
    draw();
    if (!playing || s.stage !== 'demo') return;
    let prev = performance.now();
    function tick(now) {
      if (now - prev > 65) {
        cycles = (cycles + Math.min(160, now - prev) / 6000) % 1;
        prev = now;
        draw();
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    const k = s.stage,
      { r, c, v } = rcValues(s),
      reading = meter(s);
    const slider = $('input[name=dial]');
    if (slider) {
      slider.value = s.dial;
      slider.nextElementSibling.textContent = s.dial.toFixed(1) + ' V';
      slider.setAttribute('aria-valuetext', slider.nextElementSibling.textContent);
    }
    if (btn('play'))
      btn('play').textContent = playing ? t('Ⅱ Pause', 'Ⅱ නවතන්න') : t('▷ Play', '▷ අරඹන්න');
    for (const id of ports) btn('pin' + id)?.setAttribute('aria-pressed', s.pins.includes(id));
    $('.mtState').textContent = active(s)
      ? '1 kHz · 10 mA RMS'
      : t('Output off', 'සැපයුම විසන්ධියි');
    const read = $('.rmRead');
    if (k === 'link' || pairs[k])
      read.innerHTML =
        item(t('Terminals', 'අග්‍ර'), s.pins.join(' – ') || '—') +
        item('AC · RMS', reading == null ? '—' : reading.toFixed(2) + ' V');
    else if (k === 'scale') read.innerHTML = item('R', '300 Ω') + item('f', '1 kHz');
    else
      read.innerHTML =
        item('VR', r.toFixed(1) + ' V') +
        item('VC', c.toFixed(1) + ' V') +
        item(
          k === 'vector' ? t('Arrow', 'ඊතලය') : 'VS',
          k === 'formula' ? '?' : (k === 'vector' ? s.dial : v).toFixed(2) + ' V',
        );
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note && s.note !== 'select');
    note.textContent =
      hints[s.note] ||
      (k === 'won'
        ? saveScore && storage?.()
          ? t('Best stars saved to AC Measurements.', 'හොඳම තරු සුරැකුණි.')
          : preview
        : k === 'demo'
          ? t(
              'The trainer varies capacitance at constant current. The grid shows RMS values. The waves show instantaneous voltage over one cycle.',
              'ධාරාව නියතව තබා ධාරිතාව වෙනස් කෙරේ. ජාලකයේ RMS අගයන් හා තරංගවල එක් චක්‍රයක ක්ෂණික වෝල්ටීයතා දැක්වේ.',
            )
          : k === 'vector'
            ? t(
                'Use the dial or open Screen to drag along the diagonal.',
                'බොත්තම භාවිත කරන්න හෝ තිරය විවෘත කර විකර්ණය දිගේ අදින්න.',
              )
            : locked
              ? preview
              : '');
    animate();
  }
  function render() {
    const k = s.stage,
      [heading, detail] = lessons[k];
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + ' / ' + (steps.length - 2);
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;

    const dial = `<label>${k === 'vector' ? 'VS' : 'VC'}<input name="dial" type="range" min="0" max="${maxDial(s)}" step="0.5"><output></output></label>`;
    $('.scControls').innerHTML = adjustable(s)
      ? dial + (k === 'demo' ? button('play', '') : '')
      : k === 'link' || pairs[k]
        ? row(ports.map((id) => b('pin' + id, id, 'scTrigger', false)).join(''))
        : choices[k]
          ? choices[k].map((a, i) => button('ans' + i, a)).join('')
          : '';
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : choices[k]
            ? ''
            : b(
                'check',
                (k === 'link'
                  ? t('Connect jumper', 'අග්‍ර යා කරන්න')
                  : pairs[k]
                    ? t('Record reading', 'පාඨාංකය සටහන් කරන්න')
                    : t('Check', 'පරීක්ෂා කරන්න')) + ' →',
                'mtMain',
              );
    sync();
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) {
      show(k);
      draw();
      return;
    }
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    if (k === 'play') playing = !playing;
    else if (k === 'more' || k === 'less')
      rcAction(s, 'dial', s.dial + (k === 'more' ? 0.5 : -0.5));
    else if (k.startsWith('ans')) rcAction(s, 'answer', Number(k.slice(3)));
    else if (k.startsWith('pin')) rcAction(s, 'pin', k.slice(3));
    else rcAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') {
        cycles = 0;
        playing = !matchMedia('(prefers-reduced-motion: reduce)').matches;
        show('home');
      }
      if (k === 'start') cycles = 0.25;
      if (['link', 'tune', 'source', 'formula'].includes(s.stage))
        show(stage.clientWidth < 680 ? 'screen' : 'home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.mtNotice').scrollIntoView({ block: 'nearest' });
  }
  screen.onpointerdown = screen.onpointermove = (e) => {
    if (!e.isPrimary || (e.type === 'pointermove' && !screen.hasPointerCapture(e.pointerId)))
      return;
    const bounds = screen.getBoundingClientRect();
    const x = (1200 * (e.clientX - bounds.left)) / bounds.width,
      y = (900 * (e.clientY - bounds.top)) / bounds.height;
    if (s.stage === 'link' || pairs[s.stage]) {
      const i = sockets.findIndex(([a, b]) => Math.hypot(a - x, b - y) < 105);
      if (i >= 0) act('pin' + ports[i]);
    } else if (adjustable(s) && (x < 650 || screen.hasPointerCapture(e.pointerId))) {
      screen.setPointerCapture(e.pointerId);
      act('dial', Math.min(maxDial(s), Math.max(0, plotDial(s, x, y))));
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
    const k = e.target.closest('button')?.dataset.rc;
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
