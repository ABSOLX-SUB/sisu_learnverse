import { timeAt, phaseTrace } from './phase-trace.js';
import { periodMs } from './phase-r-state.js';
import { phaseView } from './phase-view.js';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';

export function openPhaseLab({ t, saveScore, storage, locked, back }, config) {
  const { phases, action: phaseAction, code, previous, step } = config;
  const s = config.create(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Phase lab', 'කලා වෙනස');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-phase="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; ${code}</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><canvas class="scScreen" width="1200" height="900"></canvas></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('board', t('Board', 'පුවරුව'))}${b('screen', t('Screen', 'තිරය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('AC MEASUREMENTS', 'ප්‍රත්‍යාවර්ත ධාරා මිනුම්') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t(...config.title)}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t(...config.subtitle)}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage'),
    screen = $('.scScreen');

  const btn = (k) => $('[data-phase="' + k + '"]');
  const model = phaseView(stage, screen, act, s, config);
  const views = ['home', 'top', 'board', 'screen'];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let view,
    frame,
    meterFrame,
    playing = !reduced.matches,
    ms = 0.5;
  const preview = locked
    ? t(
        'Complete ' + previous + ' to save stars here.',
        'මෙහි තරු සුරැකීමට ' + previous + ' නිම කරන්න.',
      )
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const row = (html) => '<div class="rmChoices">' + html + '</div>';
  const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;
  const { lessons, hints, tools, readout, tip } = config.content({ s, t, b, btn, $, d, row, item });
  function draw() {
    phaseTrace(screen, s, ms, config);
    if (view !== 'screen') model?.refresh(ms);
    cancelAnimationFrame(meterFrame);
    if (s.stage === 'demo' && config.meter) {
      const output = $('.rmRead div:last-child b');
      if (!output) return;
      const reading = config.meter(config.sample(s, ms));
      const update = () => {
        output.textContent = reading;
      };
      // The 3D camera uploads the scope and meter textures on the next frame.
      if (view === 'screen' || !playing) update();
      else meterFrame = requestAnimationFrame(update);
    }
  }
  function animate() {
    cancelAnimationFrame(frame);
    draw();
    if (!playing || s.stage !== 'demo' || (view === 'board' && !config.meter)) return;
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
      const value =
        range.name === 'angle'
          ? s.angle + '°'
          : range.name === 'hz'
            ? s.hz + ' Hz'
            : s.cursor.toFixed(2) + ' ms';
      range.setAttribute('aria-valuetext', value);
      range.nextElementSibling.textContent = value;
    }
    $('.mtState').innerHTML = `<i class="on"></i> ${s.hz} Hz · ${config.badge(s)}`;
    $('.rmRead').innerHTML =
      item(t('Period T', 'ආවර්ත කාලය T'), periodMs(s.hz).toFixed(2) + ' ms') + readout(k);
    if (btn('play'))
      btn('play').textContent = playing ? t('Ⅱ Pause', 'Ⅱ නවතන්න') : t('▷ Play', '▷ අරඹන්න');
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      hints[s.note] ||
      (k === 'demo'
        ? tip()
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
    screen.classList.toggle('rmScrub', k === 'demo' || k === 'delay' || k === 'winding');
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : phases.indexOf(k) + ' / ' + (phases.length - 2);
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;

    $('.scControls').innerHTML = tools(k);
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? b('reset', t('Try again', 'නැවත උත්සාහ කරන්න'), 'mtSecondary') +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : config.checks.includes(k)
            ? b('check', t('Check', 'පරීක්ෂා කරන්න') + ' →', 'mtMain')
            : '';
    sync();
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) return show(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    if (k === 'crest') {
      playing = false;
      ms = config.crest ? config.crest(s) : periodMs(s.hz) / 2;
      if (view === 'board') show('home');
    } else if (k === 'play') {
      playing = !playing;
      if (view === 'board' && !config.meter) show('home');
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
      !['demo', 'delay', 'winding'].includes(s.stage) ||
      (e.type === 'pointermove' && !screen.hasPointerCapture(e.pointerId))
    )
      return;
    const r = screen.getBoundingClientRect();
    screen.setPointerCapture(e.pointerId);
    const u = (e.clientX - r.left) / r.width;
    if (s.stage !== 'demo') act('cursor', timeAt(u, step, config.cursorMax));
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
    cancelAnimationFrame(meterFrame);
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
