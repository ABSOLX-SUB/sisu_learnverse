import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import { catalog, questions } from './src/bst/mcq.js';
import { smartCourse, watering, readings, supply, ledDrop, limit } from './src/bst/smart-course.js';
import { smartModel } from './src/bst/smart-model.js';
import { smartView } from './src/bst/smart-view.js';
const english = (en) => en,
  sinhala = (en, si) => si;
const en = smartCourse(english),
  si = smartCourse(sinhala),
  jobs = inZone(11);
test('BT 11 follows Grade 13 practicals 07–09, remembers best attempts and unlocks in order', () => {
  assert.deepEqual(
    jobs.map((j) => [j.id, j.code, j.grade, j.page]),
    [
      [39, '07', 13, 94],
      [40, '08', 13, 95],
      [41, '09', 13, 96],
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
  assert.equal(xp(scores) - start, 300);
});
test('Bilingual smart farming activities have reachable answers, feedback and five linked MCQs', () => {
  for (const { id } of jobs) {
    const m = catalog.find((m) => m.entry.id === id && !m.station);
    for (const lang of [english, sinhala]) assert.equal(questions(m.id, lang).length, 5);
    assert.equal(en[id].demo.length, 3);
    for (const [n, q] of en[id].steps.entries()) {
      const other = si[id].steps[n];
      assert.equal(q.answer, other.answer);
      for (const key of ['prompt', 'why', 'label']) assert.match(other[key], /[\u0d80-\u0dff]/);
      if (q.tools) {
        assert.equal(q.answer, q.rows.length * q.tools.length);
        assert.deepEqual(q.rows, other.rows);
      } else if (q.dial) {
        const { min, max, step } = q.dial;
        assert.ok(q.answer >= min && q.answer <= max);
        const ticks = (q.answer - min) / step;
        assert.ok(Math.abs(ticks - Math.round(ticks)) < 1e-8);
      } else assert.ok(q.choices[q.answer] && other.choices[q.answer]);
    }
  }
});
test('Series and mixed readings obey the supply, branch current and resistor values', () => {
  assert.deepEqual(readings[39], [
    [9, 7],
    [7, 7],
    [2, 7],
  ]);
  const [a, b, c] = readings[40];
  assert.equal(a[0] + b[0], supply);
  assert.equal(b[0], ledDrop);
  assert.equal(c[0], b[0]);
  assert.equal(b[0] / 10, b[1]);
  assert.equal(a[1], b[1] + c[1]);
  assert.deepEqual(
    en[40].steps.slice(2, 4).map((q) => q.answer),
    [0.2, 6.8],
  );
  for (const id of [39, 40]) {
    for (let i = 0; i < 6; i++) {
      const value = readings[id][Math.floor(i / 2)][i % 2];
      const { content } = smartView(id, 4, i, english, en[id]);
      assert.ok(content.includes(value + (i % 2 ? ' mA' : ' V')));
      assert.match(content, i % 2 ? /Series/ : /Parallel/);
    }
  }
});
test('Sensor boundary controls the model and meter together throughout the motion', () => {
  assert.equal(limit, 750);
  assert.deepEqual([749, 750, 751].map(watering), [false, false, true]);
  for (const v of [730, 749, 750, 751, 770])
    for (const p of [0, 0.5, 1]) {
      const { content } = smartView(41, 4, v, english, en[41], p);
      const drops = smartModel(41, 4, v, 0, p).parts.filter((m) => m[6] === '20b6ee');
      assert.equal(drops.length, v > 750 ? 7 : 0);
      assert.match(content, v > 750 ? /HIGH/ : /LOW/);
    }
  assert.equal(en[41].steps[5].choices[en[41].steps[5].answer], '24%');
});
test('All smart farming poses are finite with separate touch targets across eight rotations', () => {
  for (const { id } of jobs)
    for (const [n, q] of en[id].steps.entries()) {
      const values = q.tools
        ? [-1, 0, 1, 2, 3, 4, 5]
        : q.dial
          ? [q.dial.min, q.answer, q.dial.max]
          : [q.marked ? -1 : 0, q.answer];
      for (const v of values)
        for (const p of [0, 0.5, 1]) {
          for (const [t, c] of [
            [english, en],
            [sinhala, si],
          ]) {
            const view = smartView(id, n, v, t, c[id], p);
            assert.doesNotMatch(view.content + view.title, /NaN|undefined/);
          }
          for (let k = 0; k < 8; k++) {
            const { parts, pins } = smartModel(id, n, v, (k * Math.PI) / 4, p);
            assert.ok(parts.length > 18);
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
