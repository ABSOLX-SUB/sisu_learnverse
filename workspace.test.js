import test from 'node:test';
import assert from 'node:assert/strict';
import { labPlot, matchingSubjects, toggleSaved, mySubjects, library } from './src/catalog.js';
import { access, balance, start } from './src/credits.js';
import { courses, preferences } from './src/subjects.js';
import { subjectArt } from './src/subjectArt.js';

const pref = preferences({});
const keys = (learner) => mySubjects(learner).map((entry) => entry.key);

test('catalogue search respects syllabus, subject area and teaching language', () => {
  const find = (query, filters = {}, category = 'All subjects') =>
    matchingSubjects({ ...pref, ...filters }, category, query).map((s) => s.id);
  assert.deepEqual(find('  MoLe BaLanCe '), ['chemistry']);
  assert.deepEqual(find('solar', {}, 'Engineering Technology'), ['science']);
  assert.deepEqual(find('SFT', { medium: 'si' }, 'Biosystems Technology'), ['science']);
  assert.deepEqual(find(' et '), ['engineering']);
  assert.deepEqual(find('BT'), ['biosystems']);
  assert.deepEqual(find('Bio System Technology'), ['biosystems']);
  assert.deepEqual(find('IT', {}, 'Maths'), ['it']);
  assert.deepEqual(find('BT', {}, 'Engineering Technology'), []);
  assert.deepEqual(find('ජෛව පද්ධති', { medium: 'si' }), ['biosystems']);
  assert.deepEqual(find('solar', {}, 'Maths'), []);
  assert.deepEqual(find('රසායන', { medium: 'si' }), ['chemistry']);
  assert.deepEqual(find('physics', { medium: 'si', syllabus: 'international' }), ['intl-physics']);
  assert.deepEqual(find('', { level: 'ol' }), ['ol-science', 'ol-maths']);
});

test('a bookmark follows the learner across reloads without charging or starting a trial', () => {
  const learner = {};
  const initial = balance(learner);
  const before = JSON.stringify(learner.wallet);
  assert.equal(toggleSaved(learner, 'game/chemistry'), true);
  assert.equal(toggleSaved(learner, 'lesson/chemistry'), true);
  const restored = JSON.parse(JSON.stringify(learner));
  assert.deepEqual(keys(restored), ['lesson/chemistry', 'game/chemistry']);
  assert.deepEqual(keys({}), []);
  assert.match(library(restored, 1), /href="#library"/);
  assert.equal(toggleSaved(restored, 'lesson/chemistry'), false);
  assert.deepEqual(keys(restored), ['game/chemistry']);
  assert.deepEqual(balance(restored), initial);
  assert.equal(JSON.stringify(restored.wallet), before);
});

test('shared access appears once unless both syllabuses were saved explicitly', () => {
  const learner = {};
  const s = courses.find((c) => c.id === 'intl-physics');
  assert.equal(start(learner, 'game', s, 'pick'), true);
  assert.deepEqual(keys(learner), ['game/intl-physics']);
  toggleSaved(learner, 'game/physics');
  assert.deepEqual(keys(learner), ['game/physics']);
  toggleSaved(learner, 'game/intl-physics');
  assert.deepEqual(keys(learner), ['game/physics', 'game/intl-physics']);
  toggleSaved(learner, 'game/physics');
  toggleSaved(learner, 'game/intl-physics');
  assert.equal(access(learner, 'game', s), 'trial');
  assert.deepEqual(keys(learner), ['game/intl-physics']);
});

test('every subject has a self-contained flat illustration', () => {
  for (const s of courses) {
    const art = subjectArt(s.source);
    assert.match(art, /^<svg /);
    assert.doesNotMatch(art, /<image|Gradient|<filter|undefined/);
  }
});

test('each slider lab plots its available settings and can reach the marked target', () => {
  for (const { lab, source } of courses) {
    if (source === 'physics') continue;
    const plot = labPlot(lab);
    const min = lab.min ?? 1;
    assert.equal(plot.x(min), 0);
    assert.equal(plot.x(lab.max), 100);
    let reached = false;
    for (let input = min; input <= lab.max; input += lab.step ?? 1) {
      const output = lab.value(input);
      assert.ok(plot.y(output) >= 0 && plot.y(output) <= 100);
      assert.ok(plot.graph.includes(`${plot.x(input)},${plot.y(output)}`));
      if (output === lab.goal) reached = true;
    }
    assert.ok(reached, lab.name);
  }
});
