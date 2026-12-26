import { recordStudy } from './activity.js';
import { items } from './paper-one-data.js';
import { revisionView, openDrill, checkDrill } from './paper-one-plan.js';
import { ictUnits } from './guide.js';
import { shuffled } from '../et/course.js';

const count = items.length;
export function startAttempt(now) {
  return {
    deadline: now + 7200000,
    answers: Array(count).fill(null),
    order: items.map(() => shuffled([0, 1, 2, 3, 4])),
    flags: Array(count).fill(false),
    index: 0,
  };
}
export function secondsLeft(attempt, now) {
  return Math.max(0, Math.ceil((attempt.deadline - now) / 1000));
}
export function result(a, i) {
  return a.answers[i] === null ? 'blank' : a.answers[i] === 0 ? 'right' : 'wrong';
}
export function summary(a) {
  const totals = { right: 0, wrong: 0, blank: 0, flagged: 0 };
  items.forEach((_, i) => {
    totals[result(a, i)]++;
    if (a.flags[i]) totals.flagged++;
  });
  return totals;
}
// Earlier profiles kept the last submitted paper but no attempt history.
export function recentScores(state) {
  if (Array.isArray(state?.history))
    return state.history.filter((n) => Number.isInteger(n) && n >= 0 && n <= count).slice(-8);
  return state?.attempt?.done ? [summary(state.attempt).right] : [];
}
export function beginPaper(state, now) {
  state.history = recentScores(state);
  return (state.attempt = startAttempt(now));
}
export function finishAttempt(state, now, submit = false) {
  const a = state.attempt;
  if (!a || a.done || (!submit && secondsLeft(a, now))) return false;
  a.done = true;
  a.expired = now >= a.deadline;
  const score = summary(a).right;
  state.best = Math.max(state.best ?? 0, score);
  state.history = [...(state.history ?? []), score].slice(-8);
  return true;
}
const pad = (n) => String(n).padStart(2, '0');
export const clock = (n) =>
  [Math.floor(n / 3600), Math.floor(n / 60) % 60, n % 60].map(pad).join(':');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

