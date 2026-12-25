import { labPanel } from './lab-panel.js';
import { waterCourse } from './water-course.js';
import {
  job,
  names,
  modes,
  units,
  initial,
  advance,
  display,
  bench,
  stable,
  done,
  stars,
  zeroed,
  count,
  total,
  choices,
  questions,
  range,
  ppt,
} from './wq-state.js';
import { diagram, report, show, modeName, logged } from './wq-diagram.js';
import { waterBench } from './wq-model.js';
import './ph-ec.css';

export function openWq({ t, saveScore, storage, locked, back, still = () => false }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    meters: t('Meter', 'මීටරය'),
    flow: t('Diagram', 'රූප සටහන'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Comparing water samples', 'ජල නියැදි සැසඳීම'),
    views,
    t('Water quality', 'ජලයේ ගුණාත්මකභාවය'),
  );
  d.classList.add('peLab', 'pmLab', 'wqLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = waterBench(stage, (key) => act(key), still);
  // Prompts, choices and worked answers keep the lesson wording.
  const course = waterCourse(t)[8],
    lesson = course.steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value, css = '') =>
    '<div class="' + css + '">' + label + '<b>' + value + '</b></div>';
  const vessel = { ...Object.fromEntries(names.map((n) => [n, n])), rinse: t('Rinse', 'සේදුම') };
  const modeKey = { ph: 'mPh', salt: 'mSalt', temp: 'mTemp' };
  const feedback = {
    rinse: t(
      'Water from the last sample is still on the probe. Rinse it in distilled water first.',
      'පෙර නියැදියේ ජලය තවමත් සංවේදකයේ ඇත. පළමුව ආස්‍රැත ජලයෙන් සෝදන්න.',
    ),
    unstable: t(
      'The digits are still moving. Wait for STABLE.',
      'අංක තවමත් වෙනස් වේ. STABLE දිස්වන තෙක් රැඳෙන්න.',
    ),
    nosample: t(
      'The probe is in distilled water. Lower it into a sample first.',
      'සංවේදකය ආස්‍රැත ජලයේ ඇත. පළමුව එය නියැදියකට ගිල්වන්න.',
    ),
    logged: t(
      'This cell is already recorded. Change the mode or move to another sample.',
      'මෙම කොටුව දැනටමත් සටහන් කර ඇත. මාදිලිය මාරු කරන්න, නැතහොත් වෙනත් නියැදියකට යන්න.',
    ),
    zerofirst: t(
      'Keep the probe in distilled water until the salinity reads zero.',
      'ලවණතාව ශුන්‍ය වන තෙක් සංවේදකය ආස්‍රැත ජලයේ තබන්න.',
    ),
    zeromode: t(
      'Set the salinity zero first. The other modes open after that.',
      'පළමුව ලවණතා ශුන්‍යය සකසන්න. අනෙක් මාදිලි විවෘත වන්නේ ඉන්පසුවය.',
    ),
    high: t(
      'Distilled water should read 0 ppm, but the meter still reads above it. Press ▼ until it shows 0.',
      'ආස්‍රැත ජලයේ පාඨාංකය 0 ppm විය යුතුය. මීටරය තවමත් ඊට වැඩියෙන් පෙන්වයි. 0 වන තෙක් ▼ ඔබන්න.',
    ),
    low: t(
      'Distilled water should read 0 ppm, but the meter now reads below it. Press ▲ until it shows 0.',
      'ආස්‍රැත ජලයේ පාඨාංකය 0 ppm විය යුතුය. මීටරය දැන් ඊට අඩුවෙන් පෙන්වයි. 0 වන තෙක් ▲ ඔබන්න.',
    ),
    qA: t(
      'A reads pH 7.0, which is neutral. The most acidic sample has the lowest pH.',
      'A හි pH අගය 7.0 යි. එය උදාසීනය. වැඩිම ආම්ලිකතාව ඇත්තේ අඩුම pH අගය ඇති නියැදියේය.',
    ),
    qC: t(
      'C reads pH 8.4, which is above 7 and so alkaline. Look for the lowest pH.',
      'C හි pH අගය 8.4 යි. එය 7 ට වැඩි බැවින් ක්ෂාරීයය. අඩුම pH අගය සොයන්න.',
    ),
    sB: t(
      'B is at 25 °C but reads only 5 ppm. Compare it with the other 25 °C sample.',
      'B ඇත්තේ 25 °C හි වුවත් එහි පාඨාංකය 5 ppm පමණි. එය අනෙක් 25 °C නියැදිය සමඟ සසඳන්න.',
    ),
    sC: t(
      'C is at 28 °C, so it is not part of this comparison. Use only the 25 °C samples.',
      'C ඇත්තේ 28 °C හි බැවින් මෙම සැසඳීමට අයත් නොවේ. 25 °C නියැදි පමණක් ගන්න.',
    ),
    u35: t(
      'A part per thousand is 1,000 times larger than a part per million, so the number must get smaller.',
      'දහසකට කොටසක් මිලියනයකට කොටසකට වඩා 1,000 ගුණයක් විශාලය. එබැවින් සංඛ්‍යාව කුඩා විය යුතුය.',
    ),
    u3: t(
      'That divides by 10. There are 1,000 ppm in 1 ppt.',
      'එය 10 න් බෙදීමකි. 1 ppt හි 1,000 ppm ඇත.',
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
          ? t('Probe in distilled water', 'සංවේදකය ආස්‍රැත ජලයේ')
          : !bench(s)
            ? t('Recorded data', 'සටහන් කළ දත්ත')
            : r.stable
              ? t('Reading stable', 'පාඨාංකය ස්ථාවරයි')
              : t('Settling…', 'ස්ථාවර වෙමින්…');
  }
  function show3(key, reset = true) {
    view = model || key === 'table' ? key : 'flow';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const id of Object.keys(views)) {
      const el = $('.vnDock [data-vn="' + id + '"]');
      el.hidden = !model && id !== 'flow' && id !== 'table';
      el.setAttribute('aria-pressed', id === view);
    }
    status();
    paint(reset);
  }
  const unit = (mode) => (units[mode] ? ' ' + units[mode] : '');
  function meter() {
    const r = display(s);
    return (
      cell(
        t('Meter · ', 'මීටරය · ') + modeName(s.mode, t),
        show(s.mode, r.value, r.stable) + unit(s.mode),
        r.stable ? '' : 'peWait',
      ) +
      (s.stage === 'zero'
        ? cell(t('Distilled water', 'ආස්‍රැත ජලය'), '0 ppm')
        : s.stage === 'free'
          ? cell(t('Sample A in ppt', 'A නියැදිය ppt වලින්'), ppt(s.saltA) + ' ppt')
          : cell(t('Cells recorded', 'සටහන් කළ කොටු'), count(s) + ' / ' + total))
    );
  }
  const vessels = () =>
    '<div class="peCups">' +
    Object.keys(vessel)
      .map((key) => sub(key, vessel[key], `aria-pressed="${s.at === key}"`))
      .join('') +
    '</div>';
  const modeRow = () =>
    '<div class="peCups pmThree">' +
    modes
      .map((m) =>
        sub(
          modeKey[m],
          (s.stage === 'measure' && s.at !== 'rinse' && m in s.log[s.at] ? '✓ ' : '') + modeName(m, t),
          `aria-pressed="${s.mode === m}"`,
        ),
      )
      .join('') +
    '</div>';
  // Small copy of the results table for the question steps.
  const table = () =>
    '<table class="wqTable"><tr><th></th><th>pH</th><th>ppm</th><th>°C</th></tr>' +
    names
      .map(
        (n) =>
          '<tr><th>' + n + '</th>' + modes.map((m) => '<td>' + logged(s, n, m).split(' ')[0] + '</td>').join('') + '</tr>',
      )
      .join('') +
    '</table>';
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
      'Hold the probe still and watch the digits settle.',
      'සංවේදකය නිසලව තබා අංක ස්ථාවර වන තෙක් බලන්න.',
    );
    if (k === 'intro') {
      title = course.name;
      prompt = course.intro;
      cells = cell(t('Samples', 'නියැදි'), names.join(' · ')) + cell(t('Readings', 'පාඨාංක'), total);
      message = t(
        'One probe measures all three properties. Zero it on distilled water, then rinse it every time it changes sample.',
        'එක් සංවේදකයකින් ගුණ තුනම මැනේ. එය ආස්‍රැත ජලයෙන් ශුන්‍ය කර, නියැදිය මාරු කරන සෑම විටම සෝදන්න.',
      );
      actions = main('start', t('Start with the zero →', 'ශුන්‍යයෙන් අරඹන්න →'));
    } else if (k === 'zero') {
      title = t('Zero the salinity reading', 'ලවණතා පාඨාංකය ශුන්‍ය කරන්න');
      // The lesson zeroes a refractometer scale. This bench zeroes the meter's digits instead.
      prompt = t(
        'The meter reads high in distilled water. Use ▼ and ▲ until it shows 0 ppm, then confirm.',
        'ආස්‍රැත ජලයේදී මීටරය වැඩි අගයක් පෙන්වයි. 0 ppm දිස්වන තෙක් ▼ හා ▲ භාවිත කර තහවුරු කරන්න.',
      );
      cells = meter();
      inputs =
        '<div class="pmPair">' +
        sub('down', '▼ −1', `aria-label="${t('Lower the reading by 1 ppm', 'පාඨාංකය 1 ppm කින් අඩු කරන්න')}"`) +
        sub('up', '▲ +1', `aria-label="${t('Raise the reading by 1 ppm', 'පාඨාංකය 1 ppm කින් වැඩි කරන්න')}"`) +
        '</div>';
      message = t(
        'Distilled water has no dissolved salt, so any reading here is the meter’s own error.',
        'ආස්‍රැත ජලයේ දියවූ ලවණ නැත. එබැවින් මෙහි දිස්වන ඕනෑම අගයක් මීටරයේම දෝෂයයි.',
      );
      actions = main('cal', 'ZERO · ' + t('confirm this reading', 'මෙම පාඨාංකය තහවුරු කරන්න'));
    } else if (k === 'measure' || k === 'free') {
      const free = k === 'free',
        dry = s.at === 'rinse',
        left = dry ? [] : modes.filter((m) => !(m in s.log[s.at]));
      title = free ? t('Free practice', 'නිදහස් පුහුණුව') : t('Fill the table', 'වගුව පුරවන්න');
      prompt = free
        ? t(
            'Change the salinity of sample A and measure it again. Your assessed table stays in Data.',
            'A නියැදියේ ලවණතාව වෙනස් කර නැවත මනින්න. ඇගයූ වගුව දත්ත යටතේ සුරැකේ.',
          )
        : dry
          ? t('Tap a sample beaker to lower the clean probe into it.', 'පිරිසිදු සංවේදකය ගිල්වීමට නියැදි බීකරයක් තෝරන්න.')
          : !left.length
            ? t(
                `Sample ${s.at} is complete. Rinse the probe before the next sample.`,
                `${s.at} නියැදිය සම්පූර්ණයි. ඊළඟ නියැදියට පෙර සංවේදකය සෝදන්න.`,
              )
            : !r.stable
              ? wait
              : s.mode in s.log[s.at]
                ? t('Change the mode to measure the next property.', 'ඊළඟ ගුණය මැනීමට මාදිලිය මාරු කරන්න.')
                : t('The reading is stable. Record it in the table.', 'පාඨාංකය ස්ථාවරයි. එය වගුවේ සටහන් කරන්න.');
      cells = meter();
      inputs = vessels() + modeRow();
      if (free)
        inputs += `<label class="peRange" for="wqSalt">${t('Salinity of sample A', 'A නියැදියේ ලවණතාව')} <output>${s.saltA} ppm</output></label><input id="wqSalt" type="range" min="${range.min}" max="${range.max}" step="${range.step}" value="${s.saltA}">`;
      message = free ? convert() : lesson[1].why;
      if (!free && !dry)
        actions = main('record', '● ' + t('Record reading', 'පාඨාංකය සටහන් කරන්න'), r.stable ? '' : 'aria-disabled="true"');
    } else if (questions.includes(k)) {
      const n = questions.indexOf(k);
      title = [t('Most acidic', 'වැඩිම ආම්ලිකතාව'), t('Fair comparison', 'සාධාරණ සැසඳීම'), t('Change the unit', 'ඒකකය මාරු කරන්න')][n];
      prompt = lesson[n + 2].prompt;
      inputs = table();
      actions = choices(k)
        .map((key, i) => sub(key, lesson[n + 2].choices[i]))
        .join('');
    } else {
      title = t('Samples compared', 'නියැදි සසඳා අවසන්');
      prompt = t(
        'B is the most acidic, A is the saltiest of the two 25 °C samples, and C is warmer and alkaline.',
        'B වැඩිම ආම්ලිකතාව ඇති නියැදියයි. 25 °C නියැදි දෙකෙන් A හි ලවණතාව වැඩිය. C වඩා උණුසුම් හා ක්ෂාරීයය.',
      );
      cells = cell(t('Sample A', 'A නියැදිය'), ppt(s.log.A.salt) + ' ppt') + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = lesson[4].why;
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
  // Free-practice unit conversion for sample A.
  const convert = () => `${s.saltA} ppm ÷ 1,000 = ${ppt(s.saltA)} ppt`;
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
      link.download = 'Sisu-BST-' + job.code + '-water-samples.svg';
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
    } else advance(s, key);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(s.errors);
    render();
    if (change) {
      show3(
        !bench(s) && s.stage !== 'intro'
          ? 'table'
          : s.stage === 'zero'
            ? 'meters'
            : view === 'table' || view === 'meters' || !view
              ? 'home'
              : view,
        true,
      );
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
    if (e.target.id !== 'wqSalt') return;
    advance(s, 'set', e.target.valueAsNumber);
    e.target.previousElementSibling.querySelector('output').textContent = s.saltA + ' ppm';
    $('.vnMeter').innerHTML = meter();
    note.textContent = convert();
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
