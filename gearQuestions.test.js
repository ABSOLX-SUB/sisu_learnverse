import test from 'node:test';
import assert from 'node:assert/strict';
import { gearAnswer } from './src/gearQuestions.js';
import { subjects } from './src/subjects.js';
import { localized } from './src/medium.js';

const notes = (...args) =>
  gearAnswer(...args)
    .map((step) => step.note)
    .join('\n');

test('the board speed, gear ratio and challenge have separate notes and teacher scripts', () => {
  for (const si of [false, true]) {
    const steps = gearAnswer('Why 60 rpm?', si);
    assert.match(steps[0].note, /120 × 12 = 1440/);
    assert.match(steps[1].note, /120 × 12 ÷ 24 = 60 rpm/);
    for (const { note, voice } of steps) {
      assert.notEqual(note, voice);
      assert.equal(/\p{Script=Sinhala}/u.test(voice), si);
    }
    assert.match(notes(si ? 'දැති අනුපාතය' : 'What is the gear ratio?', si), /24 ÷ 12 = 2/);
    assert.match(
      notes(
        si
          ? 'වේගය 40 rpm දක්වා අඩු කිරීමට දෙවන රෝදයට දැති කීයක් අවශ්‍යද?'
          : 'How many teeth would the driven gear need to slow down to 40 rpm?',
        si,
      ),
      /1440 ÷ 40 = 36/,
    );
  }
});

test('a different tooth count and a follow-up speed reuse the worked gear pair', () => {
  const q = 'What if the driven gear has 36 teeth?';
  const a = notes(q, false);
  assert.match(a, /120 × 12 ÷ 36 = 40 rpm/);
  assert.match(notes('What if the input is 90 rpm?', false, [{ q, a }]), /90 × 12 ÷ 36 = 30 rpm/);
  assert.match(notes('දෙවන රෝදයට දැති 48ක් තිබුණොත්?', true), /120 × 12 ÷ 48 = 30 rpm/);
  assert.match(
    notes('A 15-tooth gear turns at 80 rpm and drives a 30-tooth gear.'),
    /80 × 15 ÷ 30 = 40 rpm/,
  );
  assert.match(notes('What if the first gear has 18 teeth?'), /120 × 18 ÷ 24 = 90 rpm/);
});

test('the textbook exercise asks for turns, not revolutions per minute', () => {
  const gear = subjects.find((s) => s.id === 'engineering');
  for (const si of [false, true]) {
    const text = notes(localized(gear, si ? 'si' : 'en').question, si);
    assert.match(text, /3 × 12 ÷ 36 = 1/);
    assert.doesNotMatch(text, /rpm/);
  }
});

test('gear concepts answer the specific question and decline unsupported inputs', () => {
  assert.match(notes('Which direction does the second gear turn?'), /opposite/);
  assert.match(notes('How does gear size affect torque?'), /torque/);
  assert.match(notes('What does RPM mean?'), /revolutions per minute/);
  for (const q of [
    'How do pulleys work?',
    'What is speed?',
    'What about -5 teeth?',
    '0 teeth',
    '3.5 teeth',
    'If it has 72 teeth and 33, how fast?',
    'What are gears made of?',
  ])
    assert.equal(gearAnswer(q, false), null);
});
