import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import { job, initial, complete, advance, reading, range, loads } from './regulator-state.js';
import { scope, diagram, report, pinNames, voltage } from './regulator-diagram.js';
import { regulatorBench } from './regulator-model.js';
import './regulator.css';

export function openRegulator({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    detail: t('Pins', 'අග්‍ර'),
    flow: t('Circuit', 'පරිපථය'),
    scope: t('Scope', 'තරංග'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(
    t,
    job.code,
    t('Regulated DC supply', 'යාමිත DC සැපයුම'),
    views,
    { topic: t('Analogue electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'), page: job.page },
  );
  d.classList.add('rgLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = regulatorBench(stage, act, adjust);
  const tr = (v) => (v.includes(' / ') ? t(...v.split(' / ')) : v);
  const main = (key, label) => b(key, label, 'vnMain'),
    sub = (key, label) => b(key, label, 'vnSub');
  const pair = (a, b) => '<div class="rgPair">' + a + b + '</div>';
  const three = (buttons) => '<div class="rgThree">' + buttons.join('') + '</div>';
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const q = job.actions;
  const feedback = {
    pin1: t(
      'With the label facing you and the leads pointing down, the input is on the left, pin 1.',
      'අකුරු ඔබ දෙසටත් අග්‍ර පහළටත් ඇති විට වම්පස 1 වන අග්‍රය ආදානයයි.',
    ),
    pin3: t(
      'Pin 3 on the right supplies the regulated voltage to the load.',
      'දකුණුපස 3 වන අග්‍රයෙන් භාරයට යාමිත වෝල්ටීයතාව ලැබේ.',
    ),
    pin2: t(
      'The centre pin, 2, is the shared 0 V reference for input and output.',
      'මැද 2 වන අග්‍රය ආදානය හා ප්‍රතිදානය සඳහා පොදු 0 V අග්‍රයයි.',
    ),
    return: t(
      'The stripes on C1 and C2 mark their negative terminals. Both go to the common 0 V rail on this trainer.',
      'C1 හා C2 හි පටිවලින් ඍණ අග්‍ර දැක්වේ. මෙම ආදර්ශයේ ඒවා පොදු 0 V මාර්ගයට සම්බන්ධ වේ.',
    ),
    output: tr(q[0].reason),
    minimum: tr(q[1].reason),
    heat: tr(q[2].reason),
    dip: tr(q[3].reason),
    empty: t('Enter a value in watts.', 'වොට්වලින් අගයක් ඇතුළත් කරන්න.'),
    excess: t(
      'The input still drops below 11 V. Reduce the ripple amplitude to 1 V so that 12 − 1 = 11 V.',
      'ආදානය තවමත් 11 V ට අඩු වේ. 12 − 1 = 11 V වීමට රැලිති විස්තාරය 1 V දක්වා අඩු කරන්න.',
    ),
    more: t(
      'The output is steady, but more ripple is possible. The largest amplitude is 12 − 11 = 1 V.',
      'ප්‍රතිදානය ස්ථාවරයි. එහෙත් රැලිති විස්තාරය තවත් වැඩි කළ හැක. උපරිමය 12 − 11 = 1 V යි.',
    ),
  };
  let s = initial(),
    view = 'home';
  const minLabel = t('Minimum', 'අවමය');
  function show(key, reset = true) {
    if (key === 'table' && !complete(s)) return;
    view = !model && !['table', 'flow', 'scope'].includes(key) ? (s.power ? 'scope' : 'flow') : key;
    const flat = ['flow', 'scope', 'table'].includes(view);
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const id of Object.keys(views)) {
      const el = $('[data-vn="' + id + '"]');
      el.hidden = id === 'table' ? !complete(s) : !model && !['flow', 'scope'].includes(id);
      el.setAttribute('aria-pressed', id === view);
    }
    if (flat) {
      graphic.innerHTML = { table: report, flow: diagram, scope }[view](s, t);
      if (matchMedia('(prefers-reduced-motion: reduce)').matches)
        graphic.querySelector('svg')?.pauseAnimations();
    } else if (reset) model.view(view);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Test record', 'පරීක්ෂණ වාර්තාව')
        : !s.power
          ? t('Supply off', 'සැපයුම විසන්ධියි')
          : reading(s).dropout
            ? t('Dropout', 'යාමනය බිඳ වැටේ')
            : t('Regulated', 'යාමිතයි');
  }

  function meters() {
    const v = reading(s),
      suffix = s.amplitude ? ' · ' + minLabel : '';
    return (
      cell('IN' + suffix, s.power ? voltage(v.input) : '—') +
      cell('OUT' + suffix, s.power ? voltage(v.output) : '—')
    );
  }
  function setting() {
    return s.stage === 'fix' ? s.amplitude.toFixed(2) + ' V' : voltage(s.vin);
  }
  function slider() {
    const r = range(s),
      label =
        s.stage === 'fix'
          ? t('Ripple amplitude', 'රැලිති විස්තාරය')
          : s.amplitude
            ? t('Mean input', 'සාමාන්‍ය ආදානය')
            : t('DC input', 'DC ආදානය');
    return (
      '<label for="rgDial">' +
      label +
      '<output for="rgDial">' +
      setting() +
      '</output></label><div class="vnRange">' +
      b('less', '−', 'vnSub', 'aria-label="' + t('Decrease', 'අඩු කරන්න') + '"') +
      '<input id="rgDial" type="range" min="' +
      r.min +
      '" max="' +
      r.max +
      '" value="' +
      r.value +
      '" step="' +
      r.step +
      '">' +
      b('more', '+', 'vnSub', 'aria-label="' + t('Increase', 'වැඩි කරන්න') + '"') +
      '</div>'
    );
  }
  function render() {
    let title,
      prompt,
      message = '',
      meter = meters(),
      inputs = '',
      actions = '';
    const k = s.stage,
      done = complete(s);
    const power = main(
      'power',
      s.power ? t('Switch off', 'විසන්ධි කරන්න') : t('Switch on', 'සැපයුම දෙන්න'),
    );
    const bank = () =>
      three(
        loads.map((v) => b('ma' + v, v + ' mA', 'vnSub', 'aria-pressed="' + (s.load === v) + '"')),
      );
    const save = sub('save', t('Save record', 'වාර්තාව ගන්න'));
    if (k === 'pins') {
      const names = [
        t('input', 'ආදානය'),
        t('output', 'ප්‍රතිදානය'),
        t('common return', 'පොදු අග්‍රය'),
      ];
      const target = names[s.pins];
      title = t('Identify the pins', 'අග්‍ර හඳුනාගන්න');
      prompt = t(
        'Select the ' +
          target +
          ' on the 7809. Look at the printed face with the leads pointing down.',
        '7809 හි අකුරු ඇති පැත්ත ඔබ දෙසටත් අග්‍ර පහළටත් තබා ' + target + ' තෝරන්න.',
      );
      meter =
        cell(t('Pin', 'අග්‍රය'), s.pins + 1 + ' / 3') +
        cell(t('Find', 'සොයන්න'), ['IN', 'OUT', 'GND'][s.pins]);
      message = t(
        'Use Circuit to check the front view. Select a metal lead, a ring or a numbered button.',
        'ඉදිරිපස බැලීමට පරිපථය තෝරන්න. ලෝහ අග්‍රයක්, වළල්ලක් හෝ අංකයක් තෝරන්න.',
      );
      actions = three(
        pinNames.map((name, i) =>
          b(
            'pin' + (i + 1),
            s.pins > [0, 2, 1][i] ? name : String(i + 1),
            'vnSub',
            s.pins > [0, 2, 1][i] ? 'disabled' : '',
          ),
        ),
      );
    } else if (k === 'return') {
      title = t('Check the return', 'පොදු අග්‍රය බලන්න');
      prompt = t(
        'Power is off. Where should the striped ends of C1 and C2 connect on this trainer?',
        'සැපයුම විසන්ධියි. C1 හා C2 හි පටි ඇති අග්‍ර සම්බන්ධ විය යුත්තේ කොතැනටද?',
      );
      meter = cell('IN · GND · OUT', '1 · 2 · 3') + cell('7809', '9 V');
      message = t(
        'The two capacitors share a return with the middle pin. Your choice seats the virtual module.',
        'ධාරිත්‍රක දෙකට හා මැද අග්‍රයට එකම පොදු මාර්ගයක් ඇත. නිවැරදි පිළිතුරෙන් ආදර්ශය සවි වේ.',
      );
      actions = pair(sub('positive', '+ 12 V'), sub('ground', '0 V · GND'));
    } else if (k === 'start') {
      title = t('Run without a load', 'භාරය රහිතව බලමු');
      prompt = t(
        'The 7809 is seated. Start with a 12 V input and no external load. Watch the two meters.',
        '7809 සවි කර ඇත. බාහිර භාරයක් නැතිව 12 V ආදානයක් දී මීටර දෙක බලන්න.',
      );
      meter =
        cell(t('Trainer range', 'ආදර්ශ පරාසය'), '8 – 14 V') +
        cell(t('Headroom', 'අමතර වෝල්ටීයතාව'), '2 V');
      message = tr(job.example);
      actions = power;
    } else if (k === 'output') {
      title = t('Read the output', 'ප්‍රතිදානය කියවන්න');
      prompt = tr(q[0].prompt);
      message = tr(q[0].hint);
      actions = three([sub('12v', '12 V'), sub('3v', '3 V'), sub('9v', '9 V')]);
    } else if (k === 'load') {
      const target = loads[s.log.length];
      title = t('Test under load', 'භාරයක් යොදා බලමු');
      prompt = t(
        'Select ' + target + ' mA. Compare OUT with the no-load reading, then record the result.',
        target + ' mA තෝරන්න. භාර රහිත ප්‍රතිදානය සමඟ සසඳා කියවීම සටහන් කරන්න.',
      );
      inputs = bank();
      message = s.log.map((v) => v.load + ' mA → ' + voltage(v.output)).join('   ·   ');
      actions = main('record', t('Record readings', 'කියවීම් සටහන් කරන්න'));
    } else if (k === 'heat') {
      title = t('Where does the power go?', 'ජවය වැය වන්නේ කෙසේද?');
      prompt = tr(q[2].prompt);
      message = 'P ≈ (IN − OUT) × I. ' + tr(q[2].hint);
      inputs =
        '<label for="rgValue">' +
        t('Power loss (W)', 'ජව හානිය (W)') +
        '</label><input id="rgValue" type="number" inputmode="decimal" step="any" autocomplete="off">';
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (k === 'minimum' || k === 'fix') {
      const fix = k === 'fix';
      title = fix
        ? t('Remove the dips', 'බැස්ම ඉවත් කරමු')
        : t('Find the threshold', 'අවම ආදානය සොයන්න');
      prompt = fix
        ? t(
            'Keep the mean at 12 V. Find the largest ripple amplitude that keeps OUT at 9 V throughout the cycle.',
            'සාමාන්‍යය 12 V තබා මුළු චක්‍රය පුරාම ප්‍රතිදානය 9 V තබන උපරිම රැලිති විස්තාරය සොයන්න.',
          )
        : tr(q[1].prompt);
      inputs = slider();
      message = fix
        ? t(
            'Minimum input = 12 V − amplitude. Keep the amber curve on or above the dashed line.',
            'අවම ආදානය = 12 V − විස්තාරය. කහ වක්‍රය කඩ ඉර මත හෝ ඊට ඉහළින් තබන්න.',
          )
        : tr(q[1].hint);
      actions = main('confirm', t('Check setting', 'සැකසුම පරීක්ෂා කරන්න'));
    } else if (k === 'dip') {
      title = t('Look below the average', 'අවම අගය බලන්න');
      prompt = tr(q[3].prompt);
      message = tr(q[3].hint);
      actions =
        sub('steady', tr(q[3].options[1])) +
        sub('dips', tr(q[3].options[0])) +
        sub('rises', tr(q[3].options[2]));
    } else if (k === 'won') {
      title = t('Supply tested', 'පරීක්ෂාව අවසන්');
      prompt = t(
        'At 12 V in, all three trials held 9 V. The 50 mA load produced twice the regulator loss of the 25 mA load.',
        '12 V ආදානයේදී අවස්ථා තුනේම ප්‍රතිදානය 9 V විය. 50 mA දී යාමකයේ ජව හානිය 25 mA දී මෙන් දෙගුණයකි.',
      );
      meter = cell('25 mA', '0.075 W') + cell('50 mA', '0.150 W');
      message = tr(job.example);
      actions =
        main('jobs', t('Back to jobs', 'වැඩ ලැයිස්තුවට')) +
        pair(save, sub('free', t('Explore', 'අත්හදා බලන්න')));
    } else {
      title = t('Explore the supply', 'සැපයුම අත්හදා බලන්න');
      prompt = t(
        'Change the input and load. With ripple on, the meters show the lowest voltages.',
        'ආදානය හා භාරය වෙනස් කරන්න. රැලිති ඇති විට මීටර අවම අගයන් දක්වයි.',
      );
      inputs = slider() + bank();
      message = s.amplitude
        ? t(
            'Ripple is ±1.5 V. The trainer limits the mean so the signal stays within 8–14 V.',
            'රැලිති ±1.5 V යි. ආදානය 8–14 V අතර තැබීමට සාමාන්‍ය අගය සීමා වේ.',
          )
        : t('Power loss', 'ජව හානිය') + ' · ' + reading(s).watts.toFixed(3) + ' W';
      actions =
        pair(
          power,
          sub('ripple', s.amplitude ? t('Use DC', 'DC යොදන්න') : t('Add ripple', 'රැලිති යොදන්න')),
        ) + pair(save, sub('jobs', t('Jobs', 'වැඩ')));
    }
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnMeter').innerHTML = meter;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent =
      s.warn === 'load'
        ? t(
            'Select ' + loads[s.log.length] + ' mA first.',
            'පළමුව ' + loads[s.log.length] + ' mA තෝරන්න.',
          )
        : feedback[s.warn] || message;
    note.classList.toggle('vnWarn', !!s.warn);
    $('.mtBase').textContent = !done
      ? base
      : locked
        ? t('Finish 3.3.1 to save stars.', 'තරු සුරැකීමට 3.3.1 අවසන් කරන්න.')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function act(key) {
    if (key === 'jobs' || key === 'exit') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-ET-3.3.2.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    if (
      (/^pin/.test(key) && s.stage !== 'pins') ||
      (/^ma/.test(key) && !['load', 'free'].includes(s.stage)) ||
      (key === 'power' && !['start', 'free'].includes(s.stage))
    )
      return;
    const old = s.stage,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') s = initial();
    else if (key === 'more' || key === 'less') {
      if (!$('#rgDial')) return;
      const r = range(s);
      advance(s, 'adjust', r.value + (key === 'more' ? r.step : -r.step));
    } else advance(s, key, $('#rgValue')?.valueAsNumber);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won' && !locked) saveScore?.(earned(s.errors));
    render();
    model?.update(s);
    if (change) {
      show(s.stage === 'won' ? 'table' : ['fix', 'dip'].includes(s.stage) ? 'scope' : 'home');
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      if (view === 'table') show('home');
      else show(view, false);
      if (focus) $('[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      $('#rgValue')?.focus({ preventScroll: true });
    }
  }
  d.oninput = (e) => {
    if (e.target.id === 'rgDial') adjust(e.target.valueAsNumber);
  };
  function adjust(value) {
    const input = $('#rgDial');
    if (!input) return;
    advance(s, 'adjust', value);
    input.value = String(range(s).value);
    $('.vnMeter').innerHTML = meters();
    $('.vnInputs output').textContent = setting();
    if (note.classList.contains('vnWarn')) {
      note.textContent = '';
      note.classList.remove('vnWarn');
    }
    if (s.stage === 'free' && !s.amplitude)
      note.textContent = t('Power loss', 'ජව හානිය') + ' · ' + reading(s).watts.toFixed(3) + ' W';
    model?.update(s);
    if (view === 'table') show('home');
    else show(view, false);
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.id === 'rgValue') {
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
  show('home');
  return close;
}
