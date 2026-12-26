import { best, canPlay, tool } from './workshop.js';
import { campusPosition } from './island.js';

const reading = (prompt, target, unit, hint, reason) => ({
  kind: 'reading',
  prompt,
  target,
  unit,
  hint,
  reason,
});

// Each round borrows one instrument setting, then asks the learner to apply it to a new situation.
const rounds = [
  [
    'construction',
    9,
    0,
    'Tile the welcome desk',
    'පිළිගැනීමේ කවුන්ටරයට උළු අල්ලමු',
    reading(
      'The next row has five 300 mm tiles with the same joints and no gaps at the ends. How wide is it? / ඊළඟ පේළියේ මි.මී. 300 බැගින් වූ උළු කැට පහක් ඇත. සන්ධි පළල පෙර පරිදියි. දෙකෙළවර හිඩැස් නැති විට මුළු පළල කීයද?',
      1508,
      'mm',
      'Count only the joints between tiles. / උළු කැට අතර ඇති සන්ධි පමණක් ගණන් කරන්න.',
      'Five tiles have four internal joints. Add the widths of the tiles and the joints to get 5 × 300 + 4 × 2 = 1,508 mm. / උළු කැට පහක් අතර සන්ධි හතරකි. උළු සහ සන්ධිවල පළල එකතු කළ විට 5 × 300 + 4 × 2 = 1,508 mm වේ.',
    ),
  ],
  [
    'automobile',
    12,
    1,
    'Check the shuttle belt',
    'බස් රථයේ පටිය පරීක්ෂා කරමු',
    reading(
      'A second belt on the simulator deflects 11.5 mm. How far above the upper limit of the 8–10 mm band is that? / දෙවැනි පටියේ අපගමනය 11.5 mm යි. එය 8–10 mm පරාසයේ ඉහළ සීමාවට වඩා කොපමණ වැඩිද?',
      1.5,
      'mm',
      'Use the upper edge of the band. / පරාසයේ ඉහළ කෙළවර ගන්න.',
      'The upper limit is 10 mm. Subtract it from the new reading to get 11.5 − 10 = 1.5 mm. / ඉහළ සීමාව 10 mm යි. නව අගයෙන් එය අඩු කළ විට 11.5 − 10 = 1.5 mm යි.',
    ),
  ],
  [
    'dc',
    18,
    1,
    'Light the welcome sign',
    'පිළිගැනීමේ පුවරුව දල්වමු',
    reading(
      'The sign has four parallel LED branches, each drawing 10 mA. What total current does the supply deliver? / පුවරුවේ සමාන්තර LED ශාඛා හතරක් ඇත. එකකට 10 mA බැගින් ලැබේ නම් සැපයුමේ මුළු ධාරාව කීයද?',
      40,
      'mA',
      'Add the branch currents. / ශාඛාවල ධාරා එකතු කරන්න.',
      'Current splits at the junction. Four branches drawing 10 mA each need 4 × 10 = 40 mA in total. / සන්ධියේදී ධාරාව බෙදේ. එක් ශාඛාවකට 10 mA බැගින් ශාඛා හතරට 4 × 10 = 40 mA අවශ්‍යයි.',
    ),
  ],
  [
    'ac',
    21,
    2,
    'Tune the audio booth',
    'ශ්‍රව්‍ය කුටිය සකසමු',
    reading(
      'How many full cycles of this signal fit in a quarter of a second? / තත්පර කාලකදී මෙම සංඥාවේ සම්පූර්ණ චක්‍ර කීයක් ඇති වේද?',
      250,
      '×',
      'Convert the time to milliseconds. / කාලය මිලිතත්පරවලට හරවන්න.',
      'A quarter second is 250 ms. Each cycle lasts 1 ms, so 250 ÷ 1 = 250 cycles. / තත්පර කාලක් 250 ms යි. එක් චක්‍රයකට 1 ms ගතවන නිසා චක්‍ර ගණන 250 ÷ 1 = 250 යි.',
    ),
  ],
  [
    'installation',
    29,
    0,
    'Test the stair lights',
    'පඩිපෙළේ පහන් පරීක්ෂා කරමු',
    tool(
      'A stays at 1. What should the visitor upstairs do to turn the lamp back on? / A හි අගය 1 ලෙසම තබමු. ඉහළ මහලේ අමුත්තා පහන යළි දැල්වීමට කළ යුත්තේ කුමක්ද?',
      'Set B to 1 / B අගය 1 කරන්න|Keep B at 0 / B අගය 0 ලෙස තබන්න|Toggle B twice / B දෙවරක් මාරු කරන්න',
      'Compare the two switch positions. / ස්විච දෙකේ පිහිටීම් සසඳන්න.',
      'The lamp lights when both switches select the same path. Moving B once gives A = 1 and B = 1. Moving it twice returns it to 0. / ස්විච දෙකම එකම මඟ තෝරන විට පහන දැල්වේ. B එක් වරක් මාරු කළ විට A = 1 හා B = 1 වේ. දෙවරක් මාරු කළොත් එය යළි 0 වේ.',
    ),
  ],
  [
    'manufacturing',
    70,
    0,
    'Drive the rotating display',
    'කැරකෙන ප්‍රදර්ශකය ධාවනය කරමු',
    reading(
      'The 12-tooth driver turns a 36-tooth display gear. At the speed you set, how many turns will the display make in two minutes? / දැති 12 රෝදය දැති 36 ප්‍රදර්ශක රෝදය කරකවයි. ඔබ සැකසූ වේගයෙන් මිනිත්තු දෙකකදී ප්‍රදර්ශකය වට කීයක් කැරකේද?',
      80,
      '×',
      'Find the output rpm first. / මුලින් ප්‍රතිදාන වේගය rpm වලින් සොයන්න.',
      'Three driver turns give one display turn. The display runs at 120 ÷ 3 = 40 rpm and makes 40 × 2 = 80 turns. / ධාවකයේ වට තුනකට ප්‍රදර්ශකය වටයක් කැරකේ. වේගය 120 ÷ 3 = 40 rpm යි. වට ගණන 40 × 2 = 80 යි.',
    ),
  ],
  [
    'machines',
    42,
    0,
    'Power the model railway',
    'ආදර්ශ දුම්රියට බලය සපයමු',
    reading(
      'The same ideal 4∶1 transformer now receives 20 V AC. What output voltage would the model railway get? / එම පරිපූර්ණ 4∶1 පරිණාමකයට දැන් 20 V AC ලැබේ. ආදර්ශ දුම්රියට ලැබෙන වෝල්ටීයතාව කීයද?',
      5,
      'V',
      'The turns ratio stays the same. / වට අනුපාතය වෙනස් නොවේ.',
      'The secondary has a quarter of the primary turns. Its voltage is 20 × 1 ÷ 4 = 5 V. / ද්විතීයිකයේ වට ගණන ප්‍රාථමිකයේ වට ගණනින් හතරෙන් එකකි. එහි වෝල්ටීයතාව 20 × 1 ÷ 4 = 5 V යි.',
    ),
  ],
  [
    'analogue',
    49,
    2,
    'Calibrate the light sensor',
    'ආලෝක සංවේදකය සකසමු',
    reading(
      'A second sensor must rise strictly above 5.8 V. With 0.1 V steps, what is its first triggering voltage? / දෙවැනි සංවේදකයේ අගය 5.8 V ඉක්මවිය යුතුයි. 0.1 V බැගින් වැඩි කළොත් ප්‍රථම වරට ක්‍රියාත්මක වන වෝල්ටීයතාව කීයද?',
      5.9,
      'V',
      'Equality does not trigger this model. / සමාන වූ විට මෙය ක්‍රියාත්මක නොවේ.',
      'At 5.8 V the two values are equal. One more step gives 5.8 + 0.1 = 5.9 V. / 5.8 V දී අගයන් දෙක සමානයි. තවත් පියවරකින් 5.8 + 0.1 = 5.9 V ලැබේ.',
    ),
  ],
  [
    'digital',
    51,
    0,
    'Check the door alarm',
    'දොරේ අනතුරු ඇඟවීම පරීක්ෂා කරමු',
    tool(
      'Now imagine only C is open. X combines A and B with OR. Y combines X and C with OR. What are the outputs? / දැන් C පමණක් විවෘත යැයි සිතන්න. X යනු A හා B හි OR ප්‍රතිදානයයි. Y යනු X හා C හි OR ප්‍රතිදානයයි. ප්‍රතිදාන මොනවාද?',
      'X = 0, Y = 1|X = 1, Y = 1|X = 0, Y = 0',
      'Trace the gates in order. / ද්වාර අනුපිළිවෙළට බලන්න.',
      'A and B are closed, so X = 0 OR 0 = 0. Door C is open, so Y = 0 OR 1 = 1 and the alarm sounds. / A හා B වසා ඇති නිසා X = 0 OR 0 = 0 යි. C විවෘත නිසා Y = 0 OR 1 = 1 වී අනතුරු ඇඟවීම නාද වේ.',
    ),
  ],
  [
    'fluid',
    71,
    1,
    'Lift the exhibit',
    'ප්‍රදර්ශන භාණ්ඩය ඔසවමු',
    reading(
      'On an ideal lift the output piston has four times the input area. How far will it rise for a 32 mm input stroke? / පරිපූර්ණ එසවුමක ප්‍රතිදාන පිස්ටනයේ වර්ගඵලය ආදාන පිස්ටනයේ වර්ගඵලය මෙන් හතර ගුණයකි. ආදානය 32 mm ගමන් කළොත් ප්‍රතිදානය කොපමණ ඉහළ යයිද?',
      8,
      'mm',
      'Compare the volumes displaced by both pistons. / පිස්ටන දෙකෙන් විස්ථාපනය වන පරිමා සසඳන්න.',
      'Both pistons displace the same volume. Four times the area means a quarter of the travel, so 32 ÷ 4 = 8 mm. / පිස්ටන දෙකම සමාන පරිමාවක් විස්ථාපනය කරයි. වර්ගඵලය හතර ගුණයක් නිසා ගමන් දුර 32 ÷ 4 = 8 mm යි.',
    ),
  ],
  [
    'survey',
    59,
    0,
    'Map the entrance',
    'පිවිසුම සිතියම්ගත කරමු',
    reading(
      'Draw the distance from A to the tape foot on a 1∶400 plan. How many millimetres long is that line? / A සිට පටියේ පාදය දක්වා දුර 1∶400 පරිමාණයේ සැලැස්මක ඇඳීමට මිලිමීටර කීයක් අවශ්‍යද?',
      30,
      'mm',
      'Convert the ground distance to millimetres first. / මුලින් බිමේ දුර මිලිමීටරවලට හරවන්න.',
      'The foot is 12 m from A, or 12,000 mm. Every 400 mm on the ground takes 1 mm on the plan, so 12,000 ÷ 400 = 30 mm. / A සිට දුර 12 m හෙවත් 12,000 mm යි. බිමේ 400 mm සැලැස්මේ 1 mm නිසා 12,000 ÷ 400 = 30 mm යි.',
    ),
  ],
  [
    'water',
    65,
    5,
    'Fill the water bottles',
    'වතුර බෝතල් පුරවමු',
    reading(
      'The tap delivers 6 litres per minute. With no spills or pauses, how many seconds will it take to fill eight half-litre bottles? / කරාමයෙන් මිනිත්තුවකට ලීටර 6 ක් ගලා යයි. ජලය අපතේ නොයවා එක දිගට ලීටර භාගයේ බෝතල් අටක් පිරවීමට තත්පර කීයක් ගත වේද?',
      40,
      's',
      'Find the total volume and the flow per second. / මුළු පරිමාව සහ තත්පරයකදී ගලා යන පරිමාව සොයන්න.',
      'Eight bottles take 8 × 0.5 = 4 L. The tap delivers 6 ÷ 60 = 0.1 L each second. Filling takes 4 ÷ 0.1 = 40 seconds. / බෝතල් අටට 8 × 0.5 = 4 L අවශ්‍යයි. තත්පරයකට 6 ÷ 60 = 0.1 L ලැබේ. කාලය තත්පර 4 ÷ 0.1 = 40 යි.',
    ),
  ],
];

