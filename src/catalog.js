import { access, available, balance, terms, number, lessonQuote, wallet } from './credits.js';
import { balanceButton } from './membership.js';
import {
  products,
  courses,
  choices,
  categories,
  subjectsFor,
  preferences,
  confirmStart,
} from './subjects.js';
import { localized } from './medium.js';
import { settings, teachers } from './faculty.js';

const paths = {
  lesson: 'M12 6c-3-2-6-2-10-1v14c4-1 7-1 10 1 3-2 6-2 10-1V5c-4-1-7-1-10 1v14',
  game: 'M9 3h6m-5 0v6L4 19a1.5 1.5 0 0 0 1.4 2h13.2a1.5 1.5 0 0 0 1.4-2L14 9V3M8 13h8',
  syllabus: 'm12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
  level: 'm12 4 10 5-10 5L2 9zM6 11v6q6 5 12 0v-6M22 9v7',
  medium: 'M3 5h12M9 3v2m3 0c0 5-4 10-9 12m2-9c1 3 3 5 6 7m1 6 5-13 5 13m-8-4h6',
  expand: 'm6 9 6 6 6-6',
};
const symbol = (key) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
const summary = (s) => choices.syllabus[s.syllabus] + ' · ' + (s.level === 'ol' ? 'O/L' : 'A/L');
export function library(learner) {
  const rows = [];
  for (const subject of courses) {
    const links = Object.keys(products).filter((product) =>
      ['legacy', 'picked', 'owned', 'trial', 'replay'].includes(access(learner, product, subject)),
    );
    if (!links.length) continue;
    rows.push(`<article class="courseRow">
      <img src="${subject.image}" alt="" style="background:${subject.color}">
      <div><h3>${subject.name}</h3><small>${summary(subject)}</small></div>
      <div class="courseLinks">${links.map((key) => `<a class="${key}" href="#${key}/${subject.id}">${symbol(key)}${products[key].name}</a>`).join('')}</div>
    </article>`);
  }
  return (
    rows.join('') ||
    `<div class="emptySubjects"><img src="assets/practical.png" alt=""><h3>Find your first subject</h3><p>Open a class or try a practical activity to see it here.</p><a href="#lesson" class="primary">Browse subjects</a></div>`
  );
}
function filter(key, label, value) {
  return `<label class="catalogFilter">
  ${symbol(key)}<span>${label}</span>
  <span class="filterValue" aria-hidden="true">${choices[key][value]}</span><select name="${key}" aria-label="${label}">${Object.entries(
    choices[key],
  )
    .map(([id, text]) => `<option value="${id}" ${value === id ? 'selected' : ''}>${text}</option>`)
    .join('')}</select>
  ${symbol('expand')}</label>`;
}
export function catalog(page, product, ui) {
  const { student, icon, persist } = ui;
  const pref = preferences(student());
  const { teacher, difficulty } = settings(student());
  let category = 'All subjects';
  page.innerHTML = `<section class="shelf">
 <div class="planTop"><a class="catalogBack" href="#products">${icon('left')} Back to experiences</a>${balanceButton(student(), product)}</div>
 <div class="catalogHead">
 <div>
 <h1>Choose your subject<span>.</span></h1>
 ${product === 'lesson' ? `<p class="setupHint">${teachers[teacher].name} · ${difficulty} · <a href="#profile" data-act="profile"><u>Change in Profile</u></a></p>` : ''}</div>
 <div class="formats" role="group" aria-label="Learning experience">
 ${Object.entries(products)
   .map(
     ([key, p]) =>
       `<a href="#${key}" ${key === product ? 'aria-current="page"' : ''}>${symbol(key)}${p.name}</a>`,
   )
   .join('')}
 </div></div>
 <div class="catalogFilters">
 ${filter('syllabus', 'Syllabus', pref.syllabus)}
 ${filter('level', 'Level', pref.level)}
 ${filter('medium', 'Medium', pref.medium)}
 </div>
 <div class="catalogLine">
 <div class="streams" role="group" aria-label="Subject areas"></div>
 <span role="status" class="courseCount"></span>
 </div>
 <div class="subjectGrid"></div>
 </section>`;
  const shelf = page.querySelector('.shelf');
  const tabs = shelf.querySelector('.streams');
  function render() {
    const list = subjectsFor(pref, category);

    tabs.innerHTML =
      pref.level === 'ol'
        ? '<strong>O/L subjects</strong>'
        : categories
            .map(
              (c) =>
                `<button type="button" data-category="${c}" aria-pressed="${category === c}">${c}</button>`,
            )
            .join('');
    shelf.querySelector('.courseCount').textContent =
      list.length + (list.length === 1 ? ' subject' : ' subjects');
    shelf.querySelector('.subjectGrid').innerHTML = list
      .map((s) => {
        const status = access(student(), product, s, Date.now(), pref.medium);
        const label = {
          legacy: 'Unlocked',
          picked: 'Your game',
          owned: 'Purchased',
          trial: 'Free trial',
          replay: 'Free replay',
        }[status];
        const copy = localized(s, pref.medium);
        return `<button class="subjectCard" data-subject="${s.id}" style="--cover:${s.color}">
     <span class="subjectArt"><img alt="" src="${s.image}" width="512" height="360">
     ${label ? `<span class="enrolled">${icon('tick')}${label}</span>` : ''}</span>
     <span class="subjectInfo" lang="${pref.medium}"><span>
     <strong>${copy.name}</strong><small>${product === 'game' ? copy.lab.name : 'Virtual Classroom'}</small>
     </span>${icon('right')}</span>
     </button>`;
      })
      .join('');
  }
  render();
  shelf.onchange = ({ target }) => {
    pref[target.name] = target.value;
    target.previousElementSibling.textContent = choices[target.name][target.value];
    if (target.name !== 'medium') category = 'All subjects';
    student().catalog = { ...pref };
    persist();
    render();
  };
  shelf.onclick = ({ target }) => {
    const tab = target.closest('[data-category]');
    if (tab) {
      category = tab.dataset.category;
      render();
      tabs.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
      return;
    }
    const button = target.closest('[data-subject]');
    if (!button) return;
    reviewActivity(
      ui,
      product,
      pref,
      courses.find((s) => s.id === button.dataset.subject),
    );
  };
}
export function reviewActivity(ui, product, pref, subject, purchase = false) {
  const { student, show, account, persist, tone, panel, safe, storage } = ui;
  const plan = products[product];
  const review = (s, buy) => reviewActivity(ui, product, pref, s, buy);
  const current = student();
  const status = access(current, product, subject, Date.now(), pref.medium);
  const b = balance(current);
  const enter = () => {
    current.catalog = { ...pref };
    persist();
    panel.close();
    location.hash = product + '/' + subject.id;
  };
  const trial = status === 'trial';
  if (available(status) && !trial) return enter();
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
    <div class="order"><img src="${subject.image}" style="background:${subject.color}" width="88" height="78" alt=""><div lang="${pref.medium}"><b>${copy.name}</b><small>${game ? copy.lab.name : 'Virtual Classroom'} · ${choices.medium[pref.medium]}</small></div></div>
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
        if (game) review(subject, purchase);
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
export function activity(page, subject, icon, tone, medium) {
  const si = medium === 'si';
  const a = subject.lab;
  const min = a.min ?? 1;
  page.innerHTML = `<section class="sheet simulation" lang="${medium}"><a class="return" href="#game">${icon('left')} ${si ? 'සියලු විෂයයන්' : 'All subjects'}</a>
 <div class="split"><article>
 <div class="tag">Practical World · ${subject.name}</div><h2>${a.name}</h2>
 <p class="lead">${a.prompt}</p><p>${a.rule}</p>
 <a class="minor" href="#game">${si ? 'වෙනත් විෂයක් තෝරන්න' : 'Choose another subject'}</a>
 </article>
 <div class="instrument" style="--cover:${subject.color}">
 <img alt="" src="${subject.image}" width="512" height="360">
 <div class="reading">${a.output}<output id="readout" for="setting"></output></div>
 <div class="meter"><span></span><i></i></div>
 <label for="setting">${a.control}<output id="unit" for="setting"></output></label>
 <input type="range" id="setting" min="${min}" max="${a.max}" step="${a.step ?? 1}" value="${min}">
 <div class="reading"><span role="status"></span><button class="minor" id="again">${si ? 'නැවත සකසන්න' : 'Reset'}</button></div>
 </div></div></section>`;
  const find = (s) => page.querySelector(s);
  const control = find('#setting');
  const max = Math.max(...Array.from({ length: a.max - min + 1 }, (_, i) => a.value(min + i)));
  find('.meter i').style.left = (100 * a.goal) / max + '%';
  function draw() {
    const value = a.value(+control.value);
    find('#readout').value = Number(value.toFixed(1)) + ' ' + a.measure;
    find('#unit').value = control.value + ' ' + a.unit;
    find('.meter span').style.width = (100 * value) / max + '%';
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
