import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, pythagorasCourse } from './src/sft/pythagoras.js';
import {
  geometry,
  ropePath,
  exhibits,
  pythagorasModel,
  pythagorasView,
} from './src/sft/pythagoras-models.js';
import { allJobs, award, totals, unlocked } from './src/sft/progress.js';
import { campusModel } from './src/sft/models.js';
import { questions } from './src/sft/quiz.js';

const distance = ([x, z], [a, b]) => Math.hypot(x - a, z - b);
const near = (a, b) => assert.ok(Math.abs(a - b) < 1e-8, a + ' differs from ' + b);
const en = (e) => e,
  si = (_, s) => s;
test('The 12-part rope folds around two fixed marks and meets at the ends', () => {
  for (let i = 0; i <= 100; i++) {
    const [start, a, b, end] = ropePath(i / 100);
    const interval = distance(a, b) / 4;
    near(distance(start, a), interval * 3);
    near(distance(b, end), interval * 5);
    if (i === 100) {
      near(distance(start, end), 0);
      near(distance(a, b) ** 2 + distance(start, a) ** 2, distance(start, b) ** 2);
    }
  }
});
test('The frame has fixed 6 m and 8 m rails across the entire dial range', () => {
  for (let i = 80; i <= 120; i++) {
    const { corners, degrees } = geometry(i / 10);
    corners.forEach((a, j) => near(distance(a, corners[(j + 1) % 4]), j % 2 ? 6 : 8));
    near(distance(corners[1], corners[3]), i / 10);
    assert.equal(Math.sign(degrees - 90), Math.sign(i - 100));
  }
  near(distance(geometry(10).corners[0], geometry(10).corners[2]), 10);
});
test('The three squares contain exactly 9, 16 and 25 tiles and animate in order', () => {
  const { parts } = pythagorasModel('squares', 2, 25);
  for (const [i, color] of ['0c9188', '3879c8', 'ffad23'].entries()) {
    const size = (i + 3) ** 2;
    assert.equal(parts.filter((row) => row[6] === color).length, size);
    const start = pythagorasModel('squares', i, size, 0, 0);
    assert.equal(start.parts.filter((row) => row[6] === color).length, 0);
  }
});
test('Lesson 07 stations unlock sequentially and preserve prior unit records', () => {
  const scores = { paper: 3, tiles: 1 };
  assert.equal(award(jobs[1], scores, 0), null);
  for (const [i, job] of jobs.entries()) {
    assert.ok(unlocked(job, scores));
    assert.equal(award(job, scores, 1).gain, 70);
    assert.deepEqual(award(job, scores, 0), { count: i + 1, stars: 3, gain: 30, best: 3 });
    assert.equal(award(job, scores, 0).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 3, xp: 300, stars: 9 });
  assert.deepEqual(totals(scores), { count: 5, xp: 440, stars: 13 });
});
test('Each station has bilingual feedback, five questions and a model for each input', () => {
  for (const t of [en, si]) {
    const lessons = pythagorasCourse(t);
    for (const j of jobs) {
      assert.equal(j.page, 10);
      assert.equal(j.topic, '3.1');
      assert.match(j.check.reason, /[\u0D80-\u0DFF]/);
      const c = lessons[j.id];
      assert.equal(c.steps.length, 5);
      assert.equal(c.demo.length, 3);
      for (const [i, q] of c.steps.entries()) {
        if (t === si)
          for (const value of [q.label, q.prompt, q.why]) assert.match(value, /[\u0D80-\u0DFF]/);
        if (q.dial) {
          const { min, max, step } = q.dial;
          assert.ok(q.answer >= min && q.answer <= max);
          const k = (q.answer - min) / step;
          near(k, Math.round(k));
        } else assert.ok(q.choices[q.answer]);
        for (const v of q.dial ? [q.dial.min, q.answer, q.dial.max] : [0, q.answer]) {
          for (const p of [0, 0.5, 1]) {
            const { title, content } = pythagorasView(j.id, i, v, t, c, p);
            assert.doesNotMatch(title + content, /undefined|NaN/);
            for (let a = 0; a < 8; a++) {
              const { parts } = pythagorasModel(j.id, i, v, (a * Math.PI) / 4, p);
              assert.ok(parts.length > 10);
              for (const r of parts) {
                assert.ok(r.slice(3, 6).every((x) => x > 0));
                assert.ok(
                  r.every((x, k) => (k === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
                );
              }
            }
          }
        }
      }
      const quiz = questions(allJobs.indexOf(j), t);
      assert.equal(quiz.length, 5);
      for (const q of quiz) {
        assert.ok(q.type.endsWith(j.code));
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si)
          for (const value of [q.prompt, q.reason]) assert.match(value, /[\u0D80-\u0DFF]/);
      }
    }
  }
  for (let i = 0; i < 4; i++) {
    const { pins } = campusModel((i * Math.PI) / 2, exhibits);
    assert.deepEqual(
      pins.map((p) => p[2]),
      ['1', '2', '3'],
    );
    for (const [j, a] of pins.entries())
      for (const b of pins.slice(j + 1)) assert.ok(distance(a, b) > 112);
  }
});
