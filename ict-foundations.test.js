import { ictUnits } from './src/ict/guide.js';
import test from 'node:test';
import { unlocked, award, totals } from './src/sft/progress.js';
import assert from 'node:assert/strict';
import { jobs, foundationsCourse } from './src/ict/foundations.js';
import { foundationsModel, foundationsView } from './src/ict/foundations-models.js';
import { subjectWorkshops } from './src/sft/library.js';
const en = (a) => a,
  si = (_, b) => b,
  course = foundationsCourse(en);
test('ICT gate totals, validated scores and moisture gap match their readings', () => {
  assert.deepEqual(
    course.gateCounts.steps.slice(1, 3).map((q) => q.answer),
    [25, 5],
  );
  assert.deepEqual(captions(foundationsModel('gateCounts', 2, 5), en), [
    'Occupied',
    '25',
    'Capacity',
    '30',
    'Free',
    '5',
  ]);
  assert.deepEqual(captions(foundationsModel('scoreAudit', 1, 19), en), [
    'A',
    '16',
    'B',
    '19',
    'C',
    '12',
  ]);
  assert.equal(course.scoreAudit.steps[1].answer, 14);
  assert.equal(course.gardenLink.steps[1].answer, 6);
  assert.equal(subjectWorkshops('it', en).length, ictUnits.length + 7);
});
test('ICT 01 has bilingual demos, corrections and 35 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[0],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.ok(c.steps.length >= 3);
      assert.deepEqual(
        c.demo,
        c.steps.map((q, i) => [i, q.answer, q.why]),
      );
      for (const q of c.steps) {
        if (q.dial) {
          const { min, max, step, start } = q.dial;
          assert.ok(q.answer >= min && q.answer <= max && q.answer !== start);
          assert.ok(Math.abs((q.answer - min) / step - Math.round((q.answer - min) / step)) < 1e-9);
        } else assert.ok(q.choices[q.answer]);
        if (t === si) for (const s of [q.prompt, q.why]) assert.match(s, /[අ-ෆ]/);
      }
      const quiz = lab.questions(job);
      assert.equal(quiz.length, 5);
      for (const q of quiz) {
        assert.ok(q.type.endsWith(job.code));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const s of [q.prompt, q.reason]) assert.match(s, /[අ-ෆ]/);
        prompts.add(q.prompt);
      }
    }
    assert.equal(prompts.size, 35);
  }
});

function captions(f, t) {
  const labels = [];
  const ctx = {
    save() {},
    moveTo() {},
    lineTo() {},
    stroke() {},
    restore() {},
    scale() {},
    beginPath() {},
    roundRect() {},
    fill() {},
    fillText(value, x, y) {
      assert.ok(x > 0 && x < 840 && y > 0 && y < 640);
      assert.ok(value);
      labels.push(value);
    },
  };
  f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
  return labels;
}

test('All seven models animate with working labels and selection pins in all eight views', () => {
  const translated = foundationsCourse(si);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => foundationsModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          if (course[id].steps[n].marked) {
            assert.deepEqual(
              f.pins.map((pin) => pin[2]),
              ['A', 'B', 'C'],
            );
            for (const [x, y] of f.pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
          }
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            const { content } = foundationsView(
              id,
              n,
              v,
              t,
              t === en ? course[id] : translated[id],
              p,
            );
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});

test('ICT Unit 1 unlocks in order and retains existing workshop scores', () => {
  const labs = subjectWorkshops('it', en);
  const earlier = labs.slice(ictUnits.length).flatMap((l) => l.jobs);
  const scores = Object.fromEntries(earlier.map((j) => [j.id, 2]));
  assert.equal(earlier.length, 7);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const [i, job] of jobs.entries()) {
    assert.ok(unlocked(job, scores, jobs));
    if (i + 1 < jobs.length) assert.ok(!unlocked(jobs[i + 1], scores, jobs));
    assert.equal(award(job, scores, 0, jobs).gain, 100);
    assert.equal(award(job, scores, 2, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 7, stars: 21, xp: 700 });
  assert.deepEqual(totals(scores, earlier), { count: 7, stars: 14, xp: 490 });
});
test('The library shelf tracks the whole slider range and retains the final loan count', () => {
  for (let v = 0; v <= 6; v++) {
    assert.equal(captions(foundationsModel('libraryFlow', 1, v), en).at(-1), String(v));
  }
  assert.equal(captions(foundationsModel('libraryFlow', 2, 2), en).at(-1), '4');
});
