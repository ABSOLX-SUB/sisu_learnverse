// Only the video ID reaches the caption endpoint. Discard tracking and playlist parameters.
export const validId = (id) => typeof id === 'string' && /^[A-Za-z0-9_-]{11}$/.test(id);
export function videoId(value) {
  try {
    const link = new URL(/^https?:\/\//i.test(value) ? value : 'https://' + value);
    if (link.port || link.username || link.password) return;
    const host = link.hostname.replace(/^www\./, '');
    const [, kind, part] = link.pathname.split('/');
    let id;
    if (host === 'youtu.be') id = kind;
    else if (
      ['youtube.com', 'm.youtube.com', 'music.youtube.com', 'youtube-nocookie.com'].includes(host)
    )
      id =
        kind === 'watch'
          ? link.searchParams.get('v')
          : ['shorts', 'embed', 'live'].includes(kind)
            ? part
            : null;
    if (validId(id)) return id;
  } catch {}
}
export const videoUrl = (id) => 'https://youtu.be/' + id;

export function inQuestion(value) {
  return (
    value
      .match(
        /(?:^|[\s(<])((?:https?:\/\/)?(?:(?:www|m|music)\.)?(?:youtube(?:-nocookie)?\.com|youtu\.be)\/[^\s<>)\]]+)/gi,
      )
      ?.map((s) => s.replace(/^[\s(<]/, '').replace(/[.,!?;:]+$/, '')) || []
  );
}

export function plainText(value, captions = false) {
  if (captions)
    value = value
      .replace(/&#39;|&apos;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/\r/g, '')
      .replace(/^WEBVTT.*$|^[ \t]*(?:\d+\n)?[\d:.,]+ --> .*$|^NOTE .*$/gm, '')
      .replace(/<\d\d:[^>\n]*>|<\/?c(?:\.[^>\n]*)?>/g, '');
  return value
    .replace(/\r/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// Select small passages across the material, favouring the student's topic.
export function excerpt(value, question) {
  const limit = /[\u0d80-\u0dff]/.test(value) ? 950 : 4600;
  if (value.length <= limit) return value;
  const terms = new Set(
    question
      .toLowerCase()
      .match(/[\p{L}\p{M}\d]{3,}/gu)
      ?.filter(
        (w) =>
          ![
            'explain',
            'the',
            'this',
            'and',
            'what',
            'how',
            'from',
            'video',
            'file',
            'please',
            'can',
            'you',
            'why',
            'material',
            'for',
            'are',
            'document',
          ].includes(w),
      ),
  );
  const chunks = [];
  const size = Math.floor(limit / 6) - 10;
  for (let i = 0; i < value.length; ) {
    let end = Math.min(value.length, i + size);
    if (end < value.length) {
      const window = value.slice(i, end);
      const split = i + Math.max(window.lastIndexOf(' '), window.lastIndexOf('\n'));
      if (split > i + size * 0.7) end = split;
    }
    const text = value.slice(i, end).trim();
    const lower = text.toLowerCase();
    const score = [...terms].reduce((n, w) => n + Number(lower.includes(w)), 0);
    chunks.push({ text, score, i });
    i = end;
  }
  const selected = new Set(
    chunks
      .filter((c) => c.score)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5),
  );
  for (const f of [0, 1, 0.4, 0.8, 0.2, 0.6]) {
    if (selected.size === 6) break;
    selected.add(chunks[Math.round(f * (chunks.length - 1))]);
  }
  return [...selected]
    .sort((a, b) => a.i - b.i)
    .map((c) => c.text)
    .join('\n[…]\n');
}

export function boardText(board, subject, medium) {
  return [
    'Sisu Learnverse · ' + subject + ' · ' + medium,
    new Date(board.time).toLocaleString(),
    ...(board.canvas?.model
      ? [
          '\n' + board.canvas.model.title,
          board.canvas.model.idea,
          board.canvas.model.text,
          board.canvas.model.challenge,
        ]
      : []),
    ...Object.entries(board.canvas?.pages || {}).flatMap(([i, page]) => {
      const notes = page.items.filter((item) => item.text).map((item) => item.text);
      if (page.reply) notes.push('My explanation — ' + page.reply);
      return notes.length
        ? ['\n' + (i === '0' ? 'Interactive model' : 'Question ' + i) + ' · My notes', ...notes]
        : [];
    }),
    ...board.turns.map(
      ({ q, a, source, steps }, i) =>
        '\n' +
        (i + 1) +
        '. ' +
        q +
        '\n' +
        (source ? 'Source · ' + source + '\n' : '') +
        '\n' +
        a.replace(/\*\*([^*\n]+)\*\*/g, '$1').replace(/^#{1,5}\s+/gm, '') +
        (steps?.length ? '\n\nTeacher explanation\n' + steps.map((s) => s.voice).join('\n\n') : ''),
    ),
  ].join('\n');
}
export function downloadBoard(board, subject, medium) {
  const blob = new Blob(['\ufeff', boardText(board, subject, medium)], {
    type: 'text/plain;charset=utf-8',
  });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download =
    'Sisu - ' + subject + ' - ' + new Date(board.time).toISOString().slice(0, 10) + '.txt';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
