const tip = (selector, title, body, screen) => ({ selector, title, body, screen });

const hint = (t) =>
  tip(
    '.cyHint',
    t('Need a clue?', 'ඉඟියක් අවශ්‍යද?'),
    t(
      'Open Hint to see what to look for in this step. Your score stays the same.',
      'මේ පියවරට උදව්වක් ගන්න ඉඟියක් විවෘත කරන්න. ලකුණු අඩු වන්නේ නැහැ.',
    ),
  );

const check = (t) =>
  tip(
    '[data-check]',
    t('Check your work', 'පිළිතුර පරීක්ෂා කරන්න'),
    t(
      'Check the setting to move on. If it needs a change, read the explanation, adjust it and check again.',
      'ඉදිරියට යාමට අගය පරීක්ෂා කරන්න. වැරදි නම් පැහැදිලි කිරීම කියවා නිවැරදි කර නැවත පරීක්ෂා කරන්න.',
    ),
  );

const progress = (t) =>
  tip(
    '.cyTrack',
    t('Unlock the next job', 'ඊළඟ කාර්යය විවෘත කරගන්න'),
    t(
      'Each segment is one step. Finish every step to unlock the next job. A mistake-free run earns three stars. Replay to improve your best score.',
      'එක් කොටසක් එක් පියවරකි. සියලු පියවර නිම කළ විට ඊළඟ කාර්යය විවෘත වේ. වැරදි නැතිව කළොත් තරු තුනක් ලැබේ. නැවත උත්සාහ කර ලකුණු වැඩි කරගන්න.',
    ),
  );

export function campusTour(t) {
  return [
    tip(
      '.etFilters',
      t('Choose a practical', 'ප්‍රායෝගික කාර්යයක් තෝරන්න'),
      t(
        'Workshops are hands-on games. Use Districts to browse by topic, Skills for extra practice and Mock exam for exam questions.',
        'වැඩමුළුවල ක්‍රීඩා මඟින් පුහුණු වන්න. මාතෘකා සඳහා අංශ, වැඩි පුහුණුවට පුහුණුව සහ විභාග ප්‍රශ්න සඳහා විභාගය තෝරන්න.',
      ),
    ),
    tip(
      '.cyLaunch',
      t('Try Construction', 'ඉදිකිරීම් අත්හදා බලමු'),
      t(
        'Choose a workshop here or tap its number on the map. We’ll open Construction and practise measuring damp sand. This tour won’t change your score.',
        'මෙහි වැඩමුළුවක් හෝ සිතියමේ එහි අංකය තෝරන්න. අපි ඉදිකිරීම් වැඩමුළුවේ තෙත් වැලි මනිමු. මෙයින් ඔබේ ලකුණු වෙනස් නොවේ.',
      ),
    ),
    tip(
      '.cyList [data-build="0"]',
      t('Start with the first job', 'පළමු කාර්යයෙන් අරඹන්න'),
      t(
        'Choose any unlocked job. We’ll use the first one to see why damp sand takes up more space.',
        'විවෘත කර ඇති කාර්යයක් තෝරන්න. තෙත් වැලි වැඩි ඉඩක් ගන්නේ ඇයිදැයි බලන්න අපි පළමු කාර්යය ගනිමු.',
      ),
      'menu',
    ),
    tip(
      '.thReader .thViews',
      t('Compare the model', 'ආකෘතිය සසඳන්න'),
      t(
        'Switch between the views to compare the sample before and after the experiment. The example shows how to use the readings.',
        'පරීක්ෂණයට පෙර සහ පසු නියැදිය සසඳන්න දසුන් මාරු කරන්න. පාඨාංක භාවිත කරන අයුරු උදාහරණයෙන් බලන්න.',
      ),
      'lesson',
    ),
    tip(
      '.thReader [data-go]',
      t('Start the practical', 'ප්‍රායෝගික පුහුණුව අරඹන්න'),
      t(
        'This opens the workbench. You can return to the lesson at any step without losing your place.',
        'මෙයින් වැඩ මේසය විවෘත වේ. ඕනෑම පියවරකදී නැවත පාඩමට ගොස් එම පියවරටම එන්න පුළුවන්.',
      ),
      'lesson',
    ),
    tip(
      '.cyTask > p',
      t('Read the task', 'කාර්යය කියවන්න'),
      t(
        'The sample on the left is 120 mL. Your first task is to match that volume in the other cylinder.',
        'වම්පස නියැදිය 120 mL යි. අනෙක් සිලින්ඩරයේ වැලි පරිමාව එයට සමාන කිරීම පළමු කාර්යයයි.',
      ),
      'bench',
    ),
    tip(
      '.cyMeasure',
      t('Adjust the reading', 'පාඨාංකය සකසන්න'),
      t(
        'Move the slider or use + and − to change the volume by 5 mL at a time. Watch the sand level move.',
        'ස්ලයිඩරය හෝ + හා − යොදා වරකට 5 mL බැගින් පරිමාව වෙනස් කරන්න. වැලි මට්ටම බලන්න.',
      ),
      'bench',
    ),
    ...[check(t), hint(t), progress(t)].map((step) => ({ ...step, screen: 'bench' })),
  ];
}

