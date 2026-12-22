import test from 'node:test';
import assert from 'node:assert/strict';
import { courses } from './src/subjects.js';
import { outcomes } from './src/sft/outcomes.js';
import { campusLabel } from './src/sft/subject-paths.js';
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
            const set = lab.questions?.(j) ?? questions(allJobs.indexOf(j), t);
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

for (const [source, [number, id]] of Object.entries(outcomes)) {
  test(
    source + ' outcome ' + number + ' has reachable, animated settings and matching card totals',
    () => {
      for (const t of [en, si]) {
        const labs = subjectWorkshops(source, t);
        const lab = labs.find((l) => l.jobs.some((j) => j.id === id));
        assert.equal(lab.jobs[0].outcome, number);
        const count = labs.reduce((sum, l) => sum + l.jobs.length, 0);
        assert.equal(
          campusLabel(source, 'en'),
          labs.length + ' workshops · ' + count + ' practicals',
        );
        const course = lab.course(t)[id];
        assert.equal(course.steps.length, 3);
        assert.equal(new Set(lab.questions().map((q) => q.prompt)).size, 5);
        for (const [n, q] of course.steps.entries()) {
          const { min, max, start, step } = q.dial;
          assert.notEqual(start, q.answer);
          assert.ok(q.answer >= min && q.answer <= max && (q.answer - min) % step === 0);
          assert.ok(q.why && q.prompt);
          for (let value = min; value <= max; value += step) {
            const { content } = lab.view(id, n, value, t, course);
            assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
            for (const p of [0, 0.5, 1]) {
              const model = lab.model(id, n, value, Math.PI / 3, p);
              assert.ok(model.parts.length);
              for (const part of model.parts) {
                assert.ok(
                  part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
                );
              }
            }
          }
        }
      }
    },
  );
}
