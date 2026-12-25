import { faultView } from './fault-view.js';
import { rows, circuit } from './fault-state.js';
import { examAction, newExam, decimal } from './dc-exam-state.js';
import './dc-exam.css';

function drawing(s, log, measure, b) {
  const colour = s.power ? '#91ebd6' : '#9fb3bf';
  const resistor = (x, y, fault) => {
    const line =
      fault === 'open'
        ? 'M-46 0h13l6 -13 11 26 7 -15M9 2l8 -15 10 26 6 -13h13'
        : 'M-46 0h13l6 -13 11 26 11 -26 11 26 11 -26 10 26 6 -13h13';
    return `<g transform="translate(${x},${y})"><path d="${line}" stroke="#ffcc6b"/>
 ${fault === 'open' ? '<g fill="#ff8056" stroke="none"><circle cx="-9" cy="-2" r="4"/><circle cx="9" cy="2" r="4"/></g>' : fault === 'short' ? '<path d="M-41 0v-32h82v32" stroke="#ff9b57"/>' : ''}</g>`;
  };
  const pins = rows
    .map((i) => {
      const x = 96 + 116 * i;
      return `<g transform="translate(${x},130)">
 ${s.isolated && s.index === i ? '' : resistor(0, 0, s.result && s.index === i && s.fault)}
 <path d="M-58 0h12M46 0h12"/>
 <circle r="7" cx="-46" fill="${s.tips[1] === i ? '#ff553e' : '#c99e5d'}"/><circle r="7" cx="46" fill="${s.tips[0] === i ? '#12191e' : '#c99e5d'}"/>
 <g stroke="none" fill="white"><text y="-60">R${i + 1}</text><text y="50" font-size="19">100 Ω</text><text y="84" font-size="20" fill="#9ef5d5">${log[i] === null ? '—' : log[i].toFixed(2) + ' V'}</text></g>
 </g>`;
    })
    .join('');
  const bay = s.isolated
    ? `${resistor(270, 306, s.original)}<text x="270" y="352" stroke="none" fill="#ffcf69">R${s.index + 1} · ${measure}</text>`
    : '';
  return `<svg viewBox="0 0 540 370" aria-hidden="true" fill="none" font-size="24" font-family="monospace" text-anchor="middle" stroke="${colour}" stroke-width="3" stroke-linejoin="round">
 <path d="M38 130V261H110M110 261L167 ${s.power ? 261 : 236} M167 261H259M259 242V280M280 249V273M280 261H502V130"/>
 <g fill="white" stroke="none"><text x="233" y="253">+</text><text x="308" y="253">−</text><text x="361" y="298">6 V</text></g>
 ${pins}${bay}</svg>
 ${['scan', 'verify'].includes(s.stage) ? rows.map((i) => b('pad' + i, 'R' + (i + 1), 'dxTarget')).join('') : ''}`;
}

