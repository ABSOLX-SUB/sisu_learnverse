import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import { jobs, soillessCourse, applied, drainage, retained } from './src/ag/soilless.js';
import { soillessModel, soillessCampus, soillessView } from './src/ag/soilless-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';

const en = (a) => a,
  si = (_, b) => b;
const course = soillessCourse(en);

test('AG 11 maps Grade 12 lessons 43 and 44 to the two guide pages', () => {
  assert.equal(subjectWorkshops('agriculture', en)[10].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => [j.grade, j.code, j.topic, j.page]),
    [
      [12, '43', '11.1–11.2', 46],
      [12, '44', '11.3', 47],
    ],
  );
  assert.equal(agUnits[10].last, 47);
  assert.ok(agCount >= 44);
});

test('The loop starts at the pump and returns to the tank. Stopping it removes the film', () => {
  assert.deepEqual(
    course.nutrientLoop.steps.map((q) => q.answer),
    [1, 0, 2, 0, 1],
  );
  const loop = (n, v) => captions(soillessModel('nutrientLoop', n, v), en);
  assert.ok(loop(0, -1).includes('Off'));
  assert.ok(loop(0, 1).includes('Thin film'));
  assert.ok(loop(2, 2).includes('No flow'));
  assert.ok(loop(3, 0).includes('EC · pH'));
});

test('The amount draining out and the estimate held in each medium balance', () => {
  assert.deepEqual(
    course.drainageTrial.steps.map((q) => q.answer),
    [200, 1, 120, 60, 1],
  );
  for (const [i, volume] of drainage.entries()) assert.equal(volume + retained[i], applied);
  const show = (n, v) => captions(soillessModel('drainageTrial', n, v), en);
  assert.deepEqual(
    show(1, 1).filter((s) => s.endsWith('mL')),
    ['200 mL', '80 mL', '140 mL'],
  );
  assert.deepEqual(
    show(4, 1).filter((s) => s.endsWith('mL')),
    ['200 mL', '120 mL', '60 mL'],
  );
  assert.ok(!show(2, 0).includes('120 mL'));
});

test('AG 11 opens sequentially and retains the best score', () => {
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

test('AG 11 has bilingual demos, corrections and ten unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[10],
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
    assert.equal(prompts.size, 10);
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

test('Both models animate with working labels and selection pins in all eight views', () => {
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = soillessCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 2);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => soillessModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          assert.equal(
            f.pins.length,
            course[id].steps[n].marked ? (id === 'nutrientLoop' ? 3 : 2) : 0,
          );
          for (const [x, y] of f.pins) assert.ok(x > 30 && x < 810 && y > 150 && y < 610);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            if (!f.pins.length)
              assert.deepEqual(labels.slice(-2), id === 'nutrientLoop' ? ['EC', 'pH'] : ['A', 'B']);

            const { content } = soillessView(id, n, v, t, soillessCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});
