import { analogueJobs } from './analogue.js';

export function analogueLessons(t) {
  const view = (id, s, v, label, body, example) => {
    const job = analogueJobs.find((j) => j.id === id);
    return {
      pose: [id, s, [], v],
      label: t(...label),
      body: body ? t(...body) : t(job.why, job.theorySi),
      example: example ? t(...example) : t(...job.example.split(' / ')),
    };
  };
  return [
    {
      kind: 'semiconductors',
      title: t('Read the probes', 'තුඩුවල කියවීම්'),
      views: [
        view(43, 0, 0, ['Reference', 'ආදර්ශය']),
        view(
          43,
          2,
          0,
          ['Test', 'පරීක්ෂාව'],
          [
            'The first letter shows where the black probe touches. In XY it touches X. In YX it touches Y. Only one direction gives a low resistance.',
            'මුල් අකුර කළු තුඩ තැබූ අග්‍රයයි. XY හි X මතත් YX හි Y මතත් කළු තුඩ තබයි. අඩු ප්‍රතිරෝධයක් ලැබෙන්නේ එක් දිශාවකටයි.',
          ],
          [
            'An LED can read high both ways if the meter cannot produce enough forward voltage.',
            'මීටරය ප්‍රමාණවත් ඉදිරි වෝල්ටීයතාවක් ලබා නොදෙන්නේ නම් LED එක දෙපසටම ඉහළ අගයන් පෙන්විය හැක.',
          ],
        ),
        view(46, 1, 0, ['Transistor', 'ට්‍රාන්සිස්ටරය']),
      ],
      quiz: [
        t('What does 23 mean on the digital tester?', 'ඩිජිටල් මීටරයේ 23 යනු කුමක්ද?'),
        t(
          'Red touches pin 2 and black touches pin 3. It reads 0.67 V on this sample.',
          'රතු තුඩ 2 මතත් කළු තුඩ 3 මතත් තබයි. මෙහි 0.67 V ලැබේ.',
        ),
      ],
    },
    {
      kind: 'powerSupply',
      title: t('From a wave to steady DC', 'තරංගයකින් ස්ථාවර DC වෙත'),
      views: [
        view(44, 1, 0, ['Bridge', 'සේතුව']),
        view(
          44,
          3,
          1000,
          ['Capacitor', 'ධාරිත්‍රකය'],
          [
            'Compare the gap between the peaks and valleys before and after adding the capacitor. This difference is called peak-to-peak ripple.',
            'ධාරිත්‍රකය යෙදීමට පෙර හා පසු උපරිමය සහ අවමය අතර වෙනස සසඳන්න. එය ශිඛර අතර රැලිති වෝල්ටීයතාවයි.',
          ],
          [
            'At 50 mA, 100 Hz and 1000 µF the estimated ripple is 0.50 Vpp. Doubling the capacitance roughly halves it.',
            '50 mA, 100 Hz හා 1000 µF දී රැලිති ආසන්නව 0.50 Vpp යි. ධාරිතාව දෙගුණ කළ විට මෙය ආසන්නව අඩක් වේ.',
          ],
        ),
        view(45, 1, 11, ['Regulator', 'යාමකය'], undefined, [
          'This is a separate 12 V supply experiment. The 7.1 V bridge peak alone cannot feed this 9 V regulator.',
          'මෙය වෙනම 12 V සැපයුම් පරීක්ෂණයකි. කලින් ලැබුණු 7.1 V උපරිමයෙන් පමණක් මෙම 9 V යාමකය ක්‍රියා කළ නොහැක.',
        ]),
      ],
      quiz: [
        t('What happens between two peaks?', 'උපරිම දෙකක් අතර සිදු වන්නේ කුමක්ද?'),
        t(
          'The capacitor supplies current to the load. Its voltage falls until it recharges.',
          'ධාරිත්‍රකය භාරයට ධාරාව ලබා දෙයි. නැවත ආරෝපණය වන තෙක් එහි වෝල්ටීයතාව අඩු වේ.',
        ),
      ],
    },
    {
      kind: 'lightSwitch',
      title: t('How a night light switches', 'රාත්‍රී පහන දැල්වෙන හැටි'),
      views: [
        view(
          47,
          0,
          0,
          ['Low', 'පහළ'],
          [
            'At zero input the NPN has no base drive. The LED branch carries virtually no current.',
            'ශුන්‍ය ආදානයේදී NPN එකට පාදම ධාරාවක් නොලැබේ. LED ශාඛාවේ ධාරාව ශුන්‍යයට ආසන්නයි.',
          ],
        ),
        view(47, 0, 5, ['High', 'ඉහළ']),
        view(49, 2, 4.9, ['Bright', 'එළිය']),
        view(
          49,
          2,
          6.1,
          ['Shade', 'සෙවණ'],
          [
            'A streetlight can turn on automatically at dusk. The sensor converts the changing light into a voltage, and the comparator decides when to switch.',
            'සවස වීදි පහනක් ස්වයංක්‍රීයව දැල්විය හැක. සංවේදකය ආලෝක වෙනස වෝල්ටීයතාවකට හරවන අතර සංසන්දකය මාරු වන මොහොත තීරණය කරයි.',
          ],
          [
            'In shade, 6.1 V exceeds 5.6 V and the indicator lights. Return to Bright to compare.',
            'සෙවණේදී 6.1 V අගය 5.6 V ඉක්මවන නිසා දර්ශකය දැල්වේ. සසඳන්නට එළිය තෝරන්න.',
          ],
        ),
      ],
      quiz: [
        t('Why use two switching thresholds?', 'මාරු වීමට සීමා දෙකක් භාවිත කරන්නේ ඇයි?'),
        t(
          'A gap between the on and off thresholds helps the light stay steady when clouds pass. This is called hysteresis.',
          'දැල්වෙන හා නිවෙන සීමා අතර පරතරය නිසා වලාකුළු ගියත් පහන ස්ථාවර වේ. මෙය හිස්ටෙරීසිය ලෙස හඳුන්වයි.',
        ),
      ],
    },
    {
      kind: 'amplifiers',
      title: t('Amplify a signal without distortion', 'විකෘතියකින් තොරව සංඥාව වර්ධනය කරමු'),
      views: [
        view(48, 0, 0, ['Clean', 'පිරිසිදු']),
        view(
          48,
          2,
          0,
          ['Clipped', 'කැපුණු'],
          [
            'The input in gold is still smooth. The green output hits the model’s limits at ±1 V. The flattened peaks distort an audio signal.',
            'රන් පැහැ ආදානය තවමත් සුමටයි. කොළ ප්‍රතිදානය ±1 V සීමාවට ළඟා වෙයි. ශිඛර කැපීමෙන් ශ්‍රව්‍ය සංඥාව විකෘති වේ.',
          ],
          [
            'Reduce the input until the whole wave fits. Use the numbers for gain because the channels have different scales.',
            'මුළු තරංගයම සීමාව තුළට එන තෙක් ආදානය අඩු කරන්න. නාලිකා පරිමාණ වෙනස් බැවින් ලාභය සඳහා අගයන් යොදන්න.',
          ],
        ),
        view(50, 0, 0, ['Feedback', 'ප්‍රතිපෝෂණය']),
        view(
          50,
          3,
          0,
          ['Ratio', 'අනුපාතය'],
          [
            'A smaller feedback resistance reduces gain magnitude. The negative sign means a positive input peak lines up with a negative output peak.',
            'ප්‍රතිපෝෂණ ප්‍රතිරෝධය අඩු කළ විට ලාභයේ විශාලත්වය අඩු වේ. ඍණ ලකුණෙන් දැක්වෙන්නේ ආදාන ධන ශිඛරයට ප්‍රතිදාන ඍණ ශිඛරය අනුරූප වීමයි.',
          ],
          [
            'With 47 kΩ and 10 kΩ the gain is −4.7. A 20 mVpp input gives 94 mVpp.',
            '47 kΩ හා 10 kΩ දී ලාභය −4.7 යි. 20 mVpp ආදානයට 94 mVpp ලැබේ.',
          ],
        ),
      ],
      quiz: [
        t('Why measure gain before clipping?', 'කැපීමට පෙර ලාභය මනින්නේ ඇයි?'),
        t(
          'Once the output hits a limit, doubling the input no longer doubles the output.',
          'ප්‍රතිදානය සීමාවට ආ පසු ආදානය දෙගුණ කළත් ප්‍රතිදානය දෙගුණ නොවේ.',
        ),
      ],
    },
  ];
}
