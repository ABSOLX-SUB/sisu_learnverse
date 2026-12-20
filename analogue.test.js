import test from 'node:test';
import assert from 'node:assert/strict';
import { analogueJobs as jobs, bridgePeak, drops, gain, regulated, ripple } from './src/et/analogue.js';
import { readings } from './src/et/analogue-state.js';
import { analogueLessons } from './src/et/analogue-lessons.js';
import { analoguePanel } from './src/et/analogue-display.js';
import { model, sockets } from './src/et/analogue-model.js';
import { attempt, bank, best, canPlay, nextJob } from './src/et/workshop.js';

const en = (x) => x,
  si = (_, x) => x;
test('eight analogue jobs unlock in handbook order with reachable checkpoints and saved stars', () => {
  const user = {};
  assert.deepEqual(
    jobs.map((j) => j.page),
    [50, 51, 52, 53, 54, 55, 56, 57],
  );
  for (const [i, j] of jobs.entries()) {
    assert.equal(nextJob(user, jobs), i);
    assert.ok(canPlay(user, jobs, i) && !canPlay(user, jobs, i + 1));
    assert.equal(j.actions.length, 4);
    for (const a of j.actions) {
      for (const field of [a.prompt, a.hint, a.reason]) assert.match(field, / \/ .*[඀-෿]/);
      if (a.kind === 'dial') {
        const n = Math.round((a.target - a.min) / a.step);
        assert.ok(n >= 0 && a.target <= a.max && attempt(a, [], +(a.min + n * a.step).toFixed(2)));
        assert.notEqual(a.start ?? a.min, a.target);
      }
      if (a.kind === 'tool') assert.equal(new Set(a.options).size, 3);
    }
    bank(user, j, 3);
    bank(user, j, 1);
  }
  assert.equal(nextJob(user, jobs), -1);
  assert.equal(
    jobs.reduce((n, j) => n + best(user, j), 0),
    24,
  );
});
test('diode and transistor meters reveal only probed readings in any order', () => {
  for (const [id, s] of [
    [43, 1],
    [46, 0],
  ]) {
    const a = jobs.find((j) => j.id === id).actions[s],
      done = [];
    assert.equal(a.pads.length, sockets(id).length);
    for (let i = a.count - 1; i >= 0; i--) {
      assert.ok(attempt(a, done, i));
      assert.ok(!readings(id, s, 0, done).tested(i));
      done.push(i);
      assert.ok(readings(id, s, 0, done).tested(i));
      assert.ok(!attempt(a, done, i));
    }
  }
  assert.deepEqual(drops.filter(Boolean), [0.64, 0.67]);
  assert.doesNotMatch(analoguePanel(46, 0, 0, [0, 1], en), /0\.64 V|0\.67 V/);
  assert.match(analoguePanel(46, 0, 0, [2], en), /0\.64 V/);
  assert.match(analoguePanel(43, 1, 0, [0], en), /Low Ω/);
});
test('bridge conducts on both half cycles and smoothing reduces ripple', () => {
  const bare = readings(44, 1, 0),
    cap = readings(44, 3, 1000);
  assert.equal(bridgePeak.toFixed(1), '7.1');
  assert.equal(bare.wave(0.25), bare.wave(0.75));
  assert.equal(bare.wave(0.5), 0);
  assert.ok(Math.abs(ripple(1000) - 0.5) < 1e-12);
  assert.ok(cap.wave(0.5) > 6.5 && cap.wave(0.5) < bridgePeak);
  assert.ok(readings(44, 3, 2000).wave(0.5) > cap.wave(0.5));
  assert.deepEqual([10.5, 11, 12].map(regulated), [8.5, 9, 9]);
});
test('LED switching and the first discrete comparator crossing agree with the student prompts', () => {
  assert.equal(readings(47, 0, 0).on, false);
  assert.equal(readings(47, 0, 5).on, true);
  assert.equal(jobs[4].actions[2].target, 8.5);
  assert.deepEqual(
    [4.9, 5.6, 5.7, 6.1].map((v) => readings(49, 2, v).on),
    [false, false, true, true],
  );
  assert.equal(jobs[6].actions[2].target, 5.7);
});
test('inversion, clipping and feedback follow the displayed gain and swing limits', () => {
  assert.equal(readings(48, 0, 0).wave(0.25), -0.4);
  assert.equal(readings(48, 2, 0).wave(0.25), -1);
  assert.equal(readings(48, 2, 0).clipping, true);
  const clean = readings(48, 3, 30);
  assert.equal(clean.clipping, false);
  assert.equal(clean.output, 1.2);
  assert.equal(gain(100), -10);
  assert.equal(readings(50, 1, 100).output, 200);
  assert.equal(readings(50, 3, 0).output, 94);
});
test('analogue lessons and all job poses produce finite geometry and labelled readings in both languages', () => {
  function render([id, s, done, v], t) {
    const svg = analoguePanel(id, s, v, done, t);
    assert.match(svg, /aria-label="[^"]+"/);
    assert.doesNotMatch(svg, /NaN|undefined|Infinity/);
    const parts = model(id, s, done, v);
    assert.ok(parts.length > 30);
    for (const p of parts) {
      assert.match(p[6], /^[0-9a-f]{6}$/i);
      assert.ok(p.every((n, i) => i === 6 || Number.isFinite(n)));
    }
  }
  for (const t of [en, si]) {
    const pages = analogueLessons(t);
    assert.equal(pages.length, 4);
    for (const page of pages) {
      assert.ok(page.quiz.every(Boolean));
      for (const view of page.views) {
        assert.ok(view.body && view.example && view.label);
        render(view.pose, t);
      }
    }
    for (const j of jobs)
      for (let s = 0; s <= j.actions.length; s++) {
        const a = j.actions[s];
        for (const v of new Set([a?.min ?? 0, a?.target ?? 0, a?.max ?? 0])) render([j.id, s, [], v], t);
      }
  }
});
