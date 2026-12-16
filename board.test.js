import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { notebook, repetition } from './src/board.js';
import { speechTrack, articulation, acting } from './src/performance.js';

test('whiteboard history survives reload and stays separate by subject, learner and language', () => {
  const student = {};
  const book = notebook(student, 'chemistry', 'en');
  book.append('Why does ice float?', 'Ice is less dense than water.');
  book.append('Can you show an example?', 'Imagine an ice cube in a glass.');
  const saved = book.current;
  book.open(null);
  book.append('New topic', 'A new explanation');
  assert.equal(book.list.length, 2);
  assert.equal(book.turns.length, 1);
  book.open(saved);
  assert.equal(book.turns.length, 2);
  assert.equal(notebook({}, 'chemistry', 'en').list.length, 0);
  assert.equal(notebook(student, 'chemistry', 'si').list.length, 0);
  assert.equal(notebook(student, 'physics', 'en').list.length, 0);
  const restored = notebook(JSON.parse(JSON.stringify(student)), 'chemistry', 'en');
  restored.delete(restored.current);
  assert.equal(restored.list.length, 1);
  assert.equal(restored.list[0].turns.length, 2);
});
test('repeated words are detected before a bad explanation is saved or narrated', () => {
  assert.ok(repetition('දෙයක් දෙයක් දෙයක් දෙයක් '));
  assert.ok(repetition('try this try this try this try this'));
  assert.ok(!repetition('A ray of light can bounce off a surface.'));
});
test('a compound sound and a lip closure each keep their own pose', () => {
  const track = speechTrack([
    [0, 0],
    [110, 2],
    [110, 6],
    [340, 21],
    [410, 0],
  ]);
  assert.equal(articulation(track, 110)[0], 1);
  assert.equal(articulation(track, 221)[2], 1);
  assert.equal(articulation(track, 330)[3], 1);
  assert.equal(
    articulation(track, 500).reduce((a, b) => a + b),
    0,
  );
});
test('all speech tracks have finite facial curves, with relaxed lips after playback', () => {
  for (const clip of Object.values(JSON.parse(readFileSync('src/voices.json')))) {
    const track = speechTrack(clip.marks);
    for (let i = 0; i < track.length; i++) {
      const ms = track[i].at;
      if (i) assert.ok(ms > track[i - 1].at);
      const { values } = acting(ms / 1000, 0, articulation(track, ms), true);
      assert.ok(Object.values(values).every((v) => Number.isFinite(v) && v >= 0 && v <= 1));
    }
    assert.ok(articulation(track, track.at(-1).at + 100).every((x) => x === 0));
  }
});

import { learningPreferences, sizes, teachingInstruction } from './src/learning.js';

test('existing learners start with theory and readable board text', () => {
  const older = { classroom: { teacher: 6, difficulty: 'Medium' } };
  assert.deepEqual(learningPreferences(older), { focus: 'theory', fontSize: 14 });
  assert.equal(older.classroom.teacher, 6);
  assert.deepEqual(sizes, [10, 11, 12, 13, 14, 15]);
  for (const fontSize of sizes) {
    const learner = JSON.parse(JSON.stringify({ classroom: { focus: 'examples', fontSize } }));
    assert.deepEqual(learningPreferences(learner), { focus: 'examples', fontSize });
  }
  for (const fontSize of [9, 10.5, 16, null, '15']) {
    assert.deepEqual(learningPreferences({ classroom: { focus: 'constructor', fontSize } }), {
      focus: 'theory',
      fontSize: 14,
    });
  }
});
test('teaching focus selects a bounded instruction for the tutor', () => {
  assert.match(teachingInstruction('theory'), /why it works/);
  assert.match(teachingInstruction('examples'), /worked example/);
  assert.match(teachingInstruction('revision'), /revision notes/);
  assert.equal(teachingInstruction('unrecognized'), teachingInstruction('theory'));
});

import { videoId, videoUrl, inQuestion, excerpt, plainText, boardText } from './src/material.js';
import { captions } from './materials.mjs';

