import { jobs } from './course.js';
import { sequence } from './seq-state.js';

// Builds a practical's state machine straight from its existing lesson, so the
// prompts, ranges and answers stay in one place. Choice steps use keys c0, c1, …;
// dial steps keep their value in v<step> and are confirmed with `ok`.
// `def.finale` adds an unscored closing animation whose progress is s.g (0 to 1).
export function lessonState(def) {
  const job = jobs.find((j) => j.id === def.job),
    lesson = def.course((en) => en)[def.job].steps,
    n = lesson.length;
  const steps = lesson.map((st, i) =>
    st.choices
      ? { id: 's' + i, kind: 'choice', keys: st.choices.map((_, k) => 'c' + k), answer: 'c' + st.answer }
      : st.dial
        ? { id: 's' + i, kind: 'dial', field: 'v' + i, dial: st.dial, answer: st.answer, key: 'ok' }
        : // A step with neither is a set of readings to collect: its answer is how many.
          { id: 's' + i, kind: 'tally', field: 't' + i, keys: Array.from({ length: st.answer }, (_, k) => 't' + k) },
  );
  if (def.finale) steps.push({ id: 'run', kind: 'wait', field: 'g', time: def.finale.time || 4, auto: true });
  const seq = sequence(steps, {
    extra: () => (def.finale ? {} : { g: 0 }),
    // Free practice: every dial can be moved, and `g` scrubs the closing animation.
    free(s, val, name) {
      if (name === 'g') return void (s.g = Math.min(1, Math.max(0, +val / 100 || 0)));
      const d = lesson[+String(name).slice(1)]?.dial;
      if (d) s[name] = Math.round(Math.min(d.max, Math.max(d.min, Math.round((+val || 0) / d.step) * d.step)) * 1000) / 1000;
    },
  });
  // Index of the step in play: -1 before the start, n once every question is answered.
  const at = (s) => (s.stage === 'intro' ? -1 : s.stage[0] === 's' ? +s.stage.slice(1) : n);
  const free = (s) => s.stage === 'free';
  // A dial's value as the bench should show it: the confirmed answer once the step is passed.
  const val = (s, i) => (free(s) || at(s) <= i ? s['v' + i] : lesson[i].answer);
  // The readings collected so far in tally step i, as key names t0, t1, …
  const got = (s, i) => (free(s) || at(s) > i ? steps[i].keys : s['t' + i] || []);
  // True once step i has been answered correctly.
  const ok = (s, i) => at(s) > i;
  return { ...seq, job, lesson, n, at, val, ok, got, free, g: (s) => (seq.done(s) && !def.finale ? 1 : s.g) };
}

const cut = (text, max = 34) => (text.length > max ? text.slice(0, max - 1) + '…' : text);
const unitOf = (step) => (step.dial?.unit ? ' ' + step.dial.unit : '');
// Rows for the data sheet and the diagram fallback. Answers appear only once earned.
export function lessonRows(h, lesson, s, live) {
  return lesson.map((st, i) => {
    const passed = h.ok(s, i),
      now = live && h.at(s) === i && st.dial;
    return [
      i + 1 + '. ' + st.label,
      now
        ? s['v' + i] + unitOf(st)
        : st.choices
          ? cut(st.choices[st.answer])
          : st.dial
            ? (h.free(s) ? s['v' + i] : st.answer) + unitOf(st)
            : h.got(s, i).length + ' / ' + st.answer,
      passed || now || (!st.choices && !st.dial && h.at(s) === i),
    ];
  });
}
