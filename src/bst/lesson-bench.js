import { benchShell } from './bench-shell.js';
import { lessonState, lessonRows } from './lesson-state.js';
import { resultSheet } from './sheet-kit.js';

// One controller for every practical built from its lesson. `def` is a plain record
// (see lesson-defs.js) and `model(host, act, h)` builds the 3D scene.
export function lessonBench(env, def, model) {
  const { t } = env,
    h = lessonState(def),
    course = def.course(t)[def.job],
    lesson = course.steps,
    pair = (p) => (p ? t(p[0], p[1]) : ''),
    name = pair(def.title);
  const sheet = (s, live) => resultSheet(h.job, t, name, lessonRows(h, lesson, s, live));
  const pct = (s) => Math.round(s.g * 100);
  return benchShell(env, {
    job: h.job,
    css: 'lbLab',
    title: name,
    topic: pair(def.topic),
    views: { home: '3D', meters: pair(def.closeName) || t('Close', 'ළඟින්'), flow: t('Diagram', 'රූප සටහන'), table: t('Data', 'දත්ත') },
    file: def.file,
    initial: h.initial,
    advance: h.advance,
    done: h.done,
    stars: h.stars,
    busy: h.busy,
    bench: (host, act) => model(host, act, h),
    diagram: (s) => (def.diagram ? def.diagram(s, t, h, lesson) : sheet(s, true)),
    report: (s) => sheet(s, false),
    feedback(s) {
      const i = h.at(s),
        hint = def.hints?.[i];
      if (s.warn[0] === 'c' && lesson[i]?.choices)
        return (
          pair(hint?.[+s.warn.slice(1)]) ||
          t('Not this one. Compare each option with what you see on the bench.', 'මෙය නොවේ. මේසයේ පෙනෙන දෙය සමඟ එක් එක් විකල්පය සසඳන්න.')
        );
      const high = s.warn.endsWith('High');
      return (
        (high ? t('Too high. ', 'වැඩියි. ') : t('Too low. ', 'අඩුයි. ')) +
        (pair(hint) || t('Read the question again and work it out.', 'ප්‍රශ්නය නැවත කියවා ගණනය කරන්න.'))
      );
    },
    status: (s) =>
      (def.status && def.status(s, t, h)) ||
      (h.at(s) < 0
        ? name
        : h.at(s) < h.n
          ? t('Step ', 'පියවර ') + (h.at(s) + 1) + ' / ' + h.n
          : def.finale
            ? pair(def.finale.unit) + ' ' + pct(s) + '%'
            : name),
    viewFor: (s, view) =>
      s.stage === 'won' ? 'table' : view === 'flow' ? 'flow' : def.close?.includes(h.at(s)) || (h.at(s) === h.n && def.closeEnd) ? 'meters' : 'home',
    hidden: (id) => id === 'meters' && !def.close && !def.closeEnd,
    render(s, ui) {
      const i = h.at(s),
        st = lesson[i];
      if (i < 0)
        return {
          title: course.name,
          prompt: course.intro,
          cells: ui.cell(t('Steps', 'පියවර'), h.n) + ui.cell(t('Guide page', 'අත්වැල පිටුව'), h.job.page),
          message: t(
            'Use the buttons and sliders, or tap the lettered markers on the bench. Each wrong try costs a star.',
            'බොත්තම් හා ස්ලයිඩර භාවිත කරන්න, නැතහොත් මේසයේ අකුරු සලකුණු තට්ටු කරන්න. වැරදි උත්සාහයකට තරුවක් අඩු වේ.',
          ),
          actions: ui.main('start', t('Start →', 'අරඹන්න →')),
        };
      if (st) {
        const base = {
          title: st.label,
          prompt: st.prompt,
          cells: def.cells?.(s, ui, t, h) || '',
          message: i ? lesson[i - 1].why : '',
        };
        if (!st.choices && !st.dial) {
          // Collect every reading. A saved one shows its value and cannot be pressed again.
          const have = h.got(s, i),
            tally = def.tally[i];
          return {
            ...base,
            cells: ui.cell(t('Saved', 'සුරැකි'), have.length + ' / ' + st.answer) + base.cells,
            actions: Array.from({ length: st.answer }, (_, k) => {
              const on = have.includes('t' + k);
              return ui.sub('t' + k, (on ? '✓ ' : '') + tally.label(k, t) + (on ? ' · ' + tally.value(k) : ''), ui.off(on));
            }).join(''),
          };
        }
        return st.choices
          ? { ...base, actions: st.choices.map((c, k) => ui.sub('c' + k, c)).join('') }
          : {
              ...base,
              inputs: ui.slider('v' + i, st.label, s['v' + i], st.dial.unit || '', st.dial),
              actions: ui.main('ok', pair(def.confirm?.[i]) || t('Check this value', 'මෙම අගය පරීක්ෂා කරන්න')),
            };
      }
      if (s.stage === 'run')
        return {
          title: pair(def.finale.title),
          prompt: pair(def.finale.prompt),
          cells: ui.cell(pair(def.finale.unit), pct(s) + '%', 'peWait') + (def.cells?.(s, ui, t, h) || ''),
          message: lesson[h.n - 1].why,
        };
      if (s.stage === 'won')
        return {
          title: t('Practical complete', 'ප්‍රායෝගිකය අවසන්'),
          prompt: pair(def.done),
          cells: ui.cell(t('Steps', 'පියවර'), h.n + ' / ' + h.n) + ui.cell(t('Stars', 'තරු'), ui.stars(s.errors)),
          message: lesson[h.n - 1].why,
          actions: (def.noFree ? '' : ui.sub('explore', t('Free practice', 'නිදහස් පුහුණුව'))) + ui.sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න')),
        };
      const dials = lesson
        .map((d, k) => (d.dial && !def.fixed?.includes(k) ? ui.slider('v' + k, d.label, s['v' + k], d.dial.unit || '', d.dial) : ''))
        .join('');
      return {
        title: t('Free practice', 'නිදහස් පුහුණුව'),
        prompt: t('Change the settings and watch the model respond.', 'සැකසුම් වෙනස් කර ආකෘතිය ප්‍රතිචාර දක්වන අයුරු බලන්න.'),
        cells: def.cells?.(s, ui, t, h) || '',
        inputs:
          dials +
          (def.finale ? ui.slider('g', pair(def.finale.unit), pct(s), '%', { min: 0, max: 100, step: 5 }) : ''),
        message: t(
          'This is an illustrative model. Real results depend on materials and conditions.',
          'මෙය අතථ්‍ය ආකෘතියකි. සැබෑ ප්‍රතිඵල ද්‍රව්‍ය හා තත්ත්ව අනුව වෙනස් වේ.',
        ),
      };
    },
  });
}
