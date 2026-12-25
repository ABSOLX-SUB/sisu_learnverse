import test from 'node:test';
import assert from 'node:assert/strict';
import { job, initial, advance, sample, reading, estimate } from './src/et/bridge-state.js';
import { diagram, scope, report, traces } from './src/et/bridge-diagram.js';
import { analogueJobs, bridgePeak } from './src/et/analogue.js';
import { earned, bank, canPlay } from './src/et/workshop.js';
const en = (a) => a,
  si = (_, b) => b;
function play(s, ...events) {
  for (const e of events)
    if (typeof e === 'number') advance(s, 'check', e);
    else advance(s, e);
  return s;
}
const trace = ['d1', 'd2', 'reverse', 'd3', 'd4', 'two'];
const tune = () => play(initial(), ...trace, 'power', 'record', 100, 7.1, 'power', 'plus');
function finish() {
  const s = tune();
  advance(s, 'cap', 1000);
  return play(s, 'power', 'record', 'load', 'power', 'record', 'compare');
}
test('both bridge directions must be traced before starting the supply', () => {
  const s = play(initial(), 'd3', 'power');
  assert.equal(s.errors, 1);
  assert.equal(s.power, false);
  play(s, 'd1', 'd1', 'd4');
  assert.equal(s.warn, 'd2');
  play(s, 'd2', 'reverse', 'd3', 'd4', 'four');
  assert.equal(s.warn, 'pairs');
  assert.equal(s.half, 1);
  play(s, 'two', 'power', 'record', 'record', 50);
  assert.equal(s.log.length, 1);
  assert.equal(s.warn, 'frequency');
  play(s, 100, 8.5);
  assert.equal(s.warn, 'peak');
  play(s, 7.1, 'power', 'minus');
  assert.equal(s.warn, 'polarity');
  assert.equal(s.cap, 0);
  assert.equal(s.power, false);
});
test('two conducting diode drops and two peaks for each 50 Hz cycle', () => {
  const s = initial();
  const a = sample(s, 5),
    b = sample(s, 15);
  assert.ok(a.ac > 0 && b.ac < 0);
  assert.equal(a.out, bridgePeak);
  assert.equal(b.out, a.out);
  assert.equal(sample(s, 10).out, 0);
  assert.equal(reading(s).mean.toFixed(2), '4.08');
});
test('ripple target and heavier load are enforced with supply off for setup', () => {
  const s = tune();
  play(s, 'power');
  assert.equal(s.warn, 'tune');
  assert.equal(s.power, false);
  for (const val of [-1, 0, 50, 2001, 750, NaN]) advance(s, 'cap', val);
  assert.equal(s.cap, 500);
  advance(s, 'cap', 1000);
  play(s, 'power', 'load', 'record', 'power');
  assert.equal(s.warn, 'load');
  assert.equal(s.power, false);
  assert.equal(s.log[1].load, 50);
  play(s, 'load', 'power', 'record', 'half');
  assert.equal(s.warn, 'compare');
  assert.equal(s.stage, 'compare');
  play(s, 'compare');
  assert.equal(s.stage, 'won');
  assert.deepEqual(
    s.log.map((r) => r.pp.toFixed(2)),
    ['7.09', '0.50', '1.00'],
  );
  assert.ok(s.log[1].mean > s.log[2].mean && s.log[2].mean > s.log[0].mean);
});
test('smoothed waveform covers the rectified input and follows the lab estimate across dial settings', () => {
  for (const load of [50, 100])
    for (let cap = 200; cap <= 2000; cap += 100) {
      const s = { cap, load, zoom: true, power: true };
      const { output } = traces(s);
      assert.ok(output.every((y) => y >= 254 && y <= 426));
      let min = Infinity;
      for (let i = 0; i <= 10000; i++) {
        const { raw, out } = sample(s, i / 1000);
        assert.ok(out >= raw && out <= bridgePeak);
        min = Math.min(out, min);
      }
      assert.ok(Math.abs(bridgePeak - min - estimate(s)) < 0.002);
    }
});
test('free mode shows capacitor discharge and keeps the original record in both languages', () => {
  const s = finish();
  const data = report(s, en);
  assert.match(report(s, si), /සේතු/);
  play(s, 'free', 'power');
  assert.match(diagram(s, en, true), /C1 supplies the load/);
  assert.match(scope(s, si), /භාර/);
  advance(s, 'cap', 0);
  assert.equal(s.warn, 'off');
  assert.equal(s.cap, 1000);
  play(s, 'power', 'load');
  advance(s, 'cap', 0);
  assert.equal(s.cap, 0);
  assert.equal(report(s, en), data);
  assert.equal(s.errors, 0);
});
test('ET 3.3.1 is unlocked by 3.2.1 and leads to 3.3.2', () => {
  const student = {};
  assert.equal(job.page, 51);
  assert.equal(job.key, 'core-13-3.3.1');
  assert.equal(canPlay(student, analogueJobs, 1), false);
  bank(student, analogueJobs[0], 2);
  assert.equal(canPlay(student, analogueJobs, 1), true);
  assert.equal(canPlay(student, analogueJobs, 2), false);
  bank(student, job, earned(finish().errors));
  assert.equal(student.yard[job.key], 3);
  assert.equal(canPlay(student, analogueJobs, 2), true);
  assert.equal(analogueJobs[2].code, '3.3.2');
});
