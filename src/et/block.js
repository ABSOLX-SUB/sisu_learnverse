import { paintSheet, bindSheet } from './block-sheet.js';
import { blockView } from './block-view.js';
import {
  job,
  outline,
  newBlock,
  steps,
  layout,
  ranges,
  sliders,
  blockAction,
} from './block-state.js';
import './block.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openBlock({ t, saveScore, storage, locked, back }) {
  const s = newBlock(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Engineering drawing', 'ඉංජිනේරු ඇඳීම');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-block="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab blockLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; S1</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="blockChart"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', '3D')}${b('top', t('Top', 'ඉහළින්'))}${b('detail', t('Low', 'පහළින්'))}${b('screen', t('Drawing', 'චිත්‍රය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('MANUFACTURING', 'නිෂ්පාදන තාක්ෂණය') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Stepped block', 'පියවර හැඩැති ඝනකය')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Simulation only · Skill S1 · p. 73', 'ආකෘතියක් පමණි · කුසලතා S1 · පි. 73')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('button[data-block="' + k + '"]');
  const model = blockView(stage, act, s);
  const views = ['home', 'top', 'detail', 'screen'];
  let view;
  bindSheet($('.blockChart'), s, act);
  const preview = locked
    ? t('Finish 8.5.3 to save stars here.', 'මෙහි තරු සුරැකීමට 8.5.3 නිම කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;

  const button = (key, label) => b(key, label, 'mtSecondary');

  function show(k) {
    view = model ? k : 'screen';
    stage.classList.toggle('scFlat', view === 'screen');
    $('.mtViewport > .mtTools').style.display = view === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of views) btn(id).setAttribute('aria-pressed', view === id);
    if (view !== 'screen') model.view(view);
  }

  const tr = (text) => (text.includes(' / ') ? t(...text.split(' / ')) : text);

  const a = job.actions;

  const guide = {
    demo: [
      t('See the missing piece', 'ඉවත් කළ කොටස බලන්න'),
      t(
        'Lift the gold piece with the slider. In 3D, tap the piece or rotate the block to follow the step.',
        'රන්වන් කොටස තෝරන්න හෝ පාලකයෙන් ඔසවන්න. පියවර කොපමණ දුරට දිවෙයිදැයි ඝනකය කරකවා බලන්න.',
      ),
    ],
    face: [t('Identify the front', 'ඉදිරි මුහුණ හඳුනාගන්න'), tr(a[0].prompt)],
    mark: [
      t('Mark the step', 'පියවර ලකුණු කරන්න'),
      t(
        'Measure 20 mm in from the right edge. Move the gold line to mark the width of the piece to remove.',
        'දකුණු දාරයේ සිට ඇතුළට 20 mm මනින්න. ඉවත් කරන කොටසේ පළල ලකුණු කිරීමට රන්වන් රේඛාව ගෙන යන්න.',
      ),
    ],
    cut: [t('Lower the shelf', 'පියවරේ උස සකසන්න'), tr(a[1].prompt)],
    trace: [
      t('Draw the front view', 'ඉදිරි පෙනුම අඳින්න'),
      t(
        'Start at the gold dot. Select the next corner on each turn, moving right along the base first. Close the outline at the starting point.',
        'රන්වන් තිතෙන් අරඹන්න. මුලින් පතුල දිගේ දකුණට ගොස් හැරෙන සෑම තැනකම ඊළඟ මුල්ල තෝරන්න. ආරම්භක තිතෙන් අවසන් කරන්න.',
      ),
    ],
    which: [t('Follow the step', 'පියවර දිගේ බලන්න'), tr(a[2].prompt)],
    plan: [
      t('Project the plan', 'සැලැස්ම අඳින්න'),
      t(
        'Carry the inside corner straight up to the plan. Drag the gold line or use the slider to set its distance from the left.',
        'ඇතුළු මුල්ලේ සිට සිරස්ව ඉහළට සැලැස්ම දක්වා යන්න. වම් දාරයේ සිට රන්වන් රේඛාවට දුර සකසන්න.',
      ),
    ],
    right: [
      t('Project the right view', 'දකුණු පෙනුම අඳින්න'),
      t(
        'Extend the shelf horizontally to the right view. Drag the gold line or use the slider to set its height above the base.',
        'පියවරේ තිරස් දාරය දකුණු පෙනුමට දිගු කරන්න. පතුලේ සිට රන්වන් රේඛාවට උස සකසන්න.',
      ),
    ],
    area: [t('Find the front area', 'ඉදිරි වර්ගඵලය සොයන්න'), tr(a[3].prompt)],
    won: [t('Drawing complete', 'චිත්‍රය සම්පූර්ණයි'), tr(a[3].reason)],
  };
  const why = {
    face: tr(a[0].reason),
    mark: t(
      'The step measures 20 mm from the right. That leaves 60 − 20 = 40 mm on the left.',
      'දකුණේ පියවර 20 mm යි. වමට 60 − 20 = 40 mm ඉතිරි වේ.',
    ),
    cut: tr(a[1].reason),
    which: tr(a[2].reason),
    plan: t(
      'The plan shares the front width. Its line is 60 − 20 = 40 mm from the left edge.',
      'සැලැස්ම හා ඉදිරි පෙනුම එකම පළලයි. වමේ සිට රේඛාවට 60 − 20 = 40 mm යි.',
    ),
    right: t(
      'The shelf is 30 − 10 = 20 mm above the base. Both views share that height.',
      'පියවර පතුලට වඩා 30 − 10 = 20 mm ඉහළින් ඇත. පෙනුම් දෙකටම එම උස පොදුයි.',
    ),
    area: tr(a[3].reason),
  };
  const names = {
    lift: t('Lift', 'ඔසවන්න'),
    mark: t('Width', 'පළල'),
    cut: t('Cut', 'කැපුම'),
    plan: t('From left', 'වමේ සිට'),
    right: t('Height', 'උස'),
    area: t('Area', 'වර්ගඵලය'),
  };
  const mm = (n) => n + ' mm';
  const pair = (a, b, c, d) => item(a, b) + item(c, d);
  function sync() {
    const k = s.stage,
      f = layout(s),
      id = sliders[k];
    if (id) {
      $('input').value = s[id];
      $('output').textContent = s[id] + (id === 'lift' ? '%' : id === 'area' ? ' mm²' : ' mm');
    }
    $('.mtState').textContent = guide[k][0];
    let read = pair(t('Width × depth', 'පළල × ගැඹුර'), '60 × 40 mm', names.right, mm(30));
    if (k === 'mark' || k === 'plan')
      read = pair(
        t('Left', 'වම'),
        mm(k === 'mark' ? f.x : s.plan),
        t('Right', 'දකුණ'),
        mm(k === 'mark' ? s.mark : 60 - s.plan),
      );
    if (k === 'cut' || k === 'right')
      read = pair(
        t('Full height', 'මුළු උස'),
        mm(30),
        t('Shelf', 'පියවර'),
        mm(k === 'cut' ? f.y : s.right),
      );
    if (k === 'trace') {
      const [x, y] = outline[s.trace];
      read = pair(t('Edges', 'දාර'), s.trace + ' / 6', 'X · Y', x + ' · ' + y + ' mm');
      btn('undo').disabled = !s.trace;
      btn('check').disabled = s.trace !== 6;
    }
    if (k === 'area' || k === 'won')
      read = pair(
        t('Full face', 'මුළු මුහුණ'),
        '60 × 30 mm',
        t('Removed', 'ඉවත් කළ කොටස'),
        '20 × 10 mm',
      );
    $('.rmRead').innerHTML = read;
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    if (s.note === 'trace') {
      const [x, y] = outline[s.trace + 1];
      note.textContent = t(
        `Follow the dashed edge to its next turn at X ${x}, Y ${y} mm. Count each square as 10 mm.`,
        `කඩ ඉර දිගේ ඊළඟ හැරීම වන X ${x}, Y ${y} mm වෙත යන්න. කොටුවක පැත්තක් 10 mm යි.`,
      );
    } else
      note.textContent =
        why[s.note] ||
        {
          demo: saveScore
            ? t('All dimensions are in millimetres.', 'සියලු මිනුම් මිලිමීටරවලිනි.')
            : preview,
          face: tr(a[0].hint),
          cut: tr(a[1].hint),
          which: tr(a[2].hint),
          area: tr(a[3].hint),
          trace:
            s.trace === 6
              ? t('Six edges form a closed outline.', 'දාර හයෙන් සංවෘත හැඩයක් සෑදේ.')
              : t('Each grid square is 10 mm wide.', 'එක් කොටුවක පළල 10 mm යි.'),
          plan: t('The plan sits above the front view.', 'සැලැස්ම ඉදිරි පෙනුමට ඉහළින් ඇත.'),
          right: t(
            'The right view shares the 40 mm depth with the plan.',
            'දකුණු පෙනුමට හා සැලැස්මට 40 mm ගැඹුර පොදුයි.',
          ),
          won: saveScore && storage?.() ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.') : preview,
        }[k] ||
        '';
    if (view === 'screen') paintSheet($('.blockChart'), s, t);
    else model.update();
  }

  function render() {
    const k = s.stage,
      id = sliders[k];
    const badge =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + 1 + ' / ' + steps.length;
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${guide[k][0]}</h3><p>${guide[k][1]}</p>`;
    const choices = (i, order) => order.map((n) => button('ans' + n, tr(a[i].options[n]))).join('');
    const controls = $('.scControls');
    if (id) {
      const [min, max, step] = ranges[id];
      controls.innerHTML = `<label>${names[id]}<input type="range" name="${id}" min="${min}" max="${max}" step="${step}"><output></output></label>`;
    } else
      controls.innerHTML =
        k === 'face'
          ? choices(0, [1, 0, 2])
          : k === 'which'
            ? choices(2, [2, 1, 0])
            : k === 'trace'
              ? button('undo', t('Undo last edge', 'අවසන් දාරය මකන්න'))
              : '';
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : ['face', 'which'].includes(k)
            ? ''
            : b('check', t('Check', 'පරීක්ෂා කරන්න') + ' →', 'mtMain');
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
    blockAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      show(
        ['trace', 'plan', 'right', 'area', 'won'].includes(s.stage)
          ? 'screen'
          : s.stage === 'which'
            ? 'top'
            : 'home',
      );
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else {
      if ((k === 'plan' || k === 'right' || k === 'undo') && view !== 'screen') show('screen');
      sync();
    }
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
    const point = e.target.closest('.bkPoint');
    if (point) return act('point', [Number(point.dataset.x), Number(point.dataset.y)]);
    const k = e.target.closest('button')?.dataset.block;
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
