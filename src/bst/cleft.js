import { benchShell } from './bench-shell.js';
import { plantCourse } from './plant-course.js';
import { job, dial, rings, shift, weeks, range, gap, initial, advance, busy, week, done, stars, choices, past } from './cleft-state.js';
import { diagram, report } from './cleft-diagram.js';
import { cleftBench } from './cleft-model.js';

export function openCleft(env) {
  const { t } = env;
  // Prompts, choices and worked answers keep the lesson wording.
  const course = plantCourse(t)[14],
    lesson = course.steps;
  const step = { which: 0, shape: 1, bind: 3 };
  const feedback = {
    stock: t('The rootstock is the lower part. It supplies the roots.', 'ග්‍රාහකය පහළ කොටසයි. එය මුල් සපයයි.'),
    tape: t('The tape only holds the join. It is not a living part.', 'පටිය සන්ධිය රඳවා තබනවා පමණි. එය ජීවී කොටසක් නොවේ.'),
    flat: t('A flat end only rests on top of the cleft and cannot seat inside it.', 'පැතලි කෙළවර පැල්ම මත රැඳෙනවා පමණි. එය ඇතුළට නොගිලේ.'),
    knob: t('A round knob forces the split open and touches at one point only.', 'රවුම් ගැටයකින් පැල්ම පළල් වන අතර ස්පර්ශ වන්නේ එක් තැනකින් පමණි.'),
    shiftLow: t('The right edges do not meet yet. Compare the two radii.', 'දකුණු දාර තවම එකට නොයයි. අරයන් දෙක සසඳන්න.'),
    shiftHigh: t('The small ring has passed the edge of the large one. Compare the two radii.', 'කුඩා වළල්ල විශාල වළල්ලේ දාරය පසු කර ඇත. අරයන් දෙක සසඳන්න.'),
    apart: t('Separated surfaces cannot join. They must stay pressed together.', 'වෙන් වූ පෘෂ්ඨ බද්ධ විය නොහැක. ඒවා එකට තද වී තිබිය යුතුය.'),
    replace: t('Binding cannot replace roots. The stock supplies them.', 'බැඳීමෙන් මුල් ප්‍රතිස්ථාපනය නොවේ. මුල් සපයන්නේ ග්‍රාහකයයි.'),
  };
  return benchShell(env, {
    job,
    css: 'cgLab',
    title: t('Cleft grafting', 'කූඤ්ඤ බද්ධය'),
    topic: t('Plant propagation', 'ශාක ප්‍රචාරණය'),
    views: { home: '3D', meters: t('Cut ends', 'කැපුම්'), flow: t('Diagram', 'රූප සටහන'), table: t('Data', 'දත්ත') },
    file: 'cleft-grafting',
    initial,
    advance,
    done,
    stars,
    busy,
    bench: cleftBench,
    diagram,
    report,
    feedback,
    status: (s) =>
      past(s, 'bind')
        ? t('Week ', 'සතිය ') + week(s) + ' / ' + weeks
        : s.stage === 'align'
          ? t('Edge gap ', 'දාර හිඩැස ') + gap(s) + ' mm'
          : t('Stock and scion', 'ග්‍රාහකය හා අනුජය'),
    viewFor: (s, view) => (s.stage === 'won' ? 'table' : view === 'flow' ? 'flow' : s.stage === 'align' ? 'meters' : 'home'),
    render(s, ui) {
      const k = s.stage,
        clock = ui.cell(t('Time', 'කාලය'), t('Week ', 'සතිය ') + week(s), busy(s) ? 'peWait' : '');
      if (k === 'intro')
        return {
          title: course.name,
          prompt: course.intro,
          cells: ui.cell(t('Stock ring', 'ග්‍රාහක වළල්ල'), rings.stock + ' mm') + ui.cell(t('Scion ring', 'අනුජ වළල්ල'), rings.scion + ' mm'),
          message: t(
            'The cambium is the thin growing layer under the bark. The graft joins only where the two cambium layers touch.',
            'කැම්බියම් යනු පොත්තට යටින් ඇති තුනී වර්ධක ස්තරයයි. බද්ධය සිදුවන්නේ කැම්බියම් ස්තර දෙක ස්පර්ශ වන තැන පමණි.',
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
      if (k === 'align')
        return {
          title: lesson[2].label,
          prompt: lesson[2].prompt,
          cells: ui.cell(t('Shift', 'විස්ථාපනය'), s.shift + ' mm') + ui.cell(t('Gap at right edge', 'දකුණු දාරයේ හිඩැස'), gap(s) + ' mm'),
          inputs: ui.slider('shift', t('Move the scion right', 'අනුජය දකුණට ගෙන යන්න'), s.shift, 'mm', dial),
          message: lesson[1].why,
          actions: ui.main('seat', t('Seat the scion here', 'අනුජය මෙතැන සවි කරන්න')),
        };
      if (k === 'heal')
        return {
          title: t('The union heals', 'සන්ධිය සුව වෙයි'),
          prompt: t('The bound join stays still while the cambium layers grow together.', 'බැඳි සන්ධිය නිසලව පවතින අතර කැම්බියම් ස්තර එකට වැඩෙයි.'),
          cells: clock + ui.cell(t('Join', 'සන්ධිය'), t('Bound', 'බැඳ ඇත')),
          message: lesson[3].why,
        };
      if (k === 'won')
        return {
          title: t('Scion grafted', 'අනුජය බද්ධ කළා'),
          prompt: t(
            'A wedge-shaped scion, shifted 2 mm so the cambium met on one side and bound still, leafed out on the stock.',
            'කූඤ්ඤාකාර අනුජය 2 mm ක් විස්ථාපනය කර කැම්බියම් එක් පැත්තකින් ස්පර්ශ කර, නිසලව බැඳි පසු එහි පත්‍ර දලු ලෑවේය.',
          ),
          cells: ui.cell(t('Shift', 'විස්ථාපනය'), shift + ' mm') + ui.cell(t('Stars', 'තරු'), ui.stars(s.errors)),
          message: lesson[3].why,
          actions: ui.sub('explore', t('Free practice', 'නිදහස් පුහුණුව')) + ui.sub('reset', '↻ ' + t('Replay', 'නැවත කරන්න')),
        };
      return {
        title: t('Free practice', 'නිදහස් පුහුණුව'),
        prompt: t('Move through the weeks and watch the scion leaf out.', 'සති අතර ගමන් කර අනුජයේ පත්‍ර වැඩෙන අයුරු බලන්න.'),
        cells: clock + ui.cell(t('Scion', 'අනුජය'), s.g < 0.2 ? t('Buds', 'අංකුර') : t('Leaves', 'පත්‍ර')),
        inputs: ui.slider('week', t('Week', 'සතිය'), week(s), '', range),
        message: t('This timing is illustrative. Real healing depends on the plant and the season.', 'මෙම කාලය අතථ්‍ය එකකි. සැබෑ සුවවීම ශාකය හා කාලගුණය අනුව වෙනස් වේ.'),
      };
    },
  });
}
