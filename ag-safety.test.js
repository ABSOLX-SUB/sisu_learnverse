import test from 'node:test';
import assert from 'node:assert/strict';
import { agUnits, agCount } from './src/ag/guide.js';
import { jobs, safetyCourse, register } from './src/ag/safety.js';
import { safetyModel, safetyView, safetyCampus } from './src/ag/safety-models.js';
import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
const course = safetyCourse(en);

test('AG 18 covers lesson 79 on page 82', () => {
  assert.equal(subjectWorkshops('agriculture', en)[17].jobs, jobs);
  assert.equal(jobs.length, 1);
  assert.deepEqual(
    [jobs[0].grade, jobs[0].page, jobs[0].code, jobs[0].topic],
    [13, 82, '79', '18.1–18.2'],
  );
  assert.equal(agUnits[17].last, 82);
  assert.ok(agCount >= 79);
});
test('Every site gets its own control and responsibility in both languages', () => {
  for (const t of [en, si]) {
    const c = safetyCourse(t).farmHazards;
    assert.equal(c.steps.length, 6);
    assert.deepEqual(
      c.steps
        .filter((q) => q.marked)
        .map((q) => q.answer)
        .sort(),
      [0, 1, 2, 3],
    );
    const view = (n, v, p) => safetyView('farmHazards', n, v, t, c, p).content;
    const word = (s) => t(...s.split('~'));
    for (const [n, q] of c.steps.entries()) {
      const wrong = (q.answer + 1) % q.choices.length;
      assert.deepEqual(
        safetyModel('farmHazards', n, wrong).parts,
        safetyModel('farmHazards', n, q.answer, 0, 0).parts,
      );
      if (q.marked) {
        assert.deepEqual(
          q.choices,
          register.map((r) => word(r[0])),
        );
        assert.ok(view(n, wrong, 1).includes('—'));
        assert.ok(view(n, q.answer, 1).includes(word(register[q.answer][3])));
      }
    }
    assert.ok(view(4, 0, 1).includes('?'));
    const summary = view(4, c.steps[4].answer, 1);
    for (const row of register)
      for (const cell of row.slice(1)) assert.ok(summary.includes(word(cell)));
    assert.ok(!summary.includes('?'));
    assert.notEqual(view(5, 1, 0), view(5, 1, 1));
  }
});
test('AG 18 opens directly and retains the best score', () => {
  const scores = { nurseryRecords: 3 };
  for (const job of jobs) {
    assert.ok(unlocked(job, scores, jobs));
    assert.equal(award(job, scores, 1, jobs).gain, 70);
    assert.equal(award(job, scores, 0, jobs).gain, 30);
    assert.equal(award(job, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { count: 1, stars: 3, xp: 100 });
  assert.equal(scores.nurseryRecords, 3);
});

test('AG 18 has bilingual demos, corrections and 5 unique MCQs', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('agriculture', t)[17],
      prompts = new Set();
    for (const job of jobs) {
      const c = lab.course(t)[job.id];
      assert.ok(c.steps.length >= 3);
      assert.deepEqual(
        c.demo,
        c.steps.map((q, i) => [i, q.answer, q.why]),
      );
      for (const q of c.steps) {
        assert.ok(q.choices[q.answer]);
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
    assert.equal(prompts.size, 5);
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

test('The farm model animates with working labels and selection pins in all eight views', () => {
  const translated = safetyCourse(si);
  for (let i = 0; i < 8; i++) {
    const angle = (i * Math.PI) / 4;
    const { pins, parts } = safetyCampus(angle);
    for (const part of parts) assert.match(part[6], /^[a-f0-9]{6}$/i);
    assert.equal(pins.length, 1);
    for (const [x, y] of pins) assert.ok(x > 20 && x < 820 && y > 20 && y < 620);
    for (const { id } of jobs)
      for (const [n, v] of course[id].demo) {
        const frame = (p) => safetyModel(id, n, v, angle, p);
        assert.notDeepEqual(frame(0).parts, frame(0.6).parts, id + ' ' + n);
        for (const p of [0, 0.6, 1]) {
          const f = frame(p);
          const q = course[id].steps[n];
          if (q.marked)
            assert.deepEqual(
              f.pins.map((a) => a[2]),
              q.choices.map((_, i) => 'ABCD'[i]),
            );
          for (const [x, y] of f.pins) assert.ok(x > 30 && x < 810 && y > 150 && y < 610);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
          for (const t of [en, si]) {
            const labels = captions(f, t);
            const { content } = safetyView(id, n, v, t, t === en ? course[id] : translated[id], p);
            assert.doesNotMatch(labels.join(' ') + content, /undefined|NaN|Infinity|~/);
          }
        }
      }
  }
});
