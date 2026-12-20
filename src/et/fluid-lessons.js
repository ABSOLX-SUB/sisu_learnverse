import { fluidJobs } from './fluid.js';

export function fluidLessons(t) {
  const [pump, lift] = fluidJobs;
  function view(job, s, v, label, body, example) {
    return {
      pose: [job.id, s, [], v],
      label: t(...label),
      body: body ? t(...body) : t(job.why, job.theorySi),
      example: example ? t(...example) : t(...job.example.split(' / ')),
    };
  }
  return [
    {
      kind: 'waterPath',
      title: t('Follow a drop of water', 'ජල බිඳුවක ගමන'),
      views: [
        view(pump, 9, 0, ['Flow', 'ප්‍රවාහය']),
        view(
          pump,
          3,
          0,
          ['Impeller', 'භ්‍රමකය'],
          [
            'The centre opening is the eye. The vanes transfer energy from the turning shaft to the water. As water leaves the eye, more water flows in.',
            'මැද විවරයෙන් ජලය ඇතුළු වේ. පෙති මඟින් කරකැවෙන දණ්ඩේ ශක්තිය ජලයට ලැබේ. මැදින් ජලය ඉවතට යන විට තවත් ජලය ඇතුළු වේ.',
          ],
          [
            'Imagine looking down through the cover. The inlet is above the shaft and the discharge is at the side.',
            'වැස්ම තුළින් පහළ බලන ලෙස සිතන්න. ඇතුළු වන විවරය දණ්ඩට ඉහළිනි. පිටවුම පැත්තේ ඇත.',
          ],
        ),
        view(
          pump,
          8,
          0,
          ['Priming', 'පිරවීම'],
          [
            'An ordinary centrifugal pump full of air may fail to lift water. Priming fills the casing with liquid so the rotating vanes can develop the required pressure difference.',
            'සාමාන්‍ය කේන්ද්‍රාපසාරී පොම්පයක වාතය පිරී ඇත්නම් ජලය එසවීමට නොහැකි විය හැක. මුලින් බඳ ද්‍රවයෙන් පිරවූ විට පෙතිවලින් අවශ්‍ය පීඩන වෙනස ලබා දිය හැක.',
          ],
          [
            'The pale circles show air pockets. Compare them with the filled pump in Flow.',
            'ලා පැහැති වෘත්ත වාත බුබුළුයි. ප්‍රවාහ දසුනේ පිරුණු පොම්පය සමඟ සසඳන්න.',
          ],
        ),
      ],
      quiz: [
        t('Where does the water gain energy?', 'ජලයට ශක්තිය ලැබෙන්නේ කොතැනදී ද?'),
        t(
          'The impeller adds energy. The casing collects the flow and helps convert speed into pressure.',
          'භ්‍රමකය ශක්තිය සපයයි. බඳ ප්‍රවාහය රැස් කර වේගයෙන් කොටසක් පීඩනය බවට පත් කිරීමට උපකාරී වේ.',
        ),
      ],
    },
    {
      kind: 'clearance',
      title: t('Why does the rotor rub?', 'භ්‍රමකය ගැටෙන්නේ ඇයි?'),
      views: [
        view(
          pump,
          4,
          0,
          ['Damage', 'හානිය'],
          [
            'Compare the red tip with the other six. A chipped vane can change the balance of a rotating part.',
            'රතු අග අනෙක් අග හය සමඟ සසඳන්න. කැඩුණු පෙත්තක් භ්‍රමකයේ සමබරතාවට බලපායි.',
          ],
          [
            'The inspection view separates the rotor from the shaft so you can see the whole edge.',
            'පරීක්ෂණ දසුනේ භ්‍රමකය දණ්ඩෙන් වෙන් කර ඇති නිසා මුළු දාරයම පෙනේ.',
          ],
        ),
        view(
          pump,
          5,
          0,
          ['Gasket', 'පැකින් එක'],
          [
            'A thin gasket seals the two stationary faces. Its position matters because the impeller needs a small gap to turn freely.',
            'තුනී පැකින් එක නිසල තල දෙක අතර කාන්දුව වළක්වයි. භ්‍රමකය නිදහසේ කැරකීමට ඉඩක් අවශ්‍ය නිසා එහි පිහිටීම වැදගත් වේ.',
          ],
          [
            'The highlighted ring goes around the impeller, outside its path.',
            'කහ වළල්ල භ්‍රමකයේ ගමන් මාර්ගයෙන් පිටත ඇත.',
          ],
        ),
        view(
          pump,
          6,
          45,
          ['Alignment', 'පෙළගැස්ම'],
          [
            'The yellow marks record how the cover originally sat on the casing. Match the marks, then check the fit in the simulation.',
            'කහ සලකුණුවලින් වැස්ම බඳ මත මුලින් තිබූ දිශාව දැක්වේ. සලකුණු ගළපා ආකෘතියේ සවි වීම බලන්න.',
          ],
          [
            'Here the cover is 45° away from its original position. A matching angle alone cannot rule out a trapped gasket.',
            'මෙහි වැස්ම මුල් පිහිටීමෙන් 45° ක් හැරී ඇත. කෝණය නිවැරදි වුවත් පැකින් එක හිර වී තිබිය හැක.',
          ],
        ),
      ],
      quiz: [
        t(
          'What if free rotation is lost after fitting the cover?',
          'වැස්ම සවි කළ පසු නිදහසේ කරකැවෙන්නේ නැත්නම්?',
        ),
        t(
          'Recheck gasket seating, spacer order and cover alignment in the isolated trainer.',
          'බලය විසන්ධි කළ ආකෘතියේ පැකින් එක, පරතර කොටස්වල අනුපිළිවෙළ හා වැස්මේ පෙළගැස්ම යළි බලන්න.',
        ),
      ],
    },
    {
      kind: 'hydraulics',
      title: t('Trade distance for force', 'දුර අඩු කර බලය වැඩි කිරීම'),
      views: [
        view(
          lift,
          0,
          10,
          ['1 ∶ 1', '1 ∶ 1'],
          [
            'A pressure change passes through the confined liquid. With identical piston areas the forces and travel distances match in this ideal model.',
            'සංවෘත ද්‍රවය හරහා පීඩන වෙනස සම්ප්‍රේෂණය වේ. මෙම පරිපූර්ණ ආකෘතියේ පිස්ටන වර්ගඵල සමාන විට බල හා චලන දුර ද සමාන වේ.',
          ],
        ),
        view(
          lift,
          3,
          15,
          ['1 ∶ 4', '1 ∶ 4'],
          [
            'A circular piston twice as wide has four times the area. The same pressure acting over four times the area produces four times the force.',
            'වෘත්තාකාර පිස්ටනයේ විෂ්කම්භය දෙගුණ වන විට වර්ගඵලය සිව් ගුණයකි. එම පීඩනය සිව් ගුණයක වර්ගඵලයක් මත ක්‍රියා කිරීමෙන් සිව් ගුණයක බලයක් ලැබේ.',
          ],
          [
            '15 N produces 60 N. That is only half the 120 N target.',
            '15 N දුන් විට 60 N ලැබේ. එය 120 N ඉලක්කයෙන් අඩකි.',
          ],
        ),
        view(lift, 5, 18, ['1 ∶ 9', '1 ∶ 9'], null, [
          'A 30 mm piston has nine times the area of a 10 mm piston. An 18 mm push gives a 2 mm lift.',
          '30 mm පිස්ටනයේ වර්ගඵලය 10 mm පිස්ටනයේ වර්ගඵලය මෙන් නව ගුණයකි. 18 mm තල්ලු කළ විට 2 mm එසවේ.',
        ]),
        view(
          lift,
          4,
          0,
          ['Air', 'වාතය'],
          [
            'An air bubble can shrink under pressure. Part of the input stroke now compresses air, so the output travels less than the ideal prediction.',
            'පීඩනය යටතේ වාත බුබුළක් හැකිළේ. චලනයෙන් කොටසක් වාතය සම්පීඩනයට වැය වන නිසා එසවෙන දුර ගණනය කළ අගයට වඩා අඩු වේ.',
          ],
          [
            'This trial recorded a 3 mm lift. The loss depends on how much air is trapped and the pressure.',
            'මෙම පරීක්ෂාවේදී 3 mm එසවීමක් ලැබිණි. අඩුවන දුර සිරවූ වාත ප්‍රමාණය හා පීඩනය අනුව වෙනස් වේ.',
          ],
        ),
      ],
      quiz: [
        t('Can a wider piston create extra work?', 'වඩා පළල් පිස්ටනයකට වැඩි කාර්යයක් නිපදවිය හැකිද?'),
        t(
          'No. In an ideal lift, force times distance is the same on both sides. A real system also loses energy to friction.',
          'නැත. පරිපූර්ණ එසවුමක බලය හා දුරෙහි ගුණිතය දෙපසම සමානයි. සැබෑ පද්ධතියක ඝර්ෂණය නිසා ශක්තිය ද අපතේ යයි.',
        ),
      ],
    },
  ];
}
