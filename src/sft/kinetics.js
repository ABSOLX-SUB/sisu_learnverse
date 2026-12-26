import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'tabletRace',
    name: 'Race two fizzing tablets~පෙති දෙකෙන් පළමුව අවසන් වන්නේ කුමක්ද?',
    check: {
      prompt:
        'Which change would spoil a fair test of surface area?~පෘෂ්ඨ වර්ගඵලයේ බලපෑම සසඳන විට පරීක්ෂණය අසාධාරණ වන්නේ කුමන වෙනසින්ද?',
      options: [
        'Warming just one cup~එක් කෝප්පයක් පමණක් උණු කිරීම',
        'Using equal water volumes~සමාන ජල පරිමා භාවිතය',
        'Timing both from the start~දෙකම ඇරඹූ මොහොතේ සිට කාලය මැනීම',
      ],
      reason:
        'Temperature also affects the rate. If it changes along with surface area, you cannot tell which change caused the difference.~උෂ්ණත්වයත් ශීඝ්‍රතාවට බලපායි. පෘෂ්ඨ වර්ගඵලය සමඟ එයත් වෙනස් කළහොත් වෙනසට හේතුව වෙන් කර හඳුනාගත නොහැකියි.',
    },
  },
  {
    id: 'gasSyringe',
    name: 'Read the gas syringe~වායු සිරින්ජයේ පාඨාංක කියවමු',
    check: {
      prompt:
        'A loose connection lets some gas escape before it reaches the syringe. What happens to the measured rate of gas production?~බුරුල් සම්බන්ධයක් නිසා සිරින්ජයට එන්නට පෙර වායුවෙන් කොටසක් පිටවේ. වායු නිපදවීමේ මනින ලද ශීඝ්‍රතාවට කුමක් වේද?',
      options: [
        'It is too low~සැබෑ අගයට වඩා අඩුයි',
        'It is too high~සැබෑ අගයට වඩා වැඩියි',
        'It is unchanged~වෙනස් නොවේ',
      ],
      reason:
        'The syringe records only the gas it collects. Losing gas makes the measured volume change too small for the same time interval.~සිරින්ජයෙන් මනින්නේ එයට ලැබෙන වායුව පමණයි. වායුව පිට වූ විට එකම කාලය තුළ මනින පරිමා වෙනස අඩු වේ.',
    },
  },
  {
    id: 'energyBarrier',
    name: 'Lower the energy barrier~ශක්ති බාධකය අඩු කරමු',
    check: {
      prompt:
        'A reaction has several steps. Which step can limit the overall rate?~පියවර කිහිපයක් ඇති ප්‍රතික්‍රියාවක සමස්ත ශීඝ්‍රතාව සීමා කළ හැක්කේ කුමන පියවරටද?',
      options: [
        'A slow step~මන්දගාමී පියවරකට',
        'Always the first step~සැමවිටම මුල් පියවරට',
        'Always the fastest step~සැමවිටම වේගවත්ම පියවරට',
      ],
      reason:
        'A slow step can hold up the formation of products even when other steps are fast.~අනෙක් පියවර වේගවත් වුවත් මන්දගාමී පියවරක් නිසා ඵල සෑදීම ප්‍රමාද විය හැකියි.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 12,
  zone: 0,
  page: i === 2 ? 40 : 39,
  code: ['36A', '36B', '37'][i],
  topic: i === 2 ? '12.2' : '12.1',
}));

