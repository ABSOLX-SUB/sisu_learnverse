import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, job, newWindings, testing, fitted, reading } from './src/et/windings-state.js';
import { earned } from './src/et/workshop.js';
import { pairs } from './src/et/machines.js';
import { diagram } from './src/et/windings-diagram.js';

function run(s, ...keys) {
  for (const k of keys) advance(s, k);
  return s;
}
function review() {
  const s = run(newWindings(), 'ohm', ...pairs.join(''), 'review');
  assert.equal(s.stage, 'paths');
  return s;
}
test('ET 2.4.1 uses the isolated meter and records each pair once', () => {
  assert.equal(job.key, 'core-13-2.4.1');
  const s = run(newWindings(), 'A', 'B', 'review', 'ans0');
  assert.equal(s.stage, 'meter');
  run(s, 'ohm', 'A', 'A');
  assert.equal(s.leads, '');
  run(s, 'B', 'A', 'A', 'B', 'D', 'A', 'clear', 'review');
  assert.equal(s.stage, 'probe');
  assert.deepEqual(s.log, { AB: '8 Ω', AD: 'OL' });
  assert.equal(reading('AA'), '—');
  assert.deepEqual(review().log, { AB: '8 Ω', AC: 'OL', AD: 'OL', BC: 'OL', BD: 'OL', CD: '19 Ω' });
});
test('The board reveals coil roles only after continuity and removes leads before simulation', () => {
  const s = review();
  const draw = () => diagram(s, (en) => en);
  assert.ok(testing(s));
  assert.doesNotMatch(draw(), /Main/);
  run(s, 'ans0');
  assert.match(draw(), /Main/);
  run(s, 'ans0', 'start', 'cw');
  assert.equal(s.stage, 'cap');
  assert.equal(s.leads, '');
  assert.ok(!testing(s) && !fitted(s));
  assert.match(draw(), /data-vn="CD"/);
  assert.doesNotMatch(draw(), /data-vn="C"/);
  run(s, 'CD');
  assert.ok(fitted(s));
  run(s, 'start', 'cw');
  assert.match(draw(), /wdCursor/);
  run(s, 'ans0');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 3);
});
test('Wrong decisions give feedback, preserve all measurements and require correction', () => {
  const s = review();
  for (const [step, wrong, right] of [
    ['paths', 'ans1', 'ans0'],
    ['identify', 'ans2', 'ans0'],
    ['cap', 'AB', 'CD'],
    ['direction', 'ccw', 'cw'],
    ['phase', 'ans1', 'ans0'],
  ]) {
    if (s.stage === 'spin') advance(s, 'start');
    advance(s, wrong);
    assert.equal(s.stage, step);
    assert.ok(s.warn);
    advance(s, right);
    assert.equal(s.warn, false);
    assert.equal(Object.keys(s.log).length, 6);
  }
  assert.equal(s.stage, 'won');
  run(s, 'ccw', 'ans1', 'start');
  assert.equal(s.errors, 5);
  assert.equal(earned(s.errors), 1);
});
