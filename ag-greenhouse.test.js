import test from 'node:test';
import assert from 'node:assert/strict';
import { agCount, agUnits } from './src/ag/guide.js';
import { jobs, before, after, gap, reduction, greenhouseCourse } from './src/ag/greenhouse.js';
import {
  ventState,
  greenhouseCampus,
  greenhouseModel,
  greenhouseView,
} from './src/ag/greenhouse-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';

const en = (a) => a,
  si = (_, b) => b;
const lesson = greenhouseCourse(en).roofVent;
test('AG 10 covers the single protected cultivation lesson on page 45', () => {
  assert.equal(agUnits[9].first, 45);
  assert.equal(agUnits[9].last, 45);
  assert.ok(agCount >= 42);
  assert.equal(subjectWorkshops('agriculture', en)[9].jobs, jobs);
  assert.deepEqual(
    jobs.map((j) => [j.grade, j.topic, j.code, j.page]),
    [[12, '10.1–10.2', '42', 45]],
  );
});

test('Distinguish the final difference from the reduction in the gap', () => {
  assert.deepEqual(before, { inside: 36, outside: 30 });
  assert.deepEqual(after, { inside: 32, outside: 30 });
  assert.deepEqual([gap(before), gap(after), reduction], [6, 2, 4]);
  assert.deepEqual(
    lesson.steps.map((q) => q.answer),
    [1, 6, 100, 2, 4],
  );
  assert.equal(gap({ inside: 31, outside: 28 }), 3);
});

test('Show measured temperatures only with matched sensors and at the two recorded positions', () => {
  assert.equal(ventState(0, 0).reading, null);
  assert.equal(ventState(0, 1, 0.5).reading, null);
  assert.equal(ventState(0, 1).reading, before);
  assert.equal(ventState(2, 0).reading, before);
  for (let i = 5; i < 100; i += 5) {
    assert.equal(ventState(2, i).opening, i / 100);
    assert.equal(ventState(2, i).reading, null);
    assert.equal(ventState(2, 100, i / 100).reading, null);
  }
  assert.equal(ventState(2, 100).reading, after);
  assert.equal(ventState(3, 0).reading, after);
});

test('AG 10 translates the controls, demos, knowledge check and five MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[9],
      c = lab.course(t).roofVent;
    assert.deepEqual(
      c.demo,
      c.steps.map((q, i) => [i, q.answer, q.why]),
    );
    const check = jobs[0].check;
    const messages = [
      c.intro,
      c.name,
      lab.intro,
      ...[check.prompt, check.reason, ...check.options].map((s) => t(...s.split('~'))),
    ];
    for (const q of c.steps) {
      messages.push(q.label, q.prompt, q.why, ...(q.choices ?? []));
      if (q.dial) {
        const { min, max, step, start } = q.dial;
        assert.ok(q.answer >= min && q.answer <= max && q.answer !== start);
        assert.ok(Number.isInteger((q.answer - min) / step));
      } else assert.ok(q.choices[q.answer]);
    }
    const quiz = lab.questions(jobs[0]);
    assert.equal(quiz.length, 5);
    assert.equal(new Set(quiz.map((q) => q.prompt)).size, 5);
    for (const q of quiz) {
      assert.ok(q.type.endsWith('42'));
      assert.equal(new Set(q.options).size, 3);
      assert.ok(q.options.includes(q.answer));
      messages.push(q.prompt, q.reason);
    }
    for (const text of messages) {
      assert.ok(text && !text.includes('~'));
      if (t === si) assert.match(text, /[අ-ෆ]/);
    }
  }
});

test('Greenhouse parts and readouts follow all five demos at every angle', () => {
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI * i) / 4;
    if (i % 2 === 0) {
      const { pins } = greenhouseCampus(angle);
      assert.equal(pins.length, 1);
      const [[x, y, label]] = pins;
      assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
      assert.equal(label, '1');
    }
    for (const [n, v] of lesson.demo) {
      const frame = (p) => greenhouseModel('roofVent', n, v, angle, p);
      assert.notDeepEqual(frame(0).parts, frame(0.6).parts);
      for (const p of [0, 0.5, 1]) {
        const f = frame(p);
        for (const part of f.parts)
          assert.ok(
            part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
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
            fillText(value) {
              labels.push(value);
            },
          };
          f.lettering({ width: 840, height: 640, getContext: () => ctx }, t);
          const { content } = greenhouseView('roofVent', n, v, t, greenhouseCourse(t).roofVent, p);
          assert.equal(labels.length, 6);
          if (n === 2 && p === 0.5)
            assert.deepEqual([labels[1], labels[3], labels[5]], ['—', '—', '50%']);
          if (n === 4 && p === 1)
            assert.deepEqual([labels[1], labels[3], labels[5]], ['6 °C', '2 °C', '4 °C']);
          assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
        }
      }
    }
  }
});

test('AG 10 replay awards only the improvement and keeps other workshop progress', () => {
  const scores = { seasonYields: 3 },
    job = jobs[0];
  assert.equal(unlocked(job, scores, jobs), true);
  assert.equal(award(job, scores, 1, jobs).gain, 70);
  assert.equal(award(job, scores, 0, jobs).gain, 30);
  assert.equal(award(job, scores, 2, jobs).gain, 0);
  assert.equal(scores.seasonYields, 3);
  assert.deepEqual(totals(scores, jobs), { count: 1, stars: 3, xp: 100 });
});
