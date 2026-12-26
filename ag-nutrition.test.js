import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  nutritionCourse,
  bag,
  productMass,
  labelledMass,
  samples,
  dryMass,
  remainingN,
  plan,
} from './src/ag/nutrition.js';
import { nutritionModel, nutritionCampus, nutritionView } from './src/ag/nutrition-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = nutritionCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);
test('AG 04 follows the plant nutrition guide in order', () => {
  assert.equal(subjectWorkshops('agriculture', en)[3].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [20, 21, 22, 23],
  );
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['17', '18', '19', '20'],
  );
  assert.equal(agUnits[3].last, 23);
  assert.ok(agCount >= 20);
  assert.deepEqual(answers('leafClues'), [0, 1, 1, 2]);
});
test('label equivalents and product mass use percentage by weight', () => {
  assert.deepEqual(
    bag.grade.map((n) => labelledMass(bag.kg, n)),
    [6, 4, 8],
  );
  assert.deepEqual(answers('gradeBag'), [6, 4, 8, 20]);
  assert.equal(productMass(4.6, 46), 10);
  assert.equal(labelledMass(20, 46), 9.2);
});
test('dry matter excludes water and the crop budget counts available N only once', () => {
  assert.deepEqual(samples.map(dryMass), [4, 7]);
  assert.deepEqual(answers('organicCards'), [2, 1, 4, 7]);
  assert.equal(remainingN(plan), 40);
  assert.equal(remainingN({ ...plan, soil: 90 }), 0);
  assert.deepEqual(answers('nitrogenGap'), [55, 1, 40, 2]);
});
test('Earlier scores do not unlock AG 04 stations or dilute their rewards', () => {
  const scores = { waterHarvest: 3 };
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const j of jobs) {
    assert.ok(unlocked(j, scores, jobs));
    assert.equal(award(j, scores, 1, jobs).gain, 70);
    assert.equal(award(j, scores, 0, jobs).gain, 30);
    assert.equal(award(j, scores, 3, jobs).gain, 0);
  }
  assert.equal(scores.waterHarvest, 3);
  assert.deepEqual(totals(scores, jobs), { count: 4, stars: 12, xp: 400 });
});
test('AG 04 has five questions per station and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[3],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.equal(c.steps.length, 4);
      assert.deepEqual(
        c.demo,
        c.steps.map((q, i) => [i, q.answer, q.why]),
      );
      for (const q of c.steps) {
        if (q.dial) {
          assert.ok(q.answer >= q.dial.min && q.answer <= q.dial.max);
          assert.equal((q.answer - q.dial.min) % q.dial.step, 0);
          assert.notEqual(q.answer, q.dial.start);
        } else assert.ok(q.choices[q.answer]);
        if (t === si) for (const v of [q.prompt, q.why]) assert.match(v, /[අ-ෆ]/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.ok(q.type.endsWith(job.code));
        if (t === si) for (const v of [q.prompt, q.reason]) assert.match(v, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 20);
  }
});
test('Nutrition stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = nutritionCampus(angle);
    assert.equal(pins.length, 4);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => nutritionModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' step ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          assert.equal(f.pins.length, q.marked ? q.choices.length : 0);
          for (const part of f.parts)
            assert.ok(
              part.every((x, i) => (i === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = [];
            const ctx = {
              save() {},
              restore() {},
              scale() {},
              beginPath() {},
              moveTo() {},
              lineTo() {},
              stroke() {},
              quadraticCurveTo() {},
              roundRect() {},
              fill() {},
              fillText(x) {
                labels.push(x);
              },
            };
            f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
            assert.ok(labels.length);
            const { content } = nutritionView(id, n, v, t, nutritionCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});
