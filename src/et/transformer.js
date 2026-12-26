import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import { job, initial, advance, ratio, live, operating } from './transformer-state.js';
import { circuit, report } from './transformer-diagram.js';
import { transformerBench } from './transformer-model.js';
import './transformer.css';

export function openTransformer({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    meters: t('Meters', 'මීටර'),
    flow: t('Circuit', 'පරිපථය'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('Transformer pair', 'පරිණාමක යුගලය'), views, {
    topic: t('Electrical machines', 'විදුලි යන්ත්‍ර'),
    page: job.page,
  });
  d.classList.add('txLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = transformerBench(stage, act);
  const tr = (value) => t(...value.split(' / '));
  const main = (key, label) => b(key, label, 'vnMain');
  const sub = (key, label, disabled = false) => b(key, label, 'vnSub', disabled ? 'disabled' : '');
  const pair = (a, b) => '<div class="txPair">' + a + b + '</div>';
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const watts = (r) =>
    cell(t('Input · W1', 'ආදානය · W1'), r.input.toFixed(2) + ' W') +
    cell(t('Lamp · W2', 'පහන · W2'), r.watts.toFixed(2) + ' W');
  const readings = (r) =>
    pair(
      '<span>T1 · ' + r.middle.toFixed(2) + ' V</span>',
      '<span>T2 · ' + r.output.toFixed(2) + ' V</span>',
    );
  const off = t('Power off', 'විදුලිය විසන්ධියි'),
    on = t('AC on', 'AC සක්‍රියයි');
  const noLoad = t('No load', 'භාර රහිත');
  const feedback = {
    ratios: t(
      'T1 must reduce voltage with 12 turns feeding 3. Select T2 to put its 3 turns first and 12 turns second.',
      'T1 හි පොට 12 සිට 3 දක්වා වෝල්ටීයතාව අඩු කරන්න. T2 තෝරා පළමුව පොට 3 ක් හා දෙවනුව 12 ක් යොදන්න.',
    ),
    off: t(
      'Switch off the virtual supply before changing a setting.',
      'වෙනස් කිරීමට පෙර අතථ්‍ය සැපයුම විසන්ධි කරන්න.',
    ),
    fixed: t(
      'Keep the ratios fixed to compare the two readings.',
      'කියවීම් දෙක සසඳන්නට අනුපාත ස්ථිරව තබන්න.',
    ),
    attach: t(
      'Select the lamp before switching on for the loaded test.',
      'භාර පරීක්ෂාවේදී සැපයුම සක්‍රිය කිරීමට පෙර පහන තෝරන්න.',
    ),
    unloaded: t(
      'Leave the lamp disconnected for the first test.',
      'පළමු පරීක්ෂාවේදී පහන විසන්ධි කර තබන්න.',
    ),
    empty: t('Enter a number first.', 'පළමුව අගයක් ඇතුළත් කරන්න.'),
    equal: t(
      'The voltage ratios cancel at no load. Under load, current through winding resistance causes a voltage drop and heating.',
      'භාර රහිත විට අනුපාත අවලංගු වේ. භාරය යෙදූ විට එතුම් ප්‍රතිරෝධය හරහා ධාරාව ගලා වෝල්ටීයතා බැස්මක් හා තාපයක් ඇති වේ.',
    ),
    apparent: t(
      'The meters read real power in watts. AC voltage times current gives apparent power in VA. Use W2 divided by W1.',
      'මීටරවලින් වොට්වලින් සත්‍ය ජවය මනී. AC වෝල්ටීයතාව හා ධාරාවේ ගුණිතය VA වලින් දෘශ්‍ය ජවයයි. W2 අගය W1 න් බෙදන්න.',
    ),
  };
  let s = initial(),
    view;
  function show(key, reset = true) {
    const done = s.stage === 'won' || s.stage === 'free';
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
    // Keep the captured lamp readings visible while analysing the switch-off record.
    const replay = ['loss', 'eff', 'explain', 'won'].includes(s.stage);
    const display = replay ? { ...s, power: true } : s;
    $('.vnStatus').textContent =
      replay || view === 'table' ? t('Recorded data', 'සටහන් කළ දත්ත') : s.power ? on : off;
    if (flat) graphic.innerHTML = view === 'table' ? report(s, t) : circuit(display, t);
    else {
      if (reset) model.view(view);
      model.update(display);
    }
  }
  function render() {
    const k = s.stage,
      free = k === 'free',
      done = k === 'won' || free;
    let title,
      prompt,
      inputs = '',
      message = '',
      actions = '',
      meter = '';
    const step = ['middle', 'final', 'loss', 'eff'].indexOf(k);
    const [a, r] = s.log;
    if (step >= 0) {
      const q = job.actions[step];
      title = [
        t('Predict T1 output', 'T1 ප්‍රතිදානය සොයන්න'),
        t('Predict T2 output', 'T2 ප්‍රතිදානය සොයන්න'),
        t('Find the lost power', 'ජව හානිය සොයන්න'),
        t('Calculate efficiency', 'කාර්යක්ෂමතාව සොයන්න'),
      ][step];
      prompt = tr(q.prompt);
      meter =
        step < 2
          ? cell(t('Input', 'ආදානය'), step ? '3 V AC' : '12 V AC') +
            cell(
              t('Turns · primary to secondary', 'පොට · ප්‍රාථමික හා ද්විතීයික'),
              ratio(s.ratios[step]),
            )
          : watts(r);
      if (step === 1) actions = [1, 0, 2].map((i) => sub('v' + i, q.options[i])).join('');
      else {
        const label = [
          t('T1 voltage', 'T1 වෝල්ටීයතාව'),
          '',
          t('Power loss', 'ජව හානිය'),
          t('Efficiency', 'කාර්යක්ෂමතාව'),
        ][step];
        inputs =
          '<label for="txValue">' +
          label +
          ' (' +
          q.unit +
          ')</label><input id="txValue" type="number" inputmode="decimal" step="any" autocomplete="off">';
        actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
      }
      message = s.warn === 'answer' ? tr(q.reason) : tr(q.hint);
      if (!s.warn && step === 0)
        message =
          t(
            'Count the turns on the left and right coils of T1.',
            'T1 හි වම් හා දකුණු දඟරවල පොට ගණන් කරන්න.',
          ) + ' V₂ = V₁ × N₂ / N₁';
      if (!s.warn && step === 3) message = 'η = W2 ÷ W1 × 100%';
    } else if (operating(s)) {
      const v = live(s);
      title = {
        setup: t('Set the turns ratios', 'පොට අනුපාත සකසන්න'),
        open: t('1 / 2 · No load', '1 / 2 · භාර රහිත'),
        lamp: t('2 / 2 · Lamp load', '2 / 2 · පහනේ භාරය'),
        free: t('Free practice', 'නිදහස් පුහුණුව'),
      }[k];
      prompt = {
        setup: t(
          'Both models start at 12 : 3. Tap a transformer to swap its turns. Set T1 to step down and T2 to step up, then switch on.',
          'ආකෘති දෙකම 12 : 3 න් අරඹයි. පොට මාරු කිරීමට පරිණාමකය තෝරන්න. T1 අවකර හා T2 අධිකර ලෙස සකසා සැපයුම සක්‍රිය කරන්න.',
        ),
        open: t(
          'Check the link voltage and the final voltage. Record the readings with the lamp disconnected.',
          'අතරමැදි හා අවසාන වෝල්ටීයතා පරීක්ෂා කරන්න. පහන විසන්ධි කර කියවීම් සටහන් කරන්න.',
        ),
        lamp: s.power
          ? t(
              'Read the wattmeters before T1 and at the lamp. Compare T2 voltage with the first test.',
              'T1 ට පෙර සහ පහනේ වොට් මීටර බලන්න. T2 වෝල්ටීයතාව පළමු පරීක්ෂාව සමඟ සසඳන්න.',
            )
          : t(
              'Connect the virtual lamp, then power the same pair. Keep both ratios unchanged.',
              'අතථ්‍ය පහන සම්බන්ධ කර සැපයුම සක්‍රිය කරන්න. අනුපාත දෙකම වෙනස් නොකරන්න.',
            ),
        free: t(
          'Switch off to change voltage or resistance. Compare watts and efficiency. Your original readings stay in Data.',
          'වෝල්ටීයතාව හෝ ප්‍රතිරෝධය වෙනස් කිරීමට සැපයුම විසන්ධි කරන්න. ජවය හා කාර්යක්ෂමතාව සසඳන්න. මුල් අගයන් දත්ත යටතේ ඇත.',
        ),
      }[k];
      if (k === 'setup') {
        meter = cell('T1', ratio(s.ratios[0])) + cell('T2', ratio(s.ratios[1]));
        inputs = pair(
          sub('t1', t('Swap T1', 'T1 මාරු කරන්න')),
          sub('t2', t('Swap T2', 'T2 මාරු කරන්න')),
        );
        message = t(
          'Virtual models only. The ideal path is 12 V → 3 V → 12 V.',
          'අතථ්‍ය ආකෘති පමණි. පරිපූර්ණ අවස්ථාවේ 12 V → 3 V → 12 V යි.',
        );
      } else {
        meter = watts(v);
        inputs = readings(v);
        if (free)
          inputs += pair(
            sub('source', s.volts + ' V AC', s.power),
            sub('load', s.load ? s.load + ' Ω' : noLoad, s.power),
          );
        else if (k === 'lamp')
          inputs += sub(
            'load',
            s.load
              ? t('✓ Lamp · 14.4 Ω', '✓ පහන · 14.4 Ω')
              : t('Connect lamp', 'පහන සම්බන්ධ කරන්න'),
            s.power,
          );
        if (free)
          message = s.power
            ? t('Loss', 'හානිය') +
              ' ' +
              v.loss.toFixed(2) +
              ' W   ·   η ' +
              v.efficiency.toFixed(1) +
              '%'
            : t(
                'Tap the supply or lamp to cycle settings.',
                'අගයන් මාරු කිරීමට සැපයුම හෝ පහන තෝරන්න.',
              );
        else
          message =
            k === 'open'
              ? t(
                  'The lamp receives zero watts. Even at no load the model draws power for core losses.',
                  'පහනට ජවය නොලැබේ. භාරයක් නැතත් හර හානි සඳහා ජවය වැය වේ.',
                )
              : noLoad + ' · T2 = ' + a.output.toFixed(2) + ' V';
      }
      if (s.power && !free)
        actions = main('record', t('Record & switch off', 'සටහන් කර විසන්ධි කරන්න'));
      actions += s.power
        ? b('power', t('■ Switch off', '■ විසන්ධි කරන්න'), 'txOff')
        : main('power', t('▶ Switch on', '▶ සක්‍රිය කරන්න'));
    } else if (k === 'explain') {
      title = t('Why did the voltage fall?', 'වෝල්ටීයතාව අඩු වූයේ ඇයි?');
      prompt = t(
        'The turns ratios stayed the same. What explains the drop under load?',
        'පොට අනුපාත වෙනස් වූයේ නැත. භාරය යෙදූ විට වෝල්ටීයතාව අඩු වූයේ ඇයි?',
      );
      meter =
        cell(noLoad, a.output.toFixed(2) + ' V') +
        cell(t('Lamp', 'පහන'), r.output.toFixed(2) + ' V');
      actions =
        sub(
          'equal',
          t(
            'Opposite ratios always cancel all losses',
            'ප්‍රතිවිරුද්ධ අනුපාත නිසා සියලු හානි අවලංගු වේ',
          ),
        ) +
        sub(
          'losses',
          t(
            'Load current causes a drop across winding resistance',
            'භාර ධාරාව නිසා එතුම් ප්‍රතිරෝධය හරහා වෝල්ටීයතා බැස්මක් ඇති වේ',
          ),
        ) +
        sub(
          'apparent',
          t('The wattmeters measured VA instead of watts', 'වොට් මීටර මැන්නේ වොට් වෙනුවට VA යි'),
        );
      message = tr(job.actions[3].reason);
    } else {
      title = t('Transformer test complete', 'පරිණාමක පරීක්ෂාව සම්පූර්ණයි');
      prompt = t(
        'The pair restored 12 V with no load. With the lamp connected, winding resistance reduced the voltage to 10.8 V.',
        'භාර රහිත විට යළි 12 V ලැබුණි. පහන සම්බන්ධ කළ විට එතුම් ප්‍රතිරෝධය නිසා වෝල්ටීයතාව 10.8 V දක්වා අඩු විය.',
      );
      meter =
        cell(t('Power loss', 'ජව හානිය'), r.loss.toFixed(1) + ' W') +
        cell(t('Efficiency', 'කාර්යක්ෂමතාව'), r.efficiency.toFixed(0) + '%');
      message = tr(job.example);
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව'));
    }
    if (done)
      actions +=
        sub('save', t('↓ Save results', '↓ ප්‍රතිඵල සුරකින්න')) +
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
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
        ? t('Finish 2.5.3 to save stars.', 'තරු සුරැකීමට 2.5.3 අවසන් කරන්න.')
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
      link.download = 'Sisu-ET-2.6.1.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') s = initial();
    else {
      if (!operating(s) && ['t1', 't2', 'power', 'load', 'source'].includes(key)) return;
      advance(s, key, $('#txValue')?.valueAsNumber);
    }
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(earned(s.errors));
    render();
    if (change) {
      show(
        s.stage === 'won'
          ? 'table'
          : s.stage === 'explain'
            ? 'flow'
            : s.stage === 'open' || s.stage === 'lamp'
              ? view
              : 'home',
      );
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      if (view === 'table' && s.stage === 'free') show('home');
      else show(view, false);
      if (focus) $('[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) {
      note.scrollIntoView({ block: 'nearest' });
      $('#txValue')?.focus({ preventScroll: true });
    }
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.id === 'txValue') {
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
  show('home');
  return close;
}