test('video links are parsed as IDs, dropping playlist and tracking parameters', async () => {
  const id = '12a4_6-89Ab';
  for (const link of [
    videoUrl(id) + '?t=35',
    'youtube.com/shorts/' + id,
    'https://www.youtube.com/watch?list=abc&v=' + id,
    'https://m.youtube.com/live/' + id,
  ]) {
    assert.equal(videoId(inQuestion('Explain ' + link + '.')[0]), id);
  }
  for (const link of [
    'https://youtube.com.invalid/watch?v=' + id,
    'https://www.youtube.com/playlist?list=' + id,
    'https://youtu.be/short',
    'https://foo@youtube.com/watch?v=' + id,
  ]) {
    assert.equal(videoId(link), undefined);
  }
  await assert.rejects(captions('https://example.com', new AbortController().signal), /Invalid/);
});
test('study excerpts keep relevant material and strip subtitle timing only for captions', () => {
  const text = 'WEBVTT\n\n1\n00:00:02.560 --> 00:00:04.340\nIt&#39;s raining.';
  assert.equal(plainText(text, true), "It's raining.");
  assert.equal(plainText('NOTE Read these details'), 'NOTE Read these details');
  const long =
    'A short sentence. '.repeat(1234) +
    'This passage discusses molecules. ' +
    'the end. '.repeat(4000);
  const selected = excerpt(long, 'Explain molecules');
  assert.ok(selected.length <= 4600);
  assert.match(selected, /molecules/);
  assert.ok(excerpt('අද '.repeat(3000), '').length <= 950);
});
test('My Work exports plain text from both existing boards and sourced questions', () => {
  const student = {};
  const book = notebook(student, 'science', 'si');
  book.append('What is this?', '**Science**');
  book.append('Explain', 'ආලෝකය', 'light.pdf');
  const result = boardText(book.current, 'Science', 'Sinhala');
  assert.match(result, /Science · Sinhala/);
  assert.match(result, /What is this\?/);
  assert.ok(!result.includes('**'));
  assert.match(result, /light.pdf/);
  assert.match(result, /ආලෝකය/);
});

import { ancestry } from './src/branches.js';
import { sections } from './src/lessonMap.js';
import { waterLesson, waterDiagram } from './src/molecule.js';
import { courses } from './src/subjects.js';
import { exploration } from './src/explorations.js';
import { playback } from './src/playback.js';

test('Save remembers the latest step of a guided lesson before the first question', () => {
  const learner = {};
  const book = notebook(learner, 'chemistry', 'en');
  const model = { title: 'Balancing equations', text: '2H₂ + O₂ → 2H₂O' };
  book.bookmark(0, 1, model);
  book.bookmark(0, 3, model);
  const saved = JSON.parse(JSON.stringify(learner));
  const restored = notebook(saved, 'chemistry', 'en');
  assert.equal(restored.list.length, 1);
  assert.equal(restored.bookmarks.length, 1);
  const { board, topic, step } = restored.bookmarks[0];
  assert.deepEqual(board.turns, []);
  assert.deepEqual(board.canvas.model, model);
  assert.equal(topic, 0);
  assert.equal(board.canvas.active, topic);
  assert.equal(step, 3);
  assert.equal(notebook({}, 'chemistry', 'en').bookmarks.length, 0);
  assert.equal(notebook(saved, 'chemistry', 'si').bookmarks.length, 0);
  assert.equal(notebook(saved, 'intl-chemistry', 'en').bookmarks.length, 0);
});

test('saving a topic leaves earlier work and later answers intact across boards', () => {
  const learner = {};
  const book = notebook(learner, 'chemistry', 'en');
  const pages = { 0: { items: [{ type: 'sticky', text: 'My earlier note' }] } };
  const model = { title: 'Balancing equations' };
  book.saveCanvas({ pages });
  book.bookmark(0, 2, model);
  book.append('Why?', 'Atoms are conserved.', undefined, 0);
  book.bookmark(1, 0, model);
  book.append('What next?', 'Count hydrogen.', undefined, 1);
  book.open(null);
  book.bookmark(0, 1, model);
  const restored = notebook(JSON.parse(JSON.stringify(learner)), 'chemistry', 'en');
  assert.equal(restored.bookmarks.length, 3);
  const { board, topic } = restored.bookmarks.find((item) => item.topic === 1);
  restored.open(board);
  assert.equal(restored.turns[topic - 1].a, 'Atoms are conserved.');
  assert.equal(restored.turns[1].a, 'Count hydrogen.');
  assert.equal(restored.current.saved[0].step, 2);
  assert.deepEqual(restored.current.canvas.pages, pages);
  assert.match(boardText(restored.current, 'Chemistry', 'English'), /My earlier note/);
  restored.delete(board);
  assert.equal(restored.bookmarks.length, 1);
  assert.equal(restored.bookmarks[0].step, 1);
});

