// Step-sequence engine shared by 3D practicals whose state is a list of decisions.
// A bench lists its steps and gets pure `initial` and `advance` functions back.
//
// Step kinds:
//   { id, kind: 'choice', keys, answer }                       pick one key; a wrong pick costs a star
//   { id, kind: 'dial', field, dial, answer, key }             set a value, then confirm it with `key`
//   { id, kind: 'do', key }                                    one action moves on
//   { id, kind: 'tally', field, keys }                         press every key once, in any order; no penalty
//   { id, kind: 'wait', field, time, start?, key?, auto? }     an animation runs from 0 to 1 over `time` seconds;
//        `start` begins it (otherwise it runs at once); `key` moves on when it is complete, or `auto` moves on by itself
// Every sequence begins with 'intro' (key `start`) and ends with 'won' then 'free' (key `explore`).
export function sequence(steps, { extra = () => ({}), free } = {}) {
  const order = ['intro', ...steps.map((s) => s.id), 'won', 'free'];
  const byId = Object.fromEntries(steps.map((s) => [s.id, s]));
  const clamp = (v, { min, max, step }) => {
    const n = Math.min(max, Math.max(min, Math.round((+v || 0) / step) * step));
    return Math.round(n * 1000) / 1000;
  };
  const initial = () => {
    const s = { stage: 'intro', miss: null, warn: '', errors: 0 };
    for (const st of steps) {
      if (st.kind === 'dial') s[st.field] = st.dial.start;
      if (st.kind === 'tally') s[st.field] = [];
      if (st.kind === 'wait') {
        s[st.field] = 0;
        s[st.field + 'On'] = !st.start;
      }
    }
    return Object.assign(s, extra());
  };
  const past = (s, stage) => order.indexOf(s.stage) > order.indexOf(stage);
  const done = (s) => s.stage === 'won' || s.stage === 'free';
  const busy = (s) => {
    const st = byId[s.stage];
    return !!st && st.kind === 'wait' && s[st.field + 'On'] && s[st.field] < 1;
  };
  const choices = (stage) => (byId[stage]?.kind === 'choice' ? byId[stage].keys : []);
  const stars = (errors) => 3 - Math.min(2, errors);
  function advance(s, key, val, name) {
    const st = byId[s.stage],
      go = () => {
        s.stage = order[order.indexOf(s.stage) + 1];
        s.miss = null;
        s.warn = '';
      };
    if (key === 'tick') {
      if (st?.kind !== 'wait' || !s[st.field + 'On']) return;
      s[st.field] = Math.min(1, s[st.field] + val / st.time);
      if (s[st.field] === 1) {
        if (s.warn === 'early') s.warn = '';
        if (st.auto) go();
      }
      return;
    }
    if (key === 'set') {
      if (s.stage === 'free') {
        if (!free) return;
        free(s, val, name);
      } else if (st?.kind === 'dial') s[st.field] = clamp(val, st.dial);
      else return;
      s.warn = '';
      return;
    }
    if (s.stage === 'intro') {
      if (key === 'start') go();
    } else if (s.stage === 'won') {
      if (key === 'explore') {
        s.stage = 'free';
        s.warn = '';
      }
    } else if (!st) return;
    else if (st.kind === 'choice') {
      if (!st.keys.includes(key)) return;
      if (key === st.answer) return go();
      if (s.warn !== key) s.errors++;
      s.warn = key;
    } else if (st.kind === 'dial') {
      if (key !== st.key) return;
      const v = s[st.field];
      if (v === st.answer) return go();
      // The same wrong value twice in a row is charged once.
      if (s.miss !== v) s.errors++;
      s.miss = v;
      s.warn = st.field + (v > st.answer ? 'High' : 'Low');
    } else if (st.kind === 'tally') {
      if (!st.keys.includes(key) || s[st.field].includes(key)) return;
      s[st.field].push(key);
      s.warn = '';
      if (s[st.field].length === st.keys.length) go();
    } else if (st.kind === 'do') {
      if (key === st.key) go();
    } else if (st.kind === 'wait') {
      if (st.start && key === st.start) {
        if (!s[st.field + 'On']) {
          s[st.field + 'On'] = true;
          s.warn = '';
        }
      } else if (st.key && key === st.key) {
        if (!s[st.field + 'On']) s.warn = 'notstarted';
        else if (s[st.field] < 1) s.warn = 'early';
        else go();
      }
    }
  }
  return { order, initial, advance, past, done, busy, choices, stars, step: (id) => byId[id] };
}
