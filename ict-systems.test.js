import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, systemCourse, allocated, fileMask, schedule, translate } from './src/ict/systems.js';
import { machine, systemModel, systemView } from './src/ict/system-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('App switches account for OS, editor and calculator independently', () => {
  assert.deepEqual(
    [0, 1, 2, 3].map((v) => machine('taskDesk', 0, v).free),
    [384, 352, 288, 256],
  );
  assert.equal(machine('taskDesk', 2, 2).free, 288);
});
test('Only free blocks contribute to reserved capacity', () => {
  assert.deepEqual(allocated(fileMask), [2, 5, 9]);
  for (let i = 0; i < 1024; i++) {
    const s = machine('blockStore', 1, i);
    assert.equal(s.capacity, 4 * [2, 5, 9].filter((x) => s.blocks.includes(x)).length);
  }
  assert.equal(machine('blockStore', 0, 5).capacity, 12);
  assert.equal(systemCourse(en).blockStore.steps[2].answer, 12 - 10);
});
test('After I/O, P becomes ready before the CPU switches back', () => {
  assert.equal(machine('processRail', 3, 2, 0).event, 3);
  assert.equal(machine('processRail', 3, 2, 0.5).event, 4);
  assert.equal(machine('processRail', 3, 2, 1).event, 5);
});
test('Two-process schedule matches 2 ms Round Robin and uninterrupted FCFS', () => {
  const rr = schedule(2);
  assert.equal(rr.slots.join(''), 'PPQQPPQP');
  assert.deepEqual(rr.end, [8, 7]);
  assert.deepEqual(rr.wait, [3, 4]);
  assert.equal(rr.mean, 3.5);
  assert.equal(schedule(5).mean, 2.5);
  assert.throws(() => schedule(0), RangeError);
  for (let slice = 1; slice <= 5; slice++) {
    const { slots, end } = schedule(slice);
    assert.equal(slots.indexOf('Q'), slice);
    assert.deepEqual(
      end,
      ['P', 'Q'].map((c) => slots.lastIndexOf(c) + 1),
    );
  }
});
test('Page boundaries and MMU translation keep the offset', () => {
  assert.deepEqual(translate(2500, 5), { page: 2, offset: 452, physical: 5572 });
  assert.equal(translate(1023, 0).page, 0);
  assert.equal(translate(1024, 0).offset, 0);
  assert.equal(translate(3072, null).physical, null);
});
test('ICT 05 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[4],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      [26, 27, 28, 29, 30],
    );
    for (const job of lab.jobs) {
      const lesson = systemCourse(t)[job.id];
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
          const frame = (p) => systemModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(systemView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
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
test('Operating Systems awards 500 XP once and leaves previous activity scores intact', () => {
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
