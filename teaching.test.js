import test from 'node:test';
import assert from 'node:assert/strict';
import { lessonStream } from './teaching.mjs';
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
