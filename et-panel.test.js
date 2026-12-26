import test from 'node:test';
import assert from 'node:assert/strict';
import {
  newPanel,
  panelAction,
  branches,
  trippedDevice,
  sample,
  controls,
  tagIndex,
  job,
} from './src/et/panel-state.js';
import { installationJobs } from './src/et/installation.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

function act(s, ...keys) {
  for (const key of keys) panelAction(s, key);
  return s;
}
test('7.7.3 all 32 switch patterns distinguish lever positions and powered outputs', () => {
  for (let mask = 0; mask < 32; mask++) {
    const s = newPanel();
    controls.forEach((id, i) => {
      if (mask & (1 << i)) panelAction(s, id);
    });
    assert.deepEqual(
      branches(s),
      [4, 8, 16].map((bit) => !(mask & (bit | 3))),
    );
    assert.equal(s.errors, 0);
  }
});
test('7.7.3 free play keeps event readings separate from the present state', () => {
  const s = act(newPanel(), 'overload');
  assert.deepEqual(branches(s), [true, true, false]);
  assert.equal(trippedDevice(s), 'm3');
  assert.equal(sample(s).out, sample(s).back);
  act(s, 'm3');
  assert.equal(s.note, 'restore');
  assert.deepEqual(branches(s), [true, true, false]);
  act(s, 'imbalance');
  assert.equal(trippedDevice(s), 'rcd');
  assert.deepEqual(branches(s), [false, false, false]);
  assert.equal(Math.round(1000 * (sample(s).out - sample(s).back)), 50);
  act(s, 'normal', 'main', 'test');
  assert.equal(s.trip, '');
  act(s, 'normal', 'test');
  assert.equal(trippedDevice(s), 'rcd');
  assert.equal(sample(s), undefined);
  assert.deepEqual(branches(s), [false, false, false]);
  act(s, 'reset');
  assert.deepEqual(s, newPanel());
});
test('7.7.3 partial isolations cannot pass the branch task and incorrect choices never advance', () => {
  const s = act(newPanel(), 'start', 'rcd');
  assert.equal(s.note, 'isolate');
  act(s, 'main', 'm2', 'check');
  assert.equal(s.note, 'branch');
  assert.deepEqual(branches(s), [false, false, false]);
  act(s, 'main', 'check', 'm1');
  assert.equal(s.note, 'overload');
  act(s, 'm3', 'ans0');
  assert.equal(s.note, 'scope');
  act(s, 'ans2', 'm3');
  assert.equal(s.note, 'imbalance');
  act(s, 'rcd', 'ans0');
  assert.equal(s.note, 'compare');
  act(s, 'ans1', 'PE');
  assert.equal(s.note, 'neutral');
  act(s, 'N', 'ans2');
  assert.equal(s.note, 'earth');
  act(s, 'ans0', 'ans2');
  assert.equal(s.note, 'tag');
  assert.equal(s.errors, 9);
  assert.equal(earned(s.errors), 1);
  act(s, 'reset');
  assert.deepEqual(s, newPanel());
});
test('7.7.3 accurate board diagnosis corrects 02 and opens S11 without changing earlier best scores', () => {
  const student = {};
  bank(student, installationJobs[0], 2);
  assert.ok(!canPlay(student, installationJobs, 2));
  bank(student, installationJobs[1], 3);
  assert.ok(canPlay(student, installationJobs, 2));
  assert.ok(!canPlay(student, installationJobs, 3));
  const s = act(newPanel(), 'start', 'main', 'main', 'm2');
  assert.deepEqual(branches(s), [true, false, true]);
  act(s, 'check', 'm3');
  assert.equal(trippedDevice(s), 'm3');
  act(s, 'ans2', 'rcd');
  assert.equal(trippedDevice(s), 'rcd');
  act(s, 'ans1', 'N', 'ans0');
  assert.equal(s.stage, 'tag');
  assert.deepEqual(
    [0, 1, 2].map((i) => tagIndex(s, i)),
    [0, 2, 2],
  );
  act(s, 'ans0', 'm1');
  assert.equal(s.stage, 'won');
  assert.deepEqual(
    [0, 1, 2].map((i) => tagIndex(s, i)),
    [0, 1, 2],
  );
  assert.deepEqual(branches(s), [false, false, false]);
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-7.7.3'], 3);
  assert.equal(student.yard['core-12-7.7.1'], 2);
  assert.ok(canPlay(student, installationJobs, 3));
});
