import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import { jobs, soilCourse, coreState, shares, waterDepth, tests } from './src/ag/soil.js';
import { soilModel, soilCampus, soilView, moisture, pressReading } from './src/ag/soil-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = soilCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);

test('AG 03 matches lessons 10–16 without duplicating existing progress keys', () => {
  const labs = subjectWorkshops('agriculture', en);
  assert.equal(labs[2].jobs, jobs);
  const ids = labs.flatMap((l) => l.jobs.map((j) => j.id));
  assert.equal(ids.length, new Set(ids).size);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [13, 14, 15, 16, 17, 18, 19],
  );
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['10', '11', '12', '13', '14', '15', '16'],
  );
  assert.equal(agUnits[2].last, 19);
  assert.ok(agCount >= 16);
});
test('dry fractions share one denominator and add to 100%', () => {
  assert.deepEqual(shares, [50, 30, 20]);
  assert.deepEqual(answers('mineralMix'), [200, 50, 30, 20]);
  assert.equal(
    shares.reduce((a, b) => a + b),
    100,
  );
});
test('pressing the core keeps the solid volume and changes the pore volume', () => {
  assert.deepEqual(coreState(100), { solids: 50, pores: 50, bulk: 1.3, porosity: 50 });
  assert.deepEqual(coreState(80), { solids: 50, pores: 30, bulk: 1.625, porosity: 37.5 });
  assert.deepEqual(answers('corePress'), [1, 50, 80, 37.5]);
  for (let v = 60; v <= 100; v += 5)
    for (const p of [0, 0.5, 1]) {
      const r = pressReading(2, v, p);
      assert.equal(r.volume, 100 - (100 - v) * p);
      assert.equal(r.volume - r.pores, 50);
    }
});
test('root zone starts at 22% for refill and 15% for the available reserve', () => {
  assert.deepEqual(answers('rootReserve'), [30, 15, 60, 32]);
  assert.equal(moisture(2, 60, 0), 15);
  assert.equal(moisture(3, 32, 0), 22);
  assert.equal(moisture(3, 32, 0.5), 26);
  assert.equal(moisture(2, 60, 1), 30);
  assert.equal(moisture(3, 32, 1), 30);
  assert.equal(waterDepth(22 - 15) + waterDepth(30 - 22), 60);
  course.rootReserve.steps.forEach(({ dial }, n) => {
    for (const v of [dial.min, dial.start, dial.max])
      for (const p of [0, 0.5, 1]) {
        const percent = moisture(n, v, p);
        assert.ok(percent >= 0 && percent <= 40);
      }
  });
});
test('same pH can accompany different EC values and both trays receive the same rate', () => {
  assert.equal(tests[0].ph, tests[1].ph);
  assert.equal(tests[1].ec / tests[0].ec, answers('soilMeters')[2]);
  assert.equal(answers('coverTrays')[1], 10);
});
test('AG 01 scores do not unlock AG stations or dilute their rewards', () => {
  const scores = { waterHarvest: 3 };
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const j of jobs) {
    assert.ok(unlocked(j, scores, jobs));
    assert.equal(award(j, scores, 1, jobs).gain, 70);
    assert.equal(award(j, scores, 0, jobs).gain, 30);
    assert.equal(award(j, scores, 3, jobs).gain, 0);
  }
  assert.equal(scores.waterHarvest, 3);
  assert.deepEqual(totals(scores, jobs), { count: 7, stars: 21, xp: 700 });
});
test('AG 03 has five questions per station and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[2],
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
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.ok(q.type.endsWith(job.code));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const v of [q.prompt, q.reason]) assert.match(v, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 35);
  }
});
test('Soil stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = soilCampus(angle);
    assert.equal(pins.length, 7);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => soilModel(id, n, v, angle, p);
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
            const { content } = soilView(id, n, v, t, soilCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});
