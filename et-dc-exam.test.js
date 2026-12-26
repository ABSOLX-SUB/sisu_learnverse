import test from 'node:test';
import assert from 'node:assert/strict';
import { dcJobs } from './src/et/dc.js';
import { canPlay, bank } from './src/et/workshop.js';
import { motorLink } from './src/et/motor-state.js';
import { newExam, examAction, submitReady, decimal } from './src/et/dc-exam-state.js';
import { circuit, rows } from './src/et/fault-state.js';

const run = (s, ...commands) => commands.forEach((k) => examAction(s, k));
function scan(s) {
  examAction(s, 'current', '15');
  examAction(s, 'drop', '1,5');
  run(s, 'power', 'source');
  assert.equal(circuit(s).volts, 6);
  run(s, 's2', 's0', 's1', 's3', 'report');
}
test('station E uses lesson values, gates scoring and preserves the best attempt', () => {
  const j = dcJobs.at(-1);
  assert.equal(j.key, 'exam-12-E');
  assert.ok(motorLink({ hash: '#game/engineering', search: '?play=dc-exam' }, 'dc-exam'));
  const student = {};
  assert.equal(canPlay(student, dcJobs, 5), false);
  dcJobs.slice(0, 5).forEach((job) => bank(student, job, 1));
  assert.equal(canPlay(student, dcJobs, 5), true);
  const s = newExam();
  scan(s);
  assert.equal(s.index + 1, j.actions[1].target);
  assert.deepEqual(s.before, [2, 0, 2, 2]);
  assert.equal(circuit(s).current, 20);
  run(s, 'r1', 'short', 'submit');
  assert.equal(s.result.marks, 4);
  bank(student, j, s.result.stars);
  bank(student, j, 1);
  assert.equal(student.yard[j.key], 3);
});
test('reports are editable until submission and feedback is withheld until all four answers are submitted', () => {
  const s = newExam();
  run(s, 'power', 'submit');
  assert.equal(s.stage, 'predict');
  assert.equal(decimal(''), null);
  assert.equal(decimal('1.5 V'), null);
  scan(s);
  run(s, 'submit');
  assert.equal(s.result, null);
  run(s, 'r3', 'healthy', 'back', 'report');
  assert.equal(s.answers[2], 3);
  assert.ok(submitReady(s));
  assert.equal(s.result, null);
  examAction(s, 'current', '0');
  run(s, 'r1', 'submit');
  assert.deepEqual(s.result, { correct: [false, true, true, false], marks: 2, stars: 2 });
  examAction(s, 'current', '15');
  run(s, 'r2', 'open', 'prev', 'submit');
  assert.deepEqual(s.answers, ['0', '1,5', 1, 'healthy']);
  assert.equal(s.review, 0);
  run(s, 'reset');
  assert.deepEqual(s, newExam());
});
test('tip movement across nodes cannot count as separate readings', () => {
  const s = newExam();
  examAction(s, 'current', '15');
  examAction(s, 'drop', '1.5');
  run(s, 'power', 's1');
  assert.equal(s.stage, 'supply');
  run(s, 'source', 'detach0', 'p4');
  assert.equal(s.note, 'span');
  assert.ok(s.before.every((v) => v === null));
  run(s, 'p5', 's2', 's3', 's0', 'report');
  assert.equal(s.stage, 'scan');
  run(s, 'p2', 'p3', 'report');
  assert.equal(s.stage, 'report');
  assert.equal(s.before[1], 0);
});
test('each short or open case requires isolation, resistance test and verification of all four drops', () => {
  for (const fault of ['short', 'open'])
    for (const index of rows) {
      const s = newExam(index, fault);
      scan(s);
      assert.deepEqual(
        s.before,
        rows.map((i) => (fault === 'short' ? (i === index ? 0 : 2) : i === index ? 6 : 0)),
      );
      run(s, 'r' + index, fault, 'submit', 'next', 'next', 'next', 'next', 'ohms', 'remove');
      assert.equal(s.stage, 'isolate');
      assert.equal(s.ohms, false);
      run(s, 'power', 'ohms');
      assert.equal(s.ohms, false);
      run(s, 'remove', 'ohms', 'power');
      assert.equal(s.power, false);
      assert.ok(s.isolated && s.ohms);
      assert.equal(circuit(s).volts, null);
      run(s, 'restore', 'power', 's0', 's3', 's2', 's2');
      assert.equal(s.stage, 'verify');
      assert.equal(circuit(s).current, 15);
      run(s, 's1');
      assert.equal(s.stage, 'won');
      assert.equal(s.result.marks, 4);
      assert.deepEqual(s.after, [1.5, 1.5, 1.5, 1.5]);
      run(s, 'again');
      assert.notEqual(s.index, index);
      assert.notEqual(s.original, fault);
      assert.equal(s.result, null);
    }
});
