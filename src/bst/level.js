import { labPanel } from './lab-panel.js';
import { surveyCourse } from './survey-course.js';
import {
  job,
  initial,
  advance,
  sighting,
  station,
  sums,
  dials,
  range,
  done,
  stars,
  span,
  length,
  baseRise,
  gradient,
} from './level-state.js';
import { diagram, report, scope, vial, metres, gradientText } from './level-diagram.js';
import { levelField } from './level-model.js';
import './ph-ec.css';

export function openLevel({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    meters: t('Level', 'ලෙවලය'),
    flow: t('Telescope', 'දුරේක්ෂය'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Gradient with a level', 'ලෙවලයෙන් බෑවුම මැනීම'),
    views,
    t('Land surveying', 'බිම් මැනීම'),
  );
  d.classList.add('peLab', 'lvLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = levelField(stage, (key) => act(key));
  // Prompts and worked answers keep the lesson wording.
  const course = surveyCourse(t)[5],
    lesson = course.steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const rule = {
    read: t(
      'Look where the long middle wire crosses the staff. Each block is 1 cm.',
      'දිගු මැද කෙඳිය යෂ්ටිය හරහා යන තැන බලන්න. එක් කොටුවක් 1 cm කි.',
    ),
    distA: t(
      'Subtract the lower reading from the upper one, then multiply the metres by 100.',
      'ඉහළ පාඨාංකයෙන් පහළ පාඨාංකය අඩු කර, මීටර්වලින් ලැබෙන අගය 100 න් ගුණ කරන්න.',
    ),
    total: t('Add CA and CB.', 'CA හා CB එකතු කරන්න.'),
    gradient: t(
      'Divide the rise by AB, then multiply by 100.',
      'නැග්ම AB දුරින් බෙදා 100 න් ගුණ කරන්න.',
    ),
  };
  rule.distB = rule.distA;
  const feedback = {
    tilted: t(
      'The bubble is not between the centre marks yet. A tilted telescope gives a wrong staff reading.',
      'බුබුල තවම මැද ඉරි දෙක අතර නැත. ඇල වූ දුරේක්ෂයෙන් වැරදි යෂ්ටි පාඨාංකයක් ලැබේ.',
    ),
    noaim: t('Turn the telescope towards a staff first.', 'පළමුව දුරේක්ෂය යෂ්ටියක් දෙසට හරවන්න.'),
    wrongstaff: t(
      'The telescope is pointing at the other staff. Turn it to the staff named in this step.',
      'දුරේක්ෂය අනෙක් යෂ්ටිය දෙසට යොමු වී ඇත. මෙම පියවරේ සඳහන් යෂ්ටිය දෙසට හරවන්න.',
    ),
    blur: t(
      'The staff is out of focus. Turn the focus knob until the graduations are sharp.',
      'යෂ්ටිය නාභිගත වී නැත. ක්‍රමාංකන පැහැදිලි වන තෙක් නාභි ඇණය කරකවන්න.',
    ),
    rFall: t(
      'The smaller middle reading is at B, so the ground at B is nearer the sight line. Is B higher or lower?',
      'කුඩා මැද පාඨාංකය ඇත්තේ B හිය. එබැවින් B හි බිම දෘෂ්ටි රේඛාවට ළඟය. B උසද පහත්ද?',
    ),
    rBig: t(
      '4.00 is the two readings added. Use the difference between the middle readings.',
      '4.00 යනු පාඨාංක දෙකේ එකතුවයි. මැද පාඨාංක දෙකේ වෙනස භාවිත කරන්න.',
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
        ? t('Field book', 'ක්ෂේත්‍ර සටහන්')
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
  const value = (k) => (station(k) ? metres(s.guess) : s.guess) + ' ' + dials[k].unit;
  // Slider with fine step buttons on either side.
  const dial = (k, label) =>
    `<label class="peRange" for="lvDial">${label} <output>${value(k)}</output></label><div class="lvDial">` +
    sub('dec', '−', `aria-label="${t('Decrease', 'අඩු කරන්න')}"`) +
    `<input id="lvDial" type="range" min="${dials[k].min}" max="${dials[k].max}" step="${dials[k].step}" value="${s.guess}">` +
    sub('inc', '+', `aria-label="${t('Increase', 'වැඩි කරන්න')}"`) +
    '</div>';
  const aims = () =>
    '<div class="lvAims">' +
    sub('aimA', '◎ ' + t('Staff A', 'යෂ්ටිය A'), `aria-pressed="${s.aim === 'A'}"`) +
    sub('aimB', '◎ ' + t('Staff B', 'යෂ්ටිය B'), `aria-pressed="${s.aim === 'B'}"`) +
    sub('focus', '◉ ' + t('Focus', 'නාභිය'), `aria-pressed="${s.sharp}"`) +
    '</div>';
  const booked = (n, key) => (s.log[n] ? metres(s.log[n][key]) + ' m' : '—');
  function render() {
    const k = s.stage;
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    if (k === 'intro') {
      title = t('Measure a gradient', 'බෑවුම මනිමු');
      prompt = course.intro;
      cells = cell(t('Level at', 'ලෙවලය'), 'C') + cell(t('Staffs at', 'යෂ්ටි'), 'A · B');
      message = t(
        'Level the instrument, read both staffs, then work out the distance, the rise and the gradient.',
        'උපකරණය මට්ටම් කර, යෂ්ටි දෙකම කියවා, දුරත් නැග්මත් බෑවුමත් ගණනය කරන්න.',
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
        at = station(k);
      title = free ? t('Free practice', 'නිදහස් පුහුණුව') : t('Read staff ', 'යෂ්ටිය කියවන්න · ') + at;
      prompt = free
        ? t(
            'Change how much the ground rises from A to B, then sight each staff. Your assessed field book stays in Data.',
            'A සිට B දක්වා බිම නගින ප්‍රමාණය වෙනස් කර යෂ්ටි දෙක බලන්න. ඇගයූ ක්ෂේත්‍ර සටහන් දත්ත යටතේ සුරැකේ.',
          )
        : s.aim !== at
          ? t(`Turn the telescope to staff ${at}.`, `දුරේක්ෂය ${at} යෂ්ටිය දෙසට හරවන්න.`)
          : !s.sharp
            ? t('Turn the focus knob until the staff is sharp.', 'යෂ්ටිය පැහැදිලි වන තෙක් නාභි ඇණය කරකවන්න.')
            : t(
                'Read the long middle wire on the staff and set that reading.',
                'දිගු මැද කෙඳිය යෂ්ටිය මත දක්වන පාඨාංකය කියවා එය සකසන්න.',
              );
      inputs = scope(s, t) + aims();
      if (free) {
        inputs += `<label class="peRange" for="lvRise">${t('Rise from A to B', 'A සිට B දක්වා නැග්ම')} <output>${metres(s.rise)} m</output></label><input id="lvRise" type="range" min="${range.min}" max="${range.max}" step="${range.step}" value="${s.rise}">`;
        message = slope();
      } else {
        inputs += dial(k, t('Middle wire', 'මැද කෙඳිය'));
        actions = main('book', '● ' + t('Book the reading', 'පාඨාංකය සටහන් කරන්න'));
      }
    } else if (sums.includes(k)) {
      const n = sums.indexOf(k);
      title = [t('Distance CA', 'CA දුර'), t('Distance CB', 'CB දුර'), t('Distance AB', 'AB දුර'), t('Percentage gradient', 'බෑවුම් ප්‍රතිශතය')][n];
      prompt = lesson[[1, 2, 3, 5][n]].prompt;
      cells =
        k === 'distA' || k === 'distB'
          ? cell(t('Upper wire', 'ඉහළ කෙඳිය'), booked(k === 'distA' ? 'A' : 'B', 'upper')) +
            cell(t('Lower wire', 'පහළ කෙඳිය'), booked(k === 'distA' ? 'A' : 'B', 'lower'))
          : k === 'total'
            ? cell('CA', span.A + ' m') + cell('CB', span.B + ' m')
            : cell(t('Rise', 'නැග්ම'), metres(baseRise) + ' m') + cell('AB', length + ' m');
      inputs = dial(k, t('Your answer', 'ඔබේ පිළිතුර'));
      message = k === 'distA' || k === 'distB' ? t('Stadia constant 100. The sight line is horizontal.', 'ස්ටේඩියා නියතය 100 යි. දෘෂ්ටි රේඛාව තිරස්ය.') : '';
      actions = main('check', t('Check answer', 'පිළිතුර පරීක්ෂා කරන්න'));
    } else if (k === 'rise') {
      title = t('Rise or fall?', 'නැග්මක්ද බැස්මක්ද?');
      prompt = lesson[4].prompt;
      cells = cell(t('Middle at A', 'A හි මැද'), booked('A', 'middle')) + cell(t('Middle at B', 'B හි මැද'), booked('B', 'middle'));
      actions = ['rFall', 'rRise', 'rBig'].map((key, n) => sub(key, lesson[4].choices[n])).join('');
    } else {
      title = t('Gradient found', 'බෑවුම සොයා අවසන්');
      prompt = t(
        `The ground rises ${metres(baseRise)} m over ${length} m, a gradient of ${gradientText(baseRise / length)}. Water would flow from B towards A.`,
        `බිම ${length} m ක් තුළ ${metres(baseRise)} m ක් නගියි. බෑවුම ${gradientText(baseRise / length)} කි. ජලය B සිට A දෙසට ගලයි.`,
      );
      cells = cell(t('Gradient A → B', 'බෑවුම A → B'), gradientText(baseRise / length)) + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = lesson[5].why;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න'));
    }
    if (done(s))
      actions +=
        sub('save', t('↓ Save field book', '↓ ක්ෂේත්‍ර සටහන් සුරකින්න')) +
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
  // Free-practice summary of the slope and the way water would run.
  function slope() {
    const g = gradient(s);
    return (
      t('Gradient A → B ', 'බෑවුම A → B ') +
      gradientText(g) +
      ' · ' +
      (g > 0
        ? t('water flows towards A', 'ජලය A දෙසට ගලයි')
        : g < 0
          ? t('water flows towards B', 'ජලය B දෙසට ගලයි')
          : t('level ground', 'සමතලා බිමකි'))
    );
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-gradient.svg';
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
      show(
        s.stage === 'level'
          ? 'meters'
          : sighting(s) || s.stage === 'intro'
            ? 'home'
            : 'table',
        true,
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
    if (id !== 'lvDial' && id !== 'lvRise') return;
    advance(s, 'set', e.target.valueAsNumber);
    if (id === 'lvRise') {
      e.target.previousElementSibling.querySelector('output').textContent = metres(s.rise) + ' m';
      $('.lvScope').outerHTML = scope(s, t);
      note.textContent = slope();
      paint();
    } else $('.peRange output').textContent = value(s.stage);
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
