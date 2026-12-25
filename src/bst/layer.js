import { benchShell } from './bench-shell.js';
import { plantCourse } from './plant-course.js';
import { job, dial, width, weeks, range, initial, advance, busy, week, done, stars, choices, past } from './layer-state.js';
import { diagram, report } from './layer-diagram.js';
import { layerBench } from './layer-model.js';

export function openLayer(env) {
  const { t } = env;
  // Prompts, choices and worked answers keep the lesson wording.
  const course = plantCourse(t)[11],
    lesson = course.steps;
  const step = { branch: 0, medium: 2, wrap: 3, check: 4 };
  const feedback = {
    brA: t(
      'A dry, leafless branch has no food supply to grow new roots.',
      'වියළි, පත්‍ර නැති අත්තකට නව මුල් වැඩීමට ආහාර සැපයුමක් නැත.',
    ),
    brC: t(
      'A tender shoot is too soft. Its bark cannot be ringed without breaking it.',
      'ළපටි රිකිල්ල ඉතා මෘදුය. එය නොකඩා පොත්ත වළල්ලක් ලෙස ඉවත් කළ නොහැක.',
    ),
    narrow: t(
      'Too narrow. The band is 25 mm, and 10 mm make 1 cm.',
      'පටුයි. වළල්ල 25 mm කි. 10 mm යනු 1 cm කි.',
    ),
    wide: t(
      'Too wide. The band is 25 mm, and 10 mm make 1 cm.',
      'පළල් වැඩියි. වළල්ල 25 mm කි. 10 mm යනු 1 cm කි.',
    ),
    gravel: t(
      'Dry gravel holds no water against the wound, so it would dry out.',
      'වියළි බොරලු තුවාලය අසල ජලය රඳවා නොගනී. එබැවින් එය වියළී යයි.',
    ),
    pool: t(
      'Standing water leaves no air, and the wound would rot.',
      'එකතු වූ ජලයේ වාතය නැත. එවිට තුවාලය කුණු වේ.',
    ),
    top: t(
      'With only the top tied, the mix slides down and falls out.',
      'ඉහළ පමණක් බැන්දොත් මිශ්‍රණය පහළට ලිස්සා වැටේ.',
    ),
    middle: t(
      'A tie in the middle leaves both ends open, so the mix dries and spills.',
      'මැද පමණක් බැන්දොත් දෙකෙළවර විවෘතව පවතී. එවිට මිශ්‍රණය වියළී ඉහිරේ.',
    ),
    leaf: t(
      'The parent plant can still feed a new leaf. It does not show roots.',
      'නව පත්‍රයකට මව් ශාකයෙන් තවමත් ආහාර ලැබිය හැක. එයින් මුල් ඇති බව නොපෙනේ.',
    ),
    tie: t(
      'A damp tie only shows that the wrap is moist.',
      'තෙත් බැම්මකින් පෙනෙන්නේ ආවරණය තෙත් බව පමණි.',
    ),
    early: t('Roots take weeks. Wait for the clock to reach week 8.', 'මුල් ඇදීමට සති ගණනක් ගතවේ. ඔරලෝසුව 8 වන සතියට එන තෙක් රැඳෙන්න.'),
  };
  return benchShell(env, {
    job,
    css: 'alLab',
    title: t('Air layering', 'වායු අතු බැඳීම'),
    topic: t('Plant propagation', 'ශාක ප්‍රචාරණය'),
    views: { home: '3D', meters: t('Close', 'ළඟින්'), flow: t('Diagram', 'රූප සටහන'), table: t('Data', 'දත්ත') },
    file: 'air-layering',
    initial,
    advance,
    done,
    stars,
    busy,
    bench: layerBench,
    diagram,
    report,
    feedback,
    status: (s) =>
      s.stage === 'intro' || s.stage === 'branch'
        ? t('Three branches', 'අතු තුනක්')
        : past(s, 'wrap')
          ? t('Week ', 'සතිය ') + week(s) + ' / ' + weeks
          : t('Branch B', 'B අත්ත'),
    viewFor: (s, view) =>
      s.stage === 'won' ? 'table' : s.stage === 'intro' || s.stage === 'branch' ? 'home' : view === 'flow' ? 'flow' : 'meters',
    render(s, ui) {
      const k = s.stage,
        clock = ui.cell(t('Time on the plant', 'ශාකයේ තැබූ කාලය'), t('Week ', 'සතිය ') + week(s), busy(s) ? 'peWait' : '');
      if (k === 'intro')
        return {
          title: course.name,
          prompt: course.intro,
          cells: ui.cell(t('Branches', 'අතු'), 'A · B · C') + ui.cell(t('Steps', 'පියවර'), 5),
          message: t(
            'The branch stays on the parent plant the whole time, so the parent keeps feeding it while roots form.',
            'අත්ත මුළු කාලයම මව් ශාකයට සම්බන්ධව පවතී. එබැවින් මුල් ඇදෙන තෙක් මව් ශාකය එයට ආහාර සපයයි.',
          ),
          actions: ui.main('start', t('Choose a branch →', 'අත්තක් තෝරන්න →')),
        };
      if (k === 'band')
        return {
          title: lesson[1].label,
          prompt: lesson[1].prompt,
          inputs: ui.slider('band', t('Band width', 'වළල්ලේ පළල'), s.band, 'cm', dial),
          message: lesson[0].why,
          actions: ui.main('cut', t('Remove this ring of bark', 'මෙම පොතු වළල්ල ඉවත් කරන්න')),
        };
      if (k === 'grow')
        return {
          title: t('Wait for roots', 'මුල් ඇදෙන තෙක් රැඳෙන්න'),
          prompt:
            s.g < 1
              ? t('Keep the wrap moist and leave the branch attached.', 'ආවරණය තෙත්ව තබා අත්ත ශාකයේම තිබෙන්නට හරින්න.')
              : t('Eight weeks have passed. Look through the wrap.', 'සති අටක් ගත වී ඇත. ආවරණය තුළින් බලන්න.'),
          cells: clock + ui.cell(t('Wrap', 'ආවරණය'), t('Tied both ends', 'දෙකෙළවර බැඳ ඇත')),
          message: lesson[3].why,
          actions: ui.main('look', t('Look through the wrap', 'ආවරණය තුළින් බලන්න'), ui.off(s.g < 1)),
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
      if (k === 'won')
        return {
          title: t('Branch rooted', 'අත්තට මුල් ඇදී ඇත'),
          prompt: t(
            'A firm branch, a 2.5 cm ring, a damp airy mix and a wrap tied at both ends gave a network of roots.',
            'ශක්තිමත් අත්තක්, 2.5 cm වළල්ලක්, තෙත් බුරුල් මිශ්‍රණයක් හා දෙකෙළවර බැඳි ආවරණයක් නිසා මුල් ජාලයක් හට ගැනිණි.',
          ),
          cells: ui.cell(t('Bark ring', 'පොතු වළල්ල'), width + ' cm') + ui.cell(t('Stars', 'තරු'), ui.stars(s.errors)),
          message: lesson[4].why,
          actions: ui.sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + ui.sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න')),
        };
      return {
        title: t('Free practice', 'නිදහස් පුහුණුව'),
        prompt: t(
          'Move through the weeks and watch the roots spread through the wrap.',
          'සති අතර ගමන් කර ආවරණය තුළ මුල් පැතිරෙන අයුරු බලන්න.',
        ),
        cells: clock + ui.cell(t('Roots', 'මුල්'), s.g < 0.15 ? t('None yet', 'තවම නැත') : s.g < 0.7 ? t('Starting', 'ඇරඹෙමින්') : t('Network', 'ජාලයක්')),
        inputs: ui.slider('week', t('Week', 'සතිය'), week(s), '', range),
        message: t(
          'This timing is illustrative. Real rooting time depends on the plant and the season.',
          'මෙම කාලය අතථ්‍ය එකකි. සැබෑ කාලය ශාකය හා කාලගුණය අනුව වෙනස් වේ.',
        ),
      };
    },
  });
}
