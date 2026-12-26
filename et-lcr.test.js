import test from 'node:test';
import assert from 'node:assert/strict';
import { newLcr, lcrAction, impedance, readings, answers, steps } from './src/et/lcr-state.js';
import { lcrLesson } from './src/et/lcr-lesson.js';
import { bank, canPlay, earned } from './src/et/workshop.js';
import { acJobs } from './src/et/ac.js';
const run = (s, ...commands) => {
  for (const [k, v] of commands) lcrAction(s, k, v);
  return s;
};
const record = (s, k) => run(s, ['part', k], ['mode', k], ['record']);
function measured() {
  const s = run(newLcr(), ['start'], ['zero']);
  for (const k of ['R', 'L', 'C']) record(s, k);
  return s;
}
test('7.6.1 ideal 100 Ω, 10 mH, 1 µF sweep follows both frequency laws at every dial setting', () => {
  const s = newLcr();
  assert.deepEqual(readings, { R: '100 Ω', L: '10 mH', C: '1 µF' });
  for (let hz = 500; hz <= 3000; hz += 250) {
    run(s, ['hz', hz]);
    assert.equal(s.hz, hz);
    const { L, C, R } = impedance(hz);
    assert.equal(R, 100);
    assert.ok(Math.abs(L / hz - Math.PI * 0.02) < 1e-9);
    assert.ok(Math.abs(C * hz - 1e6 / (2 * Math.PI)) < 1e-8);
  }
  assert.equal(Math.round(impedance(1000).L), 63);
  assert.equal(Math.round(impedance(1000).C), 159);
  assert.equal(impedance(2000).L.toFixed(1), '125.7');
  assert.equal(impedance(2000).C.toFixed(1), '79.6');
});
test('7.6.1 requires zero compensation and the correct part and meter mode before logging each reading', () => {
  const s = run(newLcr(), ['hz', 3000], ['mode', 'C'], ['start'], ['record'], ['answer', 1]);
  assert.equal(s.stage, 'zero');
  assert.equal(s.hz, 1000);
  run(s, ['zero'], ['record']);
  assert.equal(s.note, 'setup');
  assert.equal(s.errors, 0);
  for (const k of ['R', 'L', 'C']) {
    const other = k === 'L' ? 'C' : 'L';
    assert.equal(s.part, null);
    assert.equal(s.mode, null);
    run(s, ['hz', 2000], ['zero'], ['answer', 1], ['part', other], ['mode', other], ['record']);
    assert.equal(s.stage, k);
    assert.equal(s.hz, 1000);
    assert.equal(s.note, 'part' + k);
    run(s, ['part', k], ['record']);
    assert.equal(s.note, 'mode' + k);
    run(s, ['mode', k], ['record']);
  }
  assert.equal(s.stage, 'henry');
  assert.equal(s.errors, 6);
});
test('7.6.1 every distractor has an English and Sinhala explanation and a correct retry', () => {
  const s = measured();
  for (const [key, correct] of Object.entries({ henry: 1, xl: 2, farad: 0, xc: 1, predict: 2 })) {
    assert.equal(s.stage, key);
    for (const index of [0, 1, 2].filter((i) => i !== correct)) {
      run(s, ['answer', index]);
      assert.equal(s.note, key + index);
      assert.ok(lcrLesson((en) => en).hints[s.note]);
      assert.match(lcrLesson((_, si) => si).hints[s.note], /[\u0d80-\u0dff]/);
    }
    run(s, ['answer', correct]);
    assert.equal(s.note, '');
  }
  assert.equal(s.stage, 'tune');
  assert.equal(s.errors, 10);
  assert.deepEqual(Object.keys(answers), steps.slice(5, 10));
  run(s, ['hz', NaN], ['hz', 1251], ['hz', 3500], ['check']);
  assert.equal(s.hz, 1000);
  assert.equal(s.note, 'tune');
  run(s, ['hz', 500], ['check']);
  assert.equal(s.note, 'lower');
  run(s, ['hz', 2000], ['check']);
  assert.equal(s.stage, 'won');
  assert.equal(earned(s.errors), 1);
  run(s, ['reset']);
  assert.deepEqual(s, newLcr());
});
test('7.6.1 unlocks after the coil and opens the series RC practical on completion', () => {
  const student = {};
  for (const job of acJobs.slice(0, 4)) bank(student, job, 3);
  assert.ok(!canPlay(student, acJobs, 5));
  bank(student, acJobs[4], 2);
  assert.ok(canPlay(student, acJobs, 5));
  assert.ok(!canPlay(student, acJobs, 6));
  const s = run(measured(), ...[1, 2, 0, 1, 2].map((i) => ['answer', i]), ['hz', 2000], ['check']);
  assert.equal(s.stage, 'won');
  bank(student, acJobs[5], earned(s.errors));
  assert.equal(student.yard['core-12-7.6.1'], 3);
  assert.equal(acJobs[6].code, '7.6.2');
  assert.ok(canPlay(student, acJobs, 6));
});
