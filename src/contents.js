import { choices, preferences } from './subjects.js';
import { localized } from './medium.js';
import { subjectArt } from './subjectArt.js';
import { glyph } from './glyphs.js';
import { modulesFor } from './modules.js';

// How far the learner is through one module, from its newest board in this language.
export function moduleProgress(learner, subject, medium, number) {
  const board = (learner.boards ?? []).find(
    (b) => b.subject === subject.id && b.medium === medium && b.module === number,
  );
  const plan = board?.plan;
  if (!plan?.parts?.length) return { state: 'new', taught: 0, parts: 0, time: 0 };
  const taught = Math.min(plan.taught ?? 0, plan.parts.length);
  return {
    state: taught >= plan.parts.length ? 'done' : 'started',
    taught,
    parts: plan.parts.length,
    time: board.time ?? 0,
  };
}

// The subject's contents page: every module of the syllabus, in order, with progress.
export function contents(page, subject, ui) {
  const learner = ui.student();
  const { medium } = preferences(learner);
  const copy = localized(subject, medium);
  const groups = modulesFor(subject);
  const all = groups.flatMap((g) => g.modules);
  const progress = new Map(
    all.map((m) => [m.number, moduleProgress(learner, subject, medium, m.number)]),
  );
  const done = all.filter((m) => progress.get(m.number).state === 'done').length;
  const recent = all
    .filter((m) => progress.get(m.number).state === 'started')
    .sort((a, b) => progress.get(b.number).time - progress.get(a.number).time)[0];
  const next = recent ?? all.find((m) => progress.get(m.number).state === 'new') ?? all[0];
  const go = (m) => '#lesson/' + subject.id + '/' + m.number;
  const status = (m) => {
    const p = progress.get(m.number);
    if (p.state === 'done') return `<span class="moduleState done">${glyph('check')}Done</span>`;
    if (p.state === 'started')
      return `<span class="moduleState started">${glyph('clock')}Part ${p.taught + 1} of ${p.parts}</span>`;
    return '';
  };
  const action = (m) =>
    ({ done: 'Review', started: 'Continue', new: 'Start' })[progress.get(m.number).state];
  page.innerHTML = `<section class="shelf moduleShelf">
    <a class="moduleBack" href="#lesson">${ui.icon('left')}All subjects</a>
    <div class="moduleHead">
      <span class="moduleArt">${subjectArt(subject.source)}</span>
      <div>
        <p class="moduleKicker">${subject.level === 'al' ? 'A/L' : 'O/L'} · ${choices.medium[medium]} · NIE syllabus</p>
        <h1 lang="${medium}">${ui.safe(copy.name)}</h1>
        <p>${all.length} modules. Choose one and your teacher explains it from start to end, part by part.</p>
        <div class="moduleMeter" role="img" aria-label="${done} of ${all.length} modules done"><span style="width:${(100 * done) / all.length}%"></span></div>
        <small>${done} of ${all.length} done</small>
      </div>
      <div class="moduleStart">
        <a class="primary" href="${go(next)}">${recent ? 'Continue' : done ? 'Next module' : 'Start module 1'} ${ui.icon('right')}</a>
        <span>${next.number}. ${ui.safe(next.title)}</span>
        <a class="minor" href="#lesson/${subject.id}/ask">Ask a question instead</a>
      </div>
    </div>
    ${groups
      .map(
        (g) => `<section class="moduleGroup">
      ${groups.length > 1 || g.name !== 'Units' ? `<h2>${ui.safe(g.name)}<span>${g.modules.length} modules</span></h2>` : ''}
      <ol class="moduleList">
        ${g.modules
          .map(
            (m) => `<li><a href="${go(m)}" class="moduleRow ${progress.get(m.number).state}">
          <span class="moduleNumber">${m.number}</span>
          <span class="moduleTitle"><b>${ui.safe(m.title)}</b>${m.periods ? `<small>${m.periods} periods</small>` : ''}</span>
          ${status(m)}
          <span class="moduleGo">${action(m)} ${ui.icon('right')}</span>
        </a></li>`,
          )
          .join('')}
      </ol></section>`,
      )
      .join('')}
  </section>`;
}
