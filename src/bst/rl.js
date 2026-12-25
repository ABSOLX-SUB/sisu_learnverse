import { labPanel } from './lab-panel.js';
import { surveyCourse } from './survey-course.js';
import {
  job,
  book,
  datum,
  sightLine,
  initial,
  advance,
  sighting,
  station,
  sums,
  choices,
  dials,
  range,
  reading,
  level,
  done,
  stars,
} from './rl-state.js';
import { diagram, report, scope, vial, metres } from './rl-diagram.js';
import { levelRoute } from './rl-model.js';
import './ph-ec.css';

export function openRl({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    meters: t('Level', 'ලෙවලය'),
    flow: t('Telescope', 'දුරේක්ෂය'),
    table: t('Book', 'පොත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Reduced levels', 'ඌනිත උස සෙවීම'),
    views,
    t('Land surveying', 'බිම් මැනීම'),
  );
  d.classList.add('peLab', 'lvLab', 'rlLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = levelRoute(stage, (key) => act(key));
  // Prompts, choices and worked answers keep the lesson wording.
  const course = surveyCourse(t)[7],
    lesson = course.steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const rule = {
    read: t(
      'Look where the long middle wire crosses the staff. Each block is 1 cm.',
      'දිගු මැද කෙඳිය යෂ්ටිය හරහා යන තැන බලන්න. එක් කොටුවක් 1 cm කි.',
    ),
    hi: t(
      'Add the backsight to the reduced level of A.',
      'A හි ඌනිත උසට පසු දැක්ම එකතු කරන්න.',
    ),
    rlX: t(
      'Add the rise to the reduced level of A.',
      'A හි ඌනිත උසට නැග්ම එකතු කරන්න.',
    ),
    fall: t(
      'Subtract the reading at X from the reading at B.',
      'B හි පාඨාංකයෙන් X හි පාඨාංකය අඩු කරන්න.',
    ),
    rlB: t(
      'Subtract the fall from the reduced level of X.',
      'X හි ඌනිත උසින් බැස්ම අඩු කරන්න.',
    ),
  };
  const feedback = {
    tilted: t(
      'The bubble is not between the centre marks yet. A tilted telescope gives a wrong staff reading.',
      'බුබුල තවම මැද ඉරි දෙක අතර නැත. ඇල වූ දුරේක්ෂයෙන් වැරදි යෂ්ටි පාඨාංකයක් ලැබේ.',
    ),
    noaim: t('Turn the telescope towards a staff first.', 'පළමුව දුරේක්ෂය යෂ්ටියක් දෙසට හරවන්න.'),
    wrongstaff: t(
      'The telescope is pointing at another staff. Turn it to the staff named in this step.',
      'දුරේක්ෂය වෙනත් යෂ්ටියක් දෙසට යොමු වී ඇත. මෙම පියවරේ සඳහන් යෂ්ටිය දෙසට හරවන්න.',
    ),
    blur: t(
      'The staff is out of focus. Turn the focus knob until the graduations are sharp.',
      'යෂ්ටිය නාභිගත වී නැත. ක්‍රමාංකන පැහැදිලි වන තෙක් නාභි ඇණය කරකවන්න.',
    ),
    cFall: t(
      'The reading at X is smaller than at A, so the ground at X is nearer the sight line. Is X higher or lower?',
      'X හි පාඨාංකය A ට වඩා කුඩාය. එබැවින් X හි බිම දෘෂ්ටි රේඛාවට ළඟය. X උසද පහත්ද?',
    ),
    cBig: t(
      '2.30 is the two readings added. Use the difference between them.',
      '2.30 යනු පාඨාංක දෙකේ එකතුවයි. ඒවා අතර වෙනස භාවිත කරන්න.',
    ),
    kPlus: t(
      'The fall is larger than the rise, so B ends lower than A. Check the sign.',
      'බැස්ම නැග්මට වඩා විශාලය. එබැවින් B පිහිටන්නේ A ට පහළිනි. ලකුණ බලන්න.',
    ),
    kFall: t(
      '−1.30 m is only the fall from X to B. Include the rise from A to X.',
      '−1.30 m යනු X සිට B දක්වා බැස්ම පමණි. A සිට X දක්වා නැග්මත් ගණන් ගන්න.',
    ),
  };
  for (const k of Object.keys(rule)) {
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
  function status() {
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Level book', 'මට්ටම් පොත')
        : s.aim
          ? t('Sighting staff ', 'යෂ්ටිය ') + s.aim + (s.sharp ? '' : t(' · out of focus', ' · නාභිගත නැත'))
          : s.tilt
            ? t('Bubble off centre', 'බුබුල මැද නැත')
            : t('Bubble centred', 'බුබුල මැද ඇත');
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
  const value = (k) => metres(s.guess) + ' ' + dials[k].unit;
  const dial = (k, label) =>
    `<label class="peRange" for="lvDial">${label} <output>${value(k)}</output></label><div class="lvDial">` +
    sub('dec', '−', `aria-label="${t('Decrease', 'අඩු කරන්න')}"`) +
    `<input id="lvDial" type="range" min="${dials[k].min}" max="${dials[k].max}" step="${dials[k].step}" value="${s.guess}">` +
    sub('inc', '+', `aria-label="${t('Increase', 'වැඩි කරන්න')}"`) +
    '</div>';
  const aims = () =>
    '<div class="lvAims">' +
    ['A', 'X', 'B']
      .map((n) =>
        sub('aim' + n, '◎ ' + n, `aria-pressed="${s.aim === n}" aria-label="${t('Aim at staff', 'යෂ්ටිය දෙස හරවන්න')} ${n}"`),
      )
      .join('') +
    sub('focus', '◉ ' + t('Focus', 'නාභිය'), `aria-pressed="${s.sharp}"`) +
    '</div>';
  const booked = (n) => (s.log[n] === null ? '—' : metres(s.log[n]) + ' m');
  const m = (cm) => metres(cm) + ' m';
  const names = {
    A: t('Backsight on A', 'A හි පසු දැක්ම'),
    X: t('Intermediate sight on X', 'X හි අතරමැදි දැක්ම'),
    B: t('Foresight on B', 'B හි ඉදිරි දැක්ම'),
  };
  function render() {
    const k = s.stage,
      step = { hi: 1, change: 2, rlX: 3, fall: 4, rlB: 5, check: 6 }[k];
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    if (k === 'intro') {
      title = course.name;
      prompt = course.intro;
      cells = cell(t('Known level at A', 'A හි දන්නා උස'), m(datum)) + cell(t('Route', 'මාර්ගය'), 'A → X → B');
      message = t(
        'Level the instrument once, read the three staffs, then fill in the level book line by line.',
        'උපකරණය එක් වරක් මට්ටම් කර, යෂ්ටි තුනම කියවා, මට්ටම් පොත පේළියෙන් පේළිය පුරවන්න.',
      );
      actions = main('start', t('Set up the level →', 'ලෙවලය සකසන්න →'));
    } else if (k === 'level') {
      title = t('Centre the bubble', 'බුබුල මැදට ගන්න');
      prompt = lesson[0].prompt;
      inputs =
        `<svg class="lvVial" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 64" role="img" aria-label="${s.tilt ? t('Bubble off centre', 'බුබුල මැද නැත') : t('Bubble centred', 'බුබුල මැද ඇත')}">${vial(s, 10, 8, 300)}</svg>` +
        '<div class="pmPair">' +
        sub('left', '◀ ' + t('Screw left', 'වමට'), `aria-label="${t('Turn the levelling screw left', 'මට්ටම් ඉස්කුරුප්පුව වමට')}"`) +
        sub('right', t('Screw right', 'දකුණට') + ' ▶', `aria-label="${t('Turn the levelling screw right', 'මට්ටම් ඉස්කුරුප්පුව දකුණට')}"`) +
        '</div>';
      actions = main('lock', t('Bubble is centred →', 'බුබුල මැද ඇත →'));
    } else if (sighting(s)) {
      const free = k === 'free',
        to = station(k);
      title = free ? t('Free practice', 'නිදහස් පුහුණුව') : names[to];
      prompt = free
        ? t(
            'Raise or lower the ground at X, then sight each staff. Your assessed level book stays in Book.',
            'X හි බිම ඉහළ පහළ කර යෂ්ටි තුනම බලන්න. ඇගයූ මට්ටම් පොත පොත යටතේ සුරැකේ.',
          )
        : s.aim !== to
          ? t(`Turn the telescope to staff ${to}.`, `දුරේක්ෂය ${to} යෂ්ටිය දෙසට හරවන්න.`)
          : !s.sharp
            ? t('Turn the focus knob until the staff is sharp.', 'යෂ්ටිය පැහැදිලි වන තෙක් නාභි ඇණය කරකවන්න.')
            : t(
                'Read the long middle wire on the staff and set that reading.',
                'දිගු මැද කෙඳිය යෂ්ටිය මත දක්වන පාඨාංකය කියවා එය සකසන්න.',
              );
      inputs = scope(s, t) + aims();
      if (free) {
        inputs += `<label class="peRange" for="rlLift">${t('Ground at X above A', 'A ට සාපේක්ෂව X හි බිම')} <output>${m(s.lift)}</output></label><input id="rlLift" type="range" min="${range.min}" max="${range.max}" step="${range.step}" value="${s.lift}">`;
        message = working();
      } else {
        inputs += dial(k, t('Middle wire', 'මැද කෙඳිය'));
        actions = main('book', '● ' + t('Book the reading', 'පාඨාංකය සටහන් කරන්න'));
      }
    } else if (sums.includes(k)) {
      title = {
        hi: t('Height of the sight line', 'දෘෂ්ටි රේඛාවේ උස'),
        rlX: t('Reduced level at X', 'X හි ඌනිත උස'),
        fall: t('Fall from X to B', 'X සිට B දක්වා බැස්ම'),
        rlB: t('Reduced level at B', 'B හි ඌනිත උස'),
      }[k];
      prompt = lesson[step].prompt;
      cells = {
        hi: cell(t('Level at A', 'A හි උස'), m(datum)) + cell(t('Backsight', 'පසු දැක්ම'), booked('A')),
        rlX: cell(t('Level at A', 'A හි උස'), m(datum)) + cell(t('Rise', 'නැග්ම'), m(book[1].change)),
        fall: cell(t('Reading at X', 'X හි පාඨාංකය'), booked('X')) + cell(t('Reading at B', 'B හි පාඨාංකය'), booked('B')),
        rlB: cell(t('Level at X', 'X හි උස'), m(book[1].rl)) + cell(t('Fall', 'බැස්ම'), m(-book[2].change)),
      }[k];
      inputs = dial(k, t('Your answer', 'ඔබේ පිළිතුර'));
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (choices(k).length) {
      title = k === 'change' ? t('Rise or fall?', 'නැග්මක්ද බැස්මක්ද?') : t('Check the book', 'පොත පරීක්ෂා කරන්න');
      prompt = lesson[step].prompt;
      cells =
        k === 'change'
          ? cell(t('Reading at A', 'A හි පාඨාංකය'), booked('A')) + cell(t('Reading at X', 'X හි පාඨාංකය'), booked('X'))
          : cell(t('Rise', 'නැග්ම'), m(book[1].change)) + cell(t('Fall', 'බැස්ම'), m(-book[2].change));
      actions = choices(k)
        .map((key, n) => sub(key, lesson[step].choices[n]))
        .join('');
    } else {
      title = t('Level book complete', 'මට්ටම් පොත සම්පූර්ණයි');
      prompt = t(
        `X stands at ${m(book[1].rl)} and B at ${m(book[2].rl)}, both measured from the same sight line at ${m(sightLine)}.`,
        `X හි ඌනිත උස ${m(book[1].rl)} ද B හි ඌනිත උස ${m(book[2].rl)} ද වේ. දෙකම මනින ලද්දේ ${m(sightLine)} හි පිහිටි එකම දෘෂ්ටි රේඛාවෙනි.`,
      );
      cells = cell(t('Level at B', 'B හි උස'), m(book[2].rl)) + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = lesson[6].why;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න'));
    }
    if (done(s))
      actions +=
        sub('save', t('↓ Save level book', '↓ මට්ටම් පොත සුරකින්න')) +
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
  // Free-practice working for the reduced level at X.
  const working = () =>
    t('Level at X = ', 'X හි උස = ') + metres(sightLine) + ' − ' + metres(reading(s, 'X')) + ' = ' + m(level(s, 'X'));
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-level-book.svg';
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
      show(s.stage === 'level' ? 'meters' : sighting(s) || s.stage === 'intro' ? 'home' : 'table', true);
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
    if (id !== 'lvDial' && id !== 'rlLift') return;
    advance(s, 'set', e.target.valueAsNumber);
    if (id === 'rlLift') {
      e.target.previousElementSibling.querySelector('output').textContent = m(s.lift);
      $('.lvScope').outerHTML = scope(s, t);
      note.textContent = working();
      paint();
    } else {
      $('.peRange output').textContent = value(s.stage);
      note.textContent = '';
      note.classList.remove('vnWarn');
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
