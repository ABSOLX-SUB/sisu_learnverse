import test from 'node:test';
import assert from 'node:assert/strict';
import { codingLessons, matches } from './src/ict/coding-lessons.js';
import { evolutionCourse, jobs } from './src/ict/evolution.js';
import { evolutionModel, evolutionView } from './src/ict/evolution-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Every programming lesson on pages 62–77 has a distinct file, bilingual guidance and multiple test cases', () => {
  const list = codingLessons(en),
    translated = codingLessons(si);
  assert.deepEqual(
    list.map((l) => l.page),
    Array.from({ length: 16 }, (_, i) => i + 62),
  );
  assert.equal(new Set(list.map((l) => l.name)).size, 16);
  for (const [i, l] of list.entries()) {
    assert.match(l.name, /^[a-z_]+\.py$/);
    assert.equal(l.code, translated[i].code);
    assert.deepEqual(l.cases, translated[i].cases);
    assert.ok(new Set(l.cases.map((x) => x[0])).size >= 3);
    assert.ok(new Set(l.cases.map((x) => x[1])).size >= 2);
    for (const key of ['goal', 'title', 'hint']) assert.match(translated[i][key], /[අ-ෆ]/);
  }
});
test('Checks accept equivalent numeric output but preserve tokens and sort passes', () => {
  assert.ok(matches('4.0\n', '4'));
  assert.ok(matches('', ''));
  assert.ok(!matches('', '0'));
  assert.ok(!matches('2 1', '21'));
  assert.ok(!matches('[1, 3, 3]', '[1, 3, 3]\n[1, 3, 3]'));
});
test('Computer systems covers the guide and awards stars once per station', () => {
  const scores = {};
  assert.deepEqual(
    jobs.map((j) => j.page),
    [12, 13, 14, 15],
  );
  for (const [i, job] of jobs.entries()) {
    assert.ok(unlocked(job, scores, jobs));
    if (i < jobs.length - 1) assert.ok(!unlocked(jobs[i + 1], scores, jobs));
    assert.equal(award(job, scores, 0, jobs).gain, 100);
    assert.equal(award(job, scores, 0, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 4, xp: 400, stars: 12 });
});
test('Computer systems animations and bilingual quizzes are complete in all views', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[1],
      prompts = new Set();
    for (const job of jobs) {
      const lesson = evolutionCourse(t)[job.id];
      assert.equal(lesson.steps.length, 4);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) assert.match(q.reason, /[අ-ෆ]/);
      }
      for (const [n, v, why] of lesson.demo) {
        if (t === si) assert.match(why, /[අ-ෆ]/);
        const q = lesson.steps[n];
        assert.equal(q.answer, v);
        if (q.dial) assert.ok(q.dial.min <= v && q.dial.max >= v && q.dial.start !== v);
        else assert.ok(q.choices[v]);
        for (let i = 0; i < 8; i++) {
          const frame = (p) => evolutionModel(job.id, n, v, (i * Math.PI) / 4, p);
          const f = frame(1);
          assert.notDeepEqual(frame(0).parts, f.parts, job.id + ' ' + n);
          if (q.marked)
            assert.deepEqual(
              f.pins.map((x) => x[2]),
              ['A', 'B', 'C'],
            );
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(evolutionView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
    }
    assert.equal(prompts.size, 20);
  }
});
test('Stored program and weighted cache timings agree with the handbook', () => {
  const c = evolutionCourse(en);
  assert.deepEqual(
    c.cpuTrace.steps.slice(1).map((q) => q.answer),
    [7 + 5, 32, 13],
  );
  assert.equal(c.memoryVault.steps[1].answer, (90 * 2 + 10 * 52) / 100);
});
