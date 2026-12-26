import { driverView } from './driver-view.js';
import { job, newDriver, steps, rod, dimensions, ranges, driverAction } from './driver-state.js';
import './driver.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openDriver({ t, saveScore, storage, locked, back }) {
  const s = newDriver(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Forming & fit', 'හැඩගැන්වීම හා ගැළපීම');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-driver="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab driverLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 8.4.1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="driverChart"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළින්'))}${b('detail', t('Detail', 'විස්තර'))}${b('screen', t('Plan', 'සැලැස්ම'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('MANUFACTURING', 'නිෂ්පාදන තාක්ෂණය') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Loop screwdriver', 'ඉස්කුරුප්පු නියන')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation only · Grade 12 · p. 39', 'ආකෘතියක් පමණි · 12 ශ්‍රේණිය · පි. 39')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('[data-driver="' + k + '"]');
  const model = driverView(stage, act, s);
  const views = ['home', 'top', 'detail', 'screen'];
  let view;
  const preview = locked
    ? t('Finish 8.3.1 to save stars here.', 'මෙහි තරු සුරැකීමට 8.3.1 නිම කරන්න.')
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
      t('Try the three tips', 'තුඩු තුන බලන්න'),
      t(
        'Tap a tip on the tray. Watch how its edges meet the slot. Then form a loop handle and test your own model.',
        'බන්දේසියේ තුඩක් තෝරා එහි දාර කට්ටට ගැළපෙන අයුරු බලන්න. ඉන්පසු වළලු මිටක් සාදා ඔබේ ආකෘතිය පරීක්ෂා කරන්න.',
      ),
    ],
    datum: [t('Mark the blank', 'දණ්ඩ ලකුණු කරන්න'), tr(a[0].prompt)],
    form: [
      t('Form the loop', 'වළල්ල සාදන්න'),
      t(
        'Move the bend control to 100%. Follow the free end as it curves back towards the shaft.',
        'නැමුම 100% දක්වා ගෙන යන්න. නිදහස් අග දණ්ඩ දෙසට යළි හැරෙන අයුරු බලන්න.',
      ),
    ],
    size: [
      t('Match the template', 'අච්චුවට ගළපන්න'),
      t(
        'Adjust both outside dimensions until the loop matches the 80 × 40 mm outline.',
        'වළල්ලේ පිටත දිග සහ පළල 80 × 40 mm හැඩයට ගළපන්න.',
      ),
    ],
    compare: [t('Inspect a second loop', 'දෙවන වළල්ල මනින්න'), tr(a[2].prompt)],
    tip: [t('Select the blade', 'තුඩ තෝරන්න'), tr(a[3].prompt)],
    sample: [
      t('Read the test marks', 'පරීක්ෂණ ලකුණු බලන්න'),
      t(
        'A is untreated. B is surface-hardened. The same ball pressed both with equal force. Which surface was harder?',
        'A පිරියම් නොකළ නියැදියකි. B මතුපිට දැඩි කළ නියැදියකි. එකම ගෝලය සමාන බලයකින් තද කළ විට වඩා දෘඪ බව පෙන්වන මතුපිට කුමක්ද?',
      ),
    ],
    seat: [
      t('Seat the blade', 'තුඩ කට්ටට යොදන්න'),
      t(
        'Rotate the blade to line up with the slot, then lower it fully. Changing the angle lifts the blade.',
        'තුඩ කට්ට සමඟ පෙළගස්වා සම්පූර්ණයෙන් පහත් කරන්න. කෝණය වෙනස් කළ විට තුඩ ඉහළට එයි.',
      ),
    ],
    turn: [
      t('Turn the screw', 'ඉස්කුරුප්පුව කරකවන්න'),
      t(
        'Make a quarter turn clockwise. Watch the screw follow the blade from the gold mark to the green mark.',
        'දක්ෂිණාවර්තව වටයකින් හතරෙන් එකක් කරකවන්න. ඉස්කුරුප්පුව රන් ලකුණේ සිට කොළ ලකුණට යන අයුරු බලන්න.',
      ),
    ],
    won: [
      t('Fit verified', 'ගැළපීම තහවුරුයි'),
      t(
        'The parallel faces carried the turn through 90°. The indentation test compared surface hardness alone. It did not measure core toughness.',
        'සමාන්තර මුහුණු හරහා ඉස්කුරුප්පුව 90° ක් හැරුණි. සලකුණු පරීක්ෂණයෙන් සැසඳුවේ මතුපිට දෘඪතාව පමණි. එයින් හරයේ දැඩිබව මැනිය නොහැකියි.',
      ),
    ],
  };
  const wrong = {
    datum: tr(a[0].reason),
    size: t(
      'The longer side must be 80 mm and the shorter side 40 mm. Check both against the dashed outline.',
      'දිග 80 mm හා පළල 40 mm විය යුතුයි. දෙකම කඩ ඉරි සමඟ සසඳන්න.',
    ),
    compare: tr(a[2].reason),
    round: tr(a[3].reason),
    large: t(
      'The wide blade rests on the rim. Choose the parallel blade that enters the slot and touches both walls.',
      'විශාල තුඩ කට්ටේ දාර මත රැඳෙයි. කට්ට තුළට ගොස් දෙපස ස්පර්ශ වන සමාන්තර තුඩ තෝරන්න.',
    ),
    sample: t(
      'B left a smaller dent under the same load. Its surface resisted indentation more than A.',
      'එකම භාරය යටතේ B හි සලකුණ කුඩාය. එහි මතුපිට A ට වඩා එබීමට ඔරොත්තු දෙයි.',
    ),
    blocked: t(
      'The blade hits the rim. Align it at 0° before lowering.',
      'තුඩ දාරයේ ගැටෙයි. පහත් කිරීමට පෙර 0° ට ගළපන්න.',
    ),
    seat: t(
      'Set the angle to 0° and the depth to 100% for full contact.',
      'සම්පූර්ණ ස්පර්ශය සඳහා කෝණය 0° හා ගැඹුර 100% කරන්න.',
    ),
    turn: t(
      'A full turn is 360°. Divide by four to reach the 90° mark.',
      'වටයක් 360° යි. හතරෙන් බෙදූ විට 90° ලැබේ.',
    ),
  };
  const names = [t('Rounded', 'වටකුරු'), t('Parallel', 'සමාන්තර'), t('Oversized', 'විශාල')];
  const units = { length: ' mm', width: ' mm', bend: '%', angle: '°', depth: '%', turn: '°' };
  const titles = {
    length: t('Length', 'දිග'),
    width: t('Width', 'පළල'),
    bend: t('Bend', 'නැමුම'),
    angle: t('Angle', 'කෝණය'),
    depth: t('Depth', 'ගැඹුර'),
    turn: t('Turn', 'හැරීම'),
  };
  const slider = (id) =>
    `<label>${titles[id]}<input type="range" name="${id}" min="${ranges[id][0]}" max="${ranges[id][1]}" step="1"><output></output></label>`;
  function contact() {
    const path = ['M-15 0V39Q-15 72 0 72Q15 72 15 39V0', 'M-15 0V72H15V0', 'M-26 0V31H26V0'][s.tip];
    return `<svg class="drFit" viewBox="0 0 310 94" aria-hidden="true">
 <path d="M20 32H74V73H106V32H160V85H20Z" fill="#ce9651"/>
 <path d="M20 32H74V73H106V32H160" stroke="#ffe2a0" stroke-width="2" fill="none"/>
 <path transform="translate(90 0)" d="${path}" fill="#c4d0d9" stroke="#f1f7fb" stroke-width="1.5"/>
 <path d="${['M74 35V43M106 35V43', 'M74 34V71M106 34V71', 'M65 32H74M106 32H115'][s.tip]}" stroke="${s.tip === 1 ? '#4ffac6' : '#ff6b42'}" stroke-width="4"/>
 <text x="177" y="40">0${1 + s.tip}</text><text x="177" y="63">${names[s.tip]}</text></svg>`;
  }
  function plan() {
    const k = s.stage,
      dims = dimensions(s),
      { path, shaft } = rod(...dims);
    const pathD = [[shaft, 0], ...path].map((p) => p.map((v) => v.toFixed(2)).join(',')).join(' ');
    const rotating = ['seat', 'turn', 'won'].includes(k);
    const y = k === 'form' || k === 'datum' ? -21 : 0;
    const offset = y ? 0 : -43;
    const bladeY = 30 - 0.41 * s.depth;
    $('.driverChart').innerHTML =
      `<svg viewBox="-180 -85 360 170" role="img" aria-label="${guide[k][0]}" style="font-size:12px" fill="#e0f5ff">
 ${
   rotating
     ? `<g transform="translate(-68 4)">
 <circle r="57" fill="#c89649" stroke="#fff1bf" stroke-width="2"/>
 <rect x="-12" y="-56" width="24" height="112" fill="#172f39" transform="rotate(${s.turn})"/>
 <rect x="-10" y="-38" width="20" height="76" fill="#dbe6ed" transform="rotate(${s.turn + s.angle})"/>
 <text y="-65">0°</text><text x="76" y="4">90°</text></g>
 <g transform="translate(102 0)"><path d="M-50 4H-14V40H14V4H50V50H-50Z" fill="#d7a151"/>
 <rect x="-13" y="${-52 - bladeY}" width="26" height="82" fill="#dbe6ed"/></g>`
     : k === 'sample'
       ? ['A', 'B']
           .map(
             (id, i) =>
               `<g transform="translate(${i ? 84 : -84} 0)"><rect x="-73" y="-46" width="146" height="92" fill="#becbd4" rx="6"/><circle cy="-9" r="${i ? 12 : 24}" fill="#435863"/><text y="33" fill="#123">${id} · ${i ? '0.4' : '0.8'} mm</text></g>`,
           )
           .join('')
       : `<g transform="translate(${offset} ${y})">
 ${y ? '' : '<rect x="-77" y="-20" width="80" height="40" fill="none" stroke="#ffb94c" stroke-dasharray="4 2"/>'}
 <polyline points="${pathD}" stroke="#dfebee" fill="none" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
 </g><text y="-53">${y ? 'Ø 6 × 320 mm' : dims[0] + ' × ' + dims[1] + ' mm'}</text>
 ${y ? '' : '<text y="55" fill="#ffcf70">80 × 40 mm</text>'}`
 }
 </svg>`;
  }
  function sync() {
    const k = s.stage,
      [l, w] = dimensions(s);
    d.querySelectorAll('input[type=range]').forEach((input) => {
      const id = input.name;
      input.value = s[id];
      input.nextElementSibling.textContent = s[id] + units[id];
    });
    if (k === 'form') btn('check').disabled = s.bend < 100;
    if ($('.drFit')) {
      $('.drFit').outerHTML = contact();
      names.forEach((_, i) => btn('tip' + i).setAttribute('aria-pressed', s.tip === i));
    }
    $('.mtState').textContent = guide[k][0];
    $('.rmRead').innerHTML = ['datum', 'form'].includes(k)
      ? item(t('Blank', 'දණ්ඩ'), '320 mm') + item(t('Diameter', 'විෂ්කම්භය'), '6 mm')
      : k === 'sample'
        ? item('A', '0.8 mm') + item('B', '0.4 mm')
        : k === 'seat'
          ? item(titles.angle, s.angle + '°') + item(titles.depth, s.depth + '%')
          : k === 'turn' || k === 'won'
            ? item(t('Blade', 'තුඩ'), s.turn + '°') + item(t('Screw', 'ඉස්කුරුප්පුව'), s.turn + '°')
            : item(t('Template', 'අච්චුව'), '80 × 40 mm') +
              item(t('Loop', 'වළල්ල'), l + ' × ' + w + ' mm');
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      wrong[s.note] ||
      {
        demo: saveScore
          ? t('Select a tip to compare its contact area.', 'ස්පර්ශ වර්ගඵලය සැසඳීමට තුඩක් තෝරන්න.')
          : preview,
        datum: tr(a[0].hint),
        compare: tr(a[2].hint),
        tip: tr(a[3].hint),
        sample: t(
          'Illustrative dent diameters, shown enlarged.',
          'නිදසුන් ලෙස දුන් සලකුණු විෂ්කම්භ විශාල කර පෙන්වා ඇත.',
        ),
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
    const options = (i) => [1, 0, 2].map((j) => button('ans' + j, tr(a[i].options[j]))).join('');
    const tips =
      row(names.map((v, i) => b('tip' + i, '0' + (i + 1) + ' · ' + v, 'scTrigger')).join('')) +
      contact();
    $('.scControls').innerHTML =
      {
        demo: tips,
        datum: options(0),
        form: slider('bend'),
        size: slider('length') + slider('width'),
        compare: options(2),
        tip: tips,
        sample: row(button('steel0', 'A · 0.8 mm') + button('steel1', 'B · 0.4 mm')),
        seat: slider('angle') + slider('depth'),
        turn: slider('turn'),
      }[k] || '';
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : ['form', 'size', 'tip', 'seat', 'turn'].includes(k)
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
    driverAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') show('home');
      else if (view !== 'screen')
        show(['datum', 'form', 'size', 'compare', 'turn'].includes(s.stage) ? 'top' : 'home');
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
    const k = e.target.closest('button')?.dataset.driver;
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
