import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import { job, initial, complete, advance, reading, estimate } from './bridge-state.js';
import { scope, diagram, report } from './bridge-diagram.js';
import { bridgeBench } from './bridge-model.js';
import './bridge.css';

export function openBridge({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    detail: t('Diodes', 'ඩයෝඩ'),
    flow: t('Circuit', 'පරිපථය'),
    scope: t('Scope', 'තරංග'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('Bridge rectifier', 'සේතු සෘජුකාරකය'), views, {
    topic: t('Analogue electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'),
    page: job.page,
  });
  d.classList.add('brLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = bridgeBench(stage, act);
  const tr = (v) => t(...v.split(' / '));
  const main = (key, label) => b(key, label, 'vnMain'),
    sub = (key, label) => b(key, label, 'vnSub');
  const pair = (a, b) => '<div class="brPair">' + a + b + '</div>';
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const feedback = {
    d1: t(
      'Start at A. D1 points towards the positive output. Its silver band is at +.',
      'A සිට අරඹන්න. D1 හි රිදී පටිය ධන ප්‍රතිදානය දෙසටයි.',
    ),
    d2: t(
      'After the load, follow the negative rail through D2 to B.',
      'භාරයෙන් පසු ඍණ අග්‍රයේ සිට D2 හරහා B වෙත යන්න.',
    ),
    d3: t(
      'B is positive now. D3 leads from B to the same positive output.',
      'දැන් B ධනයි. B සිට එම ධන ප්‍රතිදානයට යන්නේ D3 හරහායි.',
    ),
    d4: t(
      'D4 returns current from the negative output to A.',
      'ඍණ ප්‍රතිදානයෙන් A වෙත ධාරාව ආපසු ගෙන යන්නේ D4 යි.',
    ),
    pairs: tr(job.actions[0].reason),
    frequency: tr(job.actions[1].reason),
    peak: tr(job.actions[2].reason),
    tune: tr(job.actions[3].reason),
    polarity: t(
      'The capacitor sits in parallel with the load. Its positive terminal goes to + and the striped negative side goes to −.',
      'ධාරිත්‍රකය භාරයට සමාන්තරව යොදන්න. ධන අග්‍රය + වෙතත් පටිය සහිත ඍණ අග්‍රය − වෙතත් යොදන්න.',
    ),
    compare: t(
      'At fixed frequency and capacitance, twice the current drains twice the charge between peaks. Ripple doubles.',
      'සංඛ්‍යාතය හා ධාරිතාව නියත විට ධාරාව දෙගුණ වීමෙන් ශිඛර අතර වැය වන ආරෝපණය හා රැලිති දෙගුණ වේ.',
    ),
    off: t(
      'Switch off the simulated supply before changing the setup.',
      'සැකසුම වෙනස් කිරීමට පෙර ආදර්ශ සැපයුම විසන්ධි කරන්න.',
    ),
    load: t('Select 100 mA before switching on.', 'සැපයුම දීමට පෙර 100 mA තෝරන්න.'),
    empty: t('Enter a number.', 'අගයක් ඇතුළත් කරන්න.'),
  };
  let s = initial(),
    view = 'home',
    discharge = false;
  function show(key, reset = true) {
    const done = complete(s);
    if (key === 'table' && !done) return;
    view = !model && !['table', 'flow', 'scope'].includes(key) ? (s.power ? 'scope' : 'flow') : key;
    const flat = ['flow', 'scope', 'table'].includes(view);
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const id of Object.keys(views)) {
      const el = $('[data-vn="' + id + '"]');
      el.hidden = id === 'table' ? !done : !model && !['flow', 'scope'].includes(id);
      el.setAttribute('aria-pressed', id === view);
    }
    if (!s.power || view !== 'flow') discharge = false;
    if (flat) graphic.innerHTML = { table: report, flow: diagram, scope }[view](s, t, discharge);
    else if (reset) model.view(view);
    if (flat && matchMedia('(prefers-reduced-motion: reduce)').matches)
      graphic.querySelector('svg')?.pauseAnimations();
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Test record', 'පරීක්ෂණ වාර්තාව')
        : s.power
          ? '6 V AC   ·   50 Hz'
          : t('Supply off', 'සැපයුම විසන්ධියි');
    $('.vnMarks').innerHTML =
      view === 'flow' && s.power
        ? b('cycle', t('Swap half-cycle', 'අර්ධ චක්‍රය මාරු කරන්න')) +
          (s.cap
            ? b('discharge', discharge ? t('At peak', 'ශිඛරයේදී') : t('Between peaks', 'ශිඛර අතර'))
            : '')
        : '';
  }
  function render() {
    const k = s.stage,
      free = k === 'free',
      done = complete(s),
      q = job.actions,
      live = reading(s);
    let title,
      prompt,
      meter = '',
      inputs = '',
      actions = '',
      message = '';
    const volts = (v) => v.toFixed(2) + ' V';
    const results = (r) =>
      cell(t('Mean DC', 'සාමාන්‍ය DC'), volts(r.mean)) +
      cell(t('Ripple · Vpp', 'රැලිති · Vpp'), volts(r.pp));
    const start = main(
      'power',
      s.power ? t('Switch off', 'විසන්ධි කරන්න') : t('Switch on', 'සැපයුම දෙන්න'),
    );
    const load = sub('load', t('Select ', 'තෝරන්න ') + (s.load === 50 ? '100' : '50') + ' mA');
    const zoom = sub(
      'zoom',
      s.zoom ? t('Full waveform', 'සම්පූර්ණ තරංගය') : t('Zoom into ripple', 'රැලිති විශාල කරන්න'),
    );
    const jobs = main('jobs', t('Back to jobs', 'වැඩ ලැයිස්තුවට'));
    const save = sub('save', t('Save record', 'වාර්තාව ගන්න'));
    if (k === 'trace' || k === 'reverse') {
      const first = s.half ? 'B' : 'A',
        last = s.half ? 'A' : 'B';
      title = s.half
        ? t('Reverse the input', 'ආදානය මාරු කරමු')
        : t('Trace the bridge', 'ධාරා මඟ සොයන්න');
      prompt =
        k === 'reverse'
          ? t(
              'A → D1 → + → load → − → D2 → B. Now make B positive.',
              'A → D1 → + → භාරය → − → D2 → B. දැන් B ධන කරමු.',
            )
          : s.path.length
            ? t(
                'Current passes through the load. Which diode leads from − back to ' + last + '?',
                'ධාරාව භාරය හරහා ගලයි. − සිට ' + last + ' වෙත ආපසු යන්නේ කුමන ඩයෝඩය හරහාද?',
              )
            : t(
                first +
                  ' is positive. Select the diode that leads from ' +
                  first +
                  ' to the + output.',
                first + ' ධනයි. ' + first + ' සිට + ප්‍රතිදානයට යන ඩයෝඩය තෝරන්න.',
              );
      meter =
        cell(first + ' → +', s.path[0]?.toUpperCase() || '…') +
        cell('− → ' + last, s.path[1]?.toUpperCase() || '…');
      message = t(
        'Follow the silver bands towards the cathodes. Use Circuit to see the symbols.',
        'රිදී පටිවලින් කැතෝඩ දැක්වේ. සංකේත බැලීමට පරිපථය තෝරන්න.',
      );
      actions =
        k === 'reverse'
          ? main('reverse', t('Next half-cycle →', 'ඊළඟ අර්ධ චක්‍රය →'))
          : '<div class="brPair">' +
            [1, 2, 3, 4]
              .map((i) => b('d' + i, 'D' + i, 'vnSub', s.path.includes('d' + i) ? 'disabled' : ''))
              .join('') +
            '</div>';
    } else if (k === 'pairs') {
      title = t('Two paths, one direction', 'මාර්ග දෙකම එක දිශාවට');
      prompt = tr(q[0].prompt);
      message = tr(q[0].hint);
      meter = cell('A +', 'D1 · D2') + cell('B +', 'D3 · D4');
      actions =
        '<div class="brThree">' + sub('one', '1') + sub('two', '2') + sub('four', '4') + '</div>';
    } else if (k === 'start') {
      title = t('Run the bare bridge', 'සේතුව පරීක්ෂා කරමු');
      prompt = t(
        'The four diodes are connected. Switch on the isolated 6 V AC simulation without a capacitor.',
        'ඩයෝඩ හතර සම්බන්ධයි. ධාරිත්‍රකය නොමැතිව වෙන් කළ 6 V AC ආදර්ශ සැපයුම දෙන්න.',
      );
      meter = cell('AC', '6 V RMS') + cell(t('Frequency', 'සංඛ්‍යාතය'), '50 Hz');
      message = feedback.pairs;
      actions = start;
    } else if (['raw', 'smooth', 'heavy'].includes(k)) {
      title = {
        raw: t('Read the pulses', 'ස්පන්දන බලන්න'),
        smooth: t('Measure the ripple', 'රැලිති මනින්න'),
        heavy: t('Repeat at 100 mA', '100 mA දී නැවත මනින්න'),
      }[k];
      prompt =
        k === 'raw'
          ? t(
              'Compare the amber AC trace with the green load voltage. Both halves now give positive pulses.',
              'කහ AC තරංගය හා කොළ භාර වෝල්ටීයතාව සසඳන්න. අර්ධ චක්‍ර දෙකේම ධන ස්පන්දන ලැබේ.',
            )
          : t(
              'The capacitor charges near each peak and supplies the load in between. Zoom in to inspect the voltage drop.',
              'එක් එක් ශිඛරය අසල ධාරිත්‍රකය ආරෝපණය වී ඒ අතර භාරයට ධාරාව දෙයි. බැස්ම බැලීමට තරංගය විශාල කරන්න.',
            );
      meter = results(live);
      message =
        (s.cap ? s.cap + ' µF' : t('No capacitor', 'ධාරිත්‍රකය නැත')) +
        '  ·  ' +
        s.load +
        ' mA  ·  ' +
        t('Vpp = maximum − minimum', 'Vpp = උපරිමය − අවමය');
      actions =
        main('record', t('Record readings', 'කියවීම් සටහන් කරන්න')) +
        (s.cap ? zoom : sub('scope', t('Enlarge traces', 'තරංග විශාල කරන්න')));
    } else if (k === 'frequency' || k === 'peak') {
      const item = q[k === 'frequency' ? 1 : 2];
      title =
        k === 'frequency'
          ? t('Count the peaks', 'ශිඛර ගණන් කරන්න')
          : t('Allow for two drops', 'වෝල්ටීයතා බැස්ම දෙකක්');
      prompt = tr(item.prompt);
      message = tr(item.hint);
      inputs =
        '<label for="brValue">' +
        t('Your answer', 'ඔබේ පිළිතුර') +
        ' (' +
        item.unit +
        ')</label><input id="brValue" type="number" inputmode="decimal" step="any" autocomplete="off">';
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (k === 'filter' || k === 'polarity') {
      title = t('Add the capacitor', 'ධාරිත්‍රකය යොදන්න');
      prompt =
        k === 'filter'
          ? t(
              'Switch off before fitting C1 across the load. This simulator automatically discharges the capacitor when switched off.',
              'භාරයට සමාන්තරව C1 යෙදීමට පෙර සැපයුම විසන්ධි කරන්න. මෙම ආදර්ශයේදී එවිට ධාරිත්‍රකය ස්වයංක්‍රීයව විසර්ජනය වේ.',
            )
          : t(
              'Which output should connect to the positive terminal of C1?',
              'C1 හි ධන අග්‍රයට සම්බන්ධ කළ යුතු ප්‍රතිදානය කුමක්ද?',
            );
      message =
        k === 'filter'
          ? feedback.peak
          : t(
              'The stripe on the can marks the negative terminal.',
              'ධාරිත්‍රකයේ පටියෙන් ඍණ අග්‍රය දැක්වේ.',
            );
      actions = k === 'filter' ? start : pair(sub('minus', '−'), sub('plus', '+'));
    } else if (k === 'tune' || free) {
      title = free
        ? t('Explore the bench', 'අත්හදා බලන්න')
        : t('Smooth the output', 'ප්‍රතිදානය සුමට කරමු');
      prompt = free
        ? t(
            'Switch off to change the load or capacitor. Your recorded results stay unchanged.',
            'භාරය හෝ ධාරිතාව වෙනස් කිරීමට සැපයුම විසන්ධි කරන්න. මුල් වාර්තාව වෙනස් නොවේ.',
          )
        : tr(q[3].prompt);
      meter = s.power
        ? results(live)
        : cell('C1', s.cap ? s.cap + ' µF' : '—') +
          cell(t('Predicted Vpp', 'අපේක්ෂිත Vpp'), volts(estimate(s)));
      if (!s.power && s.cap)
        inputs =
          '<label for="brCap">' +
          t('Capacitance', 'ධාරිතාව') +
          ' (µF)</label><div class="vnRange">' +
          sub('less', '−') +
          '<input id="brCap" type="range" min="200" max="2000" step="100" value="' +
          s.cap +
          '">' +
          sub('more', '+') +
          '</div>';
      message =
        'ΔV ≈ I / (f × C)   ·   ' +
        s.load +
        ' mA  ·  100 Hz  ·  ' +
        t('Use A and F.', 'A හා F භාවිත කරන්න.');
      actions =
        start +
        (free
          ? (!s.power
              ? pair(
                  load,
                  sub('toggle', s.cap ? t('Remove C1', 'C1 ඉවත් කරන්න') : t('Fit C1', 'C1 යොදන්න')),
                )
              : s.cap
                ? zoom
                : '') + pair(save, sub('jobs', t('Jobs', 'වැඩ')))
          : '');
    } else if (k === 'load') {
      title = t('Increase the load', 'භාරය වැඩි කරමු');
      prompt = t(
        'The simulator switched off and discharged C1. Keep 1000 µF, select 100 mA and switch on again.',
        'ආදර්ශ සැපයුම විසන්ධි වී C1 විසර්ජනය වී ඇත. 1000 µF තබා 100 mA තෝරා නැවත සැපයුම දෙන්න.',
      );
      meter = cell('C1', '1000 µF') + cell(t('Load', 'භාරය'), s.load + ' mA');
      message = feedback.tune;
      actions = s.load === 50 ? load : start;
    } else if (k === 'compare') {
      title = t('Compare the readings', 'කියවීම් සසඳන්න');
      prompt = t(
        'At the same capacitance, what happened to the ripple when the current doubled?',
        'ධාරිතාව නොවෙනස්ව ධාරාව දෙගුණ වූ විට රැලිති වෙනස් වූයේ කෙසේද?',
      );
      meter = cell('50 mA', volts(s.log[1].pp)) + cell('100 mA', volts(s.log[2].pp));
      actions =
        sub('same', t('Stayed the same', 'වෙනසක් නැත')) +
        sub('half', t('Halved', 'අඩක් විය')) +
        sub('compare', t('Doubled', 'දෙගුණ විය'));
    } else {
      title = t('Three trials recorded', 'පරීක්ෂණ තුනම අවසන්');
      prompt = feedback.compare;
      message = t(
        'The simulation uses a constant diode drop and an approximate discharge ramp.',
        'මෙම ආදර්ශය නියත ඩයෝඩ වෝල්ටීයතා බැස්මක් හා ආසන්න රේඛීය විසර්ජනයක් භාවිත කරයි.',
      );
      actions = jobs + pair(save, sub('free', t('Explore', 'අත්හදා බලන්න')));
    }
    $('.mtStep').textContent = '★ ' + earned(s.errors) + ' / 3';
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnMeter').innerHTML = meter;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent = feedback[s.warn] || message;
    note.classList.toggle('vnWarn', !!s.warn);
    $('.mtBase').textContent = !done
      ? base
      : locked
        ? t('Finish 3.2.1 to save stars.', 'තරු සුරැකීමට 3.2.1 අවසන් කරන්න.')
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
      link.download = 'Sisu-ET-3.3.1.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    if (key === 'discharge') {
      discharge = !discharge;
      return show('flow');
    }
    if (key === 'cycle') {
      discharge = false;
      s.half = 1 - s.half;
      return show('flow');
    }
    if (/^d[1-4]$/.test(key) && s.stage !== 'trace') return;
    const old = s.stage,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') s = initial();
    else if (['less', 'more', 'toggle', 'dial', 'socket'].includes(key)) {
      const value =
        key === 'toggle' || key === 'socket'
          ? s.cap
            ? 0
            : 1000
          : s.cap + (key === 'less' ? -100 : 100);
      advance(s, 'cap', value);
    } else advance(s, key, $('#brValue')?.valueAsNumber);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won' && !locked) saveScore?.(earned(s.errors));
    render();
    model?.update(s);
    if (s.stage === 'won') show('table');
    else if (key === 'zoom' || s.stage === 'frequency' || s.stage === 'peak') show('scope');
    else if (s.stage === 'pairs' || s.stage === 'reverse') show('flow');
    else if (change || view === 'table' || key === 'power') show('home');
    else show(view, false);
    if (change) {
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (focus) $('[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      $('#brValue')?.focus({ preventScroll: true });
    }
  }
  d.oninput = (e) => {
    if (e.target.id !== 'brCap') return;
    advance(s, 'cap', e.target.valueAsNumber);
    const cells = d.querySelectorAll('.vnMeter b');
    cells[0].textContent = s.cap + ' µF';
    cells[1].textContent = estimate(s).toFixed(2) + ' V';
    note.classList.remove('vnWarn');
    note.textContent = 'ΔV ≈ I / (f × C)   ·   ' + s.load + ' mA  ·  100 Hz';
    model?.update(s);
    show(view === 'table' ? 'home' : view, false);
  };
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.id === 'brValue') {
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
