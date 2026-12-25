import { subscribe, balance, terms, lessonQuote, setRenewal } from './src/credits.js';
import test from 'node:test';
import assert from 'node:assert/strict';
import { localized } from './src/medium.js';
import {
  courses,
  subjectsFor,
  preferences,
  categories,
  categoriesFor,
  products,
  subjects,
  hasAccess,
  confirmStart,
  selection,
} from './src/subjects.js';
test('nine distinct local A/L subjects in each product', () => {
  assert.equal(new Set(subjects.map((s) => s.id)).size, 9);
  assert.deepEqual(Object.keys(products), ['lesson', 'game']);
  for (const s of subjects) assert.ok(s.options[s.correct] && s.explain && s.lab.name);
});
const day = 86400000;
test('lessons use localized token estimates and require explicit confirmation', () => {
  const learner = { solved: [0] };
  const s = subjects[0];
  const now = Date.now();
  const en = lessonQuote(s, 'en'),
    si = lessonQuote(s, 'si');
  assert.equal(en.cost, en.tokens);
  assert.equal(si.cost, 3 * si.tokens);
  assert.equal(balance(learner).credits, 300);
  assert.equal(selection('lesson/' + s.id, learner).subject, null);
  assert.equal(confirmStart(learner, 'lesson', s, 'pick'), false);
  assert.equal(confirmStart(learner, 'lesson', s, 'spend', now, 'invalid'), false);
  assert.ok(confirmStart(learner, 'lesson', s, 'spend', now));
  const restored = JSON.parse(JSON.stringify(learner));
  assert.equal(confirmStart(restored, 'lesson', s, 'spend', now), false);
  assert.equal(selection('lesson/intl-chemistry', restored).subject.source, s.id);
  assert.equal(selection('game/' + s.id, restored).subject, null);
  assert.equal(hasAccess(restored, 'lesson', s, now + day), false);
  assert.equal(balance(restored).credits, 300 - en.cost);
  assert.ok(confirmStart(restored, 'lesson', s, 'spend', now, 'si'));
  assert.equal(balance(restored).credits, 300 - en.cost - si.cost);
  assert.deepEqual(restored.solved, [0]);
  assert.equal(restored.wallet.history[0].rate, 3);
});
test('two 24-hour trials cover shared games but never spend classroom credits', () => {
  const p = {},
    [a, b, c] = subjects,
    now = Date.now();
  assert.ok(confirmStart(p, 'game', a, 'pick', now));
  assert.equal(confirmStart(p, 'game', a, 'pick', now), false);
  assert.equal(selection('game/intl-chemistry', p).subject.source, a.source);
  assert.equal(hasAccess(p, 'game', a, now + day), false);
  assert.equal(confirmStart(p, 'game', a, 'pick', now + day), false);
  assert.ok(confirmStart(p, 'game', b, 'pick', now + day));
  assert.equal(confirmStart(p, 'game', c, 'pick', now + day), false);
  assert.equal(balance(p).remaining, 0);
  assert.equal(balance(p).credits, 300);
});
test('upgrading a trial keeps the subject open after expiry', () => {
  const p = {},
    s = subjects[0];
  assert.ok(confirmStart(p, 'game', s, 'pick', 0));
  assert.ok(confirmStart(p, 'game', s, 'buy', day - 1));
  assert.ok(hasAccess(p, 'game', s, day));
  assert.equal(balance(p, day).remaining, 1);
  assert.equal(balance(p, day).owned, 1);
});
test('one-time purchases cover just the chosen subject in both languages and never expire', () => {
  const p = {},
    [a, b] = subjects;
  assert.ok(confirmStart(p, 'game', a, 'buy', 0));
  assert.equal(p.wallet.history[0].usd, 20);
  assert.equal(confirmStart(p, 'game', a, 'buy', 0), false);
  assert.equal(confirmStart(p, 'lesson', b, 'buy', 0), false);
  assert.equal(balance(p, 0).remaining, 2);
  assert.equal(balance(p, 0).credits, 300);
  assert.equal(hasAccess(p, 'game', b, 0), false);
  assert.ok(subscribe(p, 0));
  assert.equal(hasAccess(p, 'game', b, 0), false);
  assert.ok(setRenewal(p, false, 0));
  p.catalog = { medium: 'si' };
  const restored = JSON.parse(JSON.stringify(p));
  assert.equal(selection('game/intl-chemistry', restored).subject.source, a.source);
  assert.equal(hasAccess(restored, 'game', a, 400 * day), true);
  assert.equal(hasAccess(restored, 'game', b, 400 * day), false);
  assert.equal(hasAccess(restored, 'lesson', a, 400 * day), false);
});
test('monthly classroom resets on the calendar anniversary and preserves the free balance', () => {
  const p = {},
    s = subjects[0];
  const jan = Date.UTC(2026, 0, 31, 12),
    feb = Date.UTC(2026, 1, 28, 12),
    mar = Date.UTC(2026, 2, 31, 12);
  assert.equal(terms.monthlyUSD, 15);
  assert.ok(confirmStart(p, 'lesson', s, 'spend', jan - day));
  const free = balance(p, jan).credits;
  assert.ok(subscribe(p, jan));
  assert.equal(subscribe(p, jan), false);
  assert.equal(balance(p, jan).credits, 10000);
  assert.ok(confirmStart(p, 'lesson', s, 'spend', jan));
  assert.equal(balance(p, feb - 1).credits, 10000 - lessonQuote(s, 'en').cost);
  assert.equal(balance(p, feb).credits, 10000);
  assert.equal(balance(p, feb).until, mar);
  assert.ok(setRenewal(p, false, feb));
  assert.ok(setRenewal(p, true, feb));
  assert.ok(setRenewal(p, false, feb));
  assert.equal(balance(p, mar - 1).full, true);
  assert.equal(balance(p, mar).full, false);
  assert.equal(balance(p, mar).credits, free);
  assert.ok(subscribe(p, mar));
  assert.equal(balance(p, Date.UTC(2028, 1, 29, 12)).until, Date.UTC(2028, 2, 31, 12));
});
test('insufficient funds never cause a debit or block owned games', () => {
  const p = {},
    s = subjects[0];
  subscribe(p, 0);
  p.wallet.paid = lessonQuote(s, 'en').cost;
  assert.equal(confirmStart(p, 'lesson', s, 'spend', 0, 'si'), false);
  assert.ok(confirmStart(p, 'lesson', s, 'spend', 0));
  assert.equal(balance(p, 0).credits, 0);
  assert.equal(confirmStart(p, 'lesson', subjects[1], 'spend', 0), false);
  assert.ok(confirmStart(p, 'game', s, 'buy', 0));
  assert.ok(hasAccess(p, 'game', s, 0));
  assert.equal(balance(p, 0).credits, 0);
});
test('previous bundled access and older permanent free games survive migration', () => {
  const p = {
    wallet: {
      free: 180,
      until: day,
      paid: 9500,
      picks: ['chemistry'],
      lessons: { physics: day },
      history: [],
    },
  };
  assert.ok(hasAccess(p, 'game', subjects[1], 0));
  assert.equal(balance(p, 0).credits, 9500);
  assert.equal(hasAccess(p, 'game', subjects[1], day), false);
  assert.ok(hasAccess(p, 'game', subjects[0], day));
  assert.equal(balance(p, day).credits, 180);
  assert.ok(subscribe(p, day));
  assert.equal(hasAccess(p, 'game', subjects[1], day), false);
});
test('existing purchases survive and invalid courses cannot draw credits', () => {
  const learner = { unlocks: ['lesson/chemistry', 'game/physics'] };
  assert.ok(hasAccess(learner, 'lesson', subjects[0]));
  assert.ok(hasAccess(learner, 'game', subjects[1]));
  assert.equal(confirmStart(learner, 'lesson', subjects[0], 'spend'), false);
  assert.equal(confirmStart(learner, 'toString', subjects[0], 'pick'), false);
  assert.equal(confirmStart(learner, 'game', { id: 'future' }, 'pick'), false);
  assert.equal(selection('lesson/future', learner).subject, null);
  assert.equal(selection('toString', learner), null);
  assert.equal(balance(learner).credits, terms.free);
});
test('each practical target is reachable without starting solved', () => {
  for (const { lab: a, source: id } of courses) {
    if (id === 'physics') continue;
    const min = a.min ?? 1;
    assert.notEqual(a.value(min), a.goal);
    let found = false;
    for (let x = min; x <= a.max; x += a.step ?? 1) if (a.value(x) === a.goal) found = true;
    assert.ok(found, id);
  }
});

