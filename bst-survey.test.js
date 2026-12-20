import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import {
  sights,
  distance,
  chain,
  plotArea,
  book,
  levelBook,
  surveyCourse,
} from './src/bst/survey-course.js';
import { surveyModel, offsetGuide } from './src/bst/survey-model.js';
import { surveyView, fieldNotes } from './src/bst/survey-view.js';
const english = (en) => en,
  sinhala = (en, si) => si;
const en = surveyCourse(english),
  si = surveyCourse(sinhala);
test('Land surveying has its own unlock sequence, best scores and 300 XP cap', () => {
  const list = inZone(2);
  assert.deepEqual(
    list.map((j) => j.id),
    [5, 6, 7],
  );
  assert.deepEqual(
    list.map((j) => j.page),
    [59, 60, 61],
  );
  const scores = { 1: 2 },
    initial = xp(scores);
  assert.equal(award(scores, list[1], 0), 0);
  for (const j of list) {
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 1), 0);
  }
  assert.equal(xp(scores) - initial, 300);
  assert.equal(scores[1], 2);
});
test('Outer wires give distance and middle wires give the positive gradient from A to B', () => {
  for (const { upper, middle, lower } of sights) assert.equal(upper + lower, 2 * middle);
  const [a, b] = sights;
  assert.equal(distance(a), 10);
  assert.equal(distance(b), 12);
  const steps = en[5].steps;
  assert.equal(steps[3].answer, 22);
  assert.equal(steps[5].answer, 5);
  assert.match(steps[4].choices[steps[4].answer], /Rises 1.10/);
});
test('Both perpendicular offsets are unique minima and the area includes each piece once', () => {
  for (const [i, target] of [chain.e, chain.d].entries()) {
    const step = en[6].steps[i + 1];
    assert.equal(step.answer, target);
    for (let peg = 0; peg <= 14; peg++) {
      const { angle, length } = offsetGuide(target, peg);
      assert.equal(angle === 90, peg === target);
      assert.equal(length === 4, peg === target);
    }
  }
  assert.equal(plotArea(chain).toFixed(2), '94.28');
  assert.equal(plotArea({ leg: 10, e: 2, d: 8, offset: 0 }), 50);
  const total = en[6].steps.at(-1);
  assert.equal(total.choices[total.answer], '94.28 m²');
});
test('Level book checks rise and fall without revealing future answers', () => {
  const [a, x, b] = book;
  assert.deepEqual(
    book.map((r) => r.rl),
    [10000, 10070, 9940],
  );
  assert.equal(b.rl - a.rl, x.change + b.change);
  assert.equal(b.rl - a.rl, a.reading - b.reading);
  assert.equal(levelBook([{ reading: 60 }, { reading: 60 }], 8000)[1].rl, 8000);
  assert.doesNotMatch(fieldNotes(english, 3), /100\.70|99\.40/);
  assert.match(fieldNotes(english, 4), /100\.70/);
  assert.doesNotMatch(fieldNotes(english, 5), /99\.40/);
  assert.match(fieldNotes(english, 6), /99\.40/);
});
test('English and Sinhala field demos and practicals have matching, reachable answers', () => {
  for (const { id } of inZone(2)) {
    assert.equal(en[id].demo.length, 3);
    assert.match(si[id].name, /[\u0d80-\u0dff]/);
    for (const [i, q] of en[id].steps.entries()) {
      const other = si[id].steps[i];
      assert.equal(other.answer, q.answer);
      for (const str of [other.prompt, other.why]) assert.match(str, /[\u0d80-\u0dff]/);
      if (q.dial) {
        const { min, max, start, step } = q.dial;
        for (const v of [start, q.answer]) {
          assert.ok(v >= min && v <= max);
          const ticks = (v - min) / step;
          assert.ok(Math.abs(ticks - Math.round(ticks)) < 1e-6);
        }
      } else assert.ok(q.choices[q.answer] && other.choices[q.answer]);
    }
  }
});
test('Every field pose has finite model geometry, visible pins and readable measurements', () => {
  for (const { id } of inZone(2)) {
    const poses = [
      ...en[id].demo,
      ...en[id].steps.flatMap((q, i) =>
        [q.answer, q.dial?.min ?? 0, q.dial?.max ?? 0].map((v) => [i, v]),
      ),
    ];
    for (const [n, v] of poses)
      for (const progress of [0, 0.5, 1]) {
        for (const t of [english, sinhala]) {
          const { title, content } = surveyView(id, n, v, t, progress);
          assert.doesNotMatch(title + content, /undefined|NaN/);
        }
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = surveyModel(id, n, v, (k * Math.PI) / 4, progress);
          assert.equal(pins.length, id === 6 ? 5 : 3);
          for (const [x, y] of pins)
            assert.ok(x > 18 && x < 822 && y > 18 && y < 622, id + ' ' + x + ' ' + y);
          assert.ok(
            parts.every(
              (p) =>
                p.every((val, i) =>
                  i === 6 ? /^[a-f0-9]{6}$/i.test(val) : Number.isFinite(val),
                ) && p.slice(3, 6).every((v) => v > 0),
            ),
          );
        }
      }
  }
});
