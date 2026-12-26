import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, analysisCourse } from './src/ict/analysis.js';
import { analysisState, analysisModel, analysisView, testSize } from './src/ict/analysis-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Booking feedback closes the gate at eight and never overbooks', () => {
  for (let n = 0; n <= 5; n++) {
    const s = analysisState('seatGate', 2, n);
    assert.equal(s.free, Math.max(0, 2 - n));
    assert.equal(s.free + s.booked, 8);
  }
  assert.equal(analysisState('reportDesk', 2, 6).total, 26);
});
test('The revised prototype permits exactly one workshop and the booking key blocks duplicates', () => {
  assert.deepEqual(analysisState('formTrial', 0, 5).selected, [true, false, true]);
  for (let i = 1; i <= 3; i++) {
    const { selected, radio } = analysisState('formTrial', 2, i);
    assert.ok(radio && selected[i - 1]);
    assert.equal(selected.filter(Boolean).length, 1);
  }
  assert.deepEqual(analysisState('releasePath', 1, 6).keys, [true, true, false]);
  for (let n = 0; n < 6; n++) assert.equal(analysisState('releasePath', 3, n).saved, Number(n > 0));
});
test('Higher support costs delay break-even by a year', () => {
  for (const [step, years] of [
    [1, 3],
    [2, 4],
  ]) {
    assert.equal(analysisState('costPlan', step, years).balance, 0);
    assert.ok(analysisState('costPlan', step, years - 1).balance < 0);
  }
});
test('Separate incoming request, store write and outbound confirmation', () => {
  assert.deepEqual(analysisState('bookingFlow', 1, 6).flow, [true, true, false]);
  assert.deepEqual(analysisState('bookingFlow', 2, 1).flow, [false, false, true]);
  assert.deepEqual(analysisState('fieldRules', 2, 6).refs, [true, true, false]);
});
test('A group of 20 is the sole failing case and the repaired rule passes all inputs', () => {
  for (let i = 0; i <= 21; i++) {
    assert.equal(testSize(i, false).pass, i !== 20);
    assert.equal(testSize(i, true).pass, true);
  }
  assert.deepEqual(analysisState('edgeTests', 3, 14).inputs, [false, true, true, true, false]);
});
test('Restoring existing IDs again adds no rows, and 80% feature coverage can miss the required check', () => {
  assert.equal(analysisState('rolloutDesk', 1, 10).count, 118);
  assert.equal(analysisState('rolloutDesk', 1, 5).count, 120);
  const s = analysisState('packageFit', 0, 30);
  assert.equal(s.fit, 80);
  assert.equal(s.features[4], false);
});
test('ICT 07 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[6],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 10 }, (_, i) => i + 44),
    );
    for (const job of lab.jobs) {
      const lesson = analysisCourse(t)[job.id];
      assert.equal(lesson.steps.length, 4);
      for (const [n, v, why] of lesson.demo) {
        const q = lesson.steps[n];
        if (t === si) for (const text of [q.prompt, why]) assert.match(text, /[අ-ෆ]/);
        if (q.dial) {
          const { min, max, start, step } = q.dial;
          assert.ok(v !== start && v >= min && v <= max && (v - min) % step === 0);
          if (q.bitLabels) assert.equal(max - min + 1, 2 ** q.bitLabels.length);
        } else assert.ok(q.choices[v]);
        for (let i = 0; i < 8; i++) {
          const frame = (p) => analysisModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(analysisView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 50);
  }
});
test('Systems Analysis awards 1000 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 30, count: 10, xp: 1000 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});
