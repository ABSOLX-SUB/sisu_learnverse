import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, databaseCourse } from './src/ict/database.js';
import {
  databaseState,
  databaseModel,
  databaseView,
  groupBookings,
} from './src/ict/database-models.js';
import { examples } from './src/ict/database-sql.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Grade 13 practicals and SQL starters cover pages 54 through 61', () => {
  assert.equal(jobs.length, 8);
  for (const job of jobs) {
    assert.equal(job.grade, 13);
    assert.equal(job.zone, 7);
    assert.equal(examples[job.id].length, 2);
    assert.match(examples[job.id][1], /SELECT/);
  }
});
test('One edit reveals conflicting names and one student row can be referenced twice', () => {
  assert.deepEqual(databaseState('flatRepair', 1, 2).names, ['Amali', 'Ama']);
  const s = databaseState('flatRepair', 3, 2);
  assert.equal(s.rows, 2);
  assert.equal(s.split, true);
});
test('Entity links match the bridge and independent candidate keys differ from the composite key', () => {
  assert.deepEqual(
    databaseState('enrolGraph', 1, 2).active,
    databaseState('enrolBridge', 0, 14).active,
  );
  assert.deepEqual(databaseState('keyFinder', 0, 5).keys, [true, false, true]);
  assert.deepEqual(databaseState('enrolBridge', 1, 6).key, [true, true, false]);
});
test('A filtered update changes only workshop 10. A missing filter decrements both', () => {
  assert.deepEqual(databaseState('seatQuery', 2, 2).rows, [
    [10, 11],
    [20, 8],
  ]);
  assert.deepEqual(databaseState('seatQuery', 3, 2).rows, [
    [10, 11],
    [20, 7],
  ]);
  assert.equal(databaseState('seatQuery', 1, 5).conflict, true);
});
test('LEFT JOIN preserves a nonparticipant, and COUNT(wid) skips the unmatched NULL', () => {
  assert.deepEqual(groupBookings(true), [2, 1, 0]);
  assert.deepEqual(groupBookings(false), [2, 1, null]);
  assert.deepEqual(groupBookings(true, []), [0, 0, 0]);
  assert.deepEqual(databaseState('joinCounts', 1, 4).preview, [1, 1, 2, 3]);
  assert.deepEqual(databaseState('joinCounts', 3, 4).visible, [true, false, false]);
});
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = databaseCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value++
        ) {
          const f = databaseModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = databaseView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 08 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[7],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 8 }, (_, i) => i + 54),
    );
    for (const job of lab.jobs) {
      const lesson = databaseCourse(t)[job.id];
      assert.equal(lesson.steps.length, 4);
      for (const [n, v, why] of lesson.demo) {
        const q = lesson.steps[n];
        if (t === si) for (const text of [q.prompt, why]) assert.match(text, /[අ-ෆ]/);
        if (q.dial) {
          const { min, max, start, step } = q.dial;
          assert.ok(v !== start && v >= min && v <= max && (v - min) % step === 0);
          if (q.bitLabels) assert.equal(max - min + 1, 2 ** q.bitLabels.length);
        } else assert.ok(q.choices[v]);
        for (let i = 0; i < 8; i++) {
          const frame = (p) => databaseModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(databaseView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 40);
  }
});
test('Database Management awards 800 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 24, count: 8, xp: 800 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});
