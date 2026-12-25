import assert from 'node:assert/strict';
import test from 'node:test';
import { defs } from './src/bst/lesson-defs.js';
import { lessonState, lessonRows } from './src/bst/lesson-state.js';
import { bstBenches } from './src/bst/benches.js';
import { jobs } from './src/bst/course.js';

const en = (e) => e,
  si = (e, s) => s;
// The keys of a faultless run, taken from the lesson itself.
const tally = (st) => Array.from({ length: st.answer }, (_, k) => 't' + k);
const perfect = (h) => [
  'start',
  ...h.lesson.flatMap((st, i) => (st.choices ? ['c' + st.answer] : st.dial ? [['set', st.answer, 'v' + i], 'ok'] : tally(st))),
];
const run = (h, s, keys) => keys.forEach((k) => (Array.isArray(k) ? h.advance(s, ...k) : h.advance(s, k)));

for (const [name, def] of Object.entries(defs)) {
  const h = lessonState(def);
  test(`${name}: registered for job ${def.job} with complete bilingual texts`, () => {
    assert.equal(h.job.id, def.job);
    assert.equal(bstBenches.find((b) => b.id === def.bench).job, def.job);
    assert.ok(jobs.some((j) => j.id === def.job));
    for (const pair of [def.title, def.topic, def.done, def.finale?.title, def.finale?.prompt, def.finale?.unit].filter(Boolean)) {
      assert.equal(pair.length, 2);
      assert.ok(pair[0] && pair[1] && pair[0] !== pair[1]);
    }
    for (const [i, hint] of Object.entries(def.hints || {})) {
      const st = h.lesson[i];
      if (st.choices) {
        assert.equal(hint[st.answer] ?? null, null, 'no hint on the right answer');
        hint.forEach((p) => p && assert.equal(p.length, 2));
      } else assert.equal(hint.length, 2);
    }
    for (const [i, st] of h.lesson.entries()) {
      if (st.choices || st.dial) continue;
      for (const t of [en, si]) for (let k = 0; k < st.answer; k++) assert.ok(def.tally[i].label(k, t) && String(def.tally[i].value(k)));
    }
    assert.equal(def.course(si)[def.job].steps.length, h.n);
  });

  test(`${name}: a faultless run earns three stars`, () => {
    const s = h.initial();
    run(h, s, perfect(h));
    if (def.finale) {
      assert.equal(s.stage, 'run');
      assert.equal(h.busy(s), true);
      h.advance(s, 'tick', 99);
    }
    assert.equal(s.stage, 'won');
    assert.equal(h.stars(s.errors), 3);
    assert.equal(h.g(s), 1);
    assert.ok(lessonRows(h, h.lesson, s).every((r) => r[2]));
  });

  test(`${name}: every wrong answer is blocked and costs a star once`, () => {
    const s = h.initial();
    h.advance(s, 'start');
    h.lesson.forEach((st, i) => {
      const before = s.errors;
      if (st.choices) {
        const wrong = 'c' + ((st.answer + 1) % st.choices.length);
        run(h, s, [wrong, wrong]);
        assert.equal(s.warn, wrong);
        assert.equal(h.at(s), i);
        assert.equal(s.errors, before + 1);
        h.advance(s, 'c' + st.answer);
      } else if (!st.dial) {
        // Readings can be taken in any order, a repeat is ignored and nothing is charged.
        const keys = tally(st).reverse();
        run(h, s, [keys[0], keys[0]]);
        assert.equal(h.got(s, i).length, 1);
        run(h, s, keys.slice(1));
        assert.equal(s.errors, before);
      } else {
        const wrong = st.answer === st.dial.max ? st.dial.min : st.dial.max;
        run(h, s, [['set', wrong, 'v' + i], 'ok', 'ok']);
        assert.match(s.warn, /High$|Low$/);
        assert.equal(h.at(s), i);
        assert.equal(s.errors, before + 1);
        assert.equal(h.val(s, i), wrong);
        run(h, s, [['set', st.answer, 'v' + i], 'ok']);
      }
      assert.equal(h.at(s), i + 1);
      if (st.dial) assert.equal(h.val(s, i), st.answer);
    });
    assert.equal(h.stars(s.errors), 1);
  });

  test(`${name}: answers stay hidden until earned, and free practice moves the dials`, () => {
    const s = h.initial();
    assert.ok(lessonRows(h, h.lesson, s).every((r) => !r[2]));
    h.advance(s, 'start');
    const first = h.lesson[0];
    if (first.dial) assert.notEqual(first.dial.start, first.answer, 'a dial never starts on its answer');
    run(h, s, perfect(h).slice(1));
    h.advance(s, 'tick', 99);
    h.advance(s, 'explore');
    assert.equal(s.stage, 'free');
    h.lesson.forEach((st, i) => {
      if (!st.dial) return;
      h.advance(s, 'set', st.dial.max + 1000, 'v' + i);
      assert.equal(h.val(s, i), st.dial.max);
    });
    h.advance(s, 'set', 50, 'g');
    assert.equal(s.g, 0.5);
  });
}
