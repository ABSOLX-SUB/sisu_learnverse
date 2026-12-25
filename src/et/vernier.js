import {
  job,
  stages,
  canSlide,
  newVernier,
  vernierAction,
  format,
  read,
  diameter,
  limits,
  opening,
  resolution,
  zeroError,
} from './vernier-state.js';
import { vernierView } from './vernier-view.js';
import { scaleSheet, scaleStatus } from './vernier-scale.js';
import { earned } from './workshop.js';
import './vernier.css';
export function openVernier({ t, saveScore, storage, locked, back }) {
  const d = document.createElement('dialog'),
    s = newVernier();
  const $ = (q) => d.querySelector(q);
  const b = (key, label, css = '', extra = '') =>
    `<button type="button" data-vn="${key}" class="${css}" ${extra}>${label}</button>`;
  const title = t('Vernier calliper', 'වර්නියර් කැලිපරය');
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළින්'),
    jaws: t('Jaws', 'හකු'),
    scale: t('Scale', 'පරිමාණය'),
  };
  const preview = locked
    ? t('Finish S2 to save stars.', 'තරු සුරැකීමට S2 අවසන් කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  d.className = 'mtLab vnLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp;/&nbsp; S3</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport">
 <div class="mtStage"><div class="vnSheet"><div class="vnGraphic"></div><div class="vnMarks"></div></div></div>
 <div class="vnStatus"></div>
 <div class="vnZoom">${b('out', '−', '', `aria-label="${t('Zoom out', 'කුඩා කරන්න')}"`)}${b('in', '+', '', `aria-label="${t('Zoom in', 'විශාල කරන්න')}"`)}</div>
 <div class="vnDock">${Object.entries(views)
   .map(([id, n]) => b(id, n))
   .join('')}</div>
 </div>
 <div class="mtPanel"><div class="vnMeta"><span>${t('Precision measurement', 'නිරවද්‍ය මිනුම්')}</span><b class="mtStep"></b></div>
 <div class="vnTitle" tabindex="-1"></div><div class="vnMeter"></div><div class="vnInputs"></div><div role="status" class="vnNote"></div><div class="vnActions"></div>
 <div class="mtBase">${t('Simulation · S3 · p. 74', 'ආදර්ශය · S3 · පි. 74')}</div></div></div>`;
  document.body.append(d);
  d.showModal();
  const a = job.actions;
  const tr = (v) => (v.includes(' / ') ? t(...v.split(' / ')) : v);
  const guide = {
    demo: [
      t('Measure a brass ring', 'පිත්තල වළල්ල මනින්න'),
      t(
        'Slide the moving jaw towards the ring. Watch the lower scale travel with it. Remove the ring to explore the full travel.',
        'චල හකුව වළල්ල දෙසට ගෙන යන්න. පහළ පරිමාණයද ගමන් කරන ආකාරය බලන්න. වළල්ල ඉවත් කර හකු එහා මෙහා ගෙන යන්න.',
      ),
    ],
    zero: [
      t('Check the zero', 'ශූන්‍ය කියවීම බලන්න'),
      t(
        'Close the empty jaws completely. A small offset here will affect every measurement.',
        'හිස් හකු සම්පූර්ණයෙන් වසන්න. මෙහි සුළු වෙනසක් සෑම මිනුමකටම බලපායි.',
      ),
    ],
    correction: [t('Choose the correction', 'නිවැරදි කිරීම තෝරන්න'), tr(a[0].prompt)],
    fit: [
      t('Measure the outside', 'පිටත විෂ්කම්භය මනින්න'),
      t(
        'Open the jaws wide enough to fit ring A. Insert the ring, then close until both jaws touch it.',
        'A වළල්ල තැබීමට හකු විවෘත කරන්න. වළල්ල තබා හකු දෙකම එය ස්පර්ශ වන තෙක් වසන්න.',
      ),
    ],
    lock: [
      t('Hold the reading', 'කියවීම ස්ථිර කරන්න'),
      t(
        'Tap the gold locking screw above the sliding scale, or use the button to hold the jaws in place.',
        'චල පරිමාණයට ඉහළින් ඇති රන් පැහැති ඉස්කුරුප්පුව හෝ බොත්තම තෝරා හකු ස්ථිර කරන්න.',
      ),
    ],
    main: [t('Read whole millimetres', 'සම්පූර්ණ මිලිමීටර කියවන්න'), tr(a[1].prompt)],
    match: [t('Find the aligned pair', 'සමපාත රේඛා සොයන්න'), tr(a[2].prompt)],
    raw: [
      t('Add both readings', 'කියවීම් දෙක එකතු කරන්න'),
      t(
        'Add the whole millimetres and the aligned division’s contribution. Leave the zero correction for the next step.',
        'සම්පූර්ණ මිලිමීටර හා සමපාත බෙදුමේ අගය එකතු කරන්න. ශූන්‍ය නිවැරදි කිරීම ඊළඟ පියවරේදී යොදන්න.',
      ),
    ],
    correct: [t('Correct the diameter', 'විෂ්කම්භය නිවැරදි කරන්න'), tr(a[3].prompt)],
    won: [t('Diameter verified', 'විෂ්කම්භය තහවුරු කළා'), tr(a[3].reason)],
  };
  const failure = {
    correction: tr(a[0].reason),
    main: tr(a[1].reason),
    match: tr(a[2].reason),
    correct: tr(a[3].reason),
    open: t(
      'The gap is too narrow. Open the jaws farther before inserting the ring.',
      'පරතරය මදියි. වළල්ල තැබීමට පෙර හකු තවත් විවෘත කරන්න.',
    ),
    raw: t(
      'The main scale gives 12 mm. Add 17 × 0.02 mm to get 12.34 mm before correction.',
      'ප්‍රධාන පරිමාණයෙන් 12 mm ලැබේ. 17 × 0.02 mm එකතු කළ විට නිවැරදි කිරීමට පෙර 12.34 mm ලැබේ.',
    ),
  };
  const stage = $('.mtStage'),
    model = vernierView(stage, act, s);
  let view;
  const btn = (k) => $('[data-vn="' + k + '"]');
  const mm = (v) => format(v) + ' mm';
  const label = {
    gap: t('Move jaw', 'හකුව ගෙන යන්න'),
    raw: t('Indicated size', 'පෙන්වන අගය'),
    correct: t('Corrected size', 'නිවැරදි අගය'),
  };
  const cell = (n, v) => '<div><span>' + n + '</span><b>' + v + '</b></div>';
  const isReading = () =>
    ['correction', 'main', 'match', 'raw', 'correct', 'won'].includes(s.stage);
  function show(id) {
    view = model ? id : 'scale';
    const flat = view === 'scale';
    stage.classList.toggle('vnFlat', flat);
    $('.vnDock').hidden = !model;
    $('.vnZoom').hidden = flat;
    for (const k of Object.keys(views)) btn(k).setAttribute('aria-pressed', k === view);
    if (!flat) model.view(view);
  }
  function setScale() {
    const k = s.stage;
    const visible = view === 'scale';
    if ($('.vnShow')) $('.vnShow').hidden = visible;
    $('.vnStatus').textContent =
      visible && isReading()
        ? scaleStatus(s, t)
        : s.locked
          ? t('Locked', 'අගුළු දමා ඇත')
          : s.loaded
            ? t('Ring A', 'වළල්ල A')
            : t('Empty jaws', 'හිස් හකු');
    if (visible) $('.vnGraphic').innerHTML = scaleSheet(s, t);
    else model.update();
  }
  function sync() {
    const k = s.stage,
      contact = s.loaded && s.gap === diameter,
      r = read(s.gap);
    const meter = $('.vnMeter');
    const main = t('Main', 'ප්‍රධාන'),
      match = t('Division', 'බෙදුම'),
      ls = t('Resolution', 'කුඩාම මිනුම');
    const state = s.loaded
      ? contact
        ? t('Contact', 'ස්පර්ශයි')
        : t('Open', 'විවෘතයි')
      : s.gap
        ? t('Open', 'විවෘතයි')
        : t('Closed', 'වැසී ඇත');
    meter.innerHTML =
      k === 'demo'
        ? cell(t('Jaw gap', 'හකු පරතරය'), mm(s.gap)) + cell(label.raw, mm(r.raw))
        : k === 'correction'
          ? cell(t('Zero error', 'ශූන්‍ය දෝෂය'), '+' + mm(zeroError)) + cell(ls, mm(resolution))
          : k === 'main'
            ? cell(main, s.main === null ? '—' : s.main + ' mm') + cell(ls, mm(resolution))
            : k === 'match'
              ? cell(main, s.main + ' mm') + cell(match, s.match ?? '—')
              : k === 'raw'
                ? cell(main, s.main + ' mm') + cell(match, s.match + ' × 0.02 mm')
                : k === 'correct'
                  ? cell(label.raw, mm(s.raw)) +
                    cell(t('Zero error', 'ශූන්‍ය දෝෂය'), '+' + mm(zeroError))
                  : k === 'won'
                    ? cell(label.raw, mm(s.raw)) + cell(label.correct, mm(s.correct))
                    : cell(t('Jaws', 'හකු'), state) + cell(ls, mm(resolution));
    if ($('input')) {
      const e = $('input');
      e.value = s[e.name];
      e.setAttribute('aria-valuetext', e.name === 'gap' && k !== 'demo' ? state : mm(s[e.name]));
      $('output').textContent = e.name === 'gap' ? state : mm(s[e.name]);
    }
    if (btn('ring')) {
      btn('ring').textContent = s.loaded
        ? t('Remove ring', 'වළල්ල ඉවත් කරන්න')
        : t('Insert ring A', 'A වළල්ල තබන්න');
      btn('ring').hidden = k === 'fit' && s.loaded;
    }
    if (btn('check'))
      btn('check').disabled = k === 'zero' ? s.gap !== 0 : k === 'fit' ? !contact : s[k] === null;
    for (const el of d.querySelectorAll('button[data-num]'))
      el.setAttribute('aria-pressed', s[k] === Number(el.dataset.num));
    const note = $('.vnNote');
    note.classList.toggle('vnWarn', !!s.note);
    note.textContent =
      failure[s.note] ||
      {
        demo: saveScore ? tr(job.example) : preview,
        zero:
          s.gap === 0
            ? t(
                'The faces meet. Inspect the scale to check for an offset.',
                'හකු හමු වී ඇත. ශූන්‍ය දෝෂය බැලීමට පරිමාණය පරීක්ෂා කරන්න.',
              )
            : t(
                'Drag the green carriage or use the slider.',
                'කොළ පැහැති චල කොටස හෝ පාලකය ගෙන යන්න.',
              ),
        correction: tr(a[0].hint),
        fit: contact
          ? t(
              'Both faces touch the ring. The model stops at contact.',
              'හකු දෙකම වළල්ල ස්පර්ශ කරයි.',
            )
          : s.loaded
            ? t('Slide the jaw left until it stops.', 'නවතින තෙක් හකුව වමට ගෙන යන්න.')
            : t('The ring is resting in the round tray.', 'වළල්ල රවුම් තැටියේ ඇත.'),
        lock: t(
          'The lock keeps the gap unchanged while you read.',
          'අගුලෙන් කියවීමේදී හකු පරතරය වෙනස් නොවේ.',
        ),
        main: t(
          'Choose the last full mark before the lower zero.',
          'පහළ බින්දුවට පෙර අවසන් සම්පූර්ණ ලකුණ තෝරන්න.',
        ),
        match: t(
          'Select a division below. The 12× detail enlarges the offset between the two lines.',
          'පහළින් බෙදුමක් තෝරන්න. 12× දසුනෙන් රේඛා දෙකේ වෙනස විශාල කර පෙන්වයි.',
        ),
        raw: tr(a[2].reason),
        correct: tr(job.example),
        won: saveScore && storage?.() ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.') : preview,
      }[k] ||
      '';
    setScale();
  }

  function slider(id) {
    const [min, max, step] = id === 'gap' ? [0, opening, resolution] : limits[id];
    return `<label for="vnRange">${label[id]}<output></output></label>
 <div class="vnRange">${b('less', '−', '', 'aria-label="' + t('Decrease', 'අඩු කරන්න') + '"')}<input id="vnRange" name="${id}" type="range" min="${min}" max="${max}" step="${step}">${b('more', '+', '', 'aria-label="' + t('Increase', 'වැඩි කරන්න') + '"')}</div>`;
  }
  function render() {
    const k = s.stage;
    $('.mtStep').textContent =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : stages.indexOf(k) + 1 + ' / ' + stages.length;
    $('.vnTitle').innerHTML = '<h2>' + guide[k][0] + '</h2><p>' + guide[k][1] + '</p>';
    const marks = k === 'main' || k === 'match';
    $('.vnMarks').innerHTML = marks
      ? Array.from({ length: 7 }, (_, i) => {
          const n = limits[k][0] + i;
          return `<button type="button" data-num="${n}">${n}</button>`;
        }).join('')
      : '';
    $('.vnInputs').innerHTML = canSlide(s)
      ? slider('gap') + (k === 'zero' ? '' : b('ring', '', 'vnSub'))
      : k === 'raw' || k === 'correct'
        ? slider(k)
        : k === 'correction'
          ? [1, 2, 0].map((i) => b('ans' + i, tr(a[0].options[i]), 'vnSub')).join('')
          : marks
            ? b('scale', t('Show scale', 'පරිමාණය බලන්න'), 'vnSub vnShow')
            : '';
    const main = (id, label) => b(id, label + ' →', 'vnMain');
    $('.vnActions').innerHTML =
      k === 'demo'
        ? main('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න'))
        : k === 'won'
          ? b('reset', t('Try again', 'නැවත උත්සාහ කරන්න'), 'vnSub') +
            main('jobs', t('Finish', 'අවසන් කරන්න'))
          : k === 'lock'
            ? main('lock', t('Lock jaws', 'හකු ස්ථිර කරන්න'))
            : k === 'correction'
              ? ''
              : main(
                  'check',
                  {
                    zero: t('Check zero', 'බින්දුව බලන්න'),
                    fit: t('Hold position', 'පිහිටුම තබන්න'),
                  }[k] || t('Check', 'පරීක්ෂා කරන්න'),
                );
    sync();
  }
  function act(key, value) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) {
      show(key);
      sync();
      return;
    }
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'less' || key === 'more') {
      const input = $('input');
      act(input.name, Number(input.value) + (key === 'less' ? -1 : 1) * Number(input.step));
      return;
    }
    const before = s.stage;
    vernierAction(s, key, value);
    if (before !== s.stage || key === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      show(isReading() ? 'scale' : s.stage === 'zero' || s.stage === 'lock' ? 'jaws' : 'home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.vnNote').scrollIntoView({ block: 'nearest' });
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.oninput = (e) => {
    if (e.target.type === 'range') act(e.target.name, Number(e.target.value));
  };
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn],[data-num],[data-act]');
    if (!el) return;
    if (el.dataset.num !== undefined) act(s.stage, Number(el.dataset.num));
    else act(el.dataset.vn || el.dataset.act);
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  show('home');
  render();
  return close;
}
