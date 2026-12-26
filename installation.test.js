import test from 'node:test';
import assert from 'node:assert/strict';
import { installationJobs as jobs } from './src/et/installation.js';
import { installationLessons, installationDrawing } from './src/et/installation-lessons.js';
import { lights, model, sockets } from './src/et/installation-model.js';
import { status } from './src/et/installation-display.js';
import { workshopCorrection } from './src/et/feedback.js';
import { attempt, bank, best, canPlay, nextJob } from './src/et/workshop.js';

const en = (a) => a,
  si = (_, b) => b;
test('district 05 unlocks its three practicals then the energy skill and retains best stars', () => {
  const learner = {};
  assert.deepEqual(
    jobs.map((j) => j.id),
    [28, 29, 30, 76],
  );
  assert.equal(jobs.flatMap((j) => j.actions).length, 19);
  for (const [i, job] of jobs.entries()) {
    assert.equal(nextJob(learner, jobs), i);
    assert.ok(canPlay(learner, jobs, i));
    assert.ok(!canPlay(learner, jobs, i + 1));
    for (const a of job.actions) {
      assert.ok(attempt(a, [], a.target ?? 0));
      if (a.kind === 'dial') {
        assert.ok(a.target >= a.min && a.target <= a.max);
        const increments = Math.round((a.target - a.min) / a.step);
        const reading = Number((a.min + increments * a.step).toFixed(2));
        assert.ok(attempt(a, [], reading));
      }
      if (a.kind === 'tool') assert.equal(new Set(a.options).size, 3);
    }
    bank(learner, job, 3);
    bank(learner, job, 1);
    assert.equal(best(learner, job), 3);
  }
  assert.equal(nextJob(learner, jobs), -1);
});
test('independent rooms and two-way stairs respond to all four AB positions', () => {
  for (const value of [0, 1, 2, 3]) {
    assert.deepEqual(lights(28, value), [!!(value & 1), !!(value & 2)]);
    assert.deepEqual(lights(29, value), [value === 0 || value === 3]);
    for (const id of [28, 29]) {
      assert.equal(sockets(id).length, 2);
      for (const flip of [1, 2])
        assert.notDeepEqual(model(id, 0, [], value), model(id, 0, [], value ^ flip));
    }
  }
  for (const job of jobs.slice(0, 2)) {
    let start = 0;
    for (const a of job.actions.slice(0, 4)) {
      assert.equal(a.start, start);
      start = a.target;
      for (const [flip, label] of [
        [1, 'A'],
        [2, 'B'],
        [3, 'both'],
      ]) {
        const correction = workshopCorrection(a, a.target ^ flip, [], en);
        assert.ok(correction.retry.includes(label));
        assert.equal(correction.answer, 'A = ' + (a.target & 1) + ' · B = ' + (a.target >> 1));
      }
    }
    assert.doesNotMatch(status(job.id, 4, 0, en), /\?/);
  }
});
test('consumer unit fixes only tag 02 and LED comparison uses equal time', () => {
  assert.equal((status(30, 4, 0, en).match(/Outlet/g) || []).length, 3);
  assert.equal((status(30, 5, 0, en).match(/Outlet/g) || []).length, 2);
  const [, hours, kwh, saved] = jobs[3].actions;
  assert.equal(hours.target, 5 * 30);
  assert.equal(kwh.target, (60 * hours.target) / 1000);
  assert.equal(saved.target, ((60 - 9) * hours.target) / 1000);
  assert.match(status(76, 4, 0, en), /7\.65 kWh/);
});
test('installation diagrams, lessons and model states render in both languages', () => {
  for (const t of [en, si]) {
    const pages = installationLessons(t);
    assert.equal(pages.length, 4);
    for (const page of pages) {
      for (const [i, v] of page.views.entries()) {
        for (const field of [page.title, ...page.quiz, v.body, v.example])
          assert.match(field, t === en ? /[a-z]/ : /[඀-෿]/);
        assert.doesNotMatch(installationDrawing(page.kind, i, t), /NaN|undefined|Infinity/);
      }
    }
    for (const j of jobs)
      for (let s = 0; s <= j.actions.length; s++) {
        const v = j.actions[s]?.target ?? 0;
        assert.doesNotMatch(status(j.id, s, v, t), /NaN|undefined|Infinity/);
        const p = model(j.id, s, [], v);
        assert.ok(p.length > 40);
        for (const a of p) {
          assert.match(a[6], /^[\da-f]{6}$/);
          assert.ok(
            a.every((n, i) => i === 6 || Number.isFinite(n)) && a.slice(3, 6).every((n) => n > 0),
          );
        }
      }
  }
});
