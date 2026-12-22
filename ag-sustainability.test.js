import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  sustainabilityCourse,
  farms,
  efficiency,
  budget,
  rotation,
  plans,
  crops,
} from './src/ag/sustainability.js';
import {
  sustainabilityModel,
  sustainabilityView,
  sustainabilityCampus,
} from './src/ag/sustainability-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = sustainabilityCourse(en);

test('AG 17 follows lessons 77–78 on pages 80–81', () => {
  assert.equal(subjectWorkshops('agriculture', en)[16].jobs, jobs);
  assert.equal(jobs.length, 2);
  assert.equal(new Set(jobs.map((j) => j.id)).size, 2);
  jobs.forEach((j, i) => assert.deepEqual([j.grade, j.page, j.code], [13, 80 + i, String(77 + i)]));
  assert.equal(agUnits[16].last, 81);
  assert.ok(agCount >= 78);
});

test('Water use, productivity and the comparison scenario stay distinct', () => {
  const [a, b] = farms;
  assert.deepEqual(farms.map(efficiency), [20, 25]);
  assert.ok(a.kg > b.kg);
  assert.deepEqual(
    course.waterAudit.steps.map((q) => q.answer),
    [20, 25, 1, 45, 2],
  );
  const rateAt = (v) => sustainabilityView('waterAudit', 3, v, en, course.waterAudit).content;
  assert.match(rateAt(36), /25 kg/);
  assert.equal(rateAt(45).match(/20 kg/g).length, 2);
  assert.match(rateAt(60), /15 kg/);
  assert.deepEqual(captions(sustainabilityModel('waterAudit', 3, 45), en), [
    'A',
    '1000 kg · 50 m³',
    'B',
    '900 kg · 45 m³',
  ]);
  assert.equal(captions(sustainabilityModel('waterAudit', 4, -1), en)[3], '900 kg · 36 m³');
});
test('Every plot changes family twice and both seasonal budgets use the chosen crops', () => {
  for (const i of [0, 1])
    assert.deepEqual(
      new Set(rotation.map((pair) => pair[i])),
      new Set(['bean', 'maize', 'cabbage']),
    );
  assert.deepEqual(rotation.map(budget), [
    { water: 30, hours: 10 },
    { water: 36, hours: 16 },
    { water: 42, hours: 14 },
  ]);
  assert.deepEqual(
    course.rotationPlan.steps.map((q) => q.answer),
    [3, 2, 42, 14, 1, 2],
  );
  for (const t of [en, si]) {
    const lesson = sustainabilityCourse(t).rotationPlan;
    for (const n of [0, 1]) {
      for (const [i, pair] of plans[n].entries()) {
        const view = sustainabilityView('rotationPlan', n, i + 1, t, lesson).content;
        const repeated = pair.some((key, j) =>
          rotation.slice(0, n + 1).some((prev) => prev[j] === key),
        );
        assert.equal(view.includes('↺'), repeated);
        assert.equal(view.match(/<tr>/g).length, n + 3);
        assert.equal(view.includes('undefined'), false);
        const labels = captions(sustainabilityModel('rotationPlan', n, i + 1), t);
        pair.forEach((key, j) =>
          assert.ok(labels[2 * j].includes(crops[key].name.split('~')[t === en ? 0 : 1])),
        );
      }
    }
  }
});
test('AG 17 opens sequentially and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  assert.equal(unlocked(jobs[1], scores, jobs), false);
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 2, stars: 6, xp: 200 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 17 has bilingual demos, corrections and 10 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[16],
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
    assert.equal(prompts.size, 10);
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

test('Both models animate with working labels and selection pins in all eight views', () => {
  const translated = sustainabilityCourse(si);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = sustainabilityCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 2);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => sustainabilityModel(id, n, v, angle, p);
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
            const { content } = sustainabilityView(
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