test('local A/L streams share courses and keep each technology specialism distinct', () => {
  const pref = { syllabus: 'local', level: 'al' };
  const ids = (area) => subjectsFor(pref, area).map((s) => s.id);
  assert.deepEqual(categories, [
    'All subjects',
    'Science',
    'Maths',
    'Engineering Technology',
    'Biosystems Technology',
  ]);
  assert.deepEqual(ids('Maths'), ['maths', 'physics', 'chemistry', 'it']);
  assert.deepEqual(ids('Science'), ['chemistry', 'physics', 'biology', 'agriculture']);
  assert.deepEqual(ids('Engineering Technology'), ['engineering', 'science', 'it', 'agriculture']);
  assert.deepEqual(ids('Biosystems Technology'), ['biosystems', 'science', 'it', 'agriculture']);
  const it = subjectsFor(pref, 'Maths').find((s) => s.id === 'it');
  const learner = {};
  assert.ok(confirmStart(learner, 'game', it, 'pick'));
  for (const stream of ['Engineering Technology', 'Biosystems Technology']) {
    const shared = subjectsFor(pref, stream).find((s) => s.id === 'it');
    assert.equal(shared, it);
    assert.ok(hasAccess(learner, 'game', shared));
  }
  assert.equal(balance(learner).remaining, terms.gamePicks - 1);
});
test('O/L and international A/L keep their existing subject choices', () => {
  for (const syllabus of ['local', 'international']) {
    const pref = { syllabus, level: 'ol' };
    assert.deepEqual(categoriesFor(pref), ['All subjects']);
    assert.deepEqual(
      subjectsFor(pref).map((s) => s.name),
      ['Science', 'Maths'],
    );
    pref.level = 'al';
    const all = subjectsFor(pref);
    assert.equal(all.length, syllabus === 'local' ? 9 : 5);
    assert.deepEqual(
      categoriesFor(pref),
      syllabus === 'local' ? categories : ['All subjects', 'Science', 'Maths', 'Technology'],
    );
    const areas = categoriesFor(pref)
      .slice(1)
      .map((c) => subjectsFor(pref, c));
    assert.ok(areas.every((group) => group.length));
    assert.deepEqual(new Set(areas.flat()), new Set(all));
  }
});
test('each teaching language has its own replay window and the same calculations across all courses', () => {
  assert.equal(new Set(courses.map((s) => s.id)).size, courses.length);
  for (const s of courses) {
    const learner = { catalog: { syllabus: s.syllabus, level: s.level, medium: 'en' } };
    assert.ok(confirmStart(learner, 'lesson', s, 'spend'));
    learner.catalog.medium = 'si';
    assert.deepEqual(preferences(learner), learner.catalog);
    assert.equal(selection('lesson/' + s.id, learner).subject, null);
    assert.ok(confirmStart(learner, 'lesson', s, 'spend'));
    assert.equal(selection('lesson/' + s.id, learner).subject, s);
    assert.deepEqual(
      courses.filter((c) => hasAccess(learner, 'lesson', c)),
      courses.filter((c) => c.source === s.source),
    );
    assert.equal(selection('game/' + s.id, learner).subject, null);
    assert.equal(selection('lesson/' + s.id, {}).subject, null);
    const copy = localized(s, 'si');
    assert.notEqual(copy.question, s.question);
    assert.notEqual(copy.explain, s.explain);
    assert.notEqual(copy.lab.name, s.lab.name);
    assert.equal(copy.lab.value, s.lab.value);
    assert.equal(copy.correct, s.correct);
  }
});

