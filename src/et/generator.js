import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import {
  job,
  initial,
  advance,
  operating,
  recordable,
  bank,
  speeds,
  reference,
  reading,
} from './generator-state.js';
import { generatorBench } from './generator-model.js';
import { flow, report, loadLabel } from './generator-diagram.js';
import './generator.css';

export function openGenerator({ t, saveScore, storage, locked, back }) {
  const tr = (value) => t(...value.split(' / '));
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    meter: t('Meter', 'මීටරය'),
    flow: t('Circuit', 'පරිපථය'),
    results: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('DC generator', 'DC ජනකය'), views, {
    topic: t('Electrical machines', 'විදුලි යන්ත්‍ර'),
    page: job.page,
  });
  d.classList.add('genLab');
  $('.vnActions').insertAdjacentHTML('afterend', '<div class="genLog"></div>');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const main = (key, label, disabled = false) =>
      b(key, label, 'vnMain', disabled ? 'disabled' : ''),
    sub = (key, label) => b(key, label, 'vnSub');
  const model = generatorBench(stage, act);
  let s = initial(),
    view,
    angle = 0,
    frame,
    last,
    started,
    origin = 0,
    live = reading(0, 0);
  const speed = t('Shaft speed', 'අක්ෂ වේගය'),
    voltage = t('Terminal voltage', 'අග්‍ර වෝල්ටීයතාව'),
    load = t('Load', 'භාරය');
  const cell = (name, value, css = '') =>
    '<div><span>' + name + '</span><b class="' + css + '">' + value + '</b></div>';
  const group = (html) => '<div class="genGroup">' + html + '</div>';
  const guide = {
    identify: [
      t('Find the generator', 'ජනකය සොයන්න'),
      t(
        'Which machine supplies the output terminals? Tap it on the bench or choose below.',
        'ප්‍රතිදාන අග්‍රවලට විදුලිය සපයන්නේ කුමන යන්ත්‍රයද? පුවරුවෙන් හෝ පහතින් තෝරන්න.',
      ),
      t(
        'M drives the shared shaft. The other DC motor converts rotation into electrical energy.',
        'M පොදු අක්ෂය කරකවයි. අනෙක් DC මෝටරය භ්‍රමණයෙන් විදුලි ශක්තිය නිපදවයි.',
      ),
    ],
    control: [
      t('Plan a fair comparison', 'සාධාරණ පරීක්ෂාවක් සැලසුම් කරමු'),
      tr(job.actions[0].prompt),
      tr(job.actions[0].hint),
    ],
    compare: [
      t('Compare the drive effort', 'ධාවන ව්‍යාවර්තය සසඳන්න'),
      t(
        'At 900 rpm, which setting requires the most extra shaft torque?',
        '900 rpm දී වැඩිම අමතර ව්‍යාවර්තය අවශ්‍ය වන්නේ කුමන භාරයටද?',
      ),
      t(
        'The torque bars show the extra effort caused by the electrical load, excluding friction.',
        'තීරු මඟින් පෙන්වන්නේ ඝර්ෂණය හැර විදුලි භාරය නිසා අවශ්‍ය අමතර ව්‍යාවර්තයයි.',
      ),
    ],
    won: [
      t('Generator test complete', 'ජනක පරීක්ෂාව සම්පූර්ණයි'),
      t(
        'At the same speed, 50 Ω drew more current and required more torque. A larger voltage drop inside the generator left less voltage at its terminals.',
        'එකම වේගයේදී 50 Ω භාරය වැඩි ධාරාවක් ගත් අතර වැඩි ව්‍යාවර්තයක් අවශ්‍ය විය. ජනකය තුළ වෝල්ටීයතා බැස්ම වැඩි වූ නිසා අග්‍ර වෝල්ටීයතාව අඩු විය.',
      ),
      tr(job.example),
    ],
    free: [
      t('Try another speed', 'වෙනත් වේගයකින් බලන්න'),
      t(
        'Change the speed while running. Stop the shaft to switch loads. Your three readings stay in the data sheet.',
        'ධාවනයේදී වේගය වෙනස් කරන්න. භාරය මාරු කිරීමට අක්ෂය නවතන්න. මුල් කියවීම් තුන දත්ත පත්‍රයේ පවතී.',
      ),
    ],
  };
  function move() {
    if (view === 'flow') {
      graphic
        .querySelectorAll('.genRotor')
        .forEach((el) => el.setAttribute('transform', 'rotate(' + (angle * 180) / Math.PI + ')'));
      const path = $('.genFlow');
      if (path) {
        path.style.opacity = live.ma ? 1 : 0;
        path.setAttribute('stroke-dashoffset', String(-angle * (s.load === 100 ? 12 : 21.6)));
      }
    } else if (view !== 'results') model.turn(angle);
  }
  function read() {
    const rpm = Math.round(live.rpm) + ' rpm',
      v = live.volts.toFixed(2) + ' V';
    if ($('.genShaft')) {
      $('.genShaft').textContent = rpm;
      $('.genTerminal').textContent = v;
    }
    if (view === 'flow') {
      $('.genRPM').textContent = rpm;
      $('.genV').textContent = v;
    } else if (view !== 'results') model.read(live);
  }
  function show(id, reset = true) {
    view = model || id === 'results' ? id : 'flow';
    const flat = view === 'flow' || view === 'results';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    const complete = ['compare', 'won', 'free'].includes(s.stage);
    $('.vnDock').hidden = !model && !complete;
    for (const key of Object.keys(views)) {
      const button = $('[data-vn="' + key + '"]');
      button.hidden =
        (!model && !['flow', 'results'].includes(key)) || (key === 'results' && !complete);
      button.setAttribute('aria-pressed', key === view);
    }
    if (flat) graphic.innerHTML = view === 'results' ? report(s, t) : flow(s, t);
    else {
      if (reset) model.view(view);
      model.update(s);
    }
    read();
    move();
  }
  function render() {
    const k = s.stage,
      done = k === 'free' || k === 'won',
      logged = s.log.at(-1),
      n = s.log.length;
    let [title, prompt, message] = guide[k] || [];
    let inputs = '',
      actions = '';
    const meter = $('.vnMeter');
    meter.innerHTML = cell(speed, '0 rpm', 'genShaft') + cell(voltage, '0.00 V', 'genTerminal');
    $('.vnStatus').textContent = 'ET   /   ' + job.code;
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    if (k === 'identify') {
      inputs = group(
        sub('drive', t('M · Drive', 'M · ධාවකය')) +
          sub('generator', t('G · Output', 'G · ප්‍රතිදානය')),
      );
      if (s.warn)
        message = t(
          'M uses electricity to drive the shaft. Select G, where turning the shaft induces voltage.',
          'M විදුලියෙන් අක්ෂය කරකවයි. අක්ෂය කරකැවීමෙන් වෝල්ටීයතාව ප්‍රේරණය වන G තෝරන්න.',
        );
    }
    if (k === 'control' || k === 'compare') {
      const compare = k === 'compare';
      const choices = compare ? ['50 Ω', loadLabel(0, t), '100 Ω'] : job.actions[0].options.map(tr);
      inputs = [1, 0, 2].map((i) => sub('ans' + i, choices[i])).join('');
      if (compare)
        meter.innerHTML = cell(speed, reference + ' rpm') + cell(t('Readings', 'කියවීම්'), '3 / 3');
      if (s.warn)
        message = compare
          ? t(
              'At 50 Ω the output current is highest. This produces the strongest opposing torque, so the drive must work hardest.',
              '50 Ω භාරයේදී ධාරාව වැඩිම නිසා ප්‍රතිරෝධී ව්‍යාවර්තය වැඩියි. එය ජය ගැනීමට ධාවකයට වැඩිම ව්‍යාවර්තය අවශ්‍යයි.',
            )
          : tr(job.actions[0].reason);
    }
    if (operating(s)) {
      const off = s.power === 'off',
        steady = s.power === 'steady',
        free = k === 'free',
        target = bank[n],
        change = !free && !s.pending && target !== s.load;
      const tag = (v) => '<div class="genTag">' + v + '</div>';
      $('.vnStatus').textContent = off
        ? t('Stopped', 'නවතා ඇත')
        : steady
          ? t('Steady · slow motion', 'ස්ථාවරයි · මන්ද චලනය')
          : s.power === 'coast'
            ? t('Stopping…', 'නවතමින්…')
            : t('Settling…', 'ස්ථාවර වෙමින්…');
      if (!free) {
        title =
          n + 1 - Number(s.pending) + ' / 3   ·   ' + loadLabel(s.pending ? s.load : target, t);
        prompt =
          n === 0
            ? t(
                'Run with the circuit open. Record the voltage at 900 rpm.',
                'විවෘත පරිපථයෙන් අරඹා 900 rpm දී වෝල්ටීයතාව සටහන් කරන්න.',
              )
            : s.pending
              ? t('Recorded at 900 rpm.', '900 rpm දී සටහන් විය.')
              : t(
                  'Select the load and repeat at 900 rpm. Log the steady voltage.',
                  'භාරය තෝරා 900 rpm දී නැවත ධාවනය කරන්න. ස්ථාවර වෝල්ටීයතාව සටහන් කරන්න.',
                );
      }
      inputs =
        tag(t('Speed setting', 'වේග සැකසුම') + ' · rpm') +
        group(
          speeds
            .map((v) =>
              b(
                'rpm' + v,
                v,
                s.rpm === v ? 'vnMain' : 'vnSub',
                'aria-pressed="' +
                  (v === s.rpm) +
                  '" ' +
                  (s.pending || s.power === 'coast' ? 'disabled' : ''),
              ),
            )
            .join(''),
        );
      inputs +=
        tag(load) +
        group(
          bank
            .map((v) =>
              b(
                'load' + v,
                loadLabel(v, t),
                s.load === v ? 'vnMain' : 'vnSub',
                'aria-pressed="' +
                  (v === s.load) +
                  '" ' +
                  (!off || (!free && v !== target) ? 'disabled' : ''),
              ),
            )
            .join(''),
        );
      if (s.power === 'coast')
        message = t('Wait for the shaft to stop.', 'අක්ෂය නවතින තෙක් රැඳී සිටින්න.');
      else if (s.pending)
        message = t(
          'Reading logged. Stop the drive to continue.',
          'කියවීම සටහන් විය. ඉදිරියට යාමට ධාවකය නවතන්න.',
        );
      else if (change) message = t('Select ', 'තෝරන්න · ') + target + ' Ω';
      else if (off)
        message = t(
          'Virtual model. Use Run to spin both machines.',
          'අනුකරණයකි. යන්ත්‍ර දෙකම කරකැවීමට අරඹන්න.',
        );
      else if (!steady)
        message = t('Wait for the speed to stabilise.', 'වේගය ස්ථාවර වන තෙක් රැඳී සිටින්න.');
      else if (free) {
        const row = reading(s.rpm, s.load);
        message =
          row.ma +
          ' mA  ·  ' +
          row.watts +
          ' W  ·  ' +
          t('Extra torque', 'අමතර ව්‍යාවර්තය') +
          ' ' +
          row.torque +
          ' mN·m';
      } else if (s.rpm !== reference)
        message = t(
          'Return to 900 rpm to compare the loads fairly.',
          'භාර සසඳන්නට යළි 900 rpm තෝරන්න.',
        );
      else
        message = s.load
          ? t('Log the voltage before stopping.', 'නැවැත්වීමට පෙර වෝල්ටීයතාව සටහන් කරන්න.')
          : tr(job.example);
      if (off) actions = main('run', t('▶ Run drive', '▶ අරඹන්න'), change);
      else
        actions = group(
          b('stop', t('■ Stop', '■ නවතන්න'), 'genStop', s.power === 'coast' ? 'disabled' : '') +
            (free || s.pending
              ? ''
              : main('record', t('Log voltage', 'සටහන් කරන්න'), !recordable(s))),
        );
    }
    if (k === 'current' || k === 'watts') {
      const current = k === 'current',
        unit = current ? 'mA' : 'W',
        q = job.actions[current ? (n === 2 ? 1 : 3) : 2];
      title = current
        ? t('Calculate load current', 'භාර ධාරාව සොයන්න')
        : t('Calculate output power', 'ප්‍රතිදාන ජවය සොයන්න');
      const secondPower = !current && n === 3;
      prompt = secondPower
        ? t(
            'Find the power at 3.6 V and 72 mA. Use four decimal places.',
            '3.6 V හා 72 mA සඳහා ජවය දශම ස්ථාන හතරකට සොයන්න.',
          )
        : tr(q.prompt);
      meter.innerHTML =
        cell(load, logged.load + ' Ω') +
        cell(t('Logged voltage', 'සටහන් කළ වෝල්ටීයතාව'), logged.volts.toFixed(2) + ' V');
      inputs =
        '<label for="genInput">' +
        (current ? 'I = V / R' : 'P = VI') +
        ' (' +
        unit +
        ')</label><input class="genInput" id="genInput" type="number" inputmode="decimal" step="any" autocomplete="off">';
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
      message = s.warn
        ? secondPower
          ? t(
              'Convert 72 mA to 0.072 A. Then 3.6 × 0.072 = 0.2592 W.',
              '72 mA යනු 0.072 A යි. එවිට 3.6 × 0.072 = 0.2592 W යි.',
            )
          : tr(q.reason)
        : tr(q.hint);
    }
    if (k === 'won') {
      meter.innerHTML =
        cell(t('100 Ω output', '100 Ω ප්‍රතිදානය'), '0.16 W') +
        cell(t('50 Ω output', '50 Ω ප්‍රතිදානය'), '0.2592 W');
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව'));
    }
    if (done)
      actions +=
        sub('save', t('↓ Save results', '↓ ප්‍රතිඵල සුරකින්න')) +
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    $('.genLog').innerHTML =
      k === 'test'
        ? s.log
            .map(
              (row) =>
                '<div class="genResult"><span>' +
                loadLabel(row.load, t) +
                '</span><span>' +
                row.rpm +
                ' rpm</span><span>' +
                row.volts.toFixed(2) +
                ' V</span></div>',
            )
            .join('')
        : '';
    note.classList.toggle('vnWarn', s.warn);
    note.textContent = message;
    $('.mtBase').textContent = !done
      ? base
      : saveScore && storage?.()
        ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
        : locked
          ? t('Finish 2.5.1 to save stars.', 'තරු සුරැකීමට 2.5.1 අවසන් කරන්න.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function tick(now) {
    const dt = Math.min(100, Math.max(0, now - last));
    last = now;
    if (s.power !== 'steady') {
      const stop = s.power === 'coast';
      const fraction = Math.min(1, Math.max(0, (now - started) / (stop ? 580 : 920)));
      const end = stop ? 0 : s.rpm;
      live = reading(end + (origin - end) * (1 - fraction) ** 3, s.load);
      if (fraction === 1) act(stop ? 'stopped' : 'settled');
      else read();
    }
    angle += (dt * live.rpm * 2 * Math.PI) / 3600000;
    move();
    if (s.power !== 'off' && (view !== 'results' || s.power !== 'steady'))
      frame = requestAnimationFrame(tick);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) {
      show(key);
      if (s.power === 'steady') {
        cancelAnimationFrame(frame);
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
      return;
    }
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob([report(s, t, true)], { type: 'image/svg+xml' }));
      link.download = 'Sisu-ET-2.5.2.svg';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      prev = s.power,
      rpm = s.rpm,
      focus = d.activeElement?.dataset.vn;
    if ((s.stage === 'current' || s.stage === 'watts') && !['check', 'reset'].includes(key)) return;
    if (key === 'reset') {
      s = initial();
      angle = 0;
    } else if (key === 'check') {
      const field = $('.genInput');
      if (!field.value) {
        field.focus();
        return;
      }
      advance(s, key, field.valueAsNumber);
    } else if (key === 'rpm')
      advance(s, 'rpm', speeds[(speeds.indexOf(s.rpm) + 1) % speeds.length]);
    else if (key.startsWith('rpm')) advance(s, 'rpm', Number(key.slice(3)));
    else if (key.startsWith('load')) advance(s, 'load', Number(key.slice(4)));
    else advance(s, key);
    const change = old !== s.stage || key === 'reset';
    if (!change && !operating(s) && !s.warn) return;
    if (change && s.stage === 'won') saveScore?.(earned(s.errors));
    if (s.power === 'off') {
      cancelAnimationFrame(frame);
      live = reading(0, s.load);
    } else if ((s.power === 'ramp' || s.power === 'coast') && (prev !== s.power || rpm !== s.rpm)) {
      cancelAnimationFrame(frame);
      origin = live.rpm;
      started = last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    render();
    if (change) {
      show(
        ['compare', 'won'].includes(s.stage) ? 'results' : s.stage === 'control' ? 'flow' : 'home',
      );
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      show(view, false);
      if (focus) $('button[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      $('.genInput')?.focus({ preventScroll: true });
    }
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.matches('.genInput')) {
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
  render();
  show('home');
  return close;
}
