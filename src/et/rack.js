import { rackView } from './rack-view.js';
import {
  job,
  newRack,
  steps,
  layout,
  ranges,
  sliderKeys,
  centres,
  rackAction,
} from './rack-state.js';
import './rack.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openRack({ t, saveScore, storage, locked, back }) {
  const s = newRack(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Rack assembly', 'රාක්කය එකලස් කිරීම');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-rack="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab rackLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 8.5.1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="rackChart"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('detail', t('Detail', 'විස්තර'))}${b('screen', t('Plan', 'සැලැස්ම'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('MANUFACTURING', 'නිෂ්පාදන තාක්ෂණය') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Kitchen wall rack', 'බිත්ති රාක්කය')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation only · Grade 12 · p. 40', 'ආකෘතියක් පමණි · 12 ශ්‍රේණිය · පි. 40')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('button[data-rack="' + k + '"]');
  const model = rackView(stage, act, s);
  const views = ['home', 'top', 'detail', 'screen'];
  let view;
  const preview = locked
    ? t('Finish 8.4.1 to save stars here.', 'මෙහි තරු සුරැකීමට 8.4.1 නිම කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const row = (html) => '<div class="rmChoices">' + html + '</div>';
  const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;

  const button = (key, label) => b(key, label, 'mtSecondary');

  function show(k) {
    view = model ? k : 'screen';
    stage.classList.toggle('scFlat', view === 'screen');
    $('.mtViewport > .mtTools').style.display = view === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of views) btn(id).setAttribute('aria-pressed', view === id);
    if (view !== 'screen') {
      model.update();
      model.view(view);
    }
  }

  const tr = (text) => t(...text.split(' / '));

  const a = job.actions;
  const guide = {
    demo: [
      t('See how it fits', 'කොටස් හඳුනාගන්න'),
      t(
        'Separate the two brackets and three rods with the slider. Then build the rack and check whether it sits flat against the wall.',
        'පාලකයෙන් ආධාරක දෙක හා දඬු තුන වෙන් කර බලන්න. රාක්කය එකලස් කර බිත්තියට සමතලව ගැළපේ දැයි පරීක්ෂා කරන්න.',
      ),
    ],
    datum: [t('Find a common reference', 'පොදු යොමුවක් සොයන්න'), tr(a[0].prompt)],
    match: [
      t('Line up the holes', 'සිදුරු පෙළගස්වන්න'),
      t(
        'Slide R until both gold ends meet the same stop. Check all three pairs of holes against the guide lines.',
        'රන් පැහැති අග දෙකම එකම නැවතුමට එන තුරු R ගෙනයන්න. මාර්ග රේඛා අනුව සිදුරු යුගල තුනම බලන්න.',
      ),
    ],
    rods: [t('Trial assembly', 'අත්හදා බැලීමේ එකලස'), tr(a[1].prompt)],
    predict: [t('Predict the diagonal', 'විකර්ණය ගණනය කරන්න'), tr(a[2].prompt)],
    trial: [t('Read both diagonals', 'විකර්ණ දෙකම බලන්න'), tr(a[3].prompt)],
    square: [
      t('Square the frame', 'රාමුවේ කෝණ සකසන්න'),
      t(
        'Move the front edge until A and B both read 500 mm. Check the corner angle before confirming.',
        'A හා B දෙකම 500 mm වන තුරු ඉදිරි දාරය ගෙනයන්න. තහවුරු කිරීමට පෙර මුල්ලේ කෝණය බලන්න.',
      ),
    ],
    plane: [
      t('Check the mounting faces', 'සවි කරන මුහුණත් බලන්න'),
      t(
        'The model has cooled. Select L and R to check each mounting face against the straightedge.',
        'ආකෘතිය සිසිල් වී ඇත. සෘජු දාරයට සාපේක්ෂව මුහුණත් දෙකම පරීක්ෂා කිරීමට L සහ R තෝරන්න.',
      ),
    ],
    inspect: [
      t('Make the inspection call', 'අවසන් තීරණය ගන්න'),
      t(
        'Both diagonals are equal, but the right face has a gap. What should you record?',
        'විකර්ණ සමාන වුවත් දකුණු මුහුණතේ හිඩැසක් ඇත. ඔබ සටහන් කරන්නේ කුමක්ද?',
      ),
    ],
    won: [
      t('Inspection complete', 'පරීක්ෂාව අවසන්'),
      t(
        'You spotted the right-hand gap and returned the model for correction. The reference rack shown here is square and sits flush. Keep the model unloaded.',
        'ඔබ දකුණු හිඩැස හඳුනාගෙන ආකෘතිය නිවැරදි කිරීමට යැවුවා. මෙහි පෙන්වන නිවැරදි ආකෘතියේ කෝණ සෘජුයි. එය බිත්තියට සමතලව ගැළපේ. බර තබන්න එපා.',
      ),
    ],
  };
  const wrong = {
    datum: tr(a[0].reason),
    match: t(
      'Move R to 0 mm. An offset shifts all three hole centres away from their partners.',
      'R 0 mm ට ගෙනයන්න. වෙනසක් තිබුණොත් සිදුරු තුනේම කේන්ද්‍ර අනෙක් සිදුරුවලට නොගැළපේ.',
    ),
    rods: tr(a[1].reason),
    predict: tr(a[2].reason),
    trial: tr(a[3].reason),
    square: t(
      'Set the shift to 0 mm. Both diagonals must be 500 mm and the corner must be 90°.',
      'විස්ථාපනය 0 mm කරන්න. විකර්ණ දෙකම 500 mm හා මුල්ලේ කෝණය 90° විය යුතුයි.',
    ),
    inspect: t(
      'Equal diagonals check the rectangle. The right gap is a separate fault. Record it and return the model for correction.',
      'සමාන විකර්ණවලින් බලන්නේ රාමුවේ හැඩයයි. දකුණු හිඩැස වෙනම දෝෂයකි. එය සටහන් කර නිවැරදි කිරීමට යවන්න.',
    ),
  };

  const titles = {
    explode: t('Separate', 'වෙන් කරන්න'),
    offset: t('Offset', 'වෙනස'),
    predict: t('Diagonal', 'විකර්ණය'),
    shift: t('Shift', 'විස්ථාපනය'),
  };
  function slider(id) {
    const [min, max, step] = ranges[id];
    return `<label>${titles[id]}<input type="range" name="${id}" min="${min}" max="${max}" step="${step}"><output></output></label>`;
  }
  const sides = ['L', 'R'];
  function plan(f) {
    const { match, spread, measure, gap, shift, run } = f;
    const separation = spread * 48;
    const drawings = match
      ? [-1, 1]
          .map(
            (side, i) => `<g transform="translate(${side * 57} ${i ? s.offset : 0})">
 <rect x="-23" width="46" height="300" rx="4" fill="#d9e4e5"/>
 <path d="M-23 0H23" stroke="#ffb339" stroke-width="7"/>
 ${centres.map((y) => `<circle cy="${y}" r="11" fill="#122632" stroke="#a97432" stroke-width="3"/>`).join('')}
 <text y="340">${sides[i]}</text></g>`,
          )
          .join('') +
        centres
          .map(
            (y) =>
              `<path d="M-140 ${y}h280" stroke="#ffbd55" stroke-dasharray="6 4" stroke-width="2"/>`,
          )
          .join('')
      : [-1, 1]
          .map((side, i) => {
            const x = side * (200 + separation);
            return `<path d="M${x} 0l${shift} ${run}" stroke="#3daeac" stroke-width="30"/>
 ${gap ? `<g ${s.stage === 'plane' ? 'data-rack="face' + i + '"' : ''}><rect x="${x - 32}" y="${i ? -21 : -40}" width="64" height="51" rx="5" fill="${s.checked[i] ? (i ? '#ff954c' : '#73e9be') : '#ffbf4a'}"/><text x="${x}" y="${i ? 12 : -7}" fill="#15333d">${sides[i]}</text></g>` : ''}`;
          })
          .join('') +
        centres
          .map((v, i) => {
            const y = (v * run) / 300,
              x = (v * shift) / 300,
              empty = s.stage === 'rods' && !s.rods[i];
            return `<g transform="translate(${x} ${y})" ${s.stage === 'rods' ? 'data-rack="rod' + i + '"' : ''}>
 <path d="M-200 0H200" stroke="${empty ? '#ffbf4a' : '#d1e2e5'}" stroke-width="${empty ? 5 : 15}" ${empty ? 'stroke-dasharray="9 6"' : ''}/>
 ${s.stage === 'rods' ? `<circle r="22" fill="${empty ? '#ffbf4a' : '#73e9be'}"/><text y="7" fill="#173543">${i + 1}</text>` : ''}</g>`;
          })
          .join('') +
        (measure
          ? `<path d="M200 0L${-200 + shift} ${run}" stroke="#ff994f" stroke-width="4"/>
 <path d="M-200 0L${200 + shift} ${run}" stroke="#66f8c7" stroke-width="4"/>
 <text x="200" y="-21" fill="#ff994f">A</text><text x="-200" y="-21" fill="#66f8c7">B</text>
 <text y="341">400 mm</text><text transform="translate(-250 150) rotate(-90)">300 mm</text>`
          : '');
    $('.rackChart').innerHTML =
      `<svg viewBox="-295 -72 590 456" fill="#e6fcff" role="img" aria-label="${guide[s.stage][0]}">${match || gap ? `<rect x="-244" y="${gap ? -55 : -12}" width="488" height="${gap ? 15 : 12}" fill="#c6d4d8"/>` : ''}${drawings}</svg>`;
  }
  function gauge([a, b]) {
    // One scale makes the difference visible even on narrow screens.
    const x = (n) => 160 + (n - 500) * 8;
    return `<svg class="rackGauge" role="img" aria-label="A ${a} mm, B ${b} mm" viewBox="0 0 320 76">
 <path stroke="#6d868c" d="M32 18H288 M32 44H288"/>
 <path stroke="white" stroke-dasharray="3 2" d="M160 4V54"/>
 <g fill="#dbecef" text-anchor="middle" font-size="12"><text x="160" y="69">500 mm</text><text x="16" y="22">A</text><text x="16" y="48">B</text></g>
 <g stroke-width="3"><path stroke="#ff994f" d="M160 18H${x(a)}"/><path stroke="#66f8c7" d="M160 44H${x(b)}"/></g>
 <circle cx="${x(a)}" cy="18" r="6" fill="#ff994f"/><circle cx="${x(b)}" cy="44" r="6" fill="#66f8c7"/>
 </svg>`;
  }
  function sync() {
    const k = s.stage,
      f = layout(s),
      count = s.rods.filter(Boolean).length;
    const slider = $('input[type=range]');
    if (slider) {
      const id = slider.name;
      slider.value = s[id];
      slider.nextElementSibling.textContent = s[id] + (id === 'explode' ? '%' : ' mm');
    }
    if (k === 'rods') s.rods.forEach((v, i) => btn('rod' + i).setAttribute('aria-pressed', v));
    if (k === 'plane') {
      s.checked.forEach((v, i) => btn('face' + i).setAttribute('aria-pressed', v));
      btn('check').disabled = !s.checked.every(Boolean);
    }
    $('.mtState').textContent = guide[k][0];
    const read = $('.rmRead');
    read.classList.toggle('rackMeasures', k === 'trial' || k === 'square');
    read.innerHTML = f.match
      ? item('L', '0 mm') + item('R', s.offset + ' mm')
      : k === 'rods'
        ? item(t('Brackets', 'ආධාරක'), '2 / 2') + item(t('Rods', 'දඬු'), count + ' / 3')
        : k === 'square' || k === 'trial'
          ? item('A', f.diagonals[0] + ' mm') +
            item('B', f.diagonals[1] + ' mm') +
            item(t('Angle', 'කෝණය'), f.angle.toFixed(1) + '°')
          : f.gap
            ? item('L', s.checked[0] ? t('Flush', 'හිඩැස් නැත') : '—') +
              item('R', s.checked[1] ? t('Gap', 'හිඩැසක්') : '—')
            : item(t('Width', 'පළල'), '400 mm') + item(t('Depth', 'ගැඹුර'), '300 mm');
    if ($('.rackGauge')) $('.rackGauge').outerHTML = gauge(f.diagonals);
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      wrong[s.note] ||
      {
        demo: saveScore ? tr(job.example) : preview,
        datum: tr(a[0].hint),
        rods: tr(a[1].hint),
        predict: tr(a[2].hint),
        trial: tr(a[3].hint),
        square: t(
          'The side lengths stay fixed. Watch the difference between A and B.',
          'පැති දිග වෙනස් නොවේ. A හා B අතර වෙනස බලන්න.',
        ),
        plane: t('The gap is enlarged for visibility.', 'පැහැදිලිව පෙනීමට හිඩැස විශාල කර ඇත.'),
        won: saveScore && storage?.() ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.') : preview,
      }[k] ||
      '';
    if (view === 'screen') plan(f);
    else model.update();
  }
  function render() {
    const k = s.stage;
    const badge =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + 1 + ' / ' + steps.length;
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${guide[k][0]}</h3><p>${guide[k][1]}</p>`;
    const choices = (i) => [1, 0, 2].map((j) => button('ans' + j, tr(a[i].options[j]))).join('');
    $('.scControls').innerHTML = sliderKeys[k]
      ? slider(sliderKeys[k]) +
        (k === 'square'
          ? gauge(layout(s).diagonals) + row(button('minus', '− 1 mm') + button('plus', '+ 1 mm'))
          : '')
      : {
          datum: choices(0),
          trial: gauge(layout(s).diagonals) + choices(3),
          rods: row(
            s.rods.map((_, i) => b('rod' + i, t('Rod ', 'දණ්ඩ ') + (i + 1), 'scTrigger')).join(''),
          ),
          plane: row(
            sides
              .map((name, i) => b('face' + i, t('Check ', 'බලන්න ') + name, 'scTrigger'))
              .join(''),
          ),
          inspect:
            button('result0', t('Accept the rack', 'රාක්කය පිළිගන්න')) +
            button(
              'result1',
              t('Record the gap and return for correction', 'හිඩැස සටහන් කර නිවැරදි කිරීමට යවන්න'),
            ) +
            button('result2', t('Remove the centre rod', 'මැද දණ්ඩ ඉවත් කරන්න')),
        }[k] || '';
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : ['match', 'rods', 'predict', 'square', 'plane'].includes(k)
            ? b('check', t('Check', 'පරීක්ෂා කරන්න') + ' →', 'mtMain')
            : '';
    sync();
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) {
      show(k);
      sync();
      return;
    }
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    if (s.stage === 'square' && (k === 'minus' || k === 'plus'))
      rackAction(s, 'shift', s.shift + (k === 'plus' ? 1 : -1));
    else rackAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') show('home');
      else if (view !== 'screen') show(['rods', 'won'].includes(s.stage) ? 'home' : 'top');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (s.note) $('.mtNotice').scrollIntoView({ block: 'nearest' });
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
    const k = e.target.closest('[data-rack]')?.dataset.rack;
    if (k) act(k);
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
