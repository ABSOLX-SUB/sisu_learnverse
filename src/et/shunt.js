import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import {
  job,
  initial,
  advance,
  trials,
  torque,
  field,
  armature,
  energized,
  practicing,
} from './shunt-state.js';
import { circuit, results, sign, spin } from './shunt-diagram.js';
import { shuntBench } from './shunt-model.js';
import './shunt.css';

export function openShunt({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    shaft: t('Shaft', 'අක්ෂය'),
    top: t('Top', 'ඉහළ'),
    flow: t('Circuit', 'පරිපථය'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('DC shunt motor', 'DC උපපථ මෝටරය'), views, {
    topic: t('Electrical machines', 'විදුලි යන්ත්‍ර'),
    page: job.page,
  });
  d.classList.add('shLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = shuntBench(stage, act);
  const tr = (value) => t(...value.split(' / '));
  const main = (key, label, off = false) => b(key, label, 'vnMain', off ? 'disabled' : '');
  const sub = (key, label) => b(key, label, 'vnSub');
  const pair = (a, b) => '<div class="shPair">' + a + b + '</div>';
  const cell = (a, b) => '<div>' + a + '<b>' + b + '</b></div>';
  const branchF = t('Field', 'ක්ෂේත්‍රය'),
    branchA = t('Armature', 'ආමේචරය');
  const cw = t('↻ Clockwise', '↻ දක්ෂිණාවර්ත'),
    ccw = t('↺ Anticlockwise', '↺ වාමාවර්ත');
  const rule = t(
    'Torque follows Φ × Iₐ. Like signs give clockwise rotation in this model. Opposite signs reverse it.',
    'ව්‍යාවර්තය Φ × Iₐ මත රඳා පවතී. මෙහි සමාන ලකුණු දක්ෂිණාවර්ත භ්‍රමණයක්ද විරුද්ධ ලකුණු වාමාවර්ත භ්‍රමණයක්ද ලබා දෙයි.',
  );
  const trialsText = [
    t('Baseline', 'මුල් දිශාව'),
    t('Reverse A only', 'A පමණක් හරවන්න'),
    t('Reverse both', 'දෙකම හරවන්න'),
    t('Reverse F only', 'F පමණක් හරවන්න'),
  ];
  const prompts = [
    t(
      'Start with F + and A +. Predict the rotation as seen from the marked shaft end.',
      'F + හා A + යොදන්න. සලකුණු කළ අක්ෂ කෙළවරෙන් බැලූ විට භ්‍රමණ දිශාව අනුමාන කරන්න.',
    ),
    t(
      'Keep the field positive. Tap the A knob to reverse armature current, then predict.',
      'ක්ෂේත්‍රය ධනව තබන්න. A බොත්තමෙන් ආමේචර ධාරාව හරවා දිශාව අනුමාන කරන්න.',
    ),
    t(
      'Make both signs negative relative to the baseline. Will the wheel change direction from the first run?',
      'මුල් අවස්ථාවට සාපේක්ෂව ලකුණු දෙකම ඍණ කරන්න. පළමු වාරයට වඩා දිශාව වෙනස් වේද?',
    ),
    t(
      'Leave F negative and return A to positive. Predict the direction before you run.',
      'F ඍණව තබා A යළි ධන කරන්න. ධාවනයට පෙර දිශාව අනුමාන කරන්න.',
    ),
  ];
  let s = initial(),
    view = 'home',
    angle = 0,
    velocity = 0,
    frame,
    started,
    last,
    origin;
  function move() {
    if (view === 'flow')
      $('.shWheel')?.setAttribute('transform', 'rotate(' + (angle * 180) / Math.PI + ')');
    else if (view !== 'table') model.turn(angle);
  }
  function show(key, change = true) {
    const done = s.log.length === 4 && !s.pending;
    if (key === 'table' && !done) return;
    view = model || key === 'table' ? key : 'flow';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    $('.vnDock').hidden = !model && !done;
    for (const id of Object.keys(views)) {
      const el = $('[data-vn="' + id + '"]');
      el.hidden = id === 'table' ? !done : !model && id !== 'flow';
      el.setAttribute('aria-pressed', id === view);
    }
    if (flat) graphic.innerHTML = view === 'table' ? results(s, t) : circuit(s, t);
    else {
      if (change) model.view(view);
      model.update(s);
    }
    move();
  }
  function render() {
    const k = s.stage,
      free = k === 'free',
      done = k === 'won' || free;
    const n = s.log.length,
      off = s.power === 'off',
      steady = s.power === 'steady';
    let title,
      prompt,
      inputs = '',
      actions = '',
      message,
      meter = '';
    const state = {
      off: t('Stopped', 'නැවතී ඇත'),
      ramp: t('Starting', 'ඇරඹෙමින්'),
      steady: t('Slow motion', 'මන්ද චලනය'),
      coast: t('Stopping', 'නවතිමින්'),
    };
    $('.vnStatus').textContent = state[s.power];
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    if (k === 'trace') {
      title = t('Trace the two branches', 'ශාඛා දෙක හඳුනාගන්න');
      prompt = t(
        'F creates the magnetic field. A carries the armature current. Select “Circuit” to trace the two paths to the DC supply. How are they connected?',
        'F මඟින් චුම්බක ක්ෂේත්‍රය ඇති කරයි. A හරහා ආමේචර ධාරාව ගලයි. පරිපථය බලන්න. එකම DC සැපයුමට මේවා සම්බන්ධ වන්නේ කෙසේද?',
      );
      meter = cell('F', branchF) + cell('A', branchA);
      actions = pair(
        sub('series', t('In series', 'ශ්‍රේණිගතව')),
        sub('parallel', t('In parallel', 'සමාන්තරව')),
      );
      message = s.warn
        ? t(
            'Both branches span the same two supply rails. That makes them parallel. A series connection would have one shared current path.',
            'ශාඛා දෙකම එකම සැපයුම් අග්‍ර දෙකට බැඳෙන නිසා ඒවා සමාන්තරයි. ශ්‍රේණිගත නම් ඇත්තේ එක් ධාරා මාර්ගයකි.',
          )
        : t(
            'Use the virtual model only. The two signs show relative polarity.',
            'අතථ්‍ය ආකෘතිය පමණක් භාවිත කරන්න. ලකුණු දෙකෙන් සාපේක්ෂ ධ්‍රැවීයතාව දැක්වේ.',
          );
    }
    if (practicing(s)) {
      const i = s.pending ? n - 1 : Math.min(n, 3),
        goal = trials[i],
        direction = torque(s.bits);
      const formula =
        sign(field(s.bits)) +
        ' × ' +
        sign(armature(s.bits)) +
        ' = ' +
        sign(direction) +
        '   ' +
        spin(direction);
      title = free
        ? t('Free practice', 'නිදහස් පුහුණුව')
        : s.pending
          ? t('Trial recorded', 'වාරය සටහන් කළා')
          : i + 1 + ' / 4 · ' + trialsText[i];
      prompt = off
        ? free
          ? t(
              'Try any sign pair. Stop the wheel before changing either branch.',
              'ඕනෑම ලකුණු යුගලයක් යොදන්න. ශාඛාවක් වෙනස් කිරීමට පෙර රෝදය නවතන්න.',
            )
          : prompts[i]
        : s.power === 'coast'
          ? t('Wait for the wheel to stop.', 'රෝදය නවතින තෙක් රැඳී සිටින්න.')
          : t(
              'Watch the amber stripe from the shaft end. CW means clockwise and CCW means anticlockwise.',
              'අක්ෂ කෙළවරෙන් කහ ඉර බලන්න. CW දක්ෂිණාවර්තයි. CCW වාමාවර්තයි.',
            );
      meter =
        cell('F · ' + branchF, 'Φ  ' + sign(field(s.bits))) +
        cell('A · ' + branchA, 'Iₐ  ' + sign(armature(s.bits)));
      const selector = (id, label) => b(id, label, 'vnSub', off ? '' : 'disabled');
      inputs = pair(
        selector('field', t('Swap F', 'F මාරු කරන්න')),
        selector('armature', t('Swap A', 'A මාරු කරන්න')),
      );
      if (off && !free) {
        const predict = (id, label, value) =>
          b(id, label, 'vnSub', 'aria-pressed="' + (s.prediction === value) + '"');
        inputs +=
          '<b>' +
          t('Your prediction', 'ඔබේ අනුමානය') +
          '</b>' +
          pair(predict('cw', cw, 1), predict('ccw', ccw, -1));
      }
      if (off) actions = main('run', t('▶ Run motor', '▶ ධාවනය කරන්න'));
      else if (energized(s)) {
        if (steady && !free)
          actions =
            '<b>' +
            t('Record what you observed', 'නිරීක්ෂණය සටහන් කරන්න') +
            '</b>' +
            pair(main('logCW', '↻ CW'), main('logCCW', '↺ CCW'));
        actions += b('stop', t('■ Stop', '■ නවතන්න'), 'shStop');
      }
      message = off
        ? i === 0 && !free
          ? t(
              'Here, positive torque turns the wheel clockwise. Start with both signs positive.',
              'මෙහි ධන ව්‍යාවර්තයෙන් රෝදය දක්ෂිණාවර්තව කැරකේ. ලකුණු දෙකම ධනව තබා අරඹන්න.',
            )
          : t(
              'Use the two selectors to change the signs. Predict using T ∝ Φ × Iₐ.',
              'ලකුණු වෙනස් කිරීමට තේරීම් දෙක භාවිත කරන්න. T ∝ Φ × Iₐ අනුව දිශාව අනුමාන කරන්න.',
            )
        : steady || s.pending
          ? formula + ' · ' + (i === 0 || free ? rule : tr(job.actions[i - 1].reason))
          : state[s.power];
      if (s.warn === 'setup')
        message =
          t('Set the trial first.', 'පළමුව ලකුණු සකසන්න.') +
          ' F ' +
          sign(field(goal)) +
          '  /  A ' +
          sign(armature(goal)) +
          '. ' +
          prompts[i];
      if (s.warn === 'moving')
        message = t(
          'Stop first. Both selectors stay fixed until the wheel is still.',
          'පළමුව නවතන්න. රෝදය නවතින තෙක් ලකුණු මාරු කළ නොහැක.',
        );
      if (s.warn === 'predict')
        message = t('Choose a direction before you run.', 'ධාවනයට පෙර දිශාව තෝරන්න.');
      if (s.warn === 'prediction' || s.warn === 'observe')
        message = t('Check the direction.', 'දිශාව පරීක්ෂා කරන්න.') + ' ' + formula + '. ' + rule;
    }
    if (k === 'compare') {
      const q = job.actions[3];
      title = t('Read the sign table', 'ලකුණු වගුව කියවන්න');
      prompt = tr(q.prompt);
      actions = [1, 2, 0]
        .map((i) => sub('ans' + i, q.options[i].replace('&', t(' and ', ' සහ '))))
        .join('');
      message = tr(s.warn ? q.reason : q.hint);
    }
    if (k === 'won') {
      title = t('Four trials complete', 'වාර හතර සම්පූර්ණයි');
      prompt = t(
        'Reversing the supply reverses both signs. Their product stays positive, so the motor starts in its original direction.',
        'සැපයුම හරවන විට ලකුණු දෙකම වෙනස් වේ. ගුණිතය ධන නිසා මෝටරය මුල් දිශාවටම ඇරඹේ.',
      );
      meter =
        cell(t('Trials', 'වාර'), '4 / 4') +
        cell(
          t('Correct predictions', 'නිවැරදි අනුමාන'),
          s.log.filter((r) => torque(r.bits) === r.prediction).length + ' / 4',
        );
      message = rule;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව'));
    }
    if (done)
      actions +=
        sub('save', t('↓ Save sign table', '↓ වගුව සුරකින්න')) +
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnMeter').innerHTML = meter;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent = message;
    note.classList.toggle('vnWarn', !!s.warn);
    $('.mtBase').textContent = !done
      ? base
      : locked
        ? t('Finish 2.5.2 to save stars.', 'තරු සුරැකීමට 2.5.2 අවසන් කරන්න.')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function tick(now) {
    const dt = Math.min(80, Math.max(0, now - last));
    last = now;
    const stopping = s.power === 'coast',
      p = Math.min(1, Math.max(0, (now - started) / (stopping ? 680 : 830)));
    // Illustrative slow motion, independent of the electrical sign calculation.
    const target = stopping ? 0 : torque(s.bits) * 2.34;
    velocity = target + (origin - target) * (1 - p) ** 3;
    angle += (dt * velocity) / 1000;
    if (p === 1 && s.power !== 'steady') act(stopping ? 'stopped' : 'settled');
    else move();
    if (s.power !== 'off') frame = requestAnimationFrame(tick);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-ET-2.5.3.svg';
      link.href = URL.createObjectURL(new Blob([results(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      prev = s.power,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') {
      s = initial();
      angle = velocity = 0;
    } else advance(s, key);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(earned(s.errors));
    if (s.power === 'off') cancelAnimationFrame(frame);
    else if (prev !== s.power && s.power !== 'steady') {
      cancelAnimationFrame(frame);
      origin = velocity;
      started = last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    render();
    if (change) {
      show(s.stage === 'compare' || s.stage === 'won' ? 'table' : 'home');
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      if (key === 'series') show('flow');
      else show(view, false);
      if (focus) $('[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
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
  show('home');
  return close;
}
