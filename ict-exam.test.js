import { codingLessons } from './src/ict/coding-lessons.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, examCourse } from './src/ict/exam.js';
import { examModel, examView } from './src/ict/exam-models.js';

import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = examCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value += q.dial?.step ?? 1
        ) {
          const f = examModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = examView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 15 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[14],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 4 }, (_, i) => i + 98),
    );
    for (const job of lab.jobs) {
      const lesson = examCourse(t)[job.id];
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
          const frame = (p) => examModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(examView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 20);
  }
});
test('Exam awards 400 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 12, count: 4, xp: 400 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});

test('All stations open the matching Python challenge with bilingual feedback and four cases', () => {
  const files = codingLessons(en, 15);
  const translated = codingLessons(si, 15);
  const lab = subjectWorkshops('it', en, (page) => page)[14];
  assert.deepEqual(
    files.map((l) => l.name),
    ['blocks.py', 'summary.py', 'loans.py', 'accept.py'],
  );
  for (const [i, job] of jobs.entries()) {
    assert.equal(lab.tool.open(job.id), files[i].page);
    assert.equal(files[i].cases.length, 4);
    assert.deepEqual(files[i].cases, translated[i].cases);
    for (const field of ['title', 'goal', 'hint']) assert.match(translated[i][field], /[අ-ෆ]/);
  }
});

import { scorePaper } from './src/ict/exam-paper.js';
import { sections } from './src/ict/exam.js';
test('Mark each part once and give no credit for unanswered parts', () => {
  assert.deepEqual(scorePaper({ 0: 0, 1: 2, 12: 1, 25: 0, 39: 0 }), {
    marks: [1, 0, 1, 1],
    total: 3,
  });
  assert.equal(scorePaper({}).total, 0);
  assert.equal(scorePaper(Array(40).fill(0)).total, 40);
  for (const { items } of sections) {
    assert.equal(items.length, 10);
    for (const [prompt, a, b, c, reason] of items) {
      for (const txt of [prompt, reason]) assert.match(txt, /~.*[අ-ෆ]/);
      for (const lang of [0, 1])
        assert.equal(new Set([a, b, c].map((s) => s.split('~')[lang] ?? s)).size, 3);
    }
  }
});
