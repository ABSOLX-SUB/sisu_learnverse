import test from 'node:test';
import assert from 'node:assert/strict';
import { startAttempt, finishAttempt, summary } from './src/ict/paper-one.js';
import { revisionPlan, openDrill, checkDrill } from './src/ict/paper-one-plan.js';
import { items } from './src/ict/paper-one-data.js';
import { drills } from './src/ict/paper-one-drills.js';
import { ictWorkshops } from './src/ict/workshops.js';

test('Each Paper I question has a distinct bilingual follow-up and an ICT practical in its unit', () => {
  const workshops = ictWorkshops((x) => x);
  assert.equal(Object.keys(drills).length, items.length);
  assert.equal(
    new Set(Object.values(drills).map((x) => x.prompt + ' ' + x.sample)).size,
    items.length,
  );
  items.forEach((item, i) => {
    const drill = drills[i + 1];
    assert.ok(workshops[item.unit - 1].jobs.some((j) => j.id === drill.lesson));
    assert.notEqual(drill.prompt + drill.sample, item.prompt + item.sample);
    assert.ok(drill.why);
    assert.match(drill.prompt, /~.*[\u0d80-\u0dff]/);
    for (const lang of [0, 1]) {
      const labels = drill.choices.map((s) => s.split('~')[lang] ?? s);
      assert.equal(new Set(labels).size, 3);
      assert.ok(labels.every(Boolean));
    }
  });
});
test('Prioritise error rate on answered questions, then blanks and flagged correct answers, without duplicates', () => {
  const a = startAttempt(0);
  assert.equal(revisionPlan(a), null);
  openDrill(a, 0);
  assert.equal(a.revision, undefined);
  a.answers.fill(0);
  a.answers[0] = 1;
  a.answers[3] = 2;
  a.answers[4] = null;
  a.answers[5] = null;
  a.flags[3] = a.flags[4] = a.flags[8] = true;
  finishAttempt({ attempt: a }, 1, true);
  assert.deepEqual(revisionPlan(a).queue, [3, 0, 4, 5, 8]);
  openDrill(a, 9);
  assert.equal(a.revision, undefined);
  openDrill(a, 4);
  assert.equal(revisionPlan(JSON.parse(JSON.stringify(a))).next, 4);
});
test('Wrong answers need a retry. Solving all 50 changes neither exam results nor the best mark', () => {
  const a = startAttempt(0);
  const state = { attempt: a, best: 42 };
  finishAttempt(state, 7200001);
  const initial = summary(a);
  for (let n = 0; n < items.length; n++) {
    const i = revisionPlan(a).next;
    openDrill(a, i);
    checkDrill(a, a.revision.order.indexOf(2));
    checkDrill(a, a.revision.order.indexOf(0));
    assert.equal(revisionPlan(a).completed, n);
    assert.equal(revisionPlan(a).next, i);
    openDrill(a, i);
    checkDrill(a, a.revision.order.indexOf(0));
    assert.equal(revisionPlan(a).completed, n + 1);
  }
  assert.equal(revisionPlan(a).next, undefined);
  assert.equal(state.best, 42);
  assert.deepEqual(summary(a), initial);
  assert.equal(startAttempt(2).revision, undefined);
});
test('A perfect unflagged exam needs no remediation', () => {
  const a = startAttempt(0);
  a.answers.fill(0);
  finishAttempt({ attempt: a }, 100, true);
  assert.deepEqual(revisionPlan(a).queue, []);
});
