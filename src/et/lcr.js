import {
  parts,
  steps,
  readings,
  newLcr,
  lcrAction,
  answers,
  sweep,
  impedance,
} from './lcr-state.js';
import { lcrView } from './lcr-view.js';
import { drawLcr } from './lcr-screen.js';
import { lcrLesson } from './lcr-lesson.js';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';

export function openLcr({ t, saveScore, storage, locked, back }) {
  const s = newLcr(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('LCR meter', 'LCR මීටරය');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-lcr="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.6.1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><canvas class="scScreen" width="1200" height="900"></canvas></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('board', t('Parts', 'උපාංග'))}${b('screen', t('Screen', 'තිරය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('AC MEASUREMENTS', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('RLC measurements', 'RLC මිනුම්')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation · Isolated components · Ideal values', 'අනුකරණය · වෙන් කළ උපාංග · පරිපූර්ණ අගයන්')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage'),
    screen = $('.scScreen');

  const btn = (k) => $('[data-lcr="' + k + '"]');
  const model = lcrView(stage, screen, act, s);
  const views = ['home', 'top', 'board', 'screen'];
  let view;
  const previous = '7.5.3';
  const preview = locked
    ? t(
        'Complete ' + previous + ' to save stars here.',
        'මෙහි තරු සුරැකීමට ' + previous + ' නිම කරන්න.',
      )
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const row = (html) => '<div class="rmChoices">' + html + '</div>';
  const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;

  const { lessons, hints } = lcrLesson(t);
  const button = (key, label) => b(key, label, 'mtSecondary');
  const group = (key, values) =>
    row(
      values
        .map((v, i) => b(key + v, key === 'part' ? '0' + (i + 1) : v, 'scTrigger', false))
        .join(''),
    );
  const dial = `<label>${t('Frequency', 'සංඛ්‍යාතය')}<input name="hz" type="range" min="500" max="3000" step="250"><output></output></label>`;
  const names = {
    R: t('Resistor', 'ප්‍රතිරෝධකය'),
    L: t('Coil', 'දඟරය'),
    C: t('Capacitor', 'ධාරිත්‍රකය'),
  };
  function show(k) {
    view = model ? k : 'screen';
    stage.classList.toggle('scFlat', view === 'screen');
    $('.mtViewport > .mtTools').style.display = view === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of views) btn(id).setAttribute('aria-pressed', view === id);
    if (view !== 'screen') model.view(view);
  }
  function sync() {
    const k = s.stage;
    const val = impedance(s.hz);
    const hz = (s.hz / 1000).toFixed(2) + ' kHz';
    const slider = $('input[name=hz]');
    if (slider) {
      slider.value = s.hz;
      slider.setAttribute('aria-valuetext', hz);
      slider.nextElementSibling.textContent = hz;
    }
    for (const field of ['part', 'mode'])
      for (const part of parts) btn(field + part)?.setAttribute('aria-pressed', s[field] === part);
    $('.mtState').innerHTML = `<i class="on"></i> ${hz} · ${s.part ? names[s.part] : 'LCR'}`;
    const read = $('.rmRead');
    if (sweep(s))
      read.innerHTML = ['R', 'L', 'C']
        .map((id) => item(id === 'R' ? 'R' : 'X' + id, val[id].toFixed(1) + ' Ω'))
        .join('');
    else if (parts.includes(k))
      read.innerHTML =
        item(t('Selected', 'තේරීම'), s.part ? names[s.part] : '—') +
        item(t('Reading', 'පාඨාංකය'), s.part && s.part === s.mode ? readings[s.part] : '—');
    else if (k === 'zero')
      read.innerHTML =
        item(t('Test frequency', 'සංඛ්‍යාතය'), hz) + item(t('Fixture', 'සම්බන්ධය'), 'OPEN');
    else read.innerHTML = ['R', 'L', 'C'].map((id) => item(id, readings[id])).join('');
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note && s.note !== 'setup');
    note.textContent =
      hints[s.note] ||
      (k === 'won'
        ? saveScore && storage?.()
          ? t('Best stars saved to AC Measurements.', 'හොඳම තරු සුරැකුණි.')
          : preview
        : k === 'demo'
          ? t(
              'R stays constant. The solid line shows the coil and the dotted curve shows the capacitor.',
              'R නියතයි. අඛණ්ඩ ඉර දඟරයත් තිත් වක්‍රය ධාරිත්‍රකයත් පෙන්වයි.',
            )
          : k === 'R'
            ? t(
                'Brown · black · brown gives 100 Ω. Gold indicates ±5%.',
                'දුඹුරු · කළු · දුඹුරු යනු 100 Ω යි. රන් පැහැය ±5% දක්වයි.',
              )
            : locked
              ? preview
              : '');
    drawLcr(screen, s);
    model?.update();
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
    const bank = t('Component bay', 'උපාංග අංකය') + group('part', parts);
    $('.scControls').innerHTML =
      k === 'demo'
        ? dial + row(parts.map((p) => b('part' + p, names[p], 'scTrigger', false)).join(''))
        : parts.includes(k)
          ? bank + t('Meter mode', 'මීටර ක්‍රමය') + group('mode', ['R', 'L', 'C'])
          : k === 'tune'
            ? dial
            : answers[k]
              ? row(answers[k].map((a, i) => button('ans' + i, a)).join(''))
              : '';
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : k === 'zero'
            ? b('zero', t('ZERO · Compensate leads', 'ZERO · මිනුම් දෝෂ ඉවත් කරන්න'), 'mtMain')
            : parts.includes(k)
              ? b('record', t('Record reading', 'පාඨාංකය සටහන් කරන්න') + ' →', 'mtMain')
              : k === 'tune'
                ? b('check', t('Check', 'පරීක්ෂා කරන්න') + ' →', 'mtMain')
                : '';
    sync();
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) return show(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    if (k === 'more' || k === 'less') lcrAction(s, 'hz', s.hz + (k === 'more' ? 250 : -250));
    else if (k.startsWith('ans')) lcrAction(s, 'answer', Number(k.slice(3)));
    else if (k.startsWith('part') || k.startsWith('mode')) lcrAction(s, k.slice(0, 4), k.slice(4));
    else lcrAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset' || k === 'start') show('home');
      if (s.stage === 'henry' || s.stage === 'tune')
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
    const r = screen.getBoundingClientRect(),
      x = (1200 * (e.clientX - r.left)) / r.width,
      y = (900 * (e.clientY - r.top)) / r.height;
    if (s.stage === 'demo' && y >= 119 && y <= 280)
      act('part' + ['R', 'L', 'C'][Math.floor(x / 400)]);
    if (parts.includes(s.stage) && y > 406 && y < 624) act('part' + parts[Math.floor(x / 400)]);
    if (['demo', 'tune'].includes(s.stage) && y > 300 && y < 800) {
      screen.setPointerCapture(e.pointerId);
      act('hz', Math.max(500, Math.min(3000, 500 + 250 * Math.round((x - 130) / 100))));
    }
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.lcr;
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
