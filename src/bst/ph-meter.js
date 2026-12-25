import { labPanel } from './lab-panel.js';
import { fieldCourse } from './soil-course.js';
import {
  job,
  initial,
  advance,
  display,
  bench,
  stable,
  rested,
  done,
  stars,
  calibrated,
  classify,
  buffers,
  soilMass,
  waterVolume,
} from './ph-meter-state.js';
import { diagram, report, fixed, className } from './ph-meter-diagram.js';
import { phMeterBench } from './ph-meter-model.js';
import './ph-ec.css';

export function openPhMeter({ t, saveScore, storage, locked, back, still = () => false }) {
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
    t('Soil pH meter bench', 'පාංශු pH මීටර පරීක්ෂණය'),
    views,
    t('Soil & weather', 'පස හා කාලගුණය'),
  );
  d.classList.add('peLab', 'pmLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = phMeterBench(stage, pick, still);
  // Prompts for the calibration, weighing, water and classification steps keep the lesson wording.
  const lesson = fieldCourse(t)[2].steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const step = (key, value, label) => sub(key, label, `data-val="${value}"`);
  const cell = (label, value, css = '') =>
    '<div class="' + css + '">' + label + '<b>' + value + '</b></div>';
  const vessel = {
    b4: 'pH 4.0',
    b7: 'pH 7.0',
    soil: t('Soil', 'පස'),
    rinse: t('Rinse', 'සේදුම'),
  };
  const feedback = {
    rinse: t(
      'Liquid from the last vessel is still on the probe. Rinse it in distilled water first.',
      'පෙර බඳුනේ ද්‍රාවණය තවමත් ඉලෙක්ට්‍රෝඩයේ ඇත. පළමුව ආස්‍රැත ජලයෙන් සෝදන්න.',
    ),
    unstable: t(
      'The digits are still moving. Wait for STABLE.',
      'අංක තවමත් වෙනස් වේ. STABLE දිස්වන තෙක් රැඳෙන්න.',
    ),
    nosample: t(
      'Lower the probe into the soil suspension first.',
      'පළමුව ඉලෙක්ට්‍රෝඩය පස් මිශ්‍රණයට ගිල්වන්න.',
    ),
    nobuffer: t(
      'Lower the probe into the buffer before you adjust the meter.',
      'මීටරය සැකසීමට පෙර ඉලෙක්ට්‍රෝඩය ස්වාරක්ෂකයට ගිල්වන්න.',
    ),
    prepare: t(
      'Leave the probe in the rinse water while you prepare the sample.',
      'නියැදිය සකසන අතර ඉලෙක්ට්‍රෝඩය සේදුම් ජලයේ තබන්න.',
    ),
    notready: t(
      'The soil sample is not ready yet. Finish this step first.',
      'පස් නියැදිය තවම සූදානම් නැත. පළමුව මෙම පියවර නිම කරන්න.',
    ),
    first4: t(
      'Start with the pH 4.0 buffer, then move to pH 7.0.',
      'පළමුව pH 4.0 ස්වාරක්ෂකයෙන් අරඹා පසුව pH 7.0 වෙත යන්න.',
    ),
    done: t(
      'That vessel is not needed in this step.',
      'මෙම පියවරට එම බඳුන අවශ්‍ය නැත.',
    ),
    stir: t(
      'Stir the soil and water with the glass rod first.',
      'පළමුව වීදුරු කූරෙන් පස හා ජලය කලතන්න.',
    ),
    settle: t(
      'Let the stirred mixture settle before you lower the probe.',
      'ඉලෙක්ට්‍රෝඩය ගිල්වීමට පෙර කැලතූ මිශ්‍රණය නිරවුල් වීමට ඉඩ දෙන්න.',
    ),
    high: t(
      'The meter still reads above the buffer value. Press ▼ until they match, then confirm.',
      'මීටරයේ අගය තවමත් ස්වාරක්ෂක අගයට වැඩිය. සමාන වන තෙක් ▼ ඔබා තහවුරු කරන්න.',
    ),
    low: t(
      'The meter still reads below the buffer value. Press ▲ until they match, then confirm.',
      'මීටරයේ අගය තවමත් ස්වාරක්ෂක අගයට අඩුය. සමාන වන තෙක් ▲ ඔබා තහවුරු කරන්න.',
    ),
    light: t(
      'Too little soil on the balance. Add more until it reads the portion in the guide.',
      'තරාදියේ පස් මදිය. අත්වැලේ ප්‍රමාණය දිස්වන තෙක් තවත් එක් කරන්න.',
    ),
    heavy: t(
      'Too much soil on the balance. Remove some until it reads the portion in the guide.',
      'තරාදියේ පස් වැඩිය. අත්වැලේ ප්‍රමාණය දිස්වන තෙක් අඩු කරන්න.',
    ),
    dry: t(
      'Not enough water. Work out 5 mL for each gram of soil and add more.',
      'ජලය මදිය. පස් ග්‍රෑමයකට 5 mL බැගින් ගණනය කර තවත් එක් කරන්න.',
    ),
    wet: t(
      'Too much water. Work out 5 mL for each gram of soil and take some back.',
      'ජලය වැඩිය. පස් ග්‍රෑමයකට 5 mL බැගින් ගණනය කර අඩු කරන්න.',
    ),
    neutral: t(
      'Neutral is exactly pH 7 at 25 °C. Compare 5.8 with 7 and try again.',
      'උදාසීන වන්නේ 25 °C දී හරියටම pH 7 දීය. 5.8 අගය 7 සමඟ සසඳා නැවත උත්සාහ කරන්න.',
    ),
    alkaline: t(
      'Alkaline soils read above pH 7. Compare 5.8 with 7 and try again.',
      'ක්ෂාරීය පස්වල pH අගය 7 ට වැඩිය. 5.8 අගය 7 සමඟ සසඳා නැවත උත්සාහ කරන්න.',
    ),
    clean: t(
      'Rinsing cleans the probe. Buffers have a different job. Think about what a known pH lets you check.',
      'ඉලෙක්ට්‍රෝඩය පිරිසිදු කරන්නේ සේදීමෙනි. ස්වාරක්ෂකවල කාර්යය වෙනස්ය. දන්නා pH අගයකින් පරීක්ෂා කළ හැක්කේ කුමක්දැයි සිතන්න.',
    ),
    warm: t(
      'Buffers do not warm the meter. Think about what a known pH lets you check.',
      'ස්වාරක්ෂකවලින් මීටරය උණුසුම් නොවේ. දන්නා pH අගයකින් පරීක්ෂා කළ හැක්කේ කුමක්දැයි සිතන්න.',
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
          ? t('Probe in rinse water', 'ඉලෙක්ට්‍රෝඩය සේදුම් ජලයේ')
          : !bench(s)
            ? t('Recorded data', 'සටහන් කළ දත්ත')
            : s.stirred && !rested(s)
              ? t('Mixture settling…', 'මිශ්‍රණය නිරවුල් වෙමින්…')
              : r.stable
                ? t('Reading stable', 'පාඨාංකය ස්ථාවරයි')
                : t('Settling…', 'ස්ථාවර වෙමින්…');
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
  function meter() {
    const r = display(s),
      css = r.stable ? '' : 'peWait',
      k = s.stage;
    const second =
      k === 'cal4' || k === 'cal7'
        ? cell(t('Buffer label', 'ස්වාරක්ෂක ලේබලය'), fixed(buffers[k === 'cal4' ? 'b4' : 'b7']))
        : k === 'weigh'
          ? cell(t('Balance', 'තරාදිය'), s.mass + ' g')
          : k === 'water'
            ? cell(t('Cylinder', 'මිනුම් සිලින්ඩරය'), s.water + ' mL')
            : cell(t('Sample', 'නියැදිය'), soilMass + ' g · ' + waterVolume + ' mL');
    return cell(t('Meter · pH', 'මීටරය · pH'), fixed(r.ph), css) + second;
  }
  const vessels = () =>
    '<div class="peCups">' +
    Object.keys(vessel)
      .map((key) => sub(key, vessel[key], `aria-pressed="${s.at === key}"`))
      .join('') +
    '</div>';
  function render() {
    const k = s.stage,
      r = display(s),
      cal = calibrated(s);
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    const dipPrompt = (name) =>
      !s.clean && s.at !== 'rinse'
        ? t(
            'Rinse the probe in distilled water before the next vessel.',
            'ඊළඟ බඳුනට පෙර ඉලෙක්ට්‍රෝඩය ආස්‍රැත ජලයෙන් සෝදන්න.',
          )
        : t(`Tap the ${name} beaker to lower the probe into it.`, `${name} බඳුන තෝරා ඉලෙක්ට්‍රෝඩය ගිල්වන්න.`);
    const wait = t(
      'Hold the probe still and watch the digits settle.',
      'ඉලෙක්ට්‍රෝඩය නිසලව තබා අංක ස්ථාවර වන තෙක් බලන්න.',
    );
    if (k === 'intro') {
      title = t('Calibrate, then measure', 'ක්‍රමාංකනය කර මනින්න');
      prompt = t(
        'A pH meter drifts, so check it against two buffers of known pH before you trust it. Then prepare a soil and water mixture and read its pH.',
        'pH මීටරයක පාඨාංක කාලයත් සමඟ වෙනස් වේ. එබැවින් භාවිතයට පෙර දන්නා pH අගය ඇති ස්වාරක්ෂක දෙකකින් එය පරීක්ෂා කරන්න. ඉන්පසු පස හා ජල මිශ්‍රණයක් සකසා එහි pH කියවන්න.',
      );
      cells = cell(t('Buffer 1', 'ස්වාරක්ෂකය 1'), 'pH 4.0') + cell(t('Buffer 2', 'ස්වාරක්ෂකය 2'), 'pH 7.0');
      message = t(
        'Simplified two-point calibration. Rinse the probe every time it changes vessel.',
        'සරල කළ ලක්ෂ්‍ය දෙකේ ක්‍රමාංකනයකි. බඳුන මාරු කරන සෑම විටම ඉලෙක්ට්‍රෝඩය සෝදන්න.',
      );
      actions = main('start', t('Start calibrating →', 'ක්‍රමාංකනය අරඹන්න →'));
    } else if (k === 'cal4' || k === 'cal7') {
      const key = k === 'cal4' ? 'b4' : 'b7',
        there = s.at === key;
      title = t('Calibrate at ', 'ක්‍රමාංකනය · ') + vessel[key] + ' · ' + (k === 'cal4' ? 1 : 2) + ' / 2';
      prompt = !there ? dipPrompt(vessel[key]) : !r.stable ? wait : lesson[k === 'cal4' ? 0 : 1].prompt;
      cells = meter();
      inputs = vessels();
      if (there)
        inputs +=
          '<div class="pmPair">' +
          sub('down', '▼ −0.1', `aria-label="${t('Lower the reading by 0.1', 'පාඨාංකය 0.1 කින් අඩු කරන්න')}"`) +
          sub('up', '▲ +0.1', `aria-label="${t('Raise the reading by 0.1', 'පාඨාංකය 0.1 කින් වැඩි කරන්න')}"`) +
          '</div>';
      message = there
        ? t(
            'Use ▼ and ▲ until the meter matches the buffer label, then confirm with CAL.',
            'මීටරයේ අගය ස්වාරක්ෂක ලේබලයට සමාන වන තෙක් ▼ හා ▲ භාවිත කර CAL වලින් තහවුරු කරන්න.',
          )
        : cal.b4
          ? t('pH 4.0 is set. The probe must be rinsed before the next buffer.', 'pH 4.0 සකසා ඇත. ඊළඟ ස්වාරක්ෂකයට පෙර ඉලෙක්ට්‍රෝඩය සේදිය යුතුය.')
          : t('A buffer has a known pH, so it shows how far the meter is off.', 'ස්වාරක්ෂකයක pH අගය දන්නා බැවින් මීටරයේ දෝෂය එයින් පෙනේ.');
      if (there) actions = main('cal', 'CAL · ' + t('confirm this reading', 'මෙම පාඨාංකය තහවුරු කරන්න'), r.stable ? '' : 'aria-disabled="true"');
    } else if (k === 'weigh' || k === 'water') {
      const w = k === 'weigh';
      title = w ? t('Weigh the soil', 'පස් කිරන්න') : t('Measure the water', 'ජලය මනින්න');
      prompt = lesson[w ? 2 : 3].prompt;
      cells = meter();
      inputs =
        '<div class="peCups pmThree">' +
        (w
          ? step('mass', -1, '− 1 g') + step('mass', 1, '+ 1 g') + step('mass', 5, '+ 5 g')
          : step('pour', -5, '− 5 mL') + step('pour', 5, '+ 5 mL') + step('pour', 25, '+ 25 mL')) +
        '</div>';
      message = w
        ? t(
            'The guide uses 20 g of soil that has passed a 2 mm sieve. Tap the balance to add a scoop.',
            'අත්වැලට අනුව 2 mm පෙනේරයෙන් හැලූ පස් 20 g භාවිත වේ. පස් එක් කිරීමට තරාදිය තෝරන්න.',
          )
        : t(
            'The soil is in the beaker. Fill the cylinder to the right volume, then pour.',
            'පස් බීකරයේ ඇත. සිලින්ඩරය නිවැරදි පරිමාවට පුරවා වත් කරන්න.',
          );
      actions = main(
        'ok',
        w ? t('Tip the soil into the beaker →', 'පස් බීකරයට දමන්න →') : t('Pour into the beaker →', 'බීකරයට වත් කරන්න →'),
      );
    } else if (k === 'read' || k === 'free') {
      const free = k === 'free',
        there = s.at === 'soil';
      title = free ? t('Free practice', 'නිදහස් පුහුණුව') : t('Stir, settle, measure', 'කලතා නිරවුල් කර මනින්න');
      prompt = free
        ? t(
            'Change the soil pH and measure again. Your assessed result stays in Data.',
            'පසෙහි pH වෙනස් කර නැවත මනින්න. ඇගයූ ප්‍රතිඵලය දත්ත යටතේ සුරැකේ.',
          )
        : !s.stirred
          ? t(
              'Stir the soil and water with the glass rod.',
              'වීදුරු කූරෙන් පස හා ජලය කලතන්න.',
            )
          : !rested(s)
            ? t(
                'Let the mixture settle. The model shortens the waiting time.',
                'මිශ්‍රණය නිරවුල් වීමට ඉඩ දෙන්න. ආකෘතියේ රැඳී සිටින කාලය කෙටි කර ඇත.',
              )
            : !there
              ? dipPrompt(vessel.soil)
              : !r.stable
                ? wait
                : t(
                    'The reading is stable. Record the soil pH.',
                    'පාඨාංකය ස්ථාවරයි. පසෙහි pH සටහන් කරන්න.',
                  );
      cells = meter();
      inputs = vessels();
      if (!free && !s.stirred) inputs += sub('stir', '⟳ ' + t('Stir with the glass rod', 'වීදුරු කූරෙන් කලතන්න'));
      if (free)
        inputs += `<label class="peRange" for="pmSoil">${t('Soil pH', 'පසෙහි pH')} <output>${s.soil.toFixed(1)}</output></label><input id="pmSoil" type="range" min="4" max="9" step="0.1" value="${s.soil}">`;
      message = free
        ? className(classify(s.soil), t) + ' · pH ' + s.soil.toFixed(1)
        : t(
            'Both buffers are set, so the meter can be trusted for this reading.',
            'ස්වාරක්ෂක දෙකම සකසා ඇති බැවින් මෙම පාඨාංකය විශ්වාස කළ හැකිය.',
          );
      if (!free && there) actions = main('record', '● ' + t('Record reading', 'පාඨාංකය සටහන් කරන්න'), r.stable ? '' : 'aria-disabled="true"');
    } else if (k === 'classify') {
      title = t('Classify the soil', 'පස වර්ග කරන්න');
      prompt = lesson[4].prompt;
      cells = cell(t('Soil reading', 'පස් පාඨාංකය'), 'pH ' + s.record.toFixed(1)) + cell(t('Neutral at 25 °C', '25 °C දී උදාසීන'), 'pH 7.0');
      actions = ['neutral', 'alkaline', 'acid'].map((key, i) => sub(key, lesson[4].choices[i])).join('');
      message = t('Compare the reading with the neutral value.', 'පාඨාංකය උදාසීන අගය සමඟ සසඳන්න.');
    } else if (k === 'why') {
      title = t('Why two buffers?', 'ස්වාරක්ෂක දෙකක් ඇයි?');
      prompt = t(
        'The meter read 4.3 in the first buffer and 6.7 in the second. Why calibrate at two points?',
        'මීටරය පළමු ස්වාරක්ෂකයේ 4.3 ද දෙවැන්නේ 6.7 ද පෙන්වීය. ලක්ෂ්‍ය දෙකකදී ක්‍රමාංකනය කරන්නේ ඇයි?',
      );
      actions =
        sub('clean', t('To wash the probe twice', 'ඉලෙක්ට්‍රෝඩය දෙවරක් සේදීමට')) +
        sub('two', t('One known value sets the meter and a second checks the scale', 'එක් දන්නා අගයකින් මීටරය සකසා දෙවැන්නෙන් පරිමාණය පරීක්ෂා කිරීමට')) +
        sub('warm', t('To warm the meter before use', 'භාවිතයට පෙර මීටරය උණුසුම් කිරීමට'));
      message = t('Think about the two different errors you corrected.', 'ඔබ නිවැරදි කළ වෙනස් දෝෂ දෙක ගැන සිතන්න.');
    } else {
      title = t('Soil pH measured', 'පසෙහි pH මැන අවසන්');
      prompt = t(
        'The calibrated meter reads pH 5.8 for 20 g of soil in 100 mL of water, so this soil is acidic.',
        'ක්‍රමාංකනය කළ මීටරය ජලය 100 mL හි පස් 20 g සඳහා pH 5.8 පෙන්වයි. එබැවින් මෙම පස ආම්ලිකය.',
      );
      cells = cell(t('Soil pH', 'පසෙහි pH'), s.record.toFixed(1)) + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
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
  const pending = () => bench(s) && (!stable(s) || (s.stirred && s.rest < 1));
  // The display and the stirred mixture settle in real time.
  function watch() {
    if (timer || !pending()) return;
    timer = setInterval(() => {
      if (model?.moving()) return;
      const waiting = !stable(s),
        resting = s.stirred && s.rest < 1;
      advance(s, 'tick', still() ? 9 : 0.1);
      if (waiting !== !stable(s) || resting !== (s.stirred && s.rest < 1)) {
        const focus = document.activeElement?.dataset.vn;
        render();
        if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
      } else $('.vnMeter').innerHTML = meter();
      if (!pending()) {
        clearInterval(timer);
        timer = 0;
      }
      status();
      paint();
    }, 100);
  }
  // Taps on the 3D bench. The balance adds a scoop and the cylinder adds water.
  function pick(key) {
    if (key === 'scoop') return act('mass', 5);
    if (key === 'fill') return act('pour', 25);
    act(key);
  }
  function act(key, value) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-pH-meter.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      focus = document.activeElement?.dataset.vn,
      val = document.activeElement?.dataset.val;
    if (key === 'reset') {
      clearInterval(timer);
      timer = 0;
      s = initial();
    } else advance(s, key, value);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(s.errors);
    render();
    if (change) {
      show(
        s.stage === 'won' || s.stage === 'classify'
          ? 'table'
          : bench(s) || s.stage === 'intro'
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
      if (focus)
        $('.mtPanel [data-vn="' + focus + '"]' + (val ? '[data-val="' + val + '"]' : ''))?.focus({
          preventScroll: true,
        });
    }
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
    watch();
  }
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn]');
    if (el) act(el.dataset.vn, el.dataset.val === undefined ? undefined : +el.dataset.val);
  };
  d.oninput = (e) => {
    if (e.target.id !== 'pmSoil') return;
    advance(s, 'set', e.target.valueAsNumber);
    e.target.previousElementSibling.querySelector('output').textContent = s.soil.toFixed(1);
    $('.vnMeter').innerHTML = meter();
    note.textContent = className(classify(s.soil), t) + ' · pH ' + s.soil.toFixed(1);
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
  show('home');
  return close;
}
