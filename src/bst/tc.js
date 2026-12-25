import { benchShell } from './bench-shell.js';
import { plantCourse } from './plant-course.js';
import { job, weeks, range, initial, advance, busy, week, done, stars, choices, past } from './tc-state.js';
import { diagram, report } from './tc-diagram.js';
import { tissueBench } from './tc-model.js';

export function openTissue(env) {
  const { t } = env;
  // Prompts, choices and worked answers keep the lesson wording.
  const course = plantCourse(t)[12],
    lesson = course.steps;
  const step = { parent: 0, explant: 1, plantlet: 2, anatomy: 3 };
  const what = {
    A: t('A is a whole, mature plant in a pot.', 'A යනු බඳුනක ඇති සම්පූර්ණ, මේරූ ශාකයකි.'),
    B: t('B is only a cut fragment. It has no roots or shoot of its own.', 'B යනු කපාගත් කොටසක් පමණි. එයට තමන්ගේම මුල් හෝ කඳක් නැත.'),
    C: t('C is a tiny complete plant with leaves and roots.', 'C යනු පත්‍ර හා මුල් සහිත කුඩා සම්පූර්ණ ශාකයකි.'),
    leaves: t('Leaves capture light. They sit above the medium.', 'පත්‍ර ආලෝකය ලබා ගනී. ඒවා මාධ්‍යයට ඉහළින් පිහිටයි.'),
    petals: t('Petals belong to flowers. This plantlet has none.', 'පෙති මල්වලට අයත්ය. මෙම පැළයේ මල් නැත.'),
  };
  return benchShell(env, {
    job,
    css: 'tcLab',
    title: t('Tissue culture parts', 'පටක රෝපණයේ කොටස්'),
    topic: t('Plant propagation', 'ශාක ප්‍රචාරණය'),
    views: { home: '3D', meters: t('Close', 'ළඟින්'), flow: t('Diagram', 'රූප සටහන'), table: t('Data', 'දත්ත') },
    file: 'tissue-culture',
    initial,
    advance,
    done,
    stars,
    busy,
    bench: tissueBench,
    diagram,
    report,
    feedback: (s) => what[s.warn],
    // The fourth jar is the student's own. A tap on it does this step's action.
    pick: (key, s) => (key === 'D' ? (s.stage === 'culture' ? 'incubate' : null) : key === 'A' && s.stage === 'excise' ? 'excise' : key),
    status: (s) => (past(s, 'excise') ? t('Week ', 'සතිය ') + week(s) + ' / ' + weeks : t('Three display models', 'ප්‍රදර්ශන ආකෘති තුනක්')),
    viewFor: (s, view) => (s.stage === 'won' ? 'table' : s.stage === 'culture' || s.stage === 'free' ? 'meters' : view === 'flow' ? 'flow' : 'home'),
    render(s, ui) {
      const k = s.stage,
        clock = ui.cell(t('Culture time', 'රෝපණ කාලය'), t('Week ', 'සතිය ') + week(s), busy(s) ? 'peWait' : '');
      if (k === 'intro')
        return {
          title: course.name,
          prompt: course.intro,
          cells: ui.cell(t('Models', 'ආකෘති'), 'A · B · C') + ui.cell(t('Questions', 'ප්‍රශ්න'), 4),
          message: t(
            'Tap a marker on the bench or choose its description in the list.',
            'මේසයේ සලකුණක් තට්ටු කරන්න, නැතහොත් ලැයිස්තුවෙන් එහි විස්තරය තෝරන්න.',
          ),
          actions: ui.main('start', t('Start →', 'අරඹන්න →')),
        };
      if (k in step) {
        const n = step[k];
        return {
          title: lesson[n].label,
          prompt: lesson[n].prompt,
          message: n ? lesson[n - 1].why : '',
          actions: choices(k)
            .map((key, i) => ui.sub(key, lesson[n].choices[i]))
            .join(''),
        };
      }
      if (k === 'excise')
        return {
          title: t('Take an explant', 'පටක කොටසක් ගන්න'),
          prompt: t(
            'Cut a small piece from a leaf of the parent plant and place it on the medium in your jar.',
            'මව් ශාකයේ පත්‍රයකින් කුඩා කොටසක් කපා ඔබේ බඳුනේ මාධ්‍යය මත තබන්න.',
          ),
          message: lesson[3].why,
          actions: ui.main('excise', t('Cut and transfer the explant', 'පටක කොටස කපා මාරු කරන්න')),
        };
      if (k === 'culture')
        return {
          title: t('Grow the culture', 'රෝපණය වඩවන්න'),
          prompt: s.gOn
            ? t('Shoots, then roots, form from the explant.', 'පටක කොටසින් පළමුව රිකිලි ද පසුව මුල් ද හට ගනී.')
            : t('Your explant is on the medium. Close the jar and keep it under the lights.', 'ඔබේ පටක කොටස මාධ්‍යය මත ඇත. බඳුන වසා ආලෝකය යට තබන්න.'),
          cells: clock + ui.cell(t('Vessel', 'බඳුන'), t('Closed', 'වසා ඇත')),
          message: lesson[1].why,
          actions: ui.main('incubate', t('Incubate the jar', 'බඳුන රෝපණ කුටියේ තබන්න'), ui.off(s.gOn)),
        };
      if (k === 'won')
        return {
          title: t('Parts identified', 'කොටස් හඳුනාගත්තා'),
          prompt: t(
            'A piece of the parent became an explant, and the explant grew into a plantlet with its own leaves and roots.',
            'මව් ශාකයේ කොටසක් පටක කොටසක් විය. එය තමන්ගේම පත්‍ර හා මුල් සහිත පැළයක් බවට වැඩිණි.',
          ),
          cells: ui.cell(t('Culture time', 'රෝපණ කාලය'), weeks + t(' weeks', ' සති')) + ui.cell(t('Stars', 'තරු'), ui.stars(s.errors)),
          message: lesson[2].why,
          actions: ui.sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + ui.sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න')),
        };
      return {
        title: t('Free practice', 'නිදහස් පුහුණුව'),
        prompt: t('Move through the weeks and watch your explant become a plantlet.', 'සති අතර ගමන් කර ඔබේ පටක කොටස පැළයක් වන අයුරු බලන්න.'),
        cells: clock + ui.cell(t('Stage', 'අවධිය'), s.g < 0.12 ? t('Explant', 'පටක කොටස') : s.g < 0.7 ? t('Shoots', 'රිකිලි') : t('Plantlet', 'පැළය')),
        inputs: ui.slider('week', t('Week', 'සතිය'), week(s), '', range),
        message: t(
          'This timing is illustrative. Real cultures need sterile tools, vessels and medium.',
          'මෙම කාලය අතථ්‍ය එකකි. සැබෑ රෝපණයට ජීවාණුහරිත උපකරණ, බඳුන් හා මාධ්‍ය අවශ්‍යයි.',
        ),
      };
    },
  });
}
