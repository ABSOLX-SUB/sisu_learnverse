import test from 'node:test';
import assert from 'node:assert/strict';
import { addProfile, currentProfile } from './src/account.js';
import { matchingSubjects, mySubjects, toggleSaved } from './src/catalog.js';
import { balance } from './src/credits.js';
import { confirmStart, courses, preferences, selection, subjectsFor } from './src/subjects.js';

const course = (id) => courses.find((s) => s.id === id);
const keys = (learner) =>
  mySubjects(learner)
    .map((entry) => entry.key)
    .sort();

test('saved A/L streams apply the existing subject groups to browsing and search', () => {
  const local = { clientId: null, user: null };
  for (const [syllabus, streams] of [
    ['local', ['Maths', 'Science', 'Engineering Technology', 'Biosystems Technology']],
    ['international', ['Maths', 'Science', 'Technology']],
  ]) {
    for (const stream of streams) {
      const catalog = { syllabus, level: 'al', medium: 'si', stream };
      const data = { profiles: [{ name: 'Guest' }], active: 0 };
      addProfile(data, local, { name: 'Learner', catalog, classroom: { teacher: 2 } }, false);
      const learner = currentProfile(JSON.parse(JSON.stringify(data)), local);
      const pref = preferences(learner);
      const expected = subjectsFor({ syllabus, level: 'al' }, stream);
      assert.equal(pref.stream, stream);
      assert.deepEqual(subjectsFor(pref), expected);
      assert.deepEqual(matchingSubjects(pref, 'All subjects'), expected);
    }
  }
  const maths = preferences({ catalog: { stream: 'Maths' } });
  const et = preferences({ catalog: { stream: 'Engineering Technology' } });
  assert.deepEqual(matchingSubjects(maths, 'All subjects', 'ET'), []);
  assert.deepEqual(matchingSubjects(maths, 'Engineering Technology', 'ET'), []);
  assert.deepEqual(matchingSubjects(et, 'All subjects', 'BT'), []);
  assert.deepEqual(matchingSubjects(et, 'All subjects', 'SFT'), [course('science')]);
});

test('unselected, invalid and inapplicable streams leave the course list unrestricted', () => {
  for (const catalog of [
    {},
    { stream: 'All subjects' },
    { stream: 'constructor' },
    { syllabus: 'international', stream: 'Engineering Technology' },
    { level: 'ol', stream: 'Maths' },
  ]) {
    const pref = preferences({ catalog });
    const { syllabus, level } = pref;
    assert.deepEqual(subjectsFor(pref), subjectsFor({ syllabus, level }));
  }
});

test('changing streams hides unrelated saved and active subjects without losing them', () => {
  const learner = { catalog: { stream: 'Maths' } };
  toggleSaved(learner, 'lesson/maths');
  toggleSaved(learner, 'game/engineering');
  assert.ok(confirmStart(learner, 'game', course('it'), 'pick'));
  assert.ok(confirmStart(learner, 'lesson', course('chemistry'), 'spend'));
  const before = balance(learner);
  const maths = ['game/it', 'lesson/chemistry', 'lesson/maths'];
  assert.deepEqual(keys(learner), maths);
  learner.catalog.stream = 'Engineering Technology';
  assert.deepEqual(keys(learner), ['game/engineering', 'game/it']);
  assert.equal(selection('lesson/chemistry', learner).subject, null);
  assert.equal(selection('setup/chemistry', learner).subject, null);
  assert.equal(selection('game/it', learner).subject, course('it'));
  assert.equal(selection('game/intl-it', learner).subject, null);
  learner.catalog.stream = 'Maths';
  assert.deepEqual(keys(learner), maths);
  assert.equal(selection('lesson/chemistry', learner).subject, course('chemistry'));
  assert.deepEqual(balance(learner), before);
});

test('a subject outside the chosen stream cannot use credits or trials', () => {
  const learner = { catalog: { stream: 'Engineering Technology' } };
  const before = balance(learner);
  for (const id of ['biosystems', 'maths', 'ol-science', 'intl-it']) {
    assert.equal(confirmStart(learner, 'lesson', course(id), 'spend'), false);
    assert.equal(confirmStart(learner, 'game', course(id), 'pick'), false);
  }
  assert.deepEqual(balance(learner), before);
});
