import { labPanel } from './lab-panel.js';
import { surveyCourse } from './survey-course.js';
import {
  job,
  chain,
  diagonal,
  initial,
  advance,
  choices,
  target,
  tape,
  areas,
  dials,
  range,
  done,
  stars,
} from './chain-state.js';
import { diagram, report, m2 } from './chain-diagram.js';
import { chainField } from './chain-model.js';
import './ph-ec.css';

export function openChain({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    flow: t('Plan', 'සැලැස්ම'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Chain survey area', 'දම්වැල් මැනුමෙන් වර්ගඵලය'),
    views,
    t('Land surveying', 'බිම් මැනීම'),
  );
  d.classList.add('peLab', 'lvLab', 'chLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = chainField(stage, (key) => act(key));
  // Prompts, choices and worked answers keep the lesson wording.
  const course = surveyCourse(t)[6],
    lesson = course.steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const slide = t(
    ' Slide the peg until the tape meets AC at 90°. That is also where the tape is shortest.',
    ' පටිය AC සමඟ 90° ක් සාදන තෙක් කූඤ්ඤය ගෙන යන්න. පටිය කෙටිම වන්නේද එතැනය.',
  );
  const feedback = {
    dSide: t(
      '10 m is one side. AC is the hypotenuse, so it must be longer than either side.',
      '10 m යනු එක් පාදයකි. AC කර්ණය බැවින් එය පාද දෙකටම වඩා දිගු විය යුතුය.',
    ),
    dSum: t(
      '20 m is the two sides added. Use AC² = AB² + BC², then take the square root.',
      '20 m යනු පාද දෙකේ එකතුවයි. AC² = AB² + BC² යොදා වර්ගමූලය ගන්න.',
    ),
    before: t('The peg is too near A.', 'කූඤ්ඤය A ට ළං වැඩියි.') + slide,
    beyond: t('The peg is too far from A.', 'කූඤ්ඤය A සිට දුර වැඩියි.') + slide,
    triHigh: t(
      'Too high. A triangle is half of base × height.',
      'වැඩියි. ත්‍රිකෝණයක වර්ගඵලය පාදය × උස හි අඩකි.',
    ),
    triLow: t(
      'Too low. Use half of base × height with AB as the base and BC as the height.',
      'අඩුයි. AB පාදය ලෙසත් BC උස ලෙසත් ගෙන පාදය × උස හි අඩ සොයන්න.',
    ),
    tFull: t(
      'That treats the whole strip as a rectangle. The two end pieces are triangles, so halve them.',
      'එය මුළු තීරුවම සෘජුකෝණාස්‍රයක් ලෙස ගැනීමකි. දෙකෙළවර කොටස් ත්‍රිකෝණ බැවින් ඒවා අඩක් කරන්න.',
    ),
    tRect: t(
      '32 m² is only the middle rectangle. Add the two end triangles.',
      '32 m² යනු මැද සෘජුකෝණාස්‍රය පමණි. දෙකෙළවර ත්‍රිකෝණ දෙකත් එකතු කරන්න.',
    ),
    aTri: t(
      '50 m² is only triangle ABC. Add the part above AC.',
      '50 m² යනු ABC ත්‍රිකෝණය පමණි. AC ට ඉහළ කොටසත් එකතු කරන්න.',
    ),
    aTwice: t(
      'That counts triangle ABC twice. Add each part once.',
      'එහි ABC ත්‍රිකෝණය දෙවරක් ගණන් වී ඇත. එක් එක් කොටස එක් වරක් පමණක් එකතු කරන්න.',
    ),
  };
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
  function status() {
    const to = target(s.stage);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Field notes', 'ක්ෂේත්‍ර සටහන්')
        : to
          ? t('Tape from ', 'පටිය · ') + to + ' · ' + tape(s, to).angle + '°'
          : s.laid
            ? t('Chain along AC', 'දම්වැල AC දිගේ')
            : t('Boundary marked', 'මායිම සලකුණු කර ඇත');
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
  const value = (k) => s.guess + ' ' + dials[k].unit;
  const dial = (k, label) =>
    `<label class="peRange" for="lvDial">${label} <output>${value(k)}</output></label><div class="lvDial">` +
    sub('dec', '−', `aria-label="${t('Decrease', 'අඩු කරන්න')}"`) +
    `<input id="lvDial" type="range" min="${dials[k].min}" max="${dials[k].max}" step="${dials[k].step}" value="${s.guess}">` +
    sub('inc', '+', `aria-label="${t('Increase', 'වැඩි කරන්න')}"`) +
    '</div>';
  // Live tape reading while the peg moves.
  const reading = (to) => {
    const r = tape(s, to);
    return (
      cell(t('Tape from ', 'පටිය · ') + to, r.length.toFixed(2) + ' m') +
      cell(t('Angle with AC', 'AC සමඟ කෝණය'), r.angle + '°')
    );
  };
  const summary = () => {
    const a = areas(s);
    return (
      cell(t('Offsets', 'ලම්බ දුර'), s.offset + ' m') +
      cell(t('Whole plot', 'සම්පූර්ණ ඉඩම'), m2(a.total) + ' m²')
    );
  };
  function render() {
    const k = s.stage,
      to = target(k),
      step = { diag: 0, offE: 1, offD: 2, tri: 3, top: 4, total: 5 }[k];
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    if (k === 'intro') {
      title = course.name;
      prompt = course.intro;
      cells = cell('AB', chain.leg + ' m') + cell('BC', chain.leg + ' m');
      message = t(
        'Find the baseline, measure two offsets, then add the areas of the simple shapes.',
        'පාදක රේඛාව සොයා, ලම්බ දුර දෙක මැන, සරල හැඩවල වර්ගඵල එකතු කරන්න.',
      );
      actions = main('start', t('Start the survey →', 'මැනුම අරඹන්න →'));
    } else if (choices(k).length) {
      title = [t('Baseline AC', 'පාදක රේඛාව AC'), , , , t('Area above AC', 'AC ට ඉහළ වර්ගඵලය'), t('Whole plot', 'සම්පූර්ණ ඉඩම')][step];
      prompt = lesson[step].prompt;
      cells =
        k === 'diag'
          ? cell('AB', chain.leg + ' m') + cell('BC', chain.leg + ' m')
          : k === 'top'
            ? cell(t('Offsets at', 'ලම්බ පිහිටීම්'), chain.e + ' m · ' + chain.d + ' m') + cell('AC', diagonal.toFixed(2) + ' m')
            : cell('ABC', m2(areas(s).tri) + ' m²') + cell('ACDE', m2(areas(s).top) + ' m²');
      actions = choices(k)
        .map((key, n) => sub(key, lesson[step].choices[n]))
        .join('');
    } else if (to) {
      title = t('Offset to ', 'ලම්බ දුර · ') + to;
      prompt = lesson[step].prompt;
      cells = reading(to);
      inputs = dial(k, t('Peg from A', 'A සිට කූඤ්ඤය'));
      actions = main('check', '● ' + t('Record the offset', 'ලම්බ දුර සටහන් කරන්න'));
    } else if (k === 'tri') {
      title = t('Triangle ABC', 'ABC ත්‍රිකෝණය');
      prompt = lesson[3].prompt;
      cells = cell('AB', chain.leg + ' m') + cell('BC', chain.leg + ' m');
      inputs = dial(k, t('Your answer', 'ඔබේ පිළිතුර'));
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (k === 'won') {
      const a = areas(s);
      title = t('Area found', 'වර්ගඵලය සොයා අවසන්');
      prompt = t(
        `The plot covers ${m2(a.total)} m²: ${m2(a.tri)} m² below the baseline and ${m2(a.top)} m² above it.`,
        `ඉඩමේ වර්ගඵලය ${m2(a.total)} m² කි. පාදක රේඛාවට පහළින් ${m2(a.tri)} m² ද ඉහළින් ${m2(a.top)} m² ද වේ.`,
      );
      cells = cell(t('Whole plot', 'සම්පූර්ණ ඉඩම'), m2(a.total) + ' m²') + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = lesson[5].why;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න'));
    } else {
      title = t('Free practice', 'නිදහස් පුහුණුව');
      prompt = t(
        'Change the length of both offsets and watch the area follow. Your assessed field notes stay in Data.',
        'ලම්බ දුර දෙකේ දිග වෙනස් කර වර්ගඵලය වෙනස් වන අයුරු බලන්න. ඇගයූ ක්ෂේත්‍ර සටහන් දත්ත යටතේ සුරැකේ.',
      );
      cells = summary();
      inputs = `<label class="peRange" for="chOff">${t('Offset length', 'ලම්බ දුර')} <output>${s.offset} m</output></label><input id="chOff" type="range" min="${range.min}" max="${range.max}" step="${range.step}" value="${s.offset}">`;
      message = split();
    }
    if (done(s))
      actions +=
        sub('save', t('↓ Save field notes', '↓ ක්ෂේත්‍ර සටහන් සුරකින්න')) +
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
  // Free-practice working for the part above AC.
  function split() {
    const a = areas(s),
      ends = (chain.e + diagonal - chain.d) / 2,
      mid = chain.d - chain.e;
    return `ACDE = ½ × ${(ends * 2).toFixed(2)} × ${s.offset} + ${mid} × ${s.offset} = ${m2(a.top)} m²`;
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-chain-survey.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') s = initial();
    else if (key === 'dec' || key === 'inc') {
      if (!dials[s.stage]) return;
      advance(s, 'set', s.guess + (key === 'inc' ? 1 : -1) * dials[s.stage].step);
    } else advance(s, key);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(s.errors);
    render();
    if (change) {
      show(s.stage === 'won' ? 'table' : target(s.stage) || s.stage === 'free' ? 'top' : 'home', true);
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
    if (id !== 'lvDial' && id !== 'chOff') return;
    advance(s, 'set', e.target.valueAsNumber);
    const to = target(s.stage);
    if (id === 'chOff') {
      e.target.previousElementSibling.querySelector('output').textContent = s.offset + ' m';
      $('.vnMeter').innerHTML = summary();
      note.textContent = split();
    } else {
      $('.peRange output').textContent = value(s.stage);
      note.textContent = '';
      note.classList.remove('vnWarn');
      if (to) $('.vnMeter').innerHTML = reading(to);
    }
    status();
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
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  show('home');
  return close;
}