import { readFileSync } from 'node:fs';
import { teachers, levels as difficulties, settings, hint, gradeAnswer } from './src/faculty.js';
test('personalizing is free, learner-specific, and does not bypass access confirmation', () => {
  const p = { name: 'Guest' };
  const subject = subjects[0];
  assert.deepEqual(selection('setup/' + subject.id, p), {
    product: 'lesson',
    subject: null,
    contents: false,
    module: null,
    ask: false,
  });
  assert.equal(selection('setup/missing', p).subject, null);
  assert.equal(balance(p).credits, 300);
  assert.deepEqual(settings(p), { name: '', teacher: 0, difficulty: 'Beginner' });
  p.classroom = { name: 'Aya', teacher: 9, difficulty: 'Hard' };
  assert.deepEqual(settings(JSON.parse(JSON.stringify(p))), p.classroom);
  assert.equal(selection('lesson/' + subject.id, p).subject, null);
  assert.ok(confirmStart(p, 'lesson', subject, 'spend'));
  const amount = balance(p).credits;
  assert.deepEqual(selection('setup/' + subject.id, p), {
    product: 'lesson',
    subject,
    contents: true,
    module: null,
    ask: false,
  });
  for (const t of teachers)
    for (const difficulty of difficulties) {
      p.classroom = { name: 'Aya', teacher: t.id, difficulty };
      assert.equal(selection('lesson/' + subject.id, p).subject, subject);
      assert.equal(balance(p).credits, amount);
    }
  assert.equal(settings({ name: 'Guest' }).teacher, 0);
});
test('every subject and language supports hints, multiple choice and numerical answers', () => {
  const expected = {
    chemistry: 54,
    physics: 20,
    maths: 3,
    biology: 72,
    science: 600,
    engineering: 1,
    biosystems: 80,
    it: 3,
    agriculture: 60,
    'ol-science': 24,
    'ol-maths': 40,
  };
  for (const c of courses)
    for (const medium of ['en', 'si']) {
      const s = localized(c, medium);
      assert.ok(hint(s, medium));
      assert.equal(gradeAnswer(s, String(expected[c.source]), true), true);
      assert.equal(gradeAnswer(s, '-99', true), false);
      assert.equal(gradeAnswer(s, 'ab'[s.correct], false), true);
      assert.equal(gradeAnswer(s, 'ab'[s.correct], true), null);
      assert.equal(gradeAnswer(s, s.options[s.correct].toLowerCase(), false), true);
      assert.equal(gradeAnswer(s, 'anything', false), null);
    }
  assert.equal(gradeAnswer(subjects[0], '54 degrees', true), null);
});
test('ten original teachers have 3D expression keys, portraits and timed speech', () => {
  const bytes = readFileSync('public/assets/faculty.glb');
  const gltf = JSON.parse(bytes.subarray(20, 20 + bytes.readUInt32LE(12)));
  const clips = JSON.parse(readFileSync('src/voices.json', 'utf8'));
  assert.equal(new Set(teachers.map((t) => t.name)).size, 10);
  for (const t of teachers) {
    assert.ok(readFileSync('public/' + t.portrait).length > 1000);
    assert.ok(clips['intro' + t.id]);
    for (const part of [
      'Faculty',
      'Head',
      'Eyes',
      'Gaze',
      'BrowL',
      'BrowR',
      'Lids',
      'ArmL',
      'ArmR',
      'Lips',
    ])
      assert.ok(gltf.nodes.some((n) => n.name === part + t.id));
    const lips = gltf.meshes[gltf.nodes.find((n) => n.name === 'Lips' + t.id).mesh];
    assert.deepEqual(lips.weights, Array(8).fill(0));
    assert.deepEqual(lips.extras.targetNames, [
      'Open',
      'Round',
      'Wide',
      'Closed',
      'Bite',
      'Tongue',
      'Purse',
      'Grin',
    ]);
    for (const s of courses)
      for (const part of ['question', 'explain']) assert.ok(clips[s.source + t.voice + part]);
  }
  for (const clip of Object.values(clips)) {
    // The bundled narration uses CBR 48 kbps (6 bytes per millisecond).
    const duration = readFileSync('public/' + clip.src).length / 6;
    assert.ok(clip.marks.at(-1)[0] < duration, clip.src);
    assert.ok(clip.marks.length > 8);
    assert.ok(
      clip.marks.every(([ms, id], i) => id >= 0 && id <= 21 && (!i || ms >= clip.marks[i - 1][0])),
    );
  }
});

