import { panelView } from './panel-view.js';
import {
  job,
  controls,
  newPanel,
  steps,
  panelAction,
  branches,
  tagIndex,
  sample,
  trippedDevice,
} from './panel-state.js';
import './panel.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openPanel({ t, saveScore, storage, locked, back }) {
  const s = newPanel(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Consumer unit lab', 'විදුලි බෙදාහැරීම');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-board="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab panelLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.7.3</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="boardDiagram"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Board', 'පුවරුව'))}${b('top', t('Top', 'ඉහළින්'))}${b('detail', t('Close-up', 'සමීපව'))}${b('screen', t('Diagram', 'සටහන'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('ELECTRICAL INSTALLATIONS', 'විදුලි ස්ථාපන') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Distribution board', 'විදුලි බෙදාහැරීමේ පුවරුව')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="dbSample"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Virtual model only · No real wiring', 'අනුකරණයක් පමණි · සැබෑ රැහැන් සම්බන්ධ නොකරන්න')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('[data-board="' + k + '"]');
  const model = panelView(stage, act, s);
  const views = ['home', 'top', 'detail', 'screen'];
  let view;
  const preview = locked
    ? t('Finish 7.7.2 to save stars here.', 'මෙහි තරු සුරැකීමට 7.7.2 නිම කරන්න.')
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

  const names = [t('Rooms', 'කාමර'), t('Stairs', 'පඩිපෙළ'), t('Outlet', 'කෙවෙනිය')];
  const titles = {
    main: 'MAIN',
    rcd: 'RCD',
    m1: 'MCB 01',
    m2: 'MCB 02',
    m3: 'MCB 03',
    N: 'N',
    PE: 'PE',
  };
  const on = (v) => (v ? t('ON', 'සක්‍රිය') : t('OFF', 'අක්‍රිය'));
  const guide = {
    demo: [
      t('Explore the board', 'පුවරුව හඳුනා ගන්න'),
      t(
        'Tap the levers and watch the three outputs. Try a fault to see which device trips. Each fault starts a fresh simulation.',
        'ලීවර ඔබා ප්‍රතිදාන තුන බලන්න. දෝෂයක් තෝරා කුමන උපාංගය විසන්ධි වේදැයි බලන්න. සෑම දෝෂයකටම නව අනුකරණයක් ඇරඹේ.',
      ),
    ],
    isolate: [t('Find the main control', 'ප්‍රධාන පාලකය සොයන්න'), tr(job.actions[0].prompt)],
    branch: [
      t('Leave only the stairs off', 'පඩිපෙළ පමණක් නිවන්න'),
      t(
        'MAIN has cut all three outputs. Use the model levers to turn on Rooms and Outlet while keeping Stairs off.',
        'MAIN මඟින් ප්‍රතිදාන තුනම විසන්ධි කළා. පඩිපෙළ පමණක් නිවා කාමර හා කෙවෙනිය සක්‍රිය කිරීමට ආකෘතියේ ලීවර භාවිත කරන්න.',
      ),
    ],
    overload: [
      t('Predict the trip', 'විසන්ධි වීම අනාවැකි කියන්න'),
      t(
        'New case. Branch 03 is overloaded. Outgoing and returning currents match. Select the device that should trip for this branch.',
        'නව අවස්ථාවකි. 03 ශාඛාවේ අධිභාරයකි. පිටවන හා ආපසු එන ධාරා සමානයි. මෙම ශාඛාව සඳහා විසන්ධි විය යුතු උපාංගය තෝරන්න.',
      ),
    ],
    scope: [
      t('Read the indicators', 'දර්ශක කියවන්න'),
      t(
        'MCB 03 has tripped. Which outputs are still on?',
        'MCB 03 විසන්ධි වුණා. තවමත් සක්‍රිය ප්‍රතිදාන මොනවාද?',
      ),
    ],
    imbalance: [t('Trace a different fault', 'වෙනත් දෝෂයක් සොයන්න'), tr(job.actions[2].prompt)],
    compare: [
      t('Compare the readings', 'පාඨාංක සසඳන්න'),
      t(
        'The shared RCD tripped. How much current was missing from the return just before the trip?',
        'පොදු RCD උපාංගය විසන්ධි වුණා. ඊට පෙර ආපසු පැමිණි ධාරාවේ අඩුව කොපමණද?',
      ),
    ],
    neutral: [
      t('Identify the bars', 'දණ්ඩ හඳුනා ගන්න'),
      t(
        'The model is now off. Select the bar marked for the normal return path.',
        'ආකෘතිය දැන් අක්‍රියයි. සාමාන්‍ය ආපසු මාර්ගය සඳහා ලකුණු කර ඇති දණ්ඩ තෝරන්න.',
      ),
    ],
    earth: [t('Read the second label', 'දෙවන ලේබලය කියවන්න'), tr(job.actions[3].prompt)],
    tag: [t('Correct a duplicate tag', 'වැරදි ලේබලය නිවැරදි කරන්න'), tr(job.actions[4].prompt)],
    won: [
      t('Board check complete', 'පුවරු පරීක්ෂාව සම්පූර්ණයි'),
      t(
        'MCB 03 affected only the outlet. The shared RCD cut all three branches. Tag 02 now matches the stair circuit.',
        'MCB 03 බලපෑවේ කෙවෙනියට පමණයි. පොදු RCD උපාංගය ශාඛා තුනම විසන්ධි කළා. 02 ලේබලය දැන් පඩිපෙළට ගැළපේ.',
      ),
    ],
  };
  const why = {
    isolate: tr(job.actions[0].reason),
    branch: t(
      'Set MAIN and RCD on. Leave only MCB 02 off because it controls the stair lamp.',
      'MAIN සහ RCD සක්‍රිය කරන්න. පඩිපෙළේ පහන පාලනය කරන MCB 02 පමණක් අක්‍රියව තබන්න.',
    ),
    overload: t(
      'Choose MCB 03. It protects branch 03 from overcurrent. The RCD looks for a difference between the two currents.',
      'MCB 03 තෝරන්න. එය 03 ශාඛාව අධිධාරාවෙන් ආරක්ෂා කරයි. RCD මඟින් ධාරා දෙකේ වෙනස හඳුනා ගනී.',
    ),
    scope: t(
      'Only branch 03 opened. Rooms and Stairs remain on through MCB 01 and MCB 02.',
      'විසන්ධි වූයේ 03 පමණයි. MCB 01 හා MCB 02 නිසා කාමර හා පඩිපෙළ තවමත් සක්‍රියයි.',
    ),
    imbalance: tr(job.actions[2].reason),
    compare: t(
      'Subtract the return from the outgoing current. 2.00 − 1.95 = 0.05 A, or 50 mA.',
      'පිටවන ධාරාවෙන් ආපසු එන ධාරාව අඩු කරන්න. 2.00 − 1.95 = 0.05 A හෙවත් 50 mA.',
    ),
    neutral: tr(job.actions[3].reason),
    earth: tr(job.actions[3].reason),
    tag: tr(job.actions[4].reason),
  };
  const choices = {
    scope: [
      t('Outlet only', 'කෙවෙනිය පමණයි'),
      t('None', 'කිසිවක් නැත'),
      t('Rooms and Stairs', 'කාමර හා පඩිපෙළ'),
    ],
    compare: ['5 mA', '50 mA', '500 mA'],
    earth: job.actions[3].options.map(tr),
    tag: job.actions[4].options.map(tr),
  };
  const help = {
    main: why.isolate,
    rcd: why.imbalance,
    N: why.neutral,
    PE: why.earth,
    test: t(
      'T simulated an RCD test. All three outputs lost supply together.',
      'T මඟින් RCD පරීක්ෂණය අනුකරණය කළා. ප්‍රතිදාන තුනම එකවර විසන්ධි වුණා.',
    ),
    restore: t(
      'Choose Normal to restore the virtual board.',
      'ආකෘතිය යළි සක්‍රිය කිරීමට සාමාන්‍ය තෝරන්න.',
    ),
    overload: why.scope,
    imbalance: why.imbalance,
  };
  function feedback() {
    if (s.stage === 'won')
      return saveScore && storage?.() ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.') : preview;
    if (s.stage !== 'demo') return why[s.note] || '';
    if (controls.slice(2).includes(s.note))
      return (
        titles[s.note] +
        ' · ' +
        names[controls.indexOf(s.note) - 2] +
        '. ' +
        tr(job.actions[1].reason)
      );
    return (
      help[s.note] ||
      help[s.trip] ||
      (locked
        ? preview
        : t(
            'T runs a simulated RCD test. Normal restores all five levers.',
            'T මඟින් RCD පරීක්ෂාව අනුකරණය වේ. සාමාන්‍ය තෝරා ලීවර පහ යළි සක්‍රිය කරන්න.',
          ))
    );
  }
  function sync() {
    const k = s.stage,
      live = branches(s),
      reading = sample(s);
    const trip = trippedDevice(s);
    $('.mtState').textContent = trip
      ? titles[trip] + ' · ' + t('TRIPPED', 'විසන්ධි විය')
      : live.filter(Boolean).length + ' / 3 · ' + t('Outputs on', 'සක්‍රිය ප්‍රතිදාන');
    $('.rmRead').innerHTML = live
      .map((v, i) => item('0' + (i + 1) + ' · ' + names[tagIndex(s, i)], on(v)))
      .join('');
    $('.dbSample').innerHTML = reading
      ? `<strong>${t('Fault snapshot', 'දෝෂය ඇති විට')}</strong><span>${t('Out', 'පිටතට')} <b>${reading.out.toFixed(2)} A</b></span><span>${t('Return', 'ආපසු')} <b>${reading.back.toFixed(2)} A</b></span>`
      : k === 'tag'
        ? `<strong>${t('Schedule', 'ලැයිස්තුව')}</strong>${names.map((v, i) => '<span>0' + (i + 1) + ' ' + v + '</span>').join('')}`
        : '';
    const toggle = k === 'demo' || k === 'branch';
    for (const id of controls) {
      if (!btn(id) || !toggle) continue;
      btn(id).setAttribute('aria-pressed', !s.open.includes(id));
      btn(id).innerHTML =
        titles[id] +
        '<small>' +
        (id === trip ? t('Trip', 'විසන්ධි') : on(!s.open.includes(id))) +
        '</small>';
    }
    const node = (id, caption) =>
      `<div class="${trip === id ? 'trip' : s.open.includes(id) ? '' : 'closed'}">${titles[id]}<small>${caption}</small></div>`;
    $('.boardDiagram').innerHTML =
      `<section><div class="dbCommon">${node('main', on(!s.open.includes('main')))}<i></i>${node('rcd', on(!s.open.includes('rcd')))}</div><div class="dbFork"></div><div class="dbBranches">${live.map((v, i) => node(controls[i + 2], on(!s.open.includes(controls[i + 2])))).join('')}</div><div class="dbLoads">${live.map((v, i) => `<div class="${v ? 'closed' : ''}">${names[tagIndex(s, i)]}<small>${on(v)}</small></div>`).join('')}</div><div class="dbBars"><b>N</b><b>PE</b></div></section>`;
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note && k !== 'demo');
    note.textContent = feedback();
    if (view !== 'screen') model.update();
  }
  function render() {
    const k = s.stage,
      [heading, detail] = guide[k];
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + ' / ' + (steps.length - 2);
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;
    const choose = (id) => button(id, titles[id]);
    $('.scControls').innerHTML = choices[k]
      ? choices[k].map((v, i) => button('ans' + i, v)).join('')
      : k === 'won'
        ? ''
        : k === 'neutral'
          ? row(choose('N') + choose('PE'))
          : row(
              controls.slice(0, 2).map(choose).join('') +
                (k === 'demo' ? button('test', 'T') + choose('N') + choose('PE') : ''),
            ) +
            row(controls.slice(2).map(choose).join('')) +
            (k === 'demo'
              ? row(
                  button('overload', t('Overload', 'අධිභාරය')) +
                    button('imbalance', t('Imbalance', 'අසමතුලිතතාව')) +
                    button('normal', t('Normal', 'සාමාන්‍ය')),
                )
              : '');
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : k === 'branch'
            ? b('check', t('Check outputs', 'ප්‍රතිදාන පරීක්ෂා කරන්න') + ' →', 'mtMain')
            : '';
    sync();
  }
  function act(k) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) return show(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage;
    panelAction(s, k);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (
        k === 'reset' ||
        (['branch', 'scope', 'compare', 'tag'].includes(s.stage) && view === 'detail')
      )
        show('home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (s.note && s.stage !== 'demo') $('.mtNotice').scrollIntoView({ block: 'nearest' });
  }
  function close(jobs = false) {
    if (!d.isConnected) return;

    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.board;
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