export function openDay(workshops, t) {
  const builds = rounds.map(([slug, id, pose, title, si, follow]) => {
    const source = workshops[slug].builds.find((j) => j.id === id);
    return {
      ...source,
      slug,
      pose,
      source,
      key: 'open-day-' + slug,
      title,
      si,
      actions: [source.actions[pose], follow],
    };
  });
  const label = t('Open Day Challenge', 'විවෘත දින අභියෝගය');
  return {
    builds,
    label,
    play: label,
    icon: '<svg width="27" height="26" viewBox="0 0 28 28" aria-hidden="true"><path fill="none" stroke="#ffc048" stroke-width="2.5" d="M8 6H2Q2 14 10 14M20 6h6q0 8-8 8M14 16v8M8 25h12"/><path fill="#ffcd58" d="M6 2h16v6q0 10-8 11Q6 18 6 8Z"/><path fill="#81512b" d="m14 5 1.4 3 3.3.4-2.4 2.3.6 3.3-2.9-1.6-2.9 1.6.6-3.3-2.4-2.3 3.3-.4Z"/></svg>',
    result: (score) =>
      score === builds.length * 3
        ? t(
            'Perfect score! You earned all 36 stars across the campus.',
            'නියමයි! ඔබ පරිශ්‍රයේ තරු 36 ම දිනා ගත්තා.',
          )
        : t(
            `You earned ${score} of 36 stars. Replay a district to improve your score. Your best result always counts.`,
            `ඔබ තරු 36 න් ${score} ක් ලබා ගත්තා. වැඩි තරු සඳහා නැවත ක්‍රීඩා කරන්න. හොඳම ලකුණු සුරැකේ.`,
          ),
    subject: t('12 districts · 24 steps', 'අංශ 12 · පියවර 24'),
    headline: t('Get ready for visitors.', 'අමුත්තන් පිළිගන්න සූදානම් වෙමු.'),
    intro: t(
      'Set up each exhibit, then solve a problem using what you just learned. Finish both steps without a mistake to earn three stars.',
      'එක් එක් ප්‍රදර්ශනය සකසා ඉගෙනගත් දේ යොදා ගැටලුවක් විසඳන්න. පියවර දෙකම නිවැරදිව නිම කර තරු තුනක් ලබාගන්න.',
    ),
  };
}

export function openDayMap(builds, learner, t) {
  return `<div class="odMap"><img src="et/map.webp?v=studio3" alt="">${builds
    .map((job, i) => {
      const [x, y] = campusPosition(job.zone);
      const ready = best(learner, job);
      const label = i + 1 + ' · ' + t(job.title, job.si) + (ready ? ' · ★ ' + ready + '/3' : '');
      return `<button data-build="${i}" style="left:${x}%;top:${y}%" title="${label}" aria-label="${label}" ${ready ? 'class="odDone"' : canPlay(learner, builds, i) ? 'aria-current="step"' : 'disabled'}>${ready ? '✓' : i + 1}</button>`;
    })
    .join('')}</div>`;
}
