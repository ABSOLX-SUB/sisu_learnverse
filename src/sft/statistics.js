import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'cycleTimes',
    name: 'Investigate a slow machine cycle~යන්ත්‍රයේ ප්‍රමාද වූ වාරය විමසමු',
    check: {
      prompt:
        'If all five original times double, what happens to their mean?~මුල් කාල පහම දෙගුණ කළ විට මධ්‍යන්‍යය කීයද?',
      options: ['20 s', '12 s', '10 s'],
      reason:
        'Doubling every reading doubles their sum from 50 to 100 s. There are still five readings, so 100 ÷ 5 = 20 s.~සියලු අගයන් දෙගුණ කළ විට එකතුව 50 සිට 100 s දක්වා දෙගුණ වේ. අගයන් ගණන පහම නිසා 100 ÷ 5 = 20 s යි.',
    },
  },
  {
    id: 'timeBins',
    name: 'Build a cumulative frequency curve~සමුච්චිත සංඛ්‍යාත වක්‍රයක් අඳිමු',
    check: {
      prompt:
        'What percentage of cycles took 10 s or more but less than 30 s?~තත්පර 10 ක් හෝ ඊට වැඩි නමුත් තත්පර 30 ට අඩු කාලයක් ගත් වාර ප්‍රතිශතය කීයද?',
      options: ['70%', '80%', '90%'],
      reason:
        'Read 80% below 30 s. Remove the 10% below 10 s. That leaves 70%, or 14 of the 20 cycles.~30 s ට අඩු ප්‍රතිශතය 80% යි. එයින් 10 s ට අඩු 10% ඉවත් කරන්න. ඉතිරි 70% යනු වාර 20 න් 14 කි.',
    },
  },
  {
    id: 'quartileGauge',
    name: 'Measure the middle 50%~මැද 50% පැතිරීම මනිමු',
    check: {
      prompt:
        'Can we find the exact range from the grouped times alone?~කාණ්ඩ කළ කාලවලින් පමණක් නිවැරදි පරාසය සෙවිය හැකිද?',
      options: [
        'No, the extreme times are unknown~බැහැ, කුඩාම හා විශාලම කාල නොදනී',
        'Yes, it is 40 s~ඔව්, එය 40 s යි',
        'Yes, it equals the IQR~ඔව්, එය IQR ට සමානයි',
      ],
      reason:
        'Range needs the largest and smallest observations. The outer boundaries 0 and 40 only tell us where the first and last groups start and end.~පරාසයට විශාලම හා කුඩාම නිරීක්ෂණ අවශ්‍යයි. 0 හා 40 යනු පළමු කාණ්ඩයේ ආරම්භය හා අවසාන කාණ්ඩයේ අවසානය දක්වන සීමා පමණි.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  page: 65 + i,
  code: String(62 + i),
  topic: '20.' + (i + 1),
}));

