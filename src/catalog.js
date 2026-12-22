import { campusLabel } from './sft/subject-paths.js';
import {
  access,
  available,
  balance,
  terms,
  number,
  lessonQuote,
  wallet,
  previewActive,
} from './credits.js';
import {
  products,
  courses,
  choices,
  categories,
  categoriesFor,
  technologyStreams,
  subjectsFor,
  profileCourses,
  preferences,
  confirmStart,
} from './subjects.js';
import { localized } from './medium.js';
import { settings, teachers } from './faculty.js';
import { subjectArt } from './subjectArt.js';
import { glyph } from './glyphs.js';

const paths = {
  syllabus: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  level: 'm12 4 10 5-10 5L2 9zM6 11v6q6 5 12 0v-6M22 9v7',
  medium: 'M3 5h12M9 3v2m3 0c0 5-4 10-9 12m2-9c1 3 3 5 6 7m1 6 5-13 5 13m-8-4h6',
  expand: 'm6 9 6 6 6-6',
};
const symbol = (key) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const summary = (s) => choices.syllabus[s.syllabus] + ' · ' + (s.level === 'ol' ? 'O/L' : 'A/L');

// Saving is separate from starting a trial, unlocking a class, or saving a lesson.
export function toggleSaved(learner, key) {
  const saved = (learner.savedSubjects ??= []);
  const index = saved.indexOf(key);
  if (index === -1) saved.unshift(key);
  else saved.splice(index, 1);
  return index === -1;
}
function pin(learner, key, title) {
  const saved = !!learner.savedSubjects?.includes(key);
  return `<button class="saveSubject" data-save="${key}" aria-pressed="${saved}" aria-label="Save ${title} to My subjects" title="${saved ? 'Remove bookmark' : 'Save to My subjects'}">${glyph('bookmark')}</button>`;
}
export function mySubjects(learner) {
  const savedEntries = [];
  const active = new Map();
  const { syllabus } = preferences(learner);
  const visible = profileCourses(learner);
  const recent = new Map();
  for (const { id, type } of wallet(learner).history) {
    const s = visible.find((course) => course.id === id);
    if (!s) continue;
    const group = (type === 'lesson' ? 'lesson/' : 'game/') + s.source;
    if (!recent.has(group)) recent.set(group, id);
  }
  for (const s of visible) {
    for (const product of Object.keys(products)) {
      const key = product + '/' + s.id;
      const saved = !!learner.savedSubjects?.includes(key);
      const status = access(learner, product, s);
      if (!saved && !['legacy', 'picked', 'owned', 'trial', 'replay'].includes(status)) continue;
      const entry = { s, product, key, saved, status };
      if (saved) savedEntries.push(entry);
      // A single purchase, trial or replay can cover several syllabuses.
      // Show it once, using the course the learner actually opened.
      const group = product + '/' + s.source;
      const previous = active.get(group);
      const preferred = recent.has(group) ? recent.get(group) === s.id : syllabus === s.syllabus;
      if (!previous || saved || (!previous.saved && preferred)) {
        active.set(group, entry);
      }
    }
  }
  return savedEntries.concat([...active.values()].filter((e) => !e.saved));
}
const emptyLibrary = `<div class="emptySubjects">${glyph('bookmark')}<h3>No subjects yet</h3><p>Use the bookmark on a subject to keep it here.</p><a href="#lesson" class="primary">Browse subjects</a></div>`;
function rows(learner, entries, compact = false) {
  const { medium } = preferences(learner);
  return entries
    .map(({ s, product, key, status }) => {
      const copy = localized(s, medium);
      const title = copy.name;
      const label = products[product].name;
      const destination = available(status) ? key : 'library';
      const attr = compact ? `href="#${destination}"` : `data-open="${key}"`;
      const tag = compact ? 'a' : 'button';
      return `<article class="libraryRow">
      <${tag} class="libraryItem" ${attr}>
        <span class="libraryImage">${subjectArt(s.source)}</span>
        <span><strong lang="${medium}">${title}</strong><small>${label} · ${summary(s)}</small></span>${glyph('chevron')}
      </${tag}>
      ${compact ? '' : pin(learner, key, title + ' · ' + label)}
    </article>`;
    })
    .join('');
}
export function library(learner, limit) {
  return rows(learner, mySubjects(learner).slice(0, limit), true) || emptyLibrary;
}
export function libraryPage(page, ui) {
  const learner = ui.student();
  page.innerHTML = `<section class="shelf courseShelf">
    <div class="courseHead"><div><h1>My subjects</h1><p>Return to your saved subjects and active classes.</p></div>
    <a class="primary" href="#lesson" id="browseMore">Browse subjects ${ui.icon('right')}</a></div>
    <div class="courseLine"><div class="subjectTabs" role="group" aria-label="My subjects">
    <button data-saved-only="false" aria-pressed="true">All subjects</button>
    <button data-saved-only="true" aria-pressed="false">Bookmarked</button>
    </div><small role="status"></small></div>
    <div class="libraryTable"></div></section>`;
  const table = page.querySelector('.libraryTable');
  let onlySaved = false;
  function render() {
    const list = mySubjects(learner).filter((e) => !onlySaved || e.saved);
    page.querySelector('#browseMore').hidden = !list.length;
    page.querySelector('[role=status]').textContent =
      list.length + (list.length === 1 ? ' entry' : ' entries');
    table.innerHTML = rows(learner, list) || emptyLibrary;
  }
  page.onclick = ({ target }) => {
    const tab = target.closest('[data-saved-only]');
    if (tab) {
      onlySaved = tab.dataset.savedOnly === 'true';
      page
        .querySelectorAll('[data-saved-only]')
        .forEach((b) => b.setAttribute('aria-pressed', String(b === tab)));
      return render();
    }
    const save = target.closest('[data-save]');
    if (save) {
      const key = save.dataset.save;
      toggleSaved(learner, key);
      ui.persist();
      render();
      (
        table.querySelector('[data-save="' + key + '"]') ||
        page.querySelector('[aria-pressed=true]')
      ).focus({ preventScroll: true });
      return;
    }
    const entry = target.closest('[data-open]');
    if (!entry) return;
    const [product, id] = entry.dataset.open.split('/');
    if (product === 'lesson' && learner === ui.guest()) return ui.account(undefined, 'library');
    const subject = courses.find((s) => s.id === id);
    reviewActivity(
      ui,
      product,
      { ...preferences(learner), level: subject.level, syllabus: subject.syllabus },
      subject,
    );
  };
  render();
}
function filter(key, label, value, fixed = false) {
  if (fixed)
    return `<div class="courseFilter">
      ${symbol(key)}<span>${label}</span>
      <span class="filterSelection">${choices[key][value]}</span>
    </div>`;
  return `<label class="courseFilter">
    ${symbol(key)}<span>${label}</span>
    <span class="filterSelection" aria-hidden="true">${choices[key][value]}</span>
    <select name="${key}" aria-label="${label}">${Object.entries(choices[key])
      .map(
        ([id, text]) => `<option value="${id}" ${value === id ? 'selected' : ''}>${text}</option>`,
      )
      .join('')}</select>
    ${symbol('expand')}</label>`;
}
const subjectCodes = new Map([
  ['et', 'engineering'],
  ['bt', 'biosystems'],
  ['bst', 'biosystems'],
  ['sft', 'science'],
  ['it', 'it'],
  ['ict', 'it'],
]);
export function matchingSubjects(pref, category, query = '') {
  const term = query
    .trim()
    .toLowerCase()
    .replace(/^bio\s*systems?\b/, 'biosystems');
  const code = subjectCodes.get(term);
  return subjectsFor(pref, category).filter((s) => {
    if (code) return s.source === code;
    const copy = localized(s, pref.medium);
    return [s.name, copy.name, s.lab.name, copy.lab.name, s.lab.workshop ?? '', copy.lab.workshop ?? '', s.title, copy.title].some((x) =>
      x.toLowerCase().includes(term),
    );
  });
}
function streamGuide(category, pref) {
  const stream = technologyStreams[category];
  if (!stream) return '';
  const [main, sft, it, agriculture] = subjectsFor(pref, category).map(
    (s) => localized(s, pref.medium).name,
  );
  const si = pref.medium === 'si';
  return `<div lang="${pref.medium}"><b>${si ? 'ප්‍රධාන විෂයයන්' : 'Core subjects'}</b>
      <span>${main} (${stream.code}) + ${sft} (SFT)</span></div>
    <div lang="${pref.medium}"><b>${si ? 'තුන්වන විෂය' : 'Third subject'}</b>
      <span>${it} ${si ? 'හෝ' : 'or'} ${agriculture}</span></div>`;
}
function availability(learner, product, subject, medium) {
  const status = access(learner, product, subject, Date.now(), medium);
  const game = product === 'game';
  if (available(status))
    return [
      'check',
      {
        trial: 'Trial active',
        owned: 'Purchased',
        replay: 'Free replay',
        preview: 'Preview',
      }[status] ?? 'Included',
      game ? 'Open lab' : 'Open class',
    ];
  if (game)
    return status === 'pick'
      ? ['clock', terms.trialHours + 'h free trial', 'Try lab']
      : ['pricing', '$' + terms.gameUSD + ' per subject', 'View details'];
  return [
    'credit',
    number(lessonQuote(subject, medium).cost) + ' credits',
    status === 'limit' ? 'View plans' : 'Start lesson',
  ];
}
export function catalog(page, product, ui) {
  const { student, icon, persist } = ui;
  const learner = student(),
    pref = preferences(learner);
  const { teacher, difficulty } = settings(learner);
  const game = product === 'game';
  const defaultCategory = pref.stream ?? categories[0];
  let category = defaultCategory;
  let view = learner.catalogView === 'list' ? 'list' : 'grid';
  const views = `<div class="courseViews" role="group" aria-label="Display subjects">
      ${['grid', 'list'].map((mode) => `<button type="button" data-view="${mode}" aria-label="${mode === 'list' ? 'List' : 'Grid'} view" title="${mode === 'list' ? 'List' : 'Grid'} view">${glyph(mode)}</button>`).join('')}</div>`;
  page.innerHTML = `<section class="shelf courseShelf">
    <div class="courseHead">
      <div><h1>${products[product].name}</h1>
      ${game ? '<p>Choose a subject to explore its interactive lab.</p>' : `<p>${teachers[teacher].name} · ${difficulty} <a href="#personalize">Class settings</a></p>`}</div>
      <label class="searchSubjects">${glyph('search')}<input type="search" aria-label="Search subjects" placeholder="Search subjects" autocomplete="off"></label>
       ${views}
    </div>
    <div class="courseFilters">
      ${filter('syllabus', 'Syllabus', pref.syllabus, !!pref.stream)}
      ${filter('level', 'Level', pref.level, !!pref.stream)}
      ${filter('medium', 'Language', pref.medium)}
    </div>
    <div class="courseLine">
      ${
        pref.stream
          ? `<div class="activeStream"><h2>${pref.stream} <span class="subjectCount"></span></h2>
            <a href="#edit-profile">Change stream</a></div>`
          : '<div class="subjectTabs" role="group" aria-label="Subject areas"></div>'
      }
      ${views}
    </div>
    <div class="streamGuide"></div>
    <div class="courseCards"></div><div class="courseStatus" role="status"></div>
  </section>`;
  const shelf = page.querySelector('.courseShelf');
  const tabs = shelf.querySelector('.subjectTabs');
  const grid = shelf.querySelector('.courseCards');
  const search = shelf.querySelector('input[type=search]');
  const status = shelf.querySelector('.courseStatus');
  function layout() {
    grid.dataset.layout = view;
    for (const b of shelf.querySelectorAll('[data-view]'))
      b.setAttribute('aria-pressed', String(b.dataset.view === view));
  }
  function render() {
    const list = matchingSubjects(pref, category, search.value);
    if (!tabs) shelf.querySelector('.subjectCount').textContent = list.length;
    else
      tabs.innerHTML = categoriesFor(pref)
        .map((c) => {
          const code = technologyStreams[c]?.code;
          const title = code
            ? `<span class="streamName">${c}</span><abbr title="${c}">${code}</abbr>`
            : c;
          return `<button type="button" data-category="${c}" aria-label="${c}" aria-pressed="${category === c}">${title}${c === category ? `<span class="subjectCount">${list.length}</span>` : ''}</button>`;
        })
        .join('');
    shelf.querySelector('.streamGuide').innerHTML = streamGuide(category, pref);
    status.textContent = list.length + (list.length === 1 ? ' subject' : ' subjects');
    grid.innerHTML =
      list
        .map((s) => {
          const copy = localized(s, pref.medium);
          const [mark, info, action] = availability(learner, product, s, pref.medium);
          return `<article class="courseCard">
        <button class="courseLink" data-subject="${s.id}">
          <span class="courseArt">${subjectArt(s.source)}</span>
          <span class="courseTitle" lang="${pref.medium}">
            <strong>${copy.name}</strong><span>${game ? (campusLabel(copy.source, pref.medium) ?? copy.lab.workshop ?? copy.lab.name) : copy.title}</span>
          </span>
          <span class="courseAccess ${mark === 'check' ? 'active' : ''}">${glyph(mark)}${info}</span>
          <span class="courseAction">${action} ${icon('right')}</span>
        </button>
        ${pin(learner, product + '/' + s.id, copy.name)}
        </article>`;
        })
        .join('') ||
      `<div class="emptySubjects">${glyph('search')}<h3>No subjects found</h3><p>${pref.stream ? `Try another subject in ${pref.stream}.` : 'Try a different subject or change your filters.'}</p><button data-clear>${pref.stream ? 'Clear search' : 'Clear search and category'}</button></div>`;
  }
  render();
  layout();
  search.oninput = render;
  shelf.onchange = ({ target }) => {
    if (target.tagName !== 'SELECT') return;
    pref[target.name] = target.value;
    target.previousElementSibling.textContent = target.selectedOptions[0].text;
    if (target.name !== 'medium') category = defaultCategory;
    learner.catalog = { ...pref };
    persist();
    render();
  };
  shelf.onclick = ({ target }) => {
    const button = target.closest('button');
    if (!button) return;
    const d = button.dataset;
    if (d.category) {
      category = d.category;
      render();
      tabs.querySelector('[aria-pressed=true]').focus({ preventScroll: true });
    } else if (d.view) {
      view = learner.catalogView = d.view;
      layout();
      persist();
    } else if (d.save) {
      const saved = toggleSaved(learner, d.save);
      button.setAttribute('aria-pressed', String(saved));
      button.title = saved ? 'Remove bookmark' : 'Save to My subjects';
      persist();
      status.textContent =
        (saved ? 'Saved to My subjects' : 'Bookmark removed') +
        (ui.storage() ? '' : '. Changes last until you reload.');
    } else if (d.clear !== undefined) {
      category = defaultCategory;
      search.value = '';
      render();
      search.focus();
    } else if (d.subject) {
      reviewActivity(
        ui,
        product,
        pref,
        courses.find((s) => s.id === d.subject),
      );
    }
  };
}
export function reviewActivity(ui, product, pref, subject, purchase = false) {
  const { student, show, account, persist, tone, panel, safe, storage } = ui;
  const plan = products[product];
  const review = (s, buy) => reviewActivity(ui, product, pref, s, buy);
  const current = student();
  if (!profileCourses(current).includes(subject)) return;
  const status = access(current, product, subject, Date.now(), pref.medium);
  const b = balance(current);
  const enter = () => {
    current.catalog = { ...pref };
    persist();
    panel.close();
    location.hash = product + '/' + subject.id;
  };
  const trial = status === 'trial';
  if (available(status) && (!trial || previewActive())) return enter();
  const copy = localized(subject, pref.medium);
  const game = product === 'game';
  const buying = game && (purchase || status === 'buy');
  const limit = status === 'limit';
  const quote = game ? null : lessonQuote(subject, pref.medium);
  const title = game
    ? buying
      ? 'Buy this subject?'
      : trial
        ? 'Resume your trial'
        : 'Try this subject'
    : limit
      ? 'More credits needed'
      : 'Start a lesson';
  const message = game
    ? buying
      ? 'One payment unlocks every game in this subject in both languages. No subscription or classroom credits required. This demo takes no payment.'
      : trial
        ? 'This trial includes unlimited play in both languages.'
        : `Try this subject for ${terms.trialHours} hours. You can play as often as you like during the trial.`
    : limit
      ? b.full
        ? `Your current balance is too low. ${b.renewing ? 'Credits reset' : 'Your subscription ends'} on ${new Date(b.until).toLocaleDateString('en-GB')}.`
        : `A monthly subscription provides ${number(terms.full)} credits across all subjects.`
      : `This demo uses a fixed lesson estimate. Ask follow-up questions and return in ${choices.medium[pref.medium]} for free for ${terms.replayHours} hours.`;
  const gamePrice = `$${terms.gameUSD}`;
  show(`<section class="checkout walletDialog">
    <div class="tag">${plan.name} · ${game ? (buying ? 'One-time purchase' : 'Free trial') : b.full ? 'Monthly' : 'Free'}</div><h2>${title}</h2>
    <div class="order"><span class="orderArt">${subjectArt(subject.source)}</span><div lang="${pref.medium}"><b>${copy.name}</b><small>${game ? (campusLabel(copy.source, pref.medium) ?? copy.lab.workshop ?? copy.lab.name) : 'Virtual Classroom'} · ${choices.medium[pref.medium]}</small></div></div>
    <dl><div><dt>Learner</dt><dd>${safe(current.name)}</dd></div>
    <div><dt>Syllabus</dt><dd>${summary(subject)}</dd></div>
    ${
      game
        ? buying
          ? `<div><dt>One-time price</dt><dd>${gamePrice} USD</dd></div>`
          : trial
            ? `<div><dt>Trial ends</dt><dd>${new Date(wallet(current).trials[subject.source]).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</dd></div>`
            : `<div><dt>Free trials left</dt><dd>${b.remaining} of ${terms.gamePicks}</dd></div>`
        : `<div><dt>Balance</dt><dd>${number(b.credits)} credits</dd></div>
    <div><dt>${choices.medium[pref.medium]}</dt><dd>${quote.tokens} tokens × ${quote.rate}</dd></div>
    <div><dt>Lesson cost</dt><dd>${quote.cost} credits</dd></div>
    ${limit ? '' : `<div><dt>After this lesson</dt><dd>${number(b.credits - quote.cost)} credits</dd></div>`}`
    }
    </dl>
    <p class="muted">${message} ${!storage() ? 'Progress lasts until you reload.' : current === ui.guest() ? 'Guest access is shared on this browser.' : ''}</p>
    ${
      limit
        ? `<a class="primary" href="#pricing">${b.full ? 'Manage plan' : 'View pricing'}</a>`
        : `<button class="primary" id="confirmActivity">${game ? (buying ? 'Confirm ' + gamePrice + ' demo purchase' : trial ? 'Continue playing' : 'Start free trial') : 'Start for ' + quote.cost + ' credits'}</button>`
    }
    ${game && (trial || status === 'pick') ? `<button class="minor" id="purchaseChoice">${buying ? (trial ? 'Back to trial' : 'Use a free trial instead') : 'Buy subject for ' + gamePrice}</button>` : ''}
    ${current === ui.guest() ? '<button class="minor" id="useProfile">Log in or create a profile first</button>' : ''}
    </section>`);
  const login = panel.querySelector('#useProfile');
  if (login)
    login.onclick = () =>
      account(() => {
        const next = preferences(student());
        if (game && next.syllabus === subject.syllabus && next.level === subject.level)
          reviewActivity(ui, product, next, subject, purchase);
      });
  const choice = panel.querySelector('#purchaseChoice');
  if (choice) choice.onclick = () => review(subject, !purchase);
  const confirm = panel.querySelector('#confirmActivity');
  if (confirm)
    confirm.onclick = () => {
      confirm.disabled = true;
      const now = Date.now();
      if (
        trial &&
        !buying &&
        current === student() &&
        access(current, product, subject, now) === 'trial'
      )
        return enter();
      if (
        current !== student() ||
        (!game && b.credits !== balance(current, now).credits) ||
        !confirmStart(current, product, subject, buying ? 'buy' : status, now, pref.medium)
      )
        return review(subject);
      tone(2);
      enter();
    };
}
// Plot exactly the inputs the slider can select, including non-unit steps.
export function labPlot(lab) {
  const min = lab.min ?? 1;
  const step = lab.step ?? 1;
  const inputs = Array.from({ length: (lab.max - min) / step + 1 }, (_, i) => min + step * i);
  const maximum = Math.max(...inputs.map(lab.value));
  const x = (input) => ((input - min) / (lab.max - min)) * 100;
  const y = (output) => 100 - (output / maximum) * 100;
  const points = inputs.map((input) => `${x(input)},${y(lab.value(input))}`).join(' ');
  const graph = `<div class="labPlot" aria-hidden="true">
    <div class="plotScale"><span>${maximum}</span><span>${maximum / 2}</span><span>0</span></div>
    <div class="plotArea">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M0 0H100M0 25H100M0 50H100M0 75H100M25 0V100M50 0V100M75 0V100M100 0V100" stroke="#e8ecf2"/>
        <path d="M0 0V100H100" stroke="#a1abbc"/>
        <polyline points="${points}" stroke="var(--accent)" stroke-width="2.5"/>
        <path d="M0 ${y(lab.goal)}H100" stroke="#138369" stroke-dasharray="5 4" stroke-width="1.6"/>
      </svg>
      <div class="plotMarker"></div>
    </div>
    <div class="plotTicks"><span>${min}</span><span>${lab.control}</span><span>${lab.max}</span></div>
  </div>`;
  return { graph, x, y };
}
export function activity(page, subject, icon, tone, medium) {
  const si = medium === 'si';
  const a = subject.lab;
  const min = a.min ?? 1;
  const plot = labPlot(a);
  page.innerHTML = `<section class="sheet simulation" lang="${medium}"><a class="return" href="#game">${icon('left')} ${si ? 'සියලු විෂයයන්' : 'All subjects'}</a>
 <div class="split"><article>
 <div class="tag">Practical World · ${subject.name}</div><h2>${a.name}</h2>
 <p class="lead">${a.prompt}</p><p>${a.rule}</p>
 <a class="minor" href="#game">${si ? 'වෙනත් විෂයක් තෝරන්න' : 'Choose another subject'}</a>
 </article>
 <div class="instrument">
 <div class="reading">${a.output}<output id="readout" for="setting"></output></div>
 ${plot.graph}
 <label for="setting">${a.control}<output id="unit" for="setting"></output></label>
 <input type="range" id="setting" min="${min}" max="${a.max}" step="${a.step ?? 1}" value="${min}">
 <div class="reading"><span role="status"></span><button class="minor" id="again">${si ? 'නැවත සකසන්න' : 'Reset'}</button></div>
 </div></div></section>`;
  const find = (s) => page.querySelector(s);
  const control = find('#setting');
  const marker = find('.plotMarker');
  function draw() {
    const value = a.value(+control.value);
    find('#readout').value = Number(value.toFixed(1)) + ' ' + a.measure;
    find('#unit').value = control.value + ' ' + a.unit;
    control.setAttribute('aria-valuetext', find('#unit').value);
    marker.style.left = plot.x(+control.value) + '%';
    marker.style.top = plot.y(value) + '%';
    marker.classList.toggle('atGoal', value === a.goal);
    find('[role=status]').textContent =
      value === a.goal
        ? si
          ? 'ඉලක්කය සපුරා ඇත!'
          : 'Target reached!'
        : (si ? 'ඉලක්කය · ' : 'Target · ') + a.goal + ' ' + a.measure;
    if (value === a.goal) tone(2);
  }
  control.oninput = draw;
  find('#again').onclick = () => {
    control.value = min;
    draw();
  };
  draw();
}
