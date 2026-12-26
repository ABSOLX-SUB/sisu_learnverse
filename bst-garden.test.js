import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import { catalog, questions } from './src/bst/mcq.js';
import { gardenCourse } from './src/bst/garden-course.js';
import { gardenModel } from './src/bst/garden-model.js';
import { gardenView } from './src/bst/garden-view.js';
const english = (en) => en,
  sinhala = (en, si) => si;
const en = gardenCourse(english),
  si = gardenCourse(sinhala),
  jobs = inZone(12);
test('BT 12 follows Grade 13 practicals 10–14, remembers best attempts and unlocks in order', () => {
  assert.deepEqual(
    jobs.map((j) => [j.id, j.code, j.grade, j.page]),
    [
      [42, '10', 13, 97],
      [43, '11', 13, 98],
      [44, '12', 13, 99],
      [45, '13', 13, 100],
      [46, '14', 13, 101],
    ],
  );
  const scores = { 36: 3 },
    start = xp(scores);
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores));
    if (jobs[i + 1]) {
      assert.equal(unlocked(jobs[i + 1], scores), false);
      assert.equal(award(scores, jobs[i + 1], 0), 0);
    }
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 0), 0);
  }
  assert.equal(xp(scores) - start, 500);
});
test('Bilingual landscaping activities have reachable answers, feedback and five linked MCQs', () => {
  for (const { id } of jobs) {
    const m = catalog.find((m) => m.entry.id === id && !m.station);
    for (const lang of [english, sinhala]) assert.equal(questions(m.id, lang).length, 5);
    assert.equal(en[id].demo.length, 3);
    for (const [n, q] of en[id].steps.entries()) {
      const other = si[id].steps[n];
      assert.equal(q.answer, other.answer);
      for (const key of ['prompt', 'why', 'label']) assert.match(other[key], /[\u0d80-\u0dff]/);
      if (q.dial) {
        const { min, max, step } = q.dial;
        assert.ok(q.answer >= min && q.answer <= max);
        const ticks = (q.answer - min) / step;
        assert.ok(Math.abs(ticks - Math.round(ticks)) < 1e-8);
      } else assert.ok(q.choices[q.answer] && other.choices[q.answer]);
    }
  }
});
test('Garden measurements match the example order, stem, site and bowl', () => {
  const answers = (id) => en[id].steps.filter((q) => q.dial).map((q) => q.answer);
  assert.deepEqual(answers(42), [6 / 2, (6 * 2) / 3]);
  assert.deepEqual(answers(43), [35 - 30, ((200 - 190) / 200) * 100]);
  assert.deepEqual(answers(44), [15 / 5]);
  assert.deepEqual(answers(45), [24 - 8]);
  assert.deepEqual(answers(46), [600 / 100]);
  for (const v of [1, 6, 8]) {
    const paving = gardenModel(46, 1, v).parts.filter((row) => row[6] === 'f4dcb2');
    assert.equal(paving.length, v);
    assert.ok(gardenView(46, 1, v, english, en[46]).content.includes(v + ' m'));
  }
  for (const v of [1, 3, 5])
    assert.equal(gardenModel(44, 3, v).parts.filter((row) => row[6] === 'c28647').length, v);
  for (const v of [0, 5, 10])
    assert.ok(gardenView(43, 2, v, english, en[43]).content.includes(35 - v + ' cm'));
});
test('All landscaping poses are finite with separate touch targets across eight rotations', () => {
  for (const { id } of jobs)
    for (const [n, q] of en[id].steps.entries()) {
      const values = q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer];
      for (const v of values)
        for (const p of [0, 0.5, 1]) {
          for (const [t, c] of [
            [english, en],
            [sinhala, si],
          ]) {
            const view = gardenView(id, n, v, t, c[id], p);
            assert.doesNotMatch(view.content + view.title, /NaN|undefined/);
          }
          for (let k = 0; k < 8; k++) {
            const { parts, pins } = gardenModel(id, n, v, (k * Math.PI) / 4, p);
            assert.ok(parts.length > 10);
            assert.ok(
              parts.every(
                (part) =>
                  part.slice(3, 6).every((a) => a > 0) &&
                  part.every((a, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(a) : Number.isFinite(a))),
              ),
            );
            if (q.marked)
              assert.deepEqual(
                pins.map((pin) => pin[2]),
                q.choices.map((s) => s[0]),
              );
            for (const [i, [x, y]] of pins.entries()) {
              assert.ok(x > 50 && x < 790 && y > 50 && y < 590);
              for (const [xx, yy] of pins.slice(i + 1)) assert.ok(Math.hypot(x - xx, y - yy) > 115);
            }
          }
        }
    }
});
