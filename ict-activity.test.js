import test from 'node:test';
import assert from 'node:assert/strict';
import { activity, answerDaily, badges, dailySet, recordStudy, studyDay } from './src/ict/activity.js';
import { dashboardData } from './src/ict/dashboard-data.js';
import { codingLessons } from './src/ict/coding-lessons.js';
import { subjectWorkshops } from './src/sft/library.js';

const en = (x) => x;
const workshops = subjectWorkshops('it', en);
const earned = (save, day) =>
  badges(dashboardData(save, workshops), activity(save, day), en)
    .filter((b) => b.earned)
    .map((b) => b.icon);

test('Local study dates change at midnight even across month and clock changes', () => {
  for (const [y, m, d] of [[2024, 1, 29], [2025, 11, 31], [2026, 2, 8], [2026, 10, 1]]) {
    const day = studyDay(new Date(y, m, d));
    assert.equal(studyDay(new Date(y, m, d, 23, 59, 59)), day);
    assert.equal(studyDay(new Date(y, m, d + 1)), day + 1);
  }
});

test('Each study day counts once, yesterday remains current, a gap preserves the best streak', () => {
  const save = {};
  assert.deepEqual(earned(save, 10), []);
  assert.deepEqual(save, {});
  for (let d = 1; d <= 7; d++) {
    recordStudy(save, d);
    recordStudy(save, d);
    assert.equal(activity(save, d).current, d);
  }
  assert.equal(activity(save, 8).current, 7);
  assert.equal(activity(save, 9).current, 0);
  recordStudy(save, 9);
  assert.equal(activity(save, 9).current, 1);
  assert.equal(activity(save, 9).longest, 7);
  assert.deepEqual(activity(save, 9).week, [true, true, true, true, true, false, true]);
  assert.deepEqual(earned(save, 9), ['flame', 'week']);
});

test('Daily retries, expired questions and duplicate clicks never advance the challenge', () => {
  const save = {};
  const set = dailySet(workshops, 100);
  const submit = (i, today = 100) =>
    answerDaily(save, 100, i, set[i], set[i].options.indexOf(set[i].answer), today);
  assert.equal(submit(0, 101), null);
  assert.equal(submit(1), null);
  assert.equal(answerDaily(save, 100, 0, set[0], 9, 100), null);
  const wrong = set[0].options.findIndex((x) => x !== set[0].answer);
  assert.equal(answerDaily(save, 100, 0, set[0], wrong, 100), false);
  assert.deepEqual(save, {});
  for (let i = 0; i < set.length; i++) {
    assert.equal(submit(i), true);
    assert.equal(submit(i), null);
    recordStudy(save, 100);
    assert.equal(activity(save, 100).solved, i + 1);
  }
  assert.deepEqual(save, { ictDays: { 100: 4 } });
  assert.equal(activity(save, 101).solved, 0);
  assert.deepEqual(earned(save, 101), ['target']);
});

test('Historical ICT results award badges without inventing dated study records', () => {
  const file = codingLessons(en, 9)[0].name;
  const save = {
    scores: { gateCounts: 3 },
    mcq: { challenge: 5, chipTrail: 4 },
    coding: { done: { [file]: true } },
    ictPaperOne: { best: 39 },
  };
  assert.deepEqual(earned(save, 10), ['tools', 'code']);
  save.mcq.chipTrail = 5;
  save.ictPaperOne.best = 40;
  for (const job of workshops.flatMap((w) => w.jobs).slice(0, 10)) save.scores[job.id] = 1;
  assert.deepEqual(earned(save, 10), ['tools', 'star', 'code', 'layers', 'award']);
  assert.equal(activity(save, 10).current, 0);
});

test('Three different topics each day, rotating through the ICT bank in both languages', () => {
  for (const t of [en, (x, y = x) => y]) {
    const units = subjectWorkshops('it', t);
    const jobs = new Set();
    for (let day = 20000; day < 20520; day++) {
      const set = dailySet(units, day);
      assert.equal(new Set(set.map((q) => q.topic)).size, 3);
      for (const q of set) {
        jobs.add(q.id);
        assert.ok(q.prompt && q.reason, q.id);
        assert.equal(new Set(q.options).size, 3, q.id);
        assert.ok(q.options.includes(q.answer), q.id);
        assert.equal(q.rows.length, 0, q.id);
      }
    }
    assert.equal(jobs.size, 104);
  }
});
