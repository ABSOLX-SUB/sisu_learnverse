// The teacher can show the same fixtures and working stages used in the workshop.
export function manufacturingLessons(t) {
  const view = (id, stage, label, body, example) => ({
    pose: [id, stage, [], 0],
    label: t(...label),
    body: t(...body),
    example: t(...example),
  });
  return [
    {
      kind: 'fabrication',
      title: t('From a blank to a tool', 'අමු කොටසෙන් මෙවලමකට'),
      views: [
        view(
          31,
          2,
          ['Mark', 'ලකුණු'],
          [
            'A datum is a reference you keep throughout a job. Measure from two perpendicular edges so the shape stays centred as the outside changes.',
            'යොමුව යනු කාර්යය පුරා භාවිත කරන පදනමයි. හැඩය මැද තබා ගැනීමට එකිනෙකට ලම්බ දාර දෙකකින් මනින්න.',
          ],
          [
            'A centred 100 mm outline on a 102 mm blank leaves the same margin at both ends.',
            '102 mm තහඩුව මැද 100 mm හැඩය තැබූ විට දෙකෙළවර සමාන ඉඩක් ඉතිරි වේ.',
          ],
        ),
        view(
          31,
          4,
          ['Check fit', 'ගැළපීම'],
          [
            'The opener pivots on the cap. Moving your hand further from the pivot increases the turning effect of the same force.',
            'විවරකය මූඩිය මත හැරේ. හැරවුම් ලක්ෂ්‍යයෙන් ඈතට අත ගෙන යන විට එකම බලයේ ඝූර්ණය වැඩි වේ.',
          ],
          [
            'A cap may fit even when the edge finish fails inspection. Check shape and finish separately.',
            'මූඩිය ගැළපුණත් දාර නිමාව අසමත් විය හැකියි. හැඩය හා නිමාව වෙන වෙනම බලන්න.',
          ],
        ),
        view(
          32,
          4,
          ['Tip', 'තුඩ'],
          [
            'The loop gives leverage. Flat, matching tip faces spread the turning force along the slot.',
            'වළල්ලෙන් ලීවර වාසිය ලැබේ. කට්ටට ගැළපෙන පැතලි තුඩක බලය මුහුණ පුරා බෙදේ.',
          ],
          [
            'Compare the handle with its template and the tip with a separate dummy screw.',
            'මිට අච්චුව සමඟත් තුඩ ආදර්ශ ඉස්කුරුප්පුව සමඟත් සසඳන්න.',
          ],
        ),
      ],
      quiz: [
        t('Why keep the original datum?', 'මුල් යොමුව තබා ගන්නේ ඇයි?'),
        t(
          'An error in one measurement need not shift every later mark.',
          'එක් මිනුමක දෝෂයක් ඊළඟ ලකුණු සියල්ලට එකතු වීම වළකී.',
        ),
      ],
    },
    {
      kind: 'assembly',
      title: t('Allow room for parts', 'කොටස් සඳහා ඉඩ තබමු'),
      views: [
        view(
          33,
          2,
          ['Rack', 'රාක්කය'],
          [
            'Match the brackets from a common edge. Equal diagonals help check a rectangular frame when its opposite sides match.',
            'එකම දාරයකින් ආධාරක ගළපන්න. සම්මුඛ පැති සමාන රාමුවක විකර්ණ සමානදැයි බලා සෘජුකෝණ පරීක්ෂා කළ හැකියි.',
          ],
          [
            'Two different diagonal readings can average to the correct length. Compare each one.',
            'වෙනස් විකර්ණ දෙකක සාමාන්‍යය නිවැරදි විය හැකියි. දෙකම වෙන වෙනම බලන්න.',
          ],
        ),
        view(
          34,
          1,
          ['Pulley', 'කප්පිය'],
          [
            'Clearance is the free space left after every part has been counted. In this exploded view the plates are spread apart for inspection.',
            'සියලු කොටස් සඳහා ඉඩ වෙන් කළ පසු නිදහස් ඉඩ ඉතිරි වේ. මෙහි පරීක්ෂාවට තහඩු ඈත් කර ඇත.',
          ],
          [
            'Two washers 0.4 mm thick use 0.8 mm of the gap.',
            '0.4 mm ඝනකම ඇති වොෂර් දෙකකට 0.8 mm අවශ්‍යයි.',
          ],
        ),
        view(
          35,
          4,
          ['Dustpan', 'තැටිය'],
          [
            'Imagine unfolding the tray. Both walls add to the flat width. Joining tabs retain material where the corners meet.',
            'තැටිය දිග හරින ආකාරය සිතන්න. පැති දෙකම පළලට එකතු වේ. සම්බන්ධක පටි මගින් මුලු යා කිරීමට ඉඩ ලැබේ.',
          ],
          [
            'The simplified model ignores bend allowances. An actual pattern would account for the material and bends.',
            'සරල ආදර්ශයේ නැමුම් ඉඩ නොසලකයි. සැබෑ විකසනයේ ද්‍රව්‍ය හා නැමුම් සලකා බලයි.',
          ],
        ),
      ],
      quiz: [
        t('Why leave clearance at the wheel?', 'රෝදයට ඉඩ තබන්නේ ඇයි?'),
        t(
          'Too little leads to rubbing. Too much lets the wheel tilt.',
          'ඉඩ අඩු නම් ඇතිල්ලේ. වැඩි නම් රෝදය ඇල වේ.',
        ),
      ],
    },
    {
      kind: 'inspection',
      title: t('Inspect before measuring', 'මැනීමට පෙර පරීක්ෂාව'),
      views: [
        view(
          67,
          0,
          ['Audit', 'පරීක්ෂාව'],
          [
            'Inspect the virtual scene with equipment off. Flag each hazard and assign someone to review it. The simulation does not certify a workshop.',
            'උපකරණ නවතා ඇති ආදර්ශය බලන්න. අවදානම් ලකුණු කර පරීක්ෂාවට වගකිවයුත්තෙක් යොදන්න. අනුකරණයෙන් සැබෑ වැඩපළ සහතික නොවේ.',
          ],
          [
            'A loose part and a missing guard need separate entries.',
            'ලිහිල් කොටස හා නොමැති ආවරණය වෙන වෙනම සටහන් කරන්න.',
          ],
        ),
        view(
          66,
          3,
          ['Views', 'පෙනුම්'],
          [
            'The front view shows step height. The plan shows how far the step extends towards the back.',
            'ඉදිරි පෙනුමෙන් පියවර උසත් සැලැස්මෙන් පසුපසට විහිදෙන දුරත් පෙන්වයි.',
          ],
          [
            'To find the front area, subtract the missing rectangle only once.',
            'ඉදිරි වර්ගඵලයට ඉවත් කළ සෘජුකෝණාස්‍රය එක් වරක් අඩු කරන්න.',
          ],
        ),
        view(
          68,
          2,
          ['Vernier', 'වර්නියරය'],
          [
            'Read the main scale before the sliding zero. Add the aligned division times resolution and subtract the signed zero error.',
            'චල බින්දුවට පෙර ප්‍රධාන අගය ගන්න. සමපාත බෙදුම හා කුඩාම මිනුමේ ගුණිතය එක් කර ශූන්‍ය දෝෂය ලකුණ සමඟ අඩු කරන්න.',
          ],
          [
            '10 mm plus 5 divisions at 0.02 mm gives 10.10 mm before correction.',
            '10 mm ට 0.02 mm බෙදුම් 5 ක් එකතු කළ විට නිවැරදි කිරීමට පෙර 10.10 mm යි.',
          ],
        ),
        view(
          69,
          4,
          ['Micrometer', 'මයික්‍රෝමීටරය'],
          [
            'Read whole and half millimetres on the sleeve. The rotating thimble subdivides one turn.',
            'කඳේ පූර්ණ හා අර්ධ මිලිමීටර කියවන්න. වට පරිමාණය එක් වටයක් කොටස්වලට බෙදයි.',
          ],
          [
            'Readings 2.72, 2.73 and 2.74 mm span 0.02 mm. A shared zero error can shift all three.',
            '2.72, 2.73 හා 2.74 mm අතර පරාසය 0.02 mm යි. ශූන්‍ය දෝෂයක් තුනටම බලපායි.',
          ],
        ),
      ],
      quiz: [
        t('Do close readings prove accuracy?', 'ආසන්න කියවීම් නිවැරදි බව තහවුරු කරයිද?'),
        t('No. Check the zero against a known reference.', 'නැහැ. දන්නා යොමුවක් සමඟ ශූන්‍යය බලන්න.'),
      ],
    },
    {
      kind: 'production',
      title: t('Speed and production costs', 'වේගය හා නිෂ්පාදන පිරිවැය'),
      views: [
        view(
          70,
          3,
          ['Gears', 'දැති රෝද'],
          [
            'Meshing gears pass the same number of teeth per minute. A wheel with three times the teeth makes one turn for every three driver turns.',
            'දැවටෙන රෝදවල මිනිත්තුවකට ගමන් කරන දැති ගණන සමානයි. දැති තුන් ගුණයක් ඇති රෝදය ධාවක වට තුනකට වරක් හැරේ.',
          ],
          [
            'Handbook pair 20 → 60 gives 6 × 20 ÷ 60 = 2 turns. The 12 → 36 model gives the same result.',
            'පොතේ 20 → 60 යුගලයට 6 × 20 ÷ 60 = වට 2 යි. මෙහි 12 → 36 යුගලයටත් එසේමයි.',
          ],
        ),
        view(
          75,
          3,
          ['Trays', 'තැටි'],
          [
            'Each sale contributes the selling price less the variable cost. The first sales recover setup. Only later sales create a surplus.',
            'විකුණුම් මිලෙන් විචල්‍ය වැය අඩු කළ විට දායකය ලැබේ. මුල් විකුණුම්වලින් ස්ථාවර වැය පියවේ. පසුව අතිරික්තයක් ඇති වේ.',
          ],
          [
            'If setup costs Rs 1000 and each sale contributes Rs 200, five sales cover setup.',
            'ආරම්භක වැය රු 1000 හා දායකය රු 200 නම් විකුණුම් පහකින් වැය පියවේ.',
          ],
        ),
      ],
      quiz: [
        t('What if material costs rise?', 'ද්‍රව්‍ය වැය වැඩි වුවහොත්?'),
        t(
          'At the same selling price each sale contributes less. More sales may be needed to break even.',
          'මිල නොවෙනස් නම් දායකය අඩු වේ. වැය පියවීමට වැඩි විකුණුම් ගණනක් අවශ්‍ය විය හැකියි.',
        ),
      ],
    },
  ];
}
