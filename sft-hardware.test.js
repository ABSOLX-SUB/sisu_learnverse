import test from 'node:test';
import assert from 'node:assert/strict';
import { index } from './src/sft/guide.js';
import { subjectWorkshops } from './src/sft/library.js';
import { hardwareCourse, jobs } from './src/sft/hardware.js';
import {
  hardwareCampus,
  hardwareModel,
  hardwareView,
  fileState,
} from './src/sft/hardware-models.js';
import { allJobs, award, totals, unlocked, workshops } from './src/sft/progress.js';
import { questions } from './src/sft/quiz.js';

const en = (a) => a,
  si = (_, b) => b;
test('SFT 21.1 links three stations to a single Grade 13 guide lesson', () => {
  assert.equal(index[20].first, 68);
  assert.equal(index[20].last, 68);
  assert.equal(subjectWorkshops('science', en)[20].jobs, jobs);
  assert.equal(workshops[20], jobs);
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['65A', '65B', '65C'],
  );
  assert.ok(jobs.every((j) => j.grade === 13 && j.page === 68 && j.topic === '21.1'));
  const scores = { cycleTimes: 3 };
  assert.equal(award(jobs[1], scores, 0), null);
  for (const j of jobs) {
    assert.equal(unlocked(j, scores), true);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 2).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 3, stars: 9, xp: 300 });
  assert.equal(scores.cycleTimes, 3);
});
test('the editor separates typed values from durable writes, discard restores the SSD copy', () => {
  assert.deepEqual(fileState(0, -1), [-1, -1]);
  assert.deepEqual(fileState(0, 42), [42, -1]);
  assert.deepEqual(fileState(1, 0), [42, -1]);
  assert.deepEqual(fileState(1, 1, 0), [42, -1]);
  assert.deepEqual(fileState(1, 1), [42, 42]);
  assert.deepEqual(fileState(2, -1), [42, 42]);
  for (let i = 0; i <= 99; i++) assert.deepEqual(fileState(2, i), [i, 42]);
  assert.deepEqual(fileState(3, 0), [57, 42]);
  assert.deepEqual(fileState(3, 2), [42, 42]);
});
test('hardware views have valid geometry and one pin per selectable part', () => {
  for (let a = 0; a < 8; a++) {
    const angle = (a * Math.PI) / 4;
    assert.equal(hardwareCampus(angle).pins.length, 3);
    for (const { id } of jobs) {
      const course = hardwareCourse(en)[id];
      for (const [n, v] of course.demo) {
        const q = course.steps[n];
        for (const p of [0, 0.5, 1]) {
          const frame = hardwareModel(id, n, v, angle, p);
          if (q.marked)
            assert.deepEqual(
              frame.pins.map((pin) => pin[2]),
              q.choices.map((label) => label[0]),
            );
          assert.ok(frame.pins.every(([x, y]) => x > 0 && x < 840 && y > 0 && y < 640));
          assert.ok(
            frame.parts.every((part) =>
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            ),
          );
          assert.doesNotMatch(hardwareView(id, n, v, en, course, p).content, /undefined|NaN|~/);
        }
        assert.notDeepEqual(
          hardwareModel(id, n, v, angle, 0).parts,
          hardwareModel(id, n, v, angle, 0.6).parts,
        );
      }
    }
  }
});
test('lesson 65 includes fifteen distinct MCQs and explanations in both languages', () => {
  for (const t of [en, si]) {
    const seen = new Set();
    for (const job of jobs) {
      const course = hardwareCourse(t)[job.id];
      assert.equal(course.demo.length, course.steps.length);
      for (const q of course.steps) {
        assert.ok(q.entry ? Number.isInteger(q.answer) : q.choices[q.answer]);
        assert.ok(q.why && q.prompt && !q.why.includes('~'));
      }
      for (const q of questions(allJobs.indexOf(job), t)) {
        assert.ok(q.options.includes(q.answer));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.type.includes(job.code));
        if (t === si) assert.ok(/[අ-ෆ]/.test(q.reason) && /[අ-ෆ]/.test(q.prompt));
        seen.add(q.prompt);
      }
    }
    assert.equal(seen.size, 15);
  }
});
