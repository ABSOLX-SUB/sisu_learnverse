import test from 'node:test';
import assert from 'node:assert/strict';
import {
  job,
  initial,
  advance,
  recordable,
  reading,
  bank,
  speeds,
} from './src/et/generator-state.js';
import { flow, report } from './src/et/generator-diagram.js';
import { earned } from './src/et/workshop.js';

function play(s, ...keys) {
  for (const key of keys) {
    if (typeof key === 'string') advance(s, key);
    else advance(s, ...key);
  }
  return s;
}
const ready = () => play(initial(), 'generator', 'ans0');
function trial(s, load) {
  play(s, ['load', load], 'run', 'settled');
  assert.ok(recordable(s));
  play(s, 'record', 'stop', 'stopped');
}
test('ET 2.5.2 matches both course points and gives open voltage with zero output power', () => {
  assert.equal(job.key, 'core-13-2.5.2');
  assert.deepEqual(
    bank.map((r) => reading(900, r)),
    [
      { rpm: 900, load: 0, volts: 4.5, ma: 0, watts: 0, torque: 0 },
      { rpm: 900, load: 100, volts: 4, ma: 40, watts: 0.16, torque: 1.91 },
      { rpm: 900, load: 50, volts: 3.6, ma: 72, watts: 0.2592, torque: 3.44 },
    ],
  );
  for (const rpm of speeds) {
    const [open, a, b] = bank.map((r) => reading(rpm, r));
    assert.ok(open.volts > a.volts && a.volts > b.volts);
    assert.ok(b.ma > a.ma && b.torque > a.torque);
    assert.equal(open.ma, 0);
    assert.equal(open.watts, 0);
  }
});
test('Changing load is blocked during startup, running and coast-down. A valid reading is stable and at reference speed.', () => {
  const s = ready();
  play(s, ['rpm', 600], 'run', ['load', 100], 'record', 'settled', 'record');
  assert.equal(s.log.length, 0);
  assert.equal(s.load, 0);
  play(s, ['rpm', 900], 'record');
  assert.ok(!recordable(s));
  play(s, 'settled', 'record', 'record', ['rpm', 1200], ['load', 100]);
  assert.equal(s.rpm, 900);
  assert.equal(s.log.length, 1);
  play(s, 'stop', ['load', 100], 'run', 'settled');
  assert.equal(s.power, 'coast');
  assert.equal(s.load, 0);
  play(s, 'stopped', ['load', 50], 'run');
  assert.equal(s.power, 'off');
  assert.equal(s.load, 0);
  play(s, ['load', 100], 'run', 'stop', 'settled', 'stopped');
  assert.equal(s.log.length, 1);
  assert.equal(s.stage, 'test');
});
test('Both current and power answers require correction, and free trials preserve the results', () => {
  for (const wrong of [false, true]) {
    const s = initial();
    if (wrong) advance(s, 'drive');
    advance(s, 'generator');
    if (wrong) advance(s, 'ans1');
    advance(s, 'ans0');
    trial(s, 0);
    for (const [load, ma, watts] of [
      [100, 40, 0.16],
      [50, 72, 0.2592],
    ]) {
      trial(s, load);
      if (wrong) advance(s, 'check', ma / 1000);
      assert.equal(s.stage, 'current');
      advance(s, 'check', ma);
      if (wrong) advance(s, 'check', watts * 1000);
      assert.equal(s.stage, 'watts');
      advance(s, 'check', watts);
    }
    if (wrong) advance(s, 'ans2');
    assert.equal(s.stage, 'compare');
    advance(s, 'ans0');
    assert.equal(s.stage, 'won');
    assert.equal(earned(s.errors), wrong ? 1 : 3);
    const sheets = () => [(a, b) => a, (a, b) => b].map((t) => report(s, t, true));
    const before = sheets();
    play(s, 'explore', ['rpm', 1200]);
    assert.doesNotMatch(
      flow(s, (a) => a),
      /class="genFlow"/,
    );
    play(s, ['load', 100], 'run', 'settled', 'record');
    assert.match(
      flow(s, (a) => a),
      /class="genFlow"/,
    );
    assert.deepEqual(sheets(), before);
    assert.equal(s.stage, 'free');
  }
});
