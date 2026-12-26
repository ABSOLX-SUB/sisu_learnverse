import test from 'node:test';
import assert from 'node:assert/strict';
import { initialFault, act, circuit, rows } from './src/et/fault-state.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { dcJobs } from './src/et/dc.js';
import { motorLink } from './src/et/motor-state.js';

test('the ideal meter reads signed potential differences, including adjacent contacts', () => {
  const s = initialFault();
  assert.deepEqual(circuit(s), { volts: 1.5, current: 15, drops: [1.5, 1.5, 1.5, 1.5] });
  act(s, 'p0');
  assert.equal(circuit(s).volts, -1.5);
  act(s, 'p3');
  assert.equal(circuit(s).volts, 0);
  act(s, 'p6');
  act(s, 'p1');
  assert.equal(circuit(s).volts, 6);
  act(s, 'detach1');
  assert.equal(circuit(s).volts, null);
});
test('all single faults conserve the source voltage and match the expected current', () => {
  for (const i of rows) {
    for (const fault of ['open', 'short']) {
      const s = initialFault(fault, i);
      const { drops, current } = circuit(s);
      assert.equal(current, fault === 'open' ? 0 : 20);
      assert.equal(
        drops.reduce((a, b) => a + b),
        6,
      );
      assert.equal(drops[i], fault === 'open' ? 6 : 0);
      s.power = false;
      assert.deepEqual(circuit(s), { volts: 0, current: 0, drops: [0, 0, 0, 0] });
    }
  }
});
function scan(s) {
  act(s, 'check', 15);
  act(s, 'p0');
  act(s, 'p3');
  assert.equal(s.note, 'span');
  assert.ok(s.log.every((x) => x === null));
  act(s, 'p1');
  act(s, 's1');
  act(s, 's3');
  act(s, 's3');
  assert.equal(s.stage, 'scan');
  act(s, 's2');
  assert.equal(s.stage, 'locate');
}
function repair(s) {
  act(s, 'r' + s.index);
  act(s, s.original);
  act(s, 'power');
  assert.equal(circuit(s).current, 0);
  act(s, 'remove');
  assert.equal(s.stage, 'fit');
  act(s, 'power');
  assert.equal(s.power, false);
  act(s, 'fit');
  act(s, 'check', 1.5);
  act(s, 'power');
  act(s, 's' + ((s.index + 1) % 4));
  assert.equal(s.stage, 'verify');
  act(s, 's' + s.index);
  assert.equal(s.stage, 'won');
  assert.equal(circuit(s).volts, 1.5);
}
test('7.2.2 unlocks the lamp job after a verified repair and offers a new short', () => {
  const student = {};
  dcJobs.slice(0, 3).forEach((j) => bank(student, j, 3));
  assert.equal(dcJobs[3].code, '7.2.2');
  assert.ok(motorLink({ hash: '#game/engineering', search: '?play=fault' }, 'fault'));
  assert.ok(canPlay(student, dcJobs, 3));
  assert.ok(!canPlay(student, dcJobs, 4));
  const s = initialFault();
  act(s, 'start');
  scan(s);
  assert.deepEqual(s.log, [0, 0, 6, 0]);
  repair(s);
  bank(student, dcJobs[3], earned(s.errors));
  assert.equal(student.yard[dcJobs[3].key], 3);
  assert.ok(canPlay(student, dcJobs, 4));
  act(s, 'again');
  assert.notEqual(s.index, 2);
  scan(s);
  assert.equal(s.log[s.index], 0);
  assert.equal(circuit(s).current, 20);
  repair(s);
});
test('wrong choices give step-specific feedback and cannot bypass power isolation', () => {
  const s = initialFault();
  act(s, 'start');
  act(s, 'check', NaN);
  assert.equal(s.errors, 0);
  act(s, 'check', 60);
  assert.equal(s.note, 'current');
  scan(s);
  act(s, 'r0');
  assert.equal(s.note, 'location');
  act(s, 'r2');
  act(s, 'short');
  assert.equal(s.note, 'type');
  act(s, 'open');
  act(s, 'remove');
  assert.equal(s.note, 'powered');
  assert.ok(s.power);
  assert.equal(s.stage, 'isolate');
  act(s, 'power');
  act(s, 'remove');
  act(s, 'fit');
  act(s, 'check', 6);
  assert.equal(s.note, 'drop');
  assert.equal(s.errors, 5);
  act(s, 'reset');
  assert.deepEqual(s, initialFault());
});