export function workshopTour(t, { lesson, menu, challenge, kind, won }) {
  if (lesson)
    return [
      tip(
        '.thReader select',
        t('Pick a lesson', 'පාඩමක් තෝරන්න'),
        t(
          'Choose a topic here or use the arrows below the example to move between lessons.',
          'මාතෘකාවක් මෙතැනින් තෝරන්න. නැතිනම් උදාහරණයට පහළ ඊතල භාවිත කරන්න.',
        ),
      ),
      tip(
        '.thReader .thViews',
        t('Explore the model', 'ආකෘතිය බලන්න'),
        t(
          'Change the view, then compare the model with the explanation and example.',
          'දසුන වෙනස් කර පැහැදිලි කිරීම හා උදාහරණය සමඟ සසඳන්න.',
        ),
      ),
      tip(
        '.thReader .thTimeline',
        t('Watch it work', 'ක්‍රියා කරන හැටි බලන්න'),
        t(
          'Play or pause the demonstration. Drag the slider to see a particular moment, or choose a step below.',
          'ආදර්ශනය ධාවනය කරන්න හෝ නවත්වන්න. අවශ්‍ය මොහොතට යාමට සරකය අදින්න හෝ පහත පියවරක් තෝරන්න.',
        ),
      ),
      tip(
        '.thReader [data-go]',
        t('Go to the practical', 'පුහුණුවට යන්න'),
        t(
          'Use this button to start the task or return to the step you were working on.',
          'කාර්යය අරඹන්න හෝ පෙර පියවරට යළි යන්න මෙය ඔබන්න.',
        ),
      ),
    ];
  if (menu)
    return [
      tip(
        '.cyList button[aria-current], .cyList:not(:has([aria-current])) [data-build]:enabled',
        t('Choose a job', 'කාර්යයක් තෝරන්න'),
        t(
          'Locked jobs open in order. You can replay completed jobs to earn more stars.',
          'කාර්යයන් අනුපිළිවෙළට විවෘත වේ. වැඩි තරු සඳහා නිම කළ කාර්යයක් යළි කරන්න.',
        ),
      ),
      tip(
        '.cyScore',
        t('Track your stars', 'තරු ගණන බලන්න'),
        t(
          'The first count shows completed jobs. The stars show your best results across these jobs.',
          'මුල් අගය නිම කළ කාර්ය ගණනයි. තරු මඟින් ඔබේ හොඳම ලකුණු පෙන්වයි.',
        ),
      ),
      tip(
        '.cyWelcome .cyAction',
        t('Begin or continue', 'අරඹන්න හෝ ඉදිරියට යන්න'),
        challenge
          ? t(
              'Set the instrument, then solve a related problem. Finish both steps to unlock the next district.',
              'උපකරණය සකසා ගැටලුව විසඳන්න. පියවර දෙකම නිම කළ විට ඊළඟ අංශය විවෘත වේ.',
            )
          : t(
              'Open a lesson, compare the examples and select Start practical. Use the tour again at the workbench for help with the controls.',
              'පාඩම විවෘත කර උදාහරණ බලා පුහුණුව අරඹන්න. උපකරණ භාවිතයට වැඩ මේසයේදී යළි මඟපෙන්වීම බලන්න.',
            ),
      ),
    ];
  if (won)
    return [
      tip(
        '.cyWin',
        t('Your best score counts', 'හොඳම ලකුණු ගණන් ගැනේ'),
        t(
          'Replay a job to improve your stars. A lower score won’t replace your best result.',
          'වැඩි තරු ලබාගැනීමට නැවත ක්‍රීඩා කරන්න. හොඳම ලකුණු අඩු නොවේ.',
        ),
      ),
      tip(
        '[data-practice]',
        t('Try the handbook', 'අත්පොතෙන් පුහුණු වන්න'),
        t(
          'Open the related station to earn XP separately through planning, testing and prediction.',
          'සැලසුම් කර, පරීක්ෂා කර, අනුමාන කිරීමෙන් වෙනම XP ලබාගන්න.',
        ),
      ),
    ];
  const controls = {
    dial: tip(
      '.cyMeasure',
      t('Set the value', 'අගය සකසන්න'),
      t(
        'Drag the slider or use + and − for small changes. Watch how the model responds.',
        'ස්ලයිඩරය හෝ + හා − යොදා අගය වෙනස් කර ආකෘතිය බලන්න.',
      ),
    ),
    switches: tip(
      '.cyOptions',
      t('Change the settings', 'සැකසුම් වෙනස් කරන්න'),
      t(
        'Tap a labelled control to toggle it. Compare the result with the task before checking.',
        'සැකසුම වෙනස් කිරීමට අදාළ සලකුණ ඔබන්න. පරීක්ෂා කිරීමට පෙර ප්‍රතිඵලය කාර්යය සමඟ සසඳන්න.',
      ),
    ),
    reading: tip(
      '.surveyReading label',
      t('Enter a reading', 'අගය ඇතුළත් කරන්න'),
      t(
        'Use the unit beside the field. Enter just the number, then check your reading.',
        'කොටුව අසල ඒකකය බලන්න. අංකය පමණක් ඇතුළත් කර පරීක්ෂා කරන්න.',
      ),
    ),
    place: tip(
      '.cyPlace',
      t('Place the parts', 'කොටස් තබන්න'),
      t(
        'Select each required position once. The model updates as you place the parts.',
        'සෑම ස්ථානයක්ම එක් වරක් තෝරන්න. කොටස් තබන විට ආකෘතිය වෙනස් වේ.',
      ),
    ),
    tool: tip(
      '.cyOptions',
      t('Choose an answer', 'පිළිතුර තෝරන්න'),
      t(
        'Select the correct option. If you miss it, read the explanation and try the marked answer.',
        'නිවැරදි පිළිතුර තෝරන්න. වැරදුණොත් පැහැදිලි කිරීම කියවා සලකුණු කළ පිළිතුර තෝරන්න.',
      ),
    ),
  };
  return [
    tip(
      '.cyTask > p',
      t('Follow the task', 'කාර්යය කියවන්න'),
      t(
        'Read the current instruction. Use Lesson to review the theory without restarting.',
        'වත්මන් උපදෙස කියවන්න. යළි ආරම්භ නොකර පාඩම බලන්න.',
      ),
    ),
    controls[kind],
    ...(['dial', 'switches'].includes(kind) ? [check(t)] : []),
    hint(t),
    progress(t),
  ];
}

