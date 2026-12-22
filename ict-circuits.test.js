import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, gray, mapMask, minterms, circuitCourse } from './src/ict/circuits.js';
import { circuitModel, signals, groupTerm, circuitView } from './src/ict/circuit-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('All truth table rows for the logic gates and equivalent circuits', () => {
  const rows = (id, n) => [0, 1, 2, 3].map((v) => signals(id, n, v)[1].join(''));
  assert.deepEqual(rows('gateTester', 0), ['000', '011', '011', '110']);
  assert.deepEqual(rows('gateTester', 2), ['111', '100', '100', '001']);
  assert.deepEqual(rows('gateTester', 3).slice(0, 2), ['001', '110']);
  assert.deepEqual(rows('logicMatch', 0), ['000', '000', '011', '101']);
  assert.deepEqual(rows('logicMatch', 1), ['000', '101', '110', '110']);
  assert.deepEqual(rows('logicMatch', 2), ['111', '001', '001', '001']);
  assert.deepEqual(rows('logicMatch', 3), ['001', '111', '111', '111']);
});
test('Gray order, corner wrap, overlap and invalid groups', () => {
  assert.deepEqual(gray, [0, 1, 3, 2, 4, 5, 7, 6]);
  const lesson = circuitCourse(en).karnaughTiles;
  assert.deepEqual(
    lesson.steps.slice(0, 3).map((q) => q.answer),
    [213, 85, 192],
  );
  assert.equal(groupTerm(85), 'C′');
  assert.equal(groupTerm(192), 'AB');
  assert.equal(groupTerm(255), '1');
  assert.equal(groupTerm(mapMask([1, 2])), null);
  assert.equal(groupTerm(213), null);
  for (let m = 0; m <= 255; m++) assert.equal(mapMask(minterms(m)), m);
});
test('Lamp interlock, half adder, full adder and edge-triggered memory', () => {
  const all = [0, 1, 2, 3, 4, 5, 6, 7];
  assert.equal(all.map((v) => signals('signalLamp', 0, v)[1][2]).join(''), '00101010');
  for (const v of all) {
    const count = (v >> 2) + ((v >> 1) & 1) + (v & 1);
    const word = count.toString(2).padStart(2, '0');
    if (v < 4) assert.equal(signals('carryClock', 0, v)[1][2], word);
    assert.equal(signals('carryClock', 1, v)[1][2], word);
  }
  assert.deepEqual(
    all.slice(0, 4).map((v) => signals('carryClock', 3, v)[1].join('')),
    ['100', '111', '011', '001'],
  );
});
test('ICT 04 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[3],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      [21, 22, 23, 24, 25],
    );
    for (const job of lab.jobs) {
      const lesson = circuitCourse(t)[job.id];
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
          const frame = (p) => circuitModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(circuitView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 25);
  }
});
test('Digital circuits awards 500 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 15, count: 5, xp: 500 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});
