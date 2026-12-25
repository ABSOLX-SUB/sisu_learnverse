import { initialMotor, motorInput, pins, polarity } from './motor-state.js';
import { motorView } from './motor-view.js';
import { earned } from './workshop.js';
import './motor.css';

function diagram(s, animate) {
  const line = (x1, y1, x2, y2, c = '#677b91') =>
    `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${c}" stroke-width="4" fill="none"/>`;
  const sign = s.power ? polarity(s) : 0;
  const flows = s.wires
    .map(([a, b]) => {
      const y = a ? 236 : 84,
        z = b === 2 ? 84 : 236;
      const path = 'M 201 ' + y + ' L 242 ' + y + ' L 358 ' + z + ' L 399 ' + z;
      return `<path d="${path}" stroke="white" stroke-width="14" fill="none"/><path d="${path}" stroke="${a ? '#21344e' : '#e04338'}" stroke-width="7" fill="none"/>
  ${sign && animate ? `<path d="${path}" stroke="#ffdd76" stroke-width="4" stroke-dasharray="7 18" fill="none"><animate attributeName="stroke-dashoffset" from="0" to="${a ? 25 : -25}" dur=".45s" repeatCount="indefinite"/></path>` : ''}`;
    })
    .join('');
  return `<svg class="mtDiagram" viewBox="0 0 600 320" aria-hidden="true"><rect x="8" y="10" width="584" height="300" rx="18" fill="#f8fafc"/>
 <g fill="#132f45" font-family="Arial" font-weight="bold" font-size="20" text-anchor="middle">
 <text x="300" y="50">${sign > 0 ? '+3' : sign < 0 ? '−3' : '0'} V</text>
 <text x="54" y="167">3 V</text>
 ${line(95, 84, 95, 150)}${line(66, 150, 124, 150)}${line(79, 169, 111, 169)}${line(95, 169, 95, 236)}
 ${line(95, 84, 128, 84)}${line(128, 84, 166, sign ? 84 : 62)}${line(166, 84, 201, 84)}${line(95, 236, 201, 236)}
 ${line(399, 84, 505, 84)}${line(505, 84, 505, 236)}${line(505, 236, 399, 236)}
 <circle cx="505" cy="160" r="42" fill="#fff" stroke="#066b66" stroke-width="4"/><text x="505" y="167">M</text>
 <g transform="translate(505 160)"><g>${sign && animate ? `<animateTransform attributeName="transform" type="rotate" from="0" to="${sign * 360}" dur="1.7s" repeatCount="indefinite"/>` : ''}<circle cy="-32" r="6" fill="#ef7736"/></g></g>
 ${flows}</g></svg>`;
}

