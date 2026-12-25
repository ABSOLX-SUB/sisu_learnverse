import { labPanel } from './lab-panel.js';
import { fieldCourse } from './soil-course.js';
import {
  job,
  names,
  chips,
  code,
  hex,
  initial,
  advance,
  matching,
  done,
  complete,
  count,
  shown,
  compare,
  stars,
} from './munsell-state.js';
import { diagram, report, stateName } from './munsell-diagram.js';
import { munsellBench } from './munsell-model.js';
import './ph-ec.css';

export function openMunsell({ t, saveScore, storage, locked, back }) {
  const views = {
    home: '3D',
    top: t('Top', 'ඉහළ'),
    chart: t('Chart', 'සටහන'),
    flow: t('Diagram', 'රූප සටහන'),
    table: t('Data', 'දත්ත'),
  };
  const { d, $, b } = labPanel(
    t,
    job,
    t('Munsell soil colour bench', 'මන්සල් පාංශු වර්ණ පරීක්ෂණය'),
    views,
    t('Soil & weather', 'පස හා කාලගුණය'),
  );
  d.classList.add('peLab', 'mnLab');
  const stage = $('.mtStage'),
    graphic = $('.vnGraphic'),
    note = $('.vnNote'),
    base = $('.mtBase').textContent;
  const model = munsellBench(stage, (key) => act(key));
  // The matching prompts and the notation question keep the lesson wording.
  const lesson = fieldCourse(t)[3].steps;
  const main = (key, label, extra = '') => b(key, label, 'vnMain', extra);
  const sub = (key, label, extra = '') => b(key, label, 'vnSub', extra);
  const cell = (label, value) => '<div>' + label + '<b>' + value + '</b></div>';
  const hint = t(
    'Check the hue page first, then value, then chroma.',
    'පළමුව පැහැ පිටුවත් පසුව දීප්තියත් අවසන තීව්‍රතාවත් බලන්න.',
  );
  const result = {
    match: t('This chip matches the sample.', 'මෙම වර්ණ කොටුව නියැදියට ගැළපේ.'),
    hue: t(
      'The chip is from the wrong hue page. Compare how red or yellow the soil looks.',
      'මෙම වර්ණ කොටුව වැරදි පැහැ පිටුවකිනි. පස කෙතරම් රතු හෝ කහ පැහැදැයි සසඳන්න.',
    ),
    light: t(
      'Right hue page, but the chip is lighter than the soil. Try a lower value.',
      'පැහැ පිටුව නිවැරදියි. එහෙත් වර්ණ කොටුව පසට වඩා ලා පැහැයි. අඩු දීප්ති අගයක් තෝරන්න.',
    ),
    dark: t(
      'Right hue page, but the chip is darker than the soil. Try a higher value.',
      'පැහැ පිටුව නිවැරදියි. එහෙත් වර්ණ කොටුව පසට වඩා අඳුරුය. වැඩි දීප්ති අගයක් තෝරන්න.',
    ),
    chroma: t(
      'Hue and value match, but the colour strength differs. Try another chroma.',
      'පැහැය හා දීප්තිය ගැළපේ. එහෙත් වර්ණ තීව්‍රතාව වෙනස්ය. වෙනත් තීව්‍රතාවක් තෝරන්න.',
    ),
  };
  const feedback = {
    ...result,
    dryfirst: t(
      'Record the dry colour first. Once the soil is wet you cannot see it dry again.',
      'පළමුව වියළි වර්ණය සටහන් කරන්න. පස තෙමූ පසු එය නැවත වියළිව දැකිය නොහැක.',
    ),
    logged: t(
      'This colour is already on the record sheet.',
      'මෙම වර්ණය දැනටමත් සටහන් පත්‍රයේ ඇත.',
    ),
    nochip: t(
      'Choose a chip from the chart first.',
      'පළමුව සටහනෙන් වර්ණ කොටුවක් තෝරන්න.',
    ),
    missing: t(
      'Some colours are still missing. Every sample needs a dry and a moist record.',
      'තවත් වර්ණ සටහන් කළ යුතුය. සෑම නියැදියකටම වියළි හා තෙත් සටහනක් අවශ්‍යයි.',
    ),
    fValue: t(
      'Value is the row on a page, not the page itself. Look at the page headings again.',
      'දීප්තිය යනු පිටුවේ පේළියයි. පිටුව නොවේ. පිටු ශීර්ෂ නැවත බලන්න.',
    ),
    fChroma: t(
      'Chroma is the column on a page, not the page itself. Look at the page headings again.',
      'තීව්‍රතාව යනු පිටුවේ තීරුවයි. පිටුව නොවේ. පිටු ශීර්ෂ නැවත බලන්න.',
    ),
    vHue: t(
      'Hue is the letters and number before the space, such as 8.5R. Try again.',
      'පැහැය යනු හිස්තැනට පෙර ඇති අකුරු හා අංකයයි. උදා: 8.5R. නැවත උත්සාහ කරන්න.',
    ),
    vChroma: t(
      'Chroma is the number after the slash. Try again.',
      'තීව්‍රතාව යනු ඇල ඉරට පසු අංකයයි. නැවත උත්සාහ කරන්න.',
    ),
  };
  let s = initial(),
    view;
  function paint(reset = false) {
    const flat = view === 'flow' || view === 'table';
    if (flat) graphic.innerHTML = view === 'table' ? report(s, t) : diagram(s, t);
    else {
      if (reset) model.view(view);
      model.update(s);
    }
  }
  const tag = (i = s.sample) => names[i] + ' · ' + stateName(s.wet[i], t);
  function status() {
    $('.vnStatus').textContent =
      view === 'table'
        ? t('Your records', 'ඔබේ සටහන්')
        : matching(s)
          ? t('Sample ', 'නියැදිය ') + tag()
          : s.stage === 'intro'
            ? t('Three dry samples', 'වියළි නියැදි තුනක්')
            : t('Recorded data', 'සටහන් කළ දත්ත');
  }
  function show(key, reset = true) {
    view = model || key === 'table' ? key : 'flow';
    const flat = view === 'flow' || view === 'table';
    stage.classList.toggle('vnFlat', flat);
    $('.vnZoom').hidden = flat;
    for (const id of Object.keys(views)) {
      const el = $('.vnDock [data-vn="' + id + '"]');
      el.hidden = !model && id !== 'flow' && id !== 'table';
      el.setAttribute('aria-pressed', id === view);
    }
    status();
    paint(reset);
  }
  const samples = () =>
    '<div class="peCups">' +
    names
      .map((n, i) => {
        const full = s.log[i].every((v) => v !== null);
        return sub('s' + i, n + (full ? ' ✓' : ''), `aria-pressed="${s.sample === i}" aria-label="${t('Sample', 'නියැදිය')} ${n}"`);
      })
      .join('') +
    sub('wet', '💧', `aria-label="${t('Moisten the sample', 'නියැදිය තෙමන්න')}" aria-pressed="${s.wet[s.sample]}"`) +
    '</div>';
  const swatches = () =>
    '<div class="mnChips">' +
    chips
      .map((c, i) =>
        sub('c' + i, `<i style="background:${hex(i)}"></i>${c[0]}`, `aria-pressed="${s.chip === i}"`),
      )
      .join('') +
    '</div>';
  function render() {
    const k = s.stage,
      i = s.sample,
      state = s.wet[i] ? 1 : 0;
    let title,
      prompt,
      cells = '',
      inputs = '',
      message = '',
      actions = '';
    if (k === 'intro') {
      title = t('Read a soil colour', 'පාංශු වර්ණය කියවමු');
      prompt = t(
        'A Munsell code names a colour in three parts. Match each soil sample to a chip when it is dry, then moisten it and match it again.',
        'මන්සල් කේතයක් වර්ණයක් කොටස් තුනකින් නම් කරයි. එක් එක් පස් නියැදිය වියළිව තිබියදී වර්ණ කොටුවකට ගළපා, පසුව තෙමා නැවත ගළපන්න.',
      );
      cells = cell(t('Hue page', 'පැහැ පිටුව'), '10YR') + cell(t('Value / chroma', 'දීප්තිය / තීව්‍රතාව'), '5 / 3');
      message = fieldCourse(t)[3].demo[0][2];
      actions = main('start', t('Start matching →', 'ගැළපීම අරඹන්න →'));
    } else if (matching(s)) {
      const free = k === 'free',
        logged = s.log[i][state] !== null,
        full = s.log[i].every((v) => v !== null);
      title = free
        ? t('Free practice', 'නිදහස් පුහුණුව')
        : t('Sample ', 'නියැදිය ') + tag() + ' · ' + count(s) + ' / 6';
      prompt = free
        ? t(
            'Hold any chip beside any sample, dry or moist. Your assessed records stay in Data.',
            'ඕනෑම වර්ණ කොටුවක් වියළි හෝ තෙත් ඕනෑම නියැදියක් අසල තබා බලන්න. ඇගයූ සටහන් දත්ත යටතේ සුරැකේ.',
          )
        : complete(s)
          ? t('All six colours are recorded. Continue to the questions.', 'වර්ණ හයම සටහන් විය. ප්‍රශ්න වෙත යන්න.')
          : full
            ? t(`Sample ${names[i]} is complete. Choose another sample.`, `නියැදිය ${names[i]} සම්පූර්ණයි. වෙනත් නියැදියක් තෝරන්න.`)
            : logged
              ? t(
                  `Dry colour recorded. Moisten sample ${names[i]} with the wash bottle.`,
                  `වියළි වර්ණය සටහන් විය. සේදුම් බෝතලයෙන් නියැදිය ${names[i]} තෙමන්න.`,
                )
              : s.chip === null
                ? lesson[i * 2 + state].prompt
                : t(
                    'Compare the chip with the soil beside it, then record the match.',
                    'වර්ණ කොටුව අසල ඇති පස සමඟ සසඳා ගැළපීම සටහන් කරන්න.',
                  );
      cells =
        cell(t('Sample', 'නියැදිය'), tag()) +
        cell(t('Chip held', 'තෝරාගත් කොටුව'), s.chip === null ? '—' : code(s.chip));
      inputs = samples() + swatches();
      message = !free ? '' : s.chip !== null ? result[compare(s.chip, shown(s))] : hint;
      if (!free)
        actions = complete(s)
          ? main('decide', t('Continue →', 'ඉදිරියට →'))
          : main(
              'record',
              '● ' + t('Record this match', 'මෙම ගැළපීම සටහන් කරන්න'),
              s.chip === null || logged ? 'aria-disabled="true"' : '',
            );
    } else if (k === 'family') {
      title = t('Why a different page?', 'වෙනත් පිටුවක් ඇයි?');
      prompt = t(
        'Samples A and C matched chips on the 10YR page. Sample B matched on the 2.5YR page. What does that tell you about sample B?',
        'A හා C නියැදි 10YR පිටුවේ වර්ණ කොටුවලට ගැළපිණි. B නියැදිය ගැළපුණේ 2.5YR පිටුවේය. එයින් B නියැදිය ගැන කුමක් කිව හැකිද?',
      );
      actions =
        sub('fValue', t('It is lighter, so its value differs', 'එය ලා පැහැති බැවින් දීප්තිය වෙනස්ය')) +
        sub('fHue', t('It has a redder hue', 'එහි පැහැය වඩා රතුය')) +
        sub('fChroma', t('Its colour is weaker, so its chroma differs', 'එහි වර්ණය දුර්වල බැවින් තීව්‍රතාව වෙනස්ය'));
      message = t('Each page of the book is one hue.', 'පොතේ එක් පිටුවක් එක් පැහැයකි.');
    } else if (k === 'value') {
      title = t('Read the code', 'කේතය කියවන්න');
      prompt = lesson[6].prompt;
      actions = ['vHue', 'vValue', 'vChroma'].map((key, n) => sub(key, lesson[6].choices[n])).join('');
      message = t(
        'Look at how the value column changed when each sample was moistened.',
        'එක් එක් නියැදිය තෙමූ විට දීප්ති තීරුව වෙනස් වූ අයුරු බලන්න.',
      );
    } else {
      title = t('Soil colours recorded', 'පාංශු වර්ණ සටහන් විය');
      prompt = t(
        'Every sample became darker when moist. The value fell, but the hue page stayed the same. Always write the moisture state beside the code.',
        'තෙමූ විට සෑම නියැදියක්ම අඳුරු විය. දීප්ති අගය අඩු වූ නමුත් පැහැ පිටුව වෙනස් නොවීය. කේතය සමඟ තෙතමන තත්ත්වය සැමවිටම සටහන් කරන්න.',
      );
      cells = cell(t('Records', 'සටහන්'), '6 / 6') + cell(t('Stars', 'තරු'), '★'.repeat(stars(s.errors)));
      message = lesson[6].why;
      actions = sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න'));
    }
    if (done(s))
      actions +=
        sub('save', t('↓ Save results sheet', '↓ ප්‍රතිඵල පත්‍රය සුරකින්න')) +
        main('jobs', t('Back to jobs →', 'වැඩ ලැයිස්තුව →'));
    $('.mtStep').textContent = '★ ' + stars(s.errors) + ' / 3';
    $('.vnTitle').innerHTML = '<h2>' + title + '</h2><p>' + prompt + '</p>';
    $('.vnMeter').innerHTML = cells;
    $('.vnInputs').innerHTML = inputs;
    $('.vnActions').innerHTML = actions;
    note.textContent = feedback[s.warn] || message;
    note.classList.toggle('vnWarn', !!s.warn);
    $('.mtBase').textContent = !done(s)
      ? base
      : locked
        ? t('Finish the earlier practical to save stars.', 'තරු සුරැකීමට පෙර ප්‍රායෝගිකය අවසන් කරන්න.')
        : saveScore && storage?.()
          ? t('Best stars saved.', 'හොඳම තරු සුරැකුණි.')
          : t('Preview scores are not saved.', 'පෙරදසුනේ ලකුණු සුරැකෙන්නේ නැත.');
  }
  function act(key) {
    if (key === 'exit' || key === 'jobs') return close(key === 'jobs');
    if (Object.hasOwn(views, key)) return show(key);
    if (key === 'in' || key === 'out') return model?.view(key);
    if (key === 'cam') return model?.view(view);
    if (key === 'save') {
      const link = document.createElement('a');
      link.download = 'Sisu-BST-' + job.code + '-soil-colour.svg';
      link.href = URL.createObjectURL(new Blob([report(s, t)], { type: 'image/svg+xml' }));
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 5000);
      return;
    }
    const old = s.stage,
      focus = document.activeElement?.dataset.vn;
    if (key === 'reset') s = initial();
    else advance(s, key);
    const change = old !== s.stage || key === 'reset';
    if (change && s.stage === 'won') saveScore?.(s.errors);
    render();
    if (change) {
      show(
        matching(s) || s.stage === 'intro' ? (view === 'table' || !view ? 'home' : view) : 'table',
        s.stage === 'intro',
      );
      $('.mtPanel').scrollTop = 0;
      $('.vnTitle').focus({ preventScroll: true });
    } else {
      show(view, false);
      if (focus) $('.mtPanel [data-vn="' + focus + '"]')?.focus({ preventScroll: true });
    }
    if (s.warn) note.scrollIntoView({ block: 'nearest' });
  }
  d.onclick = (e) => {
    const el = e.target.closest('[data-vn]');
    if (el) act(el.dataset.vn);
  };
  d.onkeydown = (e) => {
    e.stopPropagation();
    const key = e.target.closest?.('g[data-vn]')?.dataset.vn;
    if (key && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      act(key);
    }
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  function close(jobs = false) {
    if (!d.isConnected) return;
    model?.dispose();
    d.close();
    d.remove();
    back(jobs);
  }
  render();
  show('home');
  return close;
}
