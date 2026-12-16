// Only send recent context to the local tutor. Boards are stored per learner.
export function repetition(text) {
  // Detect the same word or short phrase four times in succession.
  return /(?:^|\s)([^\s]{2,40}(?:\s+\S{1,40}){0,6})(?:\s+\1){3}(?=\s|$)/iu.test(text.slice(-550));
}
export async function writeAnswer(question, options, signal, paint) {
  if (location.protocol === 'file:')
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
      if (event.done && answer.trim()) return answer.trim();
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
        paint(answer);
      }
    }
  }
  throw Error('The explanation was interrupted. Please try again.');
}

export function notebook(learner, subject, medium) {
  const all = (learner.boards ??= []);
  const matches = (b) => b.subject === subject && b.medium === medium;
  let current = all.find(matches);
  function touch() {
    if (current) all.splice(all.indexOf(current), 1);
    else current = { subject, medium, turns: [] };
    current.time = Date.now();
    all.unshift(current);
  }
  return {
    saveCanvas(canvas) {
      touch();
      current.canvas = canvas;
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
    append(q, a, source, parent) {
      touch();
      const turn = source ? { q, a, source } : { q, a };
      if (Number.isInteger(parent)) turn.parent = parent;
      current.turns.push(turn);
    },
  };
}
