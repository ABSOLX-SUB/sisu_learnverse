import { labPanel } from './lab-panel.js';
import { waterCourse } from './water-course.js';
import {
  job,
  names,
  refs,
  value,
  scale,
  gap,
  dial,
  range,
  calStages,
  initial,
  advance,
  display,
  bench,
  calibrating,
  sampling,
  stable,
  done,
  stars,
  calibrated,
  count,
  total,
  choices,
  paper,
} from './wp-state.js';
import { diagram, report, chart, pad } from './wp-diagram.js';
import { waterPhBench } from './wp-model.js';
import './ph-ec.css';

export function openWp({ t, saveScore, storage, locked, back, still = () => false }) {
  const views = {
    home: '3D',
    meters: t('Meter', 'මීටරය'),
    chart: t('Paper', 'කඩදාසි'),
    flow: t('Diagram', 'රූප සටහන'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Water pH by paper and meter', 'කඩදාසියෙන් හා මීටරයෙන් ජලයේ pH'),
    views,
    t('Water quality', 'ජලයේ ගුණාත්මකභාවය'),
  );
  d.classList.add('peLab', 'pmLab', 'wqLab', 'wpLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = waterPhBench(stage, (key) => act(key), still);
  // Prompts, choices and worked answers keep the lesson wording.
  const course = waterCourse(t)[9],
    lesson = course.steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value, css = '') =>
    '<div class="' + css + '">' + label + '<b>' + value + '</b></div>';
  const rinse = t('Rinse', 'සේදුම');
  const feedback = {
    order: t(
      'Calibrate in the order pH 7, then 4, then 11. Use the buffer named in this step.',
      'pH 7, ඉන්පසු 4, ඉන්පසු 11 අනුපිළිවෙළට ක්‍රමාංකනය කරන්න. මෙම පියවරේ සඳහන් ස්වාරක්ෂකය භාවිත කරන්න.',
    ),
    rinse: t(
      'Liquid from the last beaker is still on the electrode. Rinse it in distilled water first.',
      'පෙර බීකරයේ ද්‍රවය තවමත් ඉලෙක්ට්‍රෝඩයේ ඇත. පළමුව ආස්‍රැත ජලයෙන් සෝදන්න.',
    ),
    nobuffer: t(
      'Lower the electrode into this step’s buffer before adjusting the meter.',
      'මීටරය සැකසීමට පෙර ඉලෙක්ට්‍රෝඩය මෙම පියවරේ ස්වාරක්ෂකයට ගිල්වන්න.',
    ),
    unstable: t(
      'The digits are still moving. Wait for STABLE.',
      'අංක තවමත් වෙනස් වේ. STABLE දිස්වන තෙක් රැඳෙන්න.',
    ),
    high: t(
      'The display is still above the buffer value. Press ▼ until they match.',
      'තිරයේ අගය තවමත් ස්වාරක්ෂක අගයට වඩා වැඩිය. ගැළපෙන තෙක් ▼ ඔබන්න.',
    ),
    low: t(
      'The display is still below the buffer value. Press ▲ until they match.',
      'තිරයේ අගය තවමත් ස්වාරක්ෂක අගයට වඩා අඩුය. ගැළපෙන තෙක් ▲ ඔබන්න.',
    ),
    nosample: t(
      'The electrode is in distilled water. Lower it into a sample first.',
      'ඉලෙක්ට්‍රෝඩය ආස්‍රැත ජලයේ ඇත. පළමුව එය නියැදියකට ගිල්වන්න.',
    ),
    nostrip: t('Dip a strip in a sample first.', 'පළමුව නියැදියක පටියක් ගිල්වන්න.'),
    logged: t(
      'This reading is already in the table. Move to the one that is still empty.',
      'මෙම පාඨාංකය දැනටමත් වගුවේ ඇත. තවමත් හිස් කොටුවට යන්න.',
    ),
    matchHigh: t(
      'That chart colour is too far toward the blue end. Try a lower number.',
      'එම වර්ණය නිල් පැත්තට වැඩියි. අඩු අංකයක් උත්සාහ කරන්න.',
    ),
    matchLow: t(
      'That chart colour is too far toward the orange end. Try a higher number.',
      'එම වර්ණය තැඹිලි පැත්තට වැඩියි. වැඩි අංකයක් උත්සාහ කරන්න.',
    ),
    diffHigh: t(
      'Too large. Subtract the meter reading for B from its paper reading.',
      'වැඩියි. B හි කඩදාසි පාඨාංකයෙන් මීටර් පාඨාංකය අඩු කරන්න.',
    ),
    diffLow: t(
      'Too small. Subtract the meter reading for B from its paper reading.',
      'අඩුයි. B හි කඩදාසි පාඨාංකයෙන් මීටර් පාඨාංකය අඩු කරන්න.',
    ),
    wipe: t(
      'Rubbing can scratch the glass bulb and change its response. Rinse, then blot gently.',
      'අතුල්ලීමෙන් වීදුරු බල්බය සීරී එහි ප්‍රතිචාරය වෙනස් විය හැක. සෝදා මෘදුව තෙත ඉවත් කරන්න.',
    ),
    direct: t(
      'Buffer left on the bulb would mix into the sample and shift its pH.',
      'බල්බයේ රැඳුණු ස්වාරක්ෂකය නියැදියට මිශ්‍ර වී එහි pH අගය වෙනස් කරයි.',
    ),
    lower: t(
      'A lower pH only means more acidic. Many things besides chlorine change pH.',
      'අඩු pH අගයෙන් දැක්වෙන්නේ වැඩි ආම්ලිකතාව පමණි. ක්ලෝරීන් හැර තවත් බොහෝ දේ pH වෙනස් කරයි.',
    ),
    higher: t(
      'A higher pH only means more alkaline. Many things besides chlorine change pH.',
      'වැඩි pH අගයෙන් දැක්වෙන්නේ වැඩි ක්ෂාරීයතාව පමණි. ක්ලෝරීන් හැර තවත් බොහෝ දේ pH වෙනස් කරයි.',
    ),
    isA: t(
      'The chlorine test was negative for A. Use the sample where chlorine was found.',
      'A සඳහා ක්ලෝරීන් පරීක්ෂණය සෘණ විය. ක්ලෝරීන් හමු වූ නියැදිය තෝරන්න.',
    ),
    both: t(
      'Residual chlorine was found in only one sample.',
      'අවශිෂ්ට ක්ලෝරීන් හමු වූයේ එක් නියැදියක පමණි.',
    ),
  };
  let s = initial(),
    view,
    timer;
  function paint(reset = false) {
    const flat = view === 'flow' || view === 'table';
    if (flat) graphic.innerHTML = view === 'table' ? report(s, t) : diagram(s, t);
    else {
      if (reset) model.view(view);
      model.update(s);
    }
  }
  function status() {
    const r = display(s);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Your records', 'ඔබේ සටහන්')
        : s.stage === 'intro'
          ? t('Electrode in distilled water', 'ඉලෙක්ට්‍රෝඩය ආස්‍රැත ජලයේ')
          : !bench(s)
            ? t('Recorded data', 'සටහන් කළ දත්ත')
            : r.stable
              ? t('Reading stable', 'පාඨාංකය ස්ථාවරයි')
              : t('Settling…', 'ස්ථාවර වෙමින්…');
  }
  function show3(key, reset = true) {
    view = model || key === 'table' ? key : 'flow';
    if (view === 'chart' && !sampling(s)) view = 'home';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const id of Object.keys(views)) {
      const el = $('.vnDock [data-vn="' + id + '"]');
      el.hidden = (!model && id !== 'flow' && id !== 'table') || (id === 'chart' && !sampling(s));
      el.setAttribute('aria-pressed', id === view);
    }
    status();
    paint(reset);
  }
  const shown = (r) => (r.stable ? r.ph.toFixed(1) : r.ph.toFixed(2));
  function meter() {
    const r = display(s),
      k = s.stage;
    return (
      cell(t('Meter · pH', 'මීටරය · pH'), shown(r), r.stable ? '' : 'peWait') +
      (calibrating(s)
        ? cell(t('Buffer', 'ස්වාරක්ෂකය'), 'pH ' + value['b' + k.slice(3)].toFixed(1))
        : k === 'free'
          ? cell(t('Strip B', 'B පටිය'), 'pH ' + paper(s, 'B'))
          : cell(t('Readings recorded', 'සටහන් කළ පාඨාංක'), count(s) + ' / ' + total))
    );
  }
  const vessels = () => {
    const cal = calibrated(s),
      keys = sampling(s) ? [...names, 'rinse'] : [...refs, 'rinse'];
    return (
      `<div class="peCups ${keys.length === 3 ? 'pmThree' : ''}">` +
      keys
        .map((key) =>
          sub(
            key,
            key === 'rinse'
              ? rinse
              : key in value
                ? (cal[key] ? '✓ ' : '') + 'pH ' + value[key]
                : (key in s.log.meter && s.stage === 'measure' ? '✓ ' : '') + key,
            `aria-pressed="${s.at === key}"`,
          ),
        )
        .join('') +
      '</div>'
    );
  };
  // Strip chooser, the strip's own colour and the numbered chart.
  function strips() {
    const free = s.stage === 'free';
    let html =
      '<div class="pmPair">' +
      names
        .map((n) =>
          sub(
            'dip' + n,
            (n in s.log.paper && !free ? '✓ ' : '') + t('Strip ', 'පටිය ') + n,
            `aria-pressed="${s.strip === n}"`,
          ),
        )
        .join('') +
      '</div>';
    if (!s.strip) return html;
    const open = !free && !(s.strip in s.log.paper);
    html +=
      `<div class="wpStrip"><span>${t('Strip ', 'පටිය ') + s.strip}</span><i style="background:${pad(s, s.strip)}"></i>` +
      `<span>${open ? t('Which chart colour matches?', 'ගැළපෙන වර්ණය කුමක් ද?') : 'pH ' + paper(s, s.strip)}</span></div>` +
      '<div class="wpChart" role="group" aria-label="' +
      t('pH colour chart', 'pH වර්ණ සටහන') +
      '">' +
      scale
        .map((n) =>
          open
            ? `<button type="button" data-vn="c${n}" style="background:${chart[n]}" aria-pressed="${s.guess === n}" aria-label="pH ${n}">${n}</button>`
            : `<span style="background:${chart[n]}" ${paper(s, s.strip) === n ? 'data-on' : ''}>${n}</span>`,
        )
        .join('') +
      '</div>';
    return html;
  }
  // Small copy of the results table for the question steps.
  const table = () =>
    `<table class="wqTable"><tr><th></th><th>${lesson[4].tools[0]}</th><th>${lesson[4].tools[1]}</th></tr>` +
    names
      .map((n) => `<tr><th>${n}</th><td>${s.log.paper[n]}</td><td>${s.log.meter[n].toFixed(1)}</td></tr>`)
      .join('') +
    '</table>';
  const compare = () => {
    const p = paper(s, 'B'),
      diff = Math.abs(p - s.phB).toFixed(1);
    return t(
      `B: paper ${p}, meter ${s.phB.toFixed(1)}. They differ by ${diff}.`,
      `B: කඩදාසි ${p}, මීටරය ${s.phB.toFixed(1)}. වෙනස ${diff} යි.`,
    );
  };
  function render() {
    const k = s.stage,
      r = display(s);
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    const wait = t(
      'Hold the electrode still and watch the digits settle.',
      'ඉලෙක්ට්‍රෝඩය නිසලව තබා අංක ස්ථාවර වන තෙක් බලන්න.',
    );
    if (k === 'intro') {
      title = course.name;
      prompt = course.intro;
      cells = cell(t('Buffers', 'ස්වාරක්ෂක'), refs.map((b) => value[b]).join(' · ')) + cell(t('Samples', 'නියැදි'), names.join(' · '));
      message = t(
        'Calibrate the meter at three buffers first. Then read each sample twice: once with indicator paper and once with the meter.',
        'පළමුව ස්වාරක්ෂක තුනකින් මීටරය ක්‍රමාංකනය කරන්න. ඉන්පසු එක් එක් නියැදිය දර්ශක කඩදාසියෙන් හා මීටරයෙන් මනින්න.',
      );
      actions = main('start', t('Start calibration →', 'ක්‍රමාංකනය අරඹන්න →'));
    } else if (calibrating(s)) {
      const n = calStages.indexOf(k),
        b = refs[n];
      title = t('Calibrate at pH ', 'ක්‍රමාංකනය · pH ') + value[b];
      prompt =
        s.at !== b
          ? s.clean
            ? t(`Lower the electrode into the pH ${value[b]} buffer.`, `ඉලෙක්ට්‍රෝඩය pH ${value[b]} ස්වාරක්ෂකයට ගිල්වන්න.`)
            : t(
                `Rinse the electrode, then lower it into the pH ${value[b]} buffer.`,
                `ඉලෙක්ට්‍රෝඩය සෝදා pH ${value[b]} ස්වාරක්ෂකයට ගිල්වන්න.`,
              )
          : !r.stable
            ? wait
            : lesson[n].prompt;
      cells = meter();
      inputs =
        vessels() +
        '<div class="pmPair">' +
        sub('down', '▼ −0.1', `aria-label="${t('Lower the reading by 0.1', 'පාඨාංකය 0.1 කින් අඩු කරන්න')}"`) +
        sub('up', '▲ +0.1', `aria-label="${t('Raise the reading by 0.1', 'පාඨාංකය 0.1 කින් වැඩි කරන්න')}"`) +
        '</div>';
      message = n ? lesson[n - 1].why : course.demo[0][2];
      actions = main('cal', 'CAL · ' + t('confirm this point', 'මෙම ලක්ෂ්‍යය තහවුරු කරන්න'));
    } else if (k === 'measure' || k === 'free') {
      const free = k === 'free',
        dry = s.at === 'rinse',
        need = !dry && !(s.at in s.log.meter),
        open = s.strip && !(s.strip in s.log.paper);
      title = free ? t('Free practice', 'නිදහස් පුහුණුව') : t('Paper and meter', 'කඩදාසිය හා මීටරය');
      prompt = free
        ? t(
            'Change the pH of sample B. Watch its strip and the meter respond. Your assessed table stays in Data.',
            'B නියැදියේ pH අගය වෙනස් කරන්න. පටිය හා මීටරය වෙනස් වන අයුරු බලන්න. ඇගයූ වගුව දත්ත යටතේ සුරැකේ.',
          )
        : need && !r.stable
          ? wait
          : need
            ? t('The reading is stable. Record it in the table.', 'පාඨාංකය ස්ථාවරයි. එය වගුවේ සටහන් කරන්න.')
            : lesson[4].prompt;
      cells = meter();
      inputs = vessels() + strips();
      if (free)
        inputs += `<label class="peRange" for="wpPh">${t('pH of sample B', 'B නියැදියේ pH අගය')} <output>${s.phB.toFixed(1)}</output></label><input id="wpPh" type="range" min="${range.min}" max="${range.max}" step="${range.step}" value="${s.phB}">`;
      message = free ? compare() : course.demo[open ? 1 : 2][2];
      if (!free) {
        if (need) actions += main('record', '● ' + t('Record meter reading', 'මීටර් පාඨාංකය සටහන් කරන්න'), r.stable ? '' : 'aria-disabled="true"');
        if (open)
          actions += main('match', t(`Strip ${s.strip} matches pH ${s.guess}`, `${s.strip} පටිය pH ${s.guess} ට ගැළපේ`));
      }
    } else if (k === 'diff') {
      title = t('Paper against meter', 'කඩදාසිය හා මීටරය සසඳමු');
      prompt = lesson[5].prompt;
      inputs =
        table() +
        `<label class="peRange" for="wpDiff">${t('Difference for B', 'B සඳහා වෙනස')} <output>${s.answer.toFixed(1)} pH</output></label><input id="wpDiff" type="range" min="${dial.min}" max="${dial.max}" step="${dial.step}" value="${s.answer}">`;
      actions = main('check', t('Check the difference', 'වෙනස පරීක්ෂා කරන්න'));
    } else if (choices(k).length) {
      const n = { carry: 3, alone: 6, which: 7 }[k];
      title = {
        carry: t('Between buffer and sample', 'ස්වාරක්ෂකයෙන් නියැදියට'),
        alone: t('What pH can tell you', 'pH අගයෙන් දැනගත හැකි දේ'),
        which: t('The chlorine test', 'ක්ලෝරීන් පරීක්ෂණය'),
      }[k];
      prompt = lesson[n].prompt;
      if (k !== 'carry') inputs = table();
      message = k === 'carry' ? lesson[2].why : k === 'alone' ? lesson[5].why : lesson[6].why;
      actions = choices(k)
        .map((key, i) => sub(key, lesson[n].choices[i]))
        .join('');
    } else {
      title = t('Water pH measured', 'ජලයේ pH අගය මැන අවසන්');
      prompt = t(
        'Paper gave whole numbers and the meter gave tenths. Only the chlorine test showed that B was chlorinated.',
        'කඩදාසියෙන් පූර්ණ සංඛ්‍යා ද මීටරයෙන් දශම ස්ථානයක් ද ලැබිණි. B ක්ලෝරිනීකෘත බව පෙන්වූයේ ක්ලෝරීන් පරීක්ෂණය පමණි.',
      );
      cells = cell(t('B · paper − meter', 'B · කඩදාසි − මීටරය'), gap.toFixed(1)) + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = lesson[7].why;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න'));
    }
    if (done(s))
      actions +=
        sub('save', t('↓ Save results sheet', '↓ ප්‍රතිඵල පත්‍රය සුරකින්න')) +
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    $('.mtStep').textContent = '★ ' + stars(s.errors) + ' / 3';
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnMeter').innerHTML = cells;
    $('.vnMeter').hidden = !cells;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent = feedback[s.warn] || message;
    note.classList.toggle('vnWarn', !!s.warn);
    $('.mtBase').textContent = !done(s)
      ? base
      : locked
        ? t('Finish the earlier practical to save stars.', 'තරු සුරැකීමට පෙර ප්‍රායෝගිකය අවසන් කරන්න.')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  const pending = () => bench(s) && !stable(s);
  // The display settles in real time.
  function watch() {
    if (timer || !pending()) return;
    timer = setInterval(() => {
      if (model?.moving()) return;
      advance(s, 'tick', still() ? 9 : 0.1);
      if (stable(s)) {
        const focus = document.activeElement?.dataset.vn;
        render();
        if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
        clearInterval(timer);
        timer = 0;
      } else $('.vnMeter').innerHTML = meter();
      status();
      paint();
    }, 100);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show3(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-water-ph.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') {
      clearInterval(timer);
      timer = 0;
      s = initial();
    } else if (/^c\d+$/.test(key)) advance(s, 'set', +key.slice(1));
    else advance(s, key);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(s.errors);
    render();
    if (change) {
      show3(!bench(s) && s.stage !== 'intro' && s.stage !== 'carry' ? 'table' : view === 'table' || !view ? 'home' : view, true);
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      show3(view, false);
      if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
    watch();
  }
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn]');
    if (el) act(el.dataset.vn);
  };
  d.oninput = (e) => {
    const id = e.target.id;
    if (id !== 'wpPh' && id !== 'wpDiff') return;
    advance(s, 'set', e.target.valueAsNumber);
    const out = e.target.previousElementSibling.querySelector('output');
    if (id === 'wpDiff') {
      out.textContent = s.answer.toFixed(1) + ' pH';
      note.textContent = '';
      note.classList.remove('vnWarn');
      return;
    }
    out.textContent = s.phB.toFixed(1);
    // The strip and chart in the panel follow the slider without losing the slider's focus.
    $('.vnMeter').innerHTML = meter();
    const mark = $('.wpStrip i');
    if (mark) mark.style.background = pad(s, s.strip);
    note.textContent = compare();
    watch();
    paint();
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    const key = e.target.closest?.('g[data-vn]')?.dataset.vn;
    if (key && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      act(key);
    }
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    clearInterval(timer);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  show3('home');
  return close;
}
