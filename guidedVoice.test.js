import { test } from 'node:test';
import assert from 'node:assert/strict';
import { courses } from './src/subjects.js';
import { waterLesson } from './src/molecule.js';
import { exploration } from './src/explorations.js';
import { guidedVoice } from './src/guidedVoice.js';

test('every guided frame has a separate spoken explanation in each teaching language', (t) => {
  globalThis.document = { createElement: () => ({ style: {} }) };
  t.after(() => delete globalThis.document);
  for (const course of courses) {
    for (const si of [false, true]) {
      const lab = course.source === 'chemistry' ? waterLesson(si) : exploration(course, si);
      lab.steps ??= [lab.idea, lab.element.snapshot().text, lab.challenge].map((voice) => ({ voice }));
      const scripts = guidedVoice(course, si, lab);
      assert.equal(scripts.length, lab.steps.length);
      assert.equal(new Set(scripts).size, lab.steps.length);
      for (const [i, line] of scripts.entries()) {
        assert.match(line, si ? /\p{Script=Sinhala}/u : /[a-z]/i, course.id);
        assert.doesNotMatch(line, /[0-9°×→÷=²₀-₉]/u, course.id);
        assert.notEqual(line, lab.steps[i].voice, course.id);
        assert.notEqual(line, lab.steps[i].note, course.id);
      }
    }
  }
});

test('a new guided frame can use its own narration until a separate script is added', () => {
  const lab = { steps: [{ voice: 'A new demonstration.' }] };
  assert.deepEqual(guidedVoice({ source: 'new' }, false, lab), ['A new demonstration.']);
});
