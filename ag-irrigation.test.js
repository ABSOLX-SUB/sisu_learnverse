import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  irrigationCourse,
  mean,
  tap,
  flowLps,
  field,
  waterBudget,
  catches,
  lowOutlet,
} from './src/ag/irrigation.js';
import { irrigationModel, irrigationCampus, irrigationView } from './src/ag/irrigation-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = irrigationCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);
test('AG 06 follows lessons 25–28 in the irrigation guide', () => {
  assert.equal(subjectWorkshops('agriculture', en)[5].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [28, 29, 30, 31],
  );
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['25', '26', '27', '28'],
  );
  assert.equal(agUnits[5].last, 31);
  assert.ok(agCount >= 28);
});
test('tap timer converts L/s to L/min before calculating fill time', () => {
  assert.equal(mean(tap.seconds), 25);
  assert.equal(flowLps, 0.2);
  assert.deepEqual(answers('tapFlow'), [25, 1, 12, 25]);
  assert.equal(answers('tapFlow')[3] * flowLps * 60, tap.tank);
});
test('effective rain and delivery losses enter the budget once', () => {
  assert.deepEqual(waterBudget(field), {
    crop: 36,
    net: 24,
    gross: 32,
    litres: 16000,
    seconds: 8000,
  });
  assert.equal(waterBudget({ ...field, rain: 48 }).litres, 0);
  assert.equal(waterBudget({ ...field, efficiency: 1 }).litres, 12000);
  assert.deepEqual(answers('cropWater'), [36, 24, 32, 16000]);
});
test('four equal duration catches identify the low outlet and retain all four controls', () => {
  assert.equal(mean(catches), 265);
  assert.equal(catches[lowOutlet], 150);
  assert.deepEqual(answers('dripLine'), [2, 1, 265, 2]);
  assert.deepEqual(
    irrigationModel('dripLine', 3, -1).pins.map((pin) => pin[2]),
    ['A', 'B', 'C', 'D'],
  );
  assert.deepEqual(answers('rootDrain'), [0, 1, 1, 2]);
});
test('Earlier scores do not unlock AG 06 stations or dilute their rewards', () => {
  const scores = { seedbed: 3 };
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const j of jobs) {
    assert.ok(unlocked(j, scores, jobs));
    assert.equal(award(j, scores, 1, jobs).gain, 70);
    assert.equal(award(j, scores, 0, jobs).gain, 30);
    assert.equal(award(j, scores, 3, jobs).gain, 0);
  }
  assert.equal(scores.seedbed, 3);
  assert.deepEqual(totals(scores, jobs), { count: 4, stars: 12, xp: 400 });
});
test('AG 06 has five questions per station and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[5],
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
test('Irrigation stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = irrigationCampus(angle);
    assert.equal(pins.length, 4);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => irrigationModel(id, n, v, angle, p);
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
              roundRect() {},
              fill() {},
              fillText(x) {
                labels.push(x);
              },
            };
            f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
            assert.ok(labels.length);
            const { content } = irrigationView(id, n, v, t, irrigationCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});

test('dripper timer tracks collection and drainage labels wait for the answer', () => {
  const timed = (p) => irrigationView('dripLine', 2, 265, en, course.dripLine, p).content;
  assert.match(timed(1 / 3), /5 min/);
  assert.match(timed(1), /10 min/);
  assert.doesNotMatch(irrigationView('rootDrain', 3, 0, en, course.rootDrain).content, /Salt/);
  assert.match(irrigationView('rootDrain', 3, 2, en, course.rootDrain).content, /Salt/);
});