const editingControls = /<(?:input|button|textarea|select)\b|contenteditable|draggable="true"/i;

test('the teacher balances oxygen then hydrogen with matching read-only diagrams', () => {
  for (const si of [false, true]) {
    const { steps } = waterLesson(si);
    assert.deepEqual(
      steps.map((step) => step.equation),
      ['H₂ + O₂ → H₂O', 'H₂ + O₂ → 2H₂O', '2H₂ + O₂ → 2H₂O', '2H₂ + O₂ → 2H₂O'],
    );
    for (const [i, step] of steps.entries()) {
      const [h, o, w] = step.counts;
      assert.deepEqual(step.atoms, [
        [2 * h, 2 * w],
        [2 * o, w],
      ]);
      assert.equal(
        step.atoms.findIndex(([left, right]) => left !== right),
        [1, 0, -1, -1][i],
      );
      const diagram = waterDiagram(step, si);
      assert.ok(diagram.includes(step.equation));
      assert.ok(diagram.includes(step.note));
      assert.doesNotMatch(diagram, editingControls);
    }
  }
});

test('other subjects show a worked diagram without editable model controls', (t) => {
  globalThis.document = { createElement: () => ({ style: {} }) };
  t.after(() => delete globalThis.document);
  for (const subject of courses.filter((course) => course.source !== 'chemistry')) {
    for (const si of [false, true]) {
      const { element } = exploration(subject, si);
      assert.match(element.innerHTML, /<svg\b/);
      assert.ok(element.innerHTML.includes(element.snapshot().text));
      assert.doesNotMatch(element.innerHTML, editingControls, subject.id);
    }
  }
});

test('lesson playback pauses the teacher and ignores narration from a stopped step', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  const callbacks = [];
  const player = {
    read: (text, si, done) => callbacks.push(done),
    pause: t.mock.fn(),
    resume: t.mock.fn(),
    stop: t.mock.fn(),
  };
  const advance = t.mock.fn(() => false);
  const lesson = playback(player, { voice: () => true, advance, changed: () => {} });
  lesson.start('Count the atoms.');
  lesson.stop();
  lesson.start('Balance oxygen.');
  callbacks[0]();
  t.mock.timers.tick(10000);
  assert.equal(advance.mock.callCount(), 0);
  lesson.pause();
  assert.equal(player.pause.mock.callCount(), 1);
  assert.equal(lesson.state, 'paused');
  lesson.resume();
  assert.equal(player.resume.mock.callCount(), 1);
  assert.equal(lesson.state, 'playing');
  callbacks[1]();
  t.mock.timers.tick(1000);
  assert.equal(advance.mock.callCount(), 1);
  assert.equal(lesson.state, 'ended');
});

test('silent and unavailable narration both leave reading time and respect pause and stop', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  for (const enabled of [false, true]) {
    const player = { stop() {}, read: (text, si, done) => done(true) };
    const advance = t.mock.fn(() => false);
    const lesson = playback(player, { voice: () => enabled, advance, changed: () => {} });
    lesson.start('Count the atoms.');
    t.mock.timers.tick(1000);
    assert.equal(advance.mock.callCount(), 0);
    lesson.pause();
    t.mock.timers.tick(10000);
    assert.equal(advance.mock.callCount(), 0);
    lesson.resume();
    t.mock.timers.tick(10000);
    assert.equal(advance.mock.callCount(), 1);
    lesson.start('Balance oxygen.');
    lesson.stop();
    t.mock.timers.tick(10000);
    assert.equal(advance.mock.callCount(), 1);
    assert.equal(lesson.state, 'idle');
  }
});

