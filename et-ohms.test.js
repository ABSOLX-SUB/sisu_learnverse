import test from 'node:test';
import assert from 'node:assert/strict';
import {
  initialOhms,
  deflection,
  reading,
  sweep,
  change,
  ranges,
  samples,
} from './src/et/ohms-state.js';
import { motorLink } from './src/et/motor-state.js';
import { dcJobs } from './src/et/dc.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

test('ohmmeter preview is scoped to the ET entry points', () => {
  for (const hash of ['', '#game', '#game/engineering']) {
    assert.ok(motorLink({ hash, search: '?play=ohms' }, 'ohms'));
    assert.equal(motorLink({ hash, search: '?play=ohms' }), false);
  }
  assert.equal(motorLink({ hash: '#game/physics', search: '?play=ohms' }, 'ohms'), false);
});

test('isolated specimens use the reverse, nonlinear resistance scale across all ranges', () => {
  const s = initialOhms();
  assert.equal(sweep(0), 1);
  assert.equal(sweep(Infinity), 0);
  assert.equal(sweep(20), 0.5);
  for (const range of ranges) {
    change(s, 'range', range);
    assert.equal(deflection(s), 0);
    change(s, 'touch');
    assert.ok(deflection(s) > 0 && deflection(s) < 1);
    change(s, 'trim', 10);
    let previous = deflection(s);
    assert.equal(previous, 1);
    for (const [row, resistance] of samples.entries()) {
      change(s, 'sample', row);
      assert.equal(reading(s) * range, resistance);
      assert.ok(deflection(s) < previous);
      previous = deflection(s);
    }
  }
});

test('moving a probe opens the circuit until a matching contact is connected', () => {
  const s = initialOhms();
  change(s, 'detach', 0);
  assert.equal(reading(s), Infinity);
  change(s, 'pad', 0);
  assert.equal(s.note, 'open');
  assert.equal(deflection(s), 0);
  change(s, 'pad', 1);
  assert.equal(reading(s), 4.7);
  change(s, 'lift');
  assert.deepEqual(s.tips, [null, null]);
});

test('range, zero, contact and calculation each require a correct step', () => {
  const s = initialOhms();
  change(s, 'start');
  for (const [action, n, note] of [
    ['specimen', 0, 'powered'],
    ['specimen', 2, 'parallel'],
    ['specimen', 1, ''],
    ['range', 10, 'range'],
    ['range', 100, ''],
    ['confirm', 0, 'touch'],
    ['touch', 0, ''],
    ['confirm', 0, 'zero'],
    ['trim', 10, ''],
    ['confirm', 0, ''],
    ['pad', 4, 'row'],
  ]) {
    change(s, action, n);
    assert.equal(s.note, note);
  }
  assert.equal(s.stage, 'probe');
  change(s, 'pad', 3);
  assert.equal(reading(s), Infinity);
  change(s, 'pad', 2);
  assert.equal(reading(s), 47);
  assert.equal(s.stage, 'read');
  for (const [n, note] of [
    [NaN, 'number'],
    [4700, 'unit'],
    [47, 'multiply'],
  ]) {
    change(s, 'check', n);
    assert.equal(s.note, note);
    assert.equal(s.stage, 'read');
  }
  change(s, 'check', 4.7);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  const student = {};
  assert.equal(canPlay(student, dcJobs, 1), false);
  bank(student, dcJobs[0], 3);
  assert.equal(canPlay(student, dcJobs, 1), true);
  bank(student, dcJobs[1], earned(s.errors));
  assert.equal(canPlay(student, dcJobs, 2), true);
  change(s, 'reset');
  assert.deepEqual(s, initialOhms());
});
