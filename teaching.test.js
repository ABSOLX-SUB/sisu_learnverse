import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonStream, lessonGrammar, matchVoice } from './teaching.mjs';
import { explainNotes, notebook, writeAnswer } from './src/board.js';
import { boardText } from './src/material.js';
import { playback } from './src/playback.js';
import { spokenLine } from './src/lessonMap.js';

test('the synthesized voice has words for operators and subscripts', () => {
  assert.equal(spokenLine('2 × 3 = 6'), '2 times 3 equals 6');
  assert.equal(spokenLine('H₂O'), 'H 2 O');
  assert.equal(spokenLine('**O₂**', true), 'O₂');
});

const steps = [
  {
    note: 'Water contains hydrogen and oxygen.',
    voice:
      'Imagine taking apart a model of a water molecule. You get two hydrogen atoms and one oxygen atom.',
  },
  {
    note: '2H₂ + O₂ → 2H₂O',
    voice:
      'Two water molecules use up both oxygen atoms. Count the hydrogen atoms again. You need four in all.',
  },
];
const script = steps.map(({ note, voice }) => 'Board: ' + note + '\nTeacher: ' + voice).join('\n');

test('streaming keeps speech off the board at every split, and pairs every concept', () => {
  for (let split = 0; split < script.length; split++) {
    const events = [];
    const stream = lessonStream((e) => events.push(e));
    stream.push(script.slice(0, split));
    stream.push(script.slice(split));
    stream.finish();
    assert.deepEqual(events.pop(), { done: true, steps });
    assert.equal(events.map((e) => e.text).join(''), steps.map((s) => s.note).join('\n\n'));
  }
});

test('interrupted or verbatim teaching never counts as a completed lesson', () => {
  for (const bad of ['Board: Only a note', 'Board: A note\nTeacher: A note', '']) {
    const stream = lessonStream((e) => assert.ok(!e.done));
    stream.push(bad);
    assert.throws(() => stream.finish(), /Incomplete/);
  }
});

test('fresh answers and older boards keep spoken scripts through save, replay and download', async (t) => {
  globalThis.location = { protocol: 'http:' };
  t.after(() => delete globalThis.location);
  const notes = steps.map((s) => s.note);
  const question = 'How do we balance water?';
  t.mock.method(globalThis, 'fetch', async (url, request) => {
    assert.equal(url, '/api/teach');
    const body = JSON.parse(request.body);
    const lines = [];
    const stream = lessonStream((e) => lines.push(JSON.stringify(e)), body.notes);
    stream.push(body.notes ? steps.map((s) => 'Teacher: ' + s.voice).join('\n') : script);
    stream.finish();
    return new Response(lines.join('\n') + '\n');
  });
  const paints = [];
  const signal = new AbortController().signal;
  const answer = await writeAnswer(question, {}, signal, (s) => paints.push(s));
  assert.deepEqual(answer, steps);
  assert.equal(paints.at(-1), notes.join('\n\n'));
  const old = { q: question, a: notes.join('\n\n') };
  assert.deepEqual(
    await explainNotes(
      old,
      notes.map((note) => ({ note })),
      {},
      signal,
    ),
    steps,
  );
  const student = {};
  const book = notebook(student, 'chemistry', 'en');
  book.append(question, old.a, undefined, 0, answer);
  book.bookmark(1, 0);
  const restored = notebook(JSON.parse(JSON.stringify(student)), 'chemistry', 'en');
  assert.deepEqual(restored.bookmarks[0].board.turns[0].steps, steps);
  const download = boardText(restored.current, 'Chemistry', 'English');
  for (const { voice } of steps) assert.ok(download.includes(voice));
});

test('audio failure offers the transcript without marking the lesson complete', () => {
  const unavailable = () => called++;
  let called = 0;
  const player = { stop() {}, read: (text, si, done) => done(true) };
  const sequence = playback(player, { voice: () => true, advance: assert.fail, unavailable });
  sequence.start(steps[0].voice);
  assert.equal(sequence.state, 'idle');
  assert.equal(called, 1);
});

import { readVisual, formula } from './src/visuals.js';
test('a lesson step can carry one visual for the student to use', () => {
  const events = [];
  const stream = lessonStream((e) => events.push(e));
  stream.push('Board: V = I × R\nVisual: slider | V = I*R | I from 0 to 5 | R from 1 to 100\nTeacher: Drag the sliders and watch the voltage change as current or resistance grows.\n');
  stream.push('Board: Check it\nTeacher: Now think about what doubling the current does.\n');
  stream.finish();
  const { steps } = events.at(-1);
  assert.equal(steps[0].visual, 'slider | V = I*R | I from 0 to 5 | R from 1 to 100');
  assert.equal(steps[1].visual, undefined);
  assert.ok(!events.some((e) => e.text?.includes('Visual')), 'the visual line never streams as board text');
});
test('visual lines are read safely, and unusable ones are dropped', () => {
  assert.equal(readVisual('graph | y = a*x^2 + 1 | a from -3 to 3').kind, 'graph');
  assert.equal(readVisual('graph | y = sin x + k | k from 0 to 2').kind, 'graph');
  assert.equal(readVisual('slider | V = I*R | I from 0 to 5 | R from 1 to 100').f({ I: 2, R: 3 }), 6);
  assert.equal(readVisual('picture | convex lens ray diagram').words, 'convex lens ray diagram');
  assert.equal(readVisual('check | 2 + 2? | 3 | 4 | 5 | answer 2').right, 1);
  assert.equal(readVisual('slider | F = m*a | m from 1 to 10'), null, 'every name needs a range');
  assert.equal(readVisual('graph | y = x | k from 5 to 5'), null, 'an empty range');
  assert.equal(readVisual('check | Q? | A | B | answer 3'), null, 'answer outside the choices');
  assert.equal(readVisual('graph | y = constructor(x) | k from 0 to 1'), null);
  assert.equal(readVisual('slider | y = alert(1) | x from 0 to 1'), null);
  assert.equal(formula('2x^2 - 3x').run({ x: 2 }), 2);
  assert.equal(formula('-2^2').run({}), -4);
  assert.equal(formula('sqrt(16) + ln(e)').run({}), 5);
  assert.throws(() => formula('x +'));
});

