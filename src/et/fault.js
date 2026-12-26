import { faultView } from './fault-view.js';
import { initialFault, canProbe, circuit, act, rows } from './fault-state.js';
import { earned } from './workshop.js';
import './fault.css';

export function openFault({ t, back, saveScore, locked }) {
  const s = initialFault(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Find the fault', 'දෝෂය සොයන්න');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-fault="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab fdLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; 7.2.2</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('top', t('Top', 'ඉහළ'))}${b('scale', t('Meter', 'මීටරය'))}${b('board', t('Board', 'පුවරුව'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('DC WORKSHOP', 'DC වැඩමුළුව') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Series circuit', 'ශ්‍රේණිගත පරිපථය')}</h2>
 <div class="mtMeter"><div><small>${t('Voltage', 'වෝල්ටීයතාව')}</small><b id="fdV"></b></div><div><small>${t('Current', 'ධාරාව')}</small><b id="fdI"></b></div></div>
 <div class="ohRow fdLog"></div>
 <div class="mtGuide"></div><div class="ohControls"></div>
 <div class="mtNotice" role="status"></div>
 <div class="mtActions"></div>
 <div class="mtBase"><small>${locked ? t('Preview only. Finish the first three DC jobs to unlock scoring.', 'පෙරදසුන පමණි. ලකුණු සඳහා මුල් DC කාර්ය තුන නිම කරන්න.') : t('Virtual instrument · Nominal resistor values', 'අතථ්‍ය මීටරය · නාමික ප්‍රතිරෝධ අගයන්')}</small></div>
 </div></div>`;
  document.body.append(d);
  d.showModal();
  let model,
    frame,
    mode = 'home';

  try {
    model = faultView($('.mtStage'), pick);
  } catch (err) {
    console.warn('Using the flat meter', err);
  }
  if (!model) {
    $('.mtViewport').classList.add('ohFlat');
    $('.mtStage').innerHTML =
      `<div class="ohGrid">${rows.map((i) => `<div>${b('flat' + i * 2, 'R' + (i + 1) + '−')}<span><i></i>R${i + 1}</span>${b('flat' + (i * 2 + 1), 'R' + (i + 1) + '+')}</div>`).join('')}</div>`;
  }
  const button = (k) => $('[data-fault="' + k + '"]');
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
    if (!model) return;
    cancelAnimationFrame(frame);
    const begin = performance.now(),
      duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 440;
    model.update(s);
    const looping = duration && s.flow && circuit(s).current > 0;
    let last = 0;
    function tick(now) {
      const progress = duration ? Math.min(1, Math.max(0, (now - begin) / duration)) : 1;
      const t = progress * progress * (3 - 2 * progress);
      if (!looping || progress < 1 || now - last >= 32) {
        model.paint(duration ? now / 1000 : 0, t);
        last = now;
      }
      if (progress < 1 || looping) frame = requestAnimationFrame(tick);
    }
    tick(begin);
  }

  const healthy = t('Healthy', 'සාමාන්‍ය'),
    open = t('Open', 'විවෘත'),
    short = t('Short', 'කෙටි පරිපථ');
  const stages = [
    'predict',
    'scan',
    'locate',
    'type',
    'isolate',
    'remove',
    'fit',
    'drop',
    'restart',
    'verify',
  ];
  function render() {
    const { stage, log, tips, power, index } = s;
    const { current, volts } = circuit(s);
    const r = 'R' + (index + 1),
      demo = stage === 'demo',
      won = stage === 'won';
    const fault = demo ? s.fault : s.original;
    const reason =
      fault === 'open'
        ? t(
            `The break at ${r} stops all current. The other resistors drop 0 V, leaving all 6 V across ${r}.`,
            `${r} හි බිඳීම නිසා ධාරාව ශුන්‍යයි. අනෙක් ප්‍රතිරෝධකවල වෝල්ටීයතා බැස්ම 0 V බැවින් මුළු 6 V ම ${r} දෙපස ඇත.`,
          )
        : t(
            `The short across ${r} leaves 0 V across it. The other three share 6 V equally. With 300 Ω in the loop, 20 mA flows.`,
            `${r} ලුහුවී ඇති නිසා එහි බැස්ම 0 V වේ. අනෙක් තුනට 2 V බැගින් ලැබේ. මුළු ප්‍රතිරෝධය 300 Ω නිසා ධාරාව 20 mA වේ.`,
          );
    const ok = t(
      'Four equal resistors share 6 V equally. Each drops 1.50 V and the same 15 mA flows through all four.',
      'සමාන ප්‍රතිරෝධක හතරට 6 V සමව බෙදේ. එක් එක් බැස්ම 1.50 V වන අතර සියල්ල හරහා 15 mA ගලයි.',
    );
    const notes = {
      number: t('Enter a number.', 'සංඛ්‍යාවක් ඇතුළත් කරන්න.'),
      current: t(
        'Add the resistances first. 4 × 100 Ω = 400 Ω. Then 6 V ÷ 400 Ω = 0.015 A = 15 mA.',
        'පළමුව ප්‍රතිරෝධ එකතු කරන්න. 4 × 100 Ω = 400 Ω. ඉන්පසු 6 V ÷ 400 Ω = 0.015 A = 15 mA.',
      ),
      location: reason,
      type: reason,
      drop: ok,
      span: t(
        'The probes are on different rows. The meter reads red minus black. Match both tips to one row to record its drop.',
        'තුඩු වෙනස් පේළිවලයි. රතු අග්‍රයේ විභවයෙන් කළු අග්‍රයේ විභවය අඩු වේ. බැස්ම සටහන් කිරීමට එකම පේළිය තෝරන්න.',
      ),
      verify: t(
        `That row is healthy. Test the new resistor at ${r} too.`,
        `එම පේළිය නිවැරදියි. ${r} හි නව ප්‍රතිරෝධකයද මනින්න.`,
      ),
      powered: t(
        'The supply is still on. Switch it off before removing the component, even if the current reads zero.',
        'සැපයුම තවම ක්‍රියාත්මකයි. ධාරාව ශුන්‍ය වුවත් කොටස ඉවත් කිරීමට පෙර සැපයුම විසන්ධි කරන්න.',
      ),
    };
    const main = (key, label) => b(key, label + ' →', 'mtMain');
    const row = (content) => '<div class="ohRow">' + content + '</div>';
    const form = (unit) =>
      `<form><label><input type="text" inputmode="decimal" maxlength="12" autocomplete="off" aria-label="${unit}" placeholder="0.0"> ${unit}</label><button class="mtMain">${t('Check', 'පරීක්ෂා කරන්න')}</button></form>`;
    let heading,
      text,
      tools = '',
      actions = '',
      hint = '';
    switch (stage) {
      case 'demo':
        heading = t('Compare three circuits', 'පරිපථ තුන සසඳන්න');
        text = t(
          'Tap R1–R4 or drag the probes to the brass contacts. Switch between cases to see how a fault at R3 changes the readings.',
          'R1–R4 තෝරන්න හෝ තුඩු පිත්තල අග්‍ර වෙත අදින්න. R3 හි දෝෂයක් නිසා පාඨාංක වෙනස් වන ආකාරය සසඳන්න.',
        );
        tools = row(
          [healthy, open, short]
            .map((name, i) => {
              const key = ['healthy', 'open', 'short'][i];
              return b(key, name, '', s.fault === key);
            })
            .join(''),
        );
        hint = fault === 'healthy' ? ok : reason;
        actions = main('start', t('Start diagnosis', 'දෝෂය සොයමු'));
        break;
      case 'predict':
        heading = t('Predict the normal current', 'සාමාන්‍ය ධාරාව ගණනය කරන්න');
        text = t(
          'Before testing, what current should a 6 V supply drive through four healthy 100 Ω resistors in series?',
          '6 V සැපයුමකට 100 Ω බැගින් වූ නිවැරදි ප්‍රතිරෝධක හතරක් ශ්‍රේණිගතව සම්බන්ධ කළ විට ධාරාව කීයද?',
        );
        tools = form('mA');
        break;
      case 'scan':
        heading = t('Measure each drop', 'එක් එක් බැස්ම මනින්න');
        text = t(
          'One resistor has failed. Select each row above or drag both probes to its contacts. Compare all four readings.',
          'එක් ප්‍රතිරෝධකයක් දෝෂ සහිතයි. ඉහත එක් එක් පේළිය තෝරන්න හෝ තුඩු දෙක එහි අග්‍ර මත තබන්න. පාඨාංක හතර සසඳන්න.',
        );
        break;
      case 'locate':
        heading = t('Which resistor failed?', 'දෝෂ සහිත ප්‍රතිරෝධකය කුමක්ද?');
        text = t(
          'Look for the voltage drop that differs from the other three.',
          'අනෙක් තුනට වඩා වෙනස් වෝල්ටීයතා බැස්ම සොයන්න.',
        );
        tools = row(rows.map((i) => b('r' + i, 'R' + (i + 1))).join(''));
        break;
      case 'type':
        heading = t(`What happened to ${r}?`, `${r} ට සිදු වී ඇත්තේ කුමක්ද?`);
        text = t(
          'Use both the voltage drop and the supply current to decide.',
          'වෝල්ටීයතා බැස්ම හා සැපයුම් ධාරාව අනුව තීරණය කරන්න.',
        );
        tools = row(b('open', open) + b('short', short));
        break;
      case 'isolate':
        heading = t('Prepare to repair', 'අලුත්වැඩියාවට සූදානම් වෙමු');
        text = reason;
        tools = row(
          b('power', t('Switch off', 'විසන්ධි කරන්න')) +
            b('remove', t('Remove ', 'ඉවත් කරන්න ') + r),
        );
        break;
      case 'remove':
        heading = t('Supply off', 'සැපයුම විසන්ධියි');
        text = t(
          `Select ${r} on the board to remove the faulty part.`,
          `දෝෂ සහිත කොටස ඉවත් කිරීමට පුවරුවේ ${r} තෝරන්න.`,
        );
        actions = main('remove', t('Remove ', 'ඉවත් කරන්න ') + r);
        break;
      case 'fit':
        heading = t('Fit the spare', 'නව ප්‍රතිරෝධකය සවි කරන්න');
        text = t(
          `The empty slot at ${r} breaks the circuit. Fit a matching 100 Ω resistor.`,
          `${r} හි හිස් ඉඩ නිසා පරිපථය විවෘතයි. එයට 100 Ω ප්‍රතිරෝධකයක් සවි කරන්න.`,
        );
        actions = main('fit', t('Fit 100 Ω', '100 Ω සවි කරන්න'));
        break;
      case 'drop':
        heading = t('Predict the voltage', 'වෝල්ටීයතාව ගණනය කරන්න');
        text = t(
          `With all four 100 Ω resistors fitted, what voltage should you see across ${r} when the 6 V supply is on?`,
          `100 Ω ප්‍රතිරෝධක හතරම සවි කළ පසු 6 V සැපයුම යෙදූ විට ${r} දෙපස වෝල්ටීයතාව කීයද?`,
        );
        tools = form('V');
        break;
      case 'restart':
        heading = t('Test the repair', 'අලුත්වැඩියාව පරීක්ෂා කරමු');
        text = t(
          'Turn on the 6 V supply using the red switch.',
          'රතු ස්විචයෙන් 6 V සැපයුම සම්බන්ධ කරන්න.',
        );
        actions = main('power', t('Switch on', 'සම්බන්ධ කරන්න'));
        break;
      case 'verify':
        heading = t('Confirm the reading', 'පාඨාංකය තහවුරු කරන්න');
        text = t(
          `Probe ${r} again. Check for 1.50 V across the replacement and 15 mA in the circuit.`,
          `නැවත ${r} මනින්න. නව ප්‍රතිරෝධකයේ 1.50 V හා පරිපථයේ 15 mA තිබේද බලන්න.`,
        );
        break;
      case 'won':
        heading = t('Circuit restored', 'පරිපථය යථා තත්ත්වයට පත් විය');
        text = ok;
        hint = `${r}  ·  ${log[index].toFixed(2)} V → 1.50 V`;
        tools = b('again', t('Try another fault', 'තවත් දෝෂයක් සොයමු'), 'mtSecondary');
        actions = main(
          'jobs',
          saveScore || locked
            ? t('Back to jobs', 'වැඩ ලැයිස්තුවට')
            : t('Finish preview', 'පෙරදසුන අවසන් කරන්න'),
        );
        break;
    }
    const focus = document.activeElement?.dataset?.fault;
    $('.mtState').innerHTML = `<i class="${power ? 'on' : ''}"></i> 6 V · ${power ? 'ON' : 'OFF'}`;
    $('#fdV').textContent = (volts === null ? '—' : volts.toFixed(2)) + ' V';
    $('#fdI').textContent = current.toFixed(1) + ' mA';
    if (model && (demo || won))
      $('.mtState').insertAdjacentHTML(
        'beforeend',
        b('flow', t('Current flow', 'ධාරා ගමන'), '', !!s.flow),
      );
    $('.fdLog').hidden = !canProbe(s);
    $('.fdLog').innerHTML = rows
      .map((i) => {
        const selected = tips.every((n) => n === i);
        const val = stage === 'verify' || demo ? (selected ? volts : null) : won ? 1.5 : log[i];
        return b(
          's' + i,
          `R${i + 1}<small>${val === null ? '—' : val.toFixed(2) + ' V'}</small>`,
          '',
          selected,
        );
      })
      .join('');
    const badge = demo
      ? ''
      : won
        ? '★ ' + earned(s.errors) + '/3'
        : 1 + stages.indexOf(stage) + ' / ' + stages.length;
    $('.mtGuide').innerHTML =
      `${badge ? '<span class="mtStep">' + badge + '</span>' : ''}<h3>${heading}</h3><p>${text}</p>`;
    $('.ohControls').innerHTML = tools;
    $('.mtActions').innerHTML = actions;
    $('.mtNotice').textContent = notes[s.note] || hint;
    $('.mtNotice').classList.toggle('mtWarn', !!s.note);
    if (!model) {
      for (let i = 0; i < 8; i++)
        button('flat' + i).setAttribute('aria-pressed', tips[i % 2] === Math.floor(i / 2));
      $('.ohGrid')
        .querySelectorAll('i')
        .forEach(
          (part, i) => (part.style.visibility = stage === 'fit' && index === i ? 'hidden' : ''),
        );
    }
    if (focus) button(focus)?.focus({ preventScroll: true });
    move();
  }
  function input(k, n) {
    const old = s.stage;
    if (k === 'flow') s.flow = !s.flow;
    else act(s, k, n);
    if (k === 'reset' || k === 'start' || k === 'again') s.flow = false;
    if (old !== s.stage) {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      $('.mtPanel').scrollTop = 0;
    }
    if (k === 'reset') view('home');
    render();
  }
  function pick(k) {
    if (['in', 'out', 'home', 'top', 'board', 'scale'].includes(k)) return view(k);
    if (k === 'jobs' || k === 'exit') return close(k === 'jobs');
    if (k.startsWith('probe')) return;
    input(k.replace(/^flat/, 'p'));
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
    const key = e.target.closest('button')?.dataset.fault;
    if (key) pick(key);
  };
  d.onsubmit = (e) => {
    e.preventDefault();
    const text = $('form input').value.trim().replace(',', '.');
    input('check', /^(?:\d+\.?\d*|\.\d+)$/.test(text) ? Number(text) : NaN);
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