test('follow-up context includes its ancestors in order and excludes sibling discussions', () => {
  const book = notebook({}, 'physics', 'en');
  book.append('Reflection?', 'Light bounces.', undefined, 0);
  book.append('An example?', 'A mirror.', 'optics.pdf', 1);
  book.append('Diffraction?', 'Light spreads.', undefined, 0);
  book.append('At which angle?', 'The angle of incidence.', undefined, 2);
  const turns = JSON.parse(JSON.stringify(book.turns));
  assert.deepEqual(ancestry(turns, 0), []);
  assert.deepEqual(ancestry(turns, 3), [turns[2]]);
  assert.deepEqual(ancestry(turns, 4), [turns[0], turns[1], turns[3]]);
  assert.equal(turns[1].source, 'optics.pdf');
});

test('legacy questions and invalid parents use the previous question without creating cycles', () => {
  const turns = [
    { q: 'Old question' },
    { parent: 2 },
    { parent: 4 },
    { parent: -1 },
    { parent: 1.5 },
  ];
  assert.deepEqual(ancestry(turns, turns.length), turns);
});

test('canvas-only boards survive reload and editing one board leaves the other board intact', () => {
  const learner = {};
  const book = notebook(learner, 'maths', 'en');
  const sketch = {
    active: 0,
    value: '3',
    pages: {
      0: {
        items: [
          {
            type: 'pen',
            points: [
              [12, 30],
              [20, 60],
            ],
            color: 2,
          },
        ],
      },
    },
  };
  book.saveCanvas(sketch);
  const first = book.current;
  assert.deepEqual(first.turns, []);
  book.open(null);
  book.append('Where is the peak?', 'At x = 3.', undefined, 0);
  const review = {
    active: 1,
    pages: { 1: { items: [], step: 1, rating: 'again', reply: 'At 3 m' } },
  };
  book.saveCanvas(review);
  book.open(first);
  book.saveCanvas({ ...sketch, value: '4' });
  const saved = JSON.parse(JSON.stringify(learner));
  const restored = notebook(saved, 'maths', 'en');
  assert.equal(restored.list.length, 2);
  assert.deepEqual(restored.current.canvas, { ...sketch, value: '4' });
  assert.deepEqual(restored.turns, []);
  restored.open(restored.list[1]);
  assert.deepEqual(restored.current.canvas, review);
  assert.equal(restored.turns[0].parent, 0);
  assert.equal(notebook(saved, 'maths', 'si').list.length, 0);
  assert.equal(notebook(saved, 'physics', 'en').list.length, 0);
});

test('step cards preserve paragraphs and equations while grouping a heading with its explanation', () => {
  const intro = 'One molecule contains two hydrogen atoms and one oxygen atom. '.repeat(4).trim();
  const formula = '2H₂ + O₂ → 2H₂O\nදෙපසම O පරමාණු දෙකක් ඇත.';
  const parts = sections('## Atoms\n\n' + intro + '\n\n### Equation\n\n' + formula);
  assert.deepEqual(parts, ['Atoms\n\n' + intro, 'Equation\n\n' + formula]);
  assert.deepEqual(sections(' \n\n '), ['']);
});

test('downloads include sticky notes, typed annotations and recall explanations on the right pages', () => {
  const book = notebook({}, 'chemistry', 'si');
  const modelPage = { items: [{ type: 'sticky', text: 'Count oxygen first' }] };
  book.saveCanvas({ active: 0, pages: { 0: modelPage } });
  const download = () => boardText(book.current, 'Chemistry', 'Sinhala');
  assert.match(download(), /Interactive model · My notes\nCount oxygen first/);
  book.append('Which formula?', '**H₂O**', 'water.pdf', 0);
  book.saveCanvas({
    active: 1,
    pages: {
      0: modelPage,
      1: {
        items: [
          { type: 'text', text: 'My reminder' },
          {
            type: 'connect',
            points: [
              [0, 20],
              [50, 80],
            ],
          },
        ],
        reply: 'ජලය',
      },
      2: { items: [{ type: 'pen', points: [[999, 0]] }] },
    },
  });
  const notes = download();
  assert.match(notes, /Question 1 · My notes\nMy reminder\nMy explanation — ජලය/);
  assert.match(notes, /1\. Which formula\?\nSource · water\.pdf\n\nH₂O/);
  assert.doesNotMatch(notes, /Question 2|undefined|999|\[object Object\]/);
});
