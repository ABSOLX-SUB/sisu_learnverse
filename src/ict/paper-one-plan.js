import { items } from './paper-one-data.js';
import { drills } from './paper-one-drills.js';
import { shuffled } from '../et/course.js';

// Unanswered questions carry no evidence of subject knowledge. Rank errors
// by error rate among attempted questions, breaking ties by error count.
export function revisionPlan(a) {
  if (!a?.done) return null;
  const groups = new Map();
  items.forEach(({ unit }, i) => {
    if (!groups.has(unit))
      groups.set(unit, { unit, attempted: 0, wrong: [], blank: [], flagged: [] });
    const row = groups.get(unit);
    if (a.answers[i] === null) row.blank.push(i);
    else {
      row.attempted++;
      if (a.answers[i] !== 0) row.wrong.push(i);
      else if (a.flags[i]) row.flagged.push(i);
    }
  });
  const units = [...groups.values()]
    .filter((x) => x.wrong.length + x.blank.length + x.flagged.length)
    .sort(
      (x, y) =>
        y.wrong.length / (y.attempted || 1) - x.wrong.length / (x.attempted || 1) ||
        y.wrong.length - x.wrong.length ||
        y.blank.length - x.blank.length ||
        x.unit - y.unit,
    );
  const queue = ['wrong', 'blank', 'flagged'].flatMap((k) => units.flatMap((row) => row[k]));
  const outstanding = queue.filter((i) => a.revision?.answers[i] !== 0);
  const current = a.revision?.current;
  return {
    units,
    queue,
    completed: queue.length - outstanding.length,
    next: outstanding.includes(current) ? current : outstanding[0],
  };
}

