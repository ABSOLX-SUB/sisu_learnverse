import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import { speed } from './machines.js';
import {
  job,
  volts,
  brakes,
  measuring,
  newDyno,
  activeLog,
  nextSetting,
  canRecord,
  advance,
  sample,
} from './dyno-state.js';
import { chart, meters } from './dyno-plot.js';
import { dynoBench } from './dyno-model.js';
import './dyno.css';

export function openDyno({ t, saveScore, storage, locked, back }) {
  const tr = (v) => t(...v.split(' / '));
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    sensor: t('Sensor', 'සංවේදකය'),
    dial: t('Meters', 'මීටර'),
    plot: t('Plot', 'වක්‍රය'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('DC motor test', 'DC මෝටර් පරීක්ෂාව'), views, {
    topic: t('Electrical machines', 'විදුලි යන්ත්‍ර'),
    page: job.page,
  });
  d.classList.add('dyLab');
  $('.vnActions').insertAdjacentHTML('afterend', '<div class="dyLog"></div>');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    base = $('.mtBase').textContent,
    note = $('.vnNote');
  const main = (key, name, disabled = false) => b(key, name, 'vnMain', disabled ? 'disabled' : ''),
    sub = (key, name) => b(key, name, 'vnSub');
  const motor = dynoBench(stage, act);
  let s = newDyno(),
    view,
    frame,
    last,
    started,
    previous,
    angle = 0;
  let live = { amps: 0, rpm: 0 };
  const current = t('Armature current', 'ආමේචර ධාරාව'),
    rpm = t('Shaft speed', 'අක්ෂ වේගය'),
    supply = t('Supply', 'සැපයුම'),
    brake = t('Brake', 'තිරිංගය');
  const guide = {
    volts: [
      t('Raise the voltage', 'වෝල්ටීයතාව වැඩි කරන්න'),
      t(
        'Keep the brake at 1. Run the motor and log a steady reading at 8, 10 and 12 V.',
        'තිරිංගය 1 හි තබන්න. මෝටරය අරඹා 8, 10 හා 12 V දී ස්ථාවර කියවීම් සටහන් කරන්න.',
      ),
    ],
    brake: [
      t('Increase the load', 'භාරය වැඩි කරන්න'),
      t(
        'Hold 12 V. Record the speed and current at each brake setting, from 1 to 5.',
        '12 V ස්ථිරව තබන්න. තිරිංග අගය 1 සිට 5 දක්වා වැඩි කර ධාරාව හා වේගය සටහන් කරන්න.',
      ),
    ],
    axis: [t('Set up the graph', 'ප්‍රස්තාරය සකසන්න'), 0],
    marker: [t('Read the 12 V curve', '12 V වක්‍රය කියවන්න'), 1],
    drop: [t('Measure the speed drop', 'වේගය අඩු වීම සොයන්න'), 2],
    why: [t('Explain the difference', 'වෙනස පැහැදිලි කරන්න'), 3],
    won: [
      t('Two tests complete', 'පරීක්ෂණ දෙක අවසන්'),
      t(
        'At a light brake setting, raising the voltage raised both readings. At 12 V, extra braking raised current and reduced speed.',
        'අඩු භාරයේදී වෝල්ටීයතාව වැඩි කළ විට කියවීම් දෙකම වැඩි විය. 12 V දී භාරය වැඩි කළ විට ධාරාව වැඩි වී වේගය අඩු විය.',
      ),
    ],
    free: [
      t('Test your own settings', 'වෙනත් අගයන් බලන්න'),
      t(
        'Adjust both controls. The white circle on the plot shows your steady reading. Your original data stays saved in the trial sheet.',
        'පාලක දෙකම සකසන්න. ස්ථාවර කියවීම වක්‍රයේ සුදු වෘත්තයෙන් පෙන්වයි. මුල් දත්ත සටහනේ පවතී.',
      ),
    ],
  };
  const cell = (label, value, css = '') =>
    '<div><span>' + label + '</span><b class="' + css + '">' + value + '</b></div>';
  function move() {
    if (view === 'dial')
      $('.dyWheel').setAttribute('transform', 'rotate(' + (angle * 180) / Math.PI + ')');
    else if (view !== 'plot') motor.turn(angle);
  }
  function read() {
    const amps = live.amps.toFixed(3) + ' A',
      value = Math.round(live.rpm) + ' rpm';
    if ($('.dyAmps')) {
      $('.dyAmps').textContent = amps;
      $('.dyRPM').textContent = value;
    }
    if (view === 'dial') {
      $('.dyAmpsFace').textContent = amps;
      $('.dySpeed').textContent = value;
    } else if (view !== 'plot') motor.read(s, live.rpm, live.amps);
  }
  function show(id, resetPose = true) {
    view = motor || id === 'plot' ? id : 'dial';
    const flat = view === 'dial' || view === 'plot';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const k of Object.keys(views)) {
      const button = $('[data-vn="' + k + '"]');
      button.hidden =
        (!motor && k !== 'dial' && k !== 'plot') ||
        (k === 'plot' && ['volts', 'axis'].includes(s.stage));
      button.setAttribute('aria-pressed', view === k);
    }
    $('.vnDock').hidden = !motor && ['volts', 'axis'].includes(s.stage);
    if (flat) graphic.innerHTML = view === 'plot' ? chart(s, t) : meters(s, t);
    else {
      if (resetPose) motor.view(view);
      motor.update(s);
    }
    read();
    move();
  }
  function table(rows) {
    return (
      '<table><thead><tr><th>' +
      brake +
      '</th><th>V</th><th>A</th><th>rpm</th></tr></thead><tbody>' +
      rows
        .map(
          (row) =>
            '<tr><td>' +
            row.brake +
            '</td><td>' +
            row.volts +
            '</td><td>' +
            row.amps.toFixed(3) +
            '</td><td>' +
            row.rpm +
            '</td></tr>',
        )
        .join('') +
      '</tbody></table>'
    );
  }
  function settings(key) {
    const values = key === 'volts' ? volts : brakes;
    return (
      '<div class="dyLabel"><span>' +
      (key === 'volts' ? supply : brake) +
      '</span><span>' +
      (key === 'volts' ? brake + ' · ' + s.brake : supply + ' · ' + s.volts + ' V') +
      '</span></div><div class="dySettings">' +
      values
        .map((v) =>
          b(
            key + v,
            v + (key === 'volts' ? ' V' : ''),
            s[key] === v ? 'vnMain' : 'vnSub',
            'aria-pressed="' +
              (s[key] === v) +
              '" ' +
              (s.stage !== 'free' && s[key] !== v && v !== nextSetting(s) ? 'disabled' : ''),
          ),
        )
        .join('') +
      '</div>'
    );
  }
  function render() {
    const k = s.stage,
      done = k === 'free' || k === 'won';
    const [title, instruction] = guide[k],
      q = typeof instruction === 'number' ? job.actions[instruction] : null;
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    $('.vnTitle').innerHTML =
      '<h2>' + title + '</h2><p>' + (q ? tr(q.prompt) : instruction) + '</p>';
    const meter = $('.vnMeter');
    let inputs = '',
      actions = '',
      message = q ? tr(s.warn ? q.reason : q.hint) : tr(job.actions[3].reason);
    $('.vnStatus').textContent = 'ET  /  ' + job.code;
    if (measuring(s)) {
      const off = s.power === 'off',
        waiting = s.power === 'settling';
      $('.vnStatus').textContent = off
        ? t('Stopped', 'නවතා ඇත')
        : waiting
          ? t('Settling…', 'ස්ථාවර වෙමින්…')
          : t('Steady · slow motion', 'ස්ථාවරයි · මන්ද චලනය');
      meter.innerHTML = cell(current, '—', 'dyAmps') + cell(rpm, '—', 'dyRPM');
      inputs = k === 'free' ? settings('volts') + settings('brake') : settings(k);
      const ready = canRecord(s);
      const log = activeLog(s);
      if (off)
        message = t(
          'Virtual permanent magnet motor. Shaft motion is slowed down. Run to read the meters.',
          'ස්ථිර චුම්බක මෝටර් අනුකරණයකි. අක්ෂය මන්ද චලනයෙන් පෙන්වයි. මීටර කියවීමට අරඹන්න.',
        );
      else if (waiting)
        message = t(
          'Wait for both readings to settle.',
          'කියවීම් දෙකම ස්ථාවර වන තෙක් රැඳී සිටින්න.',
        );
      else if (k === 'free') message = tr(job.example);
      else if (ready)
        message = t(
          'Steady. Log these readings before changing the setting.',
          'ස්ථාවරයි. අගය වෙනස් කිරීමට පෙර කියවීම් සටහන් කරන්න.',
        );
      else
        message =
          k === 'volts'
            ? t('Next supply setting', 'ඊළඟ සැපයුම') + ' · ' + nextSetting(s) + ' V'
            : t('Next brake setting', 'ඊළඟ තිරිංග අගය') + ' · ' + nextSetting(s);

      actions =
        '<div class="dyButtons">' +
        (off
          ? main('run', t('▶ Run motor', '▶ අරඹන්න'))
          : b('stop', t('■ Stop', '■ නවතන්න'), 'dyStop')) +
        (k === 'free' || off
          ? ''
          : main(
              'record',
              t('Log', 'සටහන් කරන්න') + ' · ' + log.length + '/' + (k === 'volts' ? 3 : 5),
              !ready,
            )) +
        '</div>';
    } else {
      meter.innerHTML =
        cell(t('Light brake', 'අඩු භාරය'), '8 → 12 V') +
        cell(t('Fixed voltage', 'ස්ථිර වෝල්ටීයතාව'), '12 V');
      if (k === 'axis' || k === 'why') {
        if (k === 'axis') inputs = table(s.light);
        inputs += (k === 'axis' ? [2, 0, 1] : [1, 2, 0])
          .map((i) => sub('ans' + i, tr(q.options[i])))
          .join('');
      }
      if (k === 'marker') {
        meter.innerHTML = cell(current, '', 'dyMarker') + cell(rpm, '', 'dyValue');
        inputs =
          '<label for="dyRange">' +
          current +
          ' (A)</label><input class="dyRange" id="dyRange" type="range" min="12" max="20" value="' +
          s.marker +
          '">';
        actions = main('check', t('Check marker', 'ලකුණ පරීක්ෂා කරන්න'));
      }
      if (k === 'drop') {
        meter.innerHTML =
          cell('0.12 A', s.fixed[0].rpm + ' rpm') + cell('0.20 A', s.fixed.at(-1).rpm + ' rpm');
        inputs =
          '<label for="dyAnswer">' +
          t('Decrease', 'අඩුවීම') +
          ' (rpm)</label><input class="dyEntry" id="dyAnswer" type="number" inputmode="numeric" autocomplete="off">';
        actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
      }
    }
    if (k === 'won') actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව'));
    if (done)
      actions +=
        sub('save', t('↓ Save graph and readings', '↓ ප්‍රස්තාරය හා කියවීම් සුරකින්න')) +
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    $('.dyLog').innerHTML =
      (k === 'volts' || k === 'brake') && activeLog(s).length ? table(activeLog(s)) : '';
    note.classList.toggle('vnWarn', s.warn);
    note.textContent = message;
    $('.mtBase').textContent = !done
      ? base
      : saveScore && storage?.()
        ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
        : locked
          ? t('Finish 2.4.3 to save stars.', 'තරු සුරැකීමට 2.4.3 අවසන් කරන්න.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
    if (k === 'marker') syncMarker();
  }
  function syncMarker() {
    $('.dyMarker').textContent = (s.marker / 100).toFixed(2) + ' A';
    $('.dyValue').textContent = speed(s.marker / 100) + ' rpm';
    $('.dyRange').value = s.marker;
    $('.dyRange').setAttribute('aria-valuetext', $('.dyMarker').textContent);
  }
  function tick(now) {
    if (s.power === 'off') return;
    const dt = Math.max(0, Math.min(100, now - last));
    last = now;
    if (s.power === 'settling') {
      const progress = Math.min(1, Math.max(0, (now - started) / 900));
      const target = sample(s.volts, s.brake);
      for (const key of ['rpm', 'amps'])
        live[key] = previous[key] + (target[key] - previous[key]) * (1 - (1 - progress) ** 3);
      if (progress === 1) act('settled');
      else read();
    }
    // Show the shaft at 1/60 of the displayed speed.
    angle = (angle + (dt * live.rpm * 2 * Math.PI) / 3600000) % (Math.PI * 2);
    move();
    if (view !== 'plot' || s.power === 'settling') frame = requestAnimationFrame(tick);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (key === 'save') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([chart(s, t, true)], { type: 'image/svg+xml' }));
      link.download = 'Sisu-ET-2.5.1.svg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    if (Object.hasOwn(views, key)) {
      show(key);
      if (s.power === 'steady') {
        cancelAnimationFrame(frame);
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
      return;
    }
    if (key === 'in' || key === 'out') return motor?.view(key);
    const old = s.stage,
      before = s.power,
      setting = s.volts + '-' + s.brake,
      focus = d.activeElement?.dataset.vn;
    if (key === 'reset') {
      s = newDyno();
      angle = 0;
    } else if (key === 'check' && old === 'drop') {
      const field = $('.dyEntry');
      if (!field.value) {
        field.focus();
        return;
      }
      advance(s, key, field.valueAsNumber);
    } else if (/^(volts|brake)/.test(key)) {
      if (!measuring(s)) return;
      const id = key.slice(0, 5),
        values = id === 'volts' ? volts : brakes;
      const value =
        key.length > 5 ? Number(key.slice(5)) : values[(values.indexOf(s[id]) + 1) % values.length];
      advance(s, id, value);
    } else {
      if (['run', 'stop', 'record'].includes(key) && !measuring(s)) return;
      advance(s, key);
    }
    const changed = old !== s.stage || key === 'reset';
    if (changed && s.stage === 'won') saveScore?.(earned(s.errors));
    if (s.power === 'off') {
      cancelAnimationFrame(frame);
      live = { amps: 0, rpm: 0 };
    }
    if (s.power === 'settling' && (before !== 'settling' || setting !== s.volts + '-' + s.brake)) {
      cancelAnimationFrame(frame);
      started = last = performance.now();
      previous = { ...live };
      frame = requestAnimationFrame(tick);
    }
    render();
    if (changed) {
      show(measuring(s) || s.stage === 'axis' ? 'home' : 'plot');
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      show(view, false);
      if (focus) $('button[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      if (s.stage === 'drop') $('.dyEntry').focus({ preventScroll: true });
    }
  }
  function mark(value) {
    advance(s, 'move', value);
    syncMarker();
    note.classList.remove('vnWarn');
    note.textContent = tr(job.actions[1].hint);
    if (view === 'plot') graphic.innerHTML = chart(s, t);
  }
  function drag(e) {
    const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
      $('svg').getScreenCTM().inverse(),
    );
    mark(Math.max(12, Math.min(20, Math.round(12 + ((point.x - 119) * 8) / 733))));
  }
  graphic.onpointerdown = (e) => {
    if (e.target.hasAttribute('data-plot')) {
      graphic.setPointerCapture(e.pointerId);
      drag(e);
    }
  };
  graphic.onpointermove = (e) => {
    if (graphic.hasPointerCapture(e.pointerId) && s.stage === 'marker') drag(e);
  };
  d.oninput = (e) => {
    if (e.target.matches('.dyRange')) mark(e.target.valueAsNumber);
  };
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.matches('.dyEntry')) {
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
    motor?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  show('home');
  return close;
}
