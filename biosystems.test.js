import test from 'node:test';
import assert from 'node:assert/strict';
import { jobs, stations, names, inZone, unlocked, award, xp, local } from './src/bst/course.js';
import { landscape } from './src/bst/world.js';
import { notes, lessons } from './src/bst/lessons.js';
import { targets } from './src/bst/targets.js';
import { workshopScene, drawn } from './src/bst/scenes.js';

test('BST handbook references and translated learner content stay aligned', () => {
  for (const [list, split] of [
    [jobs, [33, 13]],
    [stations, [53, 48]],
  ]) {
    assert.deepEqual(
      [12, 13].map((g) => list.filter((q) => q.grade === g).length),
      split,
    );
    assert.equal(new Set(list.map((q) => q.grade + '-' + q.code)).size, list.length);
    for (const q of list) {
      assert.ok(names[q.zone] && q.en && q.si && q.page > 0 && q.page <= 123);
      assert.match(local(q.prompt, true), /[\u0d80-\u0dff]/);
      for (const si of [false, true]) {
        assert.ok(local(q.reason, si));
        if (q.dial) {
          const { min, max, target, step } = q.dial;
          const ticks = (target - min) / step;
          assert.ok(target >= min && target <= max && Math.abs(Math.round(ticks) - ticks) < 1e-6);
        } else assert.equal(new Set(q.options.map((x) => local(x, si))).size, 3);
      }
    }
  }
  assert.equal(notes.length, jobs.length + 1);
  for (const j of jobs) {
    assert.equal(j.grade, j.check.grade);
    assert.equal(j.zone, j.check.zone);
    assert.ok(notes[j.id].includes('~'));
  }
  assert.ok(stations.every((q) => q.answerPage > q.page && q.answerPage <= 123));
  assert.equal(jobs[37].code, '05A/07B');
});

test('BST practicals unlock independently per workshop, and repeats add only improved marks', () => {
  const record = {};
  for (let z = 1; z < names.length; z++) {
    const list = inZone(z);
    assert.ok(list.length);
    assert.deepEqual(
      list.filter((j) => unlocked(j, record)),
      [list[0]],
    );
    for (const j of list.slice(1)) assert.equal(award(record, j, 0), 0);
    for (const j of list) {
      assert.equal(unlocked(j, record), true);
      assert.equal(award(record, j, 4), 40);
      assert.equal(award(record, j, 1), 30);
      assert.equal(award(record, j, 0), 30);
      assert.equal(award(record, j, 1), 0);
      assert.equal(record[j.id], 3);
    }
  }
  assert.equal(xp(JSON.parse(JSON.stringify(record))), 4600);
});

test('BST map markers stay on canvas and each 3D workshop changes during its demonstration', () => {
  const onscreen = ([x, y]) => x > 0 && x < 840 && y > 0 && y < 640;
  for (let n = 0; n < 4; n++) {
    const { pins } = landscape(0, (n * Math.PI) / 2);
    assert.equal(pins.length, 12);
    assert.ok(pins.every(onscreen));
  }
  for (let z = 1; z <= 12; z++) {
    const start = landscape(z, 0, 0);
    assert.equal(lessons[z].length, 3);
    assert.equal(targets[z].length, 3);
    assert.equal(start.pins.length, 3);
    assert.ok(start.pins.every(onscreen));
    assert.notDeepEqual(start.parts, landscape(z, 0, 0.5).parts);
    for (const part of start.parts) {
      assert.ok(part.slice(0, 6).every(Number.isFinite));
      assert.ok(part.slice(3, 6).every((n) => n > 0));
      assert.match(part[6], /^[0-9a-f]{6}$/);
    }
  }
});

test('BST workshop diagrams draw cleanly in both languages at every demo position', () => {
  assert.ok(drawn.length >= 5);
  for (const [zone, job] of drawn) {
    assert.ok(names[zone] && (job === 0 || jobs[job - 1].zone === zone));
    for (const si of [false, true]) {
      const t = (en, s) => (si ? s : en);
      for (let f = 0; f <= 1.0001; f += 0.05) {
        const { art, steps } = workshopScene(zone, job, t, f);
        assert.doesNotMatch(art, /NaN|undefined|Infinity/);
        if (si) assert.match(art, /[\u0d80-\u0dff]/);
        for (const step of steps || lessons[zone]) assert.match(local(step, true), /[\u0d80-\u0dff]/);
        assert.equal((steps || lessons[zone]).length, 3);
      }
    }
  }
  // A workshop with no diagram yet keeps its 3D model.
  assert.equal(workshopScene(12, 0, (en) => en, 0), null);
});
