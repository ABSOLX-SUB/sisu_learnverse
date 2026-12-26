import test from 'node:test';
import assert from 'node:assert/strict';
import { inZone, unlocked, award, xp } from './src/bst/course.js';
import { pumpCourse, emitters, lateral, lengthCm, head, catchTest } from './src/bst/pump-course.js';
import { pumpModel, isIntake } from './src/bst/pump-model.js';
import { pumpView } from './src/bst/pump-view.js';
import { catalog, questions } from './src/bst/mcq.js';
const english = (en) => en,
  sinhala = (en, si) => si;
const en = pumpCourse(english),
  si = pumpCourse(sinhala);
const jobs = inZone(9);
test('BT 09 follows the three pump practicals in order, with no replay farming', () => {
  assert.deepEqual(
    jobs.map((j) => j.id),
    [34, 35, 37],
  );
  assert.deepEqual(
    jobs.map((j) => j.page),
    [89, 90, 92],
  );
  assert.deepEqual(
    jobs.map((j) => j.grade),
    [13, 13, 13],
  );
  const scores = { 1: 3, 5: 2, 9: 1 },
    initial = xp(scores);
  for (const j of jobs) {
    if (j.id !== 37) assert.equal(award(scores, jobs.at(-1), 0), 0);
    assert.ok(unlocked(j, scores));
    assert.equal(award(scores, j, 1), 70);
    assert.equal(award(scores, j, 0), 30);
    assert.equal(award(scores, j, 2), 0);
  }
  assert.equal(xp(scores) - initial, 300);
  assert.equal(scores[36], undefined);
});
test('Bilingual pump lessons supply three illustrated demos, reachable steps and corrections', () => {
  for (const { id } of jobs) {
    assert.equal(en[id].demo.length, 3);
    for (const [i, q] of en[id].steps.entries()) {
      const other = si[id].steps[i];
      assert.equal(q.answer, other.answer);
      for (const key of ['label', 'prompt', 'why']) assert.match(other[key], /[\u0d80-\u0dff]/);
      if (q.dial) {
        const { min, max, step, start } = q.dial;
        for (const v of [start, q.answer]) {
          assert.ok(v >= min && v <= max);
          const ticks = (v - min) / step;
          assert.ok(Math.abs(Math.round(ticks) - ticks) < 1e-6);
        }
      } else assert.ok(q.choices[q.answer] && other.choices[q.answer]);
    }
  }
});
test('Model markers map to the same answer as the labelled options, without preselecting the answer', () => {
  for (const { id } of jobs)
    for (const [i, q] of en[id].steps.entries()) {
      if (!q.marked) continue;
      const model = pumpModel(id, i, -1);
      assert.deepEqual(
        model.pins.map((pin) => pin[2]),
        q.choices.map((s) => s[0]),
      );
      assert.notDeepEqual(model.parts, pumpModel(id, i, q.answer).parts);
    }
});
test('Head, lateral positions and water volumes follow the illustrated examples', () => {
  assert.equal(en[34].steps[4].answer, head.delivery + head.suction);
  assert.deepEqual(emitters, [45, 135, 225]);
  assert.equal(lengthCm, 270);
  assert.deepEqual(
    en[35].steps.slice(1).map((q) => q.answer),
    [emitters[0], emitters[2], lengthCm, lateral.count * lateral.rate],
  );
  assert.equal(en[37].steps[4].answer, (catchTest.ml * 60) / catchTest.seconds);
});
test('The sprayer alternates inlet and outlet and all replay steps move', () => {
  for (const p of [0.125, 0.375, 0.625, 0.875]) {
    const intake = p === 0.375 || p === 0.875;
    assert.equal(isIntake(p), intake);
    assert.match(pumpView(37, 1, 0, english, en[37], p).content, intake ? /Inlet/ : /Outlet/);
  }
  for (const [id, n] of [
    [34, 3],
    [35, 4],
    [37, 1],
    [37, 3],
  ]) {
    assert.ok(en[id].steps[n].replay);
    assert.notDeepEqual(pumpModel(id, n, 0, 0, 0.1).parts, pumpModel(id, n, 0, 0, 0.4).parts);
  }
});
test('Each pump practical links to five bilingual questions', () => {
  const linked = catalog.filter((m) => m.entry.zone === 9 && m.entry.id && !m.station);
  assert.deepEqual(
    linked.map((m) => m.entry.id),
    jobs.map((j) => j.id),
  );
  for (const m of linked)
    for (const lang of [english, sinhala]) assert.equal(questions(m.id, lang).length, 5);
});
test('Each pump pose has finite geometry, visible labels and bilingual readouts', () => {
  for (const { id } of jobs) {
    const c = en[id];
    const poses = [...c.demo];
    for (const [i, q] of c.steps.entries()) {
      for (const value of q.tools
        ? Array.from({ length: q.answer + 1 }, (_, k) => k - 1)
        : q.dial
          ? [q.dial.min, q.dial.max, q.answer]
          : [q.marked ? -1 : 0, q.answer])
        poses.push([i, value]);
    }
    for (const [n, v] of poses) {
      for (const t of [english, sinhala]) {
        const view = pumpView(id, n, v, t, t === english ? c : si[id]);
        assert.doesNotMatch(view.title + view.content, /undefined|NaN/);
      }
      for (const progress of [0, 0.5, 1])
        for (let k = 0; k < 8; k++) {
          const { parts, pins } = pumpModel(id, n, v, (k * Math.PI) / 4, progress);
          assert.ok(parts.length > 10);
          assert.ok(
            parts.every(
              (p) =>
                p.every((a, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(a) : Number.isFinite(a))) &&
                p.slice(3, 6).every((r) => r > 0),
            ),
            JSON.stringify({ id, n, v, progress }),
          );
          for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
        }
    }
  }
});
