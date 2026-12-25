import {
  newRooms,
  steps,
  tests,
  roomAction,
  roomLights,
  powered,
  switching,
  job,
} from './rooms-state.js';
import { roomsView } from './rooms-view.js';
import './rooms.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openRooms({ t, saveScore, storage, back }) {
  const s = newRooms(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Room lighting lab', 'කාමර ආලෝක පරීක්ෂණය');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-room="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab roomsLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.7.1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="roomDiagram"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Rooms', 'කාමර'))}${b('top', t('Top', 'ඉහළින්'))}${b('panel', t('Panel', 'පුවරුව'))}${b('screen', t('Diagram', 'සටහන'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('ELECTRICAL INSTALLATIONS', 'විදුලි ස්ථාපන') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Two lights and a socket', 'පහන් දෙකක් හා කෙවෙනියක්')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Virtual model only · No real wiring', 'අනුකරණයක් පමණි · සැබෑ රැහැන් සම්බන්ධ නොකරන්න')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('[data-room="' + k + '"]');
  const model = roomsView(stage, act, s);
  const views = ['home', 'top', 'panel', 'screen'];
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

  const names = [t('Study', 'පාඩම් කාමරය'), t('Bedroom', 'නිදන කාමරය'), t('Outlet', 'කෙවෙනිය')];
  const separate = t('Separate', 'වෙනම');
  const tr = (text) => t(...text.split(' / '));
  const lessons = {
    demo: [
      t('Explore the rooms', 'කාමර පරීක්ෂා කරමු'),
      t(
        'Tap either rocker switch. Can you turn off both lamps while the amber outlet indicator stays on?',
        'ස්විච ඔබන්න. කෙවෙනියේ කහ දර්ශකය නිවෙන්නේ නැතිව පහන් දෙකම නිවිය හැකිද?',
      ),
    ],
    plan: [
      t('Assign the controls', 'පාලක තෝරන්න'),
      t(
        'Choose in order. A should control the study, B the bedroom. Give the outlet its own supply.',
        'පිළිවෙළින් තෝරන්න. පාඩම් කාමරයට A හා නිදන කාමරයට B යොදන්න. කෙවෙනියට වෙනම සැපයුමක් දෙන්න.',
      ),
    ],
    fault: [
      t('Diagnose a fault', 'දෝෂය හඳුනා ගන්න'),
      t(
        'The model has changed. Try A and B separately. Which rule now describes the lamps?',
        'ආකෘතිය වෙනස් වී ඇත. A හා B වෙන වෙනම ඔබන්න. දැන් පහන් ක්‍රියා කරන්නේ කෙසේද?',
      ),
    ],
    load: [t('Find the outlet current', 'කෙවෙනියේ ධාරාව සොයන්න'), tr(job.actions[4].prompt)],
    isolate: [
      t('Finish the test', 'පරීක්ෂණය අවසන් කරන්න'),
      t(
        'Both lights are off. The outlet indicator is still on. What should you do to shut down the model?',
        'පහන් දෙකම නිවී ඇතත් කෙවෙනියේ දර්ශකය තවමත් දැල්වේ. ආකෘතිය අක්‍රිය කිරීමට කළ යුත්තේ කුමක්ද?',
      ),
    ],
    won: [
      t('All four tests passed', 'පරීක්ෂණ හතරම සාර්ථකයි'),
      t(
        'Each switch controls one lamp. The separate outlet drew 5 A with the test load. The model is now off.',
        'එක් ස්විචයකින් එක් පහනක් පාලනය වේ. වෙනම කෙවෙනියේ පරීක්ෂණ භාරය 5 A ලබා ගත්තා. දැන් ආකෘතිය අක්‍රියයි.',
      ),
    ],
  };
  const hints = {
    finish: t('Assign all three first.', 'මුලින්ම තුනටම පාලක තෝරන්න.'),
    first: t(
      'Start with A. It belongs to the lamp above the desk.',
      'A වලින් අරඹන්න. එය මේසය ඉහළ පහන සඳහාය.',
    ),
    second: t(
      'Use B for the bedroom so it can light up without A.',
      'A නැතිව නිදන කාමරය ආලෝකමත් කිරීමට B යොදන්න.',
    ),
    separate: t(
      'Choose Separate. The outlet must stay on with both switches off.',
      'වෙනම තෝරන්න. ස්විච දෙකම නිවා තිබියදීත් කෙවෙනියට සැපයුම තිබිය යුතුය.',
    ),
    series: t(
      'Turn B off and A on. Both lamps still light, so only A controls them.',
      'B නිවා A දල්වන්න. පහන් දෙකම දැල්වෙන නිසා ඒවා පාලනය කරන්නේ A පමණයි.',
    ),
    outlet: t(
      'Try A alone. Both lamps change together while the outlet stays on. Both follow A.',
      'A පමණක් ඔබන්න. කෙවෙනිය වෙනස් නොවී පහන් දෙකම A අනුව වෙනස් වේ.',
    ),
    load: tr(job.actions[4].reason),
    isolate: t(
      'The switches control only lamps. Turn off the model supply to stop the independent outlet too.',
      'ස්විච පාලනය කරන්නේ පහන් පමණයි. කෙවෙනියත් අක්‍රිය කිරීමට ආකෘතියේ සැපයුම විසන්ධි කරන්න.',
    ),
  };
  tests.forEach((k, i) => {
    lessons[k] = [
      t('Switch test', 'ස්විච පරීක්ෂාව') + ' · ' + (i + 1) + ' / 4',
      tr(job.actions[i].prompt),
    ];
    hints[k] =
      tr(job.actions[i].reason) +
      '  A = ' +
      (job.actions[i].target & 1) +
      ' · B = ' +
      (job.actions[i].target >> 1);
  });
  const choices = {
    fault: [
      t('Both switches must be on', 'ස්විච දෙකම දැල්විය යුතුයි'),
      t('Both lamps follow A', 'පහන් දෙකම A මගින් පාලනය වේ'),
      t('B controls the outlet', 'B මගින් කෙවෙනිය පාලනය වේ'),
    ],
    isolate: [
      t('Turn off the model supply', 'ආකෘතියේ සැපයුම විසන්ධි කරන්න'),
      t('Leave both light switches off', 'පහන් ස්විච දෙක පමණක් නිවා තබන්න'),
    ],
  };
  const on = (v) => (v ? t('ON', 'සක්‍රිය') : t('OFF', 'අක්‍රිය'));
  function sync() {
    const k = s.stage,
      plan = k === 'plan',
      values = [...roomLights(s), powered(s)];
    const paths = plan ? s.plan : ['A', k === 'fault' ? 'A' : 'B', 'out'];
    const label = (id) => (id === 'out' ? separate : id || '—');
    const slider = $('input[name=amps]');
    if (slider) {
      slider.value = s.amps;
      slider.nextElementSibling.textContent = s.amps.toFixed(1) + ' A';
      slider.setAttribute('aria-valuetext', slider.nextElementSibling.textContent);
    }
    for (const [i, id] of ['A', 'B'].entries()) {
      if (!switching(s)) break;
      const v = !!(s.mask & (1 << i));
      btn(id).textContent = id + '  ·  ' + on(v);
      btn(id).setAttribute('aria-pressed', v);
    }
    $('.mtState').textContent = plan
      ? t('Planning', 'සැලසුම')
      : powered(s)
        ? t('Model on', 'ආකෘතිය සක්‍රියයි')
        : t('Model off', 'ආකෘතිය අක්‍රියයි');
    $('.rmRead').innerHTML = names
      .map((name, i) => item(name, plan ? label(paths[i]) : on(values[i])))
      .join('');
    if (plan) {
      const i = s.plan.indexOf('');
      $('.roomTarget').textContent =
        i === -1 ? t('Plan ready', 'සැලසුම සූදානම්') : i + 1 + ' / 3  ·  ' + names[i];
      for (const key of ['A', 'B', 'socket']) btn(key).disabled = i === -1;
      btn('undo').disabled = i === 0;
    }
    $('.roomDiagram').innerHTML = names
      .map(
        (name, i) => `<div class="roomPath ${values[i] ? 'lit' : ''}">
   <strong>${label(paths[i])}</strong><i></i><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="24" cy="24" r="20"/>${i === 2 ? '<path d="M24 11v10m-12 7h9m6 0h9" stroke-width="5"/>' : '<path d="M10 10l28 28M10 38L38 10"/>'}</svg><span>${name}<b>${plan ? '' : on(values[i])}</b></span></div>`,
      )
      .join('');
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      hints[s.note] ||
      (k === 'won'
        ? saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : preview
        : k === 'fault'
          ? t('Compare the switches with the diagram.', 'ස්විච හා සටහන සසඳන්න.')
          : k === 'demo'
            ? t(
                'A controls the study. B controls the bedroom.',
                'A පාඩම් කාමරයටයි. B නිදන කාමරයටයි.',
              )
            : k === 'load'
              ? t(
                  'Normal controls restored. Use P = V × I.',
                  'සාමාන්‍ය පාලනය යථා තත්ත්වයට පත් කර ඇත. P = V × I භාවිත කරන්න.',
                )
              : tests.includes(k)
                ? tr(job.actions[tests.indexOf(k)].hint)
                : '');
    if (view !== 'screen') model.update();
  }
  function render() {
    const k = s.stage,
      [heading, detail] = lessons[k];
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + ' / ' + (steps.length - 2);
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;

    const log =
      s.log.length || tests.includes(k)
        ? `<div class="roomLog">A B ${tests.map((_, i) => `<span>${i < s.log.length ? '✓ ' + Number(!!(s.log[i] & 1)) + Number(!!(s.log[i] & 2)) : '—'}</span>`).join('')}</div>`
        : '';
    $('.scControls').innerHTML =
      (switching(s) ? row(['A', 'B'].map((id) => b(id, id, 'scTrigger', false)).join('')) : '') +
      (k === 'plan'
        ? '<strong class="roomTarget"></strong>' +
          row(button('A', 'A') + button('B', 'B') + button('socket', separate)) +
          button('undo', t('Undo last', 'අවසන් තේරීම ඉවත් කරන්න'))
        : k === 'load'
          ? `<label>${t('Current', 'ධාරාව')}<input type="range" name="amps" min="0" max="10" step="0.5"><output></output></label>`
          : choices[k]
            ? choices[k].map((v, i) => button('ans' + i, v)).join('')
            : '') +
      log;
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
                (tests.includes(k)
                  ? t('Record test', 'සටහන් කරන්න')
                  : t('Check', 'පරීක්ෂා කරන්න')) + ' →',
                'mtMain',
              );
    sync();
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) return show(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    if (before === 'plan' && ['A', 'B', 'socket'].includes(k))
      roomAction(s, 'assign', k === 'socket' ? 'out' : k);
    else if (k.startsWith('ans')) roomAction(s, 'answer', Number(k.slice(3)));
    else roomAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset' || (view === 'panel' && before === 'plan')) show('home');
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
    const k = e.target.closest('button')?.dataset.room;
    if (k) act(k);
  };
  d.oninput = (e) => {
    if (e.target.type === 'range') act(e.target.name, Number(e.target.value));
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
