import test from 'node:test';
import assert from 'node:assert/strict';
import { job, newSequence, advance, clockwise, motion, speed } from './src/et/sequence-state.js';
import { report } from './src/et/sequence-scope.js';
import { earned } from './src/et/workshop.js';

function play(s, ...keys) {
  for (const key of keys) advance(s, key);
  return s;
}
function first() {
  const s = play(newSequence(), 'scope', 'A', 'B', 'C', 'start', 'finish', 'cw');
  assert.deepEqual(s.log, ['ABC']);
  return s;
}
function three() {
  const s = play(
    first(),
    'B',
    'C',
    'check',
    'ans0',
    'finish',
    'restore',
    'shift',
    'check',
    'ans0',
    'finish',
  );
  assert.equal(s.stage, 'speed');
  assert.deepEqual(s.log, ['ABC', 'ACB', 'BCA']);
  return s;
}
test('2.4.3 follows positive peaks, blocks edits during a run and protects the reference trial', () => {
  assert.equal(job.key, 'core-13-2.4.3');
  const s = play(newSequence(), 'start', 'scope', 'C', 'A', 'A');
  assert.equal(s.errors, 1);
  assert.equal(s.marked, 'A');
  play(s, 'B', 'C', 'start', 'B', 'C', 'shift', 'restore', 'check');
  assert.equal(s.order, 'ABC');
  assert.equal(s.stage, 'run');
  play(s, 'finish', 'ccw');
  assert.ok(s.warn);
  assert.equal(s.log.length, 0);
  play(s, 'start', 'finish', 'cw', 'A', 'B', 'check');
  assert.equal(s.stage, 'swap');
  assert.ok(s.warn);
  play(s, 'restore', 'C', 'B', 'check', 'ans2');
  assert.equal(s.stage, 'predict');
  assert.equal(s.log.length, 1);
  play(s, 'ans0', 'finish', 'restore', 'check');
  assert.equal(s.stage, 'cycle');
  assert.ok(s.warn);
});
test('All six orders give the expected field direction. A four-pole field spins once in two electrical cycles.', () => {
  for (const order of ['ABC', 'ACB', 'BAC', 'BCA', 'CAB', 'CBA']) {
    const forward = ['ABC', 'BCA', 'CAB'].includes(order);
    assert.equal(clockwise(order), forward);
    const { field, shaft } = motion(order, 2);
    assert.equal(field - motion(order, 0).field, forward ? 360 : -360);
    assert.equal(shaft > 0, forward);
    assert.ok(Math.abs(shaft) < 360);
    assert.ok(Math.abs(motion(order, 0.5).shaft - motion(order, 1).shaft / 3) < 1e-9);
  }
});
test('The graded speed is the field speed. Frequency and free trials leave the original report intact.', () => {
  const s = three();
  advance(s, 'check', 1440);
  assert.equal(s.stage, 'speed');
  assert.ok(s.warn);
  advance(s, 'check', 1500);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 2);
  const en = (a, b) => a,
    si = (a, b) => b;
  const sheets = [en, si].map((lang) => report(s, lang));
  assert.ok(sheets.every((svg) => svg.includes('1500 rpm')));
  play(s, 'explore');
  for (const [hz, rpm] of [
    [25, 750],
    [40, 1200],
    [50, 1500],
    [60, 1800],
  ]) {
    advance(s, 'hz', hz);
    assert.equal(speed(s.hz), rpm);
    play(s, 'A', 'B', 'start', 'finish');
    assert.equal(s.stage, 'free');
    assert.equal(s.last, s.order);
    assert.deepEqual(
      [en, si].map((lang) => report(s, lang)),
      sheets,
    );
  }
  assert.equal(earned(three().errors), 3);
});
