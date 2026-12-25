import { benchShell } from './bench-shell.js';
import { plantCourse } from './plant-course.js';
import { job, dials, right, wide, weeks, range, initial, advance, busy, week, done, stars, choices, past } from './bud-state.js';
import { diagram, report } from './bud-diagram.js';
import { budBench } from './bud-model.js';

export function openBud(env) {
  const { t } = env;
  // Prompts, choices and worked answers keep the lesson wording.
  const course = plantCourse(t)[13],
    lesson = course.steps;
  const feedback = {
    A: t('A is a leaf. It has no bud and no bark.', 'A යනු පත්‍රයකි. එහි අංකුරයක් හෝ පොත්තක් නැත.'),
    C: t('C is a whole twig. A patch is only a small piece of bark with one bud.', 'C යනු සම්පූර්ණ ඉපලකි. පටියක් යනු එක් අංකුරයක් සහිත කුඩා පොතු කැබැල්ලකි.'),
    heightLow: t('Too low. The zone starts 15 cm above the soil line.', 'පහළ වැඩියි. කලාපය ඇරඹෙන්නේ පස් මට්ටමට 15 cm ඉහළිනි.'),
    heightHigh: t('Too high. Slide down to the lower mark of the 15–20 cm zone.', 'ඉහළ වැඩියි. 15–20 cm කලාපයේ පහළ සලකුණට ගෙන එන්න.'),
    tallLow: t('Too short. The opening is twice as tall as its 8 mm width.', 'කෙටියි. විවරයේ උස එහි 8 mm පළල මෙන් දෙගුණයකි.'),
    tallHigh: t('Too tall. The opening is twice as tall as its 8 mm width.', 'උස වැඩියි. විවරයේ උස එහි 8 mm පළල මෙන් දෙගුණයකි.'),
    whole: t('Covering the whole patch buries the bud, so it cannot grow out.', 'මුළු පටියම වැසුවහොත් අංකුරය යට වී වර්ධනය විය නොහැක.'),
    roots: t('The roots are in the pot. The ties go around the patch.', 'මුල් ඇත්තේ බඳුනේය. බැඳීම කරන්නේ පටිය වටාය.'),
  };
  return benchShell(env, {
    job,
    css: 'bgLab',
    title: t('Bud grafting', 'අංකුර බද්ධය'),
    topic: t('Plant propagation', 'ශාක ප්‍රචාරණය'),
    views: { home: '3D', meters: t('Close', 'ළඟින්'), flow: t('Diagram', 'රූප සටහන'), table: t('Data', 'දත්ත') },
    file: 'bud-grafting',
    initial,
    advance,
    done,
    stars,
    busy,
    bench: budBench,
    diagram,
    report,
    feedback,
    status: (s) =>
      past(s, 'secure') ? t('Week ', 'සතිය ') + week(s) + ' / ' + weeks : s.stage === 'height' ? s.height + ' cm' : t('Stock and bud patch', 'ග්‍රාහකය හා අංකුර පටිය'),
    viewFor: (s, view) => (s.stage === 'won' ? 'table' : s.stage === 'patch' || s.stage === 'intro' ? 'home' : view === 'flow' ? 'flow' : s.stage === 'height' ? 'home' : 'meters'),
    render(s, ui) {
      const k = s.stage,
        clock = ui.cell(t('Time', 'කාලය'), t('Week ', 'සතිය ') + week(s), busy(s) ? 'peWait' : '');
      if (k === 'intro')
        return {
          title: course.name,
          prompt: course.intro,
          cells: ui.cell(t('Pieces', 'කොටස්'), 'A · B · C') + ui.cell(t('Zone', 'කලාපය'), '15–20 cm'),
          message: t('The rooted plant that receives the bud is called the stock.', 'අංකුරය ලබා ගන්නා මුල් සහිත ශාකය ග්‍රාහකය ලෙස හැඳින්වේ.'),
          actions: ui.main('start', t('Start →', 'අරඹන්න →')),
        };
      if (k === 'patch' || k === 'secure') {
        const n = k === 'patch' ? 0 : 3;
        return {
          title: lesson[n].label,
          prompt: lesson[n].prompt,
          message: n ? lesson[2].why : '',
          actions: choices(k)
            .map((key, i) => ui.sub(key, lesson[n].choices[i]))
            .join(''),
        };
      }
      if (k === 'height')
        return {
          title: lesson[1].label,
          prompt: lesson[1].prompt,
          inputs: ui.slider('height', t('Height above soil', 'පසට ඉහළින් උස'), s.height, 'cm', dials.height),
          message: lesson[0].why,
          actions: ui.main('mark', t('Cut the opening here', 'මෙතැන විවරය කපන්න')),
        };
      if (k === 'size')
        return {
          title: lesson[2].label,
          prompt: lesson[2].prompt,
          cells: ui.cell(t('Opening width', 'විවරයේ පළල'), wide + ' mm') + ui.cell(t('Patch', 'පටිය'), wide + ' × ' + s.tall + ' mm'),
          inputs: ui.slider('tall', t('Patch height', 'පටියේ උස'), s.tall, 'mm', dials.tall),
          message: lesson[1].why,
          actions: ui.main('fit', t('Fit the patch', 'පටිය සවි කරන්න')),
        };
      if (k === 'heal')
        return {
          title: t('The bud grows out', 'අංකුරය වැඩෙයි'),
          prompt: t('The patch has joined the stock. The bud is growing into a shoot.', 'පටිය ග්‍රාහකයට බද්ධ වී ඇත. අංකුරය රිකිල්ලක් ලෙස වැඩෙයි.'),
          cells: clock + ui.cell(t('Bud', 'අංකුරය'), t('Exposed', 'නිරාවරණයි')),
          message: lesson[3].why,
        };
      if (k === 'won')
        return {
          title: t('Bud grafted', 'අංකුරය බද්ධ කළා'),
          prompt: t(
            'An 8 × 16 mm patch, set 15 cm above the soil and tied with the bud exposed, grew a new shoot on the stock’s roots.',
            'පසට 15 cm ඉහළින් සවි කර, අංකුරය නිරාවරණව බැඳි 8 × 16 mm පටියකින් ග්‍රාහකයේ මුල් මත නව රිකිල්ලක් වැඩිණි.',
          ),
          cells: ui.cell(t('Patch', 'පටිය'), wide + ' × ' + right.tall + ' mm') + ui.cell(t('Stars', 'තරු'), ui.stars(s.errors)),
          message: lesson[3].why,
          actions: ui.sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + ui.sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න')),
        };
      return {
        title: t('Free practice', 'නිදහස් පුහුණුව'),
        prompt: t('Move through the weeks and watch the bud grow into a shoot.', 'සති අතර ගමන් කර අංකුරය රිකිල්ලක් වන අයුරු බලන්න.'),
        cells: clock + ui.cell(t('Shoot', 'රිකිල්ල'), s.g < 0.1 ? t('Bud only', 'අංකුරය පමණි') : t('Growing', 'වැඩෙමින්')),
        inputs: ui.slider('week', t('Week', 'සතිය'), week(s), '', range),
        message: t('This timing is illustrative. Real growth depends on the plant and the season.', 'මෙම කාලය අතථ්‍ය එකකි. සැබෑ වර්ධනය ශාකය හා කාලගුණය අනුව වෙනස් වේ.'),
      };
    },
  });
}
