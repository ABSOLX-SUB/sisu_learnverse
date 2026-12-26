import { hostedPreview } from './hosting.js';

// Only send recent context to the local tutor. Boards are stored per learner.
export function repetition(text) {
  // Detect the same word or short phrase four times in succession.
  return /(?:^|\s)([^\s]{2,40}(?:\s+\S{1,40}){0,6})(?:\s+\1){3}(?=\s|$)/iu.test(text.slice(-550));
}
export async function writeAnswer(question, options, signal, paint) {
  if (hostedPreview || location.protocol === 'file:')
    throw Error('Open the local Sisu website to use the AI teacher.');
  const response = await fetch('/api/teach', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...options, text: question }),
    signal,
  });
  if (!response.ok)
    throw Error(await response.json().catch(() => 'The local teacher is unavailable.'));
  const stream = response.body.pipeThrough(new TextDecoderStream()).getReader();
  let rest = '',
    answer = '';
  for (;;) {
    const { value, done } = await stream.read();
    if (done) break;
    const lines = (rest + value).split('\n');
    rest = lines.pop();
    for (const line of lines) {
      const event = JSON.parse(line);
      if (event.error) throw Error(event.error);
      if (event.done) {
        if (
          !event.steps?.length ||
          event.steps.some(
            ({ note, voice }) =>
              !note?.trim() || !voice?.trim() || repetition(note) || repetition(voice),
          )
        )
          throw Error('The explanation was incomplete or repeated. Please try again.');
        return event.steps;
      }
      if (event.text) {
        answer += event.text;
        if (repetition(answer)) {
          await stream.cancel();
          throw Error(
            options.medium === 'si'
              ? 'The Sinhala explanation repeated. Rephrase your question or try English.'
              : 'The teacher repeated a phrase. Please rephrase your question.',
          );
        }
        paint?.(answer);
      }
    }
  }
  throw Error('The explanation was interrupted. Please try again.');
}

// Old boards have full paragraphs but no narration. Teach from them once,
// keeping their original content and saved step numbers intact.
export async function explainNotes(turn, frames, options, signal) {
  const steps = [];
  for (let i = 0; i < frames.length; i += 5) {
    const notes = frames.slice(i, i + 5).map(({ note }) => note);
    const spoken = await writeAnswer(turn.q, { ...options, notes }, signal);
    if (spoken.length !== notes.length) throw Error('Some concepts are missing. Please try again.');
    steps.push(
      ...spoken.map(({ voice }, j) => {
        const visual = frames[i + j].visual;
        return visual ? { note: notes[j], voice, visual } : { note: notes[j], voice };
      }),
    );
  }
  return steps;
}

// With a module number, the notebook keeps only that module's boards; without one, only
// the boards of free questions.
export function notebook(learner, subject, medium, module = null) {
  const all = (learner.boards ??= []);
  const matches = (b) =>
    b.subject === subject && b.medium === medium && (b.module ?? null) === module;
  let current = all.find(matches);
  function touch() {
    if (current) all.splice(all.indexOf(current), 1);
    else current = module ? { subject, medium, module, turns: [] } : { subject, medium, turns: [] };
    current.time = Date.now();
    all.unshift(current);
  }
  return {
    // The parts a module is taught in, and how many are taught.
    setPlan(plan) {
      touch();
      current.plan = plan;
    },
    saveCanvas(canvas) {
      touch();
      current.canvas = canvas;
    },
    // A bookmark points to a teacher's topic and step. Further questions append
    // new turns without replacing the explanation or the learner's bookmark.
    bookmark(topic, step, model) {
      if (
        !Number.isInteger(topic) ||
        topic < 0 ||
        topic > this.turns.length ||
        !Number.isInteger(step) ||
        step < 0
      )
        return;
      touch();
      current.canvas ??= { pages: {} };
      current.canvas.model = model;
      current.canvas.active = topic;
      (current.saved ??= {})[topic] = { step, time: current.time };
    },
    get bookmarks() {
      return all
        .filter(matches)
        .flatMap((board) =>
          Object.entries(board.saved || {}).map(([key, { step, time }]) => ({
            board,
            topic: Number(key),
            step,
            time,
          })),
        )
        .sort((a, b) => b.time - a.time);
    },
    get turns() {
      return current?.turns || [];
    },
    get list() {
      return all.filter(matches);
    },
    get current() {
      return current;
    },
    open(board) {
      current = board;
    },
    delete(board) {
      const i = all.indexOf(board);
      if (i >= 0) all.splice(i, 1);
      if (current === board) current = null;
    },
    append(q, a, source, parent, steps) {
      touch();
      const turn = source ? { q, a, source } : { q, a };
      if (steps) turn.steps = steps;
      if (Number.isInteger(parent)) turn.parent = parent;
      current.turns.push(turn);
    },
  };
}
