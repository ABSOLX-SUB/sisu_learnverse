import { jobs, stations, names } from './course.js';
import { shuffled } from '../et/course.js';
import concepts from './reasoning.json' with { type: 'json' };
import groups from './revision.json' with { type: 'json' };
import { measurements } from './measurements.js';

// The practical guide numbers its exercises and identification stations independently.
// Keep both sets of keys stable even if their order in the campus changes.
const bonus = { en: 'Rainwater collection', si: 'වැසි ජල ටැංකිය', code: '+', zone: 9 };
const revision = new Map();
for (const [ids, model, ...question] of groups) {
  for (const id of ids) revision.set(id, { model, question });
}
const entries = [...jobs, bonus, ...stations];
const stationIndex = (id) => jobs.length + id;
const catalog = entries.map((entry, id) => {
  const station = id > jobs.length;
  const prefix = station ? 'station' : entry === bonus ? 'bonus' : 'practical';
  return {
    id,
    entry,
    station,
    key: `${prefix}-${entry.id ?? 'rain'}`,
    zone: entry.zone - 1,
    title: entry.en,
    si: entry.si,
  };
});
function modelFor(m) {
  return m.station ? revision.get(m.entry.id).model : m.id + 1;
}
const round = (x) => Number(x.toFixed(4));
function readings(model) {
  const [setup, input, output, first, step, count, working, calculate] = measurements[model];
  const values = Array.from({ length: count }, (_, i) => round(first + i * step));
  const read = (x) => round(calculate(x));
  return { setup, input, output, working, values, read };
}
function questions(id, t) {
  const m = catalog[id];
  const a = readings(modelFor(m));
  const tr = (pair) => {
    const [en, si = en] = pair.split('~');
    return t(en, si);
  };
  const setup = tr(a.setup);
  const input = tr(a.input),
    output = tr(a.output);
  function make(type, prompt, options, answer, reason, rows = []) {
    return {
      type,
      prompt,
      options: shuffled(options.map(String)),
      answer: String(answer),
      reason,
      rows,
      setup,
    };
  }
  function concept(prompt, answers, correct, reason) {
    return make(
      t('Practical reasoning', 'ප්‍රායෝගික විමසුම'),
      tr(prompt),
      answers.map(tr),
      tr(answers[correct]),
      tr(reason),
    );
  }
  let first, second;
  if (m.station) {
    const q = m.entry;
    first = concept(q.prompt, q.options, 0, q.reason);
    const [prompt, answer, b, c, why] = revision.get(q.id).question;
    second = concept(prompt, [answer, b, c], 0, why);
    // The workshop calculation is a separate example from the original station prompt.
    first.setup = second.setup = '';
  } else {
    const [one, two, a, b, c, why] = concepts[id];
    first = concept(one, [a, b, c], 0, why);
    second = concept(two, [a, b, c], 1, why);
  }
  const [x, y] = shuffled(a.values);
  const choices = (value) => [value, ...shuffled(a.values.filter((v) => v !== value)).slice(0, 4)];
  const explain = (v) => `${a.working.replaceAll('{x}', v)} = ${a.read(v)}`;
  const predict = make(
    t('Calculate', 'ගණනය කරන්න'),
    t('Which result belongs in the empty cell?', 'හිස් කොටුවට අදාළ ප්‍රතිඵලය කුමක්ද?'),
    choices(x).map(a.read),
    a.read(x),
    explain(x),
    [
      [input, x],
      [output, '?'],
    ],
  );
  const inverse = make(
    t('Missing reading', 'නොදන්නා පාඨාංකය'),
    t('Which input gives this result?', 'මෙම ප්‍රතිඵලය ලැබෙන ආදානය කුමක්ද?'),
    choices(y),
    y,
    explain(y),
    [
      [input, '?'],
      [output, a.read(y)],
    ],
  );
  const log = shuffled(a.values).slice(0, 5);
  const bad = Math.floor(Math.random() * log.length);
  const letters = Array.from('ABCDE');
  const incorrect = choices(log[bad])[1];
  const audit = make(
    t('Check the record', 'වාර්තාව බලන්න'),
    t('Which row contains the incorrect result?', 'වැරදි ප්‍රතිඵලය ඇති පේළිය කුමක්ද?'),
    letters,
    letters[bad],
    `${letters[bad]} · ${explain(log[bad])}`,
    [
      [input, output],
      ...log.map((v, i) => [`${letters[i]} · ${v}`, a.read(i === bad ? incorrect : v)]),
    ],
  );
  return [first, predict, inverse, second, audit];
}
function saveQuiz(learner, m, score) {
  const best = (learner.bst.mcq ??= {});
  best[m.key] = Math.max(best[m.key] ?? 0, score);
}
function btCatalog(t) {
  const districts = names.slice(1).map((s) => s.split('~'));
  const missions = catalog.map((m) => ({
    ...m,
    code:
      m.entry === bonus
        ? t('Bonus', 'අමතර')
        : `${t('Grade ' + m.entry.grade, m.entry.grade + ' ශ්‍රේණිය')} · ${m.station ? t('Station', 'ස්ථානය') : t('Practical', 'ප්‍රායෝගිකය')} ${m.entry.code} · ${t('p.', 'පි.')}${m.entry.page}`,
  }));
  return { missions, districts, questions, saveQuiz };
}

export { catalog, stationIndex, readings, modelFor, questions, saveQuiz, btCatalog };
