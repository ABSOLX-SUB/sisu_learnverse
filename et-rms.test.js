import test from 'node:test';
import assert from 'node:assert/strict';
import { initialRms, rmsAction, instant, rmsValues } from './src/et/rms-state.js';
import { acJobs } from './src/et/ac.js';
import { bank, earned, canPlay } from './src/et/workshop.js';

function run(s, ...commands) {
  for (const [key, value] of commands) rmsAction(s, key, value);
  return s;
}
test('7.4.2 voltage and heating agree with samples over a cycle at every setting', () => {
  const s = initialRms();
  for (let v = 2; v <= 12; v++) {
    rmsAction(s, 'vpp', v);
    const { peak, rms, meanMW, reading } = rmsValues(s);
    assert.equal(peak, v / 2);
    const samples = Array.from({ length: 1000 }, (_, i) => instant(peak, i / 1000));
    const mean = (k) => samples.reduce((n, sample) => n + sample[k], 0) / samples.length;
    assert.ok(Math.abs(mean('volts')) < 1e-10);
    assert.ok(Math.abs(mean('mW') - meanMW) < 1e-10);
    assert.ok(Math.abs(Math.sqrt(mean('mW') / 10) - rms) < 1e-10);
    assert.equal(reading, rms);
    assert.equal(samples[250].mW, samples[750].mW);
  }
  run(s, ['mode'], ['vpp', 13], ['vpp', 2.8], ['vpp', 0]);
  assert.equal(s.vpp, 12);
  assert.equal(rmsValues(s).reading, 0);
});
test('7.4.2 explains wrong answers and keeps the source and meter fixed during comparison', () => {
  const s = run(initialRms(), ['mode'], ['vpp', 5], ['start']);
  function expect(note, ...commands) {
    run(s, ...commands);
    assert.equal(s.note, note);
  }
  assert.equal(s.vpp, 8);
  expect('peak', ['check', 8]);
  expect('constant', ['check', 4], ['check', 4]);
  expect('twice', ['check', 5.66]);
  expect('dc', ['check', 2.83], ['check']);
  expect('tune', ['mode'], ['check'], ['vpp', 11], ['check']);
  expect('swap', ['vpp', 12], ['check'], ['check', 0.94]);
  assert.equal(s.errors, 5);
  expect('compare', ['vpp', 2], ['mode'], ['swap'], ['check', 1]);
  assert.equal(s.vpp, 12);
  assert.equal(s.ac, true);
  assert.equal(rmsValues(s).reading, 4.2);
  run(s, ['check', 0.94]);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  rmsAction(s, 'reset');
  assert.deepEqual(s, initialRms());
});
test('7.4.2 uses the rounded lab reference and unlocks 7.5.1', () => {
  const student = {};
  assert.equal(acJobs[1].code, '7.4.2');
  assert.ok(!canPlay(student, acJobs, 1));
  bank(student, acJobs[0], 2);
  assert.ok(canPlay(student, acJobs, 1));
  const s = run(
    initialRms(),
    ['start'],
    ['check', 4],
    ['check', 2.83],
    ['mode'],
    ['check'],
    ['vpp', 12],
    ['check'],
  );
  assert.equal(rmsValues(s).reading.toFixed(2), '4.24');
  run(s, ['swap'], ['check', 0.94]);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 3);
  bank(student, acJobs[1], earned(s.errors));
  assert.equal(acJobs[2].code, '7.5.1');
  assert.ok(canPlay(student, acJobs, 2));
  assert.ok(!canPlay(student, acJobs, 3));
});