export function stationTour(t, stage) {
  if (stage == null)
    return [
      tip(
        '.etMenu h2',
        t('Explore a district', 'අංශය බලන්න'),
        t(
          'This is the district’s handbook. Each station is worth up to 100 XP, separate from workshop stars.',
          'මේ අංශයේ එක් කාර්යයකට වැඩමුළු තරුවලට අමතරව XP 100 ක් දක්වා ලැබේ.',
        ),
      ),
      tip(
        '.etDeck [data-mission]',
        t('Open a station', 'කාර්යයක් අරඹන්න'),
        t(
          'Select a station to plan the method, test the model and predict a new result.',
          'ක්‍රමය සැලසුම් කර ආකෘතිය පරීක්ෂා කර නව ප්‍රතිඵලයක් අනුමාන කරන්න.',
        ),
      ),
      tip(
        '[data-home]',
        t('Back to the campus', 'පරිශ්‍රයට යන්න'),
        t(
          'Return to the map to choose another workshop or practise for the exam.',
          'වෙනත් වැඩමුළුවක් හෝ විභාග පුහුණුව තෝරන්න සිතියමට යන්න.',
        ),
      ),
    ];
  return [
    tip(
      '[data-demo]',
      t('Watch the steps', 'පියවර බලන්න'),
      t(
        'Watch the model change step by step. Resume the practical to return here with your work intact.',
        'ආකෘතිය පියවරෙන් පියවර වෙනස් වන හැටි බලන්න. ඔබේ වැඩ එලෙසම තබාගෙන යළි පුහුණුවට එන්න.',
      ),
    ),
    tip(
      '.etSteps',
      t('Complete three stages', 'අදියර තුන නිම කරන්න'),
      t(
        'Plan the method, test the model, then predict a result. Together they earn 100 XP.',
        'ක්‍රමය සැලසුම් කර ආකෘතිය පරීක්ෂා කර ප්‍රතිඵලය අනුමාන කරන්න. මුළු ලකුණු XP 100 යි.',
      ),
    ),
    [
      tip(
        '.etOrder',
        t('Put the steps in order', 'පියවර පිළිවෙළට සකසන්න'),
        t(
          'Select each action in order. If you make a mistake, follow the correction and continue.',
          'පිළිවෙළට පියවර තෝරන්න. වැරදුණොත් පැහැදිලි කිරීම කියවා ඉදිරියට යන්න.',
        ),
      ),
      tip(
        '.etControls',
        t('Match the target', 'ඉලක්කයට ළඟා වන්න'),
        t(
          'Adjust the slider until the output matches the target. Then record your reading.',
          'ප්‍රතිදානය ඉලක්කයට සමාන වන තුරු ස්ලයිඩරය සකසා අගය සටහන් කරන්න.',
        ),
      ),
      tip(
        '.etAnswers',
        t('Predict the output', 'ප්‍රතිදානය අනුමාන කරන්න'),
        t(
          'Apply the rule to the new input, then select your answer.',
          'නව ආදානයට නියමය යොදා පිළිතුර තෝරන්න.',
        ),
      ),
      tip(
        '[data-next]',
        t('Continue practising', 'ඉදිරියට යන්න'),
        t(
          'Go to the next station or replay this one for practice.',
          'ඊළඟ කාර්යයට යන්න හෝ මෙය නැවත කරන්න.',
        ),
      ),
    ][stage],
  ];
}
