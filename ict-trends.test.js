import { codingLessons } from './src/ict/coding-lessons.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, trendCourse } from './src/ict/trends.js';
import { trendModel, trendView, audit, reserve, shortest } from './src/ict/trend-models.js';

import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = trendCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value += q.dial?.step ?? 1
        ) {
          const f = trendModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = trendView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 13 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[12],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 3 }, (_, i) => i + 93),
    );
    for (const job of lab.jobs) {
      const lesson = trendCourse(t)[job.id];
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
          const frame = (p) => trendModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(trendView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 15);
  }
});
test('New Trends awards 300 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, count: 3, xp: 300 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});

test('All three stations open the matching Python challenge with bilingual feedback and four cases', () => {
  const files = codingLessons(en, 13);
  const translated = codingLessons(si, 13);
  const lab = subjectWorkshops('it', en, (page) => page)[12];
  assert.deepEqual(
    files.map((l) => l.name),
    ['audit.py', 'reserve.py', 'trails.py'],
  );
  for (const [i, job] of jobs.entries()) {
    assert.equal(lab.tool.open(job.id), files[i].page);
    assert.equal(files[i].cases.length, 4);
    assert.deepEqual(files[i].cases, translated[i].cases);
    for (const field of ['title', 'goal', 'hint']) assert.match(translated[i][field], /[අ-ෆ]/);
  }
});

test('Opposite errors can yield identical accuracy on the same 100 cases', () => {
  assert.deepEqual(audit(0), { flags: 0, found: 0, missed: 5, extra: 0, accuracy: 95 });
  assert.deepEqual(audit(10), { flags: 10, found: 5, missed: 0, extra: 5, accuracy: 95 });
  for (let flags = 0; flags <= 20; flags++) {
    const { found, missed, extra, accuracy } = audit(flags);
    assert.equal(found + missed, 5);
    assert.equal(found + extra, flags);
    assert.equal(accuracy + extra + missed, 100);
  }
});
test('Bookings reserve free slots in order and skip all blocked hours', () => {
  for (const first of ['A', 'B'])
    for (let mask = 0; mask < 8; mask++) {
      const closed = [1, 2, 4].map((bit) => !!(bit & mask));
      const slots = reserve(first, closed);
      const order = first === 'A' ? ['A', 'B', '–'] : ['B', 'A', '–'];
      assert.deepEqual(
        slots,
        closed.map((blocked) => (blocked ? '×' : order.shift())),
      );
      assert.deepEqual(
        reserve(first, closed, 0),
        closed.map((c) => (c ? '×' : '–')),
      );
    }
});
test('Each shortest route gets a mark, including ties', () => {
  assert.deepEqual(shortest([25, 18, 22]), [false, true, false]);
  assert.deepEqual(shortest([16, 22, 16]), [true, false, true]);
  assert.deepEqual(shortest([20, 20, 20]), [true, true, true]);
});
