import { validId } from './src/material.js';

async function youtubeFetch({ url, userAgent, headers, method, body, signal, lang }) {
  const target = new URL(url);
  if (
    target.origin !== 'https://www.youtube.com' ||
    !['/watch', '/youtubei/v1/player', '/api/timedtext'].includes(target.pathname)
  )
    throw Error('Unsupported caption endpoint');
  return fetch(target, {
    method,
    body,
    signal,
    redirect: 'error',
    headers: {
      ...(userAgent ? { 'User-Agent': userAgent } : {}),
      ...(lang ? { 'Accept-Language': lang } : {}),
      ...headers,
    },
  });
}

export async function captions(id, signal, medium) {
  if (!validId(id)) throw Error('Invalid video ID');
  const { fetchTranscript } = await import('youtube-transcript-plus');
  const options = {
    signal: AbortSignal.any([signal, AbortSignal.timeout(16000)]),
    videoFetch: youtubeFetch,
    playerFetch: youtubeFetch,
    transcriptFetch: youtubeFetch,
  };
  const segments = await fetchTranscript(id, {
    ...options,
    lang: medium === 'si' ? 'si' : 'en',
  }).catch((error) => {
    if (!error.availableLangs?.length) throw error;
    const lang = error.availableLangs.find((s) => /^en(-|$)/.test(s));
    return fetchTranscript(id, { ...options, lang });
  });
  const text = segments
    .map((s) => s.text)
    .join(' ')
    .trim();
  if (!text || text.length > 1000000) throw Error('No usable captions');
  return text;
}

export async function pdfText(req, signal) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > 8 * 1024 * 1024) throw Error('Too large');
    chunks.push(chunk);
  }
  const { getDocument } = await import('pdfjs-dist/legacy/build/pdf.mjs');
  const task = getDocument({
    data: new Uint8Array(Buffer.concat(chunks)),
    isEvalSupported: false,
    useSystemFonts: false,
    verbosity: 0,
  });
  try {
    const doc = await task.promise;
    if (doc.numPages > 120) throw Error('Too many pages');
    let text = '';
    for (let n = 1; n <= doc.numPages; n++) {
      signal.throwIfAborted();
      const page = await doc.getPage(n);
      const content = await page.getTextContent();
      text += content.items.map((item) => item.str + (item.hasEOL ? '\n' : ' ')).join('') + '\n';
      page.cleanup();
      if (text.length > 1000000) throw Error('Too much text');
    }
    return text.trim();
  } finally {
    await task.destroy();
  }
}
