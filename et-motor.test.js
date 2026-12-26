import test from 'node:test';
import assert from 'node:assert/strict';
import { initialMotor, motorInput, motorLink, polarity } from './src/et/motor-state.js';
import { selection } from './src/subjects.js';
import { wallet } from './src/credits.js';
import { bank, best, earned, canPlay } from './src/et/workshop.js';
import { dcJobs } from './src/et/dc.js';

function wire(s, ...pins) {
  for (const n of pins) motorInput(s, 'pin', n);
}

test('motor preview survives a catalogue redirect without starting a trial', () => {
  const guest = {};
  const before = structuredClone(wallet(guest));
  for (const hash of ['', '#game', '#game/engineering']) {
    assert.ok(motorLink({ hash, search: '?v=4fbcc97&play=motor' }));
  }
  assert.equal(selection('game/engineering', guest).subject, null);
  assert.deepEqual(guest.wallet, before);
  assert.equal(motorLink({ hash: '#game/engineering', search: '?play=dc' }), false);
  assert.equal(motorLink({ hash: '#game/physics', search: '?play=motor' }), false);
  assert.equal(motorLink({ hash: '#lesson/engineering', search: '?play=motor' }), false);
});

test('demo and unpowered setup cannot award a win', () => {
  const s = initialMotor();
  assert.equal(polarity(s), 1);
  motorInput(s, 'power');
  motorInput(s, 'stopped');
  assert.equal(s.stage, 'demo');
  motorInput(s, 'start');
  assert.deepEqual(s, initialMotor(false));
  wire(s, 0, 1);
  assert.equal(s.note, 'short');
  wire(s, 3, 2);
  assert.equal(s.note, 'loop');
  wire(s, 2, 0);
  motorInput(s, 'power');
  assert.equal(s.note, 'open');
  assert.equal(s.power, false);
  assert.equal(polarity(s), 0);
  wire(s, 0);
  assert.deepEqual(s.wires, []);
  wire(s, 3, 0, 1, 2);
  motorInput(s, 'power');
  assert.equal(s.note, 'backward');
  assert.equal(s.power, false);
  assert.equal(s.stage, 'forward');
});

test('switch off, wait, predict and swap both leads before unlocking job two', () => {
  const s = initialMotor(false);
  const student = {};
  assert.equal(canPlay(student, dcJobs, 1), false);
  wire(s, 3, 1, 0, 2);
  motorInput(s, 'power');
  assert.equal(s.power, true);
  wire(s, 2);
  assert.equal(s.note, 'live');
  motorInput(s, 'power');
  motorInput(s, 'clear');
  assert.equal(s.note, 'coast');
  assert.equal(polarity(s), 1);
  motorInput(s, 'stopped');
  assert.equal(s.stage, 'predict');
  motorInput(s, 'clear');
  assert.equal(polarity(s), 1);
  const retry = structuredClone(s);
  motorInput(retry, 'predict', 0);
  assert.equal(retry.note, 'same');
  motorInput(retry, 'predict', 2);
  assert.equal(retry.note, 'faster');
  assert.equal(retry.stage, 'predict');
  motorInput(retry, 'predict', 1);
  motorInput(retry, 'power');
  assert.equal(retry.note, 'swap');
  assert.equal(retry.power, false);
  assert.equal(earned(retry.errors), 1);
  motorInput(s, 'predict', 1);
  assert.equal(s.stage, 'reverse');
  motorInput(s, 'clear');
  wire(s, 0, 3, 2, 1);
  assert.equal(polarity(s), -1);
  motorInput(s, 'power');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 3);
  bank(student, dcJobs[0], earned(s.errors));
  bank(student, dcJobs[0], 1);
  assert.equal(best(student, dcJobs[0]), 3);
  assert.equal(canPlay(student, dcJobs, 1), true);
  assert.equal(canPlay(student, dcJobs, 2), false);
});
