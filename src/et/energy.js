import { energyView } from './energy-view.js';
import {
  job,
  newEnergy,
  steps,
  sliders,
  usage,
  readings,
  energyAction,
  sampleRate,
} from './energy-state.js';
import './energy.css';
import { earned } from './workshop.js';
import './scope.css';
import './rms.css';
import './phase-r.css';
import './lcr.css';
export function openEnergy({ t, saveScore, storage, locked, back }) {
  const s = newEnergy(),
    d = document.createElement('dialog');
  const $ = (sel) => d.querySelector(sel);
  const title = t('Energy lab', 'ශක්ති පරීක්ෂණය');
  const b = (key, text, cls = '', active) =>
    `<button type="button" class="${cls}" data-energy="${key}" ${active === undefined ? '' : 'aria-pressed="' + active + '"'}>${text}</button>`;

  d.className = 'mtLab ohLab scLab rmLab prLab lcrLab energyLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp; / &nbsp; S11</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport"><div class="mtStage"><div class="energyChart"></div></div><div class="mtState"></div>
 <div class="mtTools">${b('in', '＋')}${b('out', '−')}</div>
 <div class="mtFoot"><div class="mtTools">${b('home', t('Bench', 'වැඩපොළ'))}${b('front', t('Front', 'ඉදිරිපස'))}${b('meters', t('Meters', 'මීටර'))}${b('screen', t('Chart', 'ප්‍රස්තාරය'))}</div></div>
 </div><div class="mtPanel"><div class="mtKicker">${saveScore ? t('ELECTRICAL INSTALLATIONS', 'විදුලි ස්ථාපන') : t('FREE PREVIEW', 'නොමිලේ පෙරදසුන')}</div>
 <h2>${t('Lighting costs', 'ආලෝක වියදම')}</h2>

<div class="mtGuide" tabindex="-1"></div>
<div class="rmRead" aria-live="polite"></div><div class="emCosts"></div><div class="scControls"></div>
<div class="mtNotice" role="status"></div>
<div class="mtActions"></div>
<div class="mtBase">${t('Sample flat rate · Energy charge only', 'ආදර්ශ ඒකක මිලක් · ශක්ති ගාස්තුව පමණයි')}</div>
</div></div>`;
  document.body.append(d);
  d.showModal();
  const stage = $('.mtStage');

  const btn = (k) => $('[data-energy="' + k + '"]');
  const model = energyView(stage, act, s);
  const views = ['home', 'front', 'meters', 'screen'];
  let view;
  const preview = locked
    ? t('Finish 7.7.3 to save stars here.', 'මෙහි තරු සුරැකීමට 7.7.3 නිම කරන්න.')
    : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  const row = (html) => '<div class="rmChoices">' + html + '</div>';
  const item = (name, value) => `<div><span>${name}</span><b>${value}</b></div>`;

  const button = (key, label) => b(key, label, 'mtSecondary');

  function show(k) {
    view = model ? k : 'screen';
    stage.classList.toggle('scFlat', view === 'screen');
    $('.mtViewport > .mtTools').style.display = view === 'screen' ? 'none' : '';
    $('.mtFoot').style.display = model ? '' : 'none';
    for (const id of views) btn(id).setAttribute('aria-pressed', view === id);
    if (view !== 'screen') {
      model.view(view);
      model.update();
    }
  }

  const tr = (text) => t(...text.split(' / '));

  const names = ['A · 60 W', 'B · 9 W LED'];
  const trialHours = job.actions[1].target;
  const trial = usage(trialHours, sampleRate);
  const guide = {
    demo: [
      t('Compare two lamps', 'පහන් දෙක සසඳන්න'),
      t(
        'Both lamps give the same light in this model. Tap A or B to include each lamp. Change daily use and the sample price to compare 30 days.',
        'මෙහි පහන් දෙකෙන්ම සමාන ආලෝකයක් ලැබේ. පහන් තේරීමට A හෝ B ඔබන්න. දෛනික කාලය හා ආදර්ශ මිල වෙනස් කර දින 30ක වියදම සසඳන්න.',
      ),
    ],
    run: [
      t('Run the comparison', 'සැසඳීම අරඹන්න'),
      t(
        'Run both lamps for 150 simulated hours. Watch the two meters. Which one records less energy?',
        'පහන් දෙකම ආදර්ශ පැය 150ක් දල්වන්න. මීටර දෙක බලන්න. අඩු ශක්තියක් සටහන් කරන්නේ කුමක්ද?',
      ),
    ],
    cost: [
      t('Calculate the saving', 'ඉතිරි මුදල සොයන්න'),
      t(
        'At a sample rate of Rs 40 per kWh, how much would you save by switching to the LED for 150 hours?',
        'ආදර්ශ ඒකක මිල රු. 40 නම් පැය 150ක් LED පහන යොදා ගැනීමෙන් ඉතිරි වන මුදල කීයද?',
      ),
    ],
    budget: [
      t('Stay within 2 kWh', '2 kWh සීමාව තුළ සිටින්න'),
      t(
        'How many whole hours per day can the 9 W LED run for 30 days? Find the maximum that keeps usage at or below 2 kWh.',
        'දින 30ක් තුළ 2 kWh නොඉක්මවා 9 W LED පහන දිනකට දැල්විය හැකි උපරිම සම්පූර්ණ පැය ගණන සකසන්න.',
      ),
    ],
    won: [
      t('Comparison complete', 'සැසඳීම සම්පූර්ණයි'),
      t(
        'At 5 hours a day, the LED saves 7.65 kWh in 30 days. At 7 hours a day, it still uses only 1.89 kWh.',
        'දිනකට පැය 5 බැගින් දින 30කදී LED පහනෙන් 7.65 kWh ඉතිරි වේ. දිනකට පැය 7 බැගින් වුවත් එයට වැය වන්නේ 1.89 kWh පමණි.',
      ),
    ],
  };
  const wrong = {
    cost: t(
      'Multiply the saving by the sample price. 7.65 × 40 = Rs 306. The LED alone costs Rs 54.',
      'ඉතිරි ශක්තිය ඒකක මිලෙන් ගුණ කරන්න. 7.65 × 40 = රු. 306 යි. LED පහනට පමණක් රු. 54 යි.',
    ),
    budget: t(
      '7 hours uses 0.009 × 7 × 30 = 1.89 kWh. At 8 hours the total reaches 2.16 kWh, over budget.',
      'පැය 7 බැගින් 0.009 × 7 × 30 = 1.89 kWh යි. පැය 8 බැගින් 2.16 kWh නිසා සීමාව ඉක්මවයි.',
    ),
  };
  const headings = [
    t('Convert the power', 'ජවය පරිවර්තනය කරන්න'),
    t('Set the timer', 'කාලය සකසන්න'),
    t('Predict meter A', 'A මීටරයේ අගය සොයන්න'),
    t('Compare the readings', 'පාඨාංක සසඳන්න'),
  ];
  const hints = {};
  ['power', 'hours', 'predict', 'saving'].forEach((key, i) => {
    const a = job.actions[i];
    guide[key] = [headings[i], tr(a.prompt)];
    hints[key] = tr(a.hint);
    wrong[key] = tr(a.reason);
  });
  const rs = (v) => t('Rs ', 'රු. ') + Number(v.toFixed(2));
  const choices = {
    power: job.actions[0].options,
    cost: [trial.cost[1], trial.money, trial.cost[0]].map(rs),
  };
  const units = {
    daily: 'h',
    rate: t('Rs', 'රු.'),
    hours: 'h',
    predict: 'kWh',
    saving: 'kWh',
    budget: 'h',
  };
  const captions = {
    daily: t('Hours/day', 'පැය/දින'),
    rate: t('Price/kWh', 'මිල/kWh'),
    hours: t('Total time', 'මුළු කාලය'),
    predict: t('Energy', 'ශක්තිය'),
    saving: t('Saved', 'ඉතිරිය'),
    budget: t('Hours/day', 'පැය/දින'),
  };
  function slider(k) {
    const { min, max, step } = sliders[k];
    return `<label>${captions[k]}<input name="${k === 'daily' || k === 'rate' ? k : 'answer'}" type="range" min="${min}" max="${max}" step="${step}"><output></output></label>`;
  }
  function sync() {
    const k = s.stage,
      r = readings(s);
    d.querySelectorAll('input[type=range]').forEach((input) => {
      const name = input.name === 'answer' ? k : input.name;
      const value = s[input.name];
      input.value = value;
      const caption = name === 'rate' ? rs(value) : Number(value.toFixed(2)) + ' ' + units[name];
      input.nextElementSibling.textContent = caption;
      input.setAttribute('aria-valuetext', caption);
    });
    for (const [i, key] of ['a', 'b'].entries())
      btn(key)?.setAttribute('aria-pressed', s.enabled[i]);
    const measured = (v) => (v === null ? '—' : Number(v.toFixed(2)) + ' kWh');
    const bill = k === 'demo' || k === 'won';
    const elapsed = r.time + ' h';
    $('.mtState').textContent =
      (k === 'run' ? r.time + ' / ' + trialHours + ' h' : elapsed) +
      ' · ' +
      (k === 'budget' ? 'LED' : t('Energy lab', 'ශක්ති පරීක්ෂණය'));
    $('.rmRead').setAttribute('aria-live', s.running ? 'off' : 'polite');
    $('.rmRead').innerHTML =
      names.map((name, i) => item(name, measured(r.energy[i]))).join('') +
      (k === 'cost'
        ? item(t('Saved', 'ඉතිරිය'), trial.saved + ' kWh')
        : k === 'budget'
          ? item(t('Limit', 'සීමාව'), '2 kWh')
          : item(t('Time', 'කාලය'), elapsed));
    const showCost = bill && r.energy.every((v) => v !== null);
    $('.emCosts').innerHTML = bill
      ? names
          .map((_, i) => item(i ? 'B' : 'A', r.energy[i] === null ? '—' : rs(r.cost[i])))
          .join('') + item(t('Saving', 'ඉතිරිය'), showCost ? rs(r.money) : '—')
      : '';
    const peak = Math.max(9, 0.06 * r.time);
    $('.energyChart').innerHTML =
      `<section><strong>${elapsed} · kWh</strong>${names.map((name, i) => `<div><span>${name}</span><b>${measured(r.energy[i])}</b></div><article><i style="width:${(100 * (r.energy[i] || 0)) / peak}%"></i></article>`).join('')}</section>`;
    if (k === 'run') {
      btn('play').textContent = s.running
        ? t('Pause', 'නවතන්න')
        : s.elapsed === trialHours
          ? t('Replay', 'යළි අරඹන්න')
          : s.elapsed
            ? t('Resume', 'ඉදිරියට')
            : t('Run test', 'පරීක්ෂණය අරඹන්න');
      btn('finish').disabled = s.elapsed === trialHours;
      btn('check').disabled = s.elapsed !== trialHours;
    }
    const note = $('.mtNotice');
    note.classList.toggle('mtWarn', !!s.note);
    const message =
      wrong[s.note] ||
      hints[k] ||
      (k === 'demo'
        ? locked
          ? preview
          : t(
              'Power × time gives energy. Compare each lamp separately.',
              'ජවය × කාලය = ශක්තිය. එක් එක් පහන වෙන වෙනම සසඳන්න.',
            )
        : k === 'won'
          ? saveScore && storage?.()
            ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
            : preview
          : k === 'cost'
            ? t('Use the difference in energy, in kWh.', 'ශක්ති වෙනස kWh වලින් ගන්න.')
            : k === 'run' && s.elapsed === trialHours
              ? t('A used 9 kWh and B used 1.35 kWh.', 'A ට 9 kWh හා B ට 1.35 kWh වැය වුණා.')
              : '');
    if (note.textContent !== message) note.textContent = message;
    if (view !== 'screen') model.update();
  }
  function render() {
    const k = s.stage,
      [heading, detail] = guide[k];
    const badge =
      k === 'demo'
        ? t('Free play', 'නිදහස් පුහුණුව')
        : k === 'won'
          ? '★ ' + earned(s.errors) + ' / 3'
          : steps.indexOf(k) + ' / ' + (steps.length - 2);
    $('.mtGuide').innerHTML =
      `<span class="mtStep">${badge}</span><h3>${heading}</h3><p>${detail}</p>`;
    $('.scControls').innerHTML =
      k === 'demo'
        ? row(b('a', names[0], 'scTrigger') + b('b', names[1], 'scTrigger')) +
          slider('daily') +
          slider('rate')
        : k === 'run'
          ? row(button('play', '') + button('finish', t('Skip to end', 'අවසන් අගය')))
          : choices[k]
            ? choices[k].map((v, i) => button('ans' + i, v)).join('')
            : sliders[k]
              ? slider(k)
              : '';
    $('.mtActions').innerHTML =
      k === 'demo'
        ? b('start', t('Start practical', 'ප්‍රායෝගිකය අරඹන්න') + ' →', 'mtMain')
        : k === 'won'
          ? button('reset', t('Try again', 'නැවත උත්සාහ කරන්න')) +
            b('jobs', t('Finish', 'අවසන් කරන්න'), 'mtMain')
          : choices[k]
            ? ''
            : b(
                'check',
                (k === 'run'
                  ? t('Compare readings', 'පාඨාංක සසඳන්න')
                  : t('Check', 'පරීක්ෂා කරන්න')) + ' →',
                'mtMain',
              );
    sync();
  }
  let frame;
  function animate() {
    cancelAnimationFrame(frame);
    if (!s.running) return;
    const start = performance.now(),
      offset = s.elapsed;
    function tick(now) {
      const delta = offset + Math.floor((now - start) / 40) - s.elapsed;
      if (delta >= 2 || (delta === 1 && s.elapsed === trialHours - 1)) {
        energyAction(s, 'tick', delta);
        sync();
      }
      if (s.running) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  function act(k, value) {
    if (k === 'exit' || k === 'jobs') return close(k === 'jobs');
    if (views.includes(k)) return show(k);
    if (k === 'in' || k === 'out') return model?.view(k);
    const before = s.stage,
      wasRunning = s.running;
    if (/^ans[0-2]$/.test(k)) energyAction(s, 'pick', Number(k.slice(3)));
    else energyAction(s, k, value);
    if (before !== s.stage || k === 'reset') {
      if (s.stage === 'won') saveScore?.(earned(s.errors));
      if (k === 'reset') show('home');
      render();
      $('.mtPanel').scrollTop = 0;
      $('.mtGuide').focus({ preventScroll: true });
    } else sync();
    if (wasRunning !== s.running) animate();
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
  d.oninput = (e) => {
    if (e.target.type === 'range') act(e.target.name, Number(e.target.value));
  };
  d.onclick = (e) => {
    const k = e.target.closest('button')?.dataset.energy;
    if (k) act(k);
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
