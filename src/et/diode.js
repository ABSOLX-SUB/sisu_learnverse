import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import {
  job,
  ids,
  initial,
  advance,
  connected,
  complete,
  operating,
  fraction,
} from './diode-state.js';
import { circuit, report } from './diode-diagram.js';
import { diodeBench } from './diode-model.js';
import './diode.css';

export function openDiode({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    board: t('Board', 'පුවරුව'),
    scale: t('Scale', 'පරිමාණය'),
    flow: t('Diagram', 'රූපය'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('Diode testing', 'ඩයෝඩ පරීක්ෂාව'), views, {
    topic: t('Analogue electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'),
    page: job.page,
  });
  d.classList.add('diLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = diodeBench(stage, act);
  const tr = (v) => (v.includes(' / ') ? t(...v.split(' / ')) : v);
  const main = (key, label) => b(key, label, 'vnMain');
  const sub = (key, label) => b(key, label, 'vnSub');
  const pair = (a, b) => '<div class="diPair">' + a + b + '</div>';
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const low = t('Low', 'අඩු'),
    high = t('High', 'ඉහළ');
  const reading = (v) => (v === null ? '—' : v === 'low' ? low : high);
  const feedback = {
    band: t(
      'The silver band marks the cathode, Y. The other end, X, is the anode.',
      'රිදී පටිය ඇති Y අග්‍රය කැතෝඩයයි. අනෙක් X අග්‍රය ඇනෝඩයයි.',
    ),
    polarity: tr(job.actions[0].reason),
    anode: tr(job.actions[2].reason),
    led: tr(job.actions[3].reason),
    fault: t(
      'A working silicon diode conducts mainly one way. Near zero in both directions suggests a short. Set D3 aside for further checks.',
      'සිලිකන් ඩයෝඩයක ධාරාව ප්‍රධාන වශයෙන් එක් දිශාවකට ගලයි. දෙපසටම ශුන්‍යයට ආසන්න නම් ලුහුවීමක් සැක කළ හැක. D3 නැවත පරීක්ෂා කළ යුතුයි.',
    ),
    low: t(
      'The pointer swung towards 0 Ω on the right. That indicates low resistance. Record Low.',
      'කටුව දකුණේ 0 Ω දෙසට හැරුණා. ප්‍රතිරෝධය අඩුයි. අඩු ලෙස සටහන් කරන්න.',
    ),
    high: t(
      'The probes are connected but the pointer stayed near ∞ on the left. Record High.',
      'තුඩු සම්බන්ධ කළත් කටුව වමේ ∞ අසලයි. ඉහළ ලෙස සටහන් කරන්න.',
    ),
    swap: t(
      'Reading saved. Reverse the probes on the same sample to compare.',
      'කියවීම සටහන් කළා. එම නියැදියේම තුඩු මාරු කර සසඳන්න.',
    ),
    target: t(
      'Follow the illuminated row. You can explore any row after the test.',
      'ආලෝකවත් කළ පේළිය තෝරන්න. අවසානයේ කැමති පේළියක් පරීක්ෂා කළ හැක.',
    ),
    fixed: t(
      'The meter is zeroed and fixed at Ω ×10 so the readings can be compared.',
      'කියවීම් සැසඳීමට මීටරය ශුන්‍යයට සකසා Ω ×10 පරාසයේ තබා ඇත.',
    ),
  };
  let s = initial(),
    view = 'home',
    busy = false,
    frame = 0,
    needle = 0;
  function show(key, reset = true) {
    if (key === 'table' && !complete(s)) return;
    view = model || key === 'table' ? key : 'flow';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    $('.vnDock').hidden = !model && !complete(s);
    for (const id of Object.keys(views)) {
      const el = $('[data-vn="' + id + '"]');
      el.hidden = id === 'table' ? !complete(s) : !model && id !== 'flow';
      el.setAttribute('aria-pressed', id === view);
    }
    if (flat) graphic.innerHTML = view === 'table' ? report(s, t) : circuit(s, t, busy);
    else if (reset) model.view(view);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Test record', 'පරීක්ෂණ වාර්තාව')
        : ids[s.row] +
          '   ·   Ω ×10   ·   ' +
          (busy ? '…' : connected(s) ? (s.reversed ? 'YX' : 'XY') : t('Open', 'විවෘතයි'));
  }
  function render() {
    const k = s.stage,
      id = ids[s.row],
      free = k === 'free',
      done = complete(s);
    let title,
      prompt,
      meter = '',
      inputs = '',
      actions = '',
      message = '';
    const log = s.log[s.row];
    const readings = () => cell('XY', reading(log[0])) + cell('YX', reading(log[1]));
    function quiz(n, keys) {
      const action = job.actions[n];
      prompt = tr(action.prompt);
      actions = keys.map(([key, i]) => sub(key, tr(action.options[i]))).join('');
      message = tr(action.hint);
    }
    if (k === 'band') {
      title = t('Find the cathode', 'කැතෝඩය සොයන්න');
      prompt = t(
        'Look at D1, the reference diode. Which terminal is closest to the silver band?',
        'D1 යොමු ඩයෝඩය බලන්න. රිදී පටියට වඩාත් ළඟ අග්‍රය කුමක්ද?',
      );
      meter = cell(t('Sample', 'නියැදිය'), 'D1') + cell(t('Range', 'පරාසය'), 'Ω ×10');
      message = t(
        'Inspect the top row in Board view. The band marks the cathode. Use the isolated samples on this board only.',
        'පුවරුවේ ඉහළ පේළිය බලන්න. පටියෙන් කැතෝඩය දැක්වේ. මෙහි වෙන් කළ නියැදි පමණක් භාවිත කරන්න.',
      );
      if (!model)
        message = t(
          'The band on a reference diode marks its cathode.',
          'යොමු ඩයෝඩයේ පටියෙන් කැතෝඩය දැක්වේ.',
        );
      actions = pair(sub('left', 'X'), sub('right', 'Y'));
    } else if (operating(s)) {
      title = free
        ? t('Explore the board', 'පුවරුව අත්හදා බලන්න')
        : [
            t('Test the reference', 'යොමු ඩයෝඩය මනින්න'),
            t('Test the unknown', 'නොදන්නා ඩයෝඩය මනින්න'),
            t('Check for a fault', 'දෝෂයක් සොයන්න'),
            t('Check the LED', 'LED එක මනින්න'),
          ][s.row];
      const reverse = s.reversed;
      const order = reverse ? 'YX' : 'XY';
      const black = reverse ? 'Y' : 'X',
        red = reverse ? 'X' : 'Y';
      const saved = log[Number(reverse)];
      const attached = connected(s);
      prompt = free
        ? t(
            'Try both directions. Your original test record stays unchanged.',
            'දෙපසටම මනින්න. මුල් සටහන් වෙනස් නොවේ.',
          )
        : !attached
          ? t(
              'Tap ' +
                id +
                ' or drag the black probe to ' +
                black +
                ' and the red probe to ' +
                red +
                '.',
              id + ' තෝරන්න හෝ කළු තුඩ ' + black + ' මතටත් රතු තුඩ ' + red + ' මතටත් අදින්න.',
            )
          : saved
            ? feedback.swap
            : t(
                'Read the resistance scale for ' +
                  id +
                  ' in the ' +
                  order +
                  ' direction. Is the resistance low or high?',
                id + ' හි ' + order + ' දිශාවට ප්‍රතිරෝධ පරිමාණය බලන්න. ප්‍රතිරෝධය අඩු ද ඉහළ ද?',
              );
      if (!model && !attached && !free)
        prompt = t(
          'Connect both probes to ' + id + ' and read the needle.',
          id + ' වෙත තුඩු දෙකම සම්බන්ධ කර කටුව බලන්න.',
        );
      meter =
        cell(
          t('Black', 'කළු') + (s.row || free ? ' (+)' : ''),
          s.tips[0] === null ? '—' : id + ' · ' + black,
        ) +
        cell(
          t('Red', 'රතු') + (s.row || free ? ' (−)' : ''),
          s.tips[1] === null ? '—' : id + ' · ' + red,
        );
      if (free)
        inputs =
          '<div class="diPair">' +
          ids
            .map((v, i) =>
              b('s' + i, v, 'vnSub', 'aria-pressed="' + (attached && i === s.row) + '"'),
            )
            .join('') +
          '</div>';
      if (!attached && !free)
        actions = main('s' + s.row, t('Connect probes', 'තුඩු සම්බන්ධ කරන්න') + ' · ' + id);
      if (attached) {
        if (free || saved) actions = main('swap', '⇄ ' + t('Reverse probes', 'තුඩු මාරු කරන්න'));
        else actions = pair(sub('low', low + ' Ω'), sub('high', high + ' Ω'));
        actions += sub('park', t('Lift probes', 'තුඩු ඉවත් කරන්න'));
      }
      message =
        (saved && !free) || (!free && log.some(Boolean))
          ? 'XY  ' + reading(log[0]) + '   ·   YX  ' + reading(log[1])
          : free && attached
            ? reading(fraction(s) > 0.5 ? 'low' : 'high') + ' Ω'
            : t(
                'On this scale ∞ is on the left and 0 Ω is on the right. Keep the same range throughout.',
                'මෙම පරිමාණයේ ∞ වමේත් 0 Ω දකුණේත් ඇත. එකම පරාසය භාවිත කරන්න.',
              );
    } else if (k === 'won') {
      title = t('Four samples tested', 'නියැදි හතරම පරීක්ෂා කළා');
      prompt = feedback.led;
      message = t(
        'The record shows probe order, indication and finding for each sample. These are qualitative readings.',
        'එක් එක් නියැදියට තුඩු පිළිවෙළ, කියවීම හා නිගමනය වාර්තාවේ ඇත. මේවා ගුණාත්මක කියවීම් වේ.',
      );
      actions =
        main('jobs', t('Back to jobs', 'වැඩ ලැයිස්තුවට')) +
        pair(
          sub('save', t('Save record', 'වාර්තාව ගන්න')),
          sub('free', t('Explore', 'අත්හදා බලන්න')),
        );
    } else {
      meter = readings();
      if (k === 'polarity') {
        title = t('Probe polarity', 'තුඩුවල ධ්‍රැවීයතාව');
        quiz(0, [
          ['red', 1],
          ['black', 0],
          ['both', 2],
        ]);
      }
      if (k === 'anode') {
        title = t('Identify D2', 'D2 හඳුනාගන්න');
        quiz(2, [
          ['x', 0],
          ['y', 1],
          ['neither', 2],
        ]);
      }
      if (k === 'fault') {
        title = t('Diagnose D3', 'D3 දෝෂය සොයන්න');
        prompt = t(
          'Both readings are near zero. What should you suspect?',
          'කියවීම් දෙකම ශුන්‍යයට ආසන්නයි. සැක කළ හැකි දෝෂය කුමක්ද?',
        );
        actions =
          sub('open', t('Open circuit', 'විවෘත පරිපථයක්')) +
          sub('short', t('Short circuit', 'ලුහුවත් වීමක්')) +
          sub('normal', t('Normal diode', 'සාමාන්‍ය ඩයෝඩයක්'));
        message = t(
          'Compare D3 with the one-way conduction of D2.',
          'D2 හි එක් දිශාවකට ධාරාව ගැලීම සමඟ D3 සසඳන්න.',
        );
      }
      if (k === 'led') {
        title = t('Interpret the LED', 'LED කියවීම් විමසන්න');
        quiz(3, [
          ['broken', 1],
          ['shorted', 2],
          ['evidence', 0],
        ]);
      }
    }
    if (free)
      actions += pair(sub('save', t('Save record', 'වාර්තාව ගන්න')), sub('jobs', t('Jobs', 'වැඩ')));
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnMeter').innerHTML = meter;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent =
      s.feedback === 'swap' || k === 'won' ? message : feedback[s.feedback] || message;
    note.classList.toggle('vnWarn', s.warn);
    $('.mtBase').textContent = !done
      ? base
      : locked
        ? t('Preview only', 'පෙරදසුන පමණි')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function settle() {
    cancelAnimationFrame(frame);
    const start = performance.now(),
      from = needle;
    busy = true;
    const buttons = d.querySelectorAll('[data-vn="low"],[data-vn="high"],[data-vn="swap"]');
    buttons.forEach((button) => (button.disabled = true));
    function tick(now) {
      const u = Math.min(1, Math.max(0, (now - start) / 570));
      const move = Math.min(1, u / 0.62);
      const sweep = Math.max(0, (u - 0.62) / 0.38);
      needle = from * Math.max(0, 1 - 4 * u) + fraction(s) * sweep * (2 - sweep);
      if (view === 'flow')
        graphic
          .querySelector('[data-needle]')
          ?.setAttribute('transform', 'rotate(' + (needle - 0.5) * 120 + ')');
      model?.paint(needle, move * move * (3 - 2 * move));
      if (u < 1) frame = requestAnimationFrame(tick);
      else {
        busy = false;
        buttons.forEach((button) => (button.disabled = false));
        show(view, false);
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-ET-3.2.1.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    if (busy && ['low', 'high', 'swap'].includes(key)) return;
    const focus = document.activeElement?.dataset.vn;
    const old = s.stage,
      position = () => s.tips.join(',') + s.reversed,
      before = position();
    if (key === 'reset') s = initial();
    else if (/^(r[0-3]|range|trim)$/.test(key)) {
      if (operating(s)) note.textContent = feedback.fixed;
      return;
    } else if (/^probe/.test(key)) return;
    else if (/^([sp]\d|detach\d)$/.test(key) && !operating(s)) {
      if (s.stage === 'band' && (key === 'p0' || key === 'p1'))
        advance(s, key === 'p0' ? 'left' : 'right');
      else return;
    } else advance(s, key);
    const changed = old !== s.stage || key === 'reset';
    if (changed && s.stage === 'won' && !locked) saveScore?.(earned(s.errors));
    render();
    model?.update(s);
    if (
      before !== position() ||
      busy ||
      key.startsWith('detach') ||
      (operating(s) && /^p\d/.test(key))
    )
      settle();
    else model?.paint(fraction(s), 1);
    const resetView =
      changed || view === 'table' || (view === 'board' && connected(s) && before !== position());
    show(s.stage === 'won' ? 'table' : resetView ? 'home' : view, resetView);
    if (changed) {
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (focus) $('[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => e.stopPropagation();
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
  render();
  model?.update(s);
  model?.paint(0, 1);
  show('home');
  return close;
}
