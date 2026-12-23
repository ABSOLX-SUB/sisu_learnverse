import { exercise } from './src/ict/web-lab.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, webCourse } from './src/ict/web.js';
import { webModel, webView, webState, roster } from './src/ict/web-models.js';

import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Form fields and simulated query agree with the timetable', () => {
  assert.deepEqual(roster(10), [1, 2]);
  assert.deepEqual(roster(20), [1]);
  assert.deepEqual(roster(0), []);
  assert.deepEqual(webState('webSubmit', 2, 6).fields, ['sid=2', 'wid=20']);
  assert.equal(webState('webInspect', 2, webCourse(en).webInspect.steps[2].answer).width, 320);
  assert.equal(webState('webInspect', 1, 200).value, 200);
  assert.match(
    webView('webDocument', 0, 0, en, webCourse(en).webDocument, 1, false).content,
    /&lt;!___ html/,
  );
});
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = webCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value += q.dial?.step ?? 1
        ) {
          const f = webModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = webView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 10 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[9],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 10 }, (_, i) => i + 78),
    );
    for (const job of lab.jobs) {
      const lesson = webCourse(t)[job.id];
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
          const frame = (p) => webModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(webView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 50);
  }
});
test('Web Development awards 1000 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 30, count: 10, xp: 1000 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});

test('Every station launches its own editable file and localised goal', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t, null, (id) => exercise(id, t))[9];
    for (const job of jobs) {
      const e = lab.tool.open(job.id);
      assert.ok(e[e.file].length > 0);
      assert.ok(e.html.includes('<main>'));
      assert.equal(typeof e.check, 'function');
      if (t === si) for (const text of [e.goal, e.hint]) assert.match(text, /[අ-ෆ]/);
    }
  }
});
