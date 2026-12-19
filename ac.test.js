import test from 'node:test';
import assert from 'node:assert/strict';
import { acJobs } from './src/et/ac.js';
import { acLessons, lessonDisplay } from './src/et/ac-lessons.js';
import { model } from './src/et/ac-model.js';
import { experiment, sample, screen, pick, rmsValue, reactance } from './src/et/ac-display.js';
import { attempt, canPlay, bank, best } from './src/et/workshop.js';

const en = (a) => a,
  si = (_, b) => b;
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8);
test('seven AC practicals unlock in handbook order with 21 stars', () => {
  const learner = {};
  assert.deepEqual(
    acJobs.map((x) => x.id),
    [21, 22, 23, 24, 25, 26, 27],
  );
  for (const [i, job] of acJobs.entries()) {
    assert.ok(canPlay(learner, acJobs, i));
    assert.equal(job.actions.length, 4);
    for (const a of job.actions) {
      assert.match(a.prompt.split(' / ')[1], /[඀-෿]/);
      assert.match(a.hint.split(' / ')[1], /[඀-෿]/);
      assert.equal(attempt(a, [], a.kind === 'dial' ? (a.start ?? a.min) : 1), false);
      assert.equal(canPlay(learner, acJobs, i + 1), false);
      assert.ok(attempt(a, [], a.target ?? 0));
      if (a.kind === 'dial') {
        assert.ok(a.min <= a.target && a.target <= a.max);
        const n = (a.target - a.min) / a.step;
        near(n, Math.round(n));
      }
    }
    bank(learner, job, 3);
    bank(learner, job, 1);
  }
  assert.equal(
    acJobs.reduce((sum, j) => sum + best(learner, j), 0),
    21,
  );
});
test('the voltage, time and RMS scales agree with the cursor and generator', () => {
  const s = experiment(21, 0, 8);
  near(sample(s, 0.25).volts, 4);
  near(sample(s, 0.75).volts, -4);
  near(pick(s, 128, 80), 8);
  near(pick(s, 256, 184), 8);
  near(pick(experiment(21, 2, 0), 320, 132), s.period);
  near(1000 / s.period, 1000);
  assert.equal(rmsValue(8).toFixed(2), '2.83');
  assert.equal(rmsValue(12).toFixed(2), '4.24');
  assert.equal(((100 * 0.04) / 4.24).toFixed(2), '0.94');
});
test('phase markers coincide with rising crossings at the right angle', () => {
  for (const [id, step, phase, gap] of [
    [24, 1, 90, 0.25],
    [25, 1, -90, 0.25],
    [24, 3, 90, 0.125],
    [25, 3, -72, 0.2],
  ]) {
    const s = experiment(id, step, 0);
    assert.equal(s.phase, phase);
    near(s.b - s.a, gap);
    near((360 * gap) / s.period, Math.abs(phase));
    const channels = phase > 0 ? ['current', 'volts'] : ['volts', 'current'];
    for (const [i, ms] of [s.a, s.b].entries()) {
      near(sample(s, ms)[channels[i]], 0);
      assert.ok(sample(s, ms + 0.001)[channels[i]] > 0);
    }
    if (step === 1) near(pick(s, 64 + 256 * s.b, 132), gap);
  }
  near(sample(experiment(23, 2, 0), 0.5).current, -1);
  near(sample(experiment(23, 3, 1000), 0.25).current, 1);
});
test('LCR trends and RC vector addition use the measured values', () => {
  const a = reactance(1),
    b = reactance(2);
  assert.equal(Math.round(a.xl), 63);
  assert.equal(Math.round(a.xc), 159);
  near(a.xl * 2, b.xl);
  near(a.xc / 2, b.xc);
  const s = experiment(27, 3, 5);
  near(s.source, 5);
  near(pick(s, 156, 162), s.source);
  near(pick(experiment(27, 1, 0), 156, 162), 4);
});
test('all AC instrument poses and bilingual lesson diagrams have valid values', () => {
  for (const job of acJobs) {
    assert.match(job.example.split(' / ')[1], /[඀-෿]/);
    assert.match(job.theorySi, /[඀-෿]/);
    for (let s = 0; s <= 4; s++) {
      const a = job.actions[s];
      for (const v of a?.kind === 'dial' ? [a.min, a.target, a.max] : [0]) {
        assert.doesNotMatch(screen(experiment(job.id, s, v)), /NaN|Infinity|undefined/);
        for (const part of model(job.id, s, [], v)) {
          assert.ok(part.slice(0, 6).every(Number.isFinite));
          assert.ok(part.slice(3, 6).every((n) => n > 0));
          assert.match(part[6], /^[a-f0-9]{6}$/);
          assert.ok(part.slice(7).every(Number.isFinite));
        }
      }
    }
  }
  for (const t of [si, en])
    for (const page of acLessons(t)) {
      assert.equal(page.views.length, 3);
      for (const view of page.views) {
        for (const value of [page.title, ...page.quiz, view.body, view.example])
          assert.match(value, t === si ? /[඀-෿]/ : /[a-z]/i);
        assert.doesNotMatch(lessonDisplay(view, t), /NaN|Infinity|undefined/);
      }
    }
});
