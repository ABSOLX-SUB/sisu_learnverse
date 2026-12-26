import test from 'node:test';
import assert from 'node:assert/strict';
import { waterJobs as jobs } from './src/et/water.js';
import { waterLessons } from './src/et/water-lessons.js';
import { model } from './src/et/water-model.js';
import { waterPanel } from './src/et/water-display.js';
import { waterState, outlets, cut, exam, means, saved, sockets } from './src/et/water-state.js';
import { bank, canPlay, earned, attempt, best } from './src/et/workshop.js';
import { workshopCorrection } from './src/et/feedback.js';
import { project } from './src/et/projection.js';
import { missions } from './src/et/course.js';
const en = (a) => a,
  si = (_, b) => b;
test('all 86 handbook entries have one workshop job and use the matching key', async () => {
  const keys = [];
  for (const [module, name] of Object.entries({
    construction: 'builds',
    automobile: 'autoJobs',
    dc: 'dcJobs',
    ac: 'acJobs',
    installation: 'installationJobs',
    manufacturing: 'manufacturingJobs',
    machines: 'machineJobs',
    analogue: 'analogueJobs',
    digital: 'digitalJobs',
    fluid: 'fluidJobs',
    survey: 'surveyJobs',
    water: 'waterJobs',
  })) {
    const data = await import('./src/et/' + module + '.js');
    for (const j of data[name]) {
      assert.equal(j.key, missions[j.id].key);
      assert.ok(j.actions.length > 0);
      keys.push(j.key);
    }
  }
  assert.deepEqual(keys.sort(), missions.map((m) => m.key).sort());
});
test('water jobs follow the handbook and unlock in order for up to nine stars', () => {
  const profile = {};
  assert.deepEqual(
    jobs.map((j) => [j.id, j.code, j.page]),
    [
      [65, '6.3.1', 72],
      [77, 'S12', 78],
      [85, 'H', 82],
    ],
  );
  assert.equal(jobs.flatMap((j) => j.actions).length, 23);
  for (const [i, j] of jobs.entries()) {
    assert.ok(canPlay(profile, jobs, i) && !canPlay(profile, jobs, i + 1));
    for (const a of j.actions) {
      for (const k of ['prompt', 'hint', 'reason']) assert.match(a[k], / \/ .*[඀-෿]/);
      if (a.kind === 'tool') assert.equal(new Set(a.options).size, 3);
      if (a.kind === 'dial')
        assert.ok(
          a.min < a.target && a.target < a.max && Number.isInteger((a.target - a.min) / a.step),
        );
      if (a.kind === 'reading')
        for (const wrong of [Infinity, NaN, '', a.target + 0.01]) assert.ok(!attempt(a, [], wrong));
    }
    bank(profile, j, earned(0));
    bank(profile, j, earned(2));
  }
  assert.equal(
    jobs.reduce((sum, j) => sum + best(profile, j), 0),
    9,
  );
});
test('clear gaps exclude both insertions and exam results appear only after submission', () => {
  assert.equal(cut(350, 20), 390);
  assert.deepEqual(exam, [306, 446]);
  assert.deepEqual(
    jobs[2].actions.slice(1, 4).map((a) => a.target),
    [306, 446, 752],
  );
  for (const [i, v] of [306, 446, 752].entries()) {
    assert.ok(!waterPanel(85, i + 1, 0, [], en).includes(v + ' mm'));
    assert.ok(waterPanel(85, i + 2, 0, [], en).includes(v + ' mm'));
  }
  for (const [id, step] of [
    [65, 3],
    [85, 4],
  ]) {
    assert.ok(!waterState(id, step).main);
    assert.ok(waterState(id, step, 0, [1]).branch);
    assert.ok(waterState(id, step + 1).main && waterState(id, step + 1).branch);
  }
});
test('all eight valve states agree across supply, shower, tap, dry exam and bilingual retries', () => {
  for (let mask = 0; mask < 8; mask++) {
    const { tap, shower } = outlets(mask);
    assert.equal(tap, [3, 7].includes(mask));
    assert.equal(shower, [5, 7].includes(mask));
    assert.equal(model(65, 5, [], mask).filter((p) => p[6] === '3acbff').length, Number(tap));
    assert.equal(model(65, 6, [], mask).filter((p) => p[6] === '58d9ff').length, shower ? 9 : 0);
    assert.ok(!model(85, 5, [], mask).some((p) => ['3acbff', '58d9ff'].includes(p[6])));
    assert.equal(waterState(65, 7, mask).mask, mask);
    for (const a of jobs.flatMap((j) => j.actions).filter((a) => a.kind === 'switches')) {
      const f = workshopCorrection(a, mask, [], en);
      assert.equal(f.given === f.answer, mask === a.target);
      for (const [i, k] of a.labels.entries())
        assert.equal(f.retry.split(' ').includes(k), Boolean((mask ^ a.target) & (1 << i)));
      assert.match(workshopCorrection(a, mask, [], si).given, /[඀-෿]/);
    }
  }
  for (const [i, p] of sockets().entries())
    for (const q of sockets().slice(i + 1)) {
      const [x, y] = project(p),
        [u, v] = project(q);
      assert.ok(Math.hypot(x - u, y - v) > 90);
    }
});
test('vessel reaches the target once per setting and the log averages rates', () => {
  for (const s of [0, 2]) {
    const a = jobs[1].actions[s];
    for (let v = a.min; v <= a.max; v += a.step)
      assert.equal(waterState(77, s, v).litres === 1.5, attempt(a, [], v));
  }
  assert.deepEqual(means, [5.5, 3.5]);
  assert.equal(saved(5), 10);
  assert.deepEqual(
    jobs[1].actions.filter((a) => a.kind === 'reading').map((a) => a.target),
    [6, 4, 5.5, 3.5, 10],
  );
});
test('every lesson and workshop state renders a bilingual diagram and valid Godot parts', () => {
  for (const t of [en, si]) {
    function check(id, s, done, v) {
      const parts = model(id, s, done, v);
      assert.ok(
        parts.length > 25 &&
          parts.every(
            (p) =>
              p.every((val, k) => (k === 6 ? /^[a-f0-9]{6}$/i.test(val) : Number.isFinite(val))) &&
              p.slice(3, 6).every((d) => d > 0),
          ),
      );
      const svg = waterPanel(id, s, v, done, t);
      assert.match(svg, /role="img" aria-label="[^"]+"/);
      assert.doesNotMatch(svg, /undefined|NaN|Infinity/);
    }
    for (const p of waterLessons(t)) {
      assert.ok(p.title && p.quiz.every(Boolean));
      for (const view of p.views) {
        assert.ok(view.body && view.label && view.example);
        check(...view.pose);
      }
    }
    for (const j of jobs) {
      for (const [s, a] of j.actions.entries()) {
        for (const v of [a.min ?? a.start ?? 0, a.target ?? 0, a.max ?? 0]) check(j.id, s, [], v);
        if (a.kind === 'dial')
          assert.notDeepEqual(model(j.id, s, [], a.min), model(j.id, s, [], a.target));
      }
      check(j.id, j.actions.length, [], 0);
    }
  }
});
test('the leak stops at the master valve and sorting shows both picture cards', () => {
  assert.equal(waterState(65, 7, 7).leak, true);
  assert.equal(waterState(65, 7, 6).leak, false);
  assert.equal(waterState(85, 7, 7).leak, false);
  assert.match(waterPanel(77, 7, 0, [], en), /Clean water.*Waste solvent/);
  assert.match(waterPanel(77, 7, 0, [], si), /පිරිසිදු ජලය.*ඉවතලන ද්‍රාවකය/);
});
