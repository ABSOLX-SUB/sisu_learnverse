import test from 'node:test';
import assert from 'node:assert/strict';
import { browserTeacher } from './src/browserTeacher.js';

const options = {
  subject: { name: 'Engineering Technology', source: 'engineering' },
  level: 'Beginner',
  focus: 'theory',
  si: false,
  frames: [{ note: 'Gear ratios' }, { note: '12 × 120 ÷ 24 = 60 rpm' }, { note: '40 rpm' }],
  history: [{ q: 'Gear ratios', a: 'A gear has teeth.' }],
};
const question = 'What is a bridge truss?';

function setup(t) {
  const controller = new AbortController();
  const api = {
    modelManager: {
      getModels: async () => [],
      downloadModel: t.mock.fn(async (url) => ({ url })),
    },
    isModelLoaded: () => false,
    loadModel: t.mock.fn(async () => {
      api.isModelLoaded = () => true;
    }),
    createChatCompletion: t.mock.fn(async ({ onData }) => {
      for (const content of ['A truss ', 'is a framework.'])
        onData({ choices: [{ delta: { content } }] });
    }),
    exit: t.mock.fn(),
  };
  const runtime = t.mock.fn(async () => api);
  const ui = {
    signal: controller.signal,
    report: t.mock.fn(),
    stream: t.mock.fn(),
    confirmModel: t.mock.fn(async () => true),
  };
  return { teacher: browserTeacher(runtime), runtime, api, controller, ui };
}

test('lesson questions work without fetching the runtime, model or an API', async (t) => {
  const { teacher, runtime, ui } = setup(t);
  const fetch = t.mock.method(globalThis, 'fetch', () => assert.fail('Unexpected network request'));
  for (const si of [true, false]) {
    const steps = await teacher.answer('Why is the second gear slower?', { ...options, si }, ui);
    assert.match(steps.at(-1).note, /60 rpm/);
    assert.notEqual(steps[0].note, steps[0].voice);
  }
  assert.equal(runtime.mock.callCount(), 0);
  assert.equal(fetch.mock.callCount(), 0);
});

test('declining the download creates no response or download', async (t) => {
  const { teacher, api, ui } = setup(t);
  const answer = await teacher.answer(question, options, {
    ...ui,
    confirmModel: async () => false,
  });
  assert.equal(answer, null);
  assert.equal(api.modelManager.downloadModel.mock.callCount(), 0);
  assert.equal(api.createChatCompletion.mock.callCount(), 0);
  assert.equal(api.exit.mock.callCount(), 1);
});

test('the browser teacher keeps the prompt in the worker and reuses a loaded model', async (t) => {
  const { teacher, api, ui } = setup(t);
  const [answer] = await teacher.answer(question, options, ui);
  assert.equal(answer.note, 'A truss is a framework.');
  assert.equal(ui.stream.mock.calls[1].arguments[0], answer.note);
  const [url, download] = api.modelManager.downloadModel.mock.calls[0].arguments;
  assert.match(url, /^https:\/\/huggingface\.co\/.*\.gguf$/);
  assert.deepEqual(Object.keys(download).sort(), ['progressCallback', 'signal']);
  assert.equal(download.signal, ui.signal);
  const { messages, abortSignal } = api.createChatCompletion.mock.calls[0].arguments[0];
  assert.ok(messages.at(-1).content.includes(question));
  assert.deepEqual(
    messages.map((m) => m.role),
    ['system', 'user'],
  );
  assert.equal(abortSignal, ui.signal);
  await teacher.answer('How does it work in a bridge?', options, ui);
  assert.deepEqual(
    api.createChatCompletion.mock.calls[1].arguments[0].messages.map((m) => m.role),
    ['system', 'user', 'assistant', 'user'],
  );
  assert.equal(ui.confirmModel.mock.callCount(), 1);
  assert.equal(api.loadModel.mock.callCount(), 1);
  assert.equal(api.createChatCompletion.mock.callCount(), 2);
  teacher.dispose();
  assert.equal(api.exit.mock.callCount(), 1);
});

test('a cancelled generation cannot display or save late results', async (t) => {
  const { teacher, api, ui, controller } = setup(t);
  api.createChatCompletion = ({ onData }) => {
    controller.abort();
    onData({ choices: [{ delta: { content: 'Too late' } }] });
  };
  await assert.rejects(teacher.answer(question, options, ui), { name: 'AbortError' });
  assert.equal(ui.stream.mock.callCount(), 0);
  assert.equal(api.exit.mock.callCount(), 1);
});

test('a follow-up uses the downloaded teacher and removal only deletes that model', async (t) => {
  const { teacher, api, ui } = setup(t);
  await teacher.answer(question, options, ui);
  const [url] = api.modelManager.downloadModel.mock.calls[0].arguments;
  const model = { url, remove: t.mock.fn() };
  const other = { url: 'unrelated', remove: t.mock.fn() };
  api.modelManager.getModels = async () => [other, model];
  api.createChatCompletion = ({ onData }) =>
    onData({
      choices: [
        { delta: { content: 'The triangle keeps the shape stable.\n\nPicture a steel bridge.' } },
      ],
    });
  const [step] = await teacher.answer(
    'Give me an example',
    { ...options, afterGenerated: true },
    ui,
  );
  assert.equal(step.note, 'The triangle keeps the shape stable.');
  assert.equal(step.voice, 'Picture a steel bridge.');
  assert.equal(step.generated, true);
  assert.equal(await teacher.cached(), true);
  await teacher.removeDownload();
  assert.equal(api.exit.mock.callCount(), 1);
  assert.equal(model.remove.mock.callCount(), 1);
  assert.equal(other.remove.mock.callCount(), 0);
});
