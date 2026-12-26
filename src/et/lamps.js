import { initialLamps, lampAction, lampReadings } from './lamps-state.js';
import { lampsView } from './lamps-view.js';
import { earned } from './workshop.js';
import './lamps.css';

const sockets = Array.from('ABCDEF');
const points = [
  [125, 105],
  [274, 105],
  [345, 105],
  [512, 105],
  [345, 251],
  [512, 251],
];
// Mirror the resistor in the schematic if its two interchangeable terminals were reversed.
function terminal(i, leads) {
  const reversed = leads[0] === 3 || leads[1] === 2;
  return points[i >= 4 && reversed ? 9 - i : i];
}
function circuit(s, r) {
  const wire = (d, amps, color = '#9eb5b2') =>
    `<path d="${d}" stroke="${color}"/>${amps ? `<path class="lpFlow" stroke="#98ffe4" stroke-width="4" stroke-dasharray="5 18" style="animation-duration:${0.56 / amps}s" d="${d}"/>` : ''}`;
  const bulb = (
    x,
    id,
    volts,
    amps,
  ) => `<circle cx="${x}" cy="105" r="32" stroke="#f0f1dc" fill="${volts > 6 ? '#ff8054' : '#ffbf45'}" fill-opacity="${Math.min(1, (volts * amps) / 7)}"/>
 <path d="M${x - 22} 83l44 44m0-44l-44 44" stroke="white"/>
 <g stroke="none" fill="white"><text x="${x}" y="44">${id}</text><text x="${x}" y="176" fill="${volts > 6 ? '#ffa980' : '#90fbdc'}">${volts.toFixed(2)} V</text><text x="${x}" y="204">${amps.toFixed(2)} A</text></g>`;
  const connections = s.leads
    .map((end, i) => {
      if (end === null) return '';
      const [x, y] = points[end],
        [u, w] = terminal(4 + i, s.leads);
      return wire(
        end === 2 ? `M${x} ${y}L${u} ${w}` : `M${u} ${w}L${x} ${y}`,
        r.bypass,
        i ? '#72a1ff' : '#ffbc50',
      );
    })
    .join('');
  return `<svg viewBox="0 0 600 360" aria-hidden="true" stroke-width="5" stroke-linecap="round" fill="none" font-size="22" font-family="monospace" text-anchor="middle">
 ${wire('M62 202V105H168', r.current)}
 ${wire('M232 105H345', r.current)}
 ${wire('M345 105H396', r.i2)}
 ${wire('M460 105H512', r.i2)}
 ${wire('M512 105H566V327H62V232', r.current)}
 <path d="M30 202H94M46 232H78" stroke="white"/>
 <text x="68" y="186" fill="#fff">+</text><text x="133" y="225" fill="white">12 V</text>
 <text x="203" y="298" fill="#98ffe4">${r.current.toFixed(2)} A</text>
 ${connections}
 ${wire('M345 251H391M465 251H512', r.bypass, '#fab748')}
 <rect x="391" y="237" width="74" height="28" stroke="#fab748"/>
 <text x="426" y="300" fill="#ffcc75">${s.resistance} Ω · ${r.bypass.toFixed(2)} A</text>
 ${bulb(200, 'L1 · 6 W', r.v1, r.current)}${bulb(428, 'L2 · 3 W', r.v2, r.i2)}
 </svg>`;
}
export function openLamps({ t, back, saveScore, storage, locked }) {
  const s = initialLamps(),
    d = document.createElement('dialog'),
    $ = (sel) => d.querySelector(sel);
  const button = (k, label, cls = '', active) =>
    `<button type="button" data-lp="${k}" class="${cls}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${label}</button>`;
  const title = t('Balance two lamps', 'පහන් දෙකේ වෝල්ටීයතා සමාන කරමු');
  d.className = 'mtLab ohLab ledLab lpLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${button('exit', '← ' + t('Back', 'ආපසු'))}<b>${t('DC Circuits', 'සරල ධාරා පරිපථ')}</b><span>ET &nbsp; / &nbsp; 7.3.1</span>${button('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="ldDrawing"></div>${sockets.map((k, i) => `<button data-lp="p${i}" data-port="${i}"><span>${k}</span></button>`).join('')}</div><div class="mtState"></div>
 <div class="mtTools">${button('in', '＋')}${button('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${button('home', t('Bench', 'වැඩපොළ'))}${button('top', t('Top', 'ඉහළ'))}${button('lamps', t('Lamps', 'පහන්'))}${button('diagram', t('Circuit', 'පරිපථය'))}</div></div></div>
 <div class="mtPanel"><div class="mtKicker">${saveScore ? t('DC WORKSHOP', 'DC වැඩමුළුව') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div><h2>${title}</h2>
 <div class="ldReadout"></div><div class="mtGuide"></div><div class="ohControls"></div><div class="mtNotice" role="status"></div><div class="mtActions"></div>
 <div class="mtBase"><small>${t('Simulation only. The model uses fixed hot resistances. Real filaments change resistance as they warm up.', 'අනුකරණය සඳහා රත් වූ පහන්වල ප්‍රතිරෝධ නියත ලෙස ගෙන ඇත. සැබෑ සූත්‍රිකා රත් වන විට ප්‍රතිරෝධය වෙනස් වේ.')}</small></div>
 </div></div>`;
  document.body.append(d);
  d.showModal();
  const host = $('.mtStage'),
    btn = (k) => $('[data-lp="' + k + '"]');
  let model,
    mode = 'home';
  try {
    model = lampsView(host, pick);
  } catch (err) {
    console.warn('Using circuit view', err);
  }
  if (!model) {
    mode = 'diagram';
    $('.mtViewport').classList.add('ohFlat');
  }
  btn('in').setAttribute('aria-label', t('Zoom in', 'විශාල කරන්න'));
  btn('out').setAttribute('aria-label', t('Zoom out', 'කුඩා කරන්න'));

  const rated = t(
    'Divide each power rating by 6 V. L1 needs 6 ÷ 6 = 1 A. L2 needs 3 ÷ 6 = 0.5 A.',
    'එක් එක් ජවය 6 V න් බෙදන්න. L1 සඳහා 6 ÷ 6 = 1 A හා L2 සඳහා 3 ÷ 6 = 0.5 A අවශ්‍යයි.',
  );
  const target = t(
    'L1 needs the full 1 A. Connect the resistor across L2 so 0.5 A goes through L2 and the other 0.5 A through the resistor.',
    'L1 සඳහා මුළු 1 A ම අවශ්‍යයි. L2 හා ප්‍රතිරෝධකය තුළින් 0.5 A බැගින් ගැලීමට L2 ට සමාන්තරව ප්‍රතිරෝධකය සවි කරන්න.',
  );
  const balance = t(
    'The resistor must carry 0.5 A at 6 V. R = 6 ÷ 0.5 = 12 Ω. This makes the parallel pair equivalent to 6 Ω, matching L1.',
    'ප්‍රතිරෝධකය හරහා 6 V දී 0.5 A ගැලිය යුතුයි. R = 6 ÷ 0.5 = 12 Ω. එවිට සමාන්තර සංයෝජනයේ ප්‍රතිරෝධය L1 මෙන් 6 Ω වේ.',
  );
  const heat = t(
    'Use the resistor current alone. 6 V × 0.5 A = 3 W. The lamps use 6 W + 3 W, so the supply delivers 12 W in total.',
    'ප්‍රතිරෝධකයේ ධාරාව පමණක් ගන්න. 6 V × 0.5 A = 3 W. පහන්වල ජවය 6 W + 3 W නිසා සැපයුමෙන් ලැබෙන මුළු ජවය 12 W වේ.',
  );
  const notes = {
    rated,
    target,
    heat,
    balance,
    wrongLamp: t(
      'A and B belong to L1. Use C and D on L2. Its lower rated current leaves 0.5 A for the bypass.',
      'A හා B අයත් වන්නේ L1 ටයි. L2 හි C හා D තෝරන්න. L2 සඳහා අඩු ධාරාවක් අවශ්‍ය නිසා ඉතිරි 0.5 A අතුරු මාර්ගයේ ගලයි.',
    ),
    pair: t(
      'Connect one resistor terminal to one lamp terminal. Try E to C and F to D.',
      'ප්‍රතිරෝධකයේ අග්‍රයක් පහනේ අග්‍රයකට සම්බන්ධ කරන්න. E හා C ද F හා D ද යා කරන්න.',
    ),
    missing: t(
      'Both leads must be connected across L2 before switching on.',
      'සැපයුම දීමට පෙර රැහැන් දෙකම L2 දෙපසට සම්බන්ධ කරන්න.',
    ),
    number: t('Enter a number in watts.', 'වොට් අගය ඇතුළත් කරන්න.'),
  };
  const copy = {
    demo: [
      t('Compare the lamps', 'පහන් සසඳමු'),
      t(
        'Try the series circuit, then add the bypass. Move the slider and watch both voltage readings. Each lamp is rated at 6 V.',
        'ශ්‍රේණි පරිපථය බලන්න. ඉන්පසු අතුරු මාර්ගය එක් කරන්න. සීරුමාරුව ගෙන යමින් වෝල්ටීයතා බලන්න. පහන් දෙකම 6 V සඳහායි.',
      ),
    ],
    rate: [
      t('Read the ratings', 'නාමික අගයන් කියවමු'),
      t(
        'L1 is rated 6 V, 6 W. L2 is rated 6 V, 3 W. Which needs more current at its rated voltage? Use I = P ÷ V.',
        'L1 පහන 6 V, 6 W යි. L2 පහන 6 V, 3 W යි. නාමික වෝල්ටීයතාවේදී වැඩි ධාරාවක් අවශ්‍ය කුමන පහනටද? I = P ÷ V යොදන්න.',
      ),
    ],
    observe: [
      t('Why 4 V and 8 V?', '4 V හා 8 V ලැබෙන්නේ ඇයි?'),
      t(
        'The hot resistances are 6 Ω and 12 Ω. The same current flows through both, so L2 gets twice the voltage of L1. Switch off before changing the circuit.',
        'රත් වූ පහන්වල ප්‍රතිරෝධ 6 Ω හා 12 Ω යි. දෙකෙහිම එකම ධාරාව ගලන නිසා L2 හි වෝල්ටීයතාව L1 මෙන් දෙගුණයකි. පරිපථය වෙනස් කිරීමට පෙර සැපයුම විසන්ධි කරන්න.',
      ),
    ],
    target: [
      t('Choose the bypass', 'අතුරු මාර්ගය තෝරමු'),
      t(
        'Which lamp should the resistor go across to carry the extra 0.5 A?',
        'අමතර 0.5 A ගෙන යාමට ප්‍රතිරෝධකය සමාන්තරව යෙදිය යුත්තේ කුමන පහනටද?',
      ),
    ],
    wire: [
      t('Connect the resistor', 'ප්‍රතිරෝධකය සම්බන්ධ කරමු'),
      t(
        'Tap E, then a terminal on L2. Connect F to the other side of L2. Tap a connected terminal to unplug it.',
        'E තෝරා L2 හි අග්‍රයක් තෝරන්න. F අනෙක් අග්‍රයට යා කරන්න. රැහැන ඉවත් කිරීමට සම්බන්ධ කළ අග්‍රය තෝරන්න.',
      ),
    ],
    tune: [
      t('Balance the voltages', 'වෝල්ටීයතා සමාන කරමු'),
      t(
        'Adjust the resistor until both lamps read 6.00 V. Check how the 1 A supply current splits in Circuit view.',
        'පහන් දෙකම 6.00 V පෙන්වන තෙක් ප්‍රතිරෝධය සකසන්න. පරිපථ දසුනේ 1 A ධාරාව බෙදෙන ආකාරය බලන්න.',
      ),
    ],
    heat: [
      t('Account for the heat', 'තාපය ලෙස පිටවන ජවය'),
      t(
        'The bypass carries 0.50 A at 6 V. How much power does the resistor dissipate as heat?',
        'අතුරු මාර්ගයේ 6 V දී 0.50 A ගලයි. ප්‍රතිරෝධකය තාපය ලෙස පිට කරන ජවය කීයද?',
      ),
    ],
    won: [t('Both lamps at 6 V', 'පහන් දෙකම 6 V යි'), heat],
  };
  const steps = ['rate', 'observe', 'target', 'wire', 'tune', 'heat'];
  function render(sliding = false) {
    const { stage, power, resistance, leads, selected } = s;
    const demo = stage === 'demo',
      won = stage === 'won',
      wire = stage === 'wire',
      flat = mode === 'diagram';
    const r = lampReadings(s);
    const focused = document.activeElement?.dataset.lp;
    host.classList.toggle('ldFlat', flat);
    for (const k of ['home', 'top', 'lamps', 'diagram'])
      btn(k).setAttribute('aria-pressed', mode === k);
    btn('in').disabled = btn('out').disabled = flat;
    $('.ldDrawing').innerHTML = flat ? circuit(s, r) : '';
    if (!flat) model.update(s);
    sockets.forEach((name, i) => {
      const el = btn('p' + i);
      el.hidden = !wire;
      el.setAttribute('aria-pressed', i === selected);
      el.classList.toggle('ldConnected', i < 4 ? leads.includes(i) : leads[i - 4] !== null);
      if (flat) {
        el.style.left = terminal(i, leads)[0] / 6 + '%';
        el.style.top = terminal(i, leads)[1] / 3.6 + '%';
      }
    });
    $('.mtState').innerHTML =
      `<i class="${power ? 'on' : ''}"></i>${power ? '12 V' : 'OFF'} · ${r.current.toFixed(2)} A`;
    const meter = (name, volts, amps) =>
      `<div class="${volts > 6 ? 'lpOver' : ''}"><small>${name}</small><b>${volts.toFixed(2)} V</b><span>${amps.toFixed(2)} A</span></div>`;
    $('.ldReadout').innerHTML =
      meter('L1 · 6 W', r.v1, r.current) +
      meter('L2 · 3 W', r.v2, r.i2) +
      `<div><small>${t('Bypass', 'අතුරු මඟ')}</small><b>${r.bridged ? resistance + ' Ω' : '—'}</b><span>${r.bypass.toFixed(2)} A</span></div>`;
    const [heading, details] = copy[stage];
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${demo ? t('EXPLORE', 'ගවේෂණය') : won ? '★ ' + earned(s.errors) + ' / 3' : steps.indexOf(stage) + 1 + ' / 6'}</span><h3>${heading}</h3><p>${details}</p>`;
    const row = (x) => '<div class="ohRow">' + x + '</div>';
    const main = (key, name) => button(key, name + ' →', 'mtMain');
    const toggle = button(
      'power',
      power ? t('Switch off', 'විසන්ධි කරන්න') : t('Switch on', 'සක්‍රිය කරන්න'),
      'mtSecondary',
    );
    const dial = `<label>4 Ω<input type="range" aria-label="${t('Bypass resistance', 'අතුරු ප්‍රතිරෝධය')}" min="4" max="24" step="2" value="${resistance}">24 Ω</label>`;
    let tools = '',
      actions = '',
      hint = '';
    if (demo) {
      tools =
        row(
          button('series', t('Series', 'ශ්‍රේණිගත'), '', !r.bridged) +
            button('parallel', t('With bypass', 'අතුරු මඟ සමඟ'), '', r.bridged) +
            toggle,
        ) + (r.bridged ? dial : '');
      actions = main('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න'));
    } else if (stage === 'rate' || stage === 'target') {
      tools = row(
        button('six', 'L1 · 6 W') +
          button('three', 'L2 · 3 W') +
          (stage === 'rate'
            ? button('same', t('Equal', 'සමානයි'))
            : button('both', t('Both', 'දෙකම'))),
      );
    } else if (stage === 'observe') actions = toggle;
    else if (wire) {
      tools = row(
        sockets.map((letter, i) => button('pin' + i, letter, '', selected === i)).join(''),
      );
      actions = row(button('clear', t('Clear leads', 'රැහැන් ඉවත් කරන්න')) + toggle);
      const pairs = leads
        .map((end, i) => (end === null ? '' : sockets[4 + i] + '–' + sockets[end]))
        .filter(Boolean);
      if (selected !== null) pairs.push(sockets[selected] + ' → ?');
      hint = pairs.join('   ·   ');
    } else if (stage === 'tune') {
      tools = dial;
      actions = main('confirm', t('Check voltages', 'වෝල්ටීයතා පරීක්ෂා කරන්න'));
    } else if (stage === 'heat') {
      tools = `<form><label><input type="text" autocomplete="off" inputmode="decimal" maxlength="10" aria-label="W" placeholder="0.0"> W</label><button class="mtMain">${t('Check', 'පරීක්ෂා කරන්න')}</button></form>`;
    } else if (won) {
      hint =
        saveScore && storage?.()
          ? t('Best stars saved to DC Circuits.', 'හොඳම තරු සුරැකුණි.')
          : locked
            ? t(
                'Finish the first four DC jobs to save stars.',
                'තරු සුරැකීමට මුල් DC කාර්ය හතර නිම කරන්න.',
              )
            : t('Preview only. Stars are not saved.', 'පෙරදසුනේ තරු සුරැකෙන්නේ නැත.');
      actions = main('jobs', t('Finish', 'අවසන් කරන්න'));
    }
    if (power && (demo || stage === 'tune' || stage === 'observe')) {
      hint =
        r.v1 === 6
          ? t(
              'Both at 6 V. L1 uses twice the power of L2.',
              'දෙකම 6 V යි. L1 හි ජවය L2 මෙන් දෙගුණයකි.',
            )
          : (r.v1 > 6 ? 'L1' : 'L2') + t(' exceeds its 6 V rating.', ' හි වෝල්ටීයතාව 6 V ඉක්මවයි.');
    }
    if (!sliding) {
      $('.ohControls').innerHTML = tools;
      $('.mtActions').innerHTML = actions;
    }
    $('.mtNotice').textContent = notes[s.note] || hint;
    $('.mtNotice').classList.toggle('mtWarn', !!s.note || r.v1 > 6 || r.v2 > 6);
    if (focused) btn(focused)?.focus({ preventScroll: true });
    if (s.note && !sliding) $('.mtNotice').scrollIntoView({ block: 'nearest' });
  }
  function act(action, n) {
    const old = s.stage;
    if (old === 'heat' && action !== 'check' && action !== 'reset') return;
    lampAction(s, action, n);
    if (old !== s.stage) {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      $('.mtPanel').scrollTop = 0;
      if (mode !== 'diagram') {
        mode = s.stage === 'wire' ? 'top' : 'home';
        model.view(mode);
      }
    }
    render();
  }
  function pick(k) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (['in', 'out'].includes(k)) return model?.view(k);
    if (['home', 'top', 'lamps', 'diagram'].includes(k)) {
      mode = k;
      if (k !== 'diagram') model?.view(k);
      return render();
    }
    if (/^r\d+$/.test(k)) {
      if (!['demo', 'tune'].includes(s.stage)) return;
      const ohms = 4 + Number(k.slice(1)) * 2;
      if (ohms !== s.resistance) act('adjust', ohms);
      return;
    }
    act(k.replace(/^pin/, 'p'));
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.lp;
    if (k) pick(k);
  };
  d.oninput = (e) => {
    if (e.target.type === 'range') {
      lampAction(s, 'adjust', Number(e.target.value));
      render(true);
    }
  };
  d.onsubmit = (e) => {
    e.preventDefault();
    const text = $('form input').value.trim().replace(',', '.');
    act('check', /^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);
    $('form input')?.focus({ preventScroll: true });
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  render();
  return close;
}
