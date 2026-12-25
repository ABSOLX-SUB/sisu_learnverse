import { pulleyView } from './pulley-view.js';
import {
  job,
  newPulley,
  steps,
  layout,
  ranges,
  sliderKeys,
  stroke,
  freePlay,
  wheel,
  washer,
  gap,
  pulleyAction,
} from './pulley-state.js';
import './pulley.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openPulley({ t, saveScore, storage, locked, back }) {
  const s = newPulley(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Pulley assembly', 'කප්පිය එකලස් කිරීම');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-pulley="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab pulleyLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 8.5.2</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="pulleyChart"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('detail', t('Detail', 'විස්තර'))}${b('screen', t('Plan', 'සැලැස්ම'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('MANUFACTURING', 'නිෂ්පාදන තාක්ෂණය') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Fixed pulley', 'ස්ථිර කප්පිය')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation only · Grade 12 · p. 41', 'ආකෘතියක් පමණි · 12 ශ්‍රේණිය · පි. 41')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('button[data-pulley="' + k + '"]');
  const model = pulleyView(stage, act, s);
  const views = ['home', 'top', 'detail', 'screen'];
  let view;
  const preview = locked
    ? t('Finish 8.5.1 to save stars here.', 'මෙහි තරු සුරැකීමට 8.5.1 නිම කරන්න.')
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
      t('Follow the cord', 'ලණුවේ චලනය බලන්න'),
      t(
        'Drag the orange end B or use the slider. Watch end A and the orange mark on the wheel. Separate the parts to see the axle.',
        'තැඹිලි B අග අදින්න හෝ පාලකය ගෙනයන්න. A අග හා රෝදයේ තැඹිලි ලකුණ බලන්න. අක්ෂය බැලීමට කොටස් වෙන් කරන්න.',
      ),
    ],
    bore: [t('Find the centre pin', 'මැද ඇණය සොයන්න'), tr(a[0].prompt)],
    washers: [t('Fit both washers', 'වොෂර් දෙක සවි කරන්න'), tr(a[1].prompt)],
    measure: [
      t('Read the dimensions', 'මිනුම් කියවන්න'),
      t(
        'Check the wheel width and the gap between the inner faces of the two plates. Each washer is 0.4 mm thick.',
        'රෝදයේ පළල හා පැති තහඩු දෙකේ ඇතුළු මුහුණු අතර පරතරය මනින්න. වොෂරයක ඝනකම 0.4 mm යි.',
      ),
    ],
    play: [t('Calculate free play', 'නිදහස් ඉඩ සොයන්න'), tr(a[2].prompt)],
    axle: [
      t('Slide the axle in', 'අක්ෂය ඇතුළු කරන්න'),
      t(
        'Guide the axle through both plates, washers and wheel. Seat it fully, then secure the model.',
        'තහඩු දෙක, වොෂර් සහ රෝදය හරහා අක්ෂය ඇතුළු කරන්න. එය සම්පූර්ණයෙන්ම ඇතුළු කර සවි කරන්න.',
      ),
    ],
    spin: [
      t('Test the spacing', 'පරතරය පරීක්ෂා කරන්න'),
      t(
        'The plates are too close. Restore the specified free play, then tap the wheel or press Turn to test it.',
        'තහඩු ළං වී ඇත. නියමිත නිදහස් ඉඩ නැවත සකසා රෝදය හෝ කරකවන්න බොත්තම තෝරන්න.',
      ),
    ],
    pull: [
      t('Trace the movement', 'චලනය බලන්න'),
      t(
        'The loose cord sits in the groove. Pull end B down 30 mm. How far does end A travel in the opposite direction?',
        'ලණුව රෝදයේ කට්ටේ ඇත. B අග 30 mm පහළට අදින්න. A අග විරුද්ධ දිශාවට යන දුර කීයද?',
      ),
    ],
    ideal: [t('Explain the result', 'ප්‍රතිඵලය පැහැදිලි කරන්න'), tr(a[3].prompt)],
    won: [
      t('Pulley verified', 'කප්පිය පරීක්ෂා කළා'),
      t(
        'The wheel turned with 0.2 mm free play. Pulling B down 30 mm moved A up 30 mm. An ideal fixed pulley changes the force direction with a mechanical advantage of 1.',
        'නිදහස් ඉඩ 0.2 mm සමඟ රෝදය හැරුණි. B අග 30 mm පහළට ඇදූ විට A අග 30 mm ඉහළට ගියේය. පරිපූර්ණ ස්ථිර කප්පිය බලයේ දිශාව වෙනස් කරයි. යාන්ත්‍ර වාසිය 1 යි.',
      ),
    ],
  };
  const wrong = {
    bore: tr(a[0].reason),
    washers: tr(a[1].reason),
    play: tr(a[2].reason),
    ideal: tr(a[3].reason),
    tight: t(
      'The gap is too narrow for the 0.2 mm target. The wheel and washers use 12.8 mm. Set the plates 13 mm apart.',
      'නිදහස් ඉඩ 0.2 mm ට අඩුයි. රෝදය හා වොෂර් සඳහා 12.8 mm අවශ්‍යයි. තහඩු පරතරය 13 mm කරන්න.',
    ),
    loose: t(
      'There is extra sideways movement. Reduce the gap to 13 mm so the wheel has 0.2 mm of play.',
      'පැත්තට චලනය වැඩියි. නිදහස් ඉඩ 0.2 mm වීමට පරතරය 13 mm කරන්න.',
    ),
  };
  const names = {
    pull: t('Pull B', 'B අදින්න'),
    play: t('Free play', 'නිදහස් ඉඩ'),
    insert: t('Insert', 'ඇතුළු කිරීම'),
    gap: t('Plate gap', 'පරතරය'),
  };
  const units = (v) => Number(v.toFixed(2)) + ' mm';
  function slider(id) {
    const [min, max, step] = ranges[id];
    return `<label>${names[id]}<input type="range" name="${id}" min="${min}" max="${max}" step="${step}"><output></output></label>`;
  }
  const hint = {
    bore: tr(a[0].hint),
    washers: tr(a[1].hint),
    play: tr(a[2].hint),
    axle: t('The axle stays fixed as the wheel turns.', 'රෝදය හැරෙන විට අක්ෂය ස්ථිරව පවතී.'),
    ideal: tr(a[3].hint),
  };
  function diagram(f) {
    const reveal = s.read[0] || s.stage !== 'measure',
      showGap = s.read[1] || s.stage !== 'measure';
    const extra = freePlay(f.gap) * 20 - 4;
    return `<svg class="plDiagram" viewBox="0 0 320 94" fill="#e8f5fc" aria-hidden="true">
 <rect x="${54 - extra}" y="17" width="16" height="63" fill="#309a9c" rx="2"/><rect x="${250 + extra}" y="17" width="16" height="63" fill="#309a9c" rx="2"/>
 <rect x="82" y="22" width="156" height="49" rx="6" fill="#e2a34d"/><rect x="74" y="30" width="8" height="33" fill="#eef8ff"/><rect x="238" y="30" width="8" height="33" fill="#eef8ff"/>
 <path stroke="#ebf7f9" d="M82 14V8H238V14 M${70 - extra} 78V85H${250 + extra}V78" fill="none"/>
 <text x="160" y="51" fill="#162733">${reveal ? units(wheel) : '?'}</text>
 <rect x="120" y="74" width="80" height="20" fill="#19313b"/>
 <text x="160" y="89">${showGap ? units(f.gap) : '?'}</text>
 <text x="29" y="50">0.4</text><text x="291" y="50">0.4</text></svg>`;
  }
  function plan(f) {
    const moved = s.pull * 2;
    const showWheel = f.cord || s.stage === 'spin';
    const installed = (i) => s.stage !== 'bore' && (s.stage !== 'washers' || s.washers[i]);
    const separation = f.open ? 63 : 0;
    const axleY = f.open ? -183 : -(100 - f.insert) * 1.4;
    $('.pulleyChart').innerHTML =
      `<svg role="img" aria-label="${guide[s.stage][0]}" viewBox="${showWheel ? '-220 -206 440 416' : '-240 -248 480 460'}">
 ${
   showWheel
     ? `<g transform="translate(0 -65)">
 <g transform="rotate(${(f.angle * 180) / Math.PI})"><circle r="113" fill="#da973e" stroke="#f4c575" stroke-width="5"/>
 ${Array.from({ length: 6 }, (_, i) => `<circle transform="rotate(${i * 60})" cy="-66" r="19" fill="#143540"/>`).join('')}
 <rect x="-6" y="-111" width="12" height="25" fill="#ee4213"/></g>
 <rect x="-22" y="-18" width="44" height="160" rx="15" fill="#249296"/><circle r="17" stroke="#e1eaf2" stroke-width="7" fill="#132e39"/>
 ${
   f.cord
     ? `<path d="M-120 ${170 - moved}V0A120 120 0 0 1 120 0V${170 + moved}" stroke="#ead8ac" stroke-width="8" fill="none"/>
 ${[-1, 1].map((side, i) => `<g transform="translate(${side * 120} ${170 + side * moved})"><rect x="-32" y="-15" width="64" height="30" rx="8" fill="${i ? '#ff793f' : '#57f1bd'}"/><text y="6" fill="#11313f">${i ? 'B' : 'A'}</text></g>`).join('')}`
     : ''
 }</g>`
     : `<g transform="translate(0 ${f.open ? 30 : 0})">
 <path d="M0 -171V150" stroke="#67d4ba" stroke-dasharray="6 6"/>
 ${[-1, 1]
   .map(
     (
       sign,
       i,
     ) => `<rect x="-99" y="${sign * (51 + separation) - 8}" width="198" height="16" fill="#369999" rx="4"/>
 <rect x="-41" y="${sign * (37 + separation * 0.51) - 4}" width="82" height="8" rx="2" fill="${installed(1 - i) ? '#e8f1f9' : 'none'}" stroke="#ffd953" stroke-dasharray="5 3"/>`,
   )
   .join('')}
 <path d="M-123 -32H123L108 0L123 32H-123L-108 0Z" fill="#df9c42"/>
 <rect x="-10" y="-32" width="20" height="64" fill="#173946"/>
 <g transform="translate(0 ${axleY})"><rect x="-7" y="-63" width="14" height="128" fill="#c4dae2"/><rect x="-17" y="-69" width="34" height="14" fill="#e3aa5d"/></g>
 </g>`
 }</svg>`;
  }
  function sync() {
    const k = s.stage,
      f = layout(s);
    const input = $('input[type=range]');
    if (input) {
      input.parentElement.style.display = s.separate ? 'none' : '';
      input.value = s[input.name];
      input.disabled = s.separate;
      input.nextElementSibling.textContent =
        input.name === 'insert' ? s.insert + '%' : units(s[input.name]);
    }
    if (k === 'demo')
      btn('explode').textContent = s.separate
        ? t('Assemble', 'එකලස් කරන්න')
        : t('Separate parts', 'කොටස් වෙන් කරන්න');
    if (k === 'washers')
      s.washers.forEach((on, i) => btn('washer' + i).setAttribute('aria-pressed', on));
    if (k === 'measure')
      s.read.forEach((on, i) => btn('read' + i).setAttribute('aria-pressed', on));
    if (k === 'measure') btn('check').disabled = !s.read.every(Boolean);
    if (k === 'axle') btn('check').disabled = s.insert !== 100;
    if (k === 'spin') {
      btn('check').disabled = !s.turned;
      btn('turn').disabled = s.turned;
    }
    if (k === 'pull') btn('check').disabled = s.pull !== stroke;
    $('.mtState').textContent = s.separate ? t('Parts', 'කොටස්') : guide[k][0];
    if (k === 'demo')
      $('.mtGuide p').textContent = s.separate
        ? t(
            'Follow the green line from the axle through the plates, both washers and the wheel.',
            'අක්ෂයේ සිට තහඩු, වොෂර් දෙක හා රෝදය හරහා යන කොළ රේඛාව බලන්න.',
          )
        : guide.demo[1];
    $('.rmRead').innerHTML = f.cord
      ? item('A ↑', units(s.pull)) + item('B ↓', units(s.pull))
      : k === 'washers'
        ? item(t('Washers', 'වොෂර්'), s.washers.filter(Boolean).length + ' / 2') +
          item(t('Each', 'එකක්'), units(washer))
        : k === 'spin'
          ? item(names.gap, units(s.gap)) + item(names.play, units(freePlay(s.gap)))
          : k === 'axle'
            ? item(names.insert, s.insert + '%') + item(names.play, units(s.play))
            : item(t('Wheel', 'රෝදය'), k === 'measure' && !s.read[0] ? '—' : units(wheel)) +
              item(names.gap, k === 'measure' && !s.read[1] ? '—' : units(gap));
    if ($('.plDiagram')) $('.plDiagram').outerHTML = diagram(f);
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      wrong[s.note] ||
      hint[k] ||
      {
        demo: saveScore
          ? t('Use the cord without a suspended load.', 'බරක් නොඑල්ලා ලණුව භාවිත කරන්න.')
          : preview,
        measure: s.read.every(Boolean) ? tr(job.example) : '',
        spin: s.turned
          ? t(
              'Free rotation verified. The axle stayed still.',
              'රෝදය නිදහසේ හැරුණි. අක්ෂය නිශ්චලව පැවතුණි.',
            )
          : t('Target free play · 0.2 mm', 'අවශ්‍ය නිදහස් ඉඩ · 0.2 mm'),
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
    const choices = (id, order) =>
      order.map((i) => button('ans' + i, tr(a[id].options[i]))).join('');
    const pair = (key, labels) => row(labels.map((v, i) => b(key + i, v, 'scTrigger')).join(''));
    $('.scControls').innerHTML =
      (sliderKeys[k] ? slider(sliderKeys[k]) : '') +
      ({
        demo: button('explode', ''),
        bore: choices(0, [1, 0, 2]),
        washers: pair('washer', [t('Lower', 'පහළ'), t('Upper', 'ඉහළ')]),
        measure:
          pair('read', [t('Measure wheel', 'රෝදය මනින්න'), t('Measure gap', 'පරතරය මනින්න')]) +
          diagram(layout(s)),
        play: diagram(layout(s)),
        spin: diagram(layout(s)) + button('turn', t('Turn the wheel', 'රෝදය කරකවන්න')),
        ideal: choices(3, [2, 1, 0]),
      }[k] || '');
    const label = {
      axle: t('Secure axle', 'අක්ෂය සවි කරන්න'),
      measure: t('Calculate', 'ගණනය කරන්න'),
      spin: t('Fit loose cord', 'ලණුව යොදන්න'),
      pull: t('Explain', 'පැහැදිලි කරන්න'),
    };
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : ['bore', 'ideal'].includes(k)
            ? ''
            : b('check', (label[k] || t('Check', 'පරීක්ෂා කරන්න')) + ' →', 'mtMain');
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
    pulleyAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') show('home');
      else if (view !== 'screen')
        show(['spin', 'pull', 'ideal'].includes(s.stage) ? 'top' : 'home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else if (k === 'explode' && view !== 'screen') {
      show('home');
      sync();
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
    const k = e.target.closest('button')?.dataset.pulley;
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
