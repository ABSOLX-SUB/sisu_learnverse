import test from 'node:test';
import assert from 'node:assert/strict';
import { advance, newDyno, canRecord, job, sample, volts, brakes } from './src/et/dyno-state.js';
import { chart } from './src/et/dyno-plot.js';
import { earned } from './src/et/workshop.js';

function sweep(s, settings) {
  const test = s.stage;
  advance(s, 'run');
  for (const v of settings) {
    advance(s, test, v);
    assert.equal(s.power, 'settling');
    assert.equal(canRecord(s), false);
    advance(s, 'settled');
    assert.ok(canRecord(s));
    advance(s, 'record');
    assert.ok(!canRecord(s));
    advance(s, 'record');
  }
  assert.equal(s.power, 'off');
}
function readings() {
  const s = newDyno();
  sweep(s, volts);
  assert.equal(s.stage, 'axis');
  advance(s, 'ans0');
  sweep(s, brakes);
  assert.equal(s.stage, 'marker');
  return s;
}
test('2.5.1 gates each setting, cancels interrupted readings and changes one variable per trial', () => {
  const s = newDyno();
  assert.equal(job.key, 'core-13-2.5.1');
  advance(s, 'volts', 12);
  advance(s, 'brake', 3);
  advance(s, 'record');
  advance(s, 'run');
  advance(s, 'stop');
  advance(s, 'settled');
  advance(s, 'record');
  assert.equal(s.volts, 8);
  assert.equal(s.brake, 1);
  assert.equal(s.light.length, 0);
  sweep(s, volts);
  assert.deepEqual(
    s.light.map((r) => [r.volts, r.brake, r.amps, r.rpm]),
    [
      [8, 1, 0.08, 1400],
      [10, 1, 0.1, 1750],
      [12, 1, 0.12, 2100],
    ],
  );
  advance(s, 'ans1');
  assert.ok(s.warn);
  advance(s, 'ans0');
  advance(s, 'volts', 8);
  assert.equal(s.volts, 12);
  sweep(s, brakes);
  assert.deepEqual(
    s.fixed.map((r) => [r.amps, r.rpm]),
    [
      [0.12, 2100],
      [0.14, 2050],
      [0.16, 2000],
      [0.18, 1950],
      [0.2, 1900],
    ],
  );
});
test('Graph cursor, speed drop and torque question require correction before credit', () => {
  const s = readings();
  advance(s, 'move', 21);
  assert.equal(s.marker, 12);
  advance(s, 'check');
  assert.ok(s.warn);
  advance(s, 'move', 16);
  advance(s, 'check');
  assert.equal(s.stage, 'drop');
  advance(s, 'check', 1900);
  assert.ok(s.warn);
  advance(s, 'check', 200);
  assert.equal(s.stage, 'why');
  advance(s, 'ans2');
  assert.ok(s.warn);
  advance(s, 'ans0');
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
});
test('Free practice preserves the original data and reports. Brake and supply changes have opposite speed trends.', () => {
  const s = readings();
  advance(s, 'move', 16);
  advance(s, 'check');
  advance(s, 'check', 200);
  advance(s, 'ans0');
  assert.equal(earned(s.errors), 3);
  const langs = [(a, b) => a, (a, b) => b],
    reports = () => langs.map((t) => chart(s, t, true));
  const before = reports();
  assert.ok(
    before.every((svg) => svg.includes('0.160') && svg.includes('2000') && svg.includes('200 rpm')),
  );
  advance(s, 'explore');
  advance(s, 'run');
  for (const v of volts)
    for (const l of brakes) {
      advance(s, 'volts', v);
      advance(s, 'brake', l);
      advance(s, 'settled');
      assert.equal(s.volts, v);
      assert.equal(s.brake, l);
      advance(s, 'record');
      const row = sample(v, l);
      if (l > 1) {
        assert.ok(row.rpm < sample(v, l - 1).rpm);
        assert.ok(row.amps > sample(v, l - 1).amps);
      }
      if (v > 8) assert.ok(row.rpm > sample(v - 2, l).rpm);
    }
  assert.deepEqual(reports(), before);
});
