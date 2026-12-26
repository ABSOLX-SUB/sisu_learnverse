import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';

import {
  initial,
  advance,
  job,
  order,
  testing,
  complete,
  targets,
  recorded,
  canRecord,
  display,
  reading,
} from './transistor-state.js';
import { part, report, diagram } from './transistor-diagram.js';
import { transistorBench } from './transistor-model.js';
import './transistor.css';

export function openTransistor({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    board: t('Pins', 'අග්‍ර'),
    scale: t('Meter', 'මීටරය'),
    flow: t('Diagram', 'රූපය'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = metrologyPanel(
    t,
    job.code,
    t('Transistor tester', 'ට්‍රාන්සිස්ටර පරීක්ෂාව'),
    views,
    { topic: t('Analogue electronics', 'ප්‍රතිසම ඉලෙක්ට්‍රොනික විද්‍යාව'), page: job.page },
  );
  d.classList.add('bjLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  $('.vnMeter').setAttribute('aria-live', 'polite');
  const model = transistorBench(stage, act);
  let s = initial(),
    view = model ? 'home' : 'flow',
    frame;
  const tr = (v) => (v.includes(' / ') ? t(...v.split(' / ')) : v);
  const cell = (label, value) => `<div>${label}<b>${value}</b></div>`;
  const sub = (key, text, on) =>
    b(key, text, 'vnSub', on === undefined ? '' : `aria-pressed="${on}"`);
  const grid = (content, n = 3) => `<div class="bjGrid bj${n}">${content}</div>`;
  const quiz = (i, title, keys, sequence) => [
    title,
    tr(job.actions[i].prompt),
    sequence.map((n) => [keys[n], tr(job.actions[i].options[n])]),
    tr(job.actions[i].reason),
  ];
  const questions = {
    base: quiz(1, t('Find the base', 'පාදම හඳුනාගන්න'), ['2', '1', '3'], [1, 0, 2]),
    type: quiz(2, t('Identify the type', 'වර්ගය හඳුනාගන්න'), ['NPN', 'PNP', 'LED'], [1, 0, 2]),
    method: quiz(
      3,
      t('Two leads remain', 'ඉතිරි අග්‍ර දෙක'),
      ['diagram', 'drop', 'guess'],
      [1, 2, 0],
    ),
    collector: [
      t('Label the collector', 'සංග්‍රාහකය නම් කරන්න'),
      t(
        'Match the flat face and downward leads to the onsemi BC547B drawing. Which pin is C?',
        'onsemi BC547B රූපයට අනුව පැතලි පැත්ත ඉදිරියටත් අග්‍ර පහළටත් තබන්න. C අග්‍රය කුමක්ද?',
      ),
      [
        ['1', '1'],
        ['2', '2'],
        ['3', '3'],
      ],
      t(
        'With this flat face towards you, pin 1 is the collector, 2 the base and 3 the emitter.',
        'මෙම පැතලි පැත්ත ඔබ දෙසට ඇති විට 1 සංග්‍රාහකයයි, 2 පාදමයි, 3 විමෝචකයයි.',
      ),
    ],
    fault: [
      t('Diagnose QX', 'QX දෝෂය හඳුනාගන්න'),
      t(
        'With the base open, QX reads 0.01 V in both directions. The BC547B read OL. What does that suggest?',
        'පාදම විවෘතව තිබියදී QX දෙපසටම 0.01 V පෙන්වයි. BC547B හි OL ලැබුණි. ඔබේ නිගමනය කුමක්ද?',
      ),
      [
        ['normal', t('Normal NPN', 'සාමාන්‍ය NPN')],
        ['short', t('Suspect a C–E short', 'C–E ලුහුවීමක් සැක කරන්න')],
        ['pnp', t('Normal PNP', 'සාමාන්‍ය PNP')],
      ],
      t(
        'Near zero both ways with the base open suggests a collector–emitter short. Set QX aside for further checks.',
        'පාදම විවෘතව තිබියදී දෙපසටම ශුන්‍යයට ආසන්න අගයක් ලැබීම C–E ලුහුවීමක ලකුණකි. QX වැඩිදුර පරීක්ෂාවට වෙන් කරන්න.',
      ),
    ],
  };
  const prompts = {
    test: [
      t('Test all six directions', 'දිශා හයම මනින්න'),
      t(
        'Flat face up, pins 1–3 from left to right. Choose a pair or drag both probes. Record the reading.',
        'පැතලි පැත්ත ඉහළට තබා වමේ සිට 1–3 ලෙස අග්‍ර නම් කරන්න. තුඩු ඇද තබන්න හෝ යුගලයක් තෝරා කියවීම සටහන් කරන්න.',
      ),
    ],
    verify: [
      t('Check the reverse paths', 'ප්‍රතිවිරුද්ධ දිශා පරීක්ෂා කරන්න'),
      t(
        'Repeat 1→2 and 3→2. Then test C ↔ E both ways, leaving the base open. Record each result.',
        '1→2 හා 3→2 නැවත මනින්න. පාදම විවෘතව තබා C ↔ E දෙපසටම මැන අගයන් සටහන් කරන්න.',
      ),
    ],
    compare: [
      t('Test a second sample', 'දෙවන නිදර්ශකය මනින්න'),
      t(
        'QX has the same pin layout. Test its collector and emitter in both directions with pin 2 open.',
        'QX හි අග්‍ර පිහිටීම සමානයි. 2 විවෘතව තබා සංග්‍රාහකය හා විමෝචකය අතර දෙපසටම මනින්න.',
      ),
    ],
    free: [
      t('Compare samples', 'නිදර්ශක සසඳන්න'),
      t(
        'Try the same pair on all three samples. Reverse the probes to compare polarity.',
        'නිදර්ශක තුනේම එකම යුගලය මනින්න. ධ්‍රැවීයතාව සැසඳීමට තුඩු මාරු කරන්න.',
      ),
    ],
    won: [
      t('Transistor identified', 'ට්‍රාන්සිස්ටරය හඳුනාගත්තා'),
      t(
        'BC547B is NPN. Both junctions conducted with red on pin 2. The package drawing confirms 1 = C, 2 = B, 3 = E.',
        'BC547B යනු NPN වර්ගයකි. රතු තුඩ 2 මත ඇති විට සන්ධි දෙකම සන්නයනය විය. රූපයට අනුව 1 = C, 2 = B, 3 = E වේ.',
      ),
    ],
  };
  if (!model)
    prompts.test[1] = t(
      'Flat face up, pins 1–3 from left to right. Choose a pair and record the reading.',
      'පැතලි පැත්ත ඉහළට තබා වමේ සිට 1–3 ලෙස අග්‍ර නම් කරන්න. යුගලයක් තෝරා කියවීම සටහන් කරන්න.',
    );
  const polarity = t('Red (+) → Black (−)', 'රතු (+) → කළු (−)');
  function show(key, reset = true) {
    view = model || key === 'table' ? key : 'flow';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    $('.vnDock').hidden = !model && !complete(s);
    for (const id of Object.keys(views)) {
      const el = $(`[data-vn="${id}"]`);
      el.hidden = id === 'table' ? !complete(s) : !model && id !== 'flow';
      el.setAttribute('aria-pressed', id === view);
    }
    if (flat) graphic.innerHTML = view === 'table' ? report(s, t) : diagram(s, t);
    else if (reset) model.view(view);
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Test record', 'පරීක්ෂණ වාර්තාව')
        : part(s) + '   ·   ' + (s.moving ? '…' : display(reading(s)));
  }
  function render() {
    const k = s.stage,
      q = questions[k],
      [title, body] = q || prompts[k],
      pair = order(s),
      done = complete(s);
    let inputs = '',
      actions = '',
      hint = '',
      meter = '';
    $('.vnTitle').innerHTML = `<h2>${title}</h2><p>${body}</p>`;
    $('.mtStep').textContent = `★ ${earned(s.errors)} / 3`;
    if (testing(s)) {
      const free = k === 'free',
        keys = targets(s);
      const records = recorded(s);
      const value = s.moving ? '…' : display(reading(s));
      meter =
        cell(polarity, `${s.tips[1] ?? '–'} → ${s.tips[0] ?? '–'}`) +
        cell(t('Diode test', 'ඩයෝඩ පරීක්ෂාව'), value);
      if (free)
        inputs += grid(
          ['BC547B', 'PNP', 'QX']
            .map((name, i) => sub('sample' + i, name, s.sample === i))
            .join(''),
        );
      inputs += grid(
        keys
          .map((key) => {
            const seen = !free && records.includes(key);
            const result = seen ? display(k === 'compare' ? 0.01 : s.log[key]) : '';
            return b(
              key,
              `${key[0]} → ${key[1]}${free ? '' : `<small>${result || '—'}</small>`}`,
              'vnSub',
              `aria-pressed="${key === pair}"`,
            );
          })
          .join(''),
        keys.length === 6 ? 3 : 2,
      );

      inputs += grid(
        sub('swap', t('⇄ Reverse', '⇄ මාරු කරන්න')) +
          (free
            ? b('result', t('Results', 'ප්‍රතිඵල'), 'vnMain')
            : b(
                'record',
                `${t('Record', 'සටහන් කරන්න')}  ${records.length}/${keys.length}`,
                'vnMain',
                !canRecord(s) ? 'disabled' : '',
              )),
        2,
      );
      hint =
        k === 'verify'
          ? t(
              'C = 1   ·   B = 2   ·   E = 3. Expect OL for all four checks.',
              'C = 1   ·   B = 2   ·   E = 3. පරීක්ෂණ හතරටම OL අපේක්ෂා කරයි.',
            )
          : k === 'compare'
            ? t(
                'Compare with the original C ↔ E readings of OL.',
                'මුල් C ↔ E කියවීම් දෙකෙහිම ලැබුණු OL සමඟ සසඳන්න.',
              )
            : free && s.sample === 1
              ? t(
                  'PNP conducts with black on the base. Try 1 → 2 and 3 → 2.',
                  'PNP සඳහා කළු තුඩ පාදම මත තබන්න. 1 → 2 හා 3 → 2 මනින්න.',
                )
              : t(
                  'Read red first. OL means the meter detects no conduction at this test voltage.',
                  'මුලින් රතු තුඩේ අංකය කියවන්න. OL යනු මෙම වෝල්ටීයතාවේදී සන්නයනයක් නොපෙනීමයි.',
                );
      if (model)
        hint +=
          ' ' +
          t('Next probe', 'ඊළඟ අග්‍රය') +
          ' · ' +
          (s.selected ? t('Red', 'රතු') : t('Black', 'කළු'));
    } else if (q) {
      meter =
        k === 'fault'
          ? cell('BC547B · C ↔ E', 'OL') + cell('QX · C ↔ E', '0.01 V')
          : cell('2 → 1', display(s.log['21'])) + cell('2 → 3', display(s.log['23']));
      const buttons = q[2].map(([id, label]) => sub('answer-' + id, label)).join('');
      inputs = ['base', 'type', 'collector'].includes(k) ? grid(buttons) : buttons;
      hint = s.warn
        ? q[3]
        : k === 'collector'
          ? t('Front view, left to right · C   B   E', 'ඉදිරිපසින් වමේ සිට · C   B   E')
          : k === 'fault'
            ? ''
            : tr(job.actions[['', 'base', 'type', 'method'].indexOf(k)].hint);
    } else {
      meter = cell('2 → 1 · B–C', display(s.log['21'])) + cell('2 → 3 · B–E', display(s.log['23']));
      hint = questions.fault[3];
      actions =
        b('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුවට →'), 'vnMain') +
        grid(
          sub('save', t('Save report', 'වාර්තාව සුරකින්න')) +
            sub('explore', t('Compare samples', 'නිදර්ශක සසඳන්න')),
          2,
        );
    }
    $('.vnMeter').innerHTML = meter;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent = hint;
    note.classList.toggle('vnWarn', s.warn);
    $('.mtBase').textContent = !done
      ? base
      : locked
        ? t('Finish 3.3.2 to save stars.', 'තරු සුරැකීමට 3.3.2 අවසන් කරන්න.')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function settle() {
    cancelAnimationFrame(frame);
    const start = performance.now();
    function tick(now) {
      const u = Math.min(1, Math.max(0, (now - start) / 350));
      if (u === 1) {
        s.moving = false;
        model.update(s);
        const record = $('[data-vn="record"]');
        if (record) record.disabled = !canRecord(s);
        $('.vnMeter div:last-child b').textContent = display(reading(s));
        show(view, false);
      } else frame = requestAnimationFrame(tick);
      model.paint(0, u * u * (3 - 2 * u));
    }
    frame = requestAnimationFrame(tick);
  }
  function act(key) {
    if (key === 'jobs' || key === 'exit') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-ET-3.4.1.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    if (key === 'record' && s.moving) return;
    if (/^(probe|drop|pin|detach)/.test(key) && !testing(s)) return;
    const focus = document.activeElement?.dataset.vn,
      old = s.stage,
      before = s.tips.join();
    if (key === 'reset') s = initial();
    else advance(s, key);
    const changed = old !== s.stage || key === 'reset';
    if (old === 'fault' && s.stage === 'won' && !locked) saveScore?.(earned(s.errors));
    cancelAnimationFrame(frame);
    s.moving =
      !!model &&
      testing(s) &&
      view !== 'flow' &&
      (s.moving || before !== s.tips.join() || /^(drop|detach)/.test(key)) &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches;
    model?.update(s);
    if (s.moving) settle();
    else model?.paint(0, 1);
    render();
    show(
      changed ? (s.stage === 'won' ? 'table' : s.stage === 'collector' ? 'flow' : 'home') : view,
      changed,
    );
    if (changed) {
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (focus) $(`[data-vn="${focus}"]`)?.focus({ preventScroll: true });
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
  }
  d.onclick = (e) => {
    const key = e.target.closest('[data-vn]')?.dataset.vn;
    if (key) act(key);
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    cancelAnimationFrame(frame);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  model?.update(s);
  model?.paint(0, 1);
  show(view);
  return close;
}
