import { ledAction, initialLed, current, sockets, resistors } from './led-state.js';
import { ledView } from './led-view.js';
import { earned } from './workshop.js';
import './led.css';

function circuit(s) {
  const ma = current(s);
  const lines = s.leads
    .map((end, i) => {
      if (end === null) return '';
      const y = i ? 278 : 82,
        z = end === 2 ? 82 : 278;
      return `<path stroke="#253336" stroke-width="15" d="M120 ${y} L310 ${z}"/><path stroke="${i ? '#91abbc' : '#ff705a'}" d="M120 ${y} L310 ${z}"/>`;
    })
    .join('');
  return `<svg viewBox="0 0 600 360" aria-hidden="true">
 <g fill="none" stroke="#d6e8e5" stroke-width="5" stroke-linejoin="round">
 <path d="M120 82V112 L${s.power ? '120' : '81'} 154 M120 154V173M89 173H151 M103 192H137 M120 192V278"/>
 ${lines}
 <path d="M310 82H350 M476 82H518V176 M518 209V278H310"/>
 ${s.resistance && s.stage !== 'place' ? '<path d="M350 82l10 -16 20 32 20 -32 20 32 20 -32 20 32 16 -16"/>' : ''}
 <circle fill="#ff3518" stroke="none" opacity="${ma / 34}" cx="518" cy="194" r="${36 + ma}"/>
 <path fill="${ma ? '#ff5937' : 'none'}" d="M494 176H542L518 209Z M493 209H543"/>
 <path stroke-width="3" d="M544 184l21 -16m-10 0h10v10 M552 201l21 -16m-10 0h10v10"/>
 </g><g font-size="21" font-weight="bold" fill="#fff" text-anchor="middle"><text x="62" y="191">5 V</text><text x="413" y="42">${s.resistance && s.stage !== 'place' ? s.resistance + ' Ω' : 'R ?'}</text><text x="439" y="199">LED</text><text x="300" y="340">${ma} mA</text></g></svg>`;
}
export function openLed({ t, back, saveScore, storage, locked }) {
  const s = initialLed(),
    d = document.createElement('dialog'),
    $ = (sel) => d.querySelector(sel);
  const button = (k, label, cls = '', active) =>
    `<button type="button" data-led="${k}" class="${cls}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${label}</button>`;
  const title = t('LED series circuit', 'LED ශ්‍රේණි පරිපථය');
  const copy = {
    demo: [
      t('Compare brightness', 'දීප්තිය සසඳන්න'),
      t(
        'Select a resistor from the tray. Watch the current and the glow change together. Try 600 Ω, then 300 Ω.',
        'බඳුනෙන් ප්‍රතිරෝධකයක් තෝරන්න. ධාරාව සහ දීප්තිය වෙනස් වන අයුරු බලන්න. 600 Ω හා 300 Ω සසඳන්න.',
      ),
    ],
    drop: [
      t('Find the voltage drop', 'විභව බැස්ම සොයන්න'),
      t(
        'The supply is 5 V. The red LED uses 2 V. What voltage remains across the resistor?',
        'සැපයුම 5 V යි. රතු LED එකේ විභව බැස්ම 2 V යි. ප්‍රතිරෝධකය දෙපස වෝල්ටීයතාව කීයද?',
      ),
    ],
    resistor: [
      t('Choose a resistor', 'ප්‍රතිරෝධකය තෝරන්න'),
      t(
        'Aim for 10 mA with 3 V across the resistor. Use R = V ÷ I, with current in amperes.',
        'ප්‍රතිරෝධකය දෙපස 3 V විට 10 mA ලබාගන්න. ධාරාව ඇම්පියර්වලින් ගෙන R = V ÷ I යොදන්න.',
      ),
    ],
    place: [
      t('Place the resistor', 'ප්‍රතිරෝධකය සවි කරන්න'),
      t(
        'Where should it go so that the entire LED current passes through it?',
        'LED ධාරාව මුළුමනින්ම ප්‍රතිරෝධකය හරහා යාමට එය සම්බන්ධ කළ යුත්තේ කෙසේද?',
      ),
    ],
    wire: [
      t('Wire the breadboard', 'පරිපථය සම්බන්ධ කරන්න'),
      t(
        'Tap +5 V and A3, then COM and J13. Switch on the output. Tap a connected socket to remove its lead.',
        '+5 V හා A3 ද, ඉන්පසු COM හා J13 ද ඔබන්න. සැපයුම ක්‍රියාත්මක කරන්න. රැහැනක් ඉවත් කිරීමට එහි අග්‍රය ඔබන්න.',
      ),
    ],
    calculate: [
      t('Calculate resistor power', 'ප්‍රතිරෝධකයේ ජවය ගණනය කරන්න'),
      t(
        'The LED is lit. Use the resistor voltage and the current reading to calculate P = V × I in milliwatts.',
        'LED දැල්වේ. ප්‍රතිරෝධකය දෙපස වෝල්ටීයතාව හා ධාරා පාඨාංකය ගෙන P = V × I මගින් ජවය මිලිවොට්වලින් සොයන්න.',
      ),
    ],
    won: [
      t('Target reached', 'ඉලක්කය සපුරා ඇත'),
      t(
        'At 300 Ω, the resistor dissipates 3 V × 10 mA = 30 mW. The LED receives the remaining 20 mW. Try doubling the resistance.',
        '300 Ω විට ප්‍රතිරෝධකයේ ජවය 3 V × 10 mA = 30 mW යි. LED එකට ඉතිරි 20 mW ලැබේ. ප්‍රතිරෝධය දෙගුණ කර බලන්න.',
      ),
    ],
  };
  const feedback = {
    voltage: t(
      'The two drops add up to 5 V. Subtract the LED drop to get 5 − 2 = 3 V.',
      'විභව බැස්ම දෙකේ එකතුව 5 V යි. 5 − 2 = 3 V යි.',
    ),
    small: t(
      'Too much current. 10 mA is 0.010 A, so 3 ÷ 0.010 = 300 Ω.',
      'ධාරාව වැඩියි. 10 mA = 0.010 A නිසා 3 ÷ 0.010 = 300 Ω යි.',
    ),
    large: t(
      'Too little current. Divide 3 V by 0.010 A to get 300 Ω.',
      'ධාරාව අඩුයි. 3 V අගය 0.010 A වලින් බෙදූ විට 300 Ω ලැබේ.',
    ),
    parallel: t(
      'A separate branch leaves the LED current uncontrolled. Put the resistor in series so both carry the same current.',
      'වෙනම ශාඛාවකින් LED ධාරාව සීමා නොවේ. එකම ධාරාව ගැලීමට ශ්‍රේණිගතව සම්බන්ධ කරන්න.',
    ),
    short: t(
      'That connects the supply terminals directly. Use +5 V to A3 and COM to J13.',
      'සැපයුම් අග්‍ර සෘජුව එක් වේ. +5 V සිට A3 ටත් COM සිට J13 ටත් යොදන්න.',
    ),
    bypass: t(
      'Connect each board contact to a supply socket. Joining the two board contacts leaves the supply out.',
      'පුවරුවේ අග්‍ර එකිනෙකට සම්බන්ධ කිරීමෙන් සැපයුම මඟ හැරේ. අග්‍ර සැපයුමට සම්බන්ධ කරන්න.',
    ),
    live: t('Switch off before changing jumpers.', 'රැහැන් මාරු කිරීමට පෙර සැපයුම අක්‍රිය කරන්න.'),
    open: t(
      'The loop is open. Add the missing lead so current can return to COM.',
      'පුඩුව විවෘතයි. COM වෙත ධාරාව ගැලීමට අනෙක් රැහැන යොදන්න.',
    ),
    reverse: t(
      'Output blocked. The LED is reversed. Clear the leads and connect +5 V to A3 and COM to J13.',
      'LED ධ්‍රැව මාරු වී ඇත. රැහැන් ඉවත් කර +5 V සිට A3 ටත් COM සිට J13 ටත් යොදන්න.',
    ),
    total: t(
      '50 mW is the whole circuit. Use the 3 V across the resistor only. 3 × 10 = 30 mW.',
      '50 mW මුළු පරිපථයේ ජවයයි. ප්‍රතිරෝධකයට 3 × 10 = 30 mW යි.',
    ),
    power: t(
      'Multiply the resistor drop by the current. 3 V × 10 mA = 30 mW.',
      'ප්‍රතිරෝධකයේ විභව බැස්ම ධාරාවෙන් ගුණ කරන්න. 3 V × 10 mA = 30 mW යි.',
    ),
    number: t('Enter a positive number in mW.', 'mW වලින් ධන අගයක් ඇතුළත් කරන්න.'),
  };
  d.className = 'mtLab ohLab ledLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${button('exit', '← ' + t('Back', 'ආපසු'))}<b>${t('DC Circuits', 'සරල ධාරා පරිපථ')}</b><span>ET &nbsp; / &nbsp; 7.2.1</span>${button('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="ldDrawing"></div>${sockets.map((k, i) => `<button data-led="p${i}" data-port="${i}"><span>${k}</span></button>`).join('')}</div><div class="mtState"></div>
 <div class="mtTools">${button('in', '＋')}${button('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${button('home', t('Bench', 'වැඩපොළ'))}${button('top', t('Top', 'ඉහළ'))}${button('led', 'LED')}${button('diagram', t('Circuit', 'පරිපථය'))}</div></div></div>
 <div class="mtPanel"><div class="mtKicker">${saveScore ? t('DC WORKSHOP', 'DC වැඩමුළුව') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div><h2>${title}</h2>
 <div class="ldReadout"></div><div class="mtGuide"></div><div class="ohControls"></div><div class="mtNotice" role="status"></div><div class="mtActions"></div>
 <div class="mtBase"><small>${t('Simulation · Red LED modelled at a fixed 2 V drop', 'අනුකරණය · රතු LED විභව බැස්ම 2 V ලෙස ගෙන ඇත')}</small></div>
 </div></div>`;
  document.body.append(d);
  d.showModal();
  const host = $('.mtStage'),
    btn = (k) => $('[data-led="' + k + '"]');
  let model,
    mode = 'home';
  try {
    model = ledView(host, pick);
  } catch (err) {
    console.warn('Using circuit view', err);
  }
  if (!model) {
    mode = 'diagram';
    $('.mtViewport').classList.add('ohFlat');
  }
  btn('in').setAttribute('aria-label', t('Zoom in', 'විශාල කරන්න'));
  btn('out').setAttribute('aria-label', t('Zoom out', 'කුඩා කරන්න'));

  function render() {
    const ma = current(s),
      demo = s.stage === 'demo',
      won = s.stage === 'won',
      free = demo || won,
      wire = s.stage === 'wire',
      flat = mode === 'diagram';
    const focused = document.activeElement?.dataset.led;
    host.classList.toggle('ldFlat', flat);
    for (const k of ['home', 'top', 'led', 'diagram'])
      btn(k).setAttribute('aria-pressed', k === mode);
    btn('in').disabled = btn('out').disabled = flat;
    $('.ldDrawing').innerHTML = flat ? circuit(s) : '';
    if (!flat) model.update(s);
    sockets.forEach((name, i) => {
      const el = btn('p' + i);
      el.hidden = !flat && (!(wire || free) || s.power);
      el.disabled = s.power;
      el.setAttribute('aria-pressed', i === s.selected);
      el.classList.toggle('ldConnected', i < 2 ? s.leads[i] !== null : s.leads.includes(i));
      if (flat) {
        el.style.left = (i < 2 ? 20 : 310 / 6) + '%';
        el.style.top = (i % 2 ? 278 : 82) / 3.6 + '%';
      }
    });
    $('.mtState').innerHTML =
      `<i class="${ma ? 'on' : ''}"></i>${ma ? t('Output on', 'සැපයුම සක්‍රියයි') : t('Output off', 'සැපයුම අක්‍රියයි')} &nbsp; · &nbsp; ${ma} mA`;
    const installed = s.resistance && s.stage !== 'place';
    $('.ldReadout').innerHTML =
      `<div><small>${t('Supply', 'සැපයුම')}</small><b>${s.power ? '5.00' : '0.00'} V</b></div><div><small>${t('Current', 'ධාරාව')}</small><b>${ma.toFixed(1)} mA</b></div><div><small>R1</small><b>${installed ? s.resistance : '—'} Ω</b></div>`;
    const stage = ['drop', 'resistor', 'place', 'wire', 'calculate'].indexOf(s.stage);
    const [heading, details] = copy[s.stage];
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${demo ? t('EXPLORE', 'ගවේෂණය') : won ? '★ ' + earned(s.errors) + ' / 3' : stage + 1 + ' / 5'}</span><h3>${heading}</h3><p>${details}</p>`;
    const choices = resistors
      .map((n, i) => button('r' + i, n + ' Ω', '', n === s.resistance))
      .join('');
    const power = button(
      'power',
      s.power ? t('Switch off', 'අක්‍රිය කරන්න') : t('Switch on', 'සක්‍රිය කරන්න'),
      'mtSecondary',
    );
    const clear = button('clear', t('Clear leads', 'රැහැන් ඉවත් කරන්න'), 'mtSecondary');
    const wiring = `<div class="ohRow">${power}${s.power ? '' : clear}</div>`;
    let controls = '',
      actions = '';
    if (free) {
      controls = `<div class="ohRow ldChoices">${choices}</div>${wiring}`;
      actions = demo
        ? button('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : button('jobs', t('Finish', 'අවසන් කරන්න') + ' →', 'mtMain');
    } else if (s.stage === 'drop')
      controls = `<div class="ohRow">${[5, 3, 7].map((n) => button('v' + n, n + ' V')).join('')}</div>`;
    else if (s.stage === 'resistor') controls = `<div class="ohRow ldChoices">${choices}</div>`;
    else if (s.stage === 'place')
      controls = [
        t('Across the LED', 'LED එකට සමාන්තරව'),
        t('In series with the LED', 'LED එක සමඟ ශ්‍රේණිගතව'),
        t('Across the supply', 'සැපයුමට සමාන්තරව'),
      ]
        .map((label, i) => button('a' + i, label, 'mtAnswer'))
        .join('');
    else if (wire) controls = wiring;
    else
      controls = `<form><label><input aria-label="mW" inputmode="decimal" placeholder="0" maxlength="10" type="text" autocomplete="off"> mW</label><button class="mtMain">${t('Check', 'පරීක්ෂා කරන්න')}</button></form>`;
    if (!s.power && (wire || free))
      controls =
        `<div class="ohRow ldPins">${sockets.map((n, i) => button('pin' + i, n, '', s.selected === i)).join('')}</div>` +
        controls;
    $('.ohControls').innerHTML = controls;
    $('.mtActions').innerHTML = actions;
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    note.textContent =
      feedback[s.note] ||
      copy[s.note]?.[1] ||
      (s.selected !== null
        ? sockets[s.selected] + ' · ' + t('Select the other end.', 'අනෙක් අග්‍රය තෝරන්න.')
        : won
          ? saveScore && storage()
            ? t('Best stars saved to DC Circuits.', 'හොඳම තරු සුරැකුණි.')
            : locked
              ? t(
                  'Complete the first two DC jobs to save stars.',
                  'තරු සුරැකීමට පළමු කාර්ය දෙක නිම කරන්න.',
                )
              : t('Preview only. Stars are not saved.', 'පෙරදසුනේ තරු සුරැකෙන්නේ නැත.')
          : wire && s.leads[0] === 2 && s.leads[1] === 3
            ? t(
                'Both leads connected. Switch on the output.',
                'රැහැන් සම්බන්ධයි. සැපයුම ක්‍රියාත්මක කරන්න.',
              )
            : demo && ma
              ? `(5 V − 2 V) ÷ ${s.resistance} Ω = ${ma} mA`
              : '');
    if (focused) btn(focused)?.focus({ preventScroll: true });
  }
  function act(action, n) {
    const old = s.stage;
    ledAction(s, action, n);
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
    if (['home', 'top', 'led', 'diagram'].includes(k)) {
      mode = k;
      if (k !== 'diagram') model?.view(k);
      return render();
    }
    if (k === 'lamp') return pick('led');
    if (k === 'resistor') return pick('top');
    if (/^p(in)?[0-3]$/.test(k)) return act('pin', Number(k.at(-1)));
    if (/^r[0-3]$/.test(k)) return act('resistor', resistors[Number(k[1])]);
    if (/^a\d$/.test(k)) return act('place', Number(k[1]));
    if (/^v\d$/.test(k)) return act('drop', Number(k[1]));
    act(k);
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.led;
    if (k) pick(k);
  };
  d.onsubmit = (e) => {
    e.preventDefault();
    const text = $('input').value.trim().replace(',', '.');
    act('check', /^\d+(\.\d+)?$/.test(text) ? Number(text) : NaN);
    $('input')?.focus({ preventScroll: true });
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  render();
  return close;
}
