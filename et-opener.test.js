import test from 'node:test';
import assert from 'node:assert/strict';
import { job, newOpener, openerAction, layout } from './src/et/opener-state.js';
import { manufacturingJobs } from './src/et/manufacturing.js';
import { bank, canPlay, earned } from './src/et/workshop.js';

function act(s, ...keys) {
  for (const key of keys) openerAction(s, ...(Array.isArray(key) ? key : [key]));
  return s;
}
const centred = () => act(newOpener(), 'start', 'edge0', 'edge3', 'check', ['margin', 1], 'check');
test('8.3.1 only adjacent datum edges can locate both axes', () => {
  for (let a = 0; a < 4; a++)
    for (let b = 0; b < 4; b++) {
      const s = act(newOpener(), 'start', 'edge' + a, 'edge' + b, 'check');
      assert.equal(s.stage, a % 2 === b % 2 ? 'datum' : 'margin');
    }
});
test('8.3.1 centre the narrower profile and locate two different pins', () => {
  const s = act(newOpener(), 'start', 'edge2', 'edge1', 'check', ['margin', 2.5], 'check');
  assert.equal(layout(s).offset, 1.5);
  assert.equal(s.note, 'margin');
  act(s, ['margin', Infinity], ['margin', 0.32]);
  assert.equal(s.margin, 2.5);
  act(s, ['margin', 1], 'check', 'pin0', 'pin0', 'check');
  assert.equal(s.note, 'pins');
  assert.deepEqual(s.pins, []);
  act(s, 'pin1', 'pin0', 'check', 'handle');
  assert.equal(s.note, 'waste');
  assert.equal(earned(s.errors), 1);
  act(s, 'reset');
  assert.deepEqual(s, newOpener());
});
test('8.3.1 fitting alone never passes inspection or skips finishing', () => {
  const s = act(centred(), 'pin0', 'pin1', 'check', 'scrap', 'ans0', 'far');
  assert.equal(s.stage, 'fit');
  assert.equal(layout(s).fitted, false);
  act(s, 'cap', 'ans1', 'ans2');
  assert.equal(s.note, 'inspect');
  assert.ok(layout(s).fitted && layout(s).burr);
  act(s, 'ans0', ['travel', 99], 'check', 'far');
  assert.equal(s.stage, 'finish');
  act(s, ['travel', 100], 'check', 'near');
  assert.equal(s.note, 'lever');
  assert.equal(layout(s).burr, false);
});
test('8.3.1 full score unlocks the screwdriver job', () => {
  const student = {};
  assert.equal(canPlay(student, manufacturingJobs, 1), false);
  const s = act(
    centred(),
    'pin0',
    'pin1',
    'check',
    'scrap',
    'cap',
    'ans0',
    ['travel', 100],
    'check',
    'far',
  );
  assert.equal(s.stage, 'won');
  bank(student, job, earned(s.errors));
  assert.equal(student.yard['core-12-8.3.1'], 3);
  assert.ok(canPlay(student, manufacturingJobs, 1));
});
