import { metrologyPanel } from './metrology-panel.js';
import {
  job,
  newMicrometer,
  read,
  turn,
  travel,
  samples,
  mm,
  canTurn,
  stages,
  micrometerAction,
} from './micrometer-state.js';
import { micrometerView } from './micrometer-view.js';
import { micrometerScale, micrometerDiagram } from './micrometer-scale.js';
import { earned } from './workshop.js';
import './micrometer.css';

export function openMicrometer({ t, saveScore, storage, locked, back }) {
  const s = newMicrometer();
  const views = {
    home: '3D',
    faces: t('Contact', 'ස්පර්ශය'),
    dial: t('Drum', 'වටය'),
    scale: t('Scale', 'පරිමාණය'),
  };
  const { d, $, b } = metrologyPanel(
    t,
    'S4',
    t('Outside micrometer', 'බාහිර මයික්‍රෝමීටරය'),
    views,
  );
  d.classList.add('mcLab');
  const stage = $('.mtStage'),
    model = micrometerView(stage, act, s);
  const btn = (id) => $('[data-vn="' + id + '"]');
  const tr = (v) => t(...v.split(' / ')),
    a = job.actions;
  const preview = locked
    ? t('Finish S3 to save stars.', 'තරු සුරැකීමට S3 අවසන් කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const wire = () => t('Wire ', 'කම්බිය ') + s.wire;
  const reading = () => ['sleeve', 'thimble', 'size', 'won'].includes(s.stage);
  const selecting = () => ['sleeve', 'thimble'].includes(s.stage);
  const closed = () => s.gap === (s.loaded ? samples[s.wire] : 0);
  let view;
  function show(id) {
    view = model ? id : 'scale';
    const flat = view === 'scale';
    stage.classList.toggle('vnFlat', flat);
    $('.vnDock').hidden = !model;
    $('.vnZoom').hidden = flat;
    for (const k of Object.keys(views)) btn(k).setAttribute('aria-pressed', k === view);
    if (!flat) model.view(view);
  }
  const label = {
    demo: t('Measure a copper wire', 'තඹ කම්බියක් මනින්න'),
    pitch: t('One turn, 50 divisions', 'එක් වටයකට බෙදුම් 50 යි'),
    zero: t('Check the zero', 'ශූන්‍යය පරීක්ෂා කරන්න'),
    load: t('Insert the wire', 'කම්බිය තබන්න'),
    contact: t('Use the ratchet', 'රැචටය භාවිත කරන්න'),
    lock: t('Lock the spindle', 'දණ්ඩ අගුළු දමන්න'),
    sleeve: t('Read the sleeve', 'කඳේ පරිමාණය කියවන්න'),
    thimble: t('Read the thimble', 'වට පරිමාණය කියවන්න'),
    size: t('Calculate the diameter', 'විෂ්කම්භය ගණනය කරන්න'),
    won: t('Diameter verified', 'විෂ්කම්භය තහවුරු කළා'),
  };
  const sleeve = t('Sleeve', 'කඳ'),
    thimble = t('Thimble', 'වට පරිමාණය'),
    diameter = t('Diameter', 'විෂ්කම්භය');
  const turnHint = t(
    'Drag the silver drum up to close or down to open. Each full turn moves the spindle 0.50 mm.',
    'වැසීමට රිදී පැහැති වට කොටස ඉහළටත් විවෘත කිරීමට පහළටත් අදින්න. එක් වටයකට දණ්ඩ 0.50 mm චලනය වේ.',
  );
  const action = (key, title) => b(key, title + ' →', 'vnMain');
  const cell = (n, v) => '<div><span>' + n + '</span><b>' + v + '</b></div>';
  function scaleChoices() {
    const k = s.stage;
    const start = k === 'sleeve' ? 1 : { A: 20, B: 5, C: 42 }[s.wire];
    return Array.from({ length: 7 }, (_, i) => {
      const n = i + start;
      return (
        '<button type="button" data-num="' +
        (k === 'sleeve' ? turn * n : n) +
        '">' +
        (k === 'sleeve' ? (n / 2).toFixed(1) : n) +
        '</button>'
      );
    }).join('');
  }
  function input(id) {
    const size = id === 'size';
    const title = size ? diameter : t('Turn the thimble', 'වට පරිමාණය කරකවන්න');
    const range = size
      ? '<input type="text" autocomplete="off" inputmode="decimal" maxlength="6" placeholder="0.00" name="size" id="mcRange">'
      : '<input type="range" min="0" max="' + travel + '" step="1" name="gap" id="mcRange">';
    return (
      '<label for="mcRange">' +
      title +
      '<output>' +
      (size ? 'mm' : '') +
      '</output></label><div class="vnRange">' +
      b('less', '−', '', 'aria-label="− 0.01 mm"') +
      range +
      b('more', '+', '', 'aria-label="+ 0.01 mm"') +
      '</div>'
    );
  }
  function render() {
    d.dataset.step = s.stage;
    const k = s.stage,
      extra = s.wire !== 'A';
    const { sleeve: whole, thimble: part } = read(s.gap);
    const explanation = mm(whole) + ' + ' + part + ' × 0.01 mm = ' + mm(s.gap);
    const prompts = {
      demo: model ? turnHint : tr(job.example),
      pitch: tr(a[0].prompt),
      zero: t(
        'Close the empty gap until the spindle meets the fixed anvil. Inspect the scale. The two zeros should line up.',
        'දණ්ඩ ස්ථිර ඇණයට ස්පර්ශ වන තෙක් වසන්න. පරිමාණ දෙකේ බින්දු සමපාත දැයි බලන්න.',
      ),
      load: t(
        'Open the gap, then tap the copper wire in the tray or use the button.',
        'පරතරය වැඩි කර තැටියේ ඇති තඹ කම්බිය හෝ බොත්තම තෝරන්න.',
      ),
      contact: t(
        'Close gently until the spindle touches the wire. Then tap the gold ratchet three times.',
        'දණ්ඩ කම්බිය ස්පර්ශ කරන තෙක් සෙමින් වසන්න. ඉන්පසු රන් පැහැති රැචටය තුන් වරක් තෝරන්න.',
      ),
      lock: t(
        'The ratchet slipped while the spindle stayed still. Tap the brass lever to hold this reading.',
        'රැචටය කරකැවුණත් දණ්ඩ චලනය වූයේ නැහැ. කියවීම තබා ගැනීමට පිත්තල ලීවරය තෝරන්න.',
      ),
      sleeve: tr(a[1].prompt),
      thimble: tr(a[2].prompt),
      size: tr(a[3].prompt),
      won: extra ? explanation : tr(a[3].reason),
    };
    $('.mtStep').textContent =
      k === 'demo'
        ? t('Explore', 'ගවේෂණය')
        : k === 'won'
          ? extra
            ? wire() + ' ✓'
            : '★ ' + earned(s.errors) + ' / 3'
          : (extra ? wire() + ' · ' : '') + (stages.indexOf(k) + 1) + ' / ' + stages.length;
    $('.vnTitle').innerHTML = '<h2>' + label[k] + '</h2><p>' + prompts[k] + '</p>';
    $('.vnMarks').innerHTML = selecting() ? scaleChoices() : '';
    const wireButton = b('wire', '', 'vnSub');
    const clickButton = b('ratchet', '', 'vnSub');
    $('.vnInputs').innerHTML = canTurn(s)
      ? input('gap') +
        '<div class="mcTurns">' +
        b('backTurn', '− 0.50 mm', 'vnSub') +
        b('forwardTurn', '+ 0.50 mm', 'vnSub') +
        '</div>' +
        (k === 'demo' || k === 'load' ? wireButton : '') +
        (k === 'contact' || k === 'demo' ? clickButton : '')
      : k === 'pitch'
        ? [2, 0, 1].map((i) => b('ans' + i, a[0].options[i], 'vnSub')).join('')
        : k === 'size'
          ? input('size')
          : selecting()
            ? b('scale', t('Show scale', 'පරිමාණය බලන්න'), 'vnSub vnShow')
            : '';
    $('.vnActions').innerHTML =
      k === 'demo'
        ? action('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න'))
        : k === 'zero'
          ? action('check', t('Confirm zero', 'බින්දුව තහවුරු කරන්න'))
          : k === 'lock'
            ? action('lock', t('Lock spindle', 'අගුළු දමන්න'))
            : selecting() || k === 'size'
              ? action('check', t('Check', 'පරීක්ෂා කරන්න'))
              : k === 'won'
                ? (s.wire === 'C'
                    ? b('reset', t('Try again', 'යළි උත්සාහ කරන්න'), 'vnSub')
                    : b(
                        'practice',
                        t('Practise on wire ', 'වෙනත් කම්බියක් මනින්න · ') +
                          (s.wire === 'A' ? 'B' : 'C'),
                        'vnSub',
                      )) + action('jobs', t('Finish', 'අවසන් කරන්න'))
                : '';
    sync();
  }
  function sync(animate = false) {
    const k = s.stage,
      flat = view === 'scale';
    const r = read(s.gap);
    const diagram = !model && !reading() && !(s.stage === 'zero' && closed());
    if (flat) $('.vnGraphic').innerHTML = diagram ? micrometerDiagram(s) : micrometerScale(s);
    else model.update(animate);
    if ($('.vnShow')) $('.vnShow').hidden = flat;
    $('.vnStatus').textContent =
      flat && !diagram ? sleeve + '   /   ' + thimble : s.loaded ? wire() : t('Empty', 'හිස්');
    const state = closed()
      ? s.loaded
        ? t('Contact', 'ස්පර්ශයි')
        : t('Closed', 'වැසී ඇත')
      : t('Open', 'විවෘතයි');
    const resolution = t('Resolution', 'කුඩාම මිනුම');
    const clicks = t('Ratchet clicks', 'රැචට ශබ්ද');
    $('.vnMeter').innerHTML =
      k === 'demo'
        ? cell(sleeve, mm(r.sleeve)) + cell(thimble, r.thimble + ' × 0.01 mm')
        : k === 'pitch'
          ? cell(t('Pitch', 'පිච් අගය'), '0.50 mm') + cell(t('Divisions', 'බෙදුම්'), 50)
          : reading()
            ? k === 'won'
              ? cell(wire(), mm(s.gap)) + cell(t('Zero error', 'ශූන්‍ය දෝෂය'), '0.00 mm')
              : cell(sleeve, s.sleeve === null ? '—' : mm(s.sleeve)) +
                cell(thimble, s.thimble === null ? '—' : s.thimble + ' × 0.01 mm')
            : cell(s.loaded ? wire() : t('Spindle', 'දණ්ඩ'), state) +
              (s.loaded ? cell(clicks, s.clicks + ' / 3') : cell(resolution, mm(1)));
    if (canTurn(s)) {
      const e = $('#mcRange');
      e.value = s.gap;
      e.setAttribute('aria-valuetext', k === 'demo' ? mm(s.gap) : state);
      $('output').textContent = k === 'demo' ? mm(s.gap) : state;
      btn('less').disabled = btn('backTurn').disabled = closed();
      btn('more').disabled = btn('forwardTurn').disabled = s.gap === travel;
    }
    if (btn('wire'))
      btn('wire').textContent = s.loaded
        ? t('Remove wire', 'කම්බිය ඉවත් කරන්න')
        : t('Insert wire ', 'කම්බිය තබන්න · ') + s.wire;
    if (btn('ratchet')) {
      btn('ratchet').hidden = !s.loaded;
      btn('ratchet').textContent =
        t('Click ratchet', 'රැචටය කරකවන්න') + '  ·  ' + s.clicks + (k === 'demo' ? '' : ' / 3');
      btn('ratchet').className = closed() ? 'vnMain' : 'vnSub';
    }
    for (const el of d.querySelectorAll('button[data-num]'))
      el.setAttribute('aria-pressed', s[k] === Number(el.dataset.num));
    if (btn('check')) btn('check').disabled = k === 'zero' ? !closed() : s[k] === null;
    const info = $('.vnNote');
    info.classList.toggle('vnWarn', !!s.note);
    const feedback = {
      pitch: tr(a[0].reason),
      open: t(
        'The gap is too small. Open it farther before inserting the wire.',
        'පරතරය කුඩා වැඩියි. කම්බිය තැබීමට හකු තව විවෘත කරන්න.',
      ),
      close: t(
        'The wire is still loose. Close the gap first.',
        'කම්බිය තවම ලිහිල්. පළමුව පරතරය වසන්න.',
      ),
      sleeve:
        s.wire === 'A' ? tr(a[1].reason) : tr(a[1].hint) + ' ' + sleeve + ' = ' + mm(r.sleeve),
      thimble:
        s.wire === 'A'
          ? tr(a[2].reason)
          : thimble + ' = ' + r.thimble + ' × 0.01 mm = ' + mm(r.thimble),
      size:
        s.wire === 'A' ? tr(a[3].reason) : mm(r.sleeve) + ' + ' + mm(r.thimble) + ' = ' + mm(s.gap),
    };
    const hints = {
      demo: s.clicks
        ? t(
            'The ratchet slips at contact. The reading stays fixed.',
            'ස්පර්ශයේදී රැචටය ලිස්සයි. කියවීම වෙනස් නොවේ.',
          )
        : t(
            'Try one full turn with the ±0.50 mm buttons. Watch which reading changes.',
            '±0.50 mm බොත්තම් මඟින් වටයක් කරකවා වෙනස් වන කියවීම බලන්න.',
          ),
      pitch: tr(a[0].hint),
      zero: closed()
        ? t(
            'The datum meets 0. Zero error is 0.00 mm.',
            'යොමු රේඛාව 0 සමඟ සමපාතයි. ශූන්‍ය දෝෂය 0.00 mm යි.',
          )
        : tr(job.example),
      load:
        wire() +
        ' · ' +
        t(
          'The wire must clear both measuring faces.',
          'කම්බිය තැබීමට මුහුණත් අතර ප්‍රමාණවත් ඉඩ තබන්න.',
        ),
      contact: closed()
        ? t(
            'The ratchet limits the measuring force. Watch the gap as you click.',
            'රැචටය මිනුම් බලය සීමා කරයි. එය කරකවන විට පරතරය බලන්න.',
          )
        : t(
            'Use − for fine adjustments or move the slider left.',
            'සියුම් වෙනස්කම් සඳහා − ඔබන්න හෝ පාලකය වමට ගෙන යන්න.',
          ),
      lock: t('Locking prevents any further movement.', 'අගුළු දැමීමෙන් දණ්ඩ චලනය වීම වළකී.'),
      sleeve: tr(a[1].hint),
      thimble:
        s.wire === 'A'
          ? tr(a[2].hint)
          : t('Each small line is one division.', 'කුඩා රේඛාවකින් එක් බෙදුමක් පෙන්වයි.'),
      size: tr(a[3].hint),
      won:
        s.wire !== 'A'
          ? t('Practice only. Your S4 score is unchanged.', 'අමතර පුහුණුවකි. S4 ලකුණු වෙනස් නොවේ.')
          : saveScore && storage?.()
            ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
            : preview,
    };
    info.textContent = feedback[s.note] || hints[k];
  }
  function act(key, v) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) {
      show(key);
      sync();
      return;
    }
    if (key === 'in' || key === 'out') return model?.view(key);
    const before = s.stage;
    const animate = ['backTurn', 'forwardTurn', 'ratchet'].includes(key);
    if (['more', 'less', 'backTurn', 'forwardTurn'].includes(key)) {
      const delta = { more: 1, less: -1, backTurn: -turn, forwardTurn: turn }[key];
      if (before === 'size') {
        v = Math.min(travel, Math.max(0, (s.size ?? s.sleeve) + delta));
        $('#mcRange').value = (v / 100).toFixed(2);
        key = 'size';
      } else {
        v = s.gap + delta;
        key = 'gap';
      }
    }
    micrometerAction(s, key, v);
    if (before !== s.stage || key === 'reset') {
      if (s.stage === 'won' && s.wire === 'A') saveScore?.(earned(s.errors));
      show(reading() ? 'scale' : s.stage === 'lock' ? 'faces' : 'home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else sync(animate);
    if (s.note) $('.vnNote').scrollIntoView({ block: 'nearest' });
  }
  d.oninput = (e) => {
    const el = e.target;
    if (el.name === 'gap') return act('gap', Number(el.value));
    if (el.name === 'size') {
      const n = el.value.trim().replace(',', '.');
      const valid = /^\d+(?:\.\d{1,2})?$/.test(n) && Number(n) <= travel / 100;
      if (valid) act('size', Math.round(Number(n) * 100));
      else {
        s.size = null;
        s.note = '';
        sync();
        if (n)
          $('.vnNote').textContent = t(
            'Enter 0 to 6 mm with up to two decimals.',
            'දශම ස්ථාන දෙකක් දක්වා 0 සිට 6 mm අතර අගයක් දෙන්න.',
          );
      }
    }
  };
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn],[data-num]');
    if (!el) return;
    if (el.dataset.num !== undefined) act(s.stage, Number(el.dataset.num));
    else act(el.dataset.vn);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.name === 'size' && !btn('check').disabled) act('check');
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  show('home');
  render();
  return close;
}
