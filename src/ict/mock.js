import { recordStudy } from './activity.js';
import { clock, secondsLeft, openPaperOne } from './paper-one.js';
import { topics, isCorrect } from './revision-data.js';
import { diagram } from './revision.js';
import { historyCard, focusPanel } from './mock-history.js';
import {
  answered,
  criteria,
  newMock,
  startSecond,
  closeDue,
  marksFor,
  mockScore,
  mockFocus,
} from './mock-data.js';

export function openMock({ t, save, persist, storage, safe, back }) {
  let mock = save.ictMock,
    pane = '',
    child,
    timer,
    dirty = false;
  const d = document.createElement('dialog');
  d.className = 'ictOne ictMock';
  d.lang = t('en', 'si');
  const title = t('ICT · Mock exam', 'ICT · ආදර්ශ විභාගය');
  d.setAttribute('aria-label', title);
  document.body.append(d);
  const $ = (sel) => d.querySelector(sel);
  const tr = (s) => safe(t(...String(s).split('~')));
  const button = (action, text, cls = '') =>
    `<button data-mock="${action}" class="${cls}">${text}</button>`;
  const primary = (action, text) => button(action, text + ' →', 'primary');
  const first = t('Paper I', 'I පත්‍රය'),
    second = t('Paper II', 'II පත්‍රය');
  const results = t('Results', 'ප්‍රතිඵල'),
    written = t('Written task', 'ලිඛිත ප්‍රශ්නය');
  const blank = t('No answer', 'පිළිතුරක් නැත');
  const start = () => primary('begin', t('Start Paper I', 'I පත්‍රය අරඹන්න'));
  const caseName = (i) => tr(topics[i].title);
  const ready = () => mock?.two && !mock.two.done;
  const row = (i, detail) =>
    `<button class="mxRow" data-case="${i}"><b>${i + 1}</b><span>${caseName(i)}</span><small>${detail}</small> ›</button>`;
  const info = () =>
    t(
      'Each timer keeps running if you leave. Saved answers are final when time runs out.',
      'පිටවූවත් කාලය ගත වේ. කාලය අවසන් වූ විට සුරැකි පිළිතුරු අවසන් පිළිතුරු ලෙස ගනී.',
    );
  function intro() {
    return `<section class="mxIntro"><div class="mxBanner"><div><small>SISU &nbsp; / &nbsp; ICT</small>
    <h2>${t('Two papers, one mock exam', 'එක් විභාගයක්, පත්‍ර දෙකක්')}</h2>
    <p>${t('Practise with the Sisu question bank. Take a break between papers and review your answers after both are submitted.', 'Sisu ප්‍රශ්න බැංකුවෙන් පුහුණු වන්න. පත්‍ර අතර විවේකයක් ගන්න. දෙකම භාර දුන් පසු පිළිතුරු සමාලෝචනය කරන්න.')}</p></div>
    <svg viewBox="0 0 180 150" aria-hidden="true"><g transform="rotate(-13 76 74)"><rect x="23" y="16" width="86" height="112" rx="9" fill="#88dfc7"/><path d="M37 34h37M37 49h48M37 64h37M37 79h38" stroke="#188e81" stroke-width="5" stroke-linecap="round"/></g><g transform="rotate(9 109 75)"><rect x="60" y="15" width="86" height="112" rx="9" fill="#fff"/><path d="M77 36h26" stroke="#5934ab" stroke-width="7" stroke-linecap="round"/><path d="M78 56h48M78 70h44M78 84h36M78 98h40" stroke="#c7cee3" stroke-width="5" stroke-linecap="round"/></g><circle cx="140" cy="103" r="28" fill="#ffd066"/><path d="m128 103 8 8 16-17" stroke="#173850" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></div>
    <div class="mxParts">${[
      [
        first,
        '02:00:00',
        t(
          '50 multiple-choice questions across 14 units. One mark per correct answer.',
          'ඒකක 14ක බහුවරණ ප්‍රශ්න 50කි. නිවැරදි පිළිතුරකට එක් ලකුණකි.',
        ),
      ],
      [
        second,
        '01:30:00',
        t(
          'Five case studies. 25 short questions and five written tasks worth five marks each.',
          'සිද්ධි අධ්‍යයන පහකි. කෙටි ප්‍රශ්න 25ක් හා ලකුණු පහ බැගින් වූ ලිඛිත ප්‍රශ්න පහකි.',
        ),
      ],
    ]
      .map(
        ([paper, time, detail]) =>
          `<div><strong>${time}</strong><h3>${paper}</h3><p>${detail}</p></div>`,
      )
      .join('')}</div>
    <p>${t('Sisu practice score out of 100 includes 25 self-assessed marks. Your other attempts stay separate.', 'මෙම පුහුණු විභාගයේ ලකුණු 100ට ඔබම ඇගයූ ලකුණු 25ක් ඇතුළත්ය. වෙනත් උත්සාහ වෙනම සුරැකේ.')}</p><p>${info()}</p>${start()}</section>`;
  }
  function pause() {
    return `<section class="oneIntro"><div class="mxSeal">✓</div>
      <h2>${mock.one.attempt.expired ? t('Paper I time is up', 'I පත්‍රයේ කාලය අවසන්') : t('Paper I submitted', 'I පත්‍රය භාර දුන්නා')}</h2>
      <p>${t('Take a break. The next timer starts only when you start Paper II.', 'විවේකයක් ගන්න. ඊළඟ කාලය ඇරඹෙන්නේ II පත්‍රය ආරම්භ කළ විට පමණි.')}</p>
      <div class="oneStats"><div><b>90</b>${t('Minutes', 'මිනිත්තු')}</div><div><b>5</b>${t('Cases', 'සිද්ධි')}</div><div><b>50</b>${t('Marks', 'ලකුණු')}</div></div>
      <p>${info()}</p>${primary('second', t('Start Paper II', 'II පත්‍රය අරඹන්න'))}</section>`;
  }
  function report() {
    const s = mockScore(mock);
    const pending = s.pending >= 0;
    return `<section class="mxReport"><div class="oneResult"><strong>${pending ? s.first + s.second + '/75' : s.total + '/100'}</strong>
     <div><h2>${pending ? t('Automatic marks', 'ස්වයංක්‍රීය ලකුණු') : t('Mock exam score', 'ආදර්ශ විභාග ලකුණු')}</h2>
     ${mock.two.expired ? t('Paper II time is up', 'II පත්‍රයේ කාලය අවසන්') : t('Both papers submitted', 'පත්‍ර දෙකම භාර දුන්නා')}</div></div>
     <div class="oneStats"><div><b>${s.first}/50</b>${first}</div><div><b>${s.second}/25</b>${second} · ${t('Short answers', 'කෙටි පිළිතුරු')}</div><div><b>${s.written}/25</b>${t('Self-assessed', 'ස්වයං ඇගයීම')}</div></div>
     <p>${pending ? t('Compare each written response with the model and save your marks to see your total. Blank responses receive zero.', 'මුළු ලකුණු බැලීමට ලිඛිත පිළිතුරු ආදර්ශය සමඟ සසඳා ලකුණු සුරකින්න. හිස් පිළිතුරකට ලකුණු නැත.') : t('Your practice total includes your own assessment of written work. Select any case to review it.', 'පුහුණු ලකුණට ඔබම ඇගයූ ලිඛිත පිළිතුරු ඇතුළත්ය. සමාලෝචනයට සිද්ධියක් තෝරන්න.')}</p>
     <div class="mxActions">${pending ? primary('assess', t('Mark written work', 'ලිඛිත පිළිතුරු ඇගයීම')) : ''}${button('reviewFirst', t('Review Paper I', 'I පත්‍රය බලන්න'))}</div>
     ${focusPanel(mock, t)}
     ${!pending ? historyCard(mock, t) : ''}
     <h3>${second} · ${t('Short + written', 'කෙටි + ලිඛිත')}</h3>
     ${mock.two.cases.map((c, i) => row(i, s.checks[i] + '/5 + ' + (c.text.trim() && !c.marked ? '…' : marksFor(c) + '/5'))).join('')}</section>`;
  }
  function check(q, j, c, review) {
    const value = c.answers[j],
      numeric = q[2] === null;
    const your = numeric ? safe(value) : tr(q[value + 1]);
    const ok = isCorrect(q, value);
    const field = numeric
      ? `<input type="text" aria-labelledby="mxQ${j}" data-short="${j}" inputmode="decimal" maxlength="12" value="${safe(value ?? '')}">`
      : c.order[j]
          .map(
            (n) =>
              `<label><input type="radio" name="mx${j}" data-short="${j}" value="${n}" ${value === n ? 'checked' : ''}>${tr(q[n + 1])}</label>`,
          )
          .join('');
    return `<fieldset><legend id="mxQ${j}">${j + 1}. ${tr(q[0])}</legend>${
      review
        ? `<div class="mxFeedback ${ok ? 'mxRight' : ''}"><b>${ok ? '✓' : '×'} ${value == null || !String(value).trim() ? blank : your}</b>
      ${ok ? '' : `<p>${t('Correct answer', 'නිවැරදි පිළිතුර')} · ${tr(q[1])}</p>`}<p>${tr(q[4])}</p></div>`
        : field
    }</fieldset>`;
  }
  function writing(topic, c, review) {
    let prompt = tr(topic.task);
    if (topic.q === 7)
      prompt += t(' Use arrows to describe the paths.', ' මාර්ග දැක්වීමට ඊතල යොදන්න.');
    if (topic.q === 8)
      prompt += t(
        ' Define show(rows, sid) for tuples (ID, a, b, c). Print the marks separated by spaces or "Not found".',
        ' (ID, a, b, c) උපලැකි සඳහා show(rows, sid) ලියන්න. ලකුණු හිස්තැන්වලින් වෙන් කර හෝ "Not found" මුද්‍රණය කරන්න.',
      );
    return `<section class="mxWrite"><h3>${written} · 5</h3><p id="mxTask">${prompt}</p>
      ${
        review
          ? `<b>${t('Your answer', 'ඔබේ පිළිතුර')}</b><pre>${safe(c.text.trim() || blank)}</pre><b>${t('Model answer', 'ආදර්ශ පිළිතුර')}</b><pre>${safe(topic.solution)}</pre><p>${tr(topic.model)}</p>
      ${
        c.text.trim()
          ? `<fieldset class="mxRubric"><legend>${t('Tick each point you met. Each tick earns one mark.', 'ගැළපෙන කරුණු සලකුණු කරන්න. එක් කරුණකට එක් ලකුණකි.')}</legend>
      ${criteria[topic.q].map((s, k) => `<label><input type="checkbox" data-point="${k}" ${c.marks[k] ? 'checked' : ''}>${tr(s)}</label>`).join('')}</fieldset>`
          : ''
      }`
          : `<textarea rows="7" maxlength="5000" spellcheck="false" aria-labelledby="mxTask"></textarea>`
      }
    </section>`;
  }
  function status(c) {
    return (c.flagged ? '⚑ ' : '') + answered(c) + '/5 · ' + (c.text.trim() ? '✓' : '—');
  }
  function sheet() {
    const { cases, index, done } = mock.two;
    const topic = topics[index],
      c = cases[index];
    return `<div class="mxSheet"><div class="mxSide"><h3>${second}</h3>
      ${cases.map((x, i) => `<button data-case="${i}" aria-current="${i === index ? 'step' : 'false'}" aria-label="${i + 1} · ${caseName(i)}"><b>${i + 1}</b><span>${caseName(i)}<small>${status(x)}</small></span></button>`).join('')}
      </div><div class="mxMain"><div class="mxLine"><h2>${index + 1}. ${caseName(index)}</h2>
      ${done ? '' : `<button data-mock="flag" aria-pressed="${c.flagged}">⚑ ${t('Flag', 'සලකුණු')}</button>`}</div>
      <div class="rvDiagram">${diagram(topic.q, t)}</div><p>${tr(topic.context)}</p>
      ${topic.checks.map((q, j) => check(q, j, c, done)).join('')}${writing(topic, c, done)}</div></div>`;
  }
  function confirm() {
    const cases = mock.two.cases;
    return `<section class="mxReport"><h2>${t('Submit Paper II?', 'II පත්‍රය භාර දෙන්නද?')}</h2>
      <p>${t('Select a case to return. A tick means a written response is present. Submission locks both papers.', 'ආපසු යාමට සිද්ධියක් තෝරන්න. හරි ලකුණකින් ලිඛිත පිළිතුරක් ඇති බව දැක්වේ. භාර දීමෙන් පසු පිළිතුරු වෙනස් කළ නොහැක.')}</p>
      <h3>${t('Short answers · Written tasks', 'කෙටි පිළිතුරු · ලිඛිත ප්‍රශ්න')}</h3>
      ${cases.map((c, i) => row(i, status(c))).join('')}</section>`;
  }
  function parts() {
    if (!mock) return [intro(), ''];
    if (!mock.two) return mock.one.attempt.done ? [pause(), ''] : ['', ''];
    const { index, cases, done } = mock.two;
    if (pane === 'restart')
      return [
        `<section class="oneIntro"><h2>${t('Replace this mock attempt?', 'මෙම උත්සාහය ඉවත් කරමුද?')}</h2>
      <p>${mockScore(mock).pending >= 0 ? t('You still have written work to mark. Starting again discards both answer sheets without saving this score.', 'තවමත් ඇගයීමට ලිඛිත පිළිතුරු ඇත. නැවත ඇරඹූ විට මෙම ලකුණු සුරැකීමකින් තොරව පිළිතුරු පත්‍ර දෙක ඉවත් වේ.') : t('Your score stays in history. Starting again replaces both answer sheets with the same questions.', 'ලකුණු ඉතිහාසයේ සුරැකේ. නැවත ඇරඹූ විට පිළිතුරු පත්‍ර දෙකම ඉවත් වී එම ප්‍රශ්නම ලැබේ.')}</p></section>`,
        button('report', results) + start(),
      ];
    if (pane === 'confirm')
      return [
        confirm(),
        button('sheet', t('Return', 'ආපසු')) + primary('submit', t('Submit', 'භාර දෙන්න')),
      ];
    if (done && pane !== 'sheet')
      return [report(), button('restart', t('New attempt', 'නව උත්සාහයක්'))];
    if (done)
      return [
        sheet(),
        button('report', results) +
          (cases[index].text.trim() ? primary('mark', t('Save marks', 'ලකුණු සුරකින්න')) : ''),
      ];
    return [
      sheet(),
      (index ? button('prev', '← ' + t('Previous', 'පෙර')) : '') +
        (index < cases.length - 1 ? primary('next', t('Next', 'ඊළඟ')) : '') +
        button('confirm', t('Finish', 'අවසන් කරන්න')),
    ];
  }
  function flush() {
    clearTimeout(timer);
    if (dirty) {
      persist();
      dirty = false;
    }
    if ($('.mxSaved'))
      $('.mxSaved').textContent = storage()
        ? ready()
          ? t('Saved · Timer continues on exit', 'සුරැකුණි · පිටවූවත් කාලය ගත වේ')
          : t('Saved on this device', 'මෙම උපාංගයේ සුරැකේ')
        : t('Session only · Keep this page open', 'මෙම සැසිය පමණි · පිටුව වසන්න එපා');
  }
  function updateTime() {
    if (!ready()) return;
    const n = secondsLeft(mock.two, Date.now());
    $('time').textContent = clock(n);
    $('time').classList.toggle('urgent', n <= 300);
  }
  function draw() {
    const [main, controls] = parts();
    d.innerHTML = `<div class="oneHead"><strong>${title}</strong>
      ${ready() ? '<time role="timer"></time>' : ''}${button('exit', t('Close', 'වසන්න') + ' ×', 'oneClose')}</div>
      <div class="oneBody" tabindex="-1">${main}</div>
      <footer><small class="mxSaved"></small>${controls}</footer>`;
    if ($('textarea')) $('textarea').value = mock.two.cases[mock.two.index].text;
    flush();
    updateTime();
    if (d.open) $('.oneBody').focus({ preventScroll: true });
  }
  function expire() {
    if (!ready() || !closeDue(mock, Date.now())) return false;
    pane = '';
    dirty = true;
    draw();
    return true;
  }
  function tick() {
    if (!expire()) updateTime();
  }
  function close() {
    if (!d.isConnected) return;
    clearInterval(interval);
    document.removeEventListener('visibilitychange', tick);
    window.removeEventListener('pagehide', flush);
    flush();
    d.close();
    d.remove();
    child?.();
    back();
  }
  function showFirst(reviewIndex = 0) {
    child = openPaperOne({
      t,
      save,
      persist,
      storage,
      mockPaper: mock.one,
      reviewIndex,
      back() {
        child = null;
        if (!d.isConnected) return;
        if (!mock.one.attempt.done) return close();
        pane = '';
        draw();
      },
    });
  }
  function go(i, mark = false) {
    mock.two.index = i;
    pane = 'sheet';
    dirty = true;
    draw();
    if (mark) {
      const target = $('.mxWrite');
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'start' });
    }
  }
  d.oninput = (e) => {
    if (expire()) return;
    const el = e.target;
    if (mock.two.done && el.hasAttribute('data-point')) {
      const current = mock.two.cases[mock.two.index];
      current.marks[el.dataset.point] = el.checked;
      current.marked = false;
      dirty = true;
      flush();
      return;
    }
    if (!ready()) return;
    const i = mock.two.index,
      c = mock.two.cases[i];
    if (el.matches('textarea')) c.text = el.value;
    else if (el.hasAttribute('data-short'))
      c.answers[el.dataset.short] = el.type === 'radio' ? Number(el.value) : el.value;
    else return;
    if (el.value.trim()) recordStudy(save);
    $('.mxSide [aria-current=step] small').textContent = status(c);
    dirty = true;
    clearTimeout(timer);
    $('.mxSaved').textContent = t('Saving…', 'සුරකිමින්…');
    timer = setTimeout(flush, 250);
  };
  d.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b || expire()) return;
    const action = b.dataset.mock;
    if (action === 'exit') return close();
    if (action === 'begin') {
      mock = save.ictMock = newMock(Date.now(), mock);
      dirty = true;
      pane = '';
      draw();
      return showFirst();
    }
    if (action === 'reviewFirst') return showFirst();
    if (action === 'focusFirst') return showFirst(mockFocus(mock).question);
    if (action === 'focusSecond') {
      const i = mockFocus(mock).topic;
      return go(i, mockScore(mock).checks[i] === 5);
    }
    if (action === 'second') {
      startSecond(mock, Date.now());
      dirty = true;
      pane = 'sheet';
      return draw();
    }
    const paper = mock.two,
      c = paper.cases[paper.index];
    if (b.hasAttribute('data-case')) return go(Number(b.dataset.case));
    if (action === 'prev' || action === 'next')
      return go(paper.index + (action === 'prev' ? -1 : 1));
    if (action === 'flag') {
      c.flagged = !c.flagged;
      dirty = true;
      flush();
      b.setAttribute('aria-pressed', String(c.flagged));
      $('.mxSide [aria-current=step] small').textContent = status(c);
      return;
    }
    if (action === 'submit') {
      closeDue(mock, Date.now(), true);
      dirty = true;
      pane = '';
    } else if (action === 'mark' || action === 'assess') {
      if (action === 'mark') {
        c.marked = true;
        dirty = true;
      }
      const pending = mockScore(mock).pending;
      if (pending >= 0) return go(pending, true);
      pane = '';
    } else pane = action;
    draw();
  };
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  if (mock && closeDue(mock, Date.now())) dirty = true;
  draw();
  d.showModal();
  const interval = setInterval(tick, 1000);
  window.addEventListener('pagehide', flush);
  document.addEventListener('visibilitychange', tick);
  if (mock && !mock.one.attempt.done) showFirst();
  return close;
}
