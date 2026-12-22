import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  climateCourse,
  rainSeries,
  depthMM,
  catchVolume,
  grossLitres,
} from './src/ag/climate.js';
import {
  climateModel,
  climateCampus,
  climateView,
  collectors,
  scaleReadings,
  weather,
} from './src/ag/climate-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = climateCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);
test('AG 02 follows the climate guide in order', () => {
  assert.equal(subjectWorkshops('agriculture', en)[1].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [9, 10, 11, 12],
  );
  assert.deepEqual(
    jobs.map((j) => j.topic),
    ['2.1', '2.2', '2.3', '2.4'],
  );
  assert.equal(agUnits[1].last, 12);
  assert.ok(agCount >= 9);
});
test('equal totals and unequal dry periods', () => {
  assert.deepEqual(
    rainSeries.map((xs) => xs.reduce((a, b) => a + b)),
    [80, 80],
  );
  assert.deepEqual(answers('monsoonPlots'), [2, 1, 80, grossLitres(20, 100)]);
  for (let i = 1; i <= 4; i++) assert.deepEqual(weather(0, i, 1).rain, [20, i === 1 ? 80 : 0]);
});
test('wind experiment interpolates the two observed losses', () => {
  assert.deepEqual(scaleReadings(1, 20, 0).mass, [50, 50]);
  assert.deepEqual(scaleReadings(1, 20, 0.5).mass, [45.5, 48]);
  assert.deepEqual(scaleReadings(1, 20, 1).mass, [41, 46]);
  assert.deepEqual(answers('windCloths'), [0, 20, 9, 5]);
});
test('both gauges read the same rainfall at every opening', () => {
  for (let a = 50; a <= 200; a += 10) {
    const [A, B] = collectors(2, a, 1);
    assert.deepEqual(A, { area: 100, volume: 120 });
    assert.equal(B.area, a);
    assert.equal(B.volume, catchVolume(12, a));
    assert.equal(depthMM(B.volume, B.area), 12);
  }
  assert.deepEqual(answers('schoolGauge'), [1, 12, 200, 1]);
  assert.deepEqual(answers('cropTerrain'), [0, 1, 1, 2]);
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
  assert.deepEqual(totals(scores, jobs), { count: 4, stars: 12, xp: 400 });
});
test('AG 02 has five questions per station and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[1],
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
        if (t === si) for (const v of [q.prompt, q.reason]) assert.match(v, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 20);
  }
});
test('Climate stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = climateCampus(angle);
    assert.equal(pins.length, 4);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => climateModel(id, n, v, angle, p);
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
            const { content } = climateView(id, n, v, t, climateCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});
