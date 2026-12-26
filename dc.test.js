import test from 'node:test';
import assert from 'node:assert/strict';
import { dcJobs } from './src/et/dc.js';
import { circuits, circuitDrawing } from './src/et/dc-lessons.js';
import { model, reading, caption, sockets } from './src/et/dc-model.js';
import { attempt, canPlay, bank, best } from './src/et/workshop.js';

const en = (a) => a,
  si = (_, b) => b;
test('district 03 has five practical jobs then a separate exam with 18 stars', () => {
  assert.deepEqual(
    dcJobs.map((j) => j.id),
    [16, 17, 18, 19, 20, 82],
  );
  const learner = {};
  for (const [index, job] of dcJobs.entries()) {
    assert.equal(canPlay(learner, dcJobs, index), true);
    assert.equal(canPlay(learner, dcJobs, index + 1), false);
    assert.match(job.theorySi, /[඀-෿]/);
    assert.match(job.example.split(' / ')[1], /[඀-෿]/);
    assert.equal(job.actions.length, 4);
    for (const [s, a] of job.actions.entries()) {
      assert.match(a.prompt.split(' / ')[1], /[඀-෿]/);
      if (a.kind === 'place') {
        assert.equal(sockets(job.id).length, a.count);
        assert.equal(attempt(a, [1], 0), true);
        assert.notDeepEqual(model(job.id, s, [], 0), model(job.id, s, [1], 0));
      }
      if (a.kind === 'dial') {
        assert.notEqual(a.start ?? a.min, a.target);
        assert.ok(a.target >= a.min && a.target <= a.max);
        const steps = (a.target - a.min) / a.step;
        assert.ok(Math.abs(steps - Math.round(steps)) < 1e-8);
      }
      assert.ok(attempt(a, [], a.target ?? 0));
    }
    bank(learner, job, 3);
    bank(learner, job, 1);
    assert.equal(best(learner, job), 3);
  }
  assert.equal(
    dcJobs.reduce((sum, j) => sum + best(learner, j), 0),
    18,
  );
});

test('all DC poses give valid Godot and Lite geometry and readable instrument outputs', () => {
  for (const { id, actions } of dcJobs) {
    assert.notDeepEqual(model(id, 0, [], 0), model(id, 4, [], 0));
    for (let s = 0; s <= actions.length; s++) {
      const a = actions[s];
      for (const v of a?.kind === 'dial' ? [a.min, a.target, a.max] : [0]) {
        for (const p of model(id, s, [], v)) {
          assert.ok(p.slice(0, 6).every(Number.isFinite));
          assert.ok(p.slice(3, 6).every((n) => n > 0));
          assert.match(p[6], /^[a-f0-9]{6}$/);
          assert.ok(p.slice(7).every(Number.isFinite));
        }
        for (const t of [en, si]) assert.doesNotMatch(caption(id, s, v, t), /undefined|NaN|Infinity/);
      }
    }
  }
});

test('meter, polarity, lamp and LED readings agree with their worked examples', () => {
  assert.deepEqual(
    [0, 1, 2, 3, 4].map((s) => reading(16, s, [0, 3, 0, 0, 0][s]).volts),
    [0, 3, 3, 0, -3],
  );
  assert.equal(reading(17, 3, 0).ohms, 4700);
  assert.equal(reading(18, 1, 300).current, 10);
  assert.equal(reading(18, 1, 600).current, 5);
  assert.deepEqual(reading(20, 0, 0), { high: 4, low: 8, shunt: null });
  for (let r = 4; r <= 24; r += 2) {
    const { high, low } = reading(20, 2, r);
    assert.ok(Math.abs(high / 6 - low / 12 - low / r) < 1e-9);
    assert.equal(high + low, 12);
    assert.equal(high === low, r === 12);
  }
});
test('scanning the probes distinguishes an open circuit from a bypass', () => {
  for (const [id, volts, current] of [
    [19, [0, 0, 6, 0], 0],
    [82, [2, 0, 2, 2], 20],
  ]) {
    volts.forEach((v, i) =>
      assert.equal(
        caption(id, 1, i + 1, en),
        'R' + (i + 1) + '   ·   ' + v + ' V   ·   ' + current + ' mA',
      ),
    );
    assert.deepEqual(reading(id, 3, 0).drops, [1.5, 1.5, 1.5, 1.5]);
  }
});
test('DC lessons include bilingual views, diagrams and checks', () => {
  for (const t of [en, si])
    for (const page of circuits(t)) {
      assert.equal(page.quiz.length, 2);
      assert.equal(page.views.length, 3);
      for (const [i, v] of page.views.entries()) {
        for (const value of [page.title, ...page.quiz, v.label, v.body, v.example])
          assert.match(value, t === si ? /[඀-෿]/ : /[a-z]/i);
        const drawing = circuitDrawing(page.kind, i);
        assert.match(drawing, /<text/);
        assert.equal(drawing.includes('thFlow'), page.kind === 'motor' ? i !== 0 : i !== 1);
      }
    }
});
