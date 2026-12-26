import assert from 'node:assert/strict';
import test from 'node:test';
import { fieldCourse, plots, samplePairs, masses, particleDensity } from './src/bst/soil-course.js';
import { fieldModel } from './src/bst/soil-model.js';
import { inZone, unlocked, award, xp } from './src/bst/course.js';

const en = fieldCourse((e) => e),
  si = fieldCourse((e, s) => s);
test('Soil & weather includes four practicals and a separate weather activity', () => {
  const list = inZone(1);
  assert.deepEqual(
    list.map((j) => j.id),
    [1, 2, 3, 4],
  );
  assert.deepEqual(
    en.map((j) => j.steps.length),
    [3, 3, 5, 7, 4],
  );
  const record = { 1: 1 };
  assert.ok(unlocked(list[1], record));
  assert.ok(!unlocked(list[2], record));
  assert.equal(award(record, list[2], 0), 0);
  for (const j of list) {
    assert.ok(unlocked(j, record));
    award(record, j, 0);
    assert.equal(award(record, j, 1), 0);
  }
  assert.equal(xp(record), 400);
});
test('Field readings, calibration, colour observations and density calculations match the guide tasks', () => {
  assert.equal(en[0].steps[1].answer, 12);
  assert.deepEqual(
    plots.filter((p) => p.ph >= 6 && p.ph <= 7 && p.ec < 2),
    [plots[en[1].steps[0].answer]],
  );
  assert.deepEqual(
    en[2].steps.slice(0, 4).map((q) => q.answer),
    [4, 7, 20, 100],
  );
  assert.deepEqual(
    en[3].steps.slice(0, 6).map((q) => q.answer),
    samplePairs.flat(),
  );
  assert.equal(new Set(samplePairs.flat()).size, 6);
  assert.deepEqual(particleDensity(masses), { soil: 54, displaced: 20, density: 2.7 });
  assert.deepEqual(particleDensity([20, 45, 85, 70]), { soil: 25, displaced: 10, density: 2.5 });
  assert.equal(en[4].steps.at(-1).answer, 2.7);
});
test('Both languages have equivalent reachable steps, explanations and lesson frames', () => {
  for (const [id, lesson] of en.entries()) {
    assert.equal(lesson.demo.length, 3);
    for (const [i, q] of lesson.steps.entries()) {
      const other = si[id].steps[i];
      assert.equal(other.answer, q.answer);
      assert.match(other.prompt, /[\u0d80-\u0dff]/);
      assert.ok(q.why && other.why);
      if (q.dial) {
        const { min, max, step } = q.dial;
        assert.ok(q.answer >= min && q.answer <= max);
        const ticks = (q.answer - min) / step;
        assert.ok(Math.abs(ticks - Math.round(ticks)) < 1e-6);
      } else {
        assert.ok(q.choices[q.answer] && other.choices[q.answer]);
        assert.equal(q.choices.length, other.choices.length);
      }
    }
  }
});
test('All bench poses have finite geometry and labels across camera rotations', () => {
  for (const [id, lesson] of en.entries()) {
    const poses = [
      ...lesson.demo,
      ...lesson.steps.flatMap((q, i) =>
        [q.answer, q.dial?.min ?? 0, q.dial?.max ?? 0].map((v) => [i, v]),
      ),
    ];
    for (const [i, v] of poses)
      for (let j = 0; j < 8; j++) {
        const { parts, pins } = fieldModel(id, i, v, (j * Math.PI) / 4, 0.5);
        assert.ok(parts.length > 10);
        for (const part of parts) {
          assert.ok(part.every((n, k) => (k === 6 ? /^[0-9a-f]{6}$/.test(n) : Number.isFinite(n))));
          assert.ok(part.slice(3, 6).every((n) => n > 0));
        }
        for (const [x, y, label] of pins) assert.ok(x > 0 && x < 840 && y > 0 && y < 640 && label);
      }
  }
});