export function openMotor({ t, saveScore, back, storage }) {
  const preview = !saveScore;
  const d = document.createElement('dialog');
  const title = t('Reverse a DC motor', 'DC මෝටරයක් ආපසු කරකවමු');
  const s = initialMotor();
  let animate = !matchMedia('(prefers-reduced-motion: reduce)').matches,
    mode = 'model',
    model,
    stopTimer,
    part;
  const $ = (sel) => d.querySelector(sel);
  const messages = {
    battery: t(
      'Two 1.5 V cells in series provide 3 V. Trace the red lead from +.',
      '1.5 V කෝෂ දෙකක් ශ්‍රේණිගත කළ විට 3 V ලැබේ. + සිට රතු රැහැන බලන්න.',
    ),
    motor: t(
      'The coil carries current in a fixed magnetic field. Reverse the current to reverse the torque.',
      'නියත චුම්බක ක්ෂේත්‍රයක දඟරය හරහා ධාරාව ගලයි. ධාරාව මාරු කළ විට ව්‍යාවර්තය මාරු වේ.',
    ),
    display: t(
      'The meter reads M1 relative to M2. A minus sign means M2 is more positive.',
      'මීටරය M2 ට සාපේක්ෂව M1 හි වෝල්ටීයතාව පෙන්වයි. ඍණ ලකුණෙන් M2 වඩා ධන බව දක්වයි.',
    ),
    demo: t(
      'Start the challenge to disconnect the demo leads and build your own circuit.',
      'ආදර්ශ රැහැන් ඉවත් කර ඔබේ පරිපථය සෑදීමට අභියෝගය අරඹන්න.',
    ),
    coast: t(
      'The rotor is still moving. Wait for it to stop.',
      'භ්‍රමකය තවමත් කැරකේ. නවතින තෙක් රැඳී සිටින්න.',
    ),
    live: t(
      'Switch off before moving a lead. Wait for the blades to stop.',
      'රැහැනක් මාරු කිරීමට පෙර සැපයුම අක්‍රිය කර පෙති නවතින තෙක් රැඳී සිටින්න.',
    ),
    short: t(
      'That would short the supply. Connect each supply jack to a motor terminal instead.',
      'එවිට සැපයුම ලුහු වේ. සෑම සැපයුම් අග්‍රයක්ම මෝටරයේ අග්‍රයකට සම්බන්ධ කරන්න.',
    ),
    loop: t(
      'That joins the motor terminals to each other. Connect one to + and the other to −.',
      'එවිට මෝටර් අග්‍ර දෙක එකිනෙකට සම්බන්ධ වේ. එකක් + ටත් අනෙක − ටත් සම්බන්ධ කරන්න.',
    ),
    open: t(
      'The path is open. Current needs both a supply lead and a return lead.',
      'පරිපථය විවෘතයි. ධාරාව ගලා යාමට හා ආපසු ඒමට රැහැන් දෙකම අවශ්‍යයි.',
    ),
    backward: t(
      'This would run in reverse. Start with + to M1 and − to M2.',
      'මෙසේ කළ විට මෝටරය ආපසු කැරකේ. පළමුව + සිට M1 ටත් − සිට M2 ටත් යොදන්න.',
    ),
    same: t(
      'Current reverses in the fixed magnetic field, so the torque reverses too. Choose the opposite direction.',
      'නියත චුම්බක ක්ෂේත්‍රයේ ධාරාව මාරු වූ විට ව්‍යාවර්තයත් මාරු වේ. විරුද්ධ දිශාව තෝරන්න.',
    ),
    faster: t(
      'The voltage magnitude stays at 3 V. Its sign changes, reversing the torque. Choose the opposite direction.',
      'වෝල්ටීයතා විශාලත්වය 3 V ම වේ. ලකුණ මාරු වීමෙන් ව්‍යාවර්තය මාරු වේ. විරුද්ධ දිශාව තෝරන්න.',
    ),
    predict: t('Make your prediction before rewiring.', 'රැහැන් මාරු කිරීමට පෙර අනාවැකිය තෝරන්න.'),
    swap: t(
      'Swap both leads to reverse the current. Connect + to M2 and − to M1.',
      'ධාරාව මාරු කිරීමට රැහැන් දෙක මාරු කරන්න. + සිට M2 ටත් − සිට M1 ටත් සම්බන්ධ කරන්න.',
    ),
  };
  d.className = 'mtLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  const btn = (key, label, cls = '') =>
    `<button class="${cls}" data-motor="${key}">${label}</button>`;
  d.innerHTML = `<div class="mtHeader">${btn('exit', '← ' + t('Back', 'ආපසු'))}
 <b>${t('DC Circuits', 'සරල ධාරා පරිපථ')}</b><span>ET &nbsp; / &nbsp; 7.1.1</span>
 ${btn('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport">
 <div class="mtStage">${pins.map((p, i) => `<button data-pin="${i}" aria-label="${p}"><span>${p}</span></button>`).join('')}</div>
 <div class="mtState"></div><div class="mtTools">${btn('in', '＋')}${btn('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${btn('home', '3D')}${btn('top', t('Top', 'ඉහළ'))}${btn('front', t('Front', 'ඉදිරි'))}${btn('diagram', t('Circuit', 'පරිපථය'))}${btn('motion', '')}</div></div>
 </div>
 <div class="mtPanel"><small class="mtKicker">${preview ? t('FREE PREVIEW', 'නොමිලේ පෙරදසුන') : t('MOTOR WORKSHOP', 'මෝටර් වැඩමුළුව')}</small>
 <h2>${title}</h2><div class="mtMeter"></div><div class="mtGuide"></div>
 <div class="mtNotice" role="status"></div>
 <div class="mtActions"></div>
 <div class="mtBase"><small>${t('Virtual model · Shown in slow motion', 'අතථ්‍ය ආකෘතිය · චලනය සෙමින් පෙන්වයි')}</small></div>
 </div></div>`;
  document.body.append(d);
  d.showModal();
  const host = $('.mtStage');
  let camera = 'home';
  const control = (key) => $('[data-motor="' + key + '"]');
  control('in').setAttribute('aria-label', t('Zoom in', 'විශාල කරන්න'));
  control('out').setAttribute('aria-label', t('Zoom out', 'කුඩා කරන්න'));
  function inspect(id) {
    if (typeof id === 'number') return input('pin', id);
    if (id === 'power') return input('power');
    s.note = '';
    part = id;
    render();
  }
  try {
    model = motorView(host, inspect);
  } catch (err) {
    console.warn('Motor view unavailable', err);
  }
  if (!model) {
    mode = 'diagram';
    for (const key of ['home', 'front', 'top', 'in', 'out', 'diagram']) control(key).hidden = true;
  }
  function render() {
    const active = document.activeElement;
    const focused = active?.dataset.motor;
    const diag = mode === 'diagram';
    host.classList.toggle('mtFlat', diag);
    const old = $('.mtDiagram');
    old?.remove();
    if (diag) host.insertAdjacentHTML('afterbegin', diagram(s, animate));
    model?.update(s, animate && !diag);
    control('motion').textContent = animate
      ? t('Pause motion', 'චලනය නවතන්න')
      : t('Play motion', 'චලනය අරඹන්න');
    for (const key of ['home', 'front', 'top', 'diagram'])
      control(key).setAttribute('aria-pressed', key === (diag ? 'diagram' : camera));
    control('in').disabled = control('out').disabled = diag;
    const demo = s.stage === 'demo',
      won = s.stage === 'won',
      predict = s.stage === 'predict';
    const sign = s.power ? polarity(s) : 0;
    const status = s.coast
      ? t('Slowing', 'නවතිමින්')
      : sign
        ? t('Running', 'ක්‍රියාත්මකයි')
        : t('Power off', 'අක්‍රියයි');
    $('.mtState').innerHTML = `<i class="${sign ? 'on' : ''}"></i>${status}`;
    const rotation =
      sign > 0
        ? t('↻ Clockwise', '↻ දක්ෂිණාවර්ත')
        : sign < 0
          ? t('↺ Anticlockwise', '↺ වාමාවර්ත')
          : s.coast
            ? status
            : t('Stopped', 'නැවතී ඇත');
    $('.mtMeter').innerHTML =
      `<div><small>M1 − M2</small><b>${sign > 0 ? '+' : ''}${3 * sign}.0 V</b></div><div><small>${t('Shaft direction', 'භ්‍රමණ දිශාව')}</small><b>${rotation}</b></div>`;
    host.querySelectorAll('[data-pin]').forEach((el, i) => {
      const wired = s.wires.some((w) => w.includes(i));
      el.classList.toggle('mtPlug', wired);
      el.setAttribute('aria-pressed', s.selected === i);
      el.style.setProperty('--jack', ['#cb3130', '#19283a', '#86530a', '#86530a'][i]);
      if (diag) {
        el.style.left = (i < 2 ? 33.5 : 66.5) + '%';
        el.style.top = (i % 2 ? 73.75 : 26.25) + '%';
      }
    });
    const step = won ? 4 : s.stage === 'reverse' ? 3 : predict ? 2 : 1;
    const heading = demo
      ? t('Watch the motor', 'මෝටරය නිරීක්ෂණය කරන්න')
      : won
        ? t('Challenge complete', 'අභියෝගය සම්පූර්ණයි')
        : predict
          ? t('Predict the change', 'වෙනස අනුමාන කරන්න')
          : step === 3
            ? t('Reverse the leads', 'රැහැන් මාරු කරන්න')
            : t('Build the first circuit', 'පළමු පරිපථය සාදන්න');
    const text = demo
      ? t(
          'Follow the yellow dots from + to M1 and back through M2 to −. Watch the white stripe on the blade.',
          '+ සිට M1 දක්වාත් M2 හරහා − දක්වාත් කහ තිත් බලන්න. පෙත්තේ සුදු ඉර නිරීක්ෂණය කරන්න.',
        )
      : won
        ? t(
            'The voltage changed from +3 V to −3 V. Reversing the coil current reversed the torque. You can now test either connection.',
            'වෝල්ටීයතාව +3 V සිට −3 V දක්වා මාරු විය. දඟර ධාරාව මාරු වීමෙන් ව්‍යාවර්තය මාරු විය. දැන් සම්බන්ධතා දෙකම අත්හදා බලන්න.',
          )
        : predict
          ? t(
              'What will the motor do if you swap the leads at the same voltage?',
              'එකම වෝල්ටීයතාවේදී රැහැන් මාරු කළ විට කුමක් සිදුවේද?',
            )
          : s.power
            ? t(
                'The shaft turns clockwise. Switch off and wait for the blades to stop.',
                'අක්ෂය දක්ෂිණාවර්තව කැරකේ. අක්‍රිය කර පෙති නවතින තෙක් රැඳී සිටින්න.',
              )
            : s.coast
              ? messages.coast
              : polarity(s) === (step === 3 ? -1 : 1)
                ? t(
                    'Both leads are in place. Run the motor and watch the white stripe.',
                    'රැහැන් දෙකම සම්බන්ධයි. මෝටරය අරඹා සුදු ඉර නිරීක්ෂණය කරන්න.',
                  )
                : step === 3 && s.wires.length < 2
                  ? messages.swap
                  : step === 3
                    ? t(
                        'Remove both leads. Connect + to M2 and − to M1, then run the motor.',
                        'රැහැන් දෙක ඉවත් කරන්න. + සිට M2 ටත් − සිට M1 ටත් යොදා මෝටරය අරඹන්න.',
                      )
                    : t(
                        'Tap + then M1. Tap − then M2. Select a connected jack to remove its lead.',
                        '+ ඉන්පසු M1 ඔබන්න. − ඉන්පසු M2 ඔබන්න. රැහැනක් ඉවත් කිරීමට සම්බන්ධ කළ අග්‍රයක් ඔබන්න.',
                      );
    $('.mtGuide').innerHTML =
      `<div class="mtStep">${demo ? t('DEMO', 'ආදර්ශය') : won ? '★ ' + earned(s.errors) + ' / 3' : step + ' / 3'}</div><h3>${heading}</h3><p>${text}</p>
   ${
     demo
       ? `<div class="mtInspect">${btn('battery', t('Battery', 'බැටරිය'))}${btn('display', t('Meter', 'මීටරය'))}${btn('motor', t('Motor', 'මෝටරය'))}</div>`
       : predict
         ? [
             t('Keep turning clockwise', 'දිශාව වෙනස් නොවේ'),
             t('Turn anticlockwise', 'වාමාවර්තව කැරකේ'),
             t('Turn faster clockwise', 'දක්ෂිණාවර්තව වේගයෙන් කැරකේ'),
           ]
             .map((x, i) => btn('answer' + i, x, 'mtAnswer'))
             .join('')
         : `<div class="mtPairs">${[0, 1]
             .map((a) => {
               const wire = s.wires.find((w) => w[0] === a);
               return `<span>${pins[a]} ── ${wire ? pins[wire[1]] : '?'}</span>`;
             })
             .join('')}</div>`
   }`;
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note && s.note !== 'swap');
    note.textContent =
      messages[s.note || part] ||
      (s.selected !== null
        ? pins[s.selected] + ' · ' + t('Choose the other end', 'අනෙක් අග්‍රය තෝරන්න')
        : demo
          ? diag
            ? t('Switch views at any time.', 'ඕනෑම විටක දසුන මාරු කරන්න.')
            : t(
                'Drag to orbit. Pinch or scroll to zoom. Select a part to explore it.',
                'කරකැවීමට අදින්න. විශාල කිරීමට ඇඟිලි දෙකක් යොදන්න. කොටසක් තෝරා බලන්න.',
              )
          : won
            ? preview
              ? t(
                  'Preview complete. Stars are not saved in this preview.',
                  'පෙරදසුන අවසන්. මෙහි තරු සුරැකෙන්නේ නැත.',
                )
              : storage()
                ? t('Best stars saved to DC Circuits.', 'හොඳම තරු සුරැකුණි.')
                : t('Session only', 'සැසියට පමණි')
            : '');
    $('.mtActions').innerHTML =
      (predict
        ? ''
        : btn(
            'power',
            s.power
              ? '■  ' + t('Switch off', 'අක්‍රිය කරන්න')
              : '▶  ' + t('Run motor', 'මෝටරය අරඹන්න'),
            demo ? 'mtSecondary' : 'mtMain',
          )) +
      (demo
        ? btn('start', t('Start wiring', 'රැහැන් සම්බන්ධ කරමු') + ' →', 'mtMain')
        : won
          ? btn(
              'jobs',
              (preview ? t('All subjects', 'සියලු විෂයයන්') : t('DC workshop', 'DC වැඩමුළුව')) +
                ' →',
              'mtSecondary',
            )
          : predict
            ? ''
            : btn('clear', t('Clear leads', 'රැහැන් ඉවත් කරන්න'), 'mtSecondary'));
    if (control('power')) control('power').disabled = s.coast;
    if (control('clear'))
      control('clear').disabled = s.power || s.coast || (!s.wires.length && s.selected === null);
    if (focused && !active.isConnected) {
      (control(focused) || (predict ? control('answer0') : $('[data-pin]')))?.focus({
        preventScroll: true,
      });
    }
  }

  function input(action, n) {
    const previous = s.stage,
      coast = s.coast;
    part = null;
    if (action === 'start' || action === 'reset') clearTimeout(stopTimer);
    if (action === 'reset') Object.assign(s, initialMotor());
    else motorInput(s, action, n);
    if (s.coast && !coast) stopTimer = setTimeout(() => input('stopped'), 780);
    if (s.stage === 'won' && previous !== 'won') saveScore?.(earned(s.errors));
    render();
  }
  function close(jobs = false) {
    if (!d.isConnected) return;
    clearTimeout(stopTimer);
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  d.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const action = b.dataset.motor;
    if (b.hasAttribute('data-pin')) return input('pin', Number(b.dataset.pin));
    if (action === 'exit' || action === 'jobs') return close(action === 'jobs');
    if (['in', 'out'].includes(action)) return model?.view(action);
    if (['home', 'top', 'front', 'diagram'].includes(action)) {
      mode = action === 'diagram' ? 'diagram' : 'model';
      if (mode === 'model') {
        camera = action;
        model.view(action);
      }
      render();
      return;
    }
    if (action === 'motion') {
      animate = !animate;
      return render();
    }
    if (['motor', 'battery', 'display'].includes(action)) return inspect(action);
    if (action.startsWith('answer')) return input('predict', Number(action.at(-1)));
    input(action);
  };
  d.onkeydown = (e) => e.stopPropagation();
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  render();
  return close;
}
