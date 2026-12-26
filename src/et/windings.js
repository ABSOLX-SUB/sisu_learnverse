import { metrologyPanel } from './metrology-panel.js';
import { earned } from './workshop.js';
import { pairs } from './machines.js';
import {
  advance,
  fitted,
  job,
  newWindings,
  questions,
  reading,
  steps,
  testing,
} from './windings-state.js';
import { windingBench } from './windings-model.js';
import { diagram } from './windings-diagram.js';
import './windings.css';

export function openWindings({ t, saveScore, storage, locked, back }) {
  const tr = (v) => t(...v.split(' / '));
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළින්'),
    shaft: t('Shaft', 'අක්ෂය'),
    diagram: t('Diagram', 'සටහන'),
  };
  const { d, $, b } = metrologyPanel(t, job.code, t('Motor windings', 'මෝටර් එතුම්'), views, {
    topic: t('Electrical machines', 'විදුලි යන්ත්‍ර'),
    page: job.page,
  });
  d.classList.add('wdLab');
  const stage = $('.mtStage'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  let s = newWindings(),
    view,
    frame,
    angle = 0,
    time = 0;
  const model = windingBench(stage, act);
  const main = t('Main', 'ප්‍රධාන'),
    aux = t('Auxiliary', 'සහායක');
  const guide = {
    meter: [
      t('Find the two windings', 'එතුම් දෙක සොයන්න'),
      t(
        'Four terminals lead to two hidden coils. Tap the meter dial to select resistance (Ω).',
        'අග්‍ර හතර සම්බන්ධ වන්නේ සැඟවුණු දඟර දෙකකටයි. ප්‍රතිරෝධය (Ω) තේරීමට මීටරයේ වටකුරුව ඔබන්න.',
      ),
      t(
        'Virtual test only. The motor is isolated and the capacitor is disconnected.',
        'මෙය අනුකරණයකි. මෝටරය සැපයුමෙන් වෙන් කර ධාරිත්‍රකය විසන්ධි කර ඇත.',
      ),
    ],
    probe: [
      t('Test all six pairs', 'යුගල හයම මනින්න'),
      t(
        'Tap two terminals per reading. Black connects first, then red.',
        'අග්‍ර දෙකක් තෝරන්න. මුලින් කළු අග්‍රයත් පසුව රතු අග්‍රයත් යෙදේ.',
      ),
      t(
        'OL means an open path. A number in Ω indicates continuity. AB and BA count once.',
        'OL යනු විවෘත පථයකි. Ω අගයක් ලැබුණොත් පථය අඛණ්ඩයි. AB හා BA එකම පරීක්ෂාවයි.',
      ),
    ],
    paths: [t('Read the results', 'ප්‍රතිඵල බලන්න')],
    identify: [t('Check the motor diagram', 'මෝටර් සටහන බලන්න')],
    cap: [
      t('Model the start circuit', 'ආරම්භක පරිපථය'),
      t(
        'The meter is disconnected. Select the auxiliary branch for the capacitor symbol.',
        'මීටරය විසන්ධි කර ඇත. ධාරිත්‍රක සංකේතය සඳහා සහායක ශාඛාව තෝරන්න.',
      ),
      tr(job.actions[2].reason),
    ],
    spin: [
      t('Watch the shaft', 'අක්ෂය බලන්න'),
      t(
        'Start the simulation. Follow the long yellow mark from the shaft end as the rotor speeds up.',
        'අනුකරණය අරඹන්න. අක්ෂයේ කෙළවරින් බලා භ්‍රමකයේ දිග කහ සලකුණ නිරීක්ෂණය කරන්න.',
      ),
      t(
        'Slow motion. The two windings are offset in space. Their currents peak at different times, producing starting torque.',
        'මන්ද චලනයකි. වෙනස් පිහිටීම් ඇති එතුම් දෙකේ ධාරා වෙනස් වේලාවලදී උපරිම වීමෙන් ආරම්භක ව්‍යාවර්තය ඇති වේ.',
      ),
    ],
    direction: [
      t('Which way did it turn?', 'කුමන දිශාවටද?'),
      t(
        'Read the rotation from the shaft end. Replay if you missed the start.',
        'අක්ෂ කෙළවරින් බලා දිශාව තෝරන්න. අවශ්‍ය නම් නැවත බලන්න.',
      ),
      t(
        'Keep the same viewpoint. Looking from the opposite end reverses the apparent direction.',
        'එකම කෙළවරින් බලන්න. අනෙක් කෙළවරින් බැලූ විට දිශාව ප්‍රතිවිරුද්ධ ලෙස පෙනේ.',
      ),
    ],
    phase: [t('Compare the currents', 'ධාරා සසඳන්න')],
    won: [
      t('Windings identified', 'එතුම් හඳුනා ගත්තා'),
      tr(job.actions[3].reason),
      tr(job.actions[2].reason),
    ],
  };
  const cell = (k, v) => '<div><span>' + k + '</span><b>' + v + '</b></div>';
  const action = (key, text) => b(key, text, 'vnMain');
  const replay = b('replay', t('↻ Replay start', '↻ යළි බලන්න'), 'vnSub');
  function draw() {
    model?.update(s);
    if (view === 'diagram') $('.vnGraphic').innerHTML = diagram(s, t);
    turn(angle);
    trace(time);
  }
  function show(id) {
    view = model ? id : 'diagram';
    const flat = view === 'diagram';
    stage.classList.toggle('vnFlat', flat);
    $('.vnDock').hidden = !model;
    $('.vnZoom').hidden = flat;
    for (const k of Object.keys(views))
      $('[data-vn="' + k + '"]').setAttribute('aria-pressed', k === view);
    if (!flat) model.view(view);
    draw();
  }
  function turn(a) {
    angle = a;
    if (view === 'diagram')
      $('.wdRotor')?.setAttribute('transform', 'rotate(' + (a * 180) / Math.PI + ')');
    else model.turn(a);
  }

  function trace(x) {
    time = x;
    const cursor = $('.wdCursor');
    if (!cursor) return;
    cursor.setAttribute('transform', 'translate(' + (65 + 360 * x) + ',389)');
    cursor
      .querySelectorAll('circle')
      .forEach((dot, i) =>
        dot.setAttribute('cy', -52 * Math.sin(3 * Math.PI * x + (i * Math.PI) / 2)),
      );
  }
  function sweep() {
    cancelAnimationFrame(frame);
    show('diagram');
    const start = performance.now();
    function tick(now) {
      const x = Math.min(1, (now - start) / 4800);
      trace(x);
      if (x < 1) frame = requestAnimationFrame(tick);
    }
    tick(start);
  }
  function spin() {
    cancelAnimationFrame(frame);
    show('shaft');
    const start = performance.now();
    function tick(now) {
      const x = Math.min(1, (now - start) / 5600);
      // Three slow turns with a smooth run-up and run-down.
      turn(6 * Math.PI * x * x * (3 - 2 * x));
      if (x < 1) frame = requestAnimationFrame(tick);
    }
    tick(start);
  }
  function render() {
    const k = s.stage,
      count = Object.keys(s.log).length,
      score = earned(s.errors);
    const question = job.actions[questions[k]];
    const [title, prompt, help] = guide[k];
    let message = help,
      inputs = '',
      actions = '';
    $('.mtStep').textContent = '★ ' + score + ' / 3';
    $('.vnTitle').innerHTML =
      '<h2>' + title + '</h2><p>' + (question ? tr(question.prompt) : prompt) + '</p>';
    $('.vnStatus').textContent =
      'ET   /   ' + job.code + '   ·   ' + Math.min(steps.indexOf(k) + 1, 8) + ' / 8';
    $('.vnMeter').innerHTML =
      testing(s) || k === 'meter'
        ? cell(
            t('Meter', 'මීටරය') + '   ' + [...s.leads].join('–'),
            k === 'meter' ? 'OFF' : s.leads.length === 2 ? reading(s.leads) : 'OL',
          ) + cell(t('Pairs tested', 'මැනූ යුගල'), count + ' / 6')
        : cell(main, 'AB · ' + s.log.AB) + cell(aux, 'CD · ' + s.log.CD);
    if (k === 'meter') actions = action('ohm', t('Set meter to Ω', 'මීටරය Ω වෙත හරවන්න'));
    if (k === 'probe') {
      inputs =
        '<div class="wdPads">' +
        [...'ABCD']
          .map((p) =>
            b(
              p,
              p,
              'vnSub ' + (s.leads[1] === p ? 'wdRed' : ''),
              'aria-pressed="' + s.leads.includes(p) + '"',
            ),
          )
          .join('') +
        '</div>' +
        b('clear', t('Lift probes', 'අග්‍ර ඉවත් කරන්න'), 'vnSub wdClear');
      actions = b(
        'review',
        t('Review readings →', 'කියවීම් බලන්න →'),
        'vnMain',
        count < 6 ? 'disabled' : '',
      );
    }
    if (testing(s))
      inputs +=
        '<div class="wdLog">' +
        pairs
          .map(
            (p) =>
              '<div class="' +
              (s.log[p] && s.log[p] !== 'OL' ? 'wdPath' : '') +
              '">' +
              p +
              '<b>' +
              (s.log[p] || '—') +
              '</b></div>',
          )
          .join('') +
        '</div>';
    if (question) {
      const order = k === 'paths' ? [1, 0, 2] : k === 'identify' ? [2, 1, 0] : [0, 2, 1];
      inputs += order.map((i) => b('ans' + i, tr(question.options[i]), 'vnSub')).join('');
      message = s.warn
        ? tr(question.reason)
        : k === 'phase'
          ? t(
              'Yellow is AB and green is CD. Compare when the peaks occur in this idealised example.',
              'කහ AB යි. කොළ CD යි. මෙම සරල ආකෘතියේ උපරිම අගයන් ලැබෙන වේලා සසඳන්න.',
            )
          : tr(question.hint);
    }
    if (k === 'cap') {
      inputs = b('AB', 'AB   ─┤├─', 'vnSub') + b('CD', 'CD   ─┤├─', 'vnSub');
      if (s.warn)
        message = t(
          'AB is the main winding. Select CD so the capacitor shifts the auxiliary current.',
          'AB ප්‍රධාන එතුමයි. සහායක ධාරාවේ කලාව වෙනස් කිරීමට CD තෝරන්න.',
        );
    }
    if (k === 'spin') actions = action('start', t('▶ Start simulation', '▶ අනුකරණය අරඹන්න'));
    if (k === 'direction') {
      inputs =
        b('ccw', t('Anticlockwise', 'වාමාවර්තව'), 'vnSub') +
        b('cw', t('Clockwise', 'දක්ෂිණාවර්තව'), 'vnSub');
      actions = replay;
      if (s.warn)
        message = t(
          'From the shaft end the mark moves from 12 towards 3 on a clock face. That is clockwise.',
          'අක්ෂය දෙසින් බැලූ විට සලකුණ ඔරලෝසුවේ 12 සිට 3 දෙසට යයි. එය දක්ෂිණාවර්තයි.',
        );
    }
    if (k === 'won') actions = replay + action('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    if (k === 'phase' || k === 'won')
      inputs += b('trace', t('▷ Trace both currents', '▷ ධාරා දෙකම බලන්න'), 'vnSub');
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.classList.toggle('vnWarn', s.warn);
    note.textContent = message;
    $('.mtBase').textContent =
      k !== 'won'
        ? base
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : locked
            ? t('Finish the previous job to save stars.', 'තරු සුරැකීමට පෙර වැඩය අවසන් කරන්න.')
            : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
    draw();
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'trace') return sweep();
    if (key === 'replay') return spin();
    const old = s.stage;
    if (key === 'reset') {
      s = newWindings();
      time = 0;
      angle = 0;
      show('home');
    } else advance(s, key);
    if (old !== s.stage || key === 'reset') {
      cancelAnimationFrame(frame);
      if (['identify', 'cap'].includes(s.stage)) show('diagram');
      if (s.stage === 'spin') show('shaft');
      if (s.stage === 'phase') {
        turn(0);
        sweep();
      }
      if (s.stage === 'direction') spin();
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      render();
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else if (s.warn || s.stage === 'probe') {
      const focus = d.activeElement?.dataset.vn;
      render();
      if (focus) $('[data-vn="' + focus + '"]')?.focus({ preventScroll: true });
      if (s.warn) note.scrollIntoView({ block: 'nearest' });
    }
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
  show('home');
  render();
  return close;
}
