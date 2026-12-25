import test from 'node:test';
import assert from 'node:assert/strict';
import {
  job,
  initial,
  advance,
  order,
  reading,
  canRecord,
  display,
  complete,
} from './src/et/transistor-state.js';
import { diagram, report } from './src/et/transistor-diagram.js';
import { analogueJobs, probes } from './src/et/analogue.js';
import { earned, bank, canPlay } from './src/et/workshop.js';

const en = (a) => a,
  si = (_, b) => b;
function play(s, ...keys) {
  for (const k of keys) advance(s, k);
  return s;
}
const measure = (...pairs) => pairs.flatMap((k) => [k, 'record']);
const six = () => play(initial(), ...measure(...probes));
const identify = ['answer-2', 'answer-NPN', 'answer-diagram', 'answer-1'];
const verify = measure('12', '32', '13', '31');
const diagnose = [...measure('31', '13'), 'answer-short'];
test('Transistor tips accept either polarity and release an occupied contact', () => {
  const s = initial();
  assert.equal(display(reading(s)), '—');
  play(s, 'pin2', 'pin1');
  assert.equal(order(s), '21');
  assert.equal(reading(s), 0.64);
  play(s, 'swap');
  assert.equal(s.reversed, true);
  assert.equal(display(reading(s)), 'OL');
  play(s, 'detach0', 'record');
  assert.deepEqual(s.log, {});
  play(s, 'drop01');
  assert.equal(order(s), '');
  play(s, 'drop12');
  assert.equal(reading(s), 0.64);
  s.moving = true;
  assert.equal(canRecord(s), false);
  play(s, 'record');
  assert.deepEqual(s.log, {});
  s.moving = false;
  play(s, 'record', 'record');
  assert.deepEqual(s.log, { 21: 0.64 });
  assert.equal(canRecord(s), false);
});
test('All six ordered BC547B measurements are required before identification', () => {
  const s = play(initial(), ...measure('21', '23', '13', '32', '31', '31'), ...identify);
  assert.equal(s.stage, 'test');
  play(s, '12', 'record');
  assert.deepEqual(s.log, {
    12: Infinity,
    13: Infinity,
    21: 0.64,
    23: 0.67,
    31: Infinity,
    32: Infinity,
  });
  assert.equal(s.stage, 'base');
  play(s, 'answer-1');
  assert.ok(s.warn);
  play(s, 'answer-2', 'answer-PNP');
  assert.equal(s.stage, 'type');
  assert.equal(earned(s.errors), 2);
  play(s, 'answer-NPN', 'answer-drop');
  assert.equal(s.stage, 'method');
  play(s, 'answer-diagram');
  assert.match(diagram(s, en), /Collector/);
  assert.match(diagram(s, si), /සංග්‍රාහකය/);
  play(s, 'answer-3');
  assert.ok(s.warn);
  play(s, 'answer-1');
  assert.equal(s.stage, 'verify');
  assert.equal(earned(s.errors), 1);
});
test('The four reverse checks and a separate faulty sample precede diagnosis', () => {
  const s = play(six(), ...identify, ...measure('21', '23', '13', '13'), 'answer-short');
  assert.deepEqual(s.verified, ['13']);
  play(s, ...verify);
  assert.equal(s.stage, 'compare');
  play(s, ...measure('31', '31', '12'), 'answer-short');
  assert.equal(complete(s), false);
  assert.deepEqual(s.compared, ['31']);
  play(s, '13');
  assert.equal(reading(s), 0.01);
  play(s, 'record', 'answer-normal');
  assert.ok(s.warn);
  assert.equal(s.stage, 'fault');
  play(s, 'answer-short');
  assert.ok(complete(s));
  assert.equal(earned(s.errors), 2);
});
test('Exploration reverses the PNP junction polarity and preserves the graded test report', () => {
  const s = play(six(), ...identify, ...verify, ...diagnose);
  const record = report(s, en);
  assert.match(record, /0.64 V/);
  assert.match(record, /0.67 V/);
  assert.match(report(s, si), /ලුහුවීමක්/);
  play(s, 'explore', 'sample1');
  assert.deepEqual(
    probes.map((k) => reading(play(s, k))),
    [0.63, Infinity, Infinity, Infinity, Infinity, 0.66],
  );
  play(s, 'sample2', '13', 'record');
  assert.equal(reading(s), 0.01);
  assert.equal(report(s, en), record);
  play(s, 'result');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 3);
});
test('ET 3.4.1 follows the regulated supply and opens the NPN switch job', () => {
  assert.equal(job.page, 53);
  assert.equal(job.key, 'core-13-3.4.1');
  const student = {};
  for (const j of analogueJobs.slice(0, 3)) bank(student, j, 2);
  assert.ok(canPlay(student, analogueJobs, 3));
  assert.equal(canPlay(student, analogueJobs, 4), false);
  bank(student, job, earned(play(six(), ...identify, ...verify, ...diagnose).errors));
  assert.ok(canPlay(student, analogueJobs, 4));
  assert.equal(analogueJobs[4].code, '3.4.2');
});
