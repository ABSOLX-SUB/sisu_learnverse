import test from 'node:test';
import assert from 'node:assert/strict';
import { current, initialLed, ledAction, resistors } from './src/et/led-state.js';
import { motorLink } from './src/et/motor-state.js';
import { earned, bank, canPlay } from './src/et/workshop.js';
import { dcJobs } from './src/et/dc.js';

function pins(s, ...list) {
  for (const n of list) ledAction(s, 'pin', n);
}
test('the LED preview is confined to engineering routes', () => {
  assert.ok(motorLink({ hash: '', search: '?play=led' }, 'led'));
  assert.ok(motorLink({ hash: '#game/engineering', search: '?play=led' }, 'led'));
  assert.equal(motorLink({ hash: '#game/physics', search: '?play=led' }, 'led'), false);
});
test('all four resistors follow the 5 V supply and 2 V drop model', () => {
  const s = initialLed();
  assert.deepEqual(
    resistors.map((r) => {
      ledAction(s, 'resistor', r);
      return current(s);
    }),
    [20, 10, 5, 2.5],
  );
  ledAction(s, 'clear');
  assert.equal(s.note, 'live');
  ledAction(s, 'power');
  assert.equal(current(s), 0);
  ledAction(s, 'clear');
  pins(s, 2, 1, 0, 3);
  ledAction(s, 'power');
  assert.equal(s.note, 'reverse');
  assert.equal(current(s), 0);
  assert.equal(s.stage, 'demo');
});
test('guided wiring rejects shorts, open circuits and reversed polarity before powering on', () => {
  const s = initialLed(false);
  for (const [k, v, msg] of [
    ['drop', 5, 'voltage'],
    ['drop', 3, ''],
    ['resistor', 150, 'small'],
    ['resistor', 1200, 'large'],
    ['resistor', 300, ''],
    ['place', 0, 'parallel'],
    ['place', 1, ''],
  ]) {
    ledAction(s, k, v);
    assert.equal(s.note, msg);
  }
  pins(s, 1, 0);
  assert.equal(s.note, 'short');
  pins(s, 2, 3);
  assert.equal(s.note, 'bypass');
  ledAction(s, 'power');
  assert.equal(s.note, 'open');
  pins(s, 3, 0, 1, 2);
  ledAction(s, 'power');
  assert.equal(s.note, 'reverse');
  assert.equal(s.stage, 'wire');
  pins(s, 0, 2, 2, 0, 3, 1);
  ledAction(s, 'power');
  assert.equal(current(s), 10);
  ledAction(s, 'check', 50);
  assert.equal(s.note, 'total');
  ledAction(s, 'check', NaN);
  assert.equal(s.note, 'number');
  assert.equal(s.stage, 'calculate');
  ledAction(s, 'check', 30);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  ledAction(s, 'reset');
  assert.deepEqual(s, initialLed());
});
test('a correct 30 mW reading earns three stars and opens the fourth DC job', () => {
  const learner = {},
    s = initialLed();
  assert.equal(canPlay(learner, dcJobs, 2), false);
  for (const job of dcJobs.slice(0, 2)) bank(learner, job, 1);
  assert.equal(canPlay(learner, dcJobs, 2), true);
  for (const [a, n] of [
    ['start'],
    ['drop', 3],
    ['resistor', 300],
    ['place', 1],
    ['pin', 1],
    ['pin', 3],
    ['pin', 0],
    ['pin', 2],
    ['power'],
    ['check', 30],
  ])
    ledAction(s, a, n);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 3);
  bank(learner, dcJobs[2], earned(s.errors));
  assert.equal(canPlay(learner, dcJobs, 3), true);
});
