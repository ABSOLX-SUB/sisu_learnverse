import { stairsView } from './stairs-view.js';
import {
  job,
  newStairs,
  tests,
  steps,
  stairAction,
  reading,
  pair,
  switching,
  normalLamp,
} from './stairs-state.js';
import './stairs.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openStairs({ t, saveScore, storage, locked, back }) {
  const s = newStairs(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Staircase lab', 'පඩිපෙළ ආලෝකය');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-stair="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab stairsLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.7.2</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="stairDiagram"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Stairs', 'පඩිපෙළ'))}${b('front', t('Front', 'ඉදිරිපස'))}${b('panel', t('Routes', 'මාර්ග'))}${b('screen', t('Diagram', 'සටහන'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('ELECTRICAL INSTALLATIONS', 'විදුලි ස්ථාපන') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('One lamp, two switches', 'එක පහනක්, ස්විච දෙකක්')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Virtual model only · No real wiring', 'අනුකරණයක් පමණි · සැබෑ රැහැන් සම්බන්ධ නොකරන්න')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('[data-stair="' + k + '"]');
  const model = stairsView(stage, act, s);
  const views = ['home', 'front', 'panel', 'screen'];
  let view;
  const preview = locked
    ? t('Finish 7.7.1 to save stars here.', 'මෙහි තරු සුරැකීමට 7.7.1 නිම කරන්න.')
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
      model.view(view);
      model.update();
    }
  }

  const tr = (text) => t(...text.split(' / '));
  const lamp = (v) => (v ? t('ON', 'දැල්වේ') : t('OFF', 'නිවේ'));
  const lesson = {
    demo: [
      t('Try either switch', 'ඕනෑම ස්විචයක් ඔබන්න'),
      t(
        'Tap A downstairs or B upstairs. Watch the lamp and the gold path. Can you light the stairs first on route 0, then on route 1?',
        'පහළ A හෝ ඉහළ B ඔබන්න. පහන හා රන් පැහැති පථය බලන්න. 0 හා 1 මාර්ග දෙකෙන්ම පහන දල්වන්න පුළුවන්ද?',
      ),
    ],
    pairs: [t('Read your results', 'ප්‍රතිඵල බලන්න'), tr(job.actions[4].prompt)],
    compare: [
      t('Test a faulty model', 'දෝෂ සහිත ආකෘතිය පරීක්ෂා කරමු'),
      t(
        'The lamp still works at 00. Set both switches to 1 and compare the lamp with your earlier result.',
        '00 දී පහන තවමත් දැල්වේ. ස්විච දෙකම 1 වෙත මාරු කර පෙර ප්‍රතිඵලය සමඟ සසඳන්න.',
      ),
    ],
    fault: [
      t('Locate the break', 'බිඳීම හඳුනා ගන්න'),
      t(
        'The lamp lit at 00 but stayed dark at 11. In this model, which single fault explains both readings?',
        '00 දී පහන දැල්වුණත් 11 දී නිවී තිබුණා. මේ ප්‍රතිඵල දෙකටම හේතු වන එකම දෝෂය කුමක්ද?',
      ),
    ],
    verify: [
      t('Verify the repair', 'නිවැරදි කිරීම තහවුරු කරමු'),
      t(
        'Route 1 has been restored. Select it at both ends and confirm that the lamp lights again.',
        'මාර්ගය 1 යථා තත්ත්වයට පත් කර ඇත. දෙපසින්ම එය තෝරා පහන නැවත දැල්වෙන බව තහවුරු කරන්න.',
      ),
    ],
    won: [t('Both routes work', 'මාර්ග දෙකම ක්‍රියා කරයි'), tr(job.actions[4].reason)],
  };
  const hints = {
    opposite: t(
      '01 and 10 select different routes. Both ends must match, so 00 and 11 light the lamp.',
      '01 හා 10 දී තෝරා ඇත්තේ වෙනස් මාර්ගයි. දෙපස සමාන වන 00 හා 11 දී පහන දැල්වේ.',
    ),
    oneEnd: t(
      'At 01, B selects a different route from A. Only 00 and 11 complete the path.',
      '01 දී B තෝරන්නේ A ට වෙනස් මාර්ගයකි. පථය සම්පූර්ණ වන්නේ 00 හා 11 දී පමණි.',
    ),
    lamp: t(
      'A failed bulb would stay dark at 00 too. Only route 1 fails, so the break is on route 1.',
      'බල්බය දෝෂ සහිත නම් 00 දීත් දැල්වෙන්නේ නැහැ. ක්‍රියා නොකරන්නේ මාර්ගය 1 පමණක් නිසා බිඳීම එහි ඇත.',
    ),
    zero: t(
      'The lamp worked at 00, proving route 0 is intact. Route 1 is open.',
      '00 දී පහන දැල්වුණු නිසා මාර්ගය 0 සම්පූර්ණයි. බිඳී ඇත්තේ මාර්ගය 1 යි.',
    ),
    selectOne: t(
      'Choose A = 1 and B = 1 to test route 1 from end to end.',
      'මාර්ගය 1 පරීක්ෂා කිරීමට A = 1 හා B = 1 තෝරන්න.',
    ),
  };
  tests.forEach((key, i) => {
    lesson[key] = [
      t('Switch test', 'ස්විච පරීක්ෂාව') + ' · ' + (i + 1) + ' / 4',
      tr(job.actions[i].prompt),
    ];
    hints[key] = tr(job.actions[i].reason);
  });
  const choices = {
    pairs: job.actions[4].options,
    fault: [
      t('The bulb has failed', 'බල්බය දෝෂ සහිතයි'),
      t('Route 1 is open', 'මාර්ගය 1 බිඳී ඇත'),
      t('Route 0 is open', 'මාර්ගය 0 බිඳී ඇත'),
    ],
  };
  function diagram(a, b, on) {
    const rail = (i) => {
      const y = i ? 251 : 115;
      const gap = i && s.stage === 'fault';
      return `<g stroke="${on && a === i ? '#ffcd65' : '#769297'}">
    <path d="M205 ${y} ${gap ? 'H339 M381 ' + y : ''} H515"/>
    <circle cx="205" cy="${y}" r="8"/><circle cx="515" cy="${y}" r="8"/></g>
    <text x="360" y="${i ? 303 : 83}">${i}</text>${gap ? '<path stroke="#ff957f" d="M351 242l18 18m0-18l-18 18"/>' : ''}`;
    };
    return `<svg viewBox="0 0 720 370" aria-hidden="true" fill="#eefafb" text-anchor="middle" font-size="32" font-weight="bold">
   <g stroke-width="7" stroke-linecap="round">
   ${rail(0)}${rail(1)}
   <g stroke="${on ? '#ffcd65' : '#7cd9d1'}" fill="none">
   <path d="M22 183H99L205 ${a ? 251 : 115} M515 ${b ? 251 : 115} L606 183H629"/>
   <circle cx="99" cy="183" r="9"/><circle cx="606" cy="183" r="9"/></g>
   <g fill="${on ? '#ffcc60' : '#253539'}" stroke="${on ? '#ffcc60' : '#93aeb2'}" class="${on ? 'stairLit' : ''}">
   <circle cx="663" cy="183" r="34"/><path d="M640 160l46 46m0-46l-46 46" stroke="${on ? '#654518' : '#93aeb2'}"/></g>
   </g><text x="91" y="130">A</text><text x="603" y="130">B</text>
   <text x="360" y="194" font-size="25" fill="${on ? '#ffcc60' : '#b6cdce'}">${lamp(on)}</text>
   </svg>`;
  }
  function sync() {
    const { a, b: upper, on } = reading(s),
      k = s.stage;
    const names = [t('Lower', 'පහළ'), t('Upper', 'ඉහළ')];
    $('.mtState').textContent = 'A ' + a + '   ·   B ' + upper + '   /   ' + lamp(on);
    $('.rmRead').innerHTML =
      item('A · ' + names[0], a) +
      item('B · ' + names[1], upper) +
      item(t('Lamp', 'පහන'), lamp(on));
    if (switching(s))
      for (const [i, id] of ['A', 'B'].entries()) {
        btn(id).textContent = id + '  ·  ' + names[i] + '  ⇄';
        btn(id).setAttribute('aria-pressed', !!(s.mask & (1 << i)));
      }
    $('.stairDiagram').innerHTML = diagram(a, upper, on);
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      hints[s.note] ||
      (k === 'won'
        ? saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : preview
        : k === 'demo'
          ? locked
            ? preview
            : t(
                '0 and 1 name the two routes. Neither means “off” by itself.',
                '0 හා 1 මාර්ග දෙකේ නම් වේ. ඒ එකකින්වත් තනිවම පහන නිවෙන බව අදහස් නොවේ.',
              )
          : tests.includes(k)
            ? tr(job.actions[tests.indexOf(k)].hint)
            : k === 'compare'
              ? t(
                  'Your table shows the original working model.',
                  'වගුවේ දැක්වෙන්නේ මුල් ආකෘතියේ ප්‍රතිඵලයි.',
                )
              : k === 'fault'
                ? t('Compare the two paths in Diagram.', 'සටහනේ මාර්ග දෙක සසඳන්න.')
                : '');
    if (view !== 'screen') model.update();
  }
  function render() {
    const k = s.stage,
      [heading, detail] = lesson[k];
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + ' / ' + (steps.length - 2);
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;
    const log =
      k === 'demo'
        ? ''
        : `<div class="stairLog"><strong>${t('Original', 'මුල් ආකෘතිය')} · AB</strong>${tests
            .map((_, i) => {
              const mask = s.log[i];
              return mask === undefined
                ? '<span>—</span>'
                : `<span class="${normalLamp(mask) ? 'lit' : ''}">${pair(mask)}<b>${lamp(normalLamp(mask))}</b></span>`;
            })
            .join('')}</div>`;
    $('.scControls').innerHTML =
      (switching(s) ? row(b('A', 'A', 'scTrigger') + b('B', 'B', 'scTrigger')) : '') +
      log +
      (choices[k] ? choices[k].map((option, i) => button('ans' + i, option)).join('') : '');
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : choices[k]
            ? ''
            : b(
                'check',
                (k === 'verify'
                  ? t('Confirm repair', 'තහවුරු කරන්න')
                  : t('Record test', 'සටහන් කරන්න')) + ' →',
                'mtMain',
              );
    sync();
  }
  function act(k) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) return show(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    if (k.startsWith('ans')) stairAction(s, 'answer', Number(k.slice(3)));
    else stairAction(s, k);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset' || s.stage === 'verify') show('home');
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
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.stair;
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
