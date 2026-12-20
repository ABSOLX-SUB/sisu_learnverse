import { digitalJobs } from './digital.js';

export function digitalLessons(t) {
  const view = (id, s, v, label, body, example) => {
    const job = digitalJobs.find((j) => j.id === id);
    return {
      pose: [id, s, [], v],
      label: t(...label),
      body: body ? t(...body) : t(job.why, job.theorySi),
      example: example ? t(...example) : t(...job.example.split(' / ')),
    };
  };
  return [
    {
      kind: 'logicGates',
      title: t('An alarm or a lamp?', 'අනතුරු සංඥාවක් ද පහනක් ද?'),
      views: [
        view(
          51,
          0,
          3,
          ['OR · 110', 'OR · 110'],
          [
            'A and B are open. An OR alarm sounds if even one door is open. Read the highlighted column from the inputs ABC through the first result X to the final output Y.',
            'A හා B විවෘතයි. එක් දොරක් හෝ විවෘත වූ විට OR අනතුරු සංඥාව ක්‍රියාත්මක වේ. වර්ණ ගැන්වූ තීරුවේ ABC ආදානවල සිට X හරහා අවසාන Y අගය දක්වා කියවන්න.',
          ],
        ),
        view(
          53,
          0,
          3,
          ['XOR · 110', 'XOR · 110'],
          [
            'Keep the same inputs but change both gates to XOR. A pair of matching bits gives 0. Two high inputs now leave the lamp off.',
            'ආදාන එලෙසම තබා ද්වාර දෙකම XOR කරන්න. සමාන බිටු යුගලයකට ලැබෙන්නේ 0 යි. දැන් ආදාන දෙකක් 1 වුවත් පහන නිවී ඇත.',
          ],
          [
            '1 XOR 1 gives X = 0. Then 0 XOR 0 gives Y = 0.',
            '1 XOR 1 නිසා X = 0 යි. ඉන්පසු 0 XOR 0 නිසා Y = 0 යි.',
          ],
        ),
        view(
          53,
          0,
          7,
          ['XOR · 111', 'XOR · 111'],
          [
            'Flip C alone. The first result stays at 0 because A and B did not change. The second gate now sees different bits, so the lamp lights.',
            'C පමණක් මාරු කරන්න. A හා B නොවෙනස් නිසා මුල් ප්‍රතිඵලය 0 ම වේ. දෙවන ද්වාරයට වෙනස් බිටු ලැබෙන නිසා පහන දැල්වේ.',
          ],
        ),
      ],
      quiz: [
        t(
          'Which switch can change Y without changing X?',
          'X වෙනස් නොකර Y වෙනස් කළ හැකි ස්විචය කුමක්ද?',
        ),
        t('C feeds only the second XOR gate.', 'C සම්බන්ධ වන්නේ දෙවන XOR ද්වාරයට පමණි.'),
      ],
    },
    {
      kind: 'memory',
      title: t('How a circuit remembers', 'පරිපථයක් මතක තබාගන්නා අයුරු'),
      views: [
        view(
          52,
          0,
          2,
          ['Ready', 'සූදානම්'],
          [
            'Enable E is high. Start S and the stored output Q are both low, so the lamp waits for a start signal.',
            'E සක්‍රියයි. S හා ගබඩා වූ Q දෙකම 0 නිසා ආරම්භක සංඥාව ලැබෙන තුරු පහන නිවී පවතී.',
          ],
        ),
        view(
          52,
          0,
          7,
          ['Press', 'ඔබන්න'],
          [
            'Press S. A 1 reaches the OR gate. Since E is also 1, the AND gate passes that 1 to the lamp.',
            'S ඔබන්න. OR ද්වාරයට 1 ලැබේ. E ද 1 නිසා AND ද්වාරයෙන් පහනට 1 ලැබේ.',
          ],
        ),
        view(
          52,
          0,
          6,
          ['Release', 'අතහරින්න'],
          [
            'Follow the return wire from Q. It carries a 1 back to OR even after S goes low. Compare this with Ready. The inputs match but the lamp is now on.',
            'Q සිට ආපසු යන මාර්ගය බලන්න. S අගය 0 වූ පසුවත් OR වෙත 1 ලැබේ. සූදානම් අවස්ථාවේ ආදානම වුවත් දැන් පහන දැල්වේ.',
          ],
        ),
        view(
          52,
          0,
          0,
          ['Reset', 'යළි සකසන්න'],
          [
            'Set E to 0. AND forces Q to 0, so the return wire loses its signal. Restore E with S released to return to Ready.',
            'E අගය 0 කරන්න. AND නිසා Q ද 0 වී ප්‍රතිපෝෂණ සංඥාව නැති වේ. S අතහැර E යළි සක්‍රිය කළ විට මුල් තත්ත්වයට පැමිණේ.',
          ],
        ),
      ],
      quiz: [
        t(
          'Why can S = 0 and E = 1 give two different results?',
          'S = 0 හා E = 1 විට ප්‍රතිඵල දෙකක් ලැබිය හැක්කේ ඇයි?',
        ),
        t(
          'The previous Q is also an input to OR. It remembers whether Start was pressed since the last reset.',
          'පෙර Q ද OR ආදානයකි. අවසන් වරට යළි සැකසූ පසු S එබුවේ දැයි එයින් මතක තබාගනී.',
        ),
      ],
    },
    {
      kind: 'timer',
      title: t('Reading a timer trace', 'කාල පරිපථයේ තරංගය කියවීම'),
      views: [
        view(
          54,
          0,
          0,
          ['10 µF', '10 µF'],
          [
            'Read one cycle from one rising edge to the next. The NE555 output stays high as the capacitor charges, then low as it discharges.',
            'එක් නැගී එන දාරයක සිට ඊළඟ දාරය දක්වා එක් චක්‍රයකි. ධාරිත්‍රකය ආරෝපණය වන විට NE555 ප්‍රතිදානය ඉහළත් විසර්ජනය වන විට පහළත් පවතී.',
          ],
        ),
        view(
          54,
          1,
          20,
          ['20 µF', '20 µF'],
          [
            'A larger capacitor takes longer to charge and discharge through the same resistors. Compare how many cycles fit in the same 650 ms window.',
            'එම ප්‍රතිරෝධ හරහා වැඩි ධාරිතාවක් ආරෝපණයටත් විසර්ජනයටත් වැඩි කාලයක් ගත වේ. එකම 650 ms තුළ පෙනෙන චක්‍ර ගණන සසඳන්න.',
          ],
        ),
        view(
          54,
          2,
          1,
          ['One shot', 'එක් ස්පන්දනයක්'],
          [
            'A trigger starts a single high interval. When it ends, the output stays low until the next trigger. Measure the width from the rising edge to the falling edge.',
            'ප්‍රේරණයකින් එක් ඉහළ කාල පරාසයක් ඇරඹේ. එය අවසන් වූ විට ඊළඟ ප්‍රේරණය තෙක් ප්‍රතිදානය පහළ පවතී. නැගී එන දාරයේ සිට පහළ යන දාරයට පළල මනින්න.',
          ],
          [
            'Pulse width ≈ 1.1 × R × C. Use ohms and farads for a result in seconds.',
            'ස්පන්දන පළල ≈ 1.1 × R × C. තත්පරවලින් පිළිතුර ලැබීමට ඕම් හා ෆැරඩ් යොදන්න.',
          ],
        ),
      ],
      quiz: [
        t(
          'What happens to frequency if the period doubles?',
          'ආවර්ත කාලය දෙගුණ වුවහොත් සංඛ්‍යාතයට කුමක් වේ ද?',
        ),
        t('It halves. Each cycle takes twice as long.', 'අඩක් වේ. එක් චක්‍රයකට දෙගුණයක කාලයක් ගත වේ.'),
      ],
    },
    {
      kind: 'counting',
      title: t('Count pulses and divide time', 'ස්පන්දන ගණන් කර කාලය මැනීම'),
      views: [
        view(55, 0, 9, ['9', '9']),
        view(
          55,
          0,
          10,
          ['10', '10'],
          [
            'At the tenth edge, the decimal counter returns to zero. The binary counter keeps counting until it reaches 15, then returns to zero on the next edge.',
            'දසවන දාරයේදී දශම ගණකය නැවත බිංදුවට යයි. ද්විමය ගණකය 15 දක්වා ගණන් කර ඊළඟ දාරයේදී බිංදුවට යයි.',
          ],
        ),
        view(
          56,
          2,
          5,
          ['÷ 50', '÷ 50'],
          [
            'Send 50 clock cycles through two dividers. The first produces one event for every ten cycles. The second produces one for every five of those events.',
            'ඔරලෝසු චක්‍ර 50 ක් බෙදුම් පරිපථ දෙකක් හරහා යවන්න. පළමුවැන්න චක්‍ර දහයකට වරක් ද දෙවැන්න එවැනි සිදුවීම් පහකට වරක් ද ප්‍රතිදානයක් ලබා දෙයි.',
          ],
        ),
        view(
          56,
          3,
          5,
          ['1 Hz', '1 Hz'],
          [
            'Start timing at the first edge. Every new rising edge closes one more interval. Count the spaces between edges.',
            'පළමු දාරයේදී කාලය මැනීම අරඹන්න. සෑම නව නැගී එන දාරයකින්ම තවත් කාල පරාසයක් අවසන් වේ. දාර අතර පරතර ගණන් කරන්න.',
          ],
        ),
      ],
      quiz: [
        t(
          'At 1 Hz, how long is it from edge 1 to edge 3?',
          '1 Hz දී පළමු දාරයේ සිට තෙවැනි දාරයට කාලය කොපමණ ද?',
        ),
        t('Two seconds. There are two intervals.', 'තත්පර දෙකයි. පරතර දෙකක් ඇත.'),
      ],
    },
  ];
}
