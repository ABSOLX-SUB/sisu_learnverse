import test from 'node:test';
import assert from 'node:assert/strict';
import { dashboardData } from './src/ict/dashboard-data.js';
import { beginPaper, finishAttempt, recentScores, startAttempt } from './src/ict/paper-one.js';
import { subjectWorkshops } from './src/sft/library.js';
import { codingLessons } from './src/ict/coding-lessons.js';
import { topics } from './src/ict/revision-data.js';

const workshops = subjectWorkshops('it', (x) => x);
const dashboard = (save) => dashboardData(save, workshops);

test('New ICT profile starts with the first practical and no invented scores', () => {
  const save = {};
  const d = dashboard(save);
  assert.equal(d.size, 104);
  assert.equal(d.units.length, 22);
  assert.equal(d.next, 'job');
  assert.equal(d.nextJob.id, 'gateCounts');
  assert.equal(d.quiz.possible, 0);
  assert.equal(d.coding.total, 30);
  assert.equal(d.paperTwo.total, 25);
  assert.deepEqual(d.history, []);
  assert.deepEqual(save, {});
});
test('Only real practical quizzes count, including zero. XP and Python progress ignore stale keys', () => {
  const file = codingLessons((x) => x, 9)[0].name;
  const save = {
    mcq: { challenge: 5, gateCounts: 0, chipTrail: 4, unknown: 5 },
    scores: { chipTrail: 2, unknown: 3 },
    coding: { done: { [file]: true, unknown: true } },
  };
  const d = dashboard(save);
  assert.equal(d.quiz.count, 2);
  assert.equal(d.quiz.points, 4);
  assert.equal(d.quiz.possible, 10);
  assert.equal(d.next, 'quiz');
  assert.equal(d.quiz.target.id, 'gateCounts');
  assert.deepEqual(d.practical, { count: 1, xp: 70, stars: 2 });
  assert.equal(d.coding.done, 1);
  assert.equal(d.nextJob.id, 'ticketDesk');
  assert.equal(d.units[0].quiz.possible, 5);
  assert.equal(d.units[2].quiz.possible, 0);
});
test('Paper II progress grades checks only and reopens the partially completed set', () => {
  const topic = topics[2],
    q = topic.checks[0];
  const d = dashboard({
    ictRevision: {
      sets: { [topic.q]: { answers: { 0: q[2] === null ? q[1] : 0 }, text: 'draft' } },
    },
  });
  assert.equal(d.paperTwo.done, 1);
  assert.equal(d.paperTwo.next, topic.q);
});
test('A running exam takes priority without revealing marks, then revision before quiz practice', () => {
  const paper = {};
  const a = beginPaper(paper, 0);
  const save = { ictPaperOne: paper, mcq: { gateCounts: 1 } };
  a.answers[33] = 1;
  const active = dashboard(save);
  assert.equal(active.next, 'paper');
  assert.equal(active.answered, 1);
  assert.equal(active.plan, null);
  assert.deepEqual(active.history, []);
  finishAttempt(paper, 7200000);
  assert.equal(dashboard(save).next, 'plan');
  assert.equal(dashboard(save).focus, 9);
  assert.deepEqual(dashboard(save).history, [0]);
});
test('A pre-dashboard submission survives restart, each new score is recorded once and only eight are retained', () => {
  const a = startAttempt(0);
  a.answers.fill(0);
  a.done = true;
  const paper = { attempt: a, best: 50 };
  assert.deepEqual(recentScores(paper), [50]);
  for (let i = 1; i <= 10; i++) {
    const attempt = beginPaper(paper, i);
    if (i === 1) assert.deepEqual(paper.history, [50]);
    attempt.answers.fill(0, 0, i);
    assert.ok(finishAttempt(paper, 15, true));
    assert.equal(finishAttempt(paper, 16, true), false);
  }
  assert.deepEqual(paper.history, [3, 4, 5, 6, 7, 8, 9, 10]);
  assert.equal(paper.best, 50);
});
