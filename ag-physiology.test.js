import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import {
  jobs,
  physiologyCourse,
  gross,
  net,
  rate,
  masses,
  days,
  leafIndex,
} from './src/ag/physiology.js';
import { physiologyModel, physiologyCampus, physiologyView } from './src/ag/physiology-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = physiologyCourse(en);
const answers = (id) => course[id].steps.map((q) => q.answer);
test('AG 07 matches guide pages and lesson sequence', () => {
  assert.equal(subjectWorkshops('agriculture', en)[6].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => j.page),
    [32, 33, 34, 35],
  );
  assert.deepEqual(
    jobs.map((j) => j.code),
    ['29', '30', '31', '32'],
  );
  assert.equal(agUnits[6].last, 35);
  assert.ok(agCount >= 32);
});
test('carbon losses, surplus and compensation point', () => {
  assert.deepEqual(gross.map(net), [-2, 4, 8]);
  assert.equal(net(answers('carbonBalance')[3]), 0);
  assert.deepEqual(answers('carbonBalance'), [1, 4, 8, 4]);
});
test('water, sugar and tip comparisons distinguish controls', () => {
  assert.deepEqual(answers('leafTransport'), [1, 2, 0, 1]);
  assert.deepEqual(answers('shootTips'), [0, 1, 1, 2]);
});
test('growth and area follow the five sample means', () => {
  assert.deepEqual(days, [0, 5, 10, 15, 20]);
  assert.deepEqual(masses, [1, 2, 8, 12, 13]);
  assert.deepEqual([0, 1, 2, 3].map(rate), [0.2, 1.2, 0.8, 0.2]);
  assert.equal(leafIndex(6, 2), 3);
  assert.deepEqual(answers('cropCurve'), [1, 1.2, 0.2, 3]);
});
test('Earlier scores do not unlock AG 07 stations or dilute their rewards', () => {
  const scores = { tapFlow: 3 };
  assert.equal(award(jobs[1], scores, 0, jobs), null);
  for (const j of jobs) {
    assert.ok(unlocked(j, scores, jobs));
    assert.equal(award(j, scores, 1, jobs).gain, 70);
    assert.equal(award(j, scores, 0, jobs).gain, 30);
    assert.equal(award(j, scores, 3, jobs).gain, 0);
  }
  assert.equal(scores.tapFlow, 3);
  assert.deepEqual(totals(scores, jobs), { count: 4, stars: 12, xp: 400 });
});
test('AG 07 has five questions per station and translated corrections in both languages', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[6],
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
          const units = (q.answer - q.dial.min) / q.dial.step;
          assert.ok(Math.abs(units - Math.round(units)) < 1e-8);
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
test('Physiology stations animate, show matching pins and render bilingual displays at every rotation', () => {
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const { pins } = physiologyCampus(angle);
    assert.equal(pins.length, 4);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs) {
      for (const [n, v] of course[id].demo) {
        const q = course[id].steps[n];
        const frame = (p) => physiologyModel(id, n, v, angle, p);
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
              translate() {},
              rotate() {},
              beginPath() {},
              roundRect() {},
              fill() {},
              fillText(x) {
                labels.push(x);
              },
            };
            f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
            assert.ok(labels.length);
            if (id === 'shootTips' || (id === 'leafTransport' && n >= 2))
              assert.deepEqual(labels.slice(-2), ['A', 'B']);
            const { content } = physiologyView(id, n, v, t, physiologyCourse(t)[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
    }
  }
});
