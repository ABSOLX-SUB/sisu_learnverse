export function waterLessons(t) {
  const view = (pose, label, body, example) => ({
    pose,
    label: t(...label),
    body: t(...body),
    example: t(...example),
  });
  return [
    {
      kind: 'pipeFit',
      title: t('What hides inside a fitting?', 'සන්ධිය තුළ සැඟවෙන්නේ කුමක්ද?'),
      views: [
        view(
          [65, 1, [], 350],
          ['Gap', 'හිඩැස'],
          [
            'Measure the space between the socket mouths. If the pipe only spans that gap, nothing holds its ends inside the fittings.',
            'සොකට් කටවල් අතර හිඩැස මනින්න. නළය එම දිගට පමණක් කැපුවොත් අග දෙක සන්ධි තුළට ඇතුළු වන්නේ නැත.',
          ],
          [
            'The gold bracket shows the visible span. The red lines mark where each socket mouth should meet the pipe.',
            'රන් ඉරෙන් පෙනෙන දිග දැක්වේ. රතු ඉරි නළය සොකට් කටට හමුවිය යුතු තැන් පෙන්වයි.',
          ],
        ),
        view(
          [65, 1, [], 390],
          ['Seated', 'සවි කළ විට'],
          [
            'Add both insertion depths to the clear gap. If your drawing gives centre distances, first subtract the distances from the centres to the socket mouths.',
            'හිඩැසට දෙපස ඇතුළු වන දිග එකතු කරන්න. රූපයේ මධ්‍ය අතර දිග දී ඇත්නම් මධ්‍යවල සිට සොකට් කටවල් දක්වා දිග මුලින් අඩු කරන්න.',
          ],
          [
            '350 + 20 + 20 = 390 mm. The two red marks now meet the socket edges.',
            '350 + 20 + 20 = 390 mm. දැන් රතු ඉරි දෙක සොකට් දාරවලට ගැළපේ.',
          ],
        ),
        view(
          [65, 4, [], 0],
          ['Inspect', 'පරීක්ෂාව'],
          [
            'Dry fit the parts on the model. A visible gap between the mark and the socket edge warns that the pipe has not reached its intended depth.',
            'ආකෘතියේ කොටස් මැලියම් නොයොදා සවි කරන්න. සලකුණ හා සොකට් දාරය අතර හිඩැසක් තිබේ නම් නළය නිසි ගැඹුරට ඇතුළු වී නැත.',
          ],
          [
            'A 5 mm gap at the mark leaves just 15 mm of the required 20 mm inside.',
            'සලකුණට 5 mm හිඩැසක් ඇති විට අවශ්‍ය 20 mm න් ඇතුළට ගොස් ඇත්තේ 15 mm යි.',
          ],
        ),
      ],
      quiz: [
        t(
          'Can you use one fixed allowance for every fitting?',
          'සෑම සන්ධියකටම එකම අමතර දිගක් ගත හැකිද?',
        ),
        t(
          'Check each socket. Its depth can change with the fitting.',
          'එක් එක් සොකට්ටුව බලන්න. සන්ධිය අනුව ගැඹුර වෙනස් විය හැක.',
        ),
      ],
    },
    {
      kind: 'branch',
      title: t('One supply, two outlets', 'එක් සැපයුමක් හා පිටවුම් දෙකක්'),
      views: [
        view(
          [65, 5, [], 7],
          ['Both', 'දෙකම'],
          [
            'A tee splits the pipe into two paths. Water reaches an outlet when every valve along its path is open.',
            'ටී සන්ධියෙන් නළය මාර්ග දෙකකට බෙදේ. මාර්ගයේ සියලු කපාට විවෘත විට එම පිටවුමට ජලය ලැබේ.',
          ],
          [
            'Follow A → B to the tap and A → C to the shower.',
            'කරාමයට A → B ද ජල මලට A → C ද අනුගමනය කරන්න.',
          ],
        ),
        view(
          [65, 5, [], 5],
          ['Shower', 'ජල මල'],
          [
            'Closing B stops the tap. The tee can still feed the shower through C.',
            'B වැසූ විට කරාමය නවතී. ටී සන්ධියෙන් C හරහා තවමත් ජල මලට ජලය ගමන් කරයි.',
          ],
          [
            'Trace the blue path past the closed tap branch.',
            'වසා ඇති කරාම ශාඛාව පසු කර යන නිල් මඟ බලන්න.',
          ],
        ),
        view(
          [65, 5, [], 6],
          ['Isolate', 'වෙන් කිරීම'],
          [
            'A sits before the split. Closing A interrupts both paths even with the outlet controls open.',
            'A තිබෙන්නේ බෙදීමට පෙරයි. පිටවුම් විවෘතව තිබුණත් A වැසූ විට මාර්ග දෙකේම සැපයුම නවතී.',
          ],
          [
            'A smart leak sensor can alert a controller to close a motorised supply valve.',
            'කාන්දු සංවේදකයක සංඥාවකින් පාලකයකට මෝටරයක් සහිත සැපයුම් කපාටය වසා දැමිය හැක.',
          ],
        ),
      ],
      quiz: [
        t('Does a tee guarantee equal flow?', 'ටී සන්ධියෙන් සැමවිටම සමානව ජලය බෙදේද?'),
        t(
          'Each branch has its own flow resistance. This diagram shows open paths only.',
          'ශාඛාවල ප්‍රවාහ ප්‍රතිරෝධ වෙනස් විය හැක. රූපයෙන් පෙන්වන්නේ විවෘත මාර්ග පමණි.',
        ),
      ],
    },
    {
      kind: 'collection',
      title: t('How fast does it fill?', 'පිරෙන වේගය කොපමණද?'),
      views: [
        view(
          [77, 0, [], 15],
          ['15 s', '15 s'],
          [
            'Choose a fixed volume and measure how long it takes to collect. Divide litres by seconds and multiply by 60 for litres per minute.',
            'නියමිත පරිමාවක් එකතු වීමට ගතවන කාලය මනින්න. ලීටර ගණන තත්පර ගණනින් බෙදා 60 න් ගුණ කරන්න.',
          ],
          ['1.50 L in 15 s gives 6 L/min.', '15 s දී 1.50 L නම් 6 L/min ලැබේ.'],
        ),
        view(
          [77, 2, [], 22.5],
          ['22.5 s', '22.5 s'],
          [
            'A slower flow needs longer to reach the same mark. Repeat the measurement and average the rates to compare the settings.',
            'අඩු ප්‍රවාහයකදී එම සලකුණට ළඟා වීමට වැඩි කාලයක් යයි. නැවත මැන ශීඝ්‍රතාවල මධ්‍යන්‍යයෙන් සැකසුම් සසඳන්න.',
          ],
          [
            '1.50 L in 22.5 s gives 4 L/min. Over five minutes, the difference between 6 and 4 L/min saves 10 L.',
            '22.5 s දී 1.50 L නම් 4 L/min ලැබේ. 6 හා 4 L/min අතර වෙනසෙන් මිනිත්තු පහකදී 10 L ඉතිරි වේ.',
          ],
        ),
      ],
      quiz: [
        t('What if you always fill one bucket?', 'හැම විටම බාල්දියක් පුරවන්නේ නම්?'),
        t(
          'For the same final volume, lower flow changes only the time needed.',
          'අවසාන පරිමාව එකම නම් අඩු ප්‍රවාහයෙන් වෙනස් වන්නේ ගතවන කාලය පමණි.',
        ),
      ],
    },
  ];
}
