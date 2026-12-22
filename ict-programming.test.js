import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, programmingCourse } from './src/ict/programming.js';
import {
  programmingModel,
  programmingView,
  programmingState,
  bubbleFrame,
} from './src/ict/programming-models.js';
import { codingLessons } from './src/ict/coding-lessons.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Each of the 16 stations opens its own Python file', () => {
  const files = codingLessons(en);
  const lab = subjectWorkshops('it', en, (page) => page)[8];
  assert.equal(files.length, 16);
  jobs.forEach((j, i) => {
    assert.equal(j.grade, 13);
    assert.equal(lab.tool.open(j.id), files[i].page);
    assert.ok(files[i].cases.length >= 3);
  });
});
test('Bubble sort includes stationary comparisons and fixes each suffix', () => {
  assert.deepEqual(bubbleFrame(0, 1).after, [2, 5, 4, 1]);
  assert.deepEqual(bubbleFrame(1, 1).after, [2, 4, 1, 5]);
  assert.equal(bubbleFrame(2, 0.1).swap, false);
  assert.deepEqual(bubbleFrame(2, 1).after, [2, 1, 4, 5]);
  assert.deepEqual(bubbleFrame(3, 1).after, [1, 2, 4, 5]);
  assert.equal(bubbleFrame(3, 1).comparison, 6);
});
test('Search stops at the first match and scans all four on a miss', () => {
  const c = programmingCourse(en).firstMatch;
  assert.deepEqual(
    c.steps.map((q, n) => {
      const s = programmingState('firstMatch', n, q.answer);
      return [s.visited, s.match];
    }),
    [
      [1, 0],
      [2, 1],
      [4, 3],
      [4, -1],
    ],
  );
});
test('Prediction mode conceals watch values and escapes Python operators', () => {
  const c = programmingCourse(en).passPlan;
  const view = (reveal) => programmingView('passPlan', 0, 14, en, c, 1, reveal).content;
  assert.match(view(false), /0 &lt;= m/);
  assert.doesNotMatch(view(false), /valid =/);
  assert.match(view(false), /marks = /);
  assert.match(programmingView('passPlan', 3, 0, en, c, 1, false).content, /if ___/);
  assert.doesNotMatch(programmingView('passPlan', 3, 0, en, c, 1, false).content, /not valid/);
  assert.match(view(true), /valid =/);
});
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = programmingCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value++
        ) {
          const f = programmingModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = programmingView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 09 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[8],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 16 }, (_, i) => i + 62),
    );
    for (const job of lab.jobs) {
      const lesson = programmingCourse(t)[job.id];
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
          const frame = (p) => programmingModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(programmingView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 80);
  }
});
test('Programming awards 1600 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 48, count: 16, xp: 1600 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});
