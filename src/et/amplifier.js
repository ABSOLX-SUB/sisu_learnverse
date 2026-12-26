import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import {
  job,
  parts,
  adjustable,
  advance,
  reading,
  initial,
  complete,
  volts,
} from './amplifier-state.js';
import { amplifierBench } from './amplifier-model.js';
import { diagram, scope, report } from './amplifier-display.js';
import './regulator.css';
import './amplifier.css';

export function openAmplifier({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    scope: t('Scope', 'තිරය'),
    top: t('Top', 'ඉහළ'),
    detail: t('Board', 'පුවරුව'),
    flow: t('Circuit', 'පරිපථය'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(
    t,
    job.code,
    t('Common-emitter amplifier', 'පොදු විමෝචක වර්ධකය'),
    views,
    {
      page: job.page,
      topic: t('Analogue electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'),
    },
  );
  d.classList.add('rgLab', 'acGainLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  $('.vnMeter').setAttribute('aria-live', 'polite');
  const model = amplifierBench(stage, act, adjust);
  let s = initial(),
    view = model ? 'home' : 'flow';
  const tr = (v) => (v.includes(' / ') ? t(...v.split(' / ')) : v);
  const main = (id, name, disabled = false) => b(id, name, 'vnMain', disabled ? 'disabled' : '');
  const sub = (id, name, on) =>
    b(id, name, 'vnSub', on === undefined ? '' : `aria-pressed="${on}"`);
  const cell = (label, value) => `<div>${label}<b>${value}</b></div>`;
  const pair = (a, b) => `<div class="rgPair">${a + b}</div>`;
  const three = (items) => `<div class="rgThree">${items.join('')}</div>`;
  const tasks = {
    divider: [
      t('Find the bias divider', 'නැඹුරු විභව බෙදුම සොයන්න'),
      t(
        'Select the resistor pair that sets the base voltage before a signal is applied.',
        'සංඥාව යෙදීමට පෙර පාදම වෝල්ටීයතාව සකසන ප්‍රතිරෝධ යුගලය තෝරන්න.',
      ),
      t(
        'R1 and R2 divide the supply voltage to bias the base.',
        'R1 සහ R2 සැපයුම් වෝල්ටීයතාව බෙදා පාදම නැඹුරු කරයි.',
      ),
    ],
    load: [
      t('Find the collector load', 'සංග්‍රාහක භාරය සොයන්න'),
      t(
        'Which resistor connects the collector to the positive supply?',
        'සංග්‍රාහකය ධන සැපයුමට සම්බන්ධ කරන ප්‍රතිරෝධය කුමක්ද?',
      ),
      t(
        'RC is the collector resistor. More current through RC leaves less voltage at the collector.',
        'RC සංග්‍රාහක ප්‍රතිරෝධයයි. RC හරහා ධාරාව වැඩි වන විට සංග්‍රාහක වෝල්ටීයතාව අඩු වේ.',
      ),
    ],
    coupling: [
      t('Find the capacitors', 'ධාරිත්‍රක හඳුනාගන්න'),
      t(
        'Which pair passes the AC signal while blocking steady DC? Check the polarity marks.',
        'ස්ථිර DC අවහිර කර AC සංඥාව යවන යුගලය තෝරන්න. ධ්‍රැවීයතා ලකුණු බලන්න.',
      ),
      t(
        'C1 couples the input and C2 couples the output. Their positive leads face the biased transistor here.',
        'C1 ආදානයත් C2 ප්‍රතිදානයත් සම්බන්ධ කරයි. මෙහි ධන අග්‍ර නැඹුරු කළ ට්‍රාන්සිස්ටරය දෙසටයි.',
      ),
    ],
    emitter: [
      t('Check the terminals', 'අග්‍ර පරීක්ෂා කරන්න'),
      t(
        'Which BC547B lead is common to the input and output circuits?',
        'BC547B හි ආදාන සහ ප්‍රතිදාන පරිපථ දෙකට පොදු අග්‍රය කුමක්ද?',
      ),
      t(
        'E is the emitter, tied to 0 V. The input goes to B and the output comes from C.',
        '0 V ට සම්බන්ධ E විමෝචකයයි. ආදානය B වෙත යන අතර ප්‍රතිදානය C වෙතින් ලැබේ.',
      ),
    ],
  };
  const hints = {
    inspect: t('Identify the parts before switching on.', 'සැපයුම දීමට පෙර කොටස් හඳුනාගන්න.'),
    empty: t('Enter a number first.', 'පළමුව අගයක් ඇතුළත් කරන්න.'),
    raise: t(
      'Set the input to 80 mVpp to see both peaks flatten.',
      'ශිඛර දෙකම පැතලි වන අයුරු බැලීමට ආදානය 80 mVpp කරන්න.',
    ),
    gain: tr(job.actions[0].reason),
    sign: tr(job.actions[1].reason),
    clip: tr(job.actions[2].reason),
    restore: tr(job.actions[3].reason),
  };
  const flatViews = { flow: diagram, scope, table: report };
  function show(key, reset = true) {
    view = !model && !flatViews[key] ? (s.input ? 'scope' : 'flow') : key;
    const flat = !!flatViews[view];
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const id of Object.keys(views)) {
      const el = $(`[data-vn="${id}"]`);
      el.hidden = id === 'table' ? !complete(s) : !model && !flatViews[id];
      el.setAttribute('aria-pressed', id === view);
    }
    if (flat) graphic.innerHTML = flatViews[view](s, t);
    else if (reset) model.view(view);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Test record', 'පරීක්ෂණ වාර්තාව')
        : !s.power
          ? t('Power off', 'සැපයුම අක්‍රියයි')
          : !s.input
            ? t('DC bias', 'DC නැඹුරුව')
            : `${s.frequency} kHz   ·   ${volts(reading(s).output)}`;
  }
  function live() {
    const v = reading(s);
    return (
      cell('CH1 · ' + t('Input', 'ආදානය'), v.input + ' mVpp') +
      cell('CH2 · ' + t('Output', 'ප්‍රතිදානය'), volts(v.output))
    );
  }
  function render() {
    const k = s.stage,
      done = complete(s),
      task = tasks[k];
    let title,
      body,
      meter = '',
      inputs = '',
      actions = '',
      hint = '';
    if (task) {
      [title, body] = task;
      meter =
        cell(t('Parts', 'කොටස්'), parts.indexOf(k) + ' / 4') + cell(t('Signal', 'සංඥාව'), '0 mVpp');
      inputs =
        k === 'emitter'
          ? three([sub('collector', 'C'), sub('base', 'B'), sub('emitter', 'E')])
          : three([sub('coupling', 'C1 + C2'), sub('divider', 'R1 + R2'), sub('load', 'RC')]);
      hint =
        s.warn === k
          ? task[2]
          : t(
              'Use the circuit view to trace connections or select the parts on the board.',
              'සම්බන්ධතා බැලීමට පරිපථ රූපය භාවිත කරන්න හෝ පුවරුවේ කොටස් තෝරන්න.',
            );
    } else if (k === 'power' || k === 'bias') {
      title = t('Check the resting voltage', 'නිශ්චල වෝල්ටීයතාව මනින්න');
      body = t(
        'Leave the sine generator off. Power the trainer and record the DC collector voltage before applying a signal.',
        'සයින් ජනකය අක්‍රියව තබන්න. සැපයුම දී සංඥාව යෙදීමට පෙර සංග්‍රාහකයේ DC වෝල්ටීයතාව සටහන් කරන්න.',
      );
      meter =
        cell(t('Supply', 'සැපයුම'), s.power ? '5 V' : '—') +
        cell('VC · DC', s.power ? '2.50 V' : '—');
      actions =
        k === 'power'
          ? main('power', t('Power on', 'සැපයුම දෙන්න'))
          : main('record', t('Record DC voltage', 'DC වෝල්ටීයතාව සටහන් කරන්න'));
      hint = t(
        'Bias near half the supply gives the collector room to swing up and down.',
        'සැපයුමෙන් අඩකට ආසන්න නැඹුරුවක් ඇති විට සංග්‍රාහක වෝල්ටීයතාවට දෙපසටම වෙනස් විය හැක.',
      );
    } else if (k === 'signal' || k === 'measure') {
      title =
        k === 'signal'
          ? t('Apply a sine wave', 'සයින් තරංගයක් යොදන්න')
          : t('Measure both traces', 'තරංග දෙකම මනින්න');
      body =
        k === 'signal'
          ? t(
              'Enable a 1 kHz sine. CH1 measures the amplifier input and CH2 measures its output.',
              '1 kHz සයින් තරංගය ක්‍රියාත්මක කරන්න. CH1 මඟින් ආදානයත් CH2 මඟින් ප්‍රතිදානයත් මනියි.',
            )
          : t(
              'Record the peak-to-peak voltage on each channel. Use the scope readings for your calculation.',
              'නාලිකා දෙකේම ශිඛර අතර වෝල්ටීයතා සටහන් කරන්න. ගණනයට දෝලනේක්ෂයේ කියවීම් ගන්න.',
            );
      hint = tr(job.example);
      if (k === 'signal') actions = main('signal', t('Start sine wave', 'සයින් තරංගය අරඹන්න'));
      else {
        const first = s.mode === 'in';
        meter = live();
        inputs = pair(
          sub('inCH', (s.log.input ? '✓ ' : '') + 'CH1', first),
          sub('outCH', (s.log.output ? '✓ ' : '') + 'CH2', !first),
        );
        actions = main(
          'record',
          t('Record', 'සටහන් කරන්න') + (first ? ' CH1' : ' CH2'),
          !!(first ? s.log.input : s.log.output),
        );
      }
    } else if (k === 'gain') {
      title = t('Calculate the gain', 'ලාභය ගණනය කරන්න');
      body = tr(job.actions[0].prompt);
      hint = tr(job.actions[0].hint);
      meter = live();
      inputs =
        '<label for="acAnswer">|Av| · V/V</label><input id="acAnswer" type="number" inputmode="decimal" step="any" autocomplete="off">';
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (k === 'sign' || k === 'clip') {
      const sign = k === 'sign',
        q = job.actions[sign ? 1 : 2];
      title = sign
        ? t('Compare the phase', 'කලාව සසඳන්න')
        : t('Read the waveform', 'තරංග රූපය බලන්න');
      body = tr(q.prompt);
      hint = tr(q.hint);
      meter = live();
      const options = (sign ? [1, 0, 2] : [2, 1, 0]).map((i) =>
        sub('answer' + i, tr(q.options[i])),
      );
      inputs = sign ? three(options) : options.join('');
    } else if (adjustable(s)) {
      const free = k === 'free',
        up = k === 'overdrive';
      title = free
        ? t('Explore the amplifier', 'වර්ධකය අත්හදා බලන්න')
        : up
          ? t('Push the input higher', 'ආදානය වැඩි කරන්න')
          : t('Restore a clean sine', 'පිරිසිදු තරංගය යළි ලබාගන්න');
      body = free
        ? t(
            'Change amplitude and frequency. Find the largest input that keeps both peaks rounded.',
            'විස්තාරය හා සංඛ්‍යාතය වෙනස් කරන්න. ශිඛර කැපෙන්නේ නැති උපරිම ආදානය සොයන්න.',
          )
        : up
          ? t(
              'Turn the dial or move the slider to 80 mVpp. Watch the output peaks as input rises.',
              'ආදානය 80 mVpp දක්වා වැඩි කරන්න. ප්‍රතිදාන ශිඛර වෙනස් වන අයුරු බලන්න.',
            )
          : tr(job.actions[3].prompt);
      hint = free
        ? t(
            'The scales stay fixed at 25 mV/div on CH1 and 0.5 V/div on CH2. Each horizontal division spans 200 µs.',
            'CH1 හි කොටසකට 25 mV සහ CH2 හි කොටසකට 0.5 V යි. තිරස් කොටසකට 200 µs යි.',
          )
        : up
          ? hints.sign
          : hints.clip;
      meter = live();
      inputs = `<label for="acDial">${t('Input level', 'ආදානය')}<output>${s.input} mVpp</output></label><div class="vnRange">${b('less', '−')}<input type="range" min="5" max="80" step="5" id="acDial" value="${s.input}">${b('more', '+')}</div>`;
      if (free)
        inputs +=
          pair(sub('inCH', 'CH1', s.mode === 'in'), sub('outCH', 'CH2', s.mode === 'out')) +
          three([0.5, 1, 2].map((h) => sub('hz' + h, h + ' kHz', h === s.frequency)));
      actions = free
        ? main('result', t('Results', 'ප්‍රතිඵල'))
        : main(
            'confirm',
            up
              ? t('Capture trace', 'තරංගය සටහන් කරන්න')
              : t('Check output', 'ප්‍රතිදානය පරීක්ෂා කරන්න'),
          );
    } else {
      title = t('Gain measured', 'ලාභය මැන අවසන්');
      body = hints.restore;
      meter =
        cell(t('Signed gain', 'ලකුණ සහිත ලාභය'), '−40 V/V') +
        cell(t('Phase shift', 'කලා වෙනස'), '180°');
      hint = hints.sign;
      actions =
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුවට →')) +
        pair(
          sub('save', t('Save report', 'වාර්තාව සුරකින්න')),
          sub('explore', t('Explore', 'අත්හදා බලන්න')),
        );
    }
    $('.vnTitle').innerHTML = `<h2>${title}</h2><p>${body}</p>`;
    $('.mtStep').textContent = `★ ${earned(s.errors)} / 3`;
    $('.vnMeter').innerHTML = meter;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent = hints[s.warn] || hint;
    note.classList.toggle('vnWarn', !!s.warn);
    $('.mtBase').textContent = !done
      ? base
      : locked
        ? t('Finish 3.4.2 to save stars.', 'තරු සුරැකීමට 3.4.2 අවසන් කරන්න.')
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
      link.download = 'Sisu-ET-3.5.1.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }

    if (key === 'less' || key === 'more') return adjust(s.input + (key === 'less' ? -5 : 5));
    const old = s.stage,
      focus = document.activeElement?.dataset.vn,
      number = $('#acAnswer')?.value;
    if (key === 'reset') s = initial();
    else advance(s, key, $('#acAnswer')?.valueAsNumber);
    if (old === 'restore' && s.stage === 'won' && !locked) saveScore?.(earned(s.errors));
    const changed = old !== s.stage || key === 'reset';
    render();
    model?.update(s);
    if (!changed && number !== undefined) $('#acAnswer').value = number;
    if (s.stage === 'won' && changed) show('table');
    else if (key === 'reset' || old === 'won' || (old === 'free' && view === 'table')) show('home');
    else if (changed && s.stage === 'measure' && (view === 'detail' || view === 'flow'))
      show('scope');
    else if (changed && s.stage === 'power' && view === 'detail') show('home');
    else show(view, false);
    if (changed) {
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (focus) $(`[data-vn="${focus}"]`)?.focus({ preventScroll: true });
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      $('#acAnswer')?.select();
    }
  }
  function adjust(value) {
    if (!adjustable(s)) return;
    advance(s, 'adjust', value);
    $('#acDial').value = s.input;
    $('.vnInputs output').textContent = s.input + ' mVpp';
    $('.vnMeter').innerHTML = live();
    if (note.classList.contains('vnWarn')) {
      note.classList.remove('vnWarn');
      note.textContent = s.stage === 'restore' ? tr(job.actions[3].hint) : hints.sign;
    }
    model?.update(s);
    show(view === 'table' || view === 'flow' ? 'scope' : view, false);
  }
  d.oninput = (e) => {
    if (e.target.id === 'acDial') adjust(e.target.valueAsNumber);
  };
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.id === 'acAnswer') {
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
