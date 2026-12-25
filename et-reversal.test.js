import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, editable, job, newReversal, signs, trials } from './src/et/reversal-state.js';
import { direction, schematic, trialSheet } from './src/et/reversal-diagram.js';
import { earned } from './src/et/workshop.js';

const en = (a, b) => a,
  si = (a, b) => b;
function play(s, ...keys) {
  for (const key of keys) advance(s, key);
  return s;
}
function first() {
  const s = play(newReversal(), 'start', 'stopped', 'ans0');
  assert.deepEqual(s.log, [0]);
  return s;
}
test('2.4.2 records only completed trials from a consistent viewing end', () => {
  assert.equal(job.key, 'core-13-2.4.2');
  const s = newReversal();
  play(s, 'M', 'A', 'ans0', 'check');
  assert.equal(s.bits, 0);
  play(s, 'start', 'A', 'stopped', 'start', 'stopped');
  assert.deepEqual(s.log, []);
  assert.equal(s.stage, 'record');
  play(s, 'ans0', 'A', 'check', 'ccw');
  assert.equal(s.stage, 'run');
  assert.ok(!editable(s));
  play(s, 'M', 'A', 'start', 'ans0', 'explore');
  assert.equal(s.bits, 2);
  assert.deepEqual(s.log, [0]);
  play(s, 'stopped', 'M', 'check', 'cw', 'stopped');
  assert.deepEqual(s.log, [0, 2, 3]);
  assert.deepEqual(s.log, trials);
  assert.deepEqual(
    s.log.map((x) => direction(x, en)),
    ['Clockwise', 'Anticlockwise', 'Clockwise'],
  );
  play(s, 'ans0');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 3);
});
test('Changing only the main sign cannot bypass the auxiliary trial. Retry predictions before starting.', () => {
  const s = first();
  play(s, 'M', 'check');
  assert.ok(s.warn);
  assert.equal(s.stage, 'set');
  play(s, 'M', 'A', 'check', 'cw');
  assert.equal(s.stage, 'predict');
  assert.ok(s.warn);
  play(s, 'edit', 'check', 'ccw', 'stopped', 'check');
  assert.ok(s.warn);
  play(s, 'M', 'check', 'ccw', 'cw', 'stopped', 'ans1');
  assert.equal(s.stage, 'why');
  assert.ok(s.warn);
  play(s, 'ans0');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
});
test('Independent free runs preserve the earned result and the bilingual three-trial sheet', () => {
  const s = play(
    first(),
    'A',
    'check',
    'ccw',
    'stopped',
    'M',
    'check',
    'cw',
    'stopped',
    'ans0',
    'explore',
  );
  for (const lang of [en, si]) {
    const sheet = trialSheet(s.log, lang);
    assert.match(sheet, /2\.4\.2/);
    for (const bits of [0, 1, 2, 3]) {
      for (const [i, key] of ['M', 'A'].entries()) if ((s.bits ^ bits) & (1 << i)) advance(s, key);
      const [m, a] = signs(s.bits);
      assert.equal(direction(s.bits, en), m === a ? 'Clockwise' : 'Anticlockwise');
      assert.match(schematic(s, lang), /data-vn="A"/);
      play(s, 'start', 'M', 'A', 'stopped');
      assert.equal(s.last, bits);
      assert.equal(s.stage, 'free');
      assert.equal(trialSheet(s.log, lang), sheet);
      assert.equal(s.errors, 0);
    }
  }
});
