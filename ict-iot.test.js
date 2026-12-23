import { initial, update } from './src/ict/iot-simulator.js';
import { codingLessons } from './src/ict/coding-lessons.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, iotCourse } from './src/ict/iot.js';
import { iotModel, iotView, iotState, led, time } from './src/ict/iot-models.js';

import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = iotCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value += q.dial?.step ?? 1
        ) {
          const f = iotModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = iotView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 11 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[10],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 2 }, (_, i) => i + 88),
    );
    for (const job of lab.jobs) {
      const lesson = iotCourse(t)[job.id];
      assert.equal(lesson.steps.length, 4);
      for (const [n, v, why] of lesson.demo) {
        const q = lesson.steps[n];
        if (t === si) for (const text of [q.prompt, why]) assert.match(text, /[අ-ෆ]/);
        if (q.dial) {
          const { min, max, start, step } = q.dial;
          assert.ok(v !== start && v >= min && v <= max && (v - min) % step === 0);
          if (q.bitLabels) assert.equal(max - min + 1, 2 ** q.bitLabels.length);
        } else assert.ok(q.choices[v]);
        for (let i = 0; i < 8; i++) {
          const frame = (p) => iotModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(iotView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 10);
  }
});
test('IoT awards 200 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 6, count: 2, xp: 200 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});

test('LED responds to 399 but holds state at both inclusive boundaries in the two-threshold mode', () => {
  const s = initial(false);
  const outputs = (values) => values.map((v) => update(s, 'light', v).on);
  assert.deepEqual(outputs([399, 400, 401]), [true, false, false]);
  update(s, 'rule', true);
  assert.deepEqual(outputs([380, 379, 380, 401, 420, 421, 420, 399]), [
    false,
    true,
    true,
    true,
    true,
    false,
    false,
    false,
  ]);
  for (let v = 0; v < 1024; v++) assert.equal(led(v), v < 400);
  assert.deepEqual(
    [0, 0.5, 1].map((k) => iotState('iotLamp', 3, 2, k).on),
    [true, true, false],
  );
});
test('Local control survives a lost link, preserving capture and arrival times through retries', () => {
  const s = initial(true);
  update(s, 'light', 399);
  update(s, 'sample', 1);
  assert.deepEqual(s.history[0], { minute: 5, light: 399, on: true, received: null });
  update(s, 'light', 401);
  update(s, 'sample', 12);
  assert.equal(s.history.length, 12);
  assert.equal(s.history.at(-1).on, false);
  assert.equal(time(s.history.at(-1).minute), '10:00');
  assert.ok(s.history.every((r) => r.received === null));
  update(s, 'link');
  assert.equal(s.history[0].received - s.history[0].minute, 55);
  assert.ok(s.history.every((r) => r.received === 60));
  update(s, 'link');
  update(s, 'link');
  assert.equal(s.history.length, 12);
  const mixed = initial(true);
  update(mixed, 'sample', 2);
  update(mixed, 'link');
  update(mixed, 'sample', 1);
  update(mixed, 'link');
  update(mixed, 'sample', 2);
  update(mixed, 'link');
  assert.deepEqual(
    mixed.history.map((r) => r.received),
    [10, 10, 15, 25, 25],
  );
});
test('Both stations open the matching Python challenge with bilingual feedback and four cases', () => {
  const files = codingLessons(en, 11);
  const translated = codingLessons(si, 11);
  const lab = subjectWorkshops('it', en, (page) => page)[10];
  assert.deepEqual(
    files.map((l) => l.name),
    ['sensor.py', 'offline_log.py'],
  );
  for (const [i, job] of jobs.entries()) {
    assert.equal(lab.tool.open(job.id), files[i].page);
    assert.equal(files[i].cases.length, 4);
    assert.deepEqual(files[i].cases, translated[i].cases);
    for (const field of ['title', 'goal', 'hint']) assert.match(translated[i][field], /[අ-ෆ]/);
  }
});