export function openPaperOne({
  t,
  save,
  persist,
  storage,
  back,
  missions,
  isOpen,
  practice,
  showPlan,
  mockPaper,
  reviewIndex = 0,
}) {
  const state = mockPaper ?? (save.ictPaperOne ??= {});
  let a = state.attempt;
  let mode = !a ? 'intro' : a.done ? (showPlan ? 'plan' : 'score') : 'exam';
  let index = a?.index ?? 0;
  if (mockPaper && a.done) {
    mode = 'review';
    index = reviewIndex;
  }
  const tr = (s) => escape(t(...s.split('~')));
  const unitName = (n) => ictUnits[n - 1][t('en', 'si')];
  const title = mockPaper
    ? t('Mock · Paper I', 'ආදර්ශ · I පත්‍රය')
    : t('ICT · Paper I', 'ICT · I පත්‍රය');
  const names = {
    right: t('Correct', 'නිවැරදි'),
    wrong: t('Incorrect', 'වැරදි'),
    blank: t('Unanswered', 'පිළිතුරු නොදුන්'),
    flagged: t('Flagged', 'සලකුණු කළ'),
    answered: t('Answered', 'පිළිතුරු දුන්'),
  };
  const labels = {
    intro: t('Timed practice', 'කාලසීමා සහිත පුහුණුව'),
    exam: t('Practice exam', 'පුහුණු විභාගය'),
    confirm: t('Check answers', 'පිළිතුරු පරීක්ෂා කරන්න'),
    score: t('Results', 'ප්‍රතිඵල'),
    plan: t('My revision plan', 'මගේ පුනරීක්ෂණ සැලැස්ම'),
    drill: t('Targeted practice', 'විශේෂ පුහුණුව'),
    review: t('Answer review', 'පිළිතුරු සමාලෝචනය'),
    map: t('Question list', 'ප්‍රශ්න ලැයිස්තුව'),
    restart: t('New attempt', 'නව උත්සාහයක්'),
  };
  const d = document.createElement('dialog');
  d.className = 'ictOne';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  document.body.append(d);
  const $ = (sel) => d.querySelector(sel);
  const btn = (action, label, cls = '', disabled = false) =>
    `<button data-one="${action}" class="${cls}" ${disabled ? 'disabled' : ''}>${label}</button>`;
  const start = () => btn('start', t('Start timer', 'කාලය ඇරඹන්න') + ' →', 'primary');
  const closeButton = () => btn('close', t('Close', 'වසන්න') + ' ×', 'oneClose');
  const listButton = () => btn('map', t('All questions', 'සියලු ප්‍රශ්න'), 'compact');
  const send = () => btn('confirm', t('Finish', 'අවසන් කරන්න'), 'primary');
  const retry = () => btn('restart', t('Try again', 'යළි අරඹන්න'), 'primary');
  const best = () =>
    state.best === undefined
      ? ''
      : `<b class="oneBest">★ ${t('Best', 'හොඳම')} ${state.best}/${count}</b>`;
  function intro() {
    return `<section class="oneIntro">
      <div class="oneBadge" aria-hidden="true"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M26 6h12M32 6v7M48 18l5-5"/><circle cx="32" cy="36" r="22"/><path d="M32 22v14l9 5"/></svg></div>
      <h2>${t('Ready for Paper I?', 'I පත්‍රයට සූදානම්ද?')}</h2>
      <p>${t('An original practice paper covering all 14 ICT units. Choose one of five answers for each question.', 'ICT ඒකක 14 ම ආවරණය කරන නව පුහුණු පත්‍රයකි. එක් ප්‍රශ්නයකට පිළිතුරු පහෙන් එකක් තෝරන්න.')}</p>
      <div class="oneStats"><div><b>${count}</b>${t('Questions', 'ප්‍රශ්න')}</div><div><b>02:00:00</b>${t('Time limit', 'කාල සීමාව')}</div><div><b>1</b>${t('Mark each', 'එක් ප්‍රශ්නයකට ලකුණු')}</div></div>
      <p>${t('Flag questions to revisit. The clock keeps running if you leave. At zero, your saved answers are graded automatically. You can then review every explanation.', 'යළි බැලීමට ප්‍රශ්න සලකුණු කරන්න. පිටවූවත් කාලය ගත වේ. කාලය අවසන් වූ විට සුරැකි පිළිතුරු ස්වයංක්‍රීයව ඇගයෙයි. ඉන්පසු සියලු පැහැදිලි කිරීම් බලන්න.')}</p>
      ${start()}</section>`;
  }
  function grid(s) {
    const reviewing = a.done;
    return `<aside><h3>${labels.map}</h3><div class="oneGrid">${items
      .map((_, i) => {
        const status = reviewing ? result(a, i) : a.answers[i] === null ? 'blank' : 'answered';
        return `<button class="${status} ${a.flags[i] ? 'flag' : ''}" data-jump="${i}" aria-current="${i === index ? 'step' : 'false'}" aria-label="${i + 1} · ${names[status]}${a.flags[i] ? ' · ' + names.flagged : ''}">${pad(i + 1)}</button>`;
      })
      .join(
        '',
      )}</div><div class="oneKey">${(reviewing ? ['right', 'wrong', 'blank'] : ['answered', 'blank', 'flagged']).map((k) => `<span class="${k}">${names[k]} · ${k === 'answered' ? count - s.blank : s[k]}</span>`).join('')}</div></aside>`;
  }
  function question(s) {
    const item = items[index];
    const review = a.done;
    return `<div class="oneSplit"><article>
      <div class="oneMeta"><strong>${pad(index + 1)} / ${count}</strong> ${unitName(item.unit)}
      ${
        review
          ? `<b class="${result(a, index)}">${names[result(a, index)]}</b>`
          : `<button data-one="flag" aria-pressed="${a.flags[index]}">⚑ ${a.flags[index] ? names.flagged : t('Flag', 'සලකුණු කරන්න')}</button>`
      }</div>
      <h2 id="onePrompt">${tr(item.prompt)}</h2>
      ${item.sample ? `<pre>${escape(item.sample)}</pre>` : ''}
      <div class="oneAnswers" role="group" aria-labelledby="onePrompt">
        ${a.order[index]
          .map((choice, pos) => {
            const chosen = a.answers[index] === choice;
            const mark =
              review && choice === 0 ? 'right' : chosen ? (review ? 'wrong' : 'chosen') : '';
            return `<button data-choice="${pos}" class="${mark}" aria-pressed="${chosen}" ${review ? 'disabled' : ''}><b>${pos + 1}</b><span>${tr(item.choices[choice])}</span>${review && mark ? `<small>${chosen ? t('Your answer', 'ඔබේ පිළිතුර') : names.right} ${choice === 0 ? '✓' : '×'}</small>` : ''}</button>`;
          })
          .join('')}
      </div>
      ${review ? `<div class="oneWhy"><b>${t('Explanation', 'පැහැදිලි කිරීම')}</b><br>${tr(item.why)}</div>` : btn('clear', t('Clear answer', 'පිළිතුර මකන්න'), 'plain', a.answers[index] === null)}
    </article>${grid(s)}</div>`;
  }
  const revision = () => revisionView({ a, t, tr, unitName, btn, names, missions, isOpen, escape });
  function scores(s) {
    return `<section class="oneScore">
    <div class="oneResult"><strong>${s.right}/${count}</strong><div><h2>${a.expired ? t('Time is up', 'කාලය අවසන්') : t('Paper submitted', 'පත්‍රය භාර දුන්නා')}</h2>${s.right * 2}%${t(' correct', ' නිවැරදියි')} · ${best()}</div></div>
    <div class="oneStats">${['right', 'wrong', 'blank'].map((k) => `<div class="${k}"><b>${s[k]}</b>${names[k]}</div>`).join('')}</div>
    ${revision().banner()}
    <h3>${t('Review by unit', 'ඒකක අනුව සමාලෝචනය')}</h3>
    <div class="oneUnits">${ictUnits
      .slice(0, 14)
      .map(({ unit }) => {
        const indices = items.flatMap((x, i) => (x.unit === unit ? [i] : []));
        const missed = indices.filter((i) => result(a, i) !== 'right');
        return `<button data-jump="${missed[0] ?? indices[0]}"><span>${pad(unit)}</span>${unitName(unit)}<b>${indices.length - missed.length}/${indices.length} ›</b></button>`;
      })
      .join('')}</div></section>`;
  }
  function content(s) {
    if (mode === 'intro') return intro();
    if (mode === 'score') return scores(s);
    if (mode === 'plan') return revision().overview();
    if (mode === 'drill') return revision().exercise(a.revision.current, a.revision.order);
    if (mode === 'restart')
      return `<section class="oneIntro"><h2>${labels.restart}?</h2><p>${t('Starting replaces this answer sheet and its revision plan. The choices are shuffled and your best score stays saved.', 'නව උත්සාහයකදී මෙම පිළිතුරු පත්‍රය හා පුනරීක්ෂණ සැලැස්ම ඉවත් වේ. පිළිතුරු අනුපිළිවෙළ වෙනස් වේ. හොඳම ලකුණු සුරැකේ.')}</p></section>`;
    if (mode === 'map') return grid(s);
    if (mode === 'confirm')
      return `<section class="oneConfirm"><h2>${t('Submit this paper?', 'මෙම පත්‍රය භාර දෙන්නද?')}</h2><p>${t('Select a number to return to a question. Once submitted, your answers are final.', 'ප්‍රශ්නයකට යාමට අංකය තෝරන්න. භාර දුන් පසු පිළිතුරු වෙනස් කළ නොහැක.')}</p>${grid(s)}</section>`;
    return question(s);
  }
  function controls() {
    if (mode === 'plan') return revision().controls();
    if (mode === 'drill') return revision().controls(a.revision.current);
    if (mode === 'intro') return '';
    if (mode === 'restart') return btn('score', '← ' + labels.score) + start();
    if (mode === 'score') return btn('review', t('Review answers', 'පිළිතුරු බලන්න')) + retry();
    if (mode === 'confirm')
      return (
        btn('return', '← ' + t('Return', 'ආපසු')) +
        btn('submit', t('Submit paper', 'පත්‍රය භාර දෙන්න'), 'primary')
      );
    if (mode === 'map')
      return (
        btn('return', '← ' + t('Return', 'ආපසු')) + (a.done ? btn('score', labels.score) : send())
      );
    return (
      btn('prev', '← ' + t('Back', 'පෙර'), '', !index) +
      listButton() +
      (index < count - 1 ? btn('next', t('Next', 'ඊළඟ') + ' →', 'primary') : '') +
      (a.done ? btn('score', labels.score) : send())
    );
  }
  function render(keep) {
    const s = a && summary(a);
    const running = a && !a.done;
    const offset = keep && $('.oneBody')?.scrollTop;
    d.innerHTML = `<div class="oneHead"><div><strong>${title}</strong><small>${labels[mode]}</small></div>
      ${running ? `<time role="timer" aria-label="${t('Time remaining', 'ඉතිරි කාලය')}"></time>` : ''}${closeButton()}</div>
      ${running ? `<progress max="${count}" value="${count - s.blank}" aria-label="${names.answered}"></progress>` : ''}
      <div class="oneBody" tabindex="-1">${content(s)}</div>
      <footer><small>${storage() ? (running ? t('Saved · Timer continues on exit', 'සුරැකුණි · පිටවූවත් කාලය ගත වේ') : t('Saved on this device', 'මෙම උපාංගයේ සුරැකේ')) : t('Session only · Keep this page open', 'මෙම සැසිය පමණි · පිටුව වසන්න එපා')}</small>${controls()}</footer>`;
    if (keep) $('.oneBody').scrollTop = offset;
    if (d.open) ($(keep || '.oneBody') ?? $('.oneBody')).focus({ preventScroll: true });
    updateClock();
  }
  function updateClock() {
    if (!a || a.done) return;
    const secs = secondsLeft(a, Date.now());
    if (!secs) {
      finish();
      return;
    }
    $('time').textContent = clock(secs);
    $('time').classList.toggle('urgent', secs <= 300);
  }
  function finish(submit = false) {
    if (!finishAttempt(state, Date.now(), submit)) return false;
    mode = 'score';
    persist();
    if (mockPaper) close();
    else render();
    return true;
  }
  function close() {
    if (!d.isConnected) return;
    clearInterval(timer);
    document.removeEventListener('visibilitychange', updateClock);
    d.close();
    d.remove();
    back();
  }
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  d.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const { one, choice, jump, drill, check, practical } = b.dataset;
    if (one === 'close' || (mockPaper && one === 'score')) return close();
    if (finish()) return;
    if (one === 'submit') return finish(true);
    if (mode === 'drill' && practical !== undefined) {
      close();
      return practice(missions[Number(practical)]);
    }
    if ((mode === 'plan' || mode === 'drill') && drill !== undefined) {
      openDrill(a, Number(drill));
      mode = 'drill';
      persist();
      return render();
    }
    if (mode === 'drill' && check !== undefined) {
      checkDrill(a, Number(check));
      if (a.revision.answers[a.revision.current] === 0) recordStudy(save);
      persist();
      render('.oneWhy');
      $('.oneWhy').scrollIntoView({ block: 'nearest' });
      return;
    }
    let keep;
    if (one === 'start') {
      a = beginPaper(state, Date.now());
      index = 0;
      mode = 'exam';
    } else if (choice !== undefined || one === 'flag' || one === 'clear') {
      if (mode !== 'exam') return;
      if (choice !== undefined) recordStudy(save);
      if (one === 'flag') a.flags[index] = !a.flags[index];
      else a.answers[index] = one === 'clear' ? null : a.order[index][Number(choice)];
      keep = choice !== undefined ? '[data-choice="' + choice + '"]' : '[data-one="flag"]';
    } else if (jump !== undefined || ['prev', 'next', 'return', 'review'].includes(one)) {
      if (jump !== undefined) index = Number(jump);
      if (one === 'review') index = items.findIndex((_, i) => result(a, i) !== 'right');
      if (one === 'prev') index--;
      if (one === 'next') index++;
      if (index < 0) index = 0;
      mode = a.done ? 'review' : 'exam';
    } else mode = one;
    if (!a.done) {
      a.index = index;
      persist();
    }
    render(keep);
  };
  const timer = setInterval(updateClock, 1000);
  document.addEventListener('visibilitychange', updateClock);
  if (!finish()) render();
  if (d.isConnected) d.showModal();
  return close;
}