test('a visual written as the board note is still shown as a visual', () => {
  const events = [];
  const stream = lessonStream((e) => events.push(e));
  stream.push('Board: picture | simple circuit with battery and resistor\nTeacher: Look at the picture and follow the current around the circuit.\n');
  stream.push('Board: check | If V doubles, what happens to I? | Doubles | Halves | answer 1\nTeacher: Tap the answer you think is right.\n');
  stream.finish();
  const [a, b] = events.at(-1).steps;
  assert.equal(a.visual, 'picture | simple circuit with battery and resistor');
  assert.equal(a.note, 'Simple circuit with battery and resistor');
  assert.equal(b.note, 'If V doubles, what happens to I?');
});

test('graphs and sliders the model writes loosely still become a usable graph', () => {
  const plain = readVisual('graph | y = x^2 | x from -5 to 5');
  assert.equal(plain.control, null);
  assert.deepEqual([plain.domain.min, plain.domain.max], [-5, 5]);
  const explore = readVisual('slider | y = a*x^2 | a from -2 to 2');
  assert.equal(explore.kind, 'graph');
  assert.equal(explore.control.name, 'a');
});

test('choices the model numbered itself are shown without the number', () => {
  assert.deepEqual(readVisual('check | Which? | 1) Constant force | 2) Force proportional to x | answer 2').choices, ['Constant force', 'Force proportional to x']);
});

test('a quick question has four answers and a reason shown after the tap', () => {
  const v = readVisual('check | What is R for 6 V and 2 A? | 12 ohms | 3 ohms | 8 ohms | 4 ohms | answer 2 | why R = V / I = 6 / 2 = 3 ohms');
  assert.equal(v.choices.length, 4);
  assert.equal(v.right, 1);
  assert.equal(v.why, 'R = V / I = 6 / 2 = 3 ohms');
  assert.equal(readVisual('check | Q? | A | B | answer 1').why, '');
  const grammar = lessonGrammar(0, false, true);
  assert.match(grammar, /root ::= concept "\\n" asked "\\n" shown "\\n" asked/);
  assert.match(grammar, /check ::= "check \| " ctext \( " \| " ctext \)\{4\} " \| answer " \[1-4\] " \| why " ctext/);
});

test('quick questions with more than one right answer are left out', () => {
  assert.equal(readVisual('check | What are the three main subatomic particles? | Proton | Electron | Photon | Neutron | answer 4'), null);
  assert.equal(readVisual('check | What is the charge of a neutron? | Positive | Negative | Zero | Neutral | answer 3'), null);
  assert.equal(readVisual('check | Which way? | Increases | Rises | Falls | Stays the same | answer 1'), null);
  assert.equal(readVisual('check | Which? | Proton | proton | Neutron | Electron | answer 1'), null);
  assert.deepEqual(readVisual('check | Q? | a | b | c | answer 2 | answer 2 | why x').choices, ['a', 'b', 'c']);
  assert.ok(readVisual('check | What is R for 6 V and 2 A? | 12 ohms | 3 ohms | 8 ohms | 4 ohms | answer 2 | why R = V / I'));
});

test("the teacher's words match what the board shows", () => {
  const quiz = readVisual('check | Where are protons found? | In the electron cloud | In the nucleus | Orbiting | Outer shell | answer 2');
  assert.equal(
    matchVoice('Protons and neutrons sit together. Look at the slider now. They are in the nucleus.', quiz),
    'Protons and neutrons sit together. Tap the answer you think is right.',
  );
  assert.equal(matchVoice('A proton is positive. Now look at the picture of it.', null), 'A proton is positive.');
  assert.equal(matchVoice('Look at the picture closely.', readVisual('picture | lens ray diagram')), 'Look at the picture closely.');
  assert.equal(matchVoice('Look at the picture.', null, true), 'Look at the picture.', 'existing notes are re-voiced unchanged');
});

test('LaTeX and markdown from the model are shown as plain symbols', async () => {
  const { plainMath } = await import('./teaching.mjs');
  assert.equal(plainMath('Ohm (\\Omega) is the unit'), 'Ohm (Ω) is the unit');
  assert.equal(plainMath('N has $2p^3$, needing *more* energy'), 'N has 2p³, needing more energy');
  assert.equal(plainMath('Q = I * t * 2'), 'Q = I * t * 2', 'multiplication stars stay');
  assert.equal(plainMath('**Key** idea'), 'Key idea');
});

test('a voice that only talks about a missing visual is not kept', () => {
  assert.equal(matchVoice('Drag the slider to see how the voltage changes.', null), '');
  const events = [];
  const stream = lessonStream((e) => events.push(e));
  stream.push("Board: Ohm's law needs constant temperature\nTeacher: Drag the slider to see how the voltage and current relate.\n");
  stream.finish();
  const [step] = events.at(-1).steps;
  assert.equal(step.voice, "Look at the board: Ohm's law needs constant temperature");
});
