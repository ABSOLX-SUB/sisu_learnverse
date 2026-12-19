import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courses } from './src/subjects.js';
import { waterLesson } from './src/molecule.js';
import { exploration } from './src/explorations.js';
import { guidedVoice } from './src/guidedVoice.js';
import { lessonAnswer } from './src/lessonQuestions.js';

function lesson(subject, si = false) {
  const lab = subject.source === 'chemistry' ? waterLesson(si) : exploration(subject, si);
  lab.steps ??= [lab.idea, lab.element.snapshot().text, lab.challenge].map((note) => ({ note }));
  const scripts = guidedVoice(subject, si, lab);
  const frames = lab.steps.map((step, i) => ({ ...step, voice: scripts[i] }));
  return {
    ask: (q, history) => lessonAnswer(q, subject, si, frames, history),
    lab,
    frames,
  };
}

test.beforeEach(() => {
  globalThis.document = { createElement: () => ({ style: {} }) };
});
test.afterEach(() => delete globalThis.document);

test('guided questions use the chosen language for notes and separate teacher explanations', () => {
  for (const subject of courses) {
    for (const si of [true, false]) {
      const { ask, lab } = lesson(subject, si);
      const prompts = si
        ? ['ආයුබෝවන්!', 'උදාහරණයක් දෙන්න', 'නැවත පැහැදිලි කරන්න', 'සූත්‍රය']
        : ['Hi!', 'Could you give me an example?', 'Please explain again.', 'What is the formula?'];
      for (const q of [...prompts, lab.challenge]) {
        const steps = ask(q);
        assert.ok(steps?.length, subject.id + ' ' + q);
        for (const { note, voice } of steps) {
          assert.ok(note && voice);
          assert.notEqual(note, voice);
          assert.equal(/\p{Script=Sinhala}/u.test(note), si);
          assert.equal(/\p{Script=Sinhala}/u.test(voice), si);
        }
      }
    }
  }
});

test('a student can ask about the equation or a specific challenge, then ask why', () => {
  const course = (source) => courses.find((s) => s.source === source);
  const water = lesson(course('chemistry'));
  assert.match(water.ask('Why 2 water molecules?').at(-1).note, /2H₂ \+ O₂ → 2H₂O/);
  const it = lesson(course('it'), true);
  assert.match(it.ask('වර්ණ 64 ක් සඳහා බිටු කීයක් ඕනද?')[0].note, /2⁶ = 64/);
  const { ask, frames } = lesson(course('physics'));
  assert.match(ask('How does reflection work?')[1].note, /2 × 10° = 20°/);
  const history = [{ q: 'Turning light', a: 'Current step — ' + frames[2].note }];
  assert.match(ask('Why?', history)[0].note, /30° ÷ 2 = 15°/);
});

test('engineering questions can change the gear pair and refer back to it', () => {
  const { ask } = lesson(
    courses.find((c) => c.source === 'engineering'),
    true,
  );
  const q = 'What if the driven gear has 36 teeth?';
  const a = ask(q).at(-1).note;
  assert.match(a, /120 × 12 ÷ 36 = 40 rpm/);
  assert.match(
    ask('What if the input is 90 rpm?', [{ q, a }]).at(-1).note,
    /90 × 12 ÷ 36 = 30 rpm/,
  );
  assert.match(ask('What does rpm mean?')[0].note, /මිනිත්තුවකට/);
});

test('civil engineering questions leave the previous gear calculation behind', () => {
  const engineering = courses.find((c) => c.source === 'engineering');
  const gear = { q: 'Gear speed', a: '120 × 12 ÷ 36 = 40 rpm' };
  const q = 'සිවිල් ඉංජිනේරු විද්‍යාව යනු කුමක්ද?';
  const { ask } = lesson(engineering, true);
  const a = ask(q, [gear])[0].note;
  assert.match(a, /සිවිල්/);
  assert.doesNotMatch(a, /දැති|rpm/);
  assert.match(ask('උදාහරණයක් දෙන්න', [{ q, a }])[0].note, /පාලම/);
  assert.match(
    lesson(engineering).ask('Can you explain basic concept of civil engineering?')[0].note,
    /infrastructure/,
  );
});

test('leave unsupported topics and changed inputs to the full teacher', () => {
  const { ask } = lesson(courses.find((c) => c.source === 'physics'));
  for (const q of [
    '',
    'Explain photosynthesis',
    'Can you give me a different topic?',
    'What if the mirror turns 9°?',
    'A ray turns 48°.',
    '<img>mirror',
    'https://example.com/reflection',
  ]) {
    assert.equal(ask(q), null, q);
  }
});
