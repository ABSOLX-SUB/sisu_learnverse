import { codingLessons } from './src/ict/coding-lessons.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, projectCourse } from './src/ict/project.js';
import { projectModel, projectView, evidence, replay } from './src/ict/project-models.js';

import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = projectCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value += q.dial?.step ?? 1
        ) {
          const f = projectModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = projectView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 14 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[13],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 2 }, (_, i) => i + 96),
    );
    for (const job of lab.jobs) {
      const lesson = projectCourse(t)[job.id];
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
          const frame = (p) => projectModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(projectView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 10);
  }
});
test('Project awards 200 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 6, count: 2, xp: 200 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});

test('Both stations open the matching Python challenge with bilingual feedback and four cases', () => {
  const files = codingLessons(en, 14);
  const translated = codingLessons(si, 14);
  const lab = subjectWorkshops('it', en, (page) => page)[13];
  assert.deepEqual(
    files.map((l) => l.name),
    ['project.py', 'evidence.py'],
  );
  for (const [i, job] of jobs.entries()) {
    assert.equal(lab.tool.open(job.id), files[i].page);
    assert.equal(files[i].cases.length, 4);
    assert.deepEqual(files[i].cases, translated[i].cases);
    for (const field of ['title', 'goal', 'hint']) assert.match(translated[i][field], /[අ-ෆ]/);
  }
});

test('Replaying the two builds exposes the lost seat and leaves each workshop independent', () => {
  const requests = [
    ['S1', 'W1'],
    ['S1', 'W1'],
    ['S2', 'W1'],
    ['S1', 'W2'],
    ['S3', 'W1'],
    ['S1', 'W1'],
  ];
  const messages = (guard) => replay(requests, 2, guard).map((r) => [r.result, r.left]);
  assert.deepEqual(messages(false), [
    ['OK', 1],
    ['OK', 0],
    ['FULL', 0],
    ['OK', 1],
    ['FULL', 0],
    ['FULL', 0],
  ]);
  assert.deepEqual(messages(true), [
    ['OK', 1],
    ['DUPLICATE', 1],
    ['OK', 0],
    ['OK', 1],
    ['FULL', 0],
    ['DUPLICATE', 0],
  ]);
});
test('One-seat presentation checks duplicate before capacity, without changing state on rejection', () => {
  const results = evidence();
  assert.deepEqual(
    results.map((r) => r.result),
    ['OK', 'DUPLICATE', 'FULL'],
  );
  for (const r of results) {
    assert.equal(r.left, 0);
    assert.equal(r.rows, 1);
    assert.ok(r.pass);
  }
});
test('Python project examples agree with the corrected simulation and report checks', () => {
  const [project, report] = codingLessons(en, 14);
  for (const [data, expected] of project.cases) {
    const values = data.split(' ');
    const pairs = Array.from({ length: values.length / 2 }, (_, i) =>
      values.slice(i * 2, i * 2 + 2),
    );
    assert.equal(
      replay(pairs, 2)
        .map((r) => r.result)
        .join('\n'),
      expected,
    );
  }
  for (const [data, expected] of report.cases) {
    const [a, b, c, d] = data.split(' ');
    assert.equal(a === b && c === d ? 'PASS' : 'FAIL', expected);
  }
});

test('Seat count alone hides the wrong response on the original one-seat build', () => {
  const before = evidence(false),
    after = evidence();
  assert.deepEqual(
    before.map((r) => r.pass),
    [true, false, true],
  );
  assert.equal(before[1].result, 'FULL');
  assert.equal(before[1].left, after[1].left);
  assert.equal(after[1].result, 'DUPLICATE');
});
