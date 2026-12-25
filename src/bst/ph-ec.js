import { labPanel } from './lab-panel.js';
import { fieldCourse } from './soil-course.js';
import {
  job,
  names,
  initial,
  advance,
  display,
  verdict,
  measuring,
  stable,
  complete,
  done,
  stars,
  sample,
  limits,
} from './ph-ec-state.js';
import { diagram, report, fixed } from './ph-ec-diagram.js';
import { phEcBench } from './ph-ec-model.js';
import './ph-ec.css';

export function openPhEc({ t, saveScore, storage, locked, back, still = () => false }) {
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
    t('Soil pH and EC bench', 'පාංශු pH හා EC පරීක්ෂණය'),
    views,
    t('Soil & weather', 'පස හා කාලගුණය'),
  );
  d.classList.add('peLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = phEcBench(stage, act, still);
  // The two carried-over questions keep their original wording from the workshop lesson.
  const [, salt, carry] = fieldCourse(t)[1].steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value, css = '') =>
    '<div class="' + css + '">' + label + '<b>' + value + '</b></div>';
  const unit = 'mS/cm';
  const limitLine =
    'pH ' + limits.phMin + '–' + limits.phMax + '  ·  EC < ' + limits.ecMax + ' ' + unit;
  const row = (r) => 'pH ' + r.ph.toFixed(1) + '  ·  EC ' + r.ec.toFixed(1) + ' ' + unit;
  const plot = (i) => t('Plot ', 'බිම ') + names[i];
  const feedback = {
    rinse: t(
      'Liquid from the last cup is still on the probe. Rinse it in distilled water first.',
      'පෙර බඳුනේ ද්‍රාවණය තවමත් ඉලෙක්ට්‍රෝඩයේ ඇත. පළමුව ආස්‍රැත ජලයෙන් සෝදන්න.',
    ),
    unstable: t(
      'The digits are still moving. Wait for STABLE before you record.',
      'අංක තවමත් වෙනස් වේ. STABLE දිස්වන තෙක් රැඳී සටහන් කරන්න.',
    ),
    nosample: t(
      'The probe is in the rinse water. Lower it into a sample first.',
      'ඉලෙක්ට්‍රෝඩය සේදුම් ජලයේ ඇත. පළමුව නියැදියකට ගිල්වන්න.',
    ),
    missing: t(
      'Record all three samples before you decide.',
      'තීරණයට පෙර නියැදි තුනම සටහන් කරන්න.',
    ),
    p0: t(
      'Plot A reads pH 5.0, which is below 6. It is too acidic, even though its EC is within the limit. Try again.',
      'A බිමේ pH 5.0 වන අතර එය 6 ට අඩුය. EC සීමාව තුළ තිබුණත් ආම්ලිකතාව වැඩිය. නැවත උත්සාහ කරන්න.',
    ),
    p2: t(
      'Plot C has a suitable pH of 6.5, but its EC of 3.0 mS/cm is not below 2. Too much dissolved salt. Try again.',
      'C බිමේ pH 6.5 සුදුසුය. එහෙත් EC 3.0 mS/cm අගය 2 ට අඩු නැත. දියවූ ලවණ වැඩිය. නැවත උත්සාහ කරන්න.',
    ),
    ph: t(
      'pH alone cannot decide. Plot C has the same pH as B and still fails. Check the second limit.',
      'pH පමණක් ප්‍රමාණවත් නොවේ. C හි pH අගය B ට සමාන වුවත් එය නුසුදුසුය. දෙවන සීමාවද බලන්න.',
    ),
    ec: t(
      'EC alone cannot decide. Plot A has the same EC as B and still fails. Check the pH limit too.',
      'EC පමණක් ප්‍රමාණවත් නොවේ. A හි EC අගය B ට සමාන වුවත් එය නුසුදුසුය. pH සීමාවද බලන්න.',
    ),
    ph65: t(
      'pH 6.5 lies inside 6–7, so it does not rule plot C out. Look at the other reading.',
      'pH 6.5 අගය 6–7 අතර පිහිටයි. එනිසා C නුසුදුසු වන්නේ එයින් නොවේ. අනෙක් පාඨාංකය බලන්න.',
    ),
    ec14: t(
      '1.4 mS/cm is below the limit, and it is not the reading for plot C. Check your table.',
      '1.4 mS/cm සීමාවට අඩුය. එය C බිමේ පාඨාංකයද නොවේ. ඔබේ වගුව බලන්න.',
    ),
    mix: t(
      'Mixing would combine the samples and spoil all three results. Think about cleaning the probe.',
      'මිශ්‍ර කළහොත් නියැදි එකතු වී ප්‍රතිඵල තුනම වැරදේ. ඉලෙක්ට්‍රෝඩය පිරිසිදු කිරීම ගැන සිතන්න.',
    ),
    unit: t(
      'Changing the unit only changes the number shown. Liquid still clings to the probe.',
      'ඒකකය මාරු කළ විට වෙනස් වන්නේ දිස්වන අංකය පමණි. ද්‍රාවණය තවමත් ඉලෙක්ට්‍රෝඩයේ රැඳී ඇත.',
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
  function show(key, reset = true) {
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
  function status() {
    const r = display(s);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Your records', 'ඔබේ සටහන්')
        : s.stage === 'intro'
          ? t('Probe in rinse water', 'ඉලෙක්ට්‍රෝඩය සේදුම් ජලයේ')
          : !measuring(s)
          ? t('Recorded data', 'සටහන් කළ දත්ත')
          : r.stable
            ? t('Reading stable', 'පාඨාංකය ස්ථාවරයි')
            : t('Settling…', 'ස්ථාවර වෙමින්…');
  }
  function meter() {
    const r = display(s),
      css = r.stable ? '' : 'peWait';
    return (
      cell('pH', fixed(r.ph), css) + cell('EC · ' + unit, fixed(r.ec), css)
    );
  }
  function render() {
    const k = s.stage,
      free = k === 'free',
      at = s.at === 'rinse' ? -1 : s.at;
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    const limitCells = cell('pH', limits.phMin + ' – ' + limits.phMax) + cell('EC', '< ' + limits.ecMax + ' ' + unit);
    if (k === 'intro') {
      title = t('Which plot suits the crop?', 'බෝගයට සුදුසු බිම කුමක්ද?');
      prompt = t(
        'pH shows how acidic or alkaline the soil solution is. EC, the electrical conductivity, shows how much dissolved salt it carries. A plot must pass both tests.',
        'pH අගයෙන් පාංශු ද්‍රාවණයේ ආම්ලික හෝ භාෂ්මික බව දැක්වේ. EC හෙවත් විද්‍යුත් සන්නායකතාවෙන් දියවූ ලවණ ප්‍රමාණය දැක්වේ. බිමක් පරීක්ෂා දෙකම සමත් විය යුතුය.',
      );
      cells = limitCells;
      message = t(
        'These are the exercise limits for this crop. pH 6 and pH 7 are both accepted. EC must stay below 2 mS/cm.',
        'මේවා මෙම බෝගය සඳහා වූ අභ්‍යාස සීමාය. pH 6 හා pH 7 යන දෙකම පිළිගැනේ. EC අගය 2 mS/cm ට අඩු විය යුතුය.',
      );
      actions = main('start', t('Start measuring →', 'මැනීම අරඹන්න →'));
    } else if (measuring(s)) {
      const logged = at >= 0 && s.log[at],
        count = s.log.filter(Boolean).length;
      title = free
        ? t('Free practice', 'නිදහස් පුහුණුව')
        : at < 0
          ? t('Measure the samples', 'නියැදි මනින්න') + ' · ' + count + ' / 3'
          : t('Sample ', 'නියැදිය ') + names[at] + ' · ' + count + ' / 3';
      prompt = free
        ? t(
            'Dip the probe, then change the pH or EC of that cup and watch the verdict. Your assessed results stay in Data.',
            'ඉලෙක්ට්‍රෝඩය ගිල්වා එම බඳුනේ pH හෝ EC වෙනස් කර තීරණය බලන්න. ඇගයූ ප්‍රතිඵල දත්ත යටතේ සුරැකේ.',
          )
        : at < 0
          ? complete(s)
            ? t(
                'All three samples are recorded. Decide which plot suits the crop.',
                'නියැදි තුනම සටහන් කර ඇත. බෝගයට සුදුසු බිම තීරණය කරන්න.',
              )
            : t(
                'The probe is clean. Tap a cup or use the buttons to lower it into a sample.',
                'ඉලෙක්ට්‍රෝඩය පිරිසිදුය. බඳුනක් තෝරා හෝ බොත්තම් භාවිතයෙන් එය නියැදියකට ගිල්වන්න.',
              )
          : !stable(s)
            ? t(
                'Hold the probe still and watch the digits settle.',
                'ඉලෙක්ට්‍රෝඩය නිසලව තබා අංක ස්ථාවර වන තෙක් බලන්න.',
              )
            : !logged
              ? t(
                  'The reading is stable. Record pH and EC for this sample.',
                  'පාඨාංකය ස්ථාවරයි. මෙම නියැදියේ pH හා EC සටහන් කරන්න.',
                )
              : t(
                  'Recorded. Rinse the probe in distilled water before the next cup.',
                  'සටහන් විය. ඊළඟ බඳුනට පෙර ඉලෙක්ට්‍රෝඩය ආස්‍රැත ජලයෙන් සෝදන්න.',
                );
      cells = meter();
      inputs =
        '<div class="peCups">' +
        names
          .map((n, i) =>
            sub(
              'dip' + i,
              (s.log[i] && !free ? '✓ ' : '') + n,
              `aria-pressed="${at === i}" aria-label="${t('Lower probe into sample ', 'ඉලෙක්ට්‍රෝඩය ගිල්වන්න · නියැදිය ')}${n}"`,
            ),
          )
          .join('') +
        '</div>' +
        sub(
          'rinse',
          '≈ ' + t('Rinse in distilled water', 'ආස්‍රැත ජලයෙන් සෝදන්න'),
          `aria-pressed="${at < 0}"`,
        );
      if (free && at >= 0) {
        const v = sample(s, at),
          range = (id, label, min, max, value) =>
            `<label class="peRange" for="${id}">${label} <output>${value.toFixed(1)}</output></label><input id="${id}" type="range" min="${min}" max="${max}" step="0.1" value="${value}">`;
        inputs += range('pePh', 'pH', 4, 9, v.ph) + range('peEc', 'EC · ' + unit, 0, 5, v.ec);
      }
      message = free
        ? at < 0
          ? t('Limits', 'සීමා') + ' · ' + limitLine
          : verdictText(sample(s, at))
        : logged
          ? plot(at) + ' · ' + row(logged)
          : t('Limits', 'සීමා') + ' · ' + limitLine;
      if (!free) {
        if (complete(s)) actions = main('decide', t('Make the decision →', 'තීරණය ගන්න →'));
        if (at >= 0)
          actions =
            (logged && complete(s) ? '' : main('record', '● ' + t('Record reading', 'පාඨාංකය සටහන් කරන්න'), stable(s) ? '' : 'aria-disabled="true"')) + actions;
      }
    } else if (k === 'choose') {
      title = t('Choose the plot', 'බිම තෝරන්න');
      prompt = t(
        'Compare each record with both limits. Which plot suits this crop?',
        'එක් එක් සටහන සීමා දෙක සමඟ සසඳන්න. මෙම බෝගයට සුදුසු බිම කුමක්ද?',
      );
      cells = limitCells;
      actions = [0, 1, 2].map((i) => sub('p' + i, plot(i) + ' · ' + row(s.log[i]))).join('');
      message = t(
        'A plot is suitable only when pH and EC both pass.',
        'බිමක් සුදුසු වන්නේ pH හා EC යන දෙකම සමත් වූ විට පමණි.',
      );
    } else if (k === 'why') {
      title = t('Explain your choice', 'ඔබේ තේරීම පැහැදිලි කරන්න');
      prompt = t('Why is plot B suitable for this crop?', 'B බිම මෙම බෝගයට සුදුසු වන්නේ ඇයි?');
      cells = cell('pH', s.log[1].ph.toFixed(1)) + cell('EC', s.log[1].ec.toFixed(1) + ' ' + unit);
      actions =
        sub('ph', t('Its pH is in range, and pH is all that matters', 'එහි pH සීමාව තුළය. වැදගත් වන්නේ pH පමණි')) +
        sub('both', t('pH 6.5 is within 6–7 and EC 1.4 is below 2 mS/cm', 'pH 6.5 අගය 6–7 අතරය. EC 1.4 අගය 2 mS/cm ට අඩුය')) +
        sub('ec', t('Its EC is below 2, and EC is all that matters', 'එහි EC අගය 2 ට අඩුය. වැදගත් වන්නේ EC පමණි'));
      message = t('Use both readings in your reason.', 'හේතුව දැක්වීමට පාඨාංක දෙකම යොදාගන්න.');
    } else if (k === 'salt' || k === 'carry') {
      const q = k === 'salt' ? salt : carry,
        keys = k === 'salt' ? ['ec3', 'ph65', 'ec14'] : ['mix', 'rinse', 'unit'];
      title = k === 'salt' ? t('Why not plot C?', 'C බිම නොගැළපෙන්නේ ඇයි?') : t('Protect the next reading', 'ඊළඟ පාඨාංකය ආරක්ෂා කරන්න');
      prompt = q.prompt;
      if (k === 'salt') cells = cell('pH', s.log[2].ph.toFixed(1)) + cell('EC', s.log[2].ec.toFixed(1) + ' ' + unit);
      actions = keys.map((key, i) => sub(key, q.choices[i])).join('');
      message =
        k === 'salt'
          ? t('Compare each reading for C with its limit.', 'C හි එක් එක් පාඨාංකය අදාළ සීමාව සමඟ සසඳන්න.')
          : t('Think about what stays on the probe.', 'ඉලෙක්ට්‍රෝඩයේ රැඳෙන දේ ගැන සිතන්න.');
    } else {
      title = t('Soil test complete', 'පාංශු පරීක්ෂාව සම්පූර්ණයි');
      prompt = t(
        'Plot B suits the crop. A is too acidic at pH 5.0 and C is too salty at 3.0 mS/cm. Rinsing between cups kept each reading clean.',
        'බෝගයට සුදුසු වන්නේ B බිමයි. pH 5.0 නිසා A ආම්ලික වැඩිය. 3.0 mS/cm නිසා C හි ලවණ වැඩිය. බඳුන් අතර සේදීමෙන් පාඨාංක නිවැරදිව ලැබුණි.',
      );
      cells = cell(t('Suitable plot', 'සුදුසු බිම'), 'B') + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = carry.why;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න'));
    }
    if (done(s))
      actions +=
        sub('save', t('↓ Save results sheet', '↓ ප්‍රතිඵල පත්‍රය සුරකින්න')) +
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    $('.mtStep').textContent = '★ ' + stars(s.errors) + ' / 3';
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnMeter').innerHTML = cells;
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
  function verdictText(v) {
    const r = verdict(v);
    return r.ok
      ? t('Suitable. Both limits are met.', 'සුදුසුයි. සීමා දෙකම සපුරයි.')
      : !r.phOk && !r.ecOk
        ? t('Not suitable. pH and EC are both outside the limits.', 'නුසුදුසුයි. pH හා EC දෙකම සීමාවෙන් පිටය.')
        : !r.phOk
          ? v.ph < limits.phMin
            ? t('Not suitable. Too acidic for this crop.', 'නුසුදුසුයි. මෙම බෝගයට ආම්ලික වැඩිය.')
            : t('Not suitable. Too alkaline for this crop.', 'නුසුදුසුයි. මෙම බෝගයට භාෂ්මික වැඩිය.')
          : t('Not suitable. EC is not below 2 mS/cm.', 'නුසුදුසුයි. EC අගය 2 mS/cm ට අඩු නැත.');
  }
  // The display settles in real time after the probe has reached the liquid.
  function watch() {
    if (timer || !measuring(s) || stable(s)) return;
    timer = setInterval(() => {
      if (model?.moving()) return;
      advance(s, 'tick', still() ? 9 : 0.1);
      if (stable(s) || !measuring(s)) {
        clearInterval(timer);
        timer = 0;
        const focus = document.activeElement?.dataset.vn;
        render();
        if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
      } else $('.vnMeter').innerHTML = meter();
      status();
      paint();
    }, 100);
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-pH-EC.svg';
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
      show(
        s.stage === 'won' || s.stage === 'choose'
          ? 'table'
          : measuring(s) || s.stage === 'intro'
            ? view === 'table' || !view
              ? 'home'
              : view
            : view,
        s.stage === 'intro',
      );
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      show(view, false);
      if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
    watch();
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.oninput = (e) => {
    if (!e.target.matches('#pePh,#peEc')) return;
    const value = e.target.valueAsNumber;
    advance(s, 'set', e.target.id === 'pePh' ? { ph: value } : { ec: value });
    e.target.previousElementSibling.querySelector('output').textContent = value.toFixed(1);
    $('.vnMeter').innerHTML = meter();
    note.textContent = verdictText(sample(s, s.at));
    paint();
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    // Diagram targets are SVG groups, so they need their own key handling.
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
  show('home');
  return close;
}
