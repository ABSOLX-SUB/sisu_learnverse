import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, kineticsCourse } from './src/sft/kinetics.js';
import {
  tabletState,
  syringeState,
  pathState,
  kineticsExhibits,
  kineticsModel,
  kineticsView,
} from './src/sft/kinetics-models.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';
import { allJobs, unlocked, award, totals } from './src/sft/progress.js';
import { index } from './src/sft/guide.js';

const en = (a) => a,
  si = (_, b) => b;
test('Unit 12 covers lessons 36–37 with independent station progress', () => {
  const scores = { rope: 3, tiles: 2 };
  assert.equal(new Set(allJobs.map((j) => j.id)).size, allJobs.length);
  assert.equal(jobs.length, 3);
  assert.equal(index[11].last - index[11].first + 1, 2);
  for (const [i, j] of jobs.entries()) {
    assert.equal(j.code, ['36A', '36B', '37'][i]);
    assert.equal(j.page, index[11].first + Number(i === 2));
    assert.equal(j.grade, 12);
    assert.equal(j.topic, i === 2 ? '12.2' : '12.1');
    assert.equal(unlocked(j, scores), true);
    if (jobs[i + 1]) assert.equal(award(jobs[i + 1], scores, 0), null);
    assert.equal(award(j, scores, 1).gain, 70);
    assert.equal(award(j, scores, 0).gain, 30);
    assert.equal(award(j, scores, 3).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, xp: 300, count: 3 });
  assert.equal(totals(scores).xp, 470);
});
test('Kinetics map pins remain separated through all four rotations', () => {
  for (let r = 0; r < 4; r++) {
    const { pins } = campusModel((r * Math.PI) / 2, kineticsExhibits);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['1', '2', '3'],
    );
    for (const [i, [x, y]] of pins.entries()) {
      assert.ok(x > 45 && x < 795 && y > 45 && y < 595);
      for (const [a, b] of pins.slice(i + 1)) assert.ok(Math.hypot(a - x, b - y) > 114);
    }
  }
});
test('Both languages have 15 distinct practice questions and feedback for every step', () => {
  for (const t of [en, si]) {
    const prompts = new Set();
    function check(value) {
      assert.ok(value?.trim());
      assert.doesNotMatch(value, /^undefined$|NaN|~/);
      if (t === si) assert.match(value, /[\u0D80-\u0DFF]/);
    }
    for (const job of jobs) {
      const c = kineticsCourse(t)[job.id];
      assert.equal(c.steps.length, 5);
      assert.equal(c.demo.length, 3);
      check(c.intro);
      check(c.name);
      for (const s of [job.check.prompt, job.check.reason]) check(t(...s.split('~')));
      for (const option of job.check.options) {
        if (option.includes('~')) check(t(...option.split('~')));
        else assert.match(option, /^−?\d/);
      }
      for (const [n, q] of c.steps.entries()) {
        check(q.prompt);
        check(q.label);
        check(q.why);
        if (q.choices) assert.ok(q.choices[q.answer]);
        else {
          const { min, max, step, start } = q.dial;
          assert.ok(q.answer >= min && q.answer <= max && q.answer !== start);
          const k = (q.answer - min) / step;
          assert.ok(Math.abs(Math.round(k) - k) < 1e-6);
        }
        const view = kineticsView(job.id, n, q.answer, t, c);
        check(view.title);
        assert.doesNotMatch(view.content, /undefined|NaN|~/);
      }
      const qs = questions(allJobs.indexOf(job), t);
      assert.equal(qs.length, 5);
      for (const q of qs) {
        assert.ok(q.type.endsWith(job.code));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        check(q.prompt);
        check(q.reason);
        prompts.add(q.prompt);
      }
    }
    assert.equal(prompts.size, 15);
  }
});
test('Every model draws at dial bounds, on replay and at every rotation', () => {
  const course = kineticsCourse(en);
  for (const { id } of jobs)
    for (const [n, q] of course[id].steps.entries()) {
      for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [q.marked ? -1 : 0, q.answer])
        for (let r = 0; r < 8; r++)
          for (const p of [0, 0.5, 1]) {
            const { parts, pins } = kineticsModel(id, n, v, (r * Math.PI) / 4, p);
            assert.ok(parts.length > 10);
            for (const [x, y] of pins) assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
            for (const part of parts) {
              assert.ok(
                part.every((x, k) => (k === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              );
              assert.ok(part.slice(3, 6).every((x) => x > 0));
            }
          }
    }
});
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-9, a + ' ≠ ' + b);
test('Pieces fizz faster initially but both tablets yield the same volume', () => {
  for (let t = 0; t <= 40; t++) {
    const { whole, pieces } = tabletState(1, t);
    for (const cup of [whole, pieces]) {
      near(cup.volume + 60 * cup.remaining, 60);
      assert.ok(cup.rate >= 0 && cup.remaining >= 0 && cup.remaining <= 1);
    }
    assert.ok(pieces.volume >= whole.volume);
    assert.equal(whole.rate === 0, t >= 40);
    assert.equal(pieces.rate === 0, t >= 20);
  }
  near(tabletState(1, 0).pieces.rate, 2 * tabletState(1, 0).whole.rate);
  near(tabletState(1, 20).whole.volume, 45);
  near(tabletState(1, 20).pieces.volume, 60);
  near(tabletState(1, 40).whole.volume, 60);
});
test('Piston readings follow page 39 and match the trial slope only at 1.5 mL/s', () => {
  for (const [t, v] of [
    [0, 0],
    [5, 15],
    [10, 30],
    [15, 37.5],
    [20, 45],
  ])
    near(syringeState(0, t).volume, v);
  for (let i = 0; i <= 10; i++) {
    const s = syringeState(3, 1.5, i / 10);
    near(s.time, 10 + i);
    near(s.trial, s.volume);
  }
  near(syringeState(3, 3).trial, 60);
  near(syringeState(3, 3).volume, 45);
});
test('A catalyst lowers the activation energy but leaves both endpoint energies unchanged', () => {
  for (const [n, v] of [
    [0, 0],
    [1, 100],
    [2, 70],
  ]) {
    const start = pathState(n, v, 0),
      peak = pathState(n, v, 0.5),
      end = pathState(n, v);
    near(start.energyA, 40);
    near(start.energyB, 40);
    near(end.energyA, 10);
    near(end.energyB, 10);
    near(peak.energyA, n === 1 ? v : 110);
    near(peak.energyB, n === 2 ? v : 80);
    near(peak.ea, peak.energyA - 40);
    near(peak.eb, peak.energyB - 40);
    near(peak.deltaH, -30);
  }
  assert.ok(Math.abs(pathState(4, 0, 0.5).energyA - 90) < 0.0001);
  near(pathState(4, 0).energyA, 40);
  near(pathState(4, 0).energyB, 10);
});
test('Every demonstration changes the 3D geometry during playback', () => {
  const course = kineticsCourse(en);
  for (const { id } of jobs)
    for (const [n, v] of course[id].demo) {
      const model = (p) => kineticsModel(id, n, v, 0, p).parts;
      const mid = model(0.35);
      assert.notDeepEqual(model(0), mid);
      assert.notDeepEqual(mid, model(1));
    }
});
