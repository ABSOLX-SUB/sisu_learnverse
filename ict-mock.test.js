import test from 'node:test';
import assert from 'node:assert/strict';
import { topics } from './src/ict/revision-data.js';
import { finishAttempt } from './src/ict/paper-one.js';
import {
  answered, criteria, newMock, startSecond, closeDue, mockScore, mockHistory, mockFocus,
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
  assert.deepEqual(mockFocus(saved), { question: undefined, topic: null, low: 10 });
  saved.two.cases[1].marks[2] = false;
  assert.equal(mockScore(saved).total, 99);
  assert.equal(mockFocus(saved).topic, 1);
  assert.equal(mockHistory(saved).best, 99);
  assert.equal(mockHistory(saved).rows.length, 1);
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

test('History retains the best outside the latest eight attempts and counts each once', () => {
  let mock;
  for (const score of [50, 2, 3, 4, 5, 6, 7, 8, 9, 0]) {
    mock = newMock(0, mock);
    mock.one.attempt.answers.fill(0, 0, score);
    finishAttempt(mock.one, 1000, true);
    startSecond(mock, 2000);
    closeDue(mock, 3000, true);
  }
  const history = mockHistory(mock);
  assert.equal(history.count, 10);
  assert.equal(history.best, 50);
  assert.equal(history.delta, -9);
  assert.deepEqual(history.rows.map(r => r.total), [0, 9, 8, 7, 6, 5, 4, 3]);
  const next = newMock(4000, mock);
  assert.deepEqual(mockHistory(next), history);
  assert.equal(mockFocus(next), null);
  assert.ok(next.history.every(r => !('answers' in r) && !('text' in r)));
});

test('Old finished sheets have no invented dates and pending marks are excluded', () => {
  const mock = newMock(0);
  mock.one.attempt.answers[43] = 1;
  finishAttempt(mock.one, 1000, true);
  startSecond(mock, 2000);
  closeDue(mock, 3000, true);
  delete mock.two.submitted;
  assert.equal(mockHistory(mock).rows[0].date, undefined);
  assert.equal(mockFocus(mock).question, 43);
  mock.two.cases[0].text = 'Unmarked';
  assert.equal(mockFocus(mock), null);
  assert.deepEqual(mockHistory(newMock(5000, mock)).rows, []);
});
