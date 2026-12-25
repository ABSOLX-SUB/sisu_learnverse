import { metrologyPanel } from './metrology-panel.js';
import { gearDiagram } from './gears-profile.js';
import { gearsView } from './gears-view.js';
import {
  job,
  stages,
  newGears,
  pairs,
  gearAction,
  advance,
  free,
  progress,
  playback,
  layout,
  output,
} from './gears-state.js';
import { earned } from './workshop.js';
import './gears.css';

export function openGears({ t, saveScore, storage, locked, back }) {
  const s = newGears();
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළින්'),
    mesh: t('Mesh', 'දැති හමුව'),
    plan: t('Diagram', 'රූපය'),
  };
  const { d, b, $ } = metrologyPanel(t, 'S5', t('Gear ratios', 'දැති රෝද අනුපාතය'), views, {
    topic: t('Power transmission', 'බල සම්ප්‍රේෂණය'),
    page: job.page,
  });
  d.classList.add('grLab');
  const stage = $('.mtStage'),
    model = gearsView(stage, act, s);
  const btn = (k) => $('[data-vn="' + k + '"]');
  const input = t('Input', 'ආදානය'),
    out = t('Output', 'ප්‍රතිදානය'),
    turns = t('Turns', 'වට'),
    teeth = t('Teeth', 'දැති');
  const tr = (val) => t(...val.split(' / ')),
    actions = job.actions;
  const preview = locked
    ? t('Finish S4 to save stars.', 'තරු සුරැකීමට S4 අවසන් කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');

  const hint = t(
    'The input shaft drives the brass pinion. The larger steel gear receives its motion.',
    'ආදාන දණ්ඩ පිත්තල දැති රෝදය කරකවයි. විශාල වානේ රෝදයට එම චලනය ලැබේ.',
  );
  const guide = {
    demo: [
      t('Drive the gears', 'දැති රෝද කරකවන්න'),
      model
        ? t(
            'Drag the brass gear or press Play. Change the gear pair and compare the shaft speeds.',
            'පිත්තල රෝදය ඇද කරකවන්න හෝ ධාවනය කරන්න. රෝද යුගලය වෙනස් කර වේග සසඳන්න.',
          )
        : t('Press Play and compare the shaft speeds.', 'ධාවනය කර වේග සසඳන්න.'),
    ],
    driver: [
      t('Find the driver', 'ධාවකය සොයන්න'),
      t(
        'Which gear takes power from the motor? Select the 12-tooth driver.',
        'මෝටරයෙන් බලය ලබන දැති 12 ධාවකය තෝරන්න.',
      ),
    ],
    speed: [t('Set the motor speed', 'මෝටරයේ වේගය සකසන්න'), tr(actions[0].prompt)],
    count: [
      t('Follow one turn', 'එක් වටයක් නිරීක්ෂණය කරන්න'),
      t(
        'Press Play or advance one tooth at a time. Count how many teeth pass before the brass mark returns.',
        'ධාවනය කරන්න හෝ වරකට එක් දැත්තක් බැගින් කරකවන්න. පිත්තල රෝදයේ ලකුණ නැවත එන තෙක් පසු වන දැති ගණන් කරන්න.',
      ),
    ],
    flow: [t('Count teeth per minute', 'මිනිත්තුවක දැති ගණන'), tr(actions[1].prompt)],
    predict: [t('Predict the output', 'ප්‍රතිදානය අනුමාන කරන්න'), tr(actions[2].prompt)],
    run: [
      t('Test your prediction', 'අනුමානය පරීක්ෂා කරන්න'),
      t(
        'Run three input turns. Watch the two coloured marks and compare the turn counters.',
        'ආදාන වට තුනක් ධාවනය කරන්න. පාට ලකුණු දෙක බලා වට ගණන් සසඳන්න.',
      ),
    ],
    direction: [t('Check the direction', 'දිශාව පරීක්ෂා කරන්න'), tr(actions[3].prompt)],
    won: [t('Ratio verified', 'අනුපාතය තහවුරු කළා'), tr(job.example)],
  };
  const feedback = {
    driver: hint,
    speed: tr(actions[0].reason),
    flow: tr(actions[1].reason),
    predict: tr(actions[2].reason),
    direction: tr(actions[3].reason),
  };
  const hints = {
    driver: t('T is the number of teeth on a gear.', 'T යනු රෝදයේ දැති ගණනයි.'),
    speed: tr(actions[0].hint),
    count: t(
      'Slow playback changes only the viewing speed.',
      'මන්දගාමී දසුනෙන් වෙනස් වන්නේ පෙන්වන වේගය පමණි.',
    ),
    flow: tr(actions[1].hint),
    predict: tr(actions[2].hint),
    run: tr(actions[2].reason),
    direction: tr(actions[3].hint),
  };
  const main = (key, text) => b(key, text + ' →', 'vnMain');
  const cell = (title, val) => '<div><span>' + title + '</span><b>' + val + '</b></div>';
  const field = (id, name) => {
    const a = actions[id === 'rpm' ? 0 : 2];
    return (
      '<label for="grRange">' +
      name +
      '<output></output></label><div class="vnRange">' +
      b('less', '−', '', 'aria-label="− ' + a.step + ' rpm"') +
      '<input id="grRange" name="' +
      id +
      '" type="range" min="0" max="' +
      a.max +
      '" step="' +
      a.step +
      '">' +
      b('more', '+', '', 'aria-label="+ ' + a.step + ' rpm"') +
      '</div>'
    );
  };
  const choices = (i, order) =>
    order.map((j) => b('ans' + j, tr(actions[i].options[j]), 'vnSub')).join('');
  const data = $('.vnMeter');
  data.insertAdjacentHTML(
    'afterend',
    '<div class="grCounts"><div>' +
      input +
      ' · ' +
      turns +
      '<b></b></div><div>' +
      teeth +
      '<b></b></div><div>' +
      out +
      ' · ' +
      turns +
      '<b></b></div></div><div class="grPlay">' +
      b('play', '', 'vnMain') +
      b('tooth', t('+1 tooth', '+1 දැත්ත'), 'vnSub') +
      b('slow', '¼×', 'vnSub', 'aria-label="' + t('Quarter speed', 'වේගයෙන් හතරෙන් එකක්') + '"') +
      b('rewind', '↺', 'vnSub', 'aria-label="' + t('Rewind', 'මුලට') + '"') +
      '</div>',
  );
  const counters = Array.from(d.querySelectorAll('.grCounts b'));
  let view,
    diagram,
    frame = 0,
    last = 0;
  function show(id) {
    view = model ? id : 'plan';
    const flat = view === 'plan';
    stage.classList.toggle('vnFlat', flat);
    $('.vnDock').hidden = !model;
    $('.vnZoom').hidden = flat;
    for (const k of Object.keys(views)) btn(k).setAttribute('aria-pressed', k === view);
    if (flat) diagram = gearDiagram($('.vnGraphic'), layout(s), act);
    else model.view(view);
  }
  function render() {
    const k = s.stage;
    d.dataset.step = k;
    $('.mtStep').textContent =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : stages.indexOf(k) + 1 + ' / ' + stages.length;
    $('.vnTitle').innerHTML = '<h2>' + guide[k][0] + '</h2><p>' + guide[k][1] + '</p>';
    $('.grPlay').hidden = $('.grCounts').hidden = !playback(s);
    $('.vnInputs').innerHTML = free(s)
      ? field('rpm', input) +
        '<div class="grPairs">' +
        pairs.map(([n, m], i) => b('pair' + i, n + 'T  /  ' + m + 'T', 'vnSub')).join('') +
        '</div>' +
        b('idler', '', 'vnSub')
      : k === 'driver'
        ? b('output', t('Steel · 36 teeth', 'වානේ · දැති 36'), 'vnSub') +
          b('input', t('Brass · 12 teeth', 'පිත්තල · දැති 12'), 'vnSub')
        : k === 'speed'
          ? field('rpm', input)
          : k === 'flow'
            ? choices(1, [1, 0, 2])
            : k === 'predict'
              ? field('prediction', out)
              : k === 'direction'
                ? choices(3, [1, 2, 0])
                : '';
    $('.vnActions').innerHTML =
      k === 'demo'
        ? main('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න'))
        : k === 'won'
          ? main('jobs', t('Finish', 'අවසන් කරන්න'))
          : ['speed', 'predict'].includes(k)
            ? main('check', t('Check', 'පරීක්ෂා කරන්න'))
            : ['run', 'count'].includes(k)
              ? main('check', t('Continue', 'ඉදිරියට'))
              : '';
    $('.mtBase').textContent =
      k === 'won'
        ? saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : preview
        : t('Simulation · S5 · p. 75', 'ආදර්ශය · S5 · පි. 75');
    sync();
  }
  function sync() {
    const k = s.stage,
      [a, z] = pairs[s.pair];
    const rpm = (n) => Number(n.toFixed(2)) + ' rpm';
    data.innerHTML = free(s)
      ? cell(input + ' · ' + a + 'T', rpm(s.rpm)) + cell(out + ' · ' + z + 'T', rpm(output(s)))
      : k === 'driver'
        ? cell('A', '12 T') + cell('B', '36 T')
        : k === 'speed'
          ? cell(teeth, 12) + cell(input, rpm(s.rpm))
          : k === 'predict'
            ? cell(t('Teeth / min', 'දැති / මිනිත්තුව'), 1440) + cell(out, '36 T')
            : cell(input, rpm(s.rpm)) +
              (k === 'count' || k === 'flow'
                ? cell(t('Teeth / turn', 'වටයක දැති'), 12)
                : cell(out, rpm(output(s))));
    const range = $('#grRange');
    if (range) {
      range.value = s[range.name];
      $('output').textContent = rpm(Number(range.value));
      btn('less').disabled = range.value === range.min;
      btn('more').disabled = range.value === range.max;
    }
    if (free(s)) {
      pairs.forEach((p, i) => btn('pair' + i).setAttribute('aria-pressed', i === s.pair));
      btn('idler').textContent = s.idler
        ? t('− Remove idler', '− මැදි රෝදය ඉවත් කරන්න')
        : t('+ Add idler', '+ මැදි රෝදයක් යොදන්න');
      btn('idler').setAttribute('aria-pressed', s.idler);
    }
    const info = $('.vnNote');
    info.classList.toggle('vnWarn', !!s.note);
    info.textContent =
      feedback[s.note] ||
      (free(s)
        ? a +
          ' × ' +
          s.rpm +
          ' ÷ ' +
          z +
          ' = ' +
          rpm(output(s)) +
          ' · ' +
          (s.idler
            ? t('Two meshes, same direction.', 'සම්බන්ධතා දෙකකි. එකම දිශාවයි.')
            : t('One mesh, opposite directions.', 'එක් සම්බන්ධතාවකි. ප්‍රතිවිරුද්ධ දිශායි.'))
        : hints[k]);
    const controls = playback(s);
    btn('slow').setAttribute('aria-pressed', s.slow);
    btn('play').disabled = !s.rpm;
    btn('play').textContent = s.running
      ? t('Ⅱ Pause', 'Ⅱ නවතන්න')
      : progress(s)
        ? t('↻ Replay', '↻ නැවත')
        : t('▶ Play', '▶ ධාවනය');
    btn('tooth').disabled = progress(s);
    if (btn('check') && controls) btn('check').disabled = !progress(s);
    $('.vnStatus').dataset.running = s.running;
    $('.vnStatus').textContent = controls
      ? s.running
        ? (s.slow ? '¼×' : '1×') + '  ·  ' + t('Running', 'ධාවනය')
        : progress(s)
          ? t('Complete', 'සම්පූර්ණයි')
          : t('Stopped', 'නවතා ඇත')
      : a + 'T   /   ' + z + 'T';
    if (free(s) || k === 'run' || k === 'direction')
      $('.vnStatus').textContent += '   ·   ' + z / a + ' : 1';
    paint();
    if (s.running && !frame) {
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }
    if (!s.running && frame) {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  }
  function paint() {
    if (view === 'plan') diagram(s.travel);
    else model.update();
    const [a, z] = pairs[s.pair],
      distance = Math.abs(s.travel);
    const values = [
      (distance / a).toFixed(2),
      String(Math.floor(distance + 1e-8)),
      (distance / z).toFixed(2),
    ];
    counters.forEach((el, i) => {
      if (el.textContent !== values[i]) el.textContent = values[i];
    });
  }
  function tick(now) {
    frame = 0;
    advance(s, (now - last) / 1000);
    last = now;
    if (!s.running) {
      sync();
      return;
    }
    paint();
    frame = requestAnimationFrame(tick);
  }
  function act(key, v) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) {
      show(key);
      paint();
      return;
    }
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'less' || key === 'more') {
      const range = $('#grRange');
      v = Number(range.value) + (key === 'less' ? -1 : 1) * Number(range.step);
      key = range.name;
    }
    if (/^pair\d$/.test(key)) {
      v = Number(key.slice(-1));
      key = 'pair';
    }
    if (key === 'drag') {
      const playing = s.running;
      gearAction(s, key, v);
      if (playing) sync();
      else paint();
      return;
    }
    const before = s.stage;
    gearAction(s, key, v);
    if (key === 'reset' || before !== s.stage) {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      show(s.stage === 'count' ? 'mesh' : ['direction', 'run'].includes(s.stage) ? 'top' : 'home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      if (key === 'pair' || key === 'idler') {
        if (view === 'plan') show('plan');
        else {
          model.update();
          if (view === 'mesh') show('mesh');
        }
      }
      sync();
      if (s.note) $('.vnNote').scrollIntoView({ block: 'nearest' });
    }
  }
  function visibility() {
    if (document.hidden && s.running) act('play');
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    cancelAnimationFrame(frame);
    document.removeEventListener('visibilitychange', visibility);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  document.addEventListener('visibilitychange', visibility);
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn]');
    if (el) act(el.dataset.vn);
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
