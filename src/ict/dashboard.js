import { rewards } from './rewards.js';
import { mockScore } from './mock-data.js';
import { historyCard } from './mock-history.js';
import { dashboardData } from './dashboard-data.js';
import { finishAttempt } from './paper-one.js';
import { items } from './paper-one-data.js';

const percent = (n, max) => (max ? Math.round((100 * n) / max) : 0);
const pad = (n) => String(n).padStart(2, '0');

export function openDashboard({
  save,
  workshops,
  t,
  persist,
  storage,
  back,
  launch,
  safe,
  initial,
  setLink,
}) {
  const tr = (s) => t(...s.split('~'));
  const d = document.createElement('dialog');
  d.className = 'ictDash';
  d.lang = t('en', 'si');
  d.setAttribute('aria-labelledby', 'dashTitle');
  document.body.append(d);
  const $ = (s) => d.querySelector(s);
  const reward = rewards({ save, workshops, t, safe, persist });
  let section = initial;
  let data,
    quizzes = false,
    timer;
  const total = items.length;
  const practicals = t('Practicals', 'ප්‍රායෝගික');
  const quizLabel = t('Quiz scores', 'ප්‍රශ්න ලකුණු');
  const python = t('Python lessons', 'Python පාඩම්');
  const second = t('Paper II checks', 'II පත්‍රයේ ප්‍රශ්න');
  const first = t('Timed Paper I', 'I පත්‍රය · පැය 2');
  const integrated = t('Integrated exam', 'ඒකාබද්ධ විභාගය');
  const plan = t('Revision plan', 'පුනරීක්ෂණ සැලැස්ම');
  const best = t('Best', 'හොඳම');
  const chevron = '<span class="idArrow" aria-hidden="true">›</span>';
  function recommendation() {
    const { next, quiz, nextJob, coding, paperTwo, answered, focus } = data;
    const hint = t('Recommended next', 'මීළඟට යෝජිත කාර්යය');
    let title, note;
    switch (next) {
      case 'paper':
        title = data.running ? t('Resume Paper I', 'I පත්‍රය දිගටම කරන්න') : first;
        note = data.running
          ? t(
              `${answered} of ${total} answered. The timer is running.`,
              `${total} න් ${answered} කට පිළිතුරු දී ඇත. කාලය ගත වෙමින් පවතී.`,
            )
          : t(
              'Test yourself with 50 questions in two hours.',
              'පැය දෙකකදී ප්‍රශ්න 50කට පිළිතුරු දෙන්න.',
            );
        break;
      case 'plan':
        title = t('Revise ', 'නැවත පුහුණු වන්න · ') + tr(data.units[focus - 1].name);
        note =
          plan +
          ' · ' +
          data.plan.completed +
          '/' +
          data.plan.queue.length +
          ' ' +
          t('solved', 'විසඳා ඇත');
        break;
      case 'quiz':
        title = tr(quiz.target.name);
        note = quiz.weakest
          ? t(
              `Your best quiz score here is ${save.mcq[quiz.target.id]}/5. Try these five questions again.`,
              `මෙහි හොඳම ලකුණු ${save.mcq[quiz.target.id]}/5 යි. ප්‍රශ්න පහට නැවත පිළිතුරු දෙන්න.`,
            )
          : t(
              'Try five questions on this practical.',
              'මෙම ප්‍රායෝගිකයට අදාළ ප්‍රශ්න පහට පිළිතුරු දෙන්න.',
            );
        break;
      case 'job':
        title = tr(nextJob.name);
        note =
          (data.practical.count
            ? t('Next practical', 'ඊළඟ ප්‍රායෝගිකය')
            : t('First practical', 'පළමු ප්‍රායෝගිකය')) +
          ' · ' +
          tr(workshops.find((w) => w.jobs.includes(nextJob)).name);
        break;
      case 'coding':
        title = 'Python Code Lab';
        note = python + ' · ' + coding.done + '/' + coding.total;
        break;
      case 'revision':
        title = second + ' · Q' + paperTwo.next;
        note = t('Continue your 2025 revision.', '2025 පුනරීක්ෂණය දිගටම කරන්න.');
        break;
      case 'integrated':
        title = integrated;
        note = t('Review four exam tasks worth 40 marks.', 'ලකුණු 40ක විභාග ප්‍රශ්න හතරක් බලන්න.');
        break;
    }
    return `<section class="idNext"><div><small>${hint}</small><h3>${title}</h3><p>${note}</p></div>
      <button data-do="${next}">${t('Open', 'විවෘත කරන්න')} →</button></section>`;
  }
  function metric(label, value, caption, ratio, colour) {
    return `<div class="idMetric"><div class="idRing" aria-hidden="true" style="--fill:${ratio}%;--tone:${colour}"></div>
    <div><small>${label}</small><strong>${value}</strong><small>${caption}</small></div></div>`;
  }
  function metrics() {
    const { practical: p, quiz: q, size, coding: c, paperTwo: r } = data;
    const avg = percent(q.points, q.possible);
    return (
      metric(
        practicals,
        p.count + '/' + size,
        p.xp + ' XP · ★ ' + p.stars,
        percent(p.count, size),
        '#008978',
      ) +
      metric(
        t('Quiz average', 'ප්‍රශ්නවල සාමාන්‍යය'),
        q.count ? avg + '%' : '—',
        q.count + '/' + size + ' ' + t('quizzes', 'ප්‍රශ්න කට්ටල'),
        avg,
        '#7352cb',
      ) +
      metric(
        python,
        c.done + '/' + c.total,
        t('Lessons passed', 'සමත් පාඩම්'),
        percent(c.done, c.total),
        '#3676bd',
      ) +
      metric(
        second,
        r.done + '/' + r.total,
        t('Correct', 'නිවැරදි'),
        percent(r.done, r.total),
        '#c67b14',
      )
    );
  }
  function chart() {
    const { history: h, best: high } = data;
    return `<section class="idPanel idExam"><div class="idLine"><h3>${t('Paper I scores', 'I පත්‍රයේ ලකුණු')}</h3>
      ${high !== undefined ? `<b>★ ${best} ${high}/${total}</b>` : ''}</div>
      ${
        h.length
          ? `<div class="idBars" role="list">${h.map((n, i) => `<div role="listitem" aria-label="${i + 1} · ${n}/${total}"><b>${n}</b><span style="height:${percent(n, total)}%"></span></div>`).join('')}</div>
      <p>${t('Marks out of 50 · Most recent on the right', 'ලකුණු 50 න් · නවතම ලකුණු දකුණේ')}</p>`
          : `<p class="idEmpty">${t('Submit Paper I to see your score here. Compare your last eight attempts as you practise.', 'ලකුණු බැලීමට I පත්‍රය භාර දෙන්න. අවසන් උත්සාහ අට මෙහි සසඳන්න.')}</p>`
      }
      <button data-do="paper">${data.running ? t('Resume Paper I', 'I පත්‍රය දිගටම කරන්න') : h.length ? t('View results', 'ප්‍රතිඵල බලන්න') : first} ${chevron}</button></section>`;
  }
  function links() {
    const { coding: c, paperTwo: r, plan: p } = data;
    const exam = mockScore(save.ictMock);
    const detail = !save.ictMock
      ? 'I + II'
      : !exam
        ? t('Resume', 'ඉදිරියට')
        : exam.pending >= 0
          ? t('Self-assess', 'ඇගයීම')
          : exam.total + '/100';
    const row = (id, label, detail) =>
      `<button data-do="${id}"><span>${label}</span><b>${detail}</b>${chevron}</button>`;
    return `<section class="idPanel idLinks"><h3>${t('Practice & revision', 'පුහුණුව හා පුනරීක්ෂණය')}</h3>
      ${p?.queue.length ? row('plan', plan, p.completed + '/' + p.queue.length) : ''}
      ${row('coding', 'Python Code Lab', c.done + '/' + c.total)}
      ${row('mock', t('Mock exam', 'ආදර්ශ විභාගය'), detail)}
      ${row('revision', second, r.done + '/' + r.total)}
      ${row('integrated', integrated, data.integrated == null ? '—' : best + ' ' + data.integrated + '/40')}
      ${row('quiz', t('Practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න'), '')}
      </section>`;
  }
  function drawUnits() {
    for (const button of d.querySelectorAll('[data-view]'))
      button.setAttribute('aria-pressed', String(quizzes === (button.dataset.view === 'quiz')));
    $('.idHelp').textContent = quizzes
      ? t(
          'Best marks from attempted quizzes. Choose a workshop to practise.',
          'උත්සාහ කළ කට්ටලවල හොඳම ලකුණු පමණි. පුහුණුවට වැඩමුළුවක් තෝරන්න.',
        )
      : t(
          'Completed practicals. Choose a workshop to open it.',
          'නිම කළ ප්‍රායෝගික. පිවිසීමට වැඩමුළුවක් තෝරන්න.',
        );
    $('.idRows').innerHTML = data.units
      .map((u, i) => {
        const n = quizzes ? u.quiz.points : u.count;
        const max = quizzes ? u.quiz.possible : u.size;
        return `<button data-unit-row="${i}"><span>${pad(i + 1)}</span><strong>${tr(u.name)}</strong><i aria-hidden="true"><i style="width:${percent(n, max)}%"></i></i><b>${max ? n + '/' + max : '—'}</b>${chevron}</button>`;
      })
      .join('');
  }
  function render(focus) {
    clearTimeout(timer);
    const paper = save.ictPaperOne;
    if (paper && finishAttempt(paper, Date.now())) persist();
    data = dashboardData(save, workshops);
    reward.refresh(data);
    d.innerHTML = `<div class="idHead"><h2 id="dashTitle">ICT · ${t('My progress', 'මගේ ප්‍රගතිය')}</h2>
      <small>${storage() ? t('Saved on this device', 'මෙම උපාංගයේ සුරැකේ') : t('Session only', 'මෙම සැසියට පමණි')}</small>
      <button data-do="close" aria-label="${t('Close', 'වසන්න')}">×</button></div>
      ${reward.nav(section)}
      <div class="idBody">${
        section !== 'ict'
          ? reward.page(section)
          : `${recommendation()}<div class="idMetrics">${metrics()}</div>
      <div class="idLayout"><section class="idPanel idUnits"><div class="idLine"><h3>${t('Workshops', 'වැඩමුළු')}</h3>
      <div class="idToggle"><button data-view="jobs">${practicals}</button><button data-view="quiz">${quizLabel}</button></div></div>
      <p class="idHelp"></p><div class="idRows"></div></section>
      <div class="idSide">${chart()}${links()}${historyCard(save.ictMock, t, true)}</div></div>`
      }</div>`;
    if (section === 'ict') drawUnits();
    if (d.open) {
      const target = $(focus || '.iaNav [aria-pressed=true]') ?? $('.iaNav [aria-pressed=true]');
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: 'nearest' });
    }
    const midnight = new Date().setHours(24, 0, 0, 0);
    const due = data.running ? Math.min(paper.attempt.deadline, midnight) : midnight;
    timer = setTimeout(render, Math.max(0, due - Date.now() + 20));
  }
  function close() {
    if (!d.isConnected) return;
    clearTimeout(timer);
    d.close();
    d.remove();
    back();
  }
  d.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  d.onclick = (e) => {
    const button = e.target.closest('button');
    if (!button) return;
    const { view, unitRow, do: action, section: tab, answer, daily } = button.dataset;
    if (tab || daily === 'cabinet') {
      section = tab ?? 'badges';
      reward.clear();
      setLink(section);
      return render();
    }
    if (answer !== undefined) {
      reward.answer(Number(answer));
      return render('.iaFeedback');
    }
    if (daily === 'continue') {
      reward.clear();
      return render('.iaChoices button, .iaGo');
    }
    if (view) {
      quizzes = view === 'quiz';
      drawUnits();
      return;
    }
    close();
    if (action === 'close') return;
    if (unitRow !== undefined) {
      const i = Number(unitRow);
      return quizzes ? launch('quiz', data.units[i].quiz.target) : launch('unit', i);
    }
    if (action === 'quiz') return launch(action, data.quiz.target);
    if (action === 'job') return launch(action, data.nextJob);
    if (action === 'revision') return launch(action, data.paperTwo.next);
    if (action === 'coding') return launch(action, data.coding.unit);
    launch(action);
  };
  render();
  d.showModal();
  return close;
}
