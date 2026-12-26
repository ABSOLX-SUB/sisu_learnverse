import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import { job, links, modes, advance, reading, initial, complete, voltage } from './npn-state.js';
import { npnBench } from './npn-model.js';
import { circuit, report } from './npn-diagram.js';
import './regulator.css';
import './npn.css';

export function openNpn({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    detail: t('Board', 'පුවරුව'),
    flow: t('Circuit', 'පරිපථය'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('NPN LED switch', 'NPN LED ස්විචය'), views, {
    page: job.page,
    topic: t('Analogue electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'),
  });
  d.classList.add('rgLab', 'npLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  $('.vnMeter').setAttribute('aria-live', 'polite');
  const model = npnBench(stage, act);
  let s = initial(),
    view = model ? 'home' : 'flow';
  const tr = (v) => (v.includes(' / ') ? t(...v.split(' / ')) : v);
  const main = (id, name, disabled = false) => b(id, name, 'vnMain', disabled ? 'disabled' : '');
  const sub = (id, name, on) =>
    b(id, name, 'vnSub', on === undefined ? '' : `aria-pressed="${on}"`);
  const cell = (label, value) => `<div>${label}<b>${value}</b></div>`;
  const pair = (a, b) => `<div class="rgPair">${a + b}</div>`;
  const three = (items) => `<div class="rgThree">${items.join('')}</div>`;
  const tasks = [
    [
      t('Connect the emitter', 'විමෝචකය සම්බන්ධ කරන්න'),
      t(
        'With power off, join the emitter to the common return. Select two sockets to fit a jumper.',
        'සැපයුම අක්‍රියව තබා විමෝචකය පොදු අග්‍රයට සම්බන්ධ කරන්න. වයරය සවි කිරීමට සොකට් දෙක තෝරන්න.',
      ),
      t(
        'Join E to 0V. The emitter is the return path for both currents.',
        'E සහ 0V සම්බන්ධ කරන්න. ධාරා දෙකම විමෝචකය හරහා ආපසු ගලයි.',
      ),
    ],
    [
      t('Connect the LED', 'LED එක සම්බන්ධ කරන්න'),
      t(
        'The anode faces +5 V through 330 Ω. Connect the cathode to the collector.',
        'ඇනෝඩය 330 Ω හරහා +5 V දෙසට යොමු කර ඇත. කැතෝඩය සංග්‍රාහකයට සම්බන්ධ කරන්න.',
      ),
      t(
        'Join K to C. The collector draws current through the LED and its series resistor.',
        'K සහ C සම්බන්ධ කරන්න. LED එක හා එහි ශ්‍රේණි ප්‍රතිරෝධය හරහා ධාරාව සංග්‍රාහකයට ගලයි.',
      ),
    ],
    [
      t('Connect the base', 'පාදම සම්බන්ධ කරන්න'),
      t(
        'Join the base to the input through its 4.7 kΩ resistor. Both resistors stay in the circuit.',
        '4.7 kΩ ප්‍රතිරෝධය හරහා පාදම ආදානයට සම්බන්ධ කරන්න. ප්‍රතිරෝධ දෙකම පරිපථයේ තබන්න.',
      ),
      t(
        'Join B to RB. The 4.7 kΩ resistor limits the current into the base.',
        'B සහ RB සම්බන්ධ කරන්න. 4.7 kΩ ප්‍රතිරෝධය පාදමට ගලන ධාරාව සීමා කරයි.',
      ),
    ],
  ];
  const hints = {
    resistor: t(
      'Select VR to measure across the 330 Ω resistor.',
      '330 Ω ප්‍රතිරෝධය හරහා මැනීමට VR තෝරන්න.',
    ),
    unwired: t(
      'Complete the three connections before powering the trainer.',
      'සැපයුම ක්‍රියාත්මක කිරීමට පෙර සම්බන්ධතා තුන සම්පූර්ණ කරන්න.',
    ),
    measure: t(
      'Record both VBE and VCE at this input first.',
      'මෙම ආදානයේදී මුලින් VBE හා VCE දෙකම සටහන් කරන්න.',
    ),
    empty: t('Enter a number to check your answer.', 'පිළිතුර පරීක්ෂා කිරීමට අගයක් ඇතුළත් කරන්න.'),
    isolate: t(
      'Switch off the supply before changing the LED resistor.',
      'LED ප්‍රතිරෝධය වෙනස් කිරීමට පෙර සැපයුම අක්‍රිය කරන්න.',
    ),
    drop: tr(job.actions[1].reason),
    current: tr(job.actions[2].reason),
    why: tr(job.actions[3].reason),
  };
  function show(key, reset = true) {
    view = model || key === 'table' ? key : 'flow';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    $('.vnDock').hidden = !model && !complete(s);
    for (const id of Object.keys(views)) {
      const el = $(`[data-vn="${id}"]`);
      el.hidden = id === 'table' ? !complete(s) : !model && id !== 'flow';
      el.setAttribute('aria-pressed', id === view);
    }
    if (flat) graphic.innerHTML = view === 'table' ? report(s, t) : circuit(s, t);
    else if (reset) model.view(view);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Test record', 'පරීක්ෂණ වාර්තාව')
        : !s.power
          ? t('Power off', 'සැපයුම අක්‍රියයි')
          : s.high
            ? t('5 V input · LED on', '5 V ආදානය · LED දැල්වේ')
            : t('0 V input · LED off', '0 V ආදානය · LED නිවී ඇත');
  }
  function render() {
    const k = s.stage,
      v = reading(s),
      done = complete(s);
    const power = main(
      'power',
      s.power ? t('Power off', 'සැපයුම අක්‍රිය කරන්න') : t('Power on', 'සැපයුම ක්‍රියාත්මක කරන්න'),
    );
    const meterKeys = three(modes.map((m) => sub(m, 'V' + m, s.mode === m)));
    const inputKeys = pair(sub('low', '0 V', !s.high), sub('high', '5 V', s.high));
    let title,
      body,
      inputs = '',
      actions = '',
      hint = '',
      meter = '';
    if (k === 'wire') {
      [title, body] = tasks[s.wired];
      const taken = links.slice(0, s.wired).flat();
      const socket = (id) =>
        b(
          id,
          (taken.includes(id) ? '✓ ' : '') + id,
          'vnSub',
          taken.includes(id) ? 'disabled' : `aria-pressed="${s.selected === id}"`,
        );
      inputs = three(['K', 'RB', '0V'].map(socket)) + three(['C', 'B', 'E'].map(socket));
      meter =
        cell(t('Jumpers', 'සම්බන්ධතා'), `${s.wired} / 3`) +
        cell(t('Selected', 'තෝරා ඇත'), s.selected || '—');
      hint = t(
        'C = collector, B = base, E = emitter. K marks the LED cathode. RB leads to the base resistor.',
        'C සංග්‍රාහකය, B පාදම, E විමෝචකය. K යනු LED කැතෝඩයයි. RB පාදම ප්‍රතිරෝධයට සම්බන්ධයි.',
      );
    } else if (k === 'ready') {
      title = t('Inspect the wiring', 'සම්බන්ධතා බලන්න');
      body = t(
        'Check E → 0V, K → C and RB → B. The switch starts at 0 V. Turn on the 5 V supply.',
        'E → 0V, K → C හා RB → B පරීක්ෂා කරන්න. ආදානය 0 V යි. 5 V සැපයුම ක්‍රියාත්මක කරන්න.',
      );
      actions = power;
      hint = tr(job.example);
    } else if (k === 'low' || k === 'high') {
      const log = s.logs[+s.high];
      title = s.high
        ? t('Measure with the LED on', 'LED දැල්වෙන විට මනින්න')
        : t('Measure with the LED off', 'LED නිවී ඇති විට මනින්න');
      body = t(
        'Select VBE (base to emitter) and VCE (collector to emitter) on the meter. Record each voltage.',
        'මීටරයේ VBE (පාදම හා විමෝචකය අතර) සහ VCE (සංග්‍රාහකය හා විමෝචකය අතර) තෝරා අගයන් සටහන් කරන්න.',
      );
      meter =
        cell(t('Input', 'ආදානය'), s.high ? '5 V' : '0 V') + cell('V' + s.mode, voltage(v[s.mode]));
      inputs =
        meterKeys +
        `<div class="npLog">VBE &nbsp; ${voltage(log.BE)}　 /　 VCE &nbsp; ${voltage(log.CE)}</div>`;
      actions = main(
        'record',
        t('Record', 'සටහන් කරන්න') + '  V' + s.mode,
        Object.hasOwn(log, s.mode),
      );
      hint = s.high
        ? tr(job.actions[0].reason)
        : t(
            'With no base drive the transistor is in cutoff. This ideal model shows the collector at the supply voltage.',
            'පාදම ධාරාවක් නැති විට ට්‍රාන්සිස්ටරය කපා හැරීමේ අවස්ථාවේ පවතී. මෙම ආදර්ශයේ සංග්‍රාහක වෝල්ටීයතාව සැපයුමට සමානයි.',
          );
    } else if (k === 'drive') {
      title = t('Switch the input', 'ආදානය මාරු කරන්න');
      body = tr(job.actions[0].prompt);
      meter = cell('VBE', voltage(v.BE)) + cell('VCE', voltage(v.CE));
      inputs = inputKeys;
      hint = t(
        'Watch the LED and the collector voltage as the switch changes.',
        'ස්විචය මාරු කරන විට LED එක සහ සංග්‍රාහක වෝල්ටීයතාව බලන්න.',
      );
    } else if (k === 'verify') {
      title = t('Test your prediction', 'පුරෝකථනය පරීක්ෂා කරන්න');
      body = t(
        'Select VR on the meter to measure across the 330 Ω resistor. Compare the reading with your prediction and record it.',
        '330 Ω ප්‍රතිරෝධය හරහා වෝල්ටීයතාව මැනීමට මීටරයේ VR තෝරන්න. ලැබුණු අගය පුරෝකථනය සමඟ සසඳා සටහන් කරන්න.',
      );
      meter = cell(t('Prediction', 'පුරෝකථනය'), '2.80 V') + cell('V' + s.mode, voltage(v[s.mode]));
      inputs = meterKeys;
      actions = main('record', t('Record', 'සටහන් කරන්න') + '  V' + s.mode);
      hint = hints.drop;
    } else if (k === 'drop' || k === 'current') {
      const drop = k === 'drop',
        q = job.actions[drop ? 1 : 2];
      title = drop
        ? t('Predict the resistor drop', 'ප්‍රතිරෝධයේ වෝල්ටීයතාව සොයන්න')
        : t('Calculate LED current', 'LED ධාරාව ගණනය කරන්න');
      body = tr(q.prompt);
      hint = tr(q.hint);
      meter =
        cell('VCE', voltage(v.CE)) + cell(drop ? 'LED' : 'VR', drop ? '2.00 V' : voltage(v.R));
      inputs = `<label for="npValue">${drop ? t('Voltage (V)', 'වෝල්ටීයතාව (V)') : t('Current (mA)', 'ධාරාව (mA)')}</label><input id="npValue" type="number" inputmode="decimal" step="any" autocomplete="off">`;
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (k === 'why') {
      const q = job.actions[3];
      title = t('Explain the result', 'ප්‍රතිඵලය පැහැදිලි කරන්න');
      body = tr(q.prompt);
      hint = tr(q.hint);
      meter = cell('VCE', voltage(v.CE)) + cell('LED', v.current.toFixed(1) + ' mA');
      inputs = [1, 2, 0].map((i) => sub('answer' + i, tr(q.options[i]))).join('');
    } else if (k === 'won') {
      title = t('Switch tested', 'ස්විචය පරීක්ෂා කළා');
      body = hints.why;
      meter =
        cell(t('Base current', 'පාදම ධාරාව'), v.base.toFixed(2) + ' mA') +
        cell(t('LED current', 'LED ධාරාව'), v.current.toFixed(1) + ' mA');
      hint = hints.current;
      actions =
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුවට →')) +
        pair(
          sub('save', t('Save report', 'වාර්තාව සුරකින්න')),
          sub('explore', t('Try other resistors', 'ප්‍රතිරෝධ වෙනස් කරන්න')),
        );
    } else {
      title = t('Change the brightness', 'දීප්තිය වෙනස් කරන්න');
      body = t(
        'Power off, choose another LED resistor and power on again. Compare the LED current with the input at 5 V.',
        'සැපයුම අක්‍රිය කර LED ප්‍රතිරෝධය වෙනස් කර යළි ක්‍රියාත්මක කරන්න. ආදානය 5 V විට LED ධාරාව සසඳන්න.',
      );
      meter = cell('V' + s.mode, voltage(v[s.mode])) + cell('LED', v.current.toFixed(1) + ' mA');
      inputs =
        inputKeys +
        meterKeys +
        three([330, 680, 1000].map((r) => sub('r' + r, r + ' Ω', r === s.resistance)));
      actions = pair(power, sub('result', t('Results', 'ප්‍රතිඵල')));
      hint = t(
        'A larger series resistance reduces LED current. Your original readings stay saved in the report.',
        'වැඩි ශ්‍රේණි ප්‍රතිරෝධයකින් LED ධාරාව අඩු වේ. මුල් අගයන් වාර්තාවේ තබා ඇත.',
      );
    }
    $('.vnTitle').innerHTML = `<h2>${title}</h2><p>${body}</p>`;
    $('.mtStep').textContent = `★ ${earned(s.errors)} / 3`;
    $('.vnMeter').innerHTML = meter;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent = s.warn === 'wire' ? tasks[s.wired][2] : hints[s.warn] || hint;
    note.classList.toggle('vnWarn', !!s.warn);
    $('.mtBase').textContent = !done
      ? base
      : locked
        ? t('Finish 3.4.1 to save stars.', 'තරු සුරැකීමට 3.4.1 අවසන් කරන්න.')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-ET-3.4.2.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      wire = s.wired,
      focus = document.activeElement?.dataset.vn,
      number = $('#npValue')?.value;
    if (key === 'reset') s = initial();
    else advance(s, key, $('#npValue')?.valueAsNumber);
    if (old === 'why' && s.stage === 'won' && !locked) saveScore?.(earned(s.errors));
    const changed = old !== s.stage || s.wired !== wire || key === 'reset';
    render();
    model?.update(s);
    if (!changed && number !== undefined) $('#npValue').value = number;
    if (s.stage === 'won' && changed) show('table');
    else if (key === 'reset' || old === 'won' || (old === 'free' && view === 'table')) show('home');
    else show(view, false);
    if (changed) {
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (focus) $(`[data-vn="${focus}"]`)?.focus({ preventScroll: true });
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      $('#npValue')?.select();
    }
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.id === 'npValue') {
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
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  model?.update(s);
  show(view);
  return close;
}
