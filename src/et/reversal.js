import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import { rotation } from './machines.js';
import { newReversal, advance, editable, job, signs, trials } from './reversal-state.js';
import { reversalBench } from './reversal-model.js';
import { arrow, schematic, trialSheet, direction } from './reversal-diagram.js';
import './reversal.css';

export function openReversal({ t, saveScore, storage, locked, back }) {
  const tr = (v) => t(...v.split(' / '));
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළින්'),
    shaft: t('Shaft', 'අක්ෂය'),
    diagram: t('Diagram', 'සටහන'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('Motor reversal', 'මෝටර් දිශා මාරුව'), views, {
    topic: t('Electrical machines', 'විදුලි යන්ත්‍ර'),
    page: job.page,
  });
  d.classList.add('rvLab');
  const stage = $('.mtStage'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  stage.insertAdjacentHTML('beforeend', '<div class="rvArrow" aria-hidden="true"></div>');
  let s = newReversal(),
    view,
    angle = 0,
    frame,
    stopAt;
  const model = reversalBench(stage, act);
  const main = (key, label) => b(key, label, 'vnMain'),
    sub = (key, label) => b(key, label, 'vnSub');
  const start = main('start', t('▶ Run motor', '▶ මෝටරය අරඹන්න'));
  const save = sub('save', t('↓ Save trial diagrams', '↓ පරීක්ෂණ සටහන් සුරකින්න'));
  const jobs = main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
  const guide = {
    ready: [
      t('Which way will it turn?', 'කැරකෙන්නේ කුමන දිශාවටද?'),
      t(
        'Find the main pair M1–M2 and auxiliary pair A1–A2. Both start at +. Run the model and watch the yellow shaft mark.',
        'ප්‍රධාන M1–M2 හා සහායක A1–A2 අග්‍ර සොයන්න. මුලදී දෙකම + වේ. මෝටරය අරඹා කහ සලකුණ බලන්න.',
      ),
      t(
        'Virtual model only. The capacitor ─┤├─ stays in the auxiliary branch. Compare every start from the same shaft end.',
        'අනුකරණයක් පමණි. ධාරිත්‍රකය ─┤├─ සහායක ශාඛාවේ පවතී. සෑම වරම එකම අක්ෂ අගයෙන් බලන්න.',
      ),
    ],
    run: [
      t('Watch the yellow mark', 'කහ සලකුණ බලන්න'),
      t(
        'Follow the mark from the top of the shaft. Stop the motor when you recognise the direction.',
        'අක්ෂයේ ඉහළ සිට සලකුණ ගමන් කරන අත බලන්න. දිශාව හඳුනාගත් විට මෝටරය නවතන්න.',
      ),
      t(
        'Slow motion. The model stops automatically after a few seconds. Winding controls are locked until it stops.',
        'මන්ද චලනයකි. තත්පර කිහිපයකින් ස්වයංක්‍රීයව නවතී. එතෙක් එතුම් මාරු කළ නොහැක.',
      ),
    ],
    record: [
      t('Record the first start', 'පළමු දිශාව සටහන් කරන්න'),
      tr(job.actions[0].prompt),
      tr(job.actions[0].hint),
    ],
    predict: [
      t('Predict the next start', 'ඊළඟ දිශාව අනුමාන කරන්න'),
      t(
        'From the same shaft end, which way will the motor start? Choose to test your prediction.',
        'එම අක්ෂ අගයෙන් බලන විට මෝටරය කැරකෙන්නේ කුමන අතටද? පරීක්ෂා කිරීමට දිශාව තෝරන්න.',
      ),
      tr(job.actions[3].hint),
    ],
    why: [
      t('Compare all three trials', 'පරීක්ෂණ තුන සසඳන්න'),
      tr(job.actions[3].prompt),
      tr(job.actions[3].hint),
    ],
    won: [
      t('Reversal complete', 'දිශා මාරුව සම්පූර්ණයි'),
      tr(job.actions[3].reason),
      t(
        'Try reversing just M in free practice. Your stars and the three recorded trials stay unchanged.',
        'නිදහස් පුහුණුවේදී M පමණක් මාරු කර බලන්න. තරු හා පරීක්ෂණ සටහන් තුන වෙනස් නොවේ.',
      ),
    ],
    free: [
      t('Test any combination', 'කැමති සංයෝජනයක් බලන්න'),
      t(
        'Swap either pair and run again. Can you get the same result two different ways?',
        'ඕනෑම යුගලයක් මාරු කර නැවත අරඹන්න. දෙවිදියකට එකම ප්‍රතිඵලය ලබාගත හැකිද?',
      ),
      tr(job.example),
    ],
  };
  const rotor = $('.rvArrow');
  function turn(a) {
    angle = a;
    if (view === 'diagram')
      $('.rvRotor')?.setAttribute('transform', 'rotate(' + (a * 180) / Math.PI + ')');
    else model.turn(a);
  }
  function show(id) {
    view = model ? id : 'diagram';
    const flat = view === 'diagram',
      running = s.stage === 'run';
    stage.classList.toggle('vnFlat', flat);
    $('.vnDock').hidden = !model || running;
    $('.vnZoom').hidden = flat || view === 'shaft' || running;
    for (const k of Object.keys(views))
      $('[data-vn="' + k + '"]').setAttribute('aria-pressed', k === view);
    if (flat) $('.vnGraphic').innerHTML = schematic(s, t);
    else model.view(view);
    rotor.hidden = view !== 'shaft' || (!running && s.last === null);
    rotor.innerHTML = rotor.hidden
      ? ''
      : '<svg viewBox="-130 -130 260 260">' + arrow(rotation(s.bits)) + '</svg>';
    if (model) model.update(s);
    turn(angle);
  }
  function row(bits, i) {
    const [m, a] = signs(bits);
    return (
      '<div><span>0' +
      (i + 1) +
      '</span><b>M ' +
      m +
      '</b><b>A ' +
      a +
      '</b><strong>' +
      (rotation(bits) === 1 ? '↻ ' : '↺ ') +
      direction(bits, t) +
      '</strong></div>'
    );
  }
  function render() {
    const k = s.stage,
      n = s.log.length,
      done = k === 'won' || k === 'free';
    const [m, a] = signs(s.bits);
    const [title, prompt, hint] =
      k === 'set'
        ? [
            n === 1
              ? t('Swap the auxiliary pair', 'සහායක යුගලය මාරු කරන්න')
              : t('Reverse both pairs', 'යුගල දෙකම මාරු කරන්න'),
            tr(job.actions[n].prompt),
            tr(job.actions[n].hint),
          ]
        : guide[k];
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    $('.vnStatus').textContent =
      k === 'free' || (n === 3 && k === 'run')
        ? t('Free practice', 'නිදහස් පුහුණුව')
        : t('Trial ', 'පරීක්ෂණය ') + Math.min(n + 1, 3) + ' / 3';
    const cell = (label, value) => '<div><span>' + label + '</span><b>' + value + '</b></div>';
    $('.vnMeter').innerHTML =
      cell(t('Main', 'ප්‍රධාන'), 'M ' + m) + cell(t('Auxiliary', 'සහායක'), 'A ' + a);
    let inputs = '',
      actions = '',
      message = hint;
    if (editable(s))
      inputs =
        '<div class="rvSwaps">' +
        ['M', 'A']
          .map((p, i) =>
            b(
              p,
              '⇄ ' + t('Swap ', 'මාරු කරන්න ') + p,
              'vnSub',
              'aria-pressed="' + !!(s.bits & (1 << i)) + '"',
            ),
          )
          .join('') +
        '</div>';
    if (k === 'ready') actions = start;
    if (k === 'run') actions = b('stop', t('■ Stop motor', '■ මෝටරය නවතන්න'), 'rvStop');
    if (k === 'record' || k === 'why') {
      const question = job.actions[k === 'record' ? 0 : 3];
      inputs += (k === 'record' ? [1, 0, 2] : [2, 1, 0])
        .map((i) => sub('ans' + i, tr(question.options[i])))
        .join('');
      if (s.warn) message = tr(question.reason);
      if (k === 'record') actions = sub('start', t('↻ Replay start', '↻ යළි බලන්න'));
    }
    if (k === 'set') {
      actions = main('check', t('Check arrangement →', 'සැකසුම පරීක්ෂා කරන්න →'));
      if (n === 2 && !(s.bits & 2))
        message = t(
          'Restore A to − and set M to − too. Both pairs must be reversed from trial 1.',
          'A යළි − කර M ද − කරන්න. පළමු පරීක්ෂණයට සාපේක්ෂව යුගල දෙකම මාරු විය යුතුයි.',
        );
      else if (s.warn) message = tr(job.actions[n].reason);
    }
    if (k === 'predict') {
      inputs = sub('cw', '↻ ' + direction(0, t)) + sub('ccw', '↺ ' + direction(2, t));
      actions = sub('edit', t('← Adjust pairs', '← යුගල සකසන්න'));
      if (s.warn)
        message =
          (n === 1 ? tr(job.actions[1].reason) : tr(job.actions[3].reason)) +
          ' ' +
          direction(s.bits, t) +
          '.';
    }
    if (k === 'won') actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + save + jobs;
    if (k === 'free') {
      actions = start + save + jobs;
      if (s.last !== null) message = t('Last start', 'අවසන් දිශාව') + ' · ' + direction(s.last, t);
    }
    if (n && k !== 'run') inputs += '<div class="rvLog">' + s.log.map(row).join('') + '</div>';
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.classList.toggle('vnWarn', s.warn);
    note.textContent = message;
    $('.mtBase').textContent = !done
      ? base
      : saveScore && storage?.()
        ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
        : locked
          ? t('Finish 2.4.1 to save stars.', 'තරු සුරැකීමට 2.4.1 අවසන් කරන්න.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function spin() {
    const start = performance.now(),
      sign = rotation(s.bits);
    stopAt = start + 3900;
    // Smooth acceleration, steady rotation, then a short coast to rest.
    function tick(now) {
      const end = Math.min(now, stopAt),
        elapsed = Math.max(0, end - start);
      const travel = elapsed < 700 ? elapsed ** 2 / 1400 : elapsed - 350;
      const coast = Math.min(500, Math.max(0, now - stopAt));
      turn(
        (sign * (travel + Math.min(1, elapsed / 700) * (coast - coast ** 2 / 1000)) * Math.PI) /
          870,
      );
      if (coast < 500) frame = requestAnimationFrame(tick);
      else act('stopped');
    }
    tick(start);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (key === 'reset') {
      cancelAnimationFrame(frame);
      s = newReversal();
      angle = 0;
      show('home');
      render();
      $('.mtPanel').scrollTop = 0;
      return;
    }
    if (key === 'stop' && s.stage === 'run') {
      stopAt = Math.min(stopAt, performance.now());
      $('[data-vn="stop"].rvStop').disabled = true;
      return;
    }
    if (s.stage === 'run' && key !== 'stopped') return;
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([trialSheet(s.log, t)], { type: 'image/svg+xml' }));
      link.download = 'Sisu-ET-2.4.2.svg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      before = s.bits,
      errors = s.errors,
      focus = d.activeElement?.dataset.vn;
    advance(s, key);
    if (old === s.stage && before === s.bits && errors === s.errors) return;
    if (s.stage === 'won') saveScore?.(earned(s.errors));
    if (s.stage === 'run') {
      angle = 0;
      show('shaft');
      spin();
    } else if (old !== s.stage) {
      if (s.stage === 'record') show('shaft');
      else if (s.stage === 'why' || s.stage === 'won') show('diagram');
      else if (s.stage === 'free' && old === 'won') {
        s.bits = trials[0];
        s.last = null;
        angle = 0;
        show('home');
      } else if (old === 'run' || old === 'record') show('home');
      else show(view);
    } else if (before !== s.bits) {
      if (view === 'diagram') show(view);
      else if (view === 'shaft') show('home');
      else model.update(s);
    }
    render();
    if (s.stage !== old) {
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (focus) $('button[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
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
  show('home');
  render();
  return close;
}
