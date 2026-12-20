import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import { catalog, questions } from './src/bst/mcq.js';
import { farmCourse, crankRadius, rodLength, clearance, stroke } from './src/bst/farm-course.js';
import { farmModel, linkage, angleAt } from './src/bst/farm-model.js';
import { farmView } from './src/bst/farm-view.js';

const en = (a) => a,
  si = (a, b) => b;
const c = farmCourse(en)[36],
  other = farmCourse(si)[36];
test('BT 10 covers Grade 13 practical 03 and retains existing scores and revision links', () => {
  const jobs = inZone(10);
  assert.deepEqual(
    jobs.map((j) => [j.id, j.grade, j.code, j.page]),
    [[36, 13, '03', 91]],
  );
  const job = jobs[0],
    scores = { 35: 2, 37: 3 },
    prev = xp(scores);
  assert.ok(unlocked(job, scores));
  assert.equal(award(scores, job, 1), 70);
  assert.equal(award(scores, job, 0), 30);
  assert.equal(award(scores, job, 0), 0);
  assert.equal(xp(scores) - prev, 100);
  const practical = catalog.find((m) => m.entry.id === 36 && !m.station);
  for (const t of [en, si]) assert.equal(questions(practical.id, t).length, 5);
});
test('Slider crank geometry keeps both bearings connected through a revolution', () => {
  const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8);
  for (let angle = 0; angle <= 360; angle++) {
    const { x, y, wrist, depth, tilt } = linkage(angle);
    near(Math.hypot(x, y), crankRadius);
    near(rodLength * Math.sin(tilt), x);
    near(wrist - rodLength * Math.cos(tilt), y);
    assert.ok(depth >= clearance && depth <= clearance + stroke);
    near(depth, linkage(360 - angle).depth);
    if (angle > 0) assert.equal(depth > linkage(angle - 1).depth, angle <= 180);
  }
  assert.deepEqual(
    [0, 180, 360].map((a) => linkage(a).depth),
    [5, 65, 5],
  );
  assert.equal(c.steps[7].answer, linkage(180).depth - linkage(0).depth);
  assert.deepEqual(
    [0, 0.5, 1].map((p) => angleAt(4, 1, p)),
    [0, 180, 360],
  );
});
test('Both languages teach assembly in order with accessible controls and a correction per step', () => {
  assert.deepEqual(
    c.steps.map((q) => q.answer),
    [1, 2, 0, 2, 1, 0, 180, 60],
  );
  assert.equal(c.demo.length, 3);
  for (const [n, q] of c.steps.entries()) {
    const translated = other.steps[n];
    for (const k of ['label', 'prompt', 'why']) assert.match(translated[k], /[\u0d80-\u0dff]/);
    assert.equal(q.answer, translated.answer);
    if (q.marked) {
      const m = farmModel(36, n, -1);
      assert.deepEqual(
        m.pins.map((a) => a[2]),
        q.choices.map((s) => s[0]),
      );
      assert.notDeepEqual(m.parts, farmModel(36, n, q.answer).parts);
    }
    if (q.dial) {
      const { min, max, step } = q.dial;
      assert.ok(q.answer >= min && q.answer <= max && (q.answer - min) % step === 0);
    } else assert.ok(translated.choices[q.answer] && q.choices[q.answer]);
  }
});
test('All assembly, gauge and animation states render finite geometry and readings', () => {
  for (const [n, q] of c.steps.entries()) {
    const values = q.dial
      ? [q.dial.min, q.dial.start, q.dial.max, q.answer]
      : [q.marked ? -1 : 0, q.answer];
    for (const v of values)
      for (const p of [0, 0.25, 0.5, 0.75, 1]) {
        for (const t of [en, si]) {
          const view = farmView(36, n, v, t, t === en ? c : other, p);
          assert.doesNotMatch(view.title + view.content, /NaN|undefined/);
        }
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = farmModel(36, n, v, (k * Math.PI) / 4, p);
          assert.ok(parts.length > 20);
          for (const part of parts) {
            assert.ok(part.slice(3, 6).every((x) => x > 0));
            assert.ok(
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          }
          for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
        }
      }
  }
});
test('Gauge, dial and chart display the same crank positions at each endpoint', () => {
  for (const [n, deg, depth] of [
    [5, 0, 5],
    [6, 180, 65],
    [6, 360, 5],
  ]) {
    const { content } = farmView(36, n, deg, en, c);
    assert.ok(content.includes('>' + deg + '°<') && content.includes('>' + depth + ' mm<'));
  }
  assert.notDeepEqual(farmModel(36, 4, 1, 0, 0.25).parts, farmModel(36, 4, 1, 0, 0.75).parts);
});
