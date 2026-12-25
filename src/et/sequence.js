import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import {
  job,
  newSequence,
  advance,
  colors,
  editable,
  clockwise,
  motion,
  speed,
} from './sequence-state.js';
import { direction, scope, animateScope, report } from './sequence-scope.js';
import { sequenceBench } from './sequence-model.js';
import './sequence.css';

export function openSequence({ t, saveScore, storage, locked, back }) {
  const tr = (value) => t(...value.split(' / '));
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළින්'),
    shaft: t('Shaft', 'අක්ෂය'),
    field: t('Field', 'ක්ෂේත්‍රය'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('Phase sequence', 'කලා අනුපිළිවෙළ'), views, {
    topic: t('Electrical machines', 'විදුලි යන්ත්‍ර'),
    page: job.page,
  });
  d.classList.add('seqLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const main = (key, text) => b(key, text, 'vnMain'),
    sub = (key, text) => b(key, text, 'vnSub');
  const start = main('start', t('▶ Run motor', '▶ මෝටරය අරඹන්න'));
  const restore = sub('restore', t('↺ Restore ABC', '↺ නැවත ABC'));
  const save = sub('save', t('↓ Save trial sheet', '↓ සටහන සුරකින්න'));
  const jobs = main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
  const fieldSpeed = t('Field speed', 'ක්ෂේත්‍ර වේගය');
  const guide = {
    ready: [
      t('Follow three phases', 'කලා තුන බලමු'),
      t(
        'Find A, B and C on the scope. Can you tell which current reaches its positive peak first?',
        'තිරයේ A, B හා C සොයන්න. මුලින්ම ධන උපරිමයට ළඟා වන ධාරාව කුමක්ද?',
      ),
      t(
        'Virtual motor only. Each trace is one phase. The peaks are 120 electrical degrees apart.',
        'මෙය අනුකරණයකි. එක් රේඛාවකින් එක් කලාවක් දැක්වේ. උපරිම අතර පරතරය විද්‍යුත් අංශක 120 කි.',
      ),
    ],
    peaks: [
      t('Mark the peaks', 'උපරිම ලකුණු කරන්න'),
      tr(job.actions[0].prompt),
      t(
        'Tap the three letters in order. Use the crests above the centre line.',
        'මැද රේඛාවට ඉහළින් ඇති මුදුන් අනුව අකුරු තුන පිළිවෙළින් ඔබන්න.',
      ),
    ],
    armed: [
      t('Start the reference trial', 'යොමු පරීක්ෂණය අරඹන්න'),
      tr(job.actions[0].reason),
      t(
        'Watch the red and blue magnetic poles. The yellow mark tracks the shaft. Keep the same viewing end for every trial.',
        'රතු හා නිල් චුම්බක ධ්‍රැව බලන්න. කහ සලකුණ අක්ෂයට අයත්ය. සැමවිටම එකම අගයෙන් බලන්න.',
      ),
    ],
    run: [
      t('Watch the field turn', 'ක්ෂේත්‍රය භ්‍රමණය වන අයුරු'),
      t(
        'Follow the poles and yellow shaft mark. Drag the timeline to pause and inspect.',
        'ධ්‍රැව හා කහ සලකුණ බලන්න. විරාමයට කාල රේඛාව අදින්න.',
      ),
      t(
        'With four poles, two electrical cycles make one field revolution. The shaft lags slightly in this illustration.',
        'ධ්‍රැව හතරක් ඇති විට විද්‍යුත් චක්‍ර දෙකකින් ක්ෂේත්‍රය වටයක් කැරකේ. අක්ෂය මෙහි මඳක් පසුපසින් යයි.',
      ),
    ],
    read: [
      t('Record the first start', 'පළමු දිශාව සටහන් කරන්න'),
      t(
        'Which way did the yellow mark turn from the shaft end?',
        'අක්ෂ අගයෙන් බැලූ විට කහ සලකුණ කැරකුණේ කුමන දිශාවටද?',
      ),
      t(
        'Replay and follow the mark from the top of the wheel.',
        'නැවත අරඹා රෝදයේ ඉහළ සිට සලකුණ ගමන් කරන අත බලන්න.',
      ),
    ],
    swap: [
      t('Exchange B and C', 'B හා C මාරු කරන්න'),
      t(
        'The motor has stopped. Tap B, then C on the bench or below to exchange those two phases.',
        'මෝටරය නතර වී ඇත. පුවරුවේ හෝ පහතින් B හා C ඔබා කලා දෙක මාරු කරන්න.',
      ),
      t(
        'Watch the peaks change places. Keep A first.',
        'උපරිම මාරු වන අයුරු බලන්න. A මුලින් තබන්න.',
      ),
    ],
    restore: [
      t('One pair reversed the field', 'යුගලයක් මාරු කළ විට'),
      tr(job.actions[1].reason),
      t(
        'Return to the reference sequence before trying a cyclic shift.',
        'චක්‍රීය මාරුවට පෙර මුල් අනුපිළිවෙළට යන්න.',
      ),
    ],
    cycle: [
      t('Start at B', 'B වෙතින් අරඹන්න'),
      t(
        'Move the first phase to the end using Shift. Keep the order of the other two.',
        'මාරුව ඔබා පළමු කලාව අගට ගෙන යන්න. අනෙක් දෙකේ අනුපිළිවෙළ තබා ගන්න.',
      ),
      tr(job.actions[2].hint),
    ],
    speed: [
      t('Find the field speed', 'ක්ෂේත්‍ර වේගය සොයන්න'),
      tr(job.actions[3].prompt),
      tr(job.actions[3].hint),
    ],
    won: [
      t('Three trials complete', 'පරීක්ෂණ තුන අවසන්'),
      tr(job.actions[3].reason),
      tr(job.example),
    ],
    free: [
      t('Explore all six orders', 'අනුපිළිවෙළ හයම බලන්න'),
      t(
        'Tap any two phases to exchange them. Change the frequency and compare the field speeds.',
        'කලා දෙකක් ඔබා මාරු කරන්න. සංඛ්‍යාතය වෙනස් කර ක්ෂේත්‍ර වේග සසඳන්න.',
      ),
      t(
        'The motor still has four poles. Your three recorded trials stay unchanged.',
        'මෝටරයේ ධ්‍රැව හතරම පවතී. මුල් පරීක්ෂණ සටහන් තුන වෙනස් නොවේ.',
      ),
    ],
  };
  const model = sequenceBench(stage, act);
  let s = newSequence(),
    view,
    cycles = 0,
    frame,
    paused = false,
    lastTime;
  function draw() {
    if (view === 'field') animateScope(graphic, s.order, cycles);
    else model.turn(motion(s.order, cycles).shaft);
  }
  function show(id) {
    view = model ? id : 'field';
    const flat = view === 'field';
    stage.classList.toggle('vnFlat', flat);
    $('.vnDock').hidden = !model;
    $('.vnZoom').hidden = flat || view === 'shaft';
    for (const name of Object.keys(views))
      $('[data-vn="' + name + '"]').setAttribute('aria-pressed', name === view);
    if (flat) graphic.innerHTML = scope(s, t);
    else {
      model.view(view);
      model.update(s);
    }
    draw();
  }
  const cell = (label, value) => '<div><span>' + label + '</span><b>' + value + '</b></div>';
  function render() {
    const k = s.stage,
      n = s.log.length,
      free = k === 'free' || (k === 'run' && n === 3);
    const question = job.actions[n];
    const [title, prompt, hint] =
      k === 'predict'
        ? [t('Predict, then run', 'අනුමාන කර අරඹන්න'), tr(question.prompt), tr(question.hint)]
        : guide[k];
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    $('.vnStatus').textContent = free
      ? t('Free practice', 'නිදහස් පුහුණුව')
      : t('Trial ', 'පරීක්ෂණය ') + Math.min(n + (k === 'restore' ? 0 : 1), 3) + ' / 3';
    const sequence = ['ready', 'peaks'].includes(k) ? (s.marked + '···').slice(0, 3) : s.order;
    $('.vnMeter').innerHTML =
      cell(t('Peak order', 'උපරිම අනුපිළිවෙළ'), [...sequence].join(' → ')) +
      (free || k === 'won'
        ? cell(fieldSpeed, speed(s.hz) + ' rpm')
        : cell(t('Frequency', 'සංඛ්‍යාතය'), s.hz + ' Hz'));
    let inputs = '',
      actions = '',
      message = hint;
    if (k === 'ready') actions = main('scope', t('Mark the peaks →', 'උපරිම ලකුණු කරන්න →'));
    if (k === 'peaks' || editable(s)) {
      inputs =
        '<div class="seqPad">' +
        [...(k === 'peaks' ? 'BCA' : s.order)]
          .map((p) =>
            b(
              p,
              p,
              '',
              'style="--phase:' +
                colors[p] +
                '" aria-pressed="' +
                (s.selected === p) +
                '" ' +
                (k === 'peaks' && s.marked.includes(p) ? 'disabled' : ''),
            ),
          )
          .join('') +
        '</div>';
      if (k === 'peaks' && s.warn) message = tr(job.actions[0].reason);
      if (editable(s)) {
        if (k !== 'swap')
          inputs +=
            '<div class="seqPair">' + sub('shift', t('Shift ←', 'මාරුව ←')) + restore + '</div>';
        else inputs += restore;
        if (s.selected)
          message =
            s.selected +
            ' · ' +
            t(
              'Choose another phase to swap, or tap the same one to cancel.',
              'මාරු කිරීමට වෙනත් කලාවක් හෝ අවලංගු කිරීමට එම කලාවම තෝරන්න.',
            );
        if (k !== 'free') actions = main('check', t('Check sequence →', 'අනුපිළිවෙළ බලන්න →'));
        if (s.warn)
          message =
            k === 'swap'
              ? t(
                  'Keep A first and exchange the last two labels to get ACB.',
                  'A මුලින් තබා අවසාන දෙක මාරු කර ACB ලබාගන්න.',
                )
              : tr(job.actions[2].reason);
      }
    }
    if (k === 'armed') actions = start;
    if (k === 'run') {
      inputs =
        '<label for="seqTime">' +
        t('Electrical cycles', 'විද්‍යුත් චක්‍ර') +
        '<output></output></label><input class="seqTime" type="range" id="seqTime" min="0" max="4" step=".01" value="' +
        cycles +
        '">';
      actions =
        '<div class="seqPair">' +
        sub('pause', t('Ⅱ Pause', 'Ⅱ විරාමය')) +
        b('stop', t('■ Stop', '■ නවතන්න'), 'seqStop') +
        '</div>';
    }
    if (k === 'read') {
      inputs = sub('ccw', '↺ ' + direction('ACB', t)) + sub('cw', '↻ ' + direction('ABC', t));
      actions = sub('start', t('↻ Replay', '↻ නැවත බලන්න'));
      if (s.warn)
        message = t(
          'In this model ABC turns clockwise. The yellow mark moves from 12 towards 3.',
          'මෙම ආකෘතියේ ABC දක්ෂිණාවර්තව කැරකේ. කහ සලකුණ 12 සිට 3 දෙසට යයි.',
        );
    }
    if (k === 'predict') {
      inputs = (n === 1 ? [2, 0, 1] : [1, 2, 0])
        .map((i) => sub('ans' + i, tr(question.options[i])))
        .join('');
      actions = sub('edit', t('← Adjust order', '← අනුපිළිවෙළ සකසන්න'));
      if (s.warn) message = tr(question.reason);
    }
    if (k === 'restore') actions = main('restore', t('Restore ABC →', 'යළි ABC වෙත →'));
    if (k === 'speed') {
      inputs =
        '<label for="seqAnswer">' +
        fieldSpeed +
        ' (rpm)</label><input class="seqEntry" id="seqAnswer" type="number" inputmode="numeric" autocomplete="off">';
      actions = main('check', t('Check speed →', 'වේගය බලන්න →'));
      if (s.warn) message = tr(job.actions[3].reason);
    }
    if (n && k !== 'run' && !free)
      inputs +=
        '<div class="seqLog">' +
        s.log
          .map(
            (order) =>
              '<div><b>' +
              order +
              '</b><strong>' +
              (clockwise(order) ? '↻ ' : '↺ ') +
              direction(order, t) +
              '</strong></div>',
          )
          .join('') +
        '</div>';
    if (k === 'won') actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + save + jobs;
    if (k === 'free') {
      inputs +=
        '<div class="seqFreq">' +
        [25, 40, 50, 60]
          .map((f) =>
            b(
              'hz' + f,
              f + ' Hz',
              s.hz === f ? 'vnMain' : 'vnSub',
              'aria-pressed="' + (s.hz === f) + '"',
            ),
          )
          .join('') +
        '</div>';
      actions = start + save + jobs;
      if (s.last)
        message =
          s.last + ' · ' + direction(s.last, t) + ' · ' + speed(s.hz) + ' rpm (' + fieldSpeed + ')';
    }
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.classList.toggle('vnWarn', s.warn);
    note.textContent = message;
    $('.mtBase').textContent =
      k !== 'won' && k !== 'free'
        ? base
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : locked
            ? t('Finish 2.4.2 to save stars.', 'තරු සුරැකීමට 2.4.2 අවසන් කරන්න.')
            : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function time() {
    $('.seqTime').value = cycles;
    $('output').textContent = cycles.toFixed(2) + ' / 4';
    draw();
  }
  function tick(now) {
    cycles = Math.min(4, cycles + (Math.max(0, now - lastTime) * s.hz) / 80000);
    lastTime = now;
    time();
    if (cycles === 4) act('finish');
    else frame = requestAnimationFrame(tick);
  }
  function playback(freeze) {
    cancelAnimationFrame(frame);
    paused = freeze;
    $('[data-vn="pause"]').textContent = freeze
      ? t('▶ Resume', '▶ ඉදිරියට')
      : t('Ⅱ Pause', 'Ⅱ විරාමය');
    lastTime = performance.now();
    if (!paused) frame = requestAnimationFrame(tick);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (key === 'reset') {
      cancelAnimationFrame(frame);
      s = newSequence();
      cycles = 0;
      show('home');
      render();
      $('.mtPanel').scrollTop = 0;
      return;
    }
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.download = 'Sisu-ET-2.4.3.svg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    if (s.stage === 'run') {
      if (key === 'pause') return playback(!paused);
      if (key !== 'stop' && key !== 'finish') return;
      cancelAnimationFrame(frame);
      key = 'finish';
    }
    const old = s.stage,
      before = s.order,
      focus = d.activeElement?.dataset.vn;
    if (old === 'ready' && (key === 'start' || /^[ABC]$/.test(key))) key = 'scope';
    if (/^[ABC]$/.test(key) && !editable(s) && old !== 'peaks') return;
    if (key === 'stop' || (key === 'start' && !['armed', 'read', 'free'].includes(old))) return;
    if (key === 'check' && old === 'speed') {
      const field = $('.seqEntry');
      if (!field.value) {
        field.focus();
        return;
      }
      advance(s, key, field.valueAsNumber);
    } else if (key.startsWith('hz')) advance(s, 'hz', Number(key.slice(2)));
    else advance(s, key);
    if (old !== s.stage && s.stage === 'won') saveScore?.(earned(s.errors));
    if (old !== s.stage) {
      if (old !== 'run') cycles = 0;
      if (s.stage === 'run' && view === 'shaft') show('shaft');
      else show(['swap', 'cycle', 'free'].includes(s.stage) ? 'home' : 'field');
    } else if (before !== s.order || editable(s) || old === 'peaks') {
      cycles = 0;
      if (view === 'field') show('field');
      else if (view === 'shaft') show('home');
      else {
        model.update(s);
        draw();
      }
    }
    render();
    if (s.stage === 'run') {
      time();
      playback(false);
    }
    if (s.stage !== old) {
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (focus) $('button[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      if (s.stage === 'speed') $('.seqEntry').focus({ preventScroll: true });
    }
  }
  d.oninput = (e) => {
    if (e.target.matches('.seqTime')) {
      playback(true);
      cycles = e.target.valueAsNumber;
      time();
    }
  };
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.matches('.seqEntry')) {
      e.preventDefault();
      act('check');
    }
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
  show('home');
  render();
  return close;
}