export function statisticsCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const lab = (i, intro, steps, frames) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({
        ...q,
        replay: t('Replay', 'නැවත බලන්න'),
        animateAnswer: true,
        stopOnInput: true,
      })),
      frames,
    );
  return {
    cycleTimes: lab(
      0,
      'A machine finishes five cycles in 4, 5, 5, 6 and 30 seconds. Each column shows one time. Watch the gold line for the mean as you change the last reading.~යන්ත්‍රයක් වාර පහක් සඳහා තත්පර 4, 5, 5, 6 හා 30 ක් ගනී. එක් කුලුනකින් එක් කාලයක් පෙන්වයි. අවසන් අගය වෙනස් කරන විට මධ්‍යන්‍යය දක්වන රන් රේඛාව බලන්න.',
      [
        pick(
          'Mean~මධ්‍යන්‍යය',
          'If the total time were shared equally across the five cycles, how long would each take?~මුළු කාලය වාර පහට සමානව බෙදුවොත් එක් වාරයකට ලැබෙන කාලය කීයද?',
          ['10 s', '5 s', '50 s'],
          0,
          'Add all five times to get 50 s. Divide by 5 to get a mean of 10 s. The long final cycle pulls the mean above four of the five times.~කාල පහේ එකතුව 50 s යි. එය 5 න් බෙදූ විට මධ්‍යන්‍යය 10 s යි. දිගු අවසන් වාරය නිසා මධ්‍යන්‍යය අනෙක් කාල හතරටම වඩා ඉහළයි.',
        ),
        pick(
          'Median~මධ්‍යස්ථය',
          'Which time sits in the middle when the five readings are in order?~කාල පහ අනුපිළිවෙළට ලියූ විට මැද ඇති කාලය කීයද?',
          ['6 s', '5 s', '10 s'],
          1,
          'The ordered list is 4, 5, 5, 6, 30. Cross out a pair from each end twice. The third reading, 5 s, remains.~පිළිවෙළින් අගයන් 4, 5, 5, 6, 30 යි. දෙකෙළවරින් එක බැගින් දෙවරක් ඉවත් කරන්න. ඉතිරි වන තුන්වන අගය 5 s යි.',
        ),
        pick(
          'Mode~මාතය',
          'Which time occurs most often?~වැඩිම වාර ගණනක් ලැබුණු කාලය කීයද?',
          ['30 s', '4 s', '5 s'],
          2,
          'Count occurrences. Only 5 s appears twice, so the mode is 5 s. The tallest column shows the longest time.~එක් එක් අගය ලැබුණු වාර ගණන ගණින්න. දෙවරක් ලැබුණේ 5 s පමණයි. එනිසා මාතය 5 s යි. උසම කුලුනෙන් දැක්වෙන්නේ දිගම කාලයයි.',
        ),
        set(
          'Last cycle~අවසන් වාරය',
          'Adjust only the fifth time to bring the mean down to 6 s. What happens to the median and mode?~මධ්‍යන්‍යය 6 s වන ලෙස පස්වන කාලය පමණක් වෙනස් කරන්න. මධ්‍යස්ථයට හා මාතයට කුමක් වේද?',
          7,
          30,
          1,
          30,
          's',
          10,
          'A mean of 6 s needs a total of 5 × 6 = 30 s. The first four total 20 s, leaving 10 s for the last. The median and mode stay at 5 s.~මධ්‍යන්‍යය 6 s වීමට එකතුව 5 × 6 = 30 s විය යුතුයි. පළමු හතරේ එකතුව 20 s නිසා අවසාන කාලය 10 s යි. මධ්‍යස්ථය හා මාතය 5 s ලෙසම පවතී.',
        ),
        set(
          'Time added to each cycle~එක් වාරයකට එකතු කරන කාලය',
          'Restore the original times. Add the same delay to each cycle to reach a total of 60 s.~මුල් කාල පහට ආපසු යමු. එකතුව 60 s වන ලෙස සෑම වාරයකටම සමාන ප්‍රමාදයක් එක් කරන්න.',
          0,
          5,
          1,
          0,
          's',
          2,
          'The total must rise by 60 − 50 = 10 s. Add 10 ÷ 5 = 2 s to each time. The new mean is 60 ÷ 5 = 12 s.~එකතුව 60 − 50 = 10 s කින් වැඩි විය යුතුයි. සෑම කාලයකටම 10 ÷ 5 = 2 s එකතු කරන්න. නව මධ්‍යන්‍යය 60 ÷ 5 = 12 s යි.',
        ),
      ],
      [0, 3, 4],
    ),
    timeBins: lab(
      1,
      'Sort 20 cycles into four 10-second groups starting at 0, 10, 20 and 30 s. Each stack holds 2, 6, 8 or 4 tokens respectively. Include the lower boundary and exclude the upper one.~වාර 20 ක් තත්පර 0, 10, 20 හා 30 න් ඇරඹෙන තත්පර 10 බැගින් වූ කාණ්ඩ හතරකට බෙදමු. පිළිවෙළින් සංකේත 2, 6, 8 හා 4 ක් ඇත. පහළ සීමාව ඇතුළත් කර ඉහළ සීමාව ඉවත් කරන්න.',
      [
        pick(
          'Running total~සමුච්චිත සංඛ්‍යාතය',
          'How many cycles took less than 20 s?~තත්පර 20 ට අඩු කාලයක් ගත් වාර ගණන කීයද?',
          ['6', '8', '16'],
          1,
          'Add the first two stacks. 2 + 6 = 8 cycles. Plot 8 ÷ 20 × 100 = 40% at the upper boundary of 20 s.~පළමු ගොඩවල් දෙක එකතු කරන්න. 2 + 6 = වාර 8 යි. 20 s ඉහළ සීමාවේදී 8 ÷ 20 × 100 = 40% ලකුණු කරන්න.',
        ),
        set(
          'Upper boundary~ඉහළ සීමාව',
          'Move the boundary until 80% of the cycles fall below it.~වාරවලින් 80% ක් පහළින් ඇති වන සේ සීමාව ගෙන යන්න.',
          10,
          40,
          10,
          10,
          's',
          30,
          'The running totals are 2, 8, 16 and 20. At 30 s the first three stacks contain 16 of 20 cycles, or 80%.~සමුච්චිත ගණන් 2, 8, 16 හා 20 යි. 30 s දී පළමු ගොඩවල් තුනේ වාර 20 න් 16 ක් හෙවත් 80% ක් ඇත.',
        ),
        pick(
          'At least 20 seconds~අවම වශයෙන් තත්පර 20 ක්',
          'How many cycles lasted 20 s or longer?~තත්පර 20 ක් හෝ ඊට වැඩි කාලයක් ගත් වාර ගණන කීයද?',
          ['8', '4', '12'],
          2,
          'Eight cycles are below 20 s. Subtract them from all 20 to get 12. A cycle of exactly 20 s belongs in this remaining group.~වාර 8 ක් 20 s ට අඩුයි. මුළු වාර 20 න් ඒවා අඩු කළ විට 12 ක් ඉතිරි වේ. හරියටම 20 s වූ වාරයක් ද එයට අයත් වේ.',
        ),
        pick(
          'Class midpoint~පන්ති මැද අගය',
          'Which time represents the group from 20 s up to but excluding 30 s when estimating the mean?~මධ්‍යන්‍යය ඇස්තමේන්තු කිරීමේදී 20 s සිට 30 s ට අඩු කාණ්ඩය නිරූපණය කරන කාලය කීයද?',
          ['25 s', '20 s', '8 s'],
          0,
          'Average the two boundaries. (20 + 30) ÷ 2 = 25 s. Use 25 s for each of the eight cycles in that class.~සීමා දෙකේ මධ්‍යන්‍යය (20 + 30) ÷ 2 = 25 s යි. එම පන්තියේ වාර අටටම 25 s බැගින් යොදන්න.',
        ),
        pick(
          'Estimated mean~ඇස්තමේන්තු කළ මධ්‍යන්‍යය',
          'Use midpoints 5, 15, 25 and 35 s with frequencies 2, 6, 8 and 4. What is the estimated mean?~සංඛ්‍යාත 2, 6, 8 හා 4 සඳහා මැද අගයන් 5, 15, 25 හා 35 s යොදා මධ්‍යන්‍යය ඇස්තමේන්තු කරන්න.',
          ['20 s', '22 s', '25 s'],
          1,
          'Weight each midpoint by its frequency. The estimated total is 10 + 90 + 200 + 140 = 440 s. Divide by 20 to get 22 s.~මැද අගය අදාළ සංඛ්‍යාතයෙන් ගුණ කරන්න. ඇස්තමේන්තු කළ එකතුව 10 + 90 + 200 + 140 = 440 s යි. 20 න් බෙදූ විට 22 s යි.',
        ),
      ],
      [0, 1, 4],
    ),
    quartileGauge: lab(
      2,
      'Use the same curve. Start at 25%, 50% or 75%, move across to the line, then down to the time axis. Straight segments assume times are evenly spread within each group.~එම වක්‍රයේ 25%, 50% හෝ 75% සිට තිරස්ව රේඛාවට ගොස් පහළට කාල අක්ෂය වෙත යන්න. සෑම කාණ්ඩයක් තුළම කාල ඒකාකාරව පැතිරී ඇතැයි සලකා සරල රේඛා යොදා ඇත.',
      [
        set(
          'First quartile~පළමු චතුර්ථකය',
          'Slide the pointer to the estimated time at 25%.~25% ට අදාළ ඇස්තමේන්තු කළ කාලයට දර්ශකය ගෙන යන්න.',
          10,
          20,
          0.25,
          10,
          's',
          15,
          '25% is halfway from 10% to 40%. Go halfway from 10 s to 20 s. Q₁ ≈ 15 s.~25% පිහිටන්නේ 10% හා 40% අතර හරි මැදයි. 10 s හා 20 s අතර මැදට යන්න. Q₁ ≈ 15 s යි.',
        ),
        set(
          'Median~මධ්‍යස්ථය',
          'Move the pointer to the estimated median at 50%.~50% ට අදාළ ඇස්තමේන්තු කළ මධ්‍යස්ථය වෙත දර්ශකය ගෙන යන්න.',
          20,
          30,
          0.25,
          20,
          's',
          22.5,
          'From 40% to 50% is one quarter of the rise to 80%. Move one quarter of 10 s beyond 20 s. Q₂ ≈ 22.5 s.~40% සිට 50% දක්වා වැඩිවීම 40% සිට 80% දක්වා වැඩිවීමෙන් හතරෙන් එකකි. 20 s ට 10 s න් හතරෙන් එකක් එකතු කරන්න. Q₂ ≈ 22.5 s යි.',
        ),
        set(
          'Third quartile~තුන්වන චතුර්ථකය',
          'Find the estimated time at 75%. Use the + and − buttons for fine adjustments.~75% ට අදාළ කාලය සොයන්න. සියුම්ව සැකසීමට + හා − බොත්තම් භාවිත කරන්න.',
          20,
          30,
          0.25,
          25,
          's',
          28.75,
          '75% is 35 of the 40 percentage points from 40% to 80%. Q₃ ≈ 20 + (35 ÷ 40) × 10 = 28.75 s.~40% සිට 80% දක්වා ප්‍රතිශත ඒකක 40 න් 35 ක් ගිය විට 75% යි. Q₃ ≈ 20 + (35 ÷ 40) × 10 = 28.75 s යි.',
        ),
        pick(
          'Interquartile range~අන්තශ්චතුර්ථක පරාසය',
          'How wide is the middle 50% of the times if Q₁ ≈ 15 s and Q₃ ≈ 28.75 s?~Q₁ ≈ 15 s හා Q₃ ≈ 28.75 s නම් කාලවල මැද 50% හි පළල කීයද?',
          ['22.5 s', '43.75 s', '13.75 s'],
          2,
          'Subtract the first quartile from the third. IQR ≈ 28.75 − 15 = 13.75 s. This width measures the spread of the middle half.~තුන්වන චතුර්ථකයෙන් පළමුවැන්න අඩු කරන්න. IQR ≈ 28.75 − 15 = 13.75 s යි. මේ පළලින් මැද අඩෙහි විසිරීම මැනේ.',
        ),
        pick(
          'Compare machines~යන්ත්‍ර සසඳමු',
          'Both machines have a median of 22.5 s. A has an IQR of 13.75 s and B has 8 s. Which has a tighter middle half?~යන්ත්‍ර දෙකේම මධ්‍යස්ථය 22.5 s යි. A හි IQR අගය 13.75 s හා B හි 8 s යි. මැද අඩෙහි විසිරීම අඩු කුමන යන්ත්‍රයේද?',
          ['A', 'B', 'Equal~සමානයි'],
          1,
          'B has the narrower middle half because 8 is less than 13.75. Equal medians tell us where the centres are. They do not fix the spread.~8 අගය 13.75 ට අඩු නිසා B හි මැද අඩෙහි විසිරීම අඩුයි. සමාන මධ්‍යස්ථයන්ගෙන් මැද අගය දැනගත හැකි වුවත් විසිරීම තීරණය කළ නොහැක.',
        ),
      ],
      [0, 2, 3],
    ),
  };
}