import { modulesFor, moduleOf, moduleCount } from './src/modules.js';
test('local A/L lessons open a contents page of syllabus modules, then one module', () => {
  const p = { name: 'Guest' };
  const al = courses.filter((c) => c.level === 'al' && c.syllabus === 'local');
  assert.equal(al.length, 9);
  for (const c of al) {
    const groups = modulesFor(c);
    assert.ok(groups.length, c.name + ' has modules');
    const numbers = groups.flatMap((g) => g.modules.map((m) => m.number));
    assert.deepEqual(numbers, numbers.map((_, i) => i + 1), c.name + ' numbers run on');
    assert.equal(moduleCount(c), numbers.length);
  }
  assert.equal(moduleCount(al.find((c) => c.source === 'physics')), 11);
  assert.equal(moduleCount(al.find((c) => c.source === 'chemistry')), 14);
  assert.equal(modulesFor(courses.find((c) => c.syllabus === 'international')), null);
  assert.equal(modulesFor(courses.find((c) => c.level === 'ol')), null);
  const chemistry = al.find((c) => c.source === 'chemistry');
  assert.ok(confirmStart(p, 'lesson', chemistry, 'spend'));
  assert.equal(selection('lesson/' + chemistry.id, p).contents, true);
  const one = selection('lesson/' + chemistry.id + '/12', p);
  assert.equal(one.contents, false);
  assert.equal(one.module.title, 'Equilibrium');
  assert.equal(one.module.number, 12);
  assert.equal(selection('lesson/' + chemistry.id + '/99', p).contents, true);
  assert.equal(selection('lesson/' + chemistry.id + '/ask', p).ask, true);
  assert.equal(selection('lesson/' + chemistry.id + '/ask', p).contents, false);
  assert.equal(moduleOf(chemistry, 0), null);
});
