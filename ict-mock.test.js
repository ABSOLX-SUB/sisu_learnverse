import test from 'node:test';
import assert from 'node:assert/strict';
import { topics } from './src/ict/revision-data.js';
import { finishAttempt } from './src/ict/paper-one.js';
import {
  answered, criteria, newMock, startSecond, closeDue, mockScore,
} from './src/ict/mock-data.js';

test('ICT mock papers have separate deadlines and no timer during the break', () => {
  const mock = newMock(100);
  assert.equal(startSecond(mock, 110), false);
  assert.equal(closeDue(mock, 7200099), false);
  assert.equal(closeDue(mock, 7200100), true);
  assert.equal(mock.one.attempt.expired, true);
  assert.equal(closeDue(mock, 9200100), false);
  assert.equal(mockScore(mock), null);
  assert.equal(startSecond(mock, 10000000), true);
  assert.equal(startSecond(mock, 10000100), false);
  assert.equal(mock.two.deadline, 15400000);
  assert.equal(closeDue(mock, 15399999), false);
  assert.equal(closeDue(mock, 15400000), true);
  assert.equal(closeDue(mock, 15400001, true), false);
  assert.equal(mock.two.expired, true);
  assert.equal(mockScore(mock).total, 0);
});

test('Both submitted papers and five self-assessments produce a score out of 100', () => {
  const mock = newMock(100);
  mock.one.attempt.answers.fill(0);
  finishAttempt(mock.one, 1000, true);
  startSecond(mock, 2000);
  mock.two.cases.forEach((c, i) => {
    const topic = topics[i];
    assert.equal(criteria[topic.q].length, 5);
    assert.ok(criteria[topic.q].every(s => s.split('~').length === 2));
    topic.checks.forEach((q, j) => {
      assert.deepEqual([...c.order[j]].sort(), [0, 1, 2]);
      c.answers[j] = q[2] === null ? q[1] : 0;
    });
    c.text = topic.solution;
    assert.equal(answered(c), 5);
  });
  assert.equal(mockScore(mock), null);
  closeDue(mock, 3000, true);
  assert.equal(mock.two.expired, false);
  assert.equal(mockScore(mock).total, null);
  assert.equal(mockScore(mock).second, 25);
  mock.two.cases.forEach((c, i) => {
    assert.equal(mockScore(mock).pending, i);
    c.marks = Array(5).fill(true);
    c.marked = true;
  });
  const saved = JSON.parse(JSON.stringify(mock));
  assert.equal(mockScore(saved).total, 100);
  saved.two.cases[1].marks[2] = false;
  assert.equal(mockScore(saved).total, 99);
  assert.equal(mockScore(newMock(5000)), null);
  assert.equal(mockScore(mock).total, 100);
});

test('Blank responses earn zero and pending self-assessments survive a reload', () => {
  const mock = newMock(0);
  mock.one.attempt.answers[0] = 0;
  mock.one.attempt.answers[1] = 3;
  finishAttempt(mock.one, 200, true);
  startSecond(mock, 300);
  const [a,b] = mock.two.cases;
  a.text = '  ';
  a.answers = {0: 0, 1: 2, 4: ' '};
  assert.equal(answered(a), 2);
  b.text = 'Buyer ↔ Help';
  b.marks[0] = true;
  closeDue(mock, 400, true);
  const saved = JSON.parse(JSON.stringify(mock));
  assert.equal(mockScore(saved).pending, 1);
  assert.equal(mockScore(saved).written, 0);
  saved.two.cases[1].marked = true;
  assert.equal(mockScore(saved).total, 3);
});
