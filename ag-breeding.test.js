import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  breedingCourse,
  square,
  draws,
  expected,
  recessiveCount,
  varieties,
  drop,
} from './src/ag/breeding.js';
import { breedingModel, breedingCampus, breedingView } from './src/ag/breeding-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';

const en = (a) => a,
  si = (_, b) => b;
const course = breedingCourse(en);

test('AG 09 maps Grade 12 lessons 40 and 41 to the two guide pages', () => {
  assert.equal(subjectWorkshops('agriculture', en)[8].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => [j.grade, j.code, j.topic, j.page]),
    [
      [12, '40', '9.1', 43],
      [12, '41', '9.2–9.3', 44],
    ],
  );
  assert.equal(agUnits[8].last, 44);
  assert.ok(agCount >= 41);
});

test('Aa × Aa distinguishes expected frequencies from one sample of 40 draws', () => {
  assert.deepEqual(square, ['AA', 'Aa', 'Aa', 'aa']);
  assert.equal(expected, 10);
  assert.equal(draws.length, 40);
  assert.ok(draws.every((pair) => square.includes(pair)));
  assert.equal(recessiveCount(draws), 12);
  assert.deepEqual(
    course.alleleDraw.steps.map((q) => q.answer),
    [1, 3, 10, 2],
  );
});

test('The higher wet yield has the larger seasonal drop', () => {
  assert.deepEqual(varieties.map(drop), [3, 0.2]);
  assert.deepEqual(
    course.seasonYields.steps.map((q) => q.answer),
    [3, 0.2, 1, 1],
  );
  for (const [i, v] of varieties.entries())
    assert.equal(course.seasonYields.steps[i].dial.max, v.wet);
});

test('AG 09 opens sequentially and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  assert.equal(unlocked(jobs[1], scores, jobs), false);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 2, stars: 6, xp: 200 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 09 has bilingual demos, corrections and ten unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[8],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.equal(c.steps.length, 4);
      assert.deepEqual(
        c.demo,
        c.steps.map((q, i) => [i, q.answer, q.why]),
      );
      for (const q of c.steps) {
        if (q.dial) {
          const { min, max, step, start } = q.dial;
          assert.ok(q.answer >= min && q.answer <= max && q.answer !== start);
          assert.ok(Number.isInteger((q.answer - min) / step));
        } else assert.ok(q.choices[q.answer]);
        if (t === si) for (const s of [q.prompt, q.why]) assert.match(s, /[අ-ෆ]/);
      }
      const quiz = lab.questions(job);
      assert.equal(quiz.length, 5);
      for (const q of quiz) {
        assert.ok(q.type.endsWith(job.code));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const s of [q.prompt, q.reason]) assert.match(s, /[අ-ෆ]/);
        prompts.add(q.prompt);
      }
    }
    assert.equal(prompts.size, 10);
  }
});

function captions(f, t) {
  const labels = [];
  const ctx = {
    save() {},
    restore() {},
    scale() {},
    beginPath() {},
    roundRect() {},
    fill() {},
    fillText(value, x, y) {
      assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
      labels.push(value);
    },
  };
  f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
  return labels;
}

test('The hidden cell, 40-disc replay and plot labels match the model', () => {
  assert.ok(captions(breedingModel('alleleDraw', 0, 0), en).includes('?'));
  assert.deepEqual(captions(breedingModel('alleleDraw', 0, 1), en).slice(-4), square);
  for (let i = 0; i <= 40; i++) {
    const f = breedingModel('alleleDraw', 3, 2, 0, i / 40);
    const count = recessiveCount(draws.slice(0, i));
    assert.ok(captions(f, en).includes(i ? count + ' / ' + i : '–'));
    assert.equal(f.parts.filter((part) => part[6] === 'fff6dc').length, count);
  }
});

test('Both models animate with working labels and selection pins in all eight views', () => {
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins } = breedingCampus(angle);
    assert.equal(pins.length, 2);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => breedingModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          assert.equal(f.pins.length, course[id].steps[n].marked ? 2 : 0);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            if (id === 'seasonYields') assert.deepEqual(labels.slice(-2), ['A', 'B']);
            const { content } = breedingView(id, n, v, t, breedingCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});
