import { codingLessons } from './src/ict/coding-lessons.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, businessCourse } from './src/ict/business.js';
import {
  businessModel,
  businessView,
  businessState,
  quotes,
  rates,
  roles,
} from './src/ict/business-models.js';

import { subjectWorkshops } from './src/sft/library.js';
import { unlocked, award, totals } from './src/sft/progress.js';
const en = (a) => a,
  si = (_, b) => b;
test('Every selectable value, even a wrong guess, produces valid geometry and table labels', () => {
  for (const t of [si, en]) {
    const course = businessCourse(t);
    for (const { id } of jobs)
      for (const [n, q] of course[id].steps.entries()) {
        for (
          let value = q.dial?.min ?? 0;
          value <= (q.dial?.max ?? q.choices.length - 1);
          value += q.dial?.step ?? 1
        ) {
          const f = businessModel(id, n, value);
          for (const part of f.parts)
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
              id + ' ' + n + ' ' + value,
            );
          const content = businessView(id, n, value, t, course[id]).content;
          assert.doesNotMatch(content, /undefined|NaN|Infinity|~/);
        }
      }
  }
});
test('ICT 12 steps have legal controls, distinct demos, eight views and bilingual feedback', () => {
  for (const t of [en, si]) {
    const lab = subjectWorkshops('it', t)[11],
      prompts = new Set();
    assert.deepEqual(
      lab.jobs.map((j) => j.page),
      Array.from({ length: 3 }, (_, i) => i + 90),
    );
    for (const job of lab.jobs) {
      const lesson = businessCourse(t)[job.id];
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
          const frame = (p) => businessModel(job.id, n, v, (i * Math.PI) / 4, p).parts;
          assert.notDeepEqual(frame(0), frame(1));
          for (const part of frame(0.45))
            assert.ok(
              part.every((x, j) => (j === 6 ? /^[a-f0-9]{6}$/i.test(x) : Number.isFinite(x))),
            );
        }
        assert.doesNotMatch(businessView(job.id, n, v, t, lesson).content, /undefined|NaN|~/);
      }
      assert.equal(lab.questions(job).length, 5);
      for (const q of lab.questions(job)) {
        prompts.add(q.prompt);
        assert.equal(new Set(q.options).size, 3);
        assert.ok(q.options.includes(q.answer));
        if (t === si) for (const text of [q.prompt, q.reason]) assert.match(text, /[අ-ෆ]/);
      }
    }
    assert.equal(prompts.size, 15);
  }
});
test('Business awards 300 XP once and leaves previous activity scores intact', () => {
  const scores = { binarySwitch: 2, chipTrail: 1 };
  for (const [i, j] of jobs.entries()) {
    assert.ok(unlocked(j, scores, jobs));
    if (i + 1 < jobs.length) assert.equal(award(jobs[i + 1], scores, 0, jobs), null);
    assert.equal(award(j, scores, 0, jobs).gain, 100);
    assert.equal(award(j, scores, 1, jobs).gain, 0);
  }
  assert.deepEqual(totals(scores, jobs), { stars: 9, count: 3, xp: 300 });
  assert.equal(scores.binarySwitch, 2);
  assert.equal(scores.chipTrail, 1);
});

test('All three stations open the matching Python challenge with bilingual feedback and four cases', () => {
  const files = codingLessons(en, 12);
  const translated = codingLessons(si, 12);
  const lab = subjectWorkshops('it', en, (page) => page)[11];
  assert.deepEqual(
    files.map((l) => l.name),
    ['quotes.py', 'trade.py', 'campaign.py'],
  );
  for (const [i, job] of jobs.entries()) {
    assert.equal(lab.tool.open(job.id), files[i].page);
    assert.equal(files[i].cases.length, 4);
    assert.deepEqual(files[i].cases, translated[i].cases);
    for (const field of ['title', 'goal', 'hint']) assert.match(translated[i][field], /[අ-ෆ]/);
  }
});

test('Delivered quotes use one delivery fee, agree at 160 and reverse beyond it', () => {
  assert.deepEqual(quotes(100), { a: 9900, b: 9600, best: 'B', saving: 300 });
  assert.equal(quotes(159).best, 'B');
  assert.deepEqual(quotes(160), { a: 15300, b: 15300, best: 'TIE', saving: 0 });
  assert.equal(quotes(161).best, 'A');
  assert.equal(businessState('shopSupply', 3, 120, 0).stock, 20);
  assert.equal(businessState('shopSupply', 3, 120, 1).stock, 120);
});
test('Both directions of each trade are represented and the prediction hides the code', () => {
  assert.deepEqual(roles, ['B2B', 'B2C', 'C2C', 'C2B']);
  const c = businessCourse(en).shopTrade;
  for (const [i, step] of c.steps.entries()) {
    assert.equal(step.choices[step.answer], roles[i]);
    assert.ok(!businessView('shopTrade', i, 0, en, c, 1, false).content.includes(roles[i]));
  }
});
test('Marketing rates keep distinct bases and handle empty data', () => {
  assert.deepEqual(rates(2000, 100, 8), ['5%', '8%', '0.4%']);
  assert.deepEqual(rates(2000, 150, 9), ['7.5%', '6%', '0.45%']);
  assert.deepEqual(rates(2000, 0, 0), ['0%', '—', '0%']);
  assert.deepEqual(rates(0, 0, 0), ['—', '—', '—']);
});
