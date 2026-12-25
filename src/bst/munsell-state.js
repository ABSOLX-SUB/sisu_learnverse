import { jobs } from './course.js';
import { chips, samplePairs } from './soil-course.js';

// Grade 12 practical 03. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 3);
export const names = ['A', 'B', 'C'];
export { chips };
// '10YR 5/3' → hue page 10YR, value 5 (lightness), chroma 3 (colour strength).
export function parse(code) {
  const [hue, rest] = code.split(' ');
  const [value, chroma] = rest.split('/').map(Number);
  return { hue, value, chroma };
}
export const code = (chip) => chips[chip][0];
export const hex = (chip) => '#' + chips[chip][1];
// The chip that truly matches a sample. Index 0 is dry and 1 is moist.
export const truth = (sample, moist) => samplePairs[sample][moist ? 1 : 0];
export const questions = ['family', 'value'];
const answers = { family: 'fHue', value: 'vValue' };
const options = {
  family: ['fValue', 'fHue', 'fChroma'],
  value: ['vHue', 'vValue', 'vChroma'],
};
export const choices = (stage) => options[stage] || [];

export const initial = () => ({
  stage: 'intro',
  sample: 0,
  wet: [false, false, false],
  chip: null, // the chip held beside the sample
  log: names.map(() => [null, null]),
  miss: null,
  warn: '',
  errors: 0,
});
export const matching = (s) => s.stage === 'match' || s.stage === 'free';
export const done = (s) => s.stage === 'won' || s.stage === 'free';
export const complete = (s) => s.log.every((row) => row.every((v) => v !== null));
export const count = (s) => s.log.flat().filter((v) => v !== null).length;
// The colour the selected sample shows now.
export const shown = (s, i = s.sample) => truth(i, s.wet[i]);
// How a held chip differs from the sample. Hue is judged first, then value, then chroma.
export function compare(chip, target) {
  const a = parse(code(chip)),
    b = parse(code(target));
  if (chip === target) return 'match';
  if (a.hue !== b.hue) return 'hue';
  if (a.value !== b.value) return a.value > b.value ? 'light' : 'dark';
  return 'chroma';
}
export const stars = (errors) => 3 - Math.min(2, errors);

export function advance(s, key) {
  const fail = (warn, penalty = false) => {
    if (penalty) s.errors++;
    s.warn = warn;
  };
  const free = s.stage === 'free';
  if (s.stage === 'intro') {
    if (key !== 'start') return;
    s.stage = 'match';
  } else if (matching(s)) {
    const i = s.sample,
      state = s.wet[i] ? 1 : 0;
    if (/^s[012]$/.test(key)) {
      if (+key[1] === i) return;
      s.sample = +key[1];
      s.chip = null;
    } else if (/^c[0-5]$/.test(key)) s.chip = +key[1];
    else if (key === 'wet') {
      if (free) s.wet[i] = !s.wet[i];
      else {
        if (s.wet[i]) return;
        // Water changes the sample for good, so the dry colour must be on record first.
        if (s.log[i][0] === null) return fail('dryfirst', s.warn !== 'dryfirst');
        s.wet[i] = true;
      }
      s.chip = null;
    } else if (key === 'record') {
      if (free) return;
      if (s.log[i][state] !== null) return fail('logged');
      if (s.chip === null) return fail('nochip');
      const result = compare(s.chip, shown(s));
      if (result !== 'match') {
        // The same wrong chip tried twice in a row is charged once.
        const again = s.warn === result && s.miss === s.chip;
        s.miss = s.chip;
        return fail(result, !again);
      }
      s.log[i][state] = s.chip;
      s.chip = null;
    } else if (key === 'decide') {
      if (free) return;
      if (!complete(s)) return fail('missing');
      s.stage = 'family';
    } else return;
  } else if (questions.includes(s.stage)) {
    if (!options[s.stage].includes(key)) return;
    if (key !== answers[s.stage]) return fail(key, s.warn !== key);
    s.stage = questions[questions.indexOf(s.stage) + 1] || 'won';
  } else if (s.stage === 'won' && key === 'explore') {
    Object.assign(s, { stage: 'free', sample: 0, wet: [false, false, false], chip: null });
  } else return;
  s.warn = '';
  s.miss = null;
}
