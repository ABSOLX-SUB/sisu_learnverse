import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'labReport',
    topic: '23.1',
    name: 'Format the experiment report~පරීක්ෂණ වාර්තාව සකසමු',
    check: {
      prompt:
        'Ten section headings need a new colour. What changes them together?~කොටස් දහයක මාතෘකා සියල්ලේ වර්ණය එකවර වෙනස් කරන්නේ කෙසේද?',
      options: [
        'Edit their shared heading style~පොදු මාතෘකා විලාසය වෙනස් කරන්න',
        'Change the page margins~පිටු මායිම් වෙනස් කරන්න',
        'Insert a footer~පාදකයක් යොදන්න',
      ],
      reason:
        'Each heading inherits its style. Editing that style updates every heading that uses it.~එකම විලාසය යෙදූ සියලු මාතෘකාවලට එම විලාසයේ වෙනස්කම් බලපායි.',
    },
  },
  {
    id: 'timeSheet',
    topic: '23.2',
    name: 'Calculate cumulative percentages~සමුච්චිත ප්‍රතිශත ගණනය කරමු',
    check: {
      prompt:
        'If you fill =C2/B6 down one row, what formula appears in D3?~D2 හි =C2/B6 සූත්‍රය එක් පේළියක් පහළට පිටපත් කළ විට D3 හි ලැබෙන්නේ කුමක්ද?',
      options: ['=C3/B7', '=C3/B6', '=C2/B7'],
      reason:
        'Both rows move because both references are relative. B7 is empty here. Use $B$6 to keep the total fixed.~යොමු දෙකම සාපේක්ෂ නිසා පේළි දෙකම වෙනස් වේ. මෙහි B7 හිස්ය. එකතුව ස්ථිරව තැබීමට $B$6 යොදන්න.',
    },
  },
  {
    id: 'timeCurve',
    topic: '23.2',
    name: 'Plot the cumulative curve~සමුච්චිත වක්‍රය අඳිමු',
    check: {
      prompt:
        'You pasted values into a new table. Why did its chart stay the same after the original data changed?~නව වගුවකට අගයන් පමණක් ඇලවූවා. මුල් දත්ත වෙනස් කළ විට නව ප්‍රස්තාරය වෙනස් නොවුණේ ඇයි?',
      options: [
        'Pasted values have no link to the source~ඇලවූ අගයන් මුල් දත්තවලට සම්බන්ධ නැත',
        'The axis starts at zero~අක්ෂය බිංදුවෙන් ඇරඹේ',
        'The graph has markers~ප්‍රස්තාරයේ ලක්ෂ්‍ය ඇත',
      ],
      reason:
        'Paste Values takes a snapshot. Reference the original cells with formulas to make the new table update.~අගයන් පමණක් ඇලවීමෙන් ලැබෙන්නේ ඒ මොහොතේ අගයන්ය. ස්වයංක්‍රීයව යාවත්කාලීන වීමට සූත්‍ර මගින් මුල් කෝෂ වෙත යොමු කරන්න.',
    },
  },
  {
    id: 'medianSlides',
    topic: '23.3',
    name: 'Present the median time~මධ්‍යස්ථ කාලය ඉදිරිපත් කරමු',
    check: {
      prompt: 'Why describe the median as an estimate?~මධ්‍යස්ථය ඇස්තමේන්තුවක් ලෙස හඳුන්වන්නේ ඇයි?',
      options: [
        'Only grouped times are available~ලැබී ඇත්තේ කාණ්ඩ කළ කාල පමණි',
        'The slide has three colours~කදාවේ වර්ණ තුනක් ඇත',
        'The sample has 20 cycles~නියැදියේ වාර 20 ක් ඇත',
      ],
      reason:
        'The straight segment assumes an even spread within the 20–30 s class. The exact individual times are unknown.~තත්පර 20–30 පන්තිය තුළ අගයන් ඒකාකාරව පැතිර ඇතැයි සරල රේඛා කොටසෙන් උපකල්පනය කරයි. එක් එක් වාරයේ නිශ්චිත කාලය නොදනී.',
    },
  },
].map((job, i) => ({ ...job, grade: 13, zone: 0, code: String(68 + i), page: 71 + i }));

