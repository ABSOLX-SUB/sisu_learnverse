import { drawer } from '../et/projection.js';
import { benchFrame, led, time } from './iot-models.js';

export function initial(network) {
  return {
    network,
    online: !network,
    light: 401,
    hold: false,
    on: false,
    history: [],
    trail: [],
    reveal: true,
  };
}
export function update(s, action, value) {
  if (action === 'light' || action === 'rule') {
    if (action === 'rule') s.hold = value;
    if (action === 'light') s.light = value;
    s.on = led(s.light, s.hold, s.on);
    if (action === 'light' || s.trail.at(-1)?.on !== s.on)
      s.trail = [...s.trail.slice(-4), { light: s.light, on: s.on }];
  }
  if (action === 'link') {
    s.online = !s.online;
    if (s.online) for (const row of s.history) row.received ??= s.history.length * 5;
  }
  if (action === 'sample') {
    for (let i = 0; i < value && s.history.length < 12; i++) {
      const minute = (s.history.length + 1) * 5;
      s.history.push({ minute, light: s.light, on: s.on, received: s.online ? minute : null });
    }
  }
  return s;
}

export function openSimulator(id, t) {
  const net = id === 'iotLink';
  let s = initial(net),
    rotation = 0,
    frame;
  const d = document.createElement('dialog');
  d.className = 'iotLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-labelledby', 'iotTitle');
  const presets = net ? [300, 400, 720] : [379, 399, 400, 401, 421];
  d.innerHTML = `<div class="iotHead"><b id="iotTitle">${t('Sensor lab', 'සංවේදක විද්‍යාගාරය')} · ${net ? '11.2' : '11.1'}</b><button data-again aria-label="${t('Reset', 'යළි අරඹන්න')}">↺ <span>${t('Reset', 'යළි අරඹන්න')}</span></button><button data-close aria-label="${t('Close', 'වසන්න')}">✕</button></div>
 <div class="iotBody"><div class="iotScene"><canvas width="840" height="640" role="img" aria-label="${net ? t('Classroom, gateway and remote monitor', 'පන්ති කාමරය, ජාල පිවිසුම හා දුරස්ථ පුවරුව') : t('Light sensor, controller and LED', 'ආලෝක සංවේදකය, පාලකය හා LED')}"></canvas>
 <div class="iotRotate"><button data-turn="-1" aria-label="${t('Rotate left', 'වමට')}">↶</button><button data-turn="1" aria-label="${t('Rotate right', 'දකුණට')}">↷</button></div></div>
 <section><h2>${net ? t('One hour offline', 'ජාලය නැති පැයක්') : t('Stop the flicker', 'නැවත නැවත දැල්වීම වළකමු')}</h2>
 <p>${net ? t('Change the light, save five minutes at a time and reconnect. Compare the time measured with the time received.', 'ආලෝකය වෙනස් කර මිනිත්තු පහ බැගින් දත්ත සටහන් කර යළි සම්බන්ධ කරන්න. මිනුම ගත් හා ලැබුණු වේලාවන් සසඳන්න.') : t('Try 399 and 401 in turn. Switch to two thresholds, start at 379 and repeat. Watch the LED at 421.', '399 හා 401 මාරුවෙන් මාරුවට යොදන්න. සීමා දෙක තෝරා 379 න් පටන් ගෙන නැවත උත්සාහ කරන්න. 421 දී LED එක බලන්න.')}</p>
 <div class="iotRead"><label for="iotLight">${t('Light', 'ආලෝකය')} · ADC <b></b></label><output aria-live="polite"></output></div>
 <input id="iotLight" min="0" max="1023" type="range">
 <div class="iotPresets">${presets.map((x) => '<button data-val="' + x + '">' + x + '</button>').join('')}</div>
 ${
   net
     ? `<div class="iotClock"><strong></strong><button data-link></button></div>
 <div class="iotPresets"><button data-sample="1">+ 5 min</button><button data-sample="12">${t('Run to 10:00', '10:00 තෙක්')}</button></div>`
     : `<div class="iotPresets"><button data-rule="0">${t('One threshold', 'එක් සීමාවක්')}</button><button data-rule="1">${t('Two thresholds', 'සීමා දෙකක්')}</button></div>`
 }
 <div class="iotNote" aria-live="polite"></div>
 </section></div>
 <div class="iotLog"></div>`;
  document.body.append(d);
  d.showModal();
  const $ = (sel) => d.querySelector(sel);
  const canvas = $('canvas'),
    paint = drawer(canvas);
  const light = $('#iotLight'),
    log = $('.iotLog');
  function draw() {
    const count = s.history.length,
      sent = s.history.filter((r) => r.received !== null).length;
    const scene = benchFrame({ ...s, k: net ? count / 12 : s.light / 1023, count, sent }, rotation);
    paint(scene.parts);
    scene.lettering(canvas, t);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(draw);
    light.value = s.light;
    $('.iotRead b').textContent = s.light;
    $('output').textContent = 'LED ' + (s.on ? 'ON' : 'OFF');
    $('output').classList.toggle('lit', s.on);
    for (const b of d.querySelectorAll('[data-val]'))
      b.setAttribute('aria-pressed', Number(b.dataset.val) === s.light);
    const note = $('.iotNote');
    if (!net) {
      for (const b of d.querySelectorAll('[data-rule]'))
        b.setAttribute('aria-pressed', Number(b.dataset.rule) === Number(s.hold));
      note.textContent = s.hold
        ? t(
            'Below 380 → ON · Above 420 → OFF. From 380 to 420 keep the last output.',
            '380 ට අඩු නම් ON · 420 ට වැඩි නම් OFF. 380 සිට 420 දක්වා පෙර තත්ත්වය තබන්න.',
          )
        : t('Below 400 → ON · 400 and above → OFF', '400 ට අඩු නම් ON · 400 හෝ වැඩි නම් OFF');
      log.innerHTML =
        '<b>' +
        t('Recent readings', 'මෑත කියවීම්') +
        '</b>' +
        s.trail.map((r) => '<span>' + r.light + ' → ' + (r.on ? 'ON' : 'OFF') + '</span>').join('');
      return;
    }
    const count = s.history.length,
      waiting = s.history.filter((r) => r.received === null).length;
    $('.iotClock strong').textContent = time(count * 5);
    $('[data-link]').textContent = s.online
      ? t('Disconnect', 'විසන්ධි කරන්න')
      : t('Reconnect', 'යළි සම්බන්ධ කරන්න');
    for (const b of d.querySelectorAll('[data-sample]')) b.disabled = count === 12;
    note.textContent =
      (s.online ? t('Online', 'සක්‍රියයි') : t('Offline', 'අක්‍රියයි')) +
      ' · ' +
      waiting +
      ' ' +
      t('waiting', 'රැඳී ඇත') +
      ' · ' +
      (count - waiting) +
      ' ' +
      t('delivered', 'ලැබිණි');
    const heads = [
      t('Measured', 'මිනුම ගත් වේලාව'),
      'ADC',
      'LED',
      t('Received', 'ලැබුණු වේලාව'),
      t('Delay', 'ප්‍රමාදය'),
    ];
    log.innerHTML = count
      ? '<table><thead><tr>' +
        heads.map((h) => '<th>' + h + '</th>').join('') +
        '</tr></thead><tbody>' +
        s.history
          .map(
            (r) =>
              '<tr><td>' +
              time(r.minute) +
              '</td><td>' +
              r.light +
              '</td><td>' +
              (r.on ? 'ON' : 'OFF') +
              '</td><td>' +
              (r.received === null ? '—' : time(r.received)) +
              '</td><td>' +
              (r.received === null
                ? t('Queued', 'රැඳී ඇත')
                : r.received === r.minute
                  ? t('Live', 'සජීවී')
                  : '+' + (r.received - r.minute) + ' min') +
              '</td></tr>',
          )
          .join('') +
        '</tbody></table>'
      : t('The first reading will be taken at 09:05.', 'පළමු කියවීම 09:05 ට ලබා ගනී.');
  }
  light.oninput = () => {
    update(s, 'light', light.valueAsNumber);
    refresh();
  };
  d.onclick = (e) => {
    const a = e.target.closest('button')?.dataset;
    if (!a) return;
    if ('close' in a) return d.close();
    if ('again' in a) {
      s = initial(net);
      rotation = 0;
    }
    if ('turn' in a) rotation += (a.turn * Math.PI) / 4;
    if ('val' in a) update(s, 'light', Number(a.val));
    if ('rule' in a) update(s, 'rule', a.rule === '1');
    if ('sample' in a) update(s, 'sample', Number(a.sample));
    if ('link' in a) update(s, 'link');
    refresh();
  };
  d.onclose = () => {
    cancelAnimationFrame(frame);
    d.remove();
  };
  refresh();
  return () => d.close();
}