export function openDcExam({ t, saveScore, storage, locked, back }) {
  const s = newExam(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Fault diagnosis', 'දෝෂ නිර්ණය');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-exam="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab fdLab dxLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; E</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="dxDrawing"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('scale', t('Meter', 'මීටරය'))}${b('board', t('Board', 'පුවරුව'))}${b('diagram', t('Circuit', 'පරිපථය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('MOCK EXAM · STATION E', 'ආදර්ශ විභාගය · E') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('DC Circuits', 'සරල ධාරා පරිපථ')}</h2>

 <div class="mtMeter"><div><small id="dxMode"></small><b id="dxV"></b></div><div><small>${t('Supply current', 'සැපයුම් ධාරාව')}</small><b id="dxI"></b></div></div>
 <div class="dxLog"></div>
 <div class="mtGuide" aria-live="polite"></div><div class="ohControls"></div>
 <div class="mtNotice" role="status"></div>
 <div class="mtActions"></div>
 <div class="mtBase"><small>${locked ? t('Preview only. Finish the five DC practicals to save stars.', 'පෙරදසුන පමණි. තරු සුරැකීමට DC ප්‍රායෝගික පහ නිම කරන්න.') : t('Simulated instruments · Ideal components', 'අතථ්‍ය මිනුම් උපකරණ · පරිපූර්ණ උපාංග')}</small></div>
 </div></div>`;
  document.body.append(d);
  d.showModal();
  const host = $('.mtStage'),
    button = (k) => $('[data-exam="' + k + '"]');
  let model,
    frame,
    mode = 'home';
  try {
    model = faultView(host, pick, true);
  } catch (error) {
    console.warn('Using circuit view', error);
  }
  if (!model) {
    mode = 'diagram';
    $('.mtViewport').classList.add('ohFlat');
  }
  button('in').setAttribute('aria-label', t('Zoom in', 'විශාල කරන්න'));
  button('out').setAttribute('aria-label', t('Zoom out', 'කුඩා කරන්න'));
  function showBench(log, measure) {
    const diagram = mode === 'diagram';
    host.classList.toggle('dxFlat', diagram);
    $('.dxDrawing').innerHTML = diagram ? drawing(s, log, measure, b) : '';
    for (const key of ['home', 'board', 'scale', 'diagram'])
      button(key).setAttribute('aria-pressed', mode === key);
    button('in').disabled = button('out').disabled = diagram;
    cancelAnimationFrame(frame);
    if (diagram) return;
    model.update(s);
    const start = performance.now(),
      reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const loop = s.flow && !reduce;
    let last = 0;
    function tick(now) {
      const p = reduce ? 1 : Math.min(1, Math.max(0, (now - start) / 390));
      if (!loop || p < 1 || now - last >= 33) {
        model.paint(reduce ? 0 : now / 1000, p * p * (3 - 2 * p));
        last = now;
      }
      if (p < 1 || loop) frame = requestAnimationFrame(tick);
    }
    tick(start);
  }
  const labels = {
    open: t('Open', 'විවෘත'),
    short: t('Short', 'ලුහු'),
    healthy: t('Healthy', 'නිවැරදි'),
  };
  const fields = [
    t('Healthy current', 'සාමාන්‍ය ධාරාව'),
    t('Drop per healthy resistor', 'එක් ප්‍රතිරෝධකයක සාමාන්‍ය බැස්ම'),
    t('Faulty section', 'දෝෂ සහිත කොටස'),
    t('Diagnosis', 'දෝෂ නිර්ණය'),
  ];
  const hints = {
    number: t('Enter both predictions as numbers.', 'අගයන් දෙකම සංඛ්‍යා ලෙස ඇතුළත් කරන්න.'),
    incomplete: t(
      'Complete all four answers before submitting.',
      'භාර දීමට පෙර පිළිතුරු හතරම සම්පූර්ණ කරන්න.',
    ),
    span: t(
      'The tips span different rows. Put both tips on one resistor to record its voltage.',
      'තුඩු පේළි දෙකකයි. බැස්ම සටහන් කිරීමට තුඩු දෙකම එකම ප්‍රතිරෝධකයට තබන්න.',
    ),
  };
  const primary = (key, label) => b(key, label + ' →', 'mtMain');
  const row = (html) => '<div class="ohRow">' + html + '</div>';
  const inputs = () =>
    ['mA', 'V']
      .map(
        (unit, i) =>
          `<label class="dxField"><span>${i + 1}. ${fields[i]}</span><input type="text" inputmode="decimal" maxlength="12" placeholder="—" autocomplete="off" name="${i ? 'drop' : 'current'}">${unit}</label>`,
      )
      .join('');
  function render() {
    const { stage, index, original, tips, power, before, after, answers, result, review } = s;
    d.dataset.stage = stage;
    const focus = document.activeElement?.dataset.exam;
    const { volts, current } = circuit(s);
    const part = 'R' + (index + 1),
      short = original === 'short',
      won = stage === 'won',
      retest = stage === 'verify' || won;
    const measure = s.ohms
      ? short
        ? '0.00 Ω'
        : 'OL'
      : volts === null
        ? '— V'
        : volts.toFixed(2) + ' V';
    const log = retest ? after : before;
    s.flow = !!(model && mode !== 'diagram' && (stage === 'review' || won) && power && current);
    showBench(log, measure);
    $('.mtState').innerHTML = `<i class="${power ? 'on' : ''}"></i> 6 V · ${power ? 'ON' : 'OFF'}`;
    $('#dxMode').textContent = s.ohms
      ? t('Resistance', 'ප්‍රතිරෝධය')
      : t('DC voltage', 'DC වෝල්ටීයතාව');
    $('#dxV').textContent = measure;
    $('#dxI').textContent = power ? current.toFixed(1) + ' mA' : 'OFF';
    const scanning = stage === 'scan' || stage === 'verify';
    const recorded = log.filter(Number.isFinite).length;
    const table = $('.dxLog');
    table.hidden = ['predict', 'supply'].includes(stage);
    table.innerHTML =
      `<div class="dxLegend">${retest ? t('After repair', 'අලුත්වැඩියාවෙන් පසු') : t('Measured drops', 'මැනගත් බැස්ම')} <b>${recorded === 4 ? 'Σ ' + log.reduce((a, v) => a + v, 0).toFixed(2) + ' V' : recorded + ' / 4'}</b></div>` +
      '<div class="dxCells">' +
      rows
        .map((i) => {
          const label = `R${i + 1}<small>${log[i] === null ? '—' : log[i].toFixed(2) + ' V'}</small>`;
          return scanning
            ? b(
                's' + i,
                label,
                '',
                tips.every((x) => x === i),
              )
            : `<span class="${result && !retest && i === index ? 'dxFault' : ''}">${label}</span>`;
        })
        .join('') +
      '</div>';
    let heading,
      detail,
      tools = '',
      actions = '',
      hint = '',
      badge = '';
    switch (stage) {
      case 'predict':
        badge = '01';
        heading = t('Predict the readings', 'පාඨාංක අනුමාන කරමු');
        detail = t(
          'Four 100 Ω resistors are in series on a 6 V supply. Predict the current and the drop across each resistor if all four are healthy.',
          '100 Ω ප්‍රතිරෝධක හතරක් 6 V සැපයුමකට ශ්‍රේණිගතව සම්බන්ධයි. දෝෂයක් නැති විට ධාරාව හා එක් ප්‍රතිරෝධකයක වෝල්ටීයතා බැස්ම සොයන්න.',
        );
        tools = inputs();
        hint = t(
          'Four marks. You can edit your answers before you submit.',
          'ලකුණු හතරයි. භාර දීමට පෙර පිළිතුරු වෙනස් කළ හැකියි.',
        );
        actions = primary('power', t('Switch on the trainer', 'සැපයුම සම්බන්ධ කරන්න'));
        break;
      case 'supply':
        badge = '02';
        heading = t('Check the supply', 'සැපයුම මනින්න');
        detail = t(
          'Measure from the positive end of R1 to the negative end of R4 before testing individual parts.',
          'එක් එක් කොටස මැනීමට පෙර R1 හි ධන අග්‍රයේ සිට R4 හි ඍණ අග්‍රය දක්වා වෝල්ටීයතාව මනින්න.',
        );
        actions = primary('source', t('Measure across the supply', 'සැපයුම් වෝල්ටීයතාව මනින්න'));
        break;
      case 'scan':
      case 'verify':
        badge = retest ? '06' : '02';
        heading = retest
          ? t('Verify all four drops', 'බැස්ම හතරම සනාථ කරන්න')
          : t('Probe each resistor', 'එක් එක් ප්‍රතිරෝධකය මනින්න');
        detail = t(
          'Select R1–R4 above or move the probe tips to the brass contacts. Compare the sum of the four drops with the supply.',
          'ඉහත R1–R4 තෝරන්න හෝ තුඩු පිත්තල අග්‍රවලට තබන්න. බැස්ම හතරේ එකතුව සැපයුම් වෝල්ටීයතාව සමඟ සසඳන්න.',
        );
        if (!retest) {
          tools = b(
            'source',
            t('Recheck supply', 'සැපයුම යළි මනින්න') + ' · 6.00 V',
            'mtSecondary',
          );
          if (recorded === 4)
            actions = primary('report', t('Open answer sheet', 'පිළිතුරු පත්‍රය විවෘත කරන්න'));
        }
        break;
      case 'report':
        badge = '03';
        heading = t('Answer sheet', 'පිළිතුරු පත්‍රය');
        detail = t(
          'Use both the current and the voltage readings.',
          'ධාරාව හා වෝල්ටීයතා පාඨාංක දෙකම සලකන්න.',
        );
        tools =
          inputs() +
          '<strong>3. ' +
          fields[2] +
          '</strong>' +
          row(rows.map((i) => b('r' + i, 'R' + (i + 1), '', answers[2] === i)).join('')) +
          '<strong>4. ' +
          fields[3] +
          '</strong>' +
          row(
            Object.entries(labels)
              .map(([k, v]) => b(k, v, '', answers[3] === k))
              .join(''),
          );
        actions = row(
          b('back', t('Recheck', 'යළි මනින්න'), 'mtSecondary') +
            primary('submit', t('Submit', 'භාර දෙන්න')),
        );
        break;

      case 'review': {
        const correct = result.correct[review];
        const expected = ['15 mA', '1.50 V', part, labels[original]];
        const given = [
          decimal(answers[0]) + ' mA',
          decimal(answers[1]) + ' V',
          'R' + (answers[2] + 1),
          labels[answers[3]],
        ];
        badge = review + 1 + ' / 4';
        heading = fields[review];
        detail = [
          t(
            'The four resistors add to 400 Ω. Divide 6 V by 400 Ω to get 0.015 A, then multiply by 1,000 to get 15 mA.',
            'ප්‍රතිරෝධ හතරේ එකතුව 400 Ω යි. 6 V එයින් බෙදූ විට 0.015 A ලැබේ. 1,000 න් ගුණ කළ විට 15 mA යි.',
          ),
          t(
            'Four equal resistors divide 6 V equally. Each should drop 6 ÷ 4 = 1.50 V.',
            'සමාන ප්‍රතිරෝධක හතරට 6 V සමව බෙදේ. එක් එක් බැස්ම 6 ÷ 4 = 1.50 V යි.',
          ),
          short
            ? t(
                `${part} has 0 V across it while 20 mA flows. The other three each drop 2 V, accounting for the full 6 V.`,
                `20 mA ගලන විට ${part} හි බැස්ම 0 V යි. අනෙක් තුනේ 2 V බැගින් තිබෙන නිසා එකතුව 6 V යි.`,
              )
            : t(
                `Only ${part} has the full 6 V across it. The other three drop 0 V because the current is zero.`,
                `මුළු 6 V ම ඇත්තේ ${part} දෙපසයි. ධාරාව ශුන්‍ය නිසා අනෙක් තුනේ බැස්ම 0 V යි.`,
              ),
          short
            ? t(
                'A short bypasses 100 Ω. The remaining 300 Ω draws 6 ÷ 300 = 0.020 A. A zero drop alone would not prove a short.',
                'ලුහු මාර්ගය 100 Ω මඟහරියි. ඉතිරි 300 Ω තුළින් 6 ÷ 300 = 0.020 A ගලයි. බැස්ම ශුන්‍ය වීම පමණින් ලුහු වීම තහවුරු නොවේ.',
              )
            : t(
                'A break stops current through the whole loop. The healthy resistors also read zero volts because V = IR.',
                'විවෘත දෝෂය නිසා මුළු පරිපථයේම ධාරාව නවතී. V = IR නිසා නිවැරදි ප්‍රතිරෝධකවලත් බැස්ම ශුන්‍ය වේ.',
              ),
        ][review];
        tools = `<div class="dxMark ${correct ? '' : 'dxMiss'}"><b>${correct ? t('Correct', 'නිවැරදියි') : t('Review', 'යළි බලන්න')}</b><span>${t('Your answer', 'ඔබේ පිළිතුර')} · ${given[review]}</span><strong>${t('Correct answer', 'නිවැරදි පිළිතුර')} · ${expected[review]}</strong></div>`;
        actions = row(
          (review ? b('prev', '← ' + t('Back', 'ආපසු'), 'mtSecondary') : '') +
            primary('next', review === 3 ? t('Repair', 'අලුත්වැඩියා කරන්න') : t('Next', 'ඊළඟ')),
        );
        break;
      }
      case 'isolate':
        badge = '04';
        heading = t('Disconnect the supply', 'සැපයුම විසන්ධි කරන්න');
        detail = t(
          'Switch off before moving the suspect module to the isolated test socket.',
          'දෝෂ සහිත කොටස වෙන් කළ පරීක්ෂණ අග්‍ර වෙත ගෙන යාමට පෙර සැපයුම විසන්ධි කරන්න.',
        );
        actions = primary('power', t('Switch off', 'විසන්ධි කරන්න'));
        break;
      case 'remove':
        badge = '04';
        heading = t('Isolate ', 'වෙන් කරන්න ') + part;
        detail = t(
          'Select the module on the board to move it to the separate test socket below.',
          'කොටස පහළ ඇති වෙනම පරීක්ෂණ ස්ථානයට ගෙන යාමට පුවරුවෙන් තෝරන්න.',
        );
        actions = primary('remove', t('Isolate ', 'වෙන් කරන්න ') + part);
        break;
      case 'test':
        badge = '05';
        heading = t('Test the isolated module', 'වෙන් කළ කොටස පරීක්ෂා කරන්න');
        detail = t(
          'The supply is off. Switch the meter to Ω and test the complete module, including any internal bypass.',
          'සැපයුම විසන්ධියි. මීටරය Ω වෙත හරවා අභ්‍යන්තර අතුරු මාර්ගද ඇතුළුව මුළු කොටසම පරීක්ෂා කරන්න.',
        );
        actions = primary('ohms', t('Measure resistance', 'ප්‍රතිරෝධය මනින්න'));
        break;
      case 'confirm':
        badge = '05';
        heading = part + ' · ' + measure;
        detail = short
          ? t(
              'The module reads 0 Ω because the short bridges its terminals. Remove the bypass and return the meter to DC volts.',
              'අග්‍ර ලුහු වී ඇති නිසා මුළු කොටසේ පාඨාංකය 0 Ω යි. ලුහු මාර්ගය ඉවත් කර මීටරය නැවත DC වෝල්ට් වෙත හරවන්න.',
            )
          : t(
              'OL indicates an open path here. Replace the broken module with a 100 Ω module and return to DC volts.',
              'මෙහි OL යනු විවෘත මාර්ගයකි. ඒ වෙනුවට 100 Ω කොටසක් සවි කර DC වෝල්ට් වෙත හරවන්න.',
            );
        actions = primary('restore', t('Repair and refit', 'නිවැරදි කර යළි සවි කරන්න'));
        break;
      case 'restart':
        badge = '06';
        heading = t('Restore power', 'සැපයුම යළි දෙන්න');
        detail = t(
          'The meter is back in DC voltage mode. Switch on and test the repaired circuit.',
          'මීටරය දැන් DC වෝල්ටීයතා මාදිලියේයි. සැපයුම දී පරිපථය යළි පරීක්ෂා කරන්න.',
        );
        actions = primary('power', t('Switch on', 'සක්‍රිය කරන්න'));
        break;
      case 'won':
        badge = '★ ' + result.stars + ' / 3';
        heading = t('Repair verified', 'අලුත්වැඩියාව සාර්ථකයි');
        detail = t(
          'All four drops are 1.50 V and the current is back to 15 mA.',
          'බැස්ම හතරම 1.50 V බැගින් වන අතර ධාරාව යළි 15 mA යි.',
        );
        tools = `<div class="dxMark"><b>${t('Exam score', 'විභාග ලකුණු')} · ${result.marks} / 4</b><span>${part} · ${before[index].toFixed(2)} V → ${after[index].toFixed(2)} V</span></div>`;
        hint =
          saveScore && storage?.()
            ? t('Best stars saved to DC Circuits.', 'හොඳම තරු සුරැකුණි.')
            : t('Stars are not saved in preview mode.', 'පෙරදසුනේ තරු සුරැකෙන්නේ නැත.');
        actions = row(
          b('again', t('New case', 'නව දෝෂයක්'), 'mtSecondary') +
            primary('jobs', t('Finish', 'අවසන් කරන්න')),
        );
        break;
    }
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;
    $('.ohControls').innerHTML = tools;
    for (const el of d.querySelectorAll('input')) el.value = answers[el.name === 'current' ? 0 : 1];
    $('.mtActions').innerHTML = actions;
    $('.mtNotice').textContent = hints[s.note] || hint;
    $('.mtNotice').classList.toggle('mtWarn', !!s.note);
    if (focus) button(focus)?.focus({ preventScroll: true });
  }
  function pick(k) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (k === 'in' || k === 'out') return model?.view(k);
    if (['home', 'scale', 'board', 'diagram'].includes(k)) {
      mode = k;
      if (k !== 'diagram') model?.view(k);
      return render();
    }
    if (k.startsWith('probe')) return;
    const old = s.stage;
    examAction(s, k.replace(/^pad/, 's'));
    if (s.stage !== old) {
      if (s.stage === 'won') saveScore?.(s.result.stars);
      $('.mtPanel').scrollTop = 0;
      if (mode !== 'diagram' && ['scan', 'verify', 'confirm', 'predict'].includes(s.stage)) {
        mode = 'home';
        model.view(mode);
      }
    }
    render();
    if (s.note) $('.mtNotice').scrollIntoView({ block: 'nearest' });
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
    const k = e.target.closest('button')?.dataset.exam;
    if (k) pick(k);
  };
  d.oninput = (e) => examAction(s, e.target.name, e.target.value);
  d.onkeydown = (e) => {
    e.stopPropagation();
    if (e.key === 'Enter' && e.target.tagName === 'INPUT' && s.stage === 'predict') {
      e.preventDefault();
      pick('power');
    }
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  render();
  return close;
}
