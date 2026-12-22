import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import { jobs, livestockCourse } from './src/ag/livestock.js';
import { livestockModel, livestockView, livestockCampus } from './src/ag/livestock-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = livestockCourse(en);

test('AG 15 follows lessons 57–70 on pages 60–73', () => {
  assert.equal(subjectWorkshops('agriculture', en)[14].jobs, jobs);
  assert.equal(jobs.length, 14);
  assert.equal(new Set(jobs.map((j) => j.id)).size, 14);
  jobs.forEach((j, i) => assert.deepEqual([j.grade, j.page, j.code], [13, 60 + i, String(57 + i)]));
  assert.equal(agUnits[14].last, 73);
  assert.ok(agCount >= 70);
});

test('Quantities use the correct basis for feed, growth and output', () => {
  const values = (id) => course[id].steps.filter((q) => q.dial).map((q) => q.answer);
  assert.deepEqual(values('herdClimate'), [12 - 10, Number((200 / 12).toFixed(1))]);
  assert.deepEqual(values('forageMass'), [20 * 0.2, 5 * 0.85]);
  assert.deepEqual(values('forageStore'), [600 * 0.1, 600 * 0.9, 540 / 18]);
  assert.deepEqual(values('calfLog'), [(38 - 28) / 20, (46 - 38) / 20]);
  assert.deepEqual(values('cycleLog'), [22 - 1, 43 + (43 - 22)]);
  assert.deepEqual(values('breedLog'), [(8 + 12) / 2, (100 * (11 - 10)) / 10]);
  assert.deepEqual(values('milkSolids'), [500 * 0.13, 500 * 0.04, 65 - 20]);
  assert.deepEqual(values('milkRoute'), [(100 * (10 - 7)) / 10]);
  assert.deepEqual(values('henRate'), [(68 * 100) / 80, (80 * 100) / 100]);
  assert.deepEqual(values('broilerFeed'), [170 / 100, 190 / 100]);
});

test('Both egg sections have the same shell and B has a larger air cell', () => {
  const f = livestockModel('eggView', 1, -1, -0.21);
  const count = (colour, side) =>
    f.parts.filter((a) => a[6] === colour && Math.sign(a[0]) === side).length;
  assert.ok(count('cc864f', 1) > 0);
  assert.equal(count('cc864f', 1), count('cc864f', -1));
  assert.ok(count('36b9ea', 1) > count('36b9ea', -1));
});
test('AG 15 opens sequentially and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  assert.equal(unlocked(jobs[1], scores, jobs), false);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 14, stars: 42, xp: 1400 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 15 has bilingual demos, corrections and 70 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[14],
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
    assert.equal(prompts.size, 70);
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

test('All 14 models animate with working labels and selection pins in all eight views', () => {
  const translated = livestockCourse(si);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = livestockCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 14);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => livestockModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          const q = course[id].steps[n];
          if (q.marked)
            assert.deepEqual(
              f.pins.map((a) => a[2]),
              q.choices.map((_, i) => 'ABC'[i]),
            );
          for (const [x, y] of f.pins) assert.ok(x > 30 && x < 810 && y > 150 && y < 610);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            const { content } = livestockView(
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

test('All three chick distributions can be observed before answering', () => {
  const chicks = (f) => f.parts.filter((a) => a[6] === 'e89214').map((a) => a.slice(0, 3));
  for (let i = 0; i < 3; i++) {
    const ref = chicks(livestockModel('chickSpread', i, i));
    assert.equal(ref.length, 30);
    assert.deepEqual(chicks(livestockModel('chickSpread', i, -1)), ref);
  }
});
