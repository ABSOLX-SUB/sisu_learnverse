import { labPanel } from './lab-panel.js';
import { fieldCourse } from './soil-course.js';
import {
  job,
  initial,
  advance,
  reading,
  weighing,
  weighings,
  sums,
  dials,
  range,
  done,
  next,
  stars,
  truth,
  soilMass,
  capacity,
} from './density-state.js';
import { diagram, report, fixed, rowNames, toolNames } from './density-diagram.js';
import { densityBench } from './density-model.js';
import './ph-ec.css';

export function openDensity({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    meters: t('Balance', 'තරාදිය'),
    flow: t('Diagram', 'රූප සටහන'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Soil particle density bench', 'පසෙහි සත්‍ය ඝනත්ව පරීක්ෂණය'),
    views,
    t('Soil & weather', 'පස හා කාලගුණය'),
  );
  d.classList.add('peLab', 'dnLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = densityBench(stage, (key) => act(key));
  // Calculation prompts and worked answers keep the lesson wording.
  const course = fieldCourse(t)[4],
    lesson = course.steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const rows = rowNames(t),
    tools = toolNames(t);
  const guide = {
    soil: t('Add the oven-dry soil to the bottle.', 'උඳුනේ වියළූ පස් බෝතලයට දමන්න.'),
    water: t('Fill the bottle with distilled water and fit the stopper.', 'බෝතලය ආස්‍රැත ජලයෙන් පුරවා මූඩිය සවි කරන්න.'),
    degas: t(
      'Air bubbles are trapped between the grains. Draw them out in the vacuum jar.',
      'අංශු අතර වායු බුබුළු සිර වී ඇත. රික්තක බඳුනෙන් ඒවා ඉවත් කරන්න.',
    ),
    top: t(
      'The air has gone and the level has dropped. Top up with water to the mark.',
      'වාතය ඉවත් වූ බැවින් ජල මට්ටම පහත බැස ඇත. ලකුණ දක්වා ජලය පුරවන්න.',
    ),
    empty: t('Empty the bottle into the waste beaker and rinse it.', 'බෝතලය අපද්‍රව්‍ය බීකරයට හිස් කර සෝදන්න.'),
    wipe: t('Water ran down the outside. Wipe the bottle dry.', 'පිටතින් ජලය ගලා ඇත. බෝතලය පිස වියළා ගන්න.'),
    bottle: t('Place the bottle on the balance.', 'බෝතලය තරාදිය මත තබන්න.'),
    record: t('Read the balance and record the mass.', 'තරාදිය කියවා ස්කන්ධය සටහන් කරන්න.'),
  };
  const rule = {
    mass: t(
      'Subtract the empty bottle (W1) from the bottle with dry soil (W2).',
      'වියළි පස් සහිත බෝතලයෙන් (W2) හිස් බෝතලය (W1) අඩු කරන්න.',
    ),
    volume: t(
      'Add the soil mass to the water-filled bottle (W4), then subtract the bottle with soil and water (W3).',
      'ජලය පිරවූ බෝතලයට (W4) පස් ස්කන්ධය එකතු කර පස් හා ජලය සහිත බෝතලය (W3) අඩු කරන්න.',
    ),
    density: t(
      'Divide the dry soil mass by the volume of soil solids.',
      'වියළි පස් ස්කන්ධය පස් අංශුවල පරිමාවෙන් බෙදන්න.',
    ),
  };
  const feedback = {
    emptyfirst: t(
      'Weigh the clean, dry, empty bottle first. Everything else is measured against it.',
      'පළමුව පිරිසිදු, වියළි, හිස් බෝතලය කිරන්න. අනෙක් සියලු මිනුම් සසඳන්නේ එයටය.',
    ),
    dryfirst: t(
      'Keep the bottle dry for now. Add only the dry soil and weigh it.',
      'බෝතලය තවම වියළිව තබන්න. වියළි පස් පමණක් දමා කිරන්න.',
    ),
    weighfirst: t(
      'Do not empty it yet. Weigh the bottle with soil and water first.',
      'තවම හිස් නොකරන්න. පළමුව පස් හා ජලය සහිත බෝතලය කිරන්න.',
    ),
    nosoilnow: t(
      'This weighing uses water only. Leave the soil out.',
      'මෙම කිරීමට අවශ්‍ය ජලය පමණි. පස් නොදමන්න.',
    ),
    hassoil: t('The soil is already in the bottle.', 'පස් දැනටමත් බෝතලයේ ඇත.'),
    wetbottle: t('The bottle is wet inside. Empty it first.', 'බෝතලය ඇතුළත තෙත්ය. පළමුව එය හිස් කරන්න.'),
    full: t('The bottle is already full to the mark.', 'බෝතලය දැනටමත් ලකුණ දක්වා පිරී ඇත.'),
    nowater: t('There is no water in the bottle yet.', 'බෝතලයේ තවම ජලය නැත.'),
    noair: t('No air bubbles are trapped now.', 'දැන් වායු බුබුළු සිර වී නැත.'),
    place: t('Place the bottle on the balance first.', 'පළමුව බෝතලය තරාදිය මත තබන්න.'),
    nosoil: t('The bottle is still empty. Add the dry soil, then weigh.', 'බෝතලය තවම හිස්ය. වියළි පස් දමා කිරන්න.'),
    addwater: t('Fill the bottle with water before this weighing.', 'මෙම කිරීමට පෙර බෝතලය ජලයෙන් පුරවන්න.'),
    bubbles: t(
      'Air bubbles are still trapped in the soil. They take the place of water, so the mass reads low.',
      'පස්වල තවමත් වායු බුබුළු සිර වී ඇත. ඒවා ජලයට ඇති ඉඩ ගන්නා බැවින් ස්කන්ධය අඩුවෙන් පෙන්වයි.',
    ),
    level: t(
      'The water is below the mark. Top up before you weigh.',
      'ජල මට්ටම ලකුණට පහළින්ය. කිරීමට පෙර ලකුණ දක්වා පුරවන්න.',
    ),
    wetout: t(
      'The outside of the bottle is wet. That water adds to the mass. Wipe it dry.',
      'බෝතලයේ පිටත තෙත්ය. එම ජලය ස්කන්ධයට එකතු වේ. පිස වියළා ගන්න.',
    ),
    stillsoil: t(
      'The soil is still in the bottle. Empty and rinse it, then fill with water only.',
      'පස් තවමත් බෝතලයේ ඇත. හිස් කර සෝදා ජලයෙන් පමණක් පුරවන්න.',
    ),
    bHigh: t(
      'Not quite. Bubbles make the bottle hold less water, so the soil seems to take up more room.',
      'නිවැරදි නැත. බුබුළු නිසා බෝතලයේ ජලය අඩුවන බැවින් පස් වැඩි ඉඩක් ගන්නා සේ පෙනේ.',
    ),
    bSame: t(
      'Not quite. Bubbles change the third weighing, so the result changes too.',
      'නිවැරදි නැත. බුබුළු නිසා තෙවන කිරීම වෙනස් වන බැවින් ප්‍රතිඵලයද වෙනස් වේ.',
    ),
  };
  for (const k of sums) {
    feedback[k + 'High'] = t('Too high. ', 'වැඩියි. ') + rule[k];
    feedback[k + 'Low'] = t('Too low. ', 'අඩුයි. ') + rule[k];
  }
  let s = initial(),
    view;
  function paint(reset = false) {
    const flat = view === 'flow' || view === 'table';
    if (flat) graphic.innerHTML = view === 'table' ? report(s, t) : diagram(s, t);
    else {
      if (reset) model.view(view);
      model.update(s);
    }
  }
  // Short description of what is in the bottle, for the note and screen readers.
  function contents() {
    const parts = [
      s.soil && s.water
        ? t('soil and water', 'පස් හා ජලය')
        : s.soil
          ? t('dry soil', 'වියළි පස්')
          : s.water
            ? t('water only', 'ජලය පමණි')
            : t('empty and dry', 'හිස් හා වියළි'),
    ];
    if (s.air) parts.push(t('air bubbles', 'වායු බුබුළු'));
    if (s.water && !s.topped) parts.push(t('below the mark', 'ලකුණට පහළින්'));
    if (s.wet) parts.push(t('wet outside', 'පිටත තෙත්'));
    return t('Bottle: ', 'බෝතලය: ') + parts.join(' · ');
  }
  function status() {
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Your records', 'ඔබේ සටහන්')
        : weighing(s) || s.stage === 'intro'
          ? s.on
            ? t('Bottle on the balance', 'බෝතලය තරාදිය මත')
            : t('Bottle on the rest mat', 'බෝතලය තැබුම් පුවරුව මත')
          : t('Recorded data', 'සටහන් කළ දත්ත');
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
  const balance = () => cell(t('Balance', 'තරාදිය'), fixed(reading(s)) + ' g');
  const kit = () =>
    '<div class="dnTools">' +
    sub(
      'bottle',
      s.on ? '↥ ' + t('Lift off', 'ඉවතට ගන්න') : '↧ ' + t('On balance', 'තරාදියට'),
      `aria-pressed="${s.on}"`,
    ) +
    Object.keys(tools)
      .map((key) => sub(key, tools[key]))
      .join('') +
    '</div>';
  const recorded = (i) => (s.log[i] === null ? '—' : s.log[i] + ' g');
  function render() {
    const k = s.stage;
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    if (k === 'intro') {
      title = t('Find particle density', 'සත්‍ය ඝනත්වය සොයමු');
      prompt = course.intro;
      cells = cell(t('Bottle volume', 'බෝතලයේ පරිමාව'), capacity + ' cm³') + cell(t('Water density', 'ජල ඝනත්වය'), '1 g/cm³');
      message = t(
        'Four weighings of one bottle give the mass and the volume of the soil solids.',
        'එකම බෝතලයේ කිරීම් හතරකින් පස් අංශුවල ස්කන්ධයත් පරිමාවත් ලැබේ.',
      );
      actions = main('start', t('Start weighing →', 'කිරීම අරඹන්න →'));
    } else if (weighing(s)) {
      const free = k === 'free',
        i = weighings.indexOf(k);
      title = free ? t('Free practice', 'නිදහස් පුහුණුව') : 'W' + (i + 1) + ' · ' + rows[i] + ' · ' + (i + 1) + ' / 4';
      prompt = free
        ? t(
            'Change the particle density of the soil and repeat any weighing. Your assessed records stay in Data.',
            'පසෙහි සත්‍ය ඝනත්වය වෙනස් කර ඕනෑම කිරීමක් නැවත කරන්න. ඇගයූ සටහන් දත්ත යටතේ සුරැකේ.',
          )
        : guide[next(s)];
      cells = balance() + (free ? cell(t('Soil in bottle', 'බෝතලයේ පස්'), soilMass + ' g') : cell(t('Recorded', 'සටහන් කළ'), i + ' / 4'));
      inputs = kit();
      if (free)
        inputs += `<label class="peRange" for="dnRho">${t('Particle density', 'සත්‍ය ඝනත්වය')} <output>${s.rho.toFixed(1)} g/cm³</output></label><input id="dnRho" type="range" min="${range.min}" max="${range.max}" step="${range.step}" value="${s.rho}">`;
      message = contents();
      if (!free) actions = main('record', '● ' + t('Record mass', 'ස්කන්ධය සටහන් කරන්න'), s.on ? '' : 'aria-disabled="true"');
    } else if (sums.includes(k)) {
      const n = sums.indexOf(k),
        dial = dials[k];
      title = [t('Dry soil mass', 'වියළි පස් ස්කන්ධය'), t('Volume of soil solids', 'පස් අංශුවල පරිමාව'), t('Particle density', 'සත්‍ය ඝනත්වය')][n];
      prompt = lesson[[0, 2, 3][n]].prompt;
      cells =
        k === 'mass'
          ? cell('W1', recorded(0)) + cell('W2', recorded(1))
          : k === 'volume'
            ? cell('W4', recorded(3)) + cell('W3', recorded(2))
            : cell(t('Soil mass', 'පස් ස්කන්ධය'), truth.soil + ' g') + cell(t('Volume', 'පරිමාව'), truth.displaced + ' cm³');
      const digits = dial.step < 1 ? 1 : 0;
      inputs =
        `<label class="peRange" for="dnDial">${t('Your answer', 'ඔබේ පිළිතුර')} <output>${s.guess.toFixed(digits)} ${dial.unit}</output></label><input id="dnDial" type="range" min="${dial.min}" max="${dial.max}" step="${dial.step}" value="${s.guess}">` +
        '<div class="pmPair">' +
        sub('dec', '− ' + dial.step, `aria-label="${t('Decrease', 'අඩු කරන්න')}"`) +
        sub('inc', '+ ' + dial.step, `aria-label="${t('Increase', 'වැඩි කරන්න')}"`) +
        '</div>';
      message = t('Use your recorded masses.', 'ඔබ සටහන් කළ ස්කන්ධ භාවිත කරන්න.');
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (k === 'air') {
      title = t('What if air stayed in?', 'වාතය ඉතිරි වුවහොත්?');
      prompt = t(
        'Suppose the air bubbles had stayed in the bottle for the third weighing. What would happen to the calculated particle density?',
        'තෙවන කිරීමේදී වායු බුබුළු බෝතලයේ ඉතිරි වූවා යැයි සිතන්න. ගණනය කළ සත්‍ය ඝනත්වයට කුමක් සිදුවේද?',
      );
      actions =
        sub('bHigh', t('It would be too high', 'එය වැඩියෙන් ලැබේ')) +
        sub('bLow', t('It would be too low', 'එය අඩුවෙන් ලැබේ')) +
        sub('bSame', t('It would not change', 'එය වෙනස් නොවේ'));
      message = lesson[1].why;
    } else {
      title = t('Particle density found', 'සත්‍ය ඝනත්වය සොයා අවසන්');
      prompt = t(
        `${truth.soil} g of soil solids take up ${truth.displaced} cm³, so the particle density is ${truth.density} g/cm³. The gaps between grains are not counted.`,
        `පස් අංශු ${truth.soil} g ක් ${truth.displaced} cm³ ක ඉඩක් ගනී. එබැවින් සත්‍ය ඝනත්වය ${truth.density} g/cm³ වේ. අංශු අතර හිස් ඉඩ ගණන් නොගැනේ.`,
      );
      cells = cell(t('Particle density', 'සත්‍ය ඝනත්වය'), truth.density + ' g/cm³') + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = t(
        'Trapped air would have made the soil seem bulkier and the density too low.',
        'සිර වූ වාතය නිසා පස් වැඩි ඉඩක් ගන්නා සේ පෙනී ඝනත්වය අඩුවෙන් ලැබෙන්නට තිබිණි.',
      );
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
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-particle-density.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') s = initial();
    else if (key === 'dec' || key === 'inc') {
      if (!sums.includes(s.stage)) return;
      advance(s, 'set', s.guess + (key === 'inc' ? 1 : -1) * dials[s.stage].step);
    } else advance(s, key);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(s.errors);
    render();
    if (change) {
      show(
        weighing(s) || s.stage === 'intro' ? (view === 'table' || !view ? 'home' : view) : 'table',
        s.stage === 'intro',
      );
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      show(view, false);
      if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
  }
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn]');
    if (el) act(el.dataset.vn);
  };
  d.oninput = (e) => {
    const id = e.target.id;
    if (id !== 'dnDial' && id !== 'dnRho') return;
    advance(s, 'set', e.target.valueAsNumber);
    const out = e.target.previousElementSibling.querySelector('output');
    if (id === 'dnRho') {
      out.textContent = s.rho.toFixed(1) + ' g/cm³';
      $('.vnMeter').innerHTML = balance() + cell(t('Soil in bottle', 'බෝතලයේ පස්'), soilMass + ' g');
      paint();
    } else {
      const dial = dials[s.stage];
      out.textContent = s.guess.toFixed(dial.step < 1 ? 1 : 0) + ' ' + dial.unit;
    }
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
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  show('home');
  return close;
}
