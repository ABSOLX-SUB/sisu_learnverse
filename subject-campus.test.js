import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from './src/subjects.js';
import { subjectWorkshops } from './src/sft/library.js';
import { exhibit, town } from './src/sft/campus.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
const sources = [...new Set(courses.map((c) => c.source))].filter(
  (id) => !['biosystems', 'engineering'].includes(id),
);
const en = (a) => a,
  si = (_, b) => b;
for (const source of sources) {
  test(
    source + ' has working bilingual stations, questions and independent sequential scores',
    () => {
      for (const t of [en, si]) {
        const labs = subjectWorkshops(source, t);
        const scores = {};
        assert.ok(labs.length >= 5);
        const jobs = labs.flatMap((l) => l.jobs);
        assert.equal(new Set(jobs.map((j) => j.id)).size, jobs.length);
        for (const group of labs) {
          assert.equal(group.name.split('~').length, 2);
          for (const [i, j] of group.jobs.entries()) {
            const lab = group.labFor?.(j) ?? group;
            const c = lab.course(t)[j.id];
            assert.ok(c.steps.length && c.demo.length);
            assert.ok(exhibit(lab, j, t).length);
            const set = lab.questions?.() ?? questions(allJobs.indexOf(j), t);
            assert.equal(set.length, 5);
            for (const q of set) {
              assert.ok(q.options.includes(q.answer) && q.reason && q.prompt);
              assert.equal(new Set(q.options).size, 3);
            }
            const next = group.jobs[i + 1];
            if (next) assert.equal(award(next, scores, 0, group.jobs), null);
            assert.ok(unlocked(j, scores, group.jobs));
            assert.equal(award(j, scores, 0, group.jobs).gain, 100);
            assert.equal(award(j, scores, 2, group.jobs).gain, 0);
          }
        }
        assert.equal(totals(scores, jobs).xp, jobs.length * 100);
      }
    },
  );
  test(source + ' map has one reachable landmark per workshop at every rotation', () => {
    const labs = subjectWorkshops(source, en);
    const exhibits = labs.map((w) => exhibit(w.labFor?.(w.jobs[0]) ?? w, w.jobs[0], en));
    for (let i = 0; i < 4; i++) {
      const { parts, pins } = town((i * Math.PI) / 2, exhibits);
      assert.equal(pins.length, labs.length);
      for (const [j, [x, y, label]] of pins.entries()) {
        assert.equal(label, String(j + 1));
        assert.ok(x > 40 && x < 800 && y > 40 && y < 600);
        for (const [a, b] of pins.slice(j + 1)) assert.ok(Math.hypot(a - x, b - y) > 78);
      }
      for (const part of parts)
        assert.ok(part.every((n, j) => (j === 6 ? typeof n === 'string' : Number.isFinite(n))));
    }
  });
}

test('a practical outside the active workshop cannot earn credit', () => {
  const [a, b] = subjectWorkshops('chemistry', en);
  const scores = Object.fromEntries(a.jobs.map((j) => [j.id, 3]));
  const other = b.jobs[0];
  assert.equal(unlocked(other, scores, a.jobs), false);
  assert.equal(award(other, scores, 0, a.jobs), null);
  assert.equal(scores[other.id], undefined);
});
