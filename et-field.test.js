import test from 'node:test';
import assert from 'node:assert/strict';
import { sliderCrank, fieldLabs, frame, newSession, submit } from './src/et/field-course.js';
import { bank, canPlay, best } from './src/et/workshop.js';
import { workshopCorrection } from './src/et/feedback.js';

test('45 field labs have unique activity keys and stable launch IDs', () => {
  assert.equal(fieldLabs.length, 45);
  for (const key of [(l) => l.job.key, (l) => l.id, (l) => l.slug + '/' + l.code])
    assert.equal(new Set(fieldLabs.map(key)).size, 45);
});
function validScene(data) {
  assert.ok(data.parts.length > 0);
  for (const part of data.parts) {
    assert.ok(part.slice(0, 6).every(Number.isFinite), JSON.stringify(part));
    assert.match(part[6], /^[0-9a-f]{6}$/i);
  }
}
for (const lab of fieldLabs) {
  const { job, experiment: e } = lab;
  test(lab.id + ' · end-to-end guided steps and feedback', () => {
    const state = newSession(job);
    for (const [index, a] of job.actions.entries()) {
      assert.equal(state.index, index);
      const rendered = frame(lab, state, false);
      validScene(rendered);
      if (a.kind === 'place') assert.equal(rendered.anchors.length, a.count);
      if (a.kind === 'switches' && a.labels) assert.equal(rendered.anchors.length, a.labels.length);
      if (a.kind !== 'place') {
        const wrong = a.kind === 'tool' ? 1 : a.kind === 'switches' ? a.target ^ 1 : a.target + 1;
        const copy = { ...state };
        assert.equal(submit(job, copy, wrong), 'retry');
        assert.equal(copy.errors, 1);
        assert.equal(copy.index, index);
        for (const t of [(en) => en, (_, si) => si]) {
          const feedback = workshopCorrection(a, wrong, [], t);
          assert.ok(feedback.answer && feedback.reason && feedback.retry);
        }
      }
      for (let i = 0; i < (a.count || 1); i++) {
        const choice = a.kind === 'place' ? i : a.kind === 'tool' ? 0 : a.target;
        const verdict = submit(job, state, choice);
        if (i + 1 < a.count) assert.equal(verdict, 'partial');
      }
    }
    assert.ok(state.finished);
    assert.equal(state.score, 3);
    assert.equal(state.log.length, job.actions.length);
    assert.equal(submit(job, state, 0), undefined);
    validScene(frame(lab, state, false));
  });
  test(lab.id + ' · explore the range without changing graded progress', () => {
    const state = newSession(job);
    for (let i = 0; i <= Math.round((e.max - e.min) / e.step); i++) {
      const v = +(e.min + i * e.step).toFixed(5);
      assert.ok(Number.isFinite(e.evaluate(v)));
      const data = frame(lab, { ...state, trialValue: v }, true);
      validScene(data);
      if (lab.panel)
        assert.match(
          lab.panel(job.id, data.pose, data.value, [], (en) => en, true, false, true),
          /^<svg/,
        );
    }
    assert.deepEqual(state, newSession(job));
  });
}
test('Banking results retains best stars and unlocks in order', () => {
  const student = {};
  for (const slug of new Set(fieldLabs.map((l) => l.slug))) {
    const jobs = fieldLabs.filter((l) => l.slug === slug).map((l) => l.job);
    jobs.forEach((job, i) => {
      assert.ok(canPlay(student, jobs, i));
      assert.ok(!canPlay(student, jobs, i + 1));
      bank(student, job, 2);
      bank(student, job, 1);
      assert.equal(best(student, job), 2);
    });
  }
});

test('Piston travel stays within the 80 mm stroke while the connecting rod holds its length', () => {
  for (let a = 0; a <= 360; a++) {
    const { x, y, travel } = sliderCrank(a);
    assert.ok(Math.abs(Math.hypot(x, 184 - travel - y) - 144) < 1e-9);
    assert.ok(travel >= 0 && travel <= 80);
  }
  assert.equal(sliderCrank(0).travel, 0);
  assert.equal(sliderCrank(180).travel, 80);
});
test('The comparator boundary and hydraulic displacement match the instruments', () => {
  const calc = (id) => fieldLabs.find((l) => l.id === id).experiment.evaluate;
  assert.equal(calc('light-sensor')(5.6), 0);
  assert.equal(calc('light-sensor')(5.7), 1);
  assert.equal(calc('hydraulic-lift')(20), 5);
  assert.equal(calc('tree-height')(45).toFixed(2), '11.50');
  assert.equal(calc('torque-return')(80), 20);
  assert.equal(calc('flow-rate')(15), 1.5);
});
