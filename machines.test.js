import test from 'node:test';
import assert from 'node:assert/strict';
import { machineJobs as jobs, speed, rotation, orders, resistance, loads } from './src/et/machines.js';
import { model, sockets } from './src/et/machines-model.js';
import { machineLessons } from './src/et/machines-lessons.js';
import { machinePanel } from './src/et/machines-display.js';
import { attempt, bank, best, earned, canPlay, nextJob } from './src/et/workshop.js';
import { workshopCorrection } from './src/et/feedback.js';

const en = (x) => x,
  si = (_, x) => x;
test('district 07 unlocks seven handbook jobs in page order and preserves best stars', () => {
  const player = {};
  assert.deepEqual(
    jobs.map((m) => m.page),
    [43, 44, 45, 46, 47, 48, 49],
  );
  for (const [i, job] of jobs.entries()) {
    assert.equal(nextJob(player, jobs), i);
    assert.ok(canPlay(player, jobs, i));
    assert.ok(!canPlay(player, jobs, i + 1));
    assert.equal(job.actions.length, 4);
    for (const a of job.actions) {
      assert.ok(a.prompt.includes(' / ') && a.hint.includes(' / '));
      if (a.kind === 'dial') {
        const n = Math.round((a.target - a.min) / a.step);
        assert.ok(n >= 0 && a.target <= a.max && attempt(a, [], +(a.min + a.step * n).toFixed(2)));
      }
    }
    bank(player, job, earned(0));
    bank(player, job, earned(4));
  }
  assert.equal(nextJob(player, jobs), -1);
  assert.equal(
    jobs.reduce((sum, j) => sum + best(player, j), 0),
    21,
  );
});
test('tester shows only measured pairs, with no credit for repeat readings', () => {
  const a = jobs[0].actions[0];
  const done = [];
  for (const [i, r] of resistance.entries()) {
    assert.ok(attempt(a, done, i));
    done.push(i);
    assert.ok(!attempt(a, done, i));
    assert.ok(machinePanel(36, 0, 0, done, en, true).includes(r ? r + ' Ω' : 'Open'));
  }
  assert.doesNotMatch(machinePanel(36, 0, 0, [], en, true), /Ω|Open/);
  assert.match(machinePanel(36, 0, 0, [0], en, true), /8 Ω/);
  assert.doesNotMatch(machinePanel(36, 0, 0, [0], en, true), /19 Ω/);
});
test('polarity signs on motor controls, direction and guided retries agree', () => {
  assert.deepEqual([0, 1, 2, 3].map(rotation), [1, -1, -1, 1]);
  for (const j of [jobs[1], jobs[5]])
    for (const [s, a] of j.actions.entries()) {
      if (!a.labels) continue;
      assert.equal(sockets(j.id).length, a.labels.length);
      for (const v of [0, 1, 2, 3]) {
        assert.equal(attempt(a, [], v), v === a.target);
        const correction = workshopCorrection(a, v, [], en);
        assert.equal(
          correction.answer,
          a.labels.map((l, i) => l + ' = ' + (a.target & (1 << i) ? '−' : '+')).join(' · '),
        );
        assert.match(
          machinePanel(j.id, s, v, [], en, true),
          rotation(v) > 0 ? /Clockwise/ : /Anticlockwise/,
        );
        assert.doesNotMatch(machinePanel(j.id, s, v, [], en, true), /emSpin/);
      }
    }
});
test('phase order, speed plot, generator load, transformer loss and efficiency match the instruments', () => {
  assert.deepEqual(orders, ['ABC', 'ACB', 'BCA']);
  assert.equal(jobs[2].actions[3].target, (120 * 50) / 4);
  assert.deepEqual([0.12, 0.16, 0.2].map(speed), [2100, 2000, 1900]);
  assert.equal(speed(jobs[3].actions[1].target), 2000);
  const [first, second] = loads.map((l) => l.volts / l.ohms);
  assert.deepEqual(
    jobs[4].actions.slice(1).map((a) => a.target),
    [first * 1000, first * loads[0].volts, Math.round(second * 1000)],
  );
  assert.deepEqual(
    jobs[6].actions.filter((a) => a.kind === 'dial').map((a) => a.target),
    [12 / 4, +(10 - 8.1).toFixed(1), 81],
  );
});
test('each model, bilingual lesson, and instrument renders from finite poses', () => {
  function check(parts) {
    assert.ok(parts.length > 25);
    for (const p of parts) {
      assert.match(p[6], /^[0-9a-f]{6}$/i);
      assert.ok(p.every((n, i) => i === 6 || Number.isFinite(n)));
    }
  }
  for (const t of [en, si]) {
    const lessons = machineLessons(t);
    assert.equal(lessons.length, 4);
    for (const l of lessons) {
      assert.ok(l.quiz.every(Boolean));
      for (const v of l.views) {
        assert.ok(v.label && v.body && v.example);
        check(model(...v.pose));
      }
    }
    for (const job of jobs)
      for (let s = 0; s <= job.actions.length; s++) {
        const a = job.actions[s],
          v = a?.target ?? 0;
        if (a?.pads) assert.equal(sockets(job.id).length, a.count);
        check(model(job.id, s, [], v));
        const screen = machinePanel(job.id, s, v, [], t, false);
        assert.doesNotMatch(screen, /NaN|undefined|Infinity/);
        assert.match(screen, /aria-label="[^"]+"/);
      }
  }
});
