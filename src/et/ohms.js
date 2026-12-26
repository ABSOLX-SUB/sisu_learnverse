import { ohmsView } from './ohms-view.js';
import { initialOhms, change, ranges, names, reading, deflection } from './ohms-state.js';
import { face } from './ohms-scale.js';
import { earned } from './workshop.js';
import './ohms.css';

export function openOhms({ t, back, storage, saveScore, locked }) {
  const s = initialOhms(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-ohm="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;
  const title = t('Analogue ohmmeter', 'ප්‍රතිසම ඕම් මීටරය');
  const stages = ['isolate', 'range', 'zero', 'probe', 'read'];
  const guide = {
    demo: [
      t('Explore the meter', 'මීටරය පරීක්ෂා කරමු'),
      t(
        'Compare A, B and C. A larger resistance gives less current, so the pointer moves left.',
        'A, B හා C සසඳන්න. ප්‍රතිරෝධය වැඩි වන විට ධාරාව අඩු වී දර්ශකය වමට යයි.',
      ),
    ],
    isolate: [
      t('Choose a specimen', 'නියැදිය තෝරන්න'),
      t(
        'Which resistor can you measure on its own?',
        'තනිව ප්‍රතිරෝධය මැනිය හැක්කේ කුමන නියැදියේ ද?',
      ),
    ],
    range: [
      t('Set the multiplier', 'පරාසය තෝරන්න'),
      t(
        'Select ×100. Each unit on the black scale will represent 100 Ω.',
        '×100 තෝරන්න. කළු පරිමාණයේ එක් ඒකකයක් 100 Ω වේ.',
      ),
    ],
    zero: [
      t('Calibrate zero', 'ශුන්‍යය සකසන්න'),
      t(
        'Touch the probe tips together. Turn 0 Ω ADJ until the pointer reaches zero on the right.',
        'තුඩු දෙක එක් කරන්න. දර්ශකය දකුණේ ශුන්‍යයට එන තෙක් 0 Ω ADJ සකසන්න.',
      ),
    ],
    probe: [
      t('Measure resistor B', 'B හි ප්‍රතිරෝධය මනින්න'),
      t(
        'Select both brass contacts on row B, one at a time. In 3D you can also drag each probe to its contact.',
        'B පේළියේ පිත්තල අග්‍ර දෙක එකින් එක තෝරන්න. 3D දසුනේදී තුඩු ඇද අග්‍ර මත තැබිය හැකිය.',
      ),
    ],
    read: [
      t('Read the black scale', 'කළු පරිමාණය කියවන්න'),
      t(
        'The red tick marks 47. Multiply by the range and enter the resistance in kΩ.',
        'රතු සලකුණ 47 යි. පරාසයෙන් ගුණ කර ප්‍රතිරෝධය kΩ වලින් ඇතුළත් කරන්න.',
      ),
    ],
    won: [
      t('Measurement complete', 'මිනුම සම්පූර්ණයි'),
      t(
        '47 × 100 = 4,700 Ω = 4.7 kΩ. Try another resistor or change the range and zero the meter again.',
        '47 × 100 = 4,700 Ω = 4.7 kΩ. වෙනත් ප්‍රතිරෝධකයක් මනින්න හෝ පරාසය මාරු කර නැවත ශුන්‍යය සකසන්න.',
      ),
    ],
  };
  const notes = {
    powered: t(
      'The meter has its own cell. Never measure resistance on a powered circuit. Choose the isolated resistor.',
      'මීටරයේම කෝෂයක් ඇත. විදුලිය ඇති පරිපථයක ප්‍රතිරෝධය නොමනින්න. වෙන් කළ ප්‍රතිරෝධකය තෝරන්න.',
    ),
    parallel: t(
      'A parallel path also carries current. Isolate the resistor to measure it alone.',
      'සමාන්තර මාර්ගයෙන්ද ධාරාව ගලයි. තනිව මැනීමට ප්‍රතිරෝධකය වෙන් කරන්න.',
    ),
    range: t(
      'Use ×100 for this measurement. A different range moves the pointer to a different tick.',
      'මෙම මිනුමට ×100 තෝරන්න. පරාසය වෙනස් කළ විට දර්ශකයේ පිහිටීම වෙනස් වේ.',
    ),
    fixed: t(
      'Keep ×100 for this test. Changing range requires another zero adjustment.',
      '×100 තබා ගන්න. පරාසය මාරු කළ විට නැවත ශුන්‍යය සැකසිය යුතුය.',
    ),
    touch: t(
      'Join the tips first. Open leads read infinity.',
      'පළමුව තුඩු එක් කරන්න. විවෘත විට පාඨාංකය අනන්තයි.',
    ),
    zero: t(
      'With the tips together, move the adjuster right until the needle points to 0 Ω.',
      'තුඩු එක් කර දර්ශකය 0 Ω වෙත එන තෙක් සීරුමාරුව දකුණට ගෙන යන්න.',
    ),
    row: t(
      'Use the two ends of B, the middle resistor. Different rows are electrically separate.',
      'මැද B ප්‍රතිරෝධකයේ අග්‍ර දෙක භාවිත කරන්න. පේළි වෙන වෙනම ඇත.',
    ),
    open: t(
      'These contacts are on different rows. Both probes must touch the same resistor.',
      'අග්‍ර වෙනස් පේළිවලයි. තුඩු දෙකම එකම ප්‍රතිරෝධකයට තබන්න.',
    ),
    number: t('Enter a positive number in kΩ.', 'ධන අගයක් kΩ වලින් ඇතුළත් කරන්න.'),
    unit: t(
      '4,700 is in ohms. Divide by 1,000 to get 4.7 kΩ.',
      '4,700 යනු ඕම් අගයයි. 1,000 න් බෙදූ විට 4.7 kΩ ලැබේ.',
    ),
    multiply: t(
      'First multiply 47 by 100 to get 4,700 Ω. Divide by 1,000 to get 4.7 kΩ.',
      '47 × 100 = 4,700 Ω. ඉන්පසු 1,000 න් බෙදූ විට 4.7 kΩ ලැබේ.',
    ),
    isolate: guide.isolate[1],
  };
  d.className = 'mtLab ohLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${t('DC Circuits', 'සරල ධාරා පරිපථ')}</b><span>ET &nbsp; / &nbsp; 7.1.2</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළ'))}${b('scale', t('Dial', 'මුහුණත'))}${b('board', t('Board', 'පුවරුව'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('DC WORKSHOP', 'DC වැඩමුළුව') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${title}</h2>
 <div class="ohInstrument"><canvas width="1000" height="560" aria-hidden="true"></canvas><output></output></div>
 <div class="mtGuide"></div><div class="ohControls"></div>
 <div class="mtNotice" role="status"></div>
 <div class="mtActions"></div>
 <div class="mtBase"><small>${locked ? t('Preview only. Complete the motor job to unlock scoring.', 'පෙරදසුන පමණි. ලකුණු සඳහා මෝටර් කාර්යය නිම කරන්න.') : t('Virtual instrument · Nominal resistor values', 'අතථ්‍ය මීටරය · නාමික ප්‍රතිරෝධ අගයන්')}</small></div>
 </div></div>`;
  document.body.append(d);
  d.showModal();
  let model,
    frame,
    shown = 0,
    mode = 'home';
  const ctx = $('.ohInstrument canvas').getContext('2d');
  try {
    model = ohmsView($('.mtStage'), pick);
  } catch (err) {
    console.warn('Using the flat meter', err);
  }
  if (!model) {
    $('.mtViewport').classList.add('ohFlat');
    $('.mtStage').innerHTML =
      `<div class="ohGrid">${names.map((name, i) => `<div>${b('flat' + i * 2, name + '−')}<span><i></i>${name}</span>${b('flat' + (i * 2 + 1), name + '+')}</div>`).join('')}</div>`;
  }
  const button = (k) => $('[data-ohm="' + k + '"]');
  button('in').setAttribute('aria-label', t('Zoom in', 'විශාල කරන්න'));
  button('out').setAttribute('aria-label', t('Zoom out', 'කුඩා කරන්න'));
  function view(k) {
    if (!model) return;
    if (!['in', 'out'].includes(k)) mode = k;
    model.view(k);
    for (const v of ['home', 'top', 'scale', 'board'])
      button(v).setAttribute('aria-pressed', mode === v);
  }
  function move() {
    cancelAnimationFrame(frame);
    const begin = performance.now(),
      start = shown,
      end = deflection(s),
      duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 440;
    model?.update(s);
    function tick(now) {
      const progress = duration ? Math.min(1, Math.max(0, (now - begin) / duration)) : 1;
      const t = progress * progress * (3 - 2 * progress);
      shown = start + (end - start) * t;
      face(ctx, shown);
      model?.paint(shown, t);
      if (progress < 1) frame = requestAnimationFrame(tick);
    }
    tick(begin);
  }

  function render(trimOnly = false) {
    const r = reading(s),
      joined = r === 0,
      zeroed = s.zero === 10,
      ready = Number.isFinite(r);
    const demo = s.stage === 'demo',
      won = s.stage === 'won',
      free = demo || won;
    const value =
      joined && !zeroed
        ? t('Adjust zero', 'ශුන්‍යය සකසන්න')
        : !ready
          ? '∞ Ω'
          : r + ' × ' + s.range + (free ? ' = ' + r * s.range + ' Ω' : '');
    $('output').textContent = value;
    $('.mtState').innerHTML =
      `<i class="${ready ? 'on' : ''}"></i>${!ready ? t('Open circuit', 'විවෘත පරිපථය') : joined ? t('Tips together', 'තුඩු එක් කර ඇත') : t('Resistor', 'ප්‍රතිරෝධකය') + ' ' + names[s.tips[0]]} &nbsp; · &nbsp; ×${s.range}`;
    if (!model)
      for (let n = 0; n < 6; n++)
        button('flat' + n).setAttribute('aria-pressed', s.tips[n % 2] === Math.floor(n / 2));
    move();
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      notes[s.note] ||
      (joined && zeroed
        ? t(
            'Zero set. The joined tips have negligible resistance.',
            'ශුන්‍යය සකසා ඇත. එක් කළ තුඩුවල ප්‍රතිරෝධය නොසලකා හැරිය හැකිය.',
          )
        : won
          ? saveScore && storage()
            ? t('Best stars saved to DC Circuits.', 'හොඳම තරු සුරැකුණි.')
            : locked
              ? t(
                  'Preview only. Complete the motor job to unlock scoring.',
                  'ලකුණු සඳහා පළමුව මෝටර් කාර්යය නිම කරන්න.',
                )
              : t('Session only · Stars are not saved.', 'මෙම සැසියට පමණි. තරු සුරැකෙන්නේ නැත.')
          : '');
    if (trimOnly && !(free && zeroed)) {
      const slider = $('.ohControls input[type=range]');
      if (slider) slider.value = s.zero;
      if (button('confirm')) button('confirm').disabled = !zeroed;
      return;
    }
    const focus = document.activeElement?.dataset.ohm;
    const [heading, copy] = guide[s.stage];
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${demo ? t('EXPLORE', 'ගවේෂණය') : won ? '★ ' + earned(s.errors) + ' / 3' : stages.indexOf(s.stage) + 1 + ' / 5'}</span><h3>${heading}</h3><p>${copy}</p>`;
    const rangeBar = `<div class="ohRow">${ranges.map((n, i) => b('r' + i, '×' + (n === 1000 ? '1k' : n), '', s.range === n)).join('')}</div>`;
    const adjust = `<label>0 Ω ADJ <input type="range" min="0" max="10" value="${s.zero}" step="1" ${joined ? '' : 'disabled'}></label>`;
    const touch = b('touch', t('Touch tips', 'තුඩු එක් කරන්න'), 'mtSecondary');
    let tools = '',
      actions = '';
    if (free) {
      tools =
        rangeBar +
        (zeroed
          ? `<div class="ohRow">${names.map((n, i) => b('s' + i, n, '', r > 0 && ready && s.tips[0] === i)).join('')}${b('lift', t('Lift probes', 'තුඩු ඔසවන්න'))}</div>`
          : joined
            ? adjust
            : touch);
      actions = demo
        ? b('start', t('Start measurement', 'මිනුම අරඹන්න') + ' →', 'mtMain')
        : b('jobs', t('Finish', 'අවසන් කරන්න') + ' →', 'mtMain');
      if (!zeroed && !joined && !s.note)
        note.textContent = t(
          'New range. Touch the tips and adjust zero before measuring.',
          'නව පරාසයයි. තුඩු එක් කර ශුන්‍යය සකසන්න.',
        );
    } else if (s.stage === 'isolate')
      tools = [
        t('A powered branch', 'විදුලි සැපයුම සහිත ශාඛාවක්'),
        t('An isolated resistor', 'වෙන් කළ ප්‍රතිරෝධකයක්'),
        t('A resistor in parallel', 'සමාන්තර ප්‍රතිරෝධකයක්'),
      ]
        .map((n, i) => b('a' + i, n, 'mtAnswer'))
        .join('');
    else if (s.stage === 'range') tools = rangeBar;
    else if (s.stage === 'zero') {
      tools = joined ? adjust : touch;
      if (joined)
        actions = b('confirm', t('Use this zero', 'ශුන්‍යය තහවුරු කරන්න') + ' →', 'mtMain');
    } else if (s.stage === 'probe') {
      tools = `<div class="ohRow">${b('p2', t('B · Left', 'B · වම'), '', s.tips[0] === 1)}${b('p3', t('B · Right', 'B · දකුණ'), '', s.tips[1] === 1)}</div>`;
    } else
      tools = `<form><label><input type="text" autocomplete="off" inputmode="decimal" maxlength="14" aria-label="kΩ" placeholder="0.0"> kΩ</label><button class="mtMain">${t('Check', 'පරීක්ෂා කරන්න')}</button></form>`;
    $('.ohControls').innerHTML = tools;
    $('.mtActions').innerHTML = actions;
    if (button('confirm')) button('confirm').disabled = !zeroed;
    if (focus) button(focus)?.focus({ preventScroll: true });
  }
  function input(action, n) {
    const old = s.stage;
    change(s, action, n);
    if (old !== s.stage) {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (model) view({ probe: 'top', read: 'scale' }[s.stage] || 'home');
      $('.mtPanel').scrollTop = 0;
    }
    render(action === 'trim');
  }
  function pick(k) {
    if (k.startsWith('flat')) return input('pad', Number(k.at(-1)));
    if (k.startsWith('detach')) return input('detach', Number(k.at(-1)));
    if (['in', 'out', 'home', 'top', 'board', 'scale'].includes(k)) return view(k);
    if (k === 'jobs' || k === 'exit') return close(k === 'jobs');
    if (k === 'range') return input('range', ranges[(ranges.indexOf(s.range) + 1) % ranges.length]);
    if (k === 'trim') return input('trim', Math.min(10, s.zero + 1));
    if (k.startsWith('probe'))
      return input(s.stage === 'probe' ? 'pad' : 'touch', 2 + Number(k.at(-1)));
    if (/^[apsr]\d$/.test(k)) {
      const n = Number(k[1]);
      if (k[0] === 'r') return input('range', ranges[n]);
      if (k[0] === 's' && s.stage === 'probe')
        return input('pad', 2 * n + (s.tips[0] === n ? 1 : 0));
      return input({ a: 'specimen', s: 'sample', p: 'pad' }[k[0]], n);
    }
    input(k);
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    cancelAnimationFrame(frame);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const key = e.target.closest('button')?.dataset.ohm;
    if (key) pick(key);
  };
  d.oninput = (e) => {
    if (e.target.type === 'range') input('trim', Number(e.target.value));
  };
  d.onsubmit = (e) => {
    e.preventDefault();
    const text = $('form input').value.trim().replace(',', '.');
    input('check', /^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);
    $('form input')?.focus({ preventScroll: true });
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  d.onkeydown = (e) => e.stopPropagation();
  view('home');
  render();
  return close;
}
