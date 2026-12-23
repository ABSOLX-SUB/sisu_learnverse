import test from 'node:test';
import assert from 'node:assert/strict';
import { items } from './src/ict/paper-one-data.js';
import { startAttempt, secondsLeft, summary, finishAttempt } from './src/ict/paper-one.js';

test('Paper I has fifty bilingual questions covering all fourteen units', () => {
  assert.equal(items.length, 50);
  assert.equal(new Set(items.map((x) => x.prompt)).size, 50);
  assert.deepEqual(
    [...new Set(items.map((x) => x.unit))],
    Array.from({ length: 14 }, (_, i) => i + 1),
  );
  for (const item of items) {
    assert.match(item.prompt, /~.*[\u0d80-\u0dff]/);
    assert.ok(item.why.length > 10);
    assert.equal(item.choices.length, 5);
    for (const lang of [0, 1]) {
      const labels = item.choices.map((s) => s.split('~')[lang] ?? s);
      assert.equal(new Set(labels).size, 5);
      assert.ok(labels.every(Boolean));
    }
  }
});
test('Saved order, flags, answers and deadline survive a reload', () => {
  const a = startAttempt(800);
  a.answers[2] = 0;
  a.answers[3] = 2;
  a.flags[2] = true;
  assert.equal(secondsLeft(a, 800), 7200);
  const restored = JSON.parse(JSON.stringify(a));
  assert.deepEqual(restored, a);
  assert.equal(secondsLeft(restored, 3600800), 3600);
  for (const order of restored.order) assert.deepEqual([...order].sort(), [0, 1, 2, 3, 4]);
  assert.deepEqual(summary(restored), { right: 1, wrong: 1, blank: 48, flagged: 1 });
});
test('The deadline finishes exactly once, and retries keep the best mark', () => {
  const state = { attempt: startAttempt(0) };
  state.attempt.answers.fill(0);
  assert.equal(finishAttempt(state, 7199999), false);
  assert.equal(finishAttempt(state, 7200000), true);
  assert.equal(state.attempt.expired, true);
  assert.equal(state.best, 50);
  assert.equal(finishAttempt(state, 7200010), false);
  state.attempt = startAttempt(8000000);
  assert.equal(summary(state.attempt).blank, 50);
  assert.equal(finishAttempt(state, 8100000, true), true);
  assert.equal(state.attempt.expired, false);
  assert.equal(state.best, 50);
});