export function revisionView({ a, t, tr, unitName, btn, names, missions, isOpen, escape }) {
  const { units, queue, completed, next } = revisionPlan(a);
  const total = queue.length;
  const answers = a.revision?.answers ?? {};
  const progress = t('Solved', 'විසඳූ') + ' ' + completed + ' / ' + total;
  const title = t('Your revision plan', 'ඔබේ පුනරීක්ෂණ සැලැස්ම');
  const complete = t('Revision complete', 'පුනරීක්ෂණය අවසන්');
  const resume = t('Continue practice', 'පුහුණුව ඉදිරියට');
  const link = (i, label, cls = 'primary') =>
    `<button data-drill="${i}" class="${cls}">${label}</button>`;
  function banner() {
    if (!total)
      return `<div class="onePlanBanner"><strong>✓ ${t('Full marks! No questions left to revisit.', 'සම්පූර්ණ ලකුණු! නැවත බැලීමට ප්‍රශ්න නැත.')}</strong></div>`;
    return `<div class="onePlanBanner"><div><b>${next === undefined ? '✓ ' + complete : title}</b>
      <span>${progress}${next === undefined ? '' : ' · ' + t('Next up', 'මීළඟට') + ' · ' + unitName(items[next].unit)}</span></div>
      ${btn('plan', t('View plan', 'සැලැස්ම බලන්න') + ' →', 'primary')}</div>`;
  }
  function overview() {
    return `<section class="oneScore onePlan"><h2>${next === undefined ? '✓ ' + complete : title}</h2>
      <p>${t('Practise mistakes first, starting with the highest error rate. Skipped and flagged questions follow. Your exam score stays the same.', 'වැරදුණු ප්‍රතිශතය වැඩිම ඒකකයෙන් අරඹන්න. පසුව මඟහැරුණු හා සලකුණු කළ ප්‍රශ්න බලන්න. විභාග ලකුණු වෙනස් නොවේ.')}</p>
      <div class="oneTrack"><b>${progress}</b><progress max="${total}" value="${completed}" aria-label="${progress}"></progress></div>
      ${units
        .map((row) => {
          const ids = [...row.wrong, ...row.blank, ...row.flagged];
          const done = ids.filter((i) => answers[i] === 0).length;
          return `<div class="oneUnitRow"><div><h3>${String(row.unit).padStart(2, '0')} · ${unitName(row.unit)}</h3>
          <small>${['wrong', 'blank', 'flagged']
            .filter((k) => row[k].length)
            .map((k) =>
              k === 'wrong'
                ? t(
                    row.wrong.length + ' incorrect out of ' + row.attempted + ' attempted',
                    'පිළිතුරු දුන් ' + row.attempted + ' න් ' + row.wrong.length + ' ක් වැරදියි',
                  )
                : names[k] + ' ' + row[k].length,
            )
            .join(' · ')}</small></div>
          <div class="oneChecks">${ids.map((i) => link(i, (answers[i] === 0 ? '✓ ' : answers[i] !== undefined ? '↻ ' : '') + 'Q' + (i + 1), answers[i] === 0 ? 'solved' : i === next ? 'primary' : '')).join('')}</div>
          <b>${done}/${ids.length}</b></div>`;
        })
        .join('')}</section>`;
  }
  function exercise(i, order) {
    const item = items[i],
      drill = drills[i + 1],
      selected = answers[i],
      checked = selected !== undefined;
    const lesson = missions.find((m) => m.key === drill.lesson);
    const reason =
      a.answers[i] === null ? names.blank : a.answers[i] === 0 ? names.flagged : names.wrong;
    return `<div class="onePractice">
      <article><div class="oneMeta"><strong>${unitName(item.unit)}</strong><span>${progress}</span></div>
        <h2 id="oneTask">${tr(drill.prompt)}</h2>
        ${drill.sample ? `<pre>${escape(drill.sample)}</pre>` : ''}
        <div class="oneAnswers" role="group" aria-labelledby="oneTask">
        ${order
          .map((choice, pos) => {
            const mark = checked
              ? choice === 0
                ? 'right'
                : choice === selected
                  ? 'wrong'
                  : ''
              : '';
            return `<button data-check="${pos}" class="${mark}" ${checked ? 'disabled' : ''}><b>${pos + 1}</b><span>${tr(drill.choices[choice])}</span>${mark ? `<small>${choice === 0 ? '✓ ' + names.right : '× ' + t('Your answer', 'ඔබේ පිළිතුර')}</small>` : ''}</button>`;
          })
          .join('')}</div>
        ${checked ? `<div class="oneWhy" role="status" tabindex="-1"><b>${selected === 0 ? '✓ ' + names.right : t('Correct answer', 'නිවැරදි පිළිතුර') + ' · ' + tr(drill.choices[0])}</b><br>${tr(drill.why)}</div>` : ''}
      </article>
      <aside><h3>${t('From your paper', 'ඔබේ පත්‍රයෙන්')} · Q${i + 1}</h3>
      <small>${reason}</small><p>${tr(item.prompt)}</p>
      ${item.sample ? `<pre>${escape(item.sample)}</pre>` : ''}
      ${a.answers[i] === null ? '' : `<p>${t('Your answer', 'ඔබේ පිළිතුර')} · ${tr(item.choices[a.answers[i]])}</p>`}
      <b>${names.right} · ${tr(item.choices[0])}</b><p>${tr(item.why)}</p>
      ${lesson ? `<button data-practical="${lesson.id}">${tr(lesson.entry.name)}<small>${isOpen(lesson) ? t('Open practical', 'ප්‍රායෝගිකයට යන්න') : t('Locked · View workshop', 'අගුළු දමා ඇත · වැඩමුළුවට')} →</small></button>` : ''}</aside></div>`;
  }
  function controls(i) {
    if (i === undefined)
      return (
        btn('score', '← ' + t('Results', 'ප්‍රතිඵල')) +
        (next === undefined
          ? ''
          : link(next, (a.revision ? resume : t('Start practice', 'පුහුණුව අරඹන්න')) + ' →'))
      );
    const back = btn('plan', '← ' + t('My plan', 'සැලැස්ම'));
    if (answers[i] === undefined) return back;
    if (answers[i] !== 0) return back + link(i, '↻ ' + t('Retry', 'නැවත උත්සාහ කරන්න'));
    if (next === undefined) return btn('plan', '✓ ' + complete, 'primary');
    return back + link(next, t('Next question', 'ඊළඟ ප්‍රශ්නය') + ' →');
  }
  return { banner, overview, exercise, controls };
}

export function openDrill(a, i) {
  if (!revisionPlan(a)?.queue.includes(i)) return;
  const revision = (a.revision ??= { answers: {} });
  revision.current = i;
  if (revision.answers[i] !== 0) delete revision.answers[i];
  revision.order = shuffled([0, 1, 2]);
}
export function checkDrill(a, pos) {
  const r = a.revision;
  if (!a.done || !r || r.answers[r.current] !== undefined || !Number.isInteger(r.order[pos]))
    return;
  r.answers[r.current] = r.order[pos];
}
