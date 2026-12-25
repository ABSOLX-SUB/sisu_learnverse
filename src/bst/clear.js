import { labPanel } from './lab-panel.js';
import { waterCourse } from './water-course.js';
import {
  job,
  clarity,
  dials,
  right,
  range,
  initial,
  advance,
  ntuA,
  ntuB,
  shown,
  busy,
  done,
  stars,
  choices,
  drop,
} from './clear-state.js';
import { diagram, report } from './clear-diagram.js';
import { clarifyBench } from './clear-model.js';
import './ph-ec.css';

export function openClear({ t, saveScore, storage, locked, back, still = () => false }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    meters: t('Close', 'ළඟින්'),
    flow: t('Diagram', 'රූප සටහන'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Clarifying turbid water', 'බොර ජලය පිරිපහදු කිරීම'),
    views,
    t('Water quality', 'ජලයේ ගුණාත්මකභාවය'),
  );
  d.classList.add('peLab', 'pmLab', 'wqLab', 'clLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  // A tap on beaker B means whatever this step does with B.
  const model = clarifyBench(stage, (key) => act(key === 'B' ? (s.stage === 'stir' ? 'stir' : 'readB') : key));
  // Prompts, choices and worked answers keep the lesson wording.
  const course = waterCourse(t)[10],
    lesson = course.steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value, css = '') =>
    '<div class="' + css + '">' + label + '<b>' + value + '</b></div>';
  const feedback = {
    volumeLow: t(
      'That is less than a quarter of a litre. One litre is 1,000 mL.',
      'එය ලීටර් කාලකට වඩා අඩුය. ලීටරයක් යනු 1,000 mL කි.',
    ),
    volumeHigh: t(
      'That is more than a quarter of a litre. One litre is 1,000 mL.',
      'එය ලීටර් කාලකට වඩා වැඩිය. ලීටරයක් යනු 1,000 mL කි.',
    ),
    massLow: t(
      'Too little. B is a quarter of 1,000 mL, so it needs a quarter of 10 mg.',
      'අඩුයි. B යනු 1,000 mL න් කාලකි. එබැවින් 10 mg න් කාලක් අවශ්‍යය.',
    ),
    massHigh: t(
      'Too much. B is a quarter of 1,000 mL, so it needs a quarter of 10 mg.',
      'වැඩියි. B යනු 1,000 mL න් කාලකි. එබැවින් 10 mg න් කාලක් අවශ්‍යය.',
    ),
    percentLow: t(
      'Too small. Divide the drop in NTU by the starting value, then multiply by 100.',
      'අඩුයි. NTU අඩුවීම ආරම්භක අගයෙන් බෙදා 100 න් ගුණ කරන්න.',
    ),
    percentHigh: t(
      'Too large. Divide the drop in NTU by the starting value, then multiply by 100.',
      'වැඩියි. NTU අඩුවීම ආරම්භක අගයෙන් බෙදා 100 න් ගුණ කරන්න.',
    ),
    nofilter: t('Pour A through the cloth first.', 'පළමුව A රෙදි කඩ හරහා වත් කරන්න.'),
    early: t('Wait until the water has stopped moving.', 'ජලය නිසල වන තෙක් රැඳෙන්න.'),
    all: t(
      'If the cloth trapped every particle, the water would run clear.',
      'රෙදි කඩ සියලු අංශු රඳවා ගත්තේ නම් ජලය පැහැදිලි වනු ඇත.',
    ),
    evap: t(
      'The water is still in the beaker. Think about what passed through with it.',
      'ජලය තවමත් බීකරයේ ඇත. එය සමඟ රෙදි කඩ හරහා ගිය දේ ගැන සිතන්න.',
    ),
    stirMore: t(
      'Hard stirring breaks the clumps apart and keeps them suspended.',
      'තදින් කැලතීමෙන් කැටි බිඳී ජලයේම පාවෙයි.',
    ),
    shake: t(
      'Shaking lifts the particles back into the water.',
      'සෙලවීමෙන් අංශු නැවත ජලයට මිශ්‍ර වේ.',
    ),
    safe: t(
      'Turbidity says nothing about germs or dissolved chemicals.',
      'බොරතාවෙන් විෂබීජ හෝ දියවූ රසායනික ද්‍රව්‍ය ගැන කිසිවක් නොකියවේ.',
    ),
    aLower: t(
      'Compare the two readings again. The lower NTU is the clearer water.',
      'පාඨාංක දෙක නැවත සසඳන්න. අඩු NTU අගය ඇත්තේ වඩා පැහැදිලි ජලයේය.',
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
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Your records', 'ඔබේ සටහන්')
        : busy(s)
          ? { filter: t('Filtering…', 'පෙරෙමින්…'), stir: t('Stirring…', 'කලවමින්…'), settle: t('Settling…', 'තැන්පත් වෙමින්…') }[s.stage]
          : t('Turbidity ', 'බොරතාව ') + shown(s) + ' NTU';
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
  const ntu = (v) => (v === null ? '—' : v + ' NTU');
  const meter = () =>
    cell(t('A · cloth', 'A · රෙදි'), s.stage === 'filter' && s.filtering ? ntu(ntuA(s)) : ntu(s.log.A), s.stage === 'filter' && busy(s) ? 'peWait' : '') +
    cell(
      t('B · alum', 'B · ඇලම්'),
      s.stage === 'free' || s.stage === 'settle' ? ntu(ntuB(s)) : ntu(s.log.B),
      s.stage === 'settle' && busy(s) ? 'peWait' : '',
    );
  const slider = (id, label, value, unit, dial) =>
    `<label class="peRange" for="${id}">${label} <output>${value} ${unit}</output></label><input id="${id}" type="range" min="${dial.min}" max="${dial.max}" step="${dial.step}" value="${value}">`;
  const table = () =>
    `<table class="wqTable"><tr><th></th><th>${t('Start', 'ආරම්භය')}</th><th>${t('End', 'අවසානය')}</th></tr>` +
    `<tr><th>A</th><td>${clarity.start}</td><td>${s.log.A}</td></tr><tr><th>B</th><td>${clarity.start}</td><td>${s.log.B}</td></tr></table>`;
  const replay = () =>
    t(
      `B now reads ${ntuB(s)} NTU, a drop of ${drop(clarity.start, ntuB(s))}% from the start.`,
      `B හි දැන් පාඨාංකය ${ntuB(s)} NTU කි. ආරම්භයේ සිට ${drop(clarity.start, ntuB(s))}% ක අඩුවීමකි.`,
    );
  function render() {
    const k = s.stage;
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    if (k === 'intro') {
      title = course.name;
      prompt = course.intro;
      cells = cell(t('Cloudy water', 'බොර ජලය'), '1 L') + cell(t('Turbidity', 'බොරතාව'), clarity.start + ' NTU');
      message = course.demo[0][2];
      actions = main('start', t('Start →', 'අරඹන්න →'));
    } else if (k === 'split') {
      title = t('Split the sample', 'නියැදිය බෙදන්න');
      prompt = lesson[0].prompt;
      inputs = slider('clDial', t('Each portion', 'එක් කොටසක්'), s.volume, 'mL', dials.volume);
      message = t(
        'A and B must start with the same water and the same volume.',
        'A හා B එකම ජලයෙන් හා එකම පරිමාවෙන් ආරම්භ විය යුතුය.',
      );
      actions = main('pour', t('Pour A and B', 'A හා B වත් කරන්න'));
    } else if (k === 'filter') {
      title = t('Filter A through cloth', 'A රෙදි කඩකින් පෙරන්න');
      prompt = !s.filtering
        ? course.demo[1][2]
        : s.f < 1
          ? t('The water is running through the cloth.', 'ජලය රෙදි කඩ හරහා ගලයි.')
          : t('Filtering is complete. Measure the turbidity of A.', 'පෙරීම අවසන්. A හි බොරතාව මනින්න.');
      cells = meter();
      message = t(
        'Larger pieces stay on the cloth. Watch what colour the water is underneath.',
        'විශාල කැබලි රෙදි කඩේ රැඳේ. යටින් එකතු වන ජලයේ වර්ණය බලන්න.',
      );
      actions = !s.filtering
        ? main('filter', t('Pour A through the cloth', 'A රෙදි කඩ හරහා වත් කරන්න'))
        : main('readA', t('Measure turbidity of A', 'A හි බොරතාව මනින්න'), s.f < 1 ? 'aria-disabled="true"' : '');
    } else if (k === 'dose') {
      title = t('Weigh the alum for B', 'B සඳහා ඇලම් කිරන්න');
      prompt = lesson[2].prompt;
      cells = meter();
      inputs = slider('clDial', t('Balance', 'තරාදිය'), s.mass, 'mg', dials.mass);
      message = lesson[1].why;
      actions = main('add', t('Add this alum to B', 'මෙම ඇලම් B ට එක් කරන්න'));
    } else if (k === 'stir') {
      title = t('Mix the alum into B', 'ඇලම් B හි මිශ්‍ර කරන්න');
      prompt = s.stirring
        ? t('Small particles are joining into clumps.', 'කුඩා අංශු එකතු වී කැටි සෑදේ.')
        : t('Stir B so the alum reaches all of the water.', 'ඇලම් මුළු ජලයටම මිශ්‍ර වන සේ B කලවන්න.');
      cells = meter();
      message = lesson[2].why;
      actions = main('stir', t('Stir B', 'B කලවන්න'), s.stirring ? 'aria-disabled="true"' : '');
    } else if (k === 'settle') {
      title = t('Let B settle', 'B තැන්පත් වීමට ඉඩ දෙන්න');
      prompt =
        s.p < 1
          ? t('Keep B still. The clumps are sinking.', 'B නිසලව තබන්න. කැටි පහළට ගිලෙයි.')
          : t('The clumps have settled. Measure the water above them.', 'කැටි තැන්පත් වී ඇත. ඊට ඉහළින් ඇති ජලය මනින්න.');
      cells = meter();
      message = lesson[3].why;
      actions = main('readB', t('Measure turbidity of B', 'B හි බොරතාව මනින්න'), s.p < 1 ? 'aria-disabled="true"' : '');
    } else if (k === 'percent') {
      title = t('Percentage decrease', 'ප්‍රතිශත අඩුවීම');
      prompt = lesson[5].prompt;
      inputs = table() + slider('clDial', t('Decrease for B', 'B හි අඩුවීම'), s.answer, '%', dials.percent);
      message = lesson[4].why;
      actions = main('check', t('Check the percentage', 'ප්‍රතිශතය පරීක්ෂා කරන්න'));
    } else if (choices(k).length) {
      const n = { cloth: 1, still: 3, conclude: 6 }[k];
      title = {
        cloth: t('Still cloudy', 'තවමත් බොරයි'),
        still: t('After mixing', 'මිශ්‍ර කළ පසු'),
        conclude: t('What the readings show', 'පාඨාංකවලින් පෙනෙන දේ'),
      }[k];
      prompt = lesson[n].prompt;
      if (k === 'conclude') inputs = table();
      else cells = meter();
      message = k === 'conclude' ? lesson[5].why : '';
      actions = choices(k)
        .map((key, i) => sub(key, lesson[n].choices[i]))
        .join('');
    } else if (k === 'won') {
      title = t('Water clarified', 'ජලය පිරිපහදු කළා');
      prompt = t(
        'Cloth removed only the larger pieces. Alum and settling removed far more, but neither makes the water safe to drink.',
        'රෙදි කඩෙන් ඉවත් වූයේ විශාල කැබලි පමණි. ඇලම් හා තැන්පත් වීමෙන් බොහෝ දේ ඉවත් විය. එහෙත් කිසිවකින් ජලය පානයට සුදුසු නොවේ.',
      );
      cells = cell(t('B decrease', 'B අඩුවීම'), right.percent + ' %') + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = lesson[6].why;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න'));
    } else {
      title = t('Free practice', 'නිදහස් පුහුණුව');
      prompt = t(
        'Replay the settling of B and watch the turbidity fall. Your assessed readings stay in Data.',
        'B තැන්පත් වීම නැවත බලා බොරතාව අඩු වන අයුරු නිරීක්ෂණය කරන්න. ඇගයූ පාඨාංක දත්ත යටතේ සුරැකේ.',
      );
      cells = meter();
      inputs = slider('clDial', t('Settling time', 'තැන්පත් වීමේ කාලය'), Math.round(s.p * 100), '%', range);
      message = replay();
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
  // Filtering, stirring and settling run in real time.
  function watch() {
    if (timer || !busy(s)) return;
    timer = setInterval(() => {
      const old = s.stage;
      advance(s, 'tick', still() ? 9 : 0.1);
      if (!busy(s) || old !== s.stage) {
        const focus = document.activeElement?.dataset.vn;
        render();
        if (old !== s.stage) $('.vnTitle').focus({ preventScroll: true });
        else if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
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
      link.download = 'Sisu-BST-' + job.code + '-clarify-water.svg';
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
        s.stage === 'percent' || s.stage === 'conclude' || s.stage === 'won'
          ? 'table'
          : s.stage === 'stir' || s.stage === 'settle' || s.stage === 'free'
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
    if (e.target.id !== 'clDial') return;
    advance(s, 'set', e.target.valueAsNumber);
    const k = s.stage,
      out = e.target.previousElementSibling.querySelector('output');
    out.textContent =
      k === 'split' ? s.volume + ' mL' : k === 'dose' ? s.mass + ' mg' : k === 'percent' ? s.answer + ' %' : Math.round(s.p * 100) + ' %';
    note.classList.remove('vnWarn');
    if (k === 'free') {
      $('.vnMeter').innerHTML = meter();
      note.textContent = replay();
      status();
    } else if (note.textContent in Object.fromEntries(Object.values(feedback).map((v) => [v, 1]))) note.textContent = '';
    paint();
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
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