export const formulas = ['=SUM(B2:B5)', '=SUM($B$2:B2)', '=C2/$B$6'];
export function applicationsCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, i) => i),
    );
  const formula = (i, prompt, why) => ({
    label: ['B6', 'C2', 'D2'][i],
    formula: true,
    answer: formulas[i],
    prompt: t(...prompt.split('~')),
    why: t(...why.split('~')),
  });
  return {
    labReport: station(
      0,
      'Prepare an A4 report on 20 machine cycles. Choose an editing tool at each step and watch the print preview change.~යන්ත්‍ර වාර 20 ක් පිළිබඳ A4 වාර්තාවක් සකසමු. එක් එක් පියවරේදී සංස්කරණ මෙවලමක් තෝරා මුද්‍රණ පෙරදසුන වෙනස් වන හැටි බලන්න.',
      [
        pick(
          'Title~මාතෘකාව',
          'Apply a reusable top-level style to the report heading.~වාර්තා මාතෘකාවට නැවත භාවිත කළ හැකි ඉහළම මට්ටමේ මාතෘකා විලාසය යොදන්න.',
          ['Bold~තද අකුරු', 'Heading 1~මාතෘකාව 1', 'Centre~මැදට පෙළගස්වන්න'],
          1,
          'Heading 1 sets a heading level and a shared format. Bold alone changes only the weight of the letters.~මාතෘකාව 1 මගින් මාතෘකා මට්ටම හා පොදු හැඩතලය නියම කරයි. තද අකුරුවලින් වෙනස් වන්නේ අකුරුවල ඝනකම පමණි.',
        ),
        pick(
          'Method~ක්‍රමය',
          'Make the method steps renumber themselves when you insert another step.~ක්‍රමයට නව පියවරක් එක් කළ විට අංක ස්වයංක්‍රීයව වෙනස් වන ලෙස සකසන්න.',
          [
            'Bullets~බුලට් ලකුණු',
            'Type 1, 2, 3~1, 2, 3 ටයිප් කරන්න',
            'Numbered list~අංකිත ලැයිස්තුව',
          ],
          2,
          'An automatic numbered list keeps the sequence correct after you add or move a step.~පියවරක් එක් කළත් තැන වෙනස් කළත් අංකිත ලැයිස්තුව නිවැරදි අනුපිළිවෙළ පවත්වා ගනී.',
        ),
        set(
          'Table~වගුව',
          'Make one column each for the upper time limit, frequency and running total. Set the number of columns.~කාලයේ ඉහළ සීමාව, සංඛ්‍යාතය හා සමුච්චිත සංඛ්‍යාතය සඳහා එක බැගින් තීරු ගණන සකසන්න.',
          1,
          5,
          1,
          1,
          t('cols', 'තීරු'),
          3,
          'Three columns align the time, frequency and running total for each class. Four data rows sit below the header.~තීරු තුනේ එක් එක් පන්තියේ කාලය, සංඛ්‍යාතය හා සමුච්චිත සංඛ්‍යාතය දැක්වේ. ශීර්ෂයට පහළින් දත්ත පේළි හතරකි.',
        ),
        pick(
          'Page number~පිටු අංකය',
          'Add a page number that updates at the bottom of each page.~සෑම පිටුවකම පහළින් ස්වයංක්‍රීයව යාවත්කාලීන වන පිටු අංකයක් ඇතුළත් කරන්න.',
          [
            'Insert blank page~හිස් පිටුවක් යොදන්න',
            'Page number in footer~පාදකයට පිටු අංකය යොදන්න',
            'Type 1 in the body~පෙළ තුළ 1 ලියන්න',
          ],
          1,
          'The footer repeats on each page. Its page number field updates if the report grows.~පාදකය සෑම පිටුවකම දිස්වේ. වාර්තාව දිගු වූ විට එහි පිටු අංකය ස්වයංක්‍රීයව වෙනස් වේ.',
        ),
        pick(
          'Output~ප්‍රතිදානය',
          'The table fits in the A4 preview. Keep a version you can revise and send a fixed-layout copy.~වගුව A4 පෙරදසුනට ගැළපේ. සංස්කරණය කළ හැකි පිටපතක් තබාගෙන පිටු සැකසුම නොවෙනස්ව යැවීමට තෝරන්න.',
          [
            'Keep a screenshot only~තිර රූපයක් පමණක් තබන්න',
            'Keep only a printout~මුද්‍රිත පිටපත පමණක් තබන්න',
            'Save the document and export PDF~ලේඛනය සුරකින්න හා PDF ලෙස නිර්යාත කරන්න',
          ],
          2,
          'Use the editable document for revisions and the PDF for sharing. Check the margins and table edges before printing.~වෙනස්කම් සඳහා මුල් ලේඛනයත් බෙදා ගැනීමට PDF පිටපතත් තබන්න. මුද්‍රණයට පෙර මායිම් හා වගුවේ දාර බලන්න.',
        ),
      ],
    ),
    timeSheet: station(
      1,
      'A holds upper time limits in seconds. B holds the counts 2, 6, 8 and 4. Type the requested formula in each highlighted cell. Use $ to lock a reference.~A තීරුවේ ඉහළ කාල සීමා තත්පරවලින් ද B හි වාර ගණන් 2, 6, 8 හා 4 ද ඇත. පාට කළ කෝෂයට අවශ්‍ය සූත්‍රය ලියන්න. යොමුවක් ස්ථිර කිරීමට $ යොදන්න.',
      [
        formula(
          0,
          'In B6, start with = and use SUM on the range B2 through B5. Use a colon between the two cells.~B6 හි = ලකුණෙන් අරඹා B2 සිට B5 දක්වා පරාසයට SUM යොදන්න. කෝෂ දෙක අතර : යොදන්න.',
          'B6 = 2 + 6 + 8 + 4 = 20 cycles. The colon includes both ends of the range.~B6 = 2 + 6 + 8 + 4 = වාර 20 යි. පරාසයේ දෙකෙළවරම එකතුවට අයත් වේ.',
        ),
        formula(
          1,
          'In C2, use SUM from absolute $B$2 to relative B2. The range must grow as you fill down.~C2 හි නිරපේක්ෂ $B$2 සිට සාපේක්ෂ B2 දක්වා SUM යොදන්න. පහළට පිටපත් කරන විට පරාසය විශාල විය යුතුයි.',
          'The first cell stays at $B$2. The other end advances to B3, B4 and B5, giving running totals 2, 8, 16 and 20.~පළමු කෝෂය $B$2 ලෙස පවතී. අනෙක් කෙළවර B3, B4 හා B5 වෙත යන විට සමුච්චිත අගයන් 2, 8, 16 හා 20 ලැබේ.',
        ),
        formula(
          2,
          'D2 is formatted as a percentage. Divide C2 by the total in B6. Lock both the column and row of the total with $.~D2 ප්‍රතිශත ලෙස හැඩගන්වා ඇත. C2 අගය B6 හි එකතුවෙන් බෙදන්න. එකතුවේ තීරුව හා පේළිය දෙකම $ යොදා ස්ථිර කරන්න.',
          'The two $ signs keep B6 fixed as C2 changes to C3. Each row divides by 20. Percentage format displays 0.1 as 10%.~C2 යොමුව C3 වන විට $ ලකුණු දෙක B6 ස්ථිරව තබයි. සෑම පේළියකම 20 න් බෙදේ. ප්‍රතිශත ආකෘතියෙන් 0.1 දැක්වෙන්නේ 10% ලෙසයි.',
        ),
        set(
          'Audit~පරීක්ෂාව',
          'Select the row where the cumulative total first reaches 16. Compare columns C and D.~සමුච්චිත අගය පළමුව 16 වන පේළිය තෝරන්න. C හා D තීරු සසඳන්න.',
          2,
          5,
          1,
          2,
          '',
          4,
          'Row 4 has an upper limit of 30 s. C4 = 16 and D4 = 16 / 20 = 80%.~4 වන පේළියේ ඉහළ සීමාව තත්පර 30 යි. C4 = 16 හා D4 = 16 / 20 = 80% යි.',
        ),
      ],
    ),
    timeCurve: station(
      2,
      'Turn the spreadsheet into a chart. Start with (0, 0%) and plot the four upper time limits against cumulative percentages. Move the guide to read a point.~පැතුරුම්පතෙන් ප්‍රස්තාරයක් සාදමු. (0, 0%) සිට ඉහළ කාල සීමා හතරට අදාළ සමුච්චිත ප්‍රතිශත ලකුණු කරමු. ලක්ෂ්‍යයක් කියවීමට මාර්ගෝපදේශ රේඛාව ගෙන යන්න.',
      [
        pick(
          'Source~දත්ත මූලාශ්‍රය',
          'A is time, B is frequency, C is running total and D is cumulative percentage. Choose x then y.~A කාලයයි. B සංඛ්‍යාතයයි. C සමුච්චිත සංඛ්‍යාතයයි. D සමුච්චිත ප්‍රතිශතයයි. පිළිවෙළින් x හා y තෝරන්න.',
          ['B → C', 'A → D', 'D → A'],
          1,
          'Use seconds on x and cumulative percentage on y. The origin represents zero cycles before the first class.~x අක්ෂයේ තත්පරත් y අක්ෂයේ සමුච්චිත ප්‍රතිශතයත් යොදන්න. පළමු පන්තියට පෙර වාර ගණන බිංදුව බව මූල ලක්ෂ්‍යයෙන් දැක්වේ.',
        ),
        pick(
          'Chart~ප්‍රස්තාරය',
          'Choose a chart with numeric spacing on both axes and straight segments between points.~අක්ෂ දෙකේම සංඛ්‍යාත්මක පරතර සහ ලක්ෂ්‍ය අතර සරල රේඛා ඇති ප්‍රස්තාරය තෝරන්න.',
          ['Pie~වට', 'Column~තීරු', 'XY scatter with lines~රේඛා සහිත XY විසිරුම්'],
          2,
          'An XY chart positions each pair by its numeric values. Straight segments let you estimate values between class limits.~XY ප්‍රස්තාරය එක් එක් යුගලය එහි සංඛ්‍යාත්මක අගයන් අනුව තබයි. පන්ති සීමා අතර අගයන් සරල රේඛා මගින් ඇස්තමේන්තු කළ හැකියි.',
        ),
        set(
          'Read x~x කියවමු',
          'Move the time guide until the curve reaches 40%.~වක්‍රයේ 40% ලක්ෂ්‍යය ලැබෙන තෙක් කාල රේඛාව ගෙන යන්න.',
          0,
          40,
          1,
          10,
          's',
          20,
          'At 20 seconds, 8 of the 20 cycles have accumulated. That is 40%.~තත්පර 20 දී වාර 20 න් 8 ක් එකතු වී ඇත. එය 40% යි.',
        ),
        set(
          'Read y~y කියවමු',
          'Set the horizontal guide to meet the curve at 30 seconds.~තත්පර 30 දී වක්‍රය හමුවන ලෙස තිරස් රේඛාව සකසන්න.',
          0,
          100,
          5,
          40,
          '%',
          80,
          'At 30 seconds, 16 out of 20 gives 80%. The last four cycles bring the curve to 100% at 40 seconds.~තත්පර 30 දී 20 න් 16 ක් නිසා 80% යි. අවසන් වාර හතර සමඟ තත්පර 40 දී 100% ලැබේ.',
        ),
      ],
    ),
    medianSlides: station(
      3,
      'Build three slides for the class. Ask a question, use the curve as evidence and finish with one conclusion. The sample contains 20 machine cycles.~පන්තියට කදා තුනක් සාදමු. ප්‍රශ්නයක් අසා වක්‍රය සාක්ෂියක් ලෙස යොදා එක් නිගමනයකින් අවසන් කරන්න. නියැදියේ යන්ත්‍ර වාර 20 ක් ඇත.',
      [
        pick(
          'Slide 1~කදාව 1',
          'Open with a question the cumulative graph can answer.~සමුච්චිත ප්‍රස්තාරයෙන් පිළිතුරු දිය හැකි ප්‍රශ්නයකින් අරඹන්න.',
          [
            'Who built the machine?~යන්ත්‍රය සෑදුවේ කවුද?',
            'What is the median cycle time?~වාරයක මධ්‍යස්ථ කාලය කීයද?',
            'What did it cost?~එහි මිල කීයද?',
          ],
          1,
          'The graph links time and percentage. It can show when half the sample has accumulated.~ප්‍රස්තාරය කාලය හා ප්‍රතිශතය සම්බන්ධ කරයි. නියැදියෙන් අඩක් සම්පූර්ණ වන කාලය එයින් සොයාගත හැකියි.',
        ),
        pick(
          'Slide 2~කදාව 2',
          'Show the evidence before the answer. Include the sample size and the source.~පිළිතුරට පෙර සාක්ෂිය පෙන්වන්න. නියැදි තරම හා මූලාශ්‍රය දක්වන්න.',
          [
            'A photo only~ඡායාරූපයක් පමණයි',
            'A title only~මාතෘකාවක් පමණයි',
            'Labelled curve · Time sheet · n = 20~නම් කළ වක්‍රය · කාල වගුව · n = 20',
          ],
          2,
          'Label seconds and percentages. Cite the timing sheet and its 20 cycles so the audience knows what the graph represents.~තත්පර හා ප්‍රතිශත නම් කරන්න. ප්‍රස්තාරයෙන් දැක්වෙන දත්ත පැහැදිලි වීමට කාල වගුව හා වාර 20 සඳහන් කරන්න.',
        ),
        pick(
          'Reveal~පෙන්වීම',
          'Reveal the 50% line on the same slide, then drop a guide to the time axis. Which tool controls the order?~එම කදාවේම 50% රේඛාව පෙන්වා ඉන්පසු කාල අක්ෂයට රේඛාවක් පහත් කරන්න. අනුපිළිවෙළ පාලනය කරන මෙවලම කුමක්ද?',
          [
            'Slide transition~කදා සංක්‍රාන්තිය',
            'Object animation~වස්තු සජීවීකරණය',
            'Page margins~පිටු මායිම්',
          ],
          1,
          'Animate the horizontal line first and the vertical line second. A transition changes the whole slide.~පළමුව තිරස් රේඛාවත් දෙවනුව සිරස් රේඛාවත් සජීවීකරණය කරන්න. සංක්‍රාන්තියක් සිදුවන්නේ කදා දෙකක් අතරයි.',
        ),
        set(
          'Slide 3~කදාව 3',
          'Set the estimated median on the conclusion slide. Between 20 s and 30 s the percentage rises from 40% to 80%. Find the time for 50%.~නිගමන කදාවේ මධ්‍යස්ථ අගය සකසන්න. තත්පර 20 සිට 30 දක්වා ප්‍රතිශතය 40% සිට 80% දක්වා වැඩි වේ. 50% ට අදාළ කාලය සොයන්න.',
          20,
          30,
          0.5,
          20,
          's',
          22.5,
          '50% is one quarter of the way from 40% to 80%. Move one quarter of 10 seconds past 20 seconds. The estimated median is 22.5 s.~40% සිට 80% දක්වා පරතරයෙන් හතරෙන් එකක් ගිය විට 50% ලැබේ. තත්පර 20 ට තත්පර 10 න් හතරෙන් එකක් එකතු කළ විට මධ්‍යස්ථය ආසන්නව තත්පර 22.5 යි.',
        ),
      ],
    ),
  };
}
