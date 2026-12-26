import data from './mcq-data.json' with { type: 'json' };
import { shuffled } from './course.js';
import { instrument } from './models.js';

// Each row pairs two observations with three possible interpretations and a shared explanation.
// Use the same transfer functions and units as Plan / Test / Predict for the other three items.

export function questions(id, t) {
  const a = instrument(id);
  const [setup, xSi, ySi, first, second, ...rest] = data[id];
  const tr = (pair) => {
    const [en, si = en] = pair.split('~');
    return t(en, si);
  };
  const field = (english, si) =>
    t(english, si + (english.includes(' · ') ? ' · ' + english.split(' · ')[1] : ''));
  const input = field(a.input, xSi),
    output = field(a.output, ySi);
  const explanation = tr(rest.pop());
  function make(type, prompt, options, answer, reason, rows = []) {
    return {
      type,
      prompt,
      options: shuffled(options.map(String)),
      answer: String(answer),
      reason,
      rows,
      setup: tr(setup),
    };
  }
  const concept = (i) =>
    make(
      t('Practical reasoning', 'ප්‍රායෝගික විමසුම'),
      tr([first, second][i]),
      rest.map(tr),
      tr(rest[i]),
      explanation,
    );
  const values = shuffled(a.values);
  const outputs = [...new Set(values.map(a.read))];
  const record = (x) => `${x} → ${a.read(x)}`;
  const reason =
    {
      15: t(
        'Both paths must be closed for the load to turn on.',
        'භාරය ක්‍රියා කිරීමට පථ දෙකම වසා තිබිය යුතුය.',
      ),
      38: explanation + ' 120 × 50 ÷ 4 = 1500 rpm.',
      46: t(
        'Only a positive probe on the NPN base gives two forward paths in this model.',
        'මෙම NPN ආකෘතියේ ඉදිරි සන්නයන පථ දෙකම ලැබෙන්නේ ධන තුඩ පාදමට තැබූ විට පමණි.',
      ),
      49: t(
        'Above 5.6 V the output is 1. Below it the output is 0.',
        '5.6 V ට වැඩි විට ප්‍රතිදානය 1 යි. අඩු විට 0 යි.',
      ),
      53: t(
        'An odd number of ones gives 1. An even number gives 0.',
        'එකේ අගයන් ගණන ඔත්තේ නම් 1 යි. ඉරට්ටේ නම් 0 යි.',
      ),
    }[id] ?? explanation;
  const explain = (x) => (a.working ? `${a.working.replaceAll('{x}', x)} ≈ ${a.read(x)}` : reason);
  const trace = t('Read the model', 'ආකෘතිය කියවන්න');
  let predict, reverse;
  if (outputs.length >= 5) {
    const [x, y] = values;
    const opts = (list, answer) => [answer, ...list.filter((v) => v !== answer).slice(0, 4)];
    predict = make(
      trace,
      t('What will the instrument show?', 'උපකරණයේ දිස්වන අගය කීයද?'),
      opts(outputs, a.read(x)),
      a.read(x),
      explain(x),
      [
        [input, x],
        [output, '?'],
      ],
    );
    // Rounding and counter wrap-around can make multiple settings produce the same reading.
    const other = values.filter((v) => a.read(v) !== a.read(y));
    reverse = make(
      t('Find the setting', 'සැකසුම සොයන්න'),
      t('Which setting gives this result?', 'මෙම ප්‍රතිඵලය ලබාදෙන සැකසුම කුමක්ද?'),
      [y, ...other.slice(0, 4)],
      y,
      explain(y),
      [
        [input, '?'],
        [output, a.read(y)],
      ],
    );
  } else {
    // For switches and discontinuous readings, assess a sequence of independent trials.
    const different = values.find((x) => a.read(x) !== outputs[0]);
    const xs = shuffled([
      values[0],
      different,
      ...values
        .slice(1)
        .filter((x) => x !== different)
        .slice(0, 1),
    ]);
    const expected = xs.map(a.read);
    const alternatives = expected.map((v, i) =>
      expected.map((o, k) => (k === i ? outputs.find((n) => n !== v) : o)),
    );
    const sequence = (items) => items.join('   /   ');
    predict = make(
      trace,
      t(
        'Which output sequence matches the inputs in order?',
        'ආදාන අනුපිළිවෙළට ගැළපෙන ප්‍රතිදාන මාලාව කුමක්ද?',
      ),
      [expected, ...alternatives].map(sequence),
      sequence(expected),
      reason + '  ' + xs.map(record).join(' · '),
      [
        [input, sequence(xs)],
        [output, '?'],
      ],
    );
    const trials = shuffled([...xs, ...shuffled(values).slice(0, 2)]);
    const target = outputs[0];
    const count = trials.filter((v) => a.read(v) === target).length;
    reverse = make(
      t('Compare trials', 'වාර සසඳන්න'),
      t(
        `How many independent tests give ${target}?`,
        `ස්වාධීන පරීක්ෂණ කීයක ප්‍රතිඵලය ${target} ද?`,
      ),
      Array.from({ length: trials.length + 1 }, (_, k) => k),
      count,
      reason + '  ' + trials.map(record).join(' · '),
      [
        [input, sequence(trials)],
        [output, target],
      ],
    );
  }
  const trials =
    values.length === 2 ? shuffled([...values, ...values]) : shuffled(values).slice(0, 5);
  const bad = Math.floor(Math.random() * trials.length);
  const letters = trials.map((_, i) => 'ABCDE'[i]);
  const rows = [
    [input, output],
    ...trials.map((x, i) => [
      letters[i] + ' · ' + x,
      i === bad ? outputs.find((n) => n !== a.read(x)) : a.read(x),
    ]),
  ];
  const audit = make(
    t('Check the record', 'වාර්තාව බලන්න'),
    t(
      'One recorded result is wrong. Which row needs correcting?',
      'සටහන් කළ එක් අගයක් වැරදියි. නිවැරදි කළ යුතු පේළිය කුමක්ද?',
    ),
    letters,
    letters[bad],
    `${letters[bad]} · ${record(trials[bad])}   ${explain(trials[bad])}`,
    rows,
  );
  return [concept(0), predict, reverse, concept(1), audit];
}
export function saveQuiz(learner, m, score) {
  learner.etMcq ??= {};
  learner.etMcq[m.key] = Math.max(learner.etMcq[m.key] ?? 0, score);
}
