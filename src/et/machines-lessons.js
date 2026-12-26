export function machineLessons(t) {
  const view = (pose, label, body, example) => ({
    pose,
    label: t(...label),
    body: t(...body),
    example: t(...example),
  });
  return [
    {
      kind: 'windings',
      title: t('How a motor starts', 'මෝටරය ඇරඹෙන හැටි'),
      views: [
        view(
          [36, 1, [], 0],
          ['Pairs', 'යුගල'],
          [
            'A motor winding is a coil of wire. Each winding has two ends. The tester shows a finite resistance when both pads belong to one continuous coil.',
            'මෝටර් එතුමක් යනු කම්බි දඟරයකි. සෑම එතුමකටම අග්‍ර දෙකකි. එකම අඛණ්ඩ දඟරයේ දෙකෙළවර අතර පරිමිත ප්‍රතිරෝධයක් ලැබේ.',
          ],
          [
            'Two separate coils have four ends. Of the six possible pairs only two give a continuous path.',
            'වෙන් වූ දඟර දෙකකට අග්‍ර හතරකි. හැකි යුගල හයෙන් අඛණ්ඩ මාර්ග ලැබෙන්නේ දෙකකට පමණි.',
          ],
        ),
        view(
          [37, 1, [], 0],
          ['Capacitor', 'ධාරිත්‍රකය'],
          [
            'The capacitor shifts the timing of the auxiliary current. Watch the two currents peak at different times. Their combined magnetic field rotates, and the shaft begins to turn.',
            'ධාරිත්‍රකය සහායක ධාරාවේ කලාව වෙනස් කරයි. ධාරා දෙක උපරිම වන වේලාවන් සසඳන්න. වෙනස් පිහිටීම් ඇති එතුම් දෙකේ ක්ෂේත්‍රයෙන් භ්‍රමකය කරකැවීම ඇරඹේ.',
          ],
          [
            'The shaft marker shows which end to watch. Looking from the other end would reverse your view.',
            'අක්ෂ ලකුණ ඇති පැත්තෙන් බලන්න. අනෙක් පැත්තෙන් බැලූ විට ප්‍රතිවිරුද්ධ දිශාව පෙනේ.',
          ],
        ),
        view(
          [37, 1, [], 2],
          ['Direction', 'දිශාව'],
          [
            'Reversing just one winding in the simulation changes the direction of the starting torque. Reversing both keeps the same relationship.',
            'අනුකරණයේ එක් එතුමක් පමණක් හැරවීමෙන් ආරම්භක ව්‍යාවර්තයේ දිශාව මාරු වේ. දෙකම හැරවූ විට සම්බන්ධය එසේම පවතී.',
          ],
          [
            'Watch the arrow reverse as one winding changes polarity. Compare the two directions from the same end.',
            'ලකුණු කළ කෙළවරින් + + හා + − අවස්ථා සසඳන්න.',
          ],
        ),
      ],
      quiz: [
        t(
          'Can resistance alone always identify the main winding?',
          'ප්‍රතිරෝධයෙන් පමණක් ප්‍රධාන එතුම සැමවිටම හඳුනාගත හැකිද?',
        ),
        t('No. Match the pairs to the model diagram.', 'නැහැ. යුගල ආකෘතියේ සටහන සමඟ සසඳන්න.'),
      ],
    },
    {
      kind: 'rotatingField',
      title: t('Three phases and a rotating field', 'තෙකලාව හා භ්‍රමණ ක්ෂේත්‍රය'),
      views: [
        view(
          [38, 0, [], 0],
          ['A B C', 'A B C'],
          [
            'Three currents peak a third of a cycle apart. The windings around the central rotor combine their fields into a rotating magnetic field.',
            'ධාරා තුනේ උපරිම අතර පරතරය චක්‍රයකින් තුනෙන් එකකි. මැද භ්‍රමකය වටා ඇති එතුම්වල ක්ෂේත්‍ර එක්ව භ්‍රමණ චුම්බක ක්ෂේත්‍රයක් සාදයි.',
          ],
          [
            'The red, yellow and green markers stand for A, B and C in this model.',
            'මෙම ආකෘතියේ රතු, කහ, කොළ ලකුණු පිළිවෙළින් A, B හා C දක්වයි.',
          ],
        ),
        view(
          [38, 1, [], 0],
          ['A C B', 'A C B'],
          [
            'Read the peaks like beats in a rhythm. Exchanging two phases reverses their sequence and the direction of the field.',
            'රිද්මයක තාල මෙන් උපරිම කියවන්න. කලා දෙකක් මාරු කළ විට අනුපිළිවෙළ හා ක්ෂේත්‍ර දිශාව හැරේ.',
          ],
          [
            'At 50 Hz a four-pole field rotates at 1500 rpm. A loaded induction motor turns more slowly. The difference is called slip speed.',
            '50 Hz දී ධ්‍රැව හතරක ක්ෂේත්‍රය 1500 rpm වේගයෙන් කරකැවේ. භාරයක් සහිත ප්‍රේරණ මෝටරය මඳක් සෙමින් කරකැවේ. එම වෙනස ලිස්සුම් වේගයයි.',
          ],
        ),
      ],
      quiz: [
        t('Does BCA reverse ABC?', 'BCA නිසා ABC දිශාව හැරේද?'),
        t('No. Read ABCABC starting at B and you get BCA.', 'නැහැ. ABCABC හි B සිට කියවූ විට BCA ලැබේ.'),
      ],
    },
    {
      kind: 'conversion',
      title: t('From motion to electricity', 'චලනයෙන් විදුලියට'),
      views: [
        view(
          [39, 1, [], 0.16],
          ['Brake', 'තිරිංගය'],
          [
            'The brake resists the shaft. At fixed voltage a heavier load slows this motor, reducing its opposing voltage. More current flows and torque increases.',
            'තිරිංගය අක්ෂයේ චලනයට බාධා කරයි. නියත වෝල්ටීයතාවේදී වැඩි භාරයක් නිසා වේගය හා ප්‍රති විද්‍යුත්ගාමක බලය අඩුවී ධාරාව හා ව්‍යාවර්තය වැඩි වේ.',
          ],
          [
            'A speed reading needs context. Changing voltage at a fixed load can give a different graph.',
            'වේගය මැනූ තත්ත්වය වැදගත්ය. නියත භාරයකදී වෝල්ටීයතාව වෙනස් කළහොත් වෙනස් ප්‍රස්තාරයක් ලැබිය හැක.',
          ],
        ),
        view(
          [41, 0, [], 2],
          ['Torque', 'ව්‍යාවර්තය'],
          [
            'A DC shunt motor has parallel field and armature branches. Torque direction depends on the signs of both flux and armature current.',
            'සමාන්තර ධාරා මෝටරයේ ක්ෂේත්‍ර හා ආමේචර ශාඛා සමාන්තරයි. ව්‍යාවර්තයේ දිශාව ස්‍රාවයේ හා ආමේචර ධාරාවේ ලකුණු මත රඳා පවතී.',
          ],
          [
            'One negative sign gives negative torque. Two give positive torque.',
            'එක් ඍණ ලකුණකින් ඍණ ව්‍යාවර්තයක්ද දෙකකින් ධන ව්‍යාවර්තයක්ද ලැබේ.',
          ],
        ),
        view(
          [40, 3, [], 0],
          ['Generator', 'ජනකය'],
          [
            'The blue motor turns the green generator. Motion in a magnetic field induces a voltage. When current flows into a load, the generator resists the drive.',
            'නිල් මෝටරය කොළ ජනකය කරකවයි. චුම්බක ක්ෂේත්‍රයක චලනයෙන් වෝල්ටීයතාවක් ප්‍රේරණය වේ. භාරයට ධාරාව ගලන විට ජනකය ධාවනයට විරුද්ධ වේ.',
          ],
          [
            'An electric car can use its motor as a generator during braking to return some energy to the battery.',
            'විදුලි මෝටර් රථයක් තිරිංග යෙදීමේදී මෝටරය ජනකයක් ලෙස යොදා ශක්තියෙන් කොටසක් බැටරියට යළි ලබා දිය හැක.',
          ],
        ),
      ],
      quiz: [
        t('Why hold generator speed steady?', 'ජනකයේ වේගය නියතව තබන්නේ ඇයි?'),
        t(
          'Speed also affects induced voltage. Keep it constant to compare loads.',
          'වේගයත් ප්‍රේරිත වෝල්ටීයතාවට බලපායි. භාර සසඳන්නට වේගය නියතව තබන්න.',
        ),
      ],
    },
    {
      kind: 'transformers',
      title: t('Where does the power go?', 'බලයට කුමක් වේද?'),
      views: [
        view(
          [42, 0, [], 0],
          ['Turns', 'පොට'],
          [
            'Alternating current in the primary winding produces changing magnetic flux in the core. It induces voltage in the secondary winding.',
            'ප්‍රාථමික එතුමේ ප්‍රත්‍යාවර්ත ධාරාව හරයේ වෙනස් වන චුම්බක ස්‍රාවයක් ඇති කරයි. එය ද්විතීයික එතුමේ වෝල්ටීයතාවක් ප්‍රේරණය කරයි.',
          ],
          [
            'Count the rings. Twelve to three turns reduces voltage by a factor of four in the ideal model.',
            'වළලු ගණන් කරන්න. පොට දොළහෙන් තුනට යද්දී පරිපූර්ණ ආකෘතියේ වෝල්ටීයතාව හතරෙන් එකක් වේ.',
          ],
        ),
        view(
          [42, 2, [], 0],
          ['Lamp', 'පහන'],
          [
            'Reversing the ratio restores the ideal voltage. With a real load, losses occur in the windings and cores of both transformers.',
            'අනුපාතය හැරවීමෙන් පරිපූර්ණ වෝල්ටීයතාව යළි ලැබේ. සැබෑ භාරයක් යෙදූ විට පරිණාමක දෙකේම එතුම් හා හර තුළ හානි සිදු වේ.',
          ],
          [
            'Compare real power entering the first transformer with real power reaching the lamp.',
            'පළමු පරිණාමකයට ඇතුළු වන සත්‍ය බලය පහනට ලැබෙන සත්‍ය බලය සමඟ සසඳන්න.',
          ],
        ),
      ],
      quiz: [
        t('How do we measure efficiency?', 'කාර්යක්ෂමතාව මනින්නේ කෙසේද?'),
        t(
          'Divide useful output power by input power and multiply by 100%.',
          'ප්‍රයෝජනවත් ප්‍රතිදාන බලය ආදාන බලයෙන් බෙදා 100% න් ගුණ කරන්න.',
        ),
      ],
    },
  ];
}
