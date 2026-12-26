import { categoriesFor, preferences, subjectsFor, technologyStreams } from './subjects.js';
import { localized } from './medium.js';

export const streamField = `<label class="studentStream">A/L stream
  <select name="stream" aria-describedby="streamSubjects"></select>
</label>`;
export const streamPreview = '<p id="streamSubjects" aria-live="polite"></p>';

// Profile details can change the syllabus, level and language. On the teacher
// screen these are fixed, and "level" is the teacher's difficulty control.
export function streamPicker(form, initial) {
  const { stream, syllabus, level, medium } = form.elements;
  const preview = form.querySelector('#streamSubjects');
  const filters = () =>
    syllabus ? { syllabus: syllabus.value, level: level.value, medium: medium.value } : initial;
  const read = () => preferences({ catalog: { ...filters(), stream: stream.value } });

  function describe() {
    const pref = read();
    const subjects = subjectsFor(pref);
    preview.lang = pref.stream ? pref.medium : 'en';
    if (!pref.stream) {
      preview.textContent = `Show all ${subjects.length} subjects in the classroom and labs.`;
      return;
    }
    const names = subjects.map((s) => localized(s, pref.medium).name);
    if (technologyStreams[pref.stream]) {
      const choice = names.splice(2).join(pref.medium === 'si' ? ' හෝ ' : ' or ');
      names.push(choice);
    }
    preview.textContent = names.join(' · ');
  }
  function update(selected) {
    const options = categoriesFor(filters());
    const hidden = options.length === 1;
    stream.closest('label').hidden = preview.hidden = stream.disabled = hidden;
    stream.replaceChildren(
      ...options.map((name) => new Option(name, name, false, name === selected)),
    );
    describe();
  }
  if (syllabus) {
    syllabus.onchange = level.onchange = () => update(stream.value);
    medium.onchange = describe;
  }
  stream.onchange = describe;
  update(initial.stream);
  return read;
}