export function kineticsCourse(t) {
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
    tabletRace: lab(
      0,
      'A holds a whole tablet. B holds the same mass in pieces. Both start together in equal volumes of water at the same temperature. Times and gas volumes are simulated.~A හි සම්පූර්ණ පෙත්තකි. B හි එම ස්කන්ධයේම පෙත්තක් කැබලි කර ඇත. එකම උෂ්ණත්වයේ සමාන ජල පරිමාවල දෙකම එකවර අරඹමු. කාල හා වායු පරිමා ආදර්ශ අගයන්ය.',
      [
        pick(
          'Whole or broken?~සම්පූර්ණ ද, කැබලි ද?',
          'Why does B fizz faster at the start?~මුලදී B හි වඩා වේගයෙන් බුබුළු පිටවන්නේ ඇයි?',
          [
            'More surface touches the water~වැඩි පෘෂ්ඨයක් ජලය හා ගැටේ',
            'B contains more tablet material~B හි පෙති ද්‍රව්‍ය වැඩියි',
            'B starts hotter~B හි මුල් උෂ්ණත්වය වැඩියි',
          ],
          0,
          'Breaking the tablet exposes new surfaces. Water reaches more of the material at once, so more gas forms each second at first.~පෙත්ත කැඩූ විට නව පෘෂ්ඨ විවෘත වේ. එකවර වැඩි ද්‍රව්‍ය ප්‍රමාණයක් ජලයට නිරාවරණය වන නිසා මුලදී තත්පරයකට වැඩි වායු පරිමාවක් සෑදේ.',
        ),
        set(
          'Stop the clock~කාලය නවතමු',
          'Move the timer to the first second when B has produced all 60 mL. Check whether A is still fizzing.~B හි වායු 60 mL ම සෑදුණු මුල්ම තත්පරයට කාලය සකසන්න. A හි තවමත් බුබුළු පිටවේ දැයි බලන්න.',
          0,
          40,
          1,
          8,
          's',
          20,
          'B reaches 60 mL at 20 s. A has produced 45 mL and still has some tablet left.~තත්පර 20 දී B හි 60 mL සෑදී අවසන්. A හි 45 mL සෑදී ඇති අතර පෙත්තෙන් කොටසක් තවමත් ඉතිරියි.',
        ),
        pick(
          'After 30 seconds~තත්පර 30 කට පසු',
          'At 30 s, which cup is still producing gas?~තත්පර 30 දී තවමත් වායුව නිපදවන්නේ කුමන කෝප්පයේද?',
          ['B only~B පමණයි', 'A only~A පමණයි', 'Both~දෙකම'],
          1,
          'B finished at 20 s. The whole tablet in A reacts more slowly and finishes at 40 s.~B තත්පර 20 දී අවසන් විය. A හි සම්පූර්ණ පෙත්ත වඩා සෙමින් ප්‍රතික්‍රියා කර තත්පර 40 දී අවසන් වේ.',
        ),
        pick(
          'Final volume~අවසන් පරිමාව',
          'After both tablets finish reacting, how do the total gas volumes compare?~පෙති දෙකම ප්‍රතික්‍රියා කර අවසන් වූ විට මුළු වායු පරිමා සසඳන්න.',
          [
            'B makes twice as much~B දෙගුණයක් නිපදවයි',
            'A makes more~A වැඩියෙන් නිපදවයි',
            'Both reach 60 mL~දෙකම 60 mL වේ',
          ],
          2,
          'Both contain the same amount of reactant. Breaking the tablet changes how quickly the gas forms. Both give 60 mL on completion.~දෙකේම ප්‍රතික්‍රියක ප්‍රමාණය සමානයි. පෙත්ත කැඩීමෙන් වායුව සෑදෙන වේගය වෙනස් වේ. අවසානයේ දෙකෙන්ම 60 mL බැගින් ලැබේ.',
        ),
        pick(
          'Compare rates~ශීඝ්‍රතා සසඳමු',
          'Compare the average rates over each tablet’s own reaction time. How many times as fast is B as A?~එක් එක් පෙත්තේ ප්‍රතික්‍රියා කාලය සඳහා සාමාන්‍ය ශීඝ්‍රතා සසඳන්න. B හි ශීඝ්‍රතාව A මෙන් කී ගුණයක්ද?',
          ['Two times~දෙගුණයක්', 'Four times~සිව් ගුණයක්', 'The same~සමානයි'],
          0,
          'A averages 60 ÷ 40 = 1.5 mL/s. B averages 60 ÷ 20 = 3 mL/s. The ratio is 3 ÷ 1.5 = 2.~A සඳහා 60 ÷ 40 = 1.5 mL/s යි. B සඳහා 60 ÷ 20 = 3 mL/s යි. අනුපාතය 3 ÷ 1.5 = 2 යි.',
        ),
      ],
      [0, 1, 3],
    ),
    gasSyringe: lab(
      1,
      'A fresh experiment gives 0, 30 and 45 mL at 0, 10 and 20 seconds. Watch the piston and graph move together. Straight lines connect the three readings.~වෙනත් පරීක්ෂණයක තත්පර 0, 10 හා 20 දී පිළිවෙළින් 0, 30 හා 45 mL ලැබේ. පිස්ටනය හා ප්‍රස්තාරය එකවර වෙනස් වන අයුරු බලන්න. පාඨාංක තුන සරල රේඛාවලින් යා කර ඇත.',
      [
        set(
          'Catch the reading~පාඨාංකය සොයමු',
          'Stop the timer when the piston first reaches 30 mL.~පිස්ටනය පළමුව 30 mL සලකුණට පැමිණෙන විට කාලය නවතන්න.',
          0,
          20,
          1,
          4,
          's',
          10,
          'Gas entering the syringe pushes the piston out. At 10 s the piston reads 30 mL, the middle point on the graph.~සිරින්ජයට ලැබෙන වායුව පිස්ටනය පිටතට තල්ලු කරයි. තත්පර 10 දී පාඨාංකය 30 mL යි. ඒ ප්‍රස්තාරයේ මැද ලක්ෂ්‍යයයි.',
        ),
        pick(
          'First interval~මුල් කාල පරාසය',
          'From 0 to 10 s the volume rises from 0 to 30 mL. Find the average rate ΔV/Δt.~තත්පර 0 සිට 10 දක්වා පරිමාව 0 සිට 30 mL දක්වා වැඩි වේ. සාමාන්‍ය ශීඝ්‍රතාව ΔV/Δt සොයන්න.',
          ['30 mL/s', '3 mL/s', '0.33 mL/s'],
          1,
          'Divide the rise by the elapsed time. (30 − 0) ÷ (10 − 0) = 3 mL/s. A steeper line means a higher rate.~පරිමා වැඩිවීම ගත වූ කාලයෙන් බෙදන්න. (30 − 0) ÷ (10 − 0) = 3 mL/s යි. බෑවුම වැඩි විට ශීඝ්‍රතාව වැඩියි.',
        ),
        pick(
          'Second interval~දෙවන කාල පරාසය',
          'At 20 s the total is 45 mL. How much gas formed between 10 and 20 s?~තත්පර 20 දී මුළු පරිමාව 45 mL යි. තත්පර 10 හා 20 අතර සෑදුණු වායු පරිමාව කීයද?',
          ['45 mL', '30 mL', '15 mL'],
          2,
          'The first 30 mL was already in the syringe. Only 45 − 30 = 15 mL was added in the next 10 s.~මුල් 30 mL ඒ වන විටත් සිරින්ජයේ තිබුණි. ඊළඟ තත්පර 10 තුළ එකතු වූයේ 45 − 30 = 15 mL පමණයි.',
        ),
        set(
          'Match the slope~බෑවුම ගළපමු',
          'Adjust the trial rate so the dashed line reaches the second interval’s endpoint. Start at 30 mL and gain 15 mL in 10 s.~කඩ ඉර දෙවන කාල පරාසයේ අවසාන ලක්ෂ්‍යයට යන සේ ශීඝ්‍රතාව සකසන්න. 30 mL න් පටන් ගෙන තත්පර 10 කදී 15 mL එකතු කරන්න.',
          0,
          3,
          0.25,
          2.5,
          'mL/s',
          1.5,
          '15 ÷ 10 = 1.5 mL/s. The second slope is half as steep as the first even though the total volume is larger.~15 ÷ 10 = 1.5 mL/s යි. මුළු පරිමාව වැඩි වුවත් දෙවන බෑවුම මුල් බෑවුමෙන් අඩකි.',
        ),
        pick(
          'Whole run~මුළු කාලය',
          'Which average describes all 20 seconds?~මුළු තත්පර 20 සඳහා සාමාන්‍ය ශීඝ්‍රතාව කීයද?',
          ['2.25 mL/s', '4.5 mL/s', '1.5 mL/s'],
          0,
          'Use the first and last readings for the full run. (45 − 0) ÷ 20 = 2.25 mL/s.~මුළු කාලයට මුල් හා අවසන් පාඨාංක ගන්න. (45 − 0) ÷ 20 = 2.25 mL/s යි.',
        ),
      ],
      [0, 2, 3],
    ),
    energyBarrier: lab(
      2,
      'Follow two paths from reactants at 40 to products at 10 kJ/mol. A is uncatalysed. B uses a catalyst. Height represents energy and the horizontal axis shows reaction progress.~40 kJ/mol හි ප්‍රතික්‍රියකවල සිට 10 kJ/mol හි ඵල දක්වා මාර්ග දෙක බලන්න. A සඳහා උත්ප්‍රේරකයක් නැත. B සඳහා උත්ප්‍රේරකයක් ඇත. උසින් ශක්තියත් තිරස් අක්ෂයෙන් ප්‍රතික්‍රියාවේ ප්‍රගතියත් දැක්වේ.',
      [
        pick(
          'Read the peaks~මුදුන් කියවමු',
          'Which path has the lower peak?~පහළ මුදුන ඇත්තේ කුමන මාර්ගයේද?',
          ['A · 110 kJ/mol', 'B · 80 kJ/mol', 'Equal peaks~මුදුන් සමානයි'],
          1,
          'The catalyst provides another route. Its peak is 80 kJ/mol compared with 110 kJ/mol for path A.~උත්ප්‍රේරකය වෙනත් මාර්ගයක් සපයයි. එහි මුදුන 80 kJ/mol වන අතර A මාර්ගයේ මුදුන 110 kJ/mol වේ.',
        ),
        set(
          'Activation energy~සක්‍රියන ශක්තිය',
          'Set the peak of A so that its activation energy is 70 kJ/mol. The reactants start at 40 kJ/mol.~ප්‍රතික්‍රියක 40 kJ/mol න් ඇරඹේ. සක්‍රියන ශක්තිය 70 kJ/mol වන සේ A හි මුදුන සකසන්න.',
          80,
          130,
          5,
          90,
          'kJ/mol',
          110,
          'Activation energy is the climb from the reactants to the peak. For A, 110 − 40 = 70 kJ/mol.~සක්‍රියන ශක්තිය යනු ප්‍රතික්‍රියක මට්ටමේ සිට මුදුන දක්වා ශක්ති වෙනසයි. A සඳහා 110 − 40 = 70 kJ/mol යි.',
        ),
        set(
          'Catalysed path~උත්ප්‍රේරිත මාර්ගය',
          'Set B’s peak to give an activation energy of 40 kJ/mol from the same starting level.~එම මුල් මට්ටමේ සිට සක්‍රියන ශක්තිය 40 kJ/mol වන සේ B හි මුදුන සකසන්න.',
          50,
          105,
          5,
          100,
          'kJ/mol',
          80,
          'For B, 80 − 40 = 40 kJ/mol. The barrier drops by 30 kJ/mol. Both paths still end at 10 kJ/mol.~B සඳහා 80 − 40 = 40 kJ/mol යි. බාධකය 30 kJ/mol කින් අඩු වේ. මාර්ග දෙකම තවමත් 10 kJ/mol න් අවසන් වේ.',
        ),
        pick(
          'Energy change~ශක්ති වෙනස',
          'For path B, find ΔH using the energy of the products minus that of the reactants.~ඵලවල ශක්තියෙන් ප්‍රතික්‍රියකවල ශක්තිය අඩු කර B සඳහා ΔH සොයන්න.',
          ['+30 kJ/mol', '−70 kJ/mol', '−30 kJ/mol'],
          2,
          'ΔH = 10 − 40 = −30 kJ/mol for both paths. The catalyst changes the peak while the start and end stay fixed.~මාර්ග දෙකේම ΔH = 10 − 40 = −30 kJ/mol යි. උත්ප්‍රේරකය මුදුන වෙනස් කළත් ආරම්භය හා අවසානය වෙනස් නොවේ.',
        ),
        pick(
          'Collision energy~ගැටුම් ශක්තිය',
          'Assume the orientation is correct. A collision supplies 50 kJ/mol above the starting level. Which barrier can it clear?~දිශානතිය නිවැරදි යැයි ගන්න. ගැටුමකදී මුල් මට්ටමට ඉහළින් 50 kJ/mol ලැබේ. එයට පසු කළ හැකි බාධකය කුමක්ද?',
          ['B only~B පමණයි', 'A only~A පමණයි', 'Both~දෙකම'],
          0,
          '50 is above B’s barrier of 40 but below A’s 70 kJ/mol. With the lower barrier more collisions can lead to reaction.~50 යනු B හි 40 ට වැඩි නමුත් A හි 70 kJ/mol ට අඩු අගයකි. බාධකය අඩු විට වැඩි ගැටුම් ගණනකින් ප්‍රතික්‍රියාව සිදු විය හැකියි.',
        ),
      ],
      [0, 2, 4],
    ),
  };
}
