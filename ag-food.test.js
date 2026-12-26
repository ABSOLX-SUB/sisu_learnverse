import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import { jobs, foodCourse, grams, factors, energy, serving, prices } from './src/ag/food.js';
import { foodModel, foodCampus, foodView } from './src/ag/food-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';

const en = (a) => a,
  si = (_, b) => b;
const course = foodCourse(en);

test('AG 13 covers the three Grade 13 food and nutrition lessons', () => {
  assert.equal(subjectWorkshops('agriculture', en)[12].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.topic),
    ['13.1–13.2', '13.3–13.4', '13.5–13.7'],
  );
  jobs.forEach((j, i) => assert.deepEqual([j.grade, j.page, j.code], [13, 55 + i, String(52 + i)]));
  assert.equal(agUnits[12].last, 57);
  assert.ok(agCount >= 54);
});

test('Energy per gram, per serving and per pack agree with the label', () => {
  assert.deepEqual(grams, [30, 5, 4]);
  assert.deepEqual(factors, [4, 4, 9]);
  assert.deepEqual(energy, [120, 20, 36]);
  assert.equal(serving, 176);
  assert.deepEqual(
    course.servingEnergy.steps.map((q) => q.answer),
    [
      factors.indexOf(Math.max(...factors)),
      energy[2],
      energy.indexOf(Math.max(...energy)),
      serving,
      2 * serving,
    ],
  );
  assert.deepEqual(
    captions(foodModel('servingEnergy', 4, 352), en).filter((x) => x.endsWith(' kcal')),
    ['240 kcal', '40 kcal', '72 kcal'],
  );
});

test('Both apple pieces start pale and the untreated piece browns more', () => {
  // Count the two cut faces without counting the smaller flecks.
  const count = (p, colour) =>
    foodModel('appleBrowning', 2, 1, 0, p).parts.filter((a) => a[3] > 1 && a[6] === colour).length;
  assert.equal(count(0, 'fff6cf'), 2);
  assert.equal(count(0, 'c3803f'), 0);
  assert.equal(count(1, 'c3803f'), 1);
  assert.equal(course.appleBrowning.steps[3].answer, 0);
});

test('Package comparison uses the price difference and displays the net mass and batch', () => {
  assert.deepEqual(prices, [12, 20]);
  assert.equal(course.producePacks.steps[2].answer, prices[1] - prices[0]);
  const labels = captions(foodModel('producePacks', 4, 2), en);
  assert.ok(labels.includes('F17') && labels.includes('100 g'));
});

test('AG 13 opens sequentially and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  assert.equal(unlocked(jobs[1], scores, jobs), false);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 3, stars: 9, xp: 300 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 13 has bilingual demos, corrections and 15 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[12],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.equal(c.steps.length, 5);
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
    assert.equal(prompts.size, 15);
  }
});

function captions(f, t) {
  const labels = [];
  const ctx = {
    save() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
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

test('All three models animate with working labels and selection pins in all eight views', () => {
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = foodCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 3);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => foodModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          const q = course[id].steps[n];
          if (q.marked)
            assert.deepEqual(
              f.pins.map((a) => a[2]),
              q.choices.map((_, i) => 'ABC'[i]),
            );
          for (const [x, y] of f.pins) assert.ok(x > 30 && x < 810 && y > 150 && y < 610);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            const { content } = foodView(id, n, v, t, foodCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});
