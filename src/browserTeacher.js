import { lessonAnswer } from './lessonQuestions.js';

// The Pages site has no /api/teach. Only static assets and a pinned, public
// model are fetched. The inference worker gets the question directly.
const modelURL =
  'https://huggingface.co/unsloth/Qwen3-0.6B-GGUF/resolve/50968a4468ef4233ed78cd7c3de230dd1d61a56b/Qwen3-0.6B-Q4_K_M.gguf';

async function loadRuntime() {
  const assets = new URL('assets/', document.baseURI);
  const { Wllama } = await import(new URL('wllama.js', assets).href);
  return new Wllama({ default: new URL('wllama.wasm', assets).href }, { suppressNativeLog: true });
}

function prompts(q, { subject, si, history, level, focus }) {
  const clean = (s) => s.replaceAll('<|', '< |');
  const messages = [
    {
      role: 'system',
      content: [
        'You teach ' + subject.name + ' at ' + level + ' level. Learning focus: ' + focus + '.',
        'Answer in ' +
          (si ? 'Sinhala' : 'English') +
          '. Give a concise answer first, then explain why with a concrete example.',
        'Use two short paragraphs separated by a blank line. The first is the answer for the board. The second is your spoken explanation with an example. No headings. Under 90 words. If unsure, say so.',
      ].join(' '),
    },
  ];
  // Sending the board as an earlier answer to every question can prompt
  // smaller models to repeat the last calculation after a change of topic.
  const last = history.at(-1);
  const refersBack =
    /\b(it|that|they|them|this|these|those|another|again|instead|same|above|previous)\b|^(?:why|how|explain more|give me an example)\W*$|ඒක|මේක|එය|ඒවා|මේවා|නැවත|තවත්|උදාහරණයක්|ඇයි|කොහොමද/i;
  if (last && refersBack.test(q)) {
    messages.push({ role: 'user', content: clean(last.q.slice(0, 200)) });
    const answer = last.a.replace(/^(?:Current step|වත්මන් පියවර) — [^\n]*\n/, '');
    messages.push({ role: 'assistant', content: clean(answer.slice(0, 360)) });
  }
  messages.push({ role: 'user', content: clean(q) + ' /no_think' });
  return messages;
}

// Keep the worker scoped to this classroom. Aborted loads and responses must
// never put partial answers into My Work or race with a subsequent question.
export function browserTeacher(runtime = loadRuntime) {
  let engine;

  async function cachedModel(teacher) {
    return (await teacher.modelManager.getModels()).find((m) => m.url === modelURL);
  }
  async function dispose() {
    const active = engine;
    engine = undefined;
    await active?.exit();
  }

  async function answer(q, options, { signal, confirmModel, stream, report }) {
    signal.throwIfAborted();
    const { subject, si, frames, history } = options;
    const instant = lessonAnswer(q, subject, si, frames, history, options.afterGenerated);
    if (instant) return instant;

    const teacher = engine ?? (await runtime());
    try {
      signal.throwIfAborted();
      if (!teacher.isModelLoaded()) {
        let model = await cachedModel(teacher);
        signal.throwIfAborted();
        if (!model) {
          if (!(await confirmModel(signal))) return null;
          signal.throwIfAborted();
          const progressCallback = ({ loaded, total }) => {
            const percent = total ? Math.min(100, Math.round((loaded * 100) / total)) : 0;
            report(
              (si ? 'AI ගුරුවරයා බාගත කරමින්… ' : 'Downloading the AI teacher… ') + percent + '%',
            );
          };
          progressCallback({ loaded: 0 });
          model = await teacher.modelManager.downloadModel(modelURL, { signal, progressCallback });
        }
        signal.throwIfAborted();
        report(si ? 'AI ගුරුවරයා සකසමින්…' : 'Starting the AI teacher…');
        await teacher.loadModel(model, { n_ctx: 3072, n_threads: 1 });
      }
      signal.throwIfAborted();
      report(si ? 'සිතමින්…' : 'Thinking on this device…');
      let reply = '';
      await teacher.createChatCompletion({
        messages: prompts(q, options),
        chat_template_kwargs: { enable_thinking: false },
        temperature: 0.3,
        max_tokens: si ? 360 : 220,
        abortSignal: signal,
        stream: true,
        onData(chunk) {
          const part = chunk.choices[0]?.delta?.content;
          if (typeof part === 'string' && !signal.aborted) {
            reply += part;
            stream(reply);
          }
        },
      });
      signal.throwIfAborted();
      const [first, ...rest] = reply.trim().split(/\n\s*\n/);
      if (!first) throw new Error('Empty reply');
      const note = first.length >= 24 ? first : reply.trim();
      const voice = (rest.join('\n\n') || first).replace(/[*#_`]/g, '');
      engine = teacher;
      return [{ note, voice, generated: true }];
    } finally {
      if (engine !== teacher) await teacher.exit();
    }
  }

  return {
    answer,
    dispose,
    async cached() {
      return !!(await cachedModel(engine ?? (await runtime())));
    },
    async removeDownload() {
      const model = await cachedModel(engine ?? (await runtime()));
      await dispose();
      await model?.remove();
    },
  };
}
