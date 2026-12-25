import { openerView } from './opener-view.js';
import { job, newOpener, steps, contours, marks, layout, openerAction } from './opener-state.js';
import './opener.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openOpener({ t, saveScore, storage, back }) {
  const s = newOpener(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Sheet metal workshop', 'තහඩු වැඩපොළ');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-opener="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab openerLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 8.3.1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="openerChart"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('detail', t('Head', 'හිස'))}${b('screen', t('Plan', 'සැලැස්ම'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('MANUFACTURING', 'නිෂ්පාදන තාක්ෂණය') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Bottle opener', 'මූඩි විවෘතකරණය')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation only · Grade 12 · p. 38', 'ආකෘතියක් පමණි · 12 ශ්‍රේණිය · පි. 38')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('[data-opener="' + k + '"]');
  const model = openerView(stage, act, s);
  const views = ['home', 'top', 'detail', 'screen'];
  let view;
  const preview = t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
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
      model.view(view);
      model.update();
    }
  }

  const tr = (text) => t(...text.split(' / '));

  const a = job.actions;
  const guide = {
    demo: [
      t('From sheet to tool', 'තහඩුවෙන් මෙවලමක්'),
      t(
        'Compare the blank, the marked outline and the finished opener. Then make one and check it against a loose cap.',
        'තහඩුව, ලකුණු කළ හැඩය සහ නිමි මෙවලම සසඳන්න. ඔබේ මෙවලම සාදා මූඩියකට ගළපා බලන්න.',
      ),
    ],
    datum: [t('Choose two edges', 'දාර දෙකක් තෝරන්න'), tr(a[0].prompt)],
    margin: [t('Centre the template', 'අච්චුව මැදට ගන්න'), tr(a[1].prompt)],
    pins: [t('Locate the centres', 'කේන්ද්‍ර සොයන්න'), tr(a[2].prompt)],
    waste: [
      t('Separate the waste', 'අපද්‍රව්‍ය වෙන් කරන්න'),
      t(
        'Which area should be removed to leave the opener? Select it on the sheet or below.',
        'විවරකය ඉතිරි වීමට ඉවත් කළ යුතු කොටස තහඩුවෙන් හෝ පහතින් තෝරන්න.',
      ),
    ],
    fit: [
      t('Check the opening', 'විවරය පරීක්ෂා කරන්න'),
      t(
        'Select the red cap to check the opening. Look along the handle for a raised metal edge.',
        'විවරය බැලීමට රතු මූඩිය තෝරන්න. මිටේ දාරයේ නෙරා ඇති ලෝහ කොටස සොයන්න.',
      ),
    ],
    inspect: [t('Inspect the edge', 'දාරය බලන්න'), tr(a[3].prompt)],
    finish: [
      t('Smooth the edge', 'දාරය සුමට කරන්න'),
      t(
        'Move the file along the highlighted strip until the last burr disappears. Then check the edge again.',
        'උද්දීපනය කළ දාරයේ රළු කොටස ඉවත් වන තුරු පීර ගෙන යන්න. නැවත දාරය බලන්න.',
      ),
    ],
    lever: [
      t('Test the lever', 'ලීවරය පරීක්ෂා කරන්න'),
      t(
        'P is the pivot. With the same perpendicular force, which point gives a larger turning moment?',
        'P යනු ධරයයි. එකම ලම්බ බලය යෙදූ විට වැඩි බල ඝූර්ණයක් ලැබෙන්නේ කුමන ස්ථානයේද?',
      ),
    ],
    won: [
      t('Inspection passed', 'පරීක්ෂාව සමත්'),
      t(
        'The opening fits and the edge is smooth. At 45 mm, the same force gives 45 ÷ 20 = 2.25 times the turning moment.',
        'විවරය ගැළපෙන අතර දාරය සුමටයි. 45 mm දී එම බලයෙන්ම බල ඝූර්ණය 45 ÷ 20 = 2.25 ගුණයක් වේ.',
      ),
    ],
  };
  const wrong = {
    datum: tr(a[0].reason),
    margin: tr(a[1].reason),
    pins: tr(a[2].reason),
    inspect: tr(a[3].reason),
    waste: t(
      'Keep the solid handle. The diagonal lines mark the offcuts and the two openings.',
      'මිට ඉතිරි කරන්න. ඇල ඉරිවලින් දැක්වෙන්නේ ඉවත් කරන කොටස් හා විවර දෙකයි.',
    ),
    lever: t(
      'Moment = force × perpendicular distance. At 45 mm the force acts farther from P.',
      'බල ඝූර්ණය = බලය × ලම්බ දුර. 45 mm ස්ථානය P සිට වඩා දුරින් ඇත.',
    ),
  };
  const tabs = ['stock', 'template', 'tool'];
  const labels = [t('Blank', 'තහඩුව'), t('Template', 'අච්චුව'), t('Opener', 'විවරකය')];
  const sides = ['A', 'B', 'C', 'D'];
  const path = contours
    .map((points) => 'M' + points.map((p) => p.map((x) => x.toFixed(2)).join(',')).join('L') + 'Z')
    .join('');
  function plan() {
    const { tool, template, offset, fitted, burr } = layout(s),
      k = s.stage;
    const dot = (x, y, label, active = false) =>
      `<circle cx="${x}" cy="${y}" r="4.35" fill="${active ? '#63edc1' : '#ffbf4a'}"/><text x="${x}" y="${y + 1.6}" fill="#142d39">${label}</text>`;
    const cap = (x, y) =>
      `<circle cx="${x}" cy="${y}" r="13" stroke="#fd937c" stroke-dasharray="2 2" fill="#b33729"/><text x="${x}" y="${y + 2}" fill="white">S</text>`;
    $('.openerChart').innerHTML =
      `<svg viewBox="-72 -42 144 84" role="img" aria-label="${guide[k][0]}">
 <defs><pattern id="openerHatch" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M0 3L3 0" stroke="#fcaa65" stroke-width="1"/></pattern></defs>
 ${tool ? '' : `<rect x="-51" y="-26" width="102" height="52" stroke="white" fill="${template ? 'url(#openerHatch)' : '#b8cbd1'}"/>`}
 ${tool || template ? `<path d="${path}" transform="translate(0 ${offset})" fill-rule="evenodd" fill="#c6d8de" stroke="#5fe8d9" stroke-width=".5"/>` : ''}
 ${
   k === 'datum' || k === 'margin'
     ? [
         [0, -29],
         [54, 0],
         [0, 29],
         [-54, 0],
       ]
         .map(([x, y], i) =>
           k === 'margin' && i % 2 ? '' : dot(x, y, sides[i], s.edges.includes('edge' + i)),
         )
         .join('')
     : ''
 }
 ${k === 'pins' ? marks.map((x, i) => dot(x, 0, s.pins.includes('pin' + i) ? '✓' : '+', s.pins.includes('pin' + i))).join('') : ''}
 ${fitted ? cap(-25, 0) : k === 'fit' ? cap(-55, 25) : ''}
 ${burr ? `<path d="M${4 + (24 * s.travel) / 100} 10H28" stroke="#ff8d32" stroke-width="2"/>` : ''}
 ${k === 'finish' && s.travel < 100 ? `<rect x="${0.5 + (24 * s.travel) / 100}" y="10" width="7" height="27" fill="#8899a6" stroke="white"/>` : ''}
 ${k === 'lever' ? dot(-11, 0, 'P', true) + dot(9, 0, 20) + dot(34, 0, 45) : ''}
 <text y="-36" fill="white">${tool ? 100 : 102} mm</text>
 </svg>`;
  }
  function sync() {
    const k = s.stage;
    const slider = $('input[type=range]');
    if (slider) {
      slider.value = s[slider.name];
      slider.nextElementSibling.textContent = slider.value + (k === 'margin' ? ' mm' : '%');
    }
    const current = k === 'demo' ? [s.preview] : k === 'datum' ? s.edges : s.pins;
    d.querySelectorAll('.scTrigger').forEach((el) =>
      el.setAttribute('aria-pressed', current.includes(el.dataset.opener)),
    );
    if (k === 'finish') btn('check').disabled = s.travel < 100;
    $('.mtState').textContent = k === 'demo' ? labels[tabs.indexOf(s.preview)] : guide[k][0];
    $('.rmRead').innerHTML =
      k === 'margin'
        ? item('A', s.margin + ' mm') + item('C', 2 - s.margin + ' mm')
        : k === 'datum'
          ? item(t('Edges', 'දාර'), s.edges.map((e) => sides[e[4]]).join(' + ') || '—') +
            item(t('Target', 'ඉලක්කය'), '90°')
          : k === 'pins'
            ? item(t('Pins', 'ඇණ'), s.pins.length + ' / 2') + item(t('Spacing', 'පරතරය'), '65 mm')
            : k === 'lever' || k === 'won'
              ? item(t('Force', 'බලය'), '10 N') +
                item('20 mm', '0.20 N·m') +
                item('45 mm', k === 'won' ? '0.45 N·m' : '?')
              : ['fit', 'inspect', 'finish'].includes(k)
                ? item(t('Cap', 'මූඩිය'), k === 'fit' ? 'Ø 26 mm' : '✓') +
                  item(t('Edge', 'දාරය'), k === 'finish' ? s.travel + '%' : t('Burr', 'රළුයි'))
                : item(labels[0], '102 × 52 mm') + item(labels[1], '100 × 50 mm');
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      wrong[s.note] ||
      {
        demo: saveScore ? tr(job.example) : preview,
        datum: tr(a[0].hint),
        margin:
          s.margin > 2
            ? t('The profile extends beyond C.', 'හැඩය C දාරයෙන් පිටතට යයි.')
            : tr(a[1].hint),
        pins: tr(a[2].hint),
        inspect: tr(a[3].hint),
        won: saveScore && storage?.() ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.') : preview,
      }[k] ||
      '';
    if (view === 'screen') plan();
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
    const range = (name, title, max, step) =>
      `<label>${title}<input type="range" name="${name}" min="0" max="${max}" step="${step}"><output></output></label>`;
    $('.scControls').innerHTML =
      {
        demo: row(tabs.map((id, i) => b(id, labels[i], 'scTrigger')).join('')),
        datum: row(sides.map((v, i) => b('edge' + i, v, 'scTrigger')).join('')),
        margin: range('margin', t('Edge A', 'A දාරය'), a[1].max, a[1].step),
        pins: row(
          b('pin0', t('Head', 'හිස'), 'scTrigger') + b('pin1', t('Handle', 'මිට'), 'scTrigger'),
        ),
        waste:
          button('handle', t('Solid handle', 'මිට')) +
          button('scrap', t('Hatched areas', 'ඇල ඉරි ඇති කොටස්')),
        inspect: a[3].options.map((v, i) => button('ans' + i, tr(v))).join(''),
        finish: range('travel', t('File', 'පීර'), 100, 1),
        lever: row(button('near', '20 mm') + button('far', '45 mm')),
      }[k] || '';
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : k === 'fit'
            ? b('cap', t('Fit cap', 'මූඩිය ගළපන්න'), 'mtMain')
            : ['datum', 'margin', 'pins', 'finish'].includes(k)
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
    openerAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') show('home');
      else if (view !== 'screen')
        show(['datum', 'margin', 'pins', 'waste', 'lever'].includes(s.stage) ? 'top' : 'home');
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
    const k = e.target.closest('button')?.dataset.opener;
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
