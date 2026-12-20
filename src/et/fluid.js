import { missions } from './course.js';
import { dial, tool } from './workshop.js';

// Virtual trainer dimensions, separate from the handbook's general method.
const pump = [
  tool(
    'Which status must the virtual trainer show before you open the pump? / පොම්පය විවෘත කිරීමට පෙර ආකෘතියේ තිබිය යුතු තත්ත්වය කුමක්ද?',
    'Isolated, drained, zero pressure / බලය විසන්ධි කර දිය ඉවත් කර පීඩනය ශුන්‍යයි|Stopped, pressure unknown / නවතා ඇති නමුත් පීඩනය නොදනී|Motor paused, still connected / මෝටරය නවතා ඇති නමුත් බලය සම්බන්ධයි',
    'Check both power and stored pressure. / විදුලි බලය හා රැඳී ඇති පීඩනය යන දෙකම බලන්න.',
    'A stopped motor can still be connected and water can remain under pressure. The simulated trainer requires all three checks. / මෝටරය නතර වූවත් බලය සම්බන්ධව හා ජලය පීඩනය යටතේ තිබිය හැක. ආකෘතියේ පරීක්ෂා තුනම අවශ්‍යයි.',
  ),
  {
    ...tool(
      'Trace the water path. Tap the port that leads straight into the centre of the impeller. / ජල මාර්ගය සොයන්න. භ්‍රමකයේ මැදට කෙළින්ම යන විවරය තෝරන්න.',
      'B · Centre port / B · මැද විවරය|A · Side port / A · පැති විවරය|C · Mounting foot / C · සවි කරන පාදය',
      'Look along the shaft axis. / දණ්ඩේ අක්ෂය දිගේ බලන්න.',
      'Water enters through B at the impeller eye. The vanes push it outwards and the casing guides it to the side outlet A. C supports the pump. / B හරහා ජලය භ්‍රමකයේ මැදට ඇතුළු වේ. පෙති ජලය පිටතට යොමු කරයි. බඳ එය A වෙත ගෙන යයි. C පොම්පයට ආධාර කරයි.',
    ),
    pins: [
      ['B', -1.36, 1.96, 0.16],
      ['A', 0.49, 0.74, -0.69],
      ['C', -2.39, 0.22, 1.32],
    ],
  },
  dial(
    'Note the two yellow marks. Slide the released cover all the way to the tray. / කහ සලකුණු දෙක බලන්න. ගැලවූ වැස්ම තැටියට සම්පූර්ණයෙන් ගෙන යන්න.',
    0,
    100,
    5,
    100,
    '%',
    'Drag across the model or use the slider. / ආකෘතිය මත ඇදගෙන යන්න හෝ පාලකය භාවිත කරන්න.',
    'At 100% the cover rests on the tray and the entire impeller is visible. The marks record the original orientation. / 100% දී වැස්ම තැටිය මතයි. මුළු භ්‍රමකයම දැන් පෙනේ. සලකුණු මුල් දිශාව දක්වයි.',
  ),
  {
    ...tool(
      'Tap the part that transfers energy from the shaft to the water. / දණ්ඩේ ශක්තිය ජලයට ලබා දෙන කොටස තෝරන්න.',
      'C · Impeller / C · භ්‍රමකය|A · Cover / A · වැස්ම|B · Outlet / B · පිටවුම',
      'Find the curved vanes. / වක්‍ර පෙති සොයන්න.',
      'The shaft turns the impeller C. Its vanes accelerate water. The cover and outlet stay still. / දණ්ඩ C භ්‍රමකය කරකවයි. එහි පෙති ජලය වේගවත් කරයි. වැස්ම හා පිටවුම නිසලයි.',
    ),
    pins: [
      ['C', -1.36, 1.04, 0.16],
      ['A', 2.16, 0.48, 0.77],
      ['B', 0.49, 0.74, -0.69],
    ],
  },
  tool(
    'Inspect the red tip on the removed rotor. One vane is chipped. What should happen next? / ගැලවූ භ්‍රමකයේ රතු අග බලන්න. එක් පෙත්තක් කැඩී ඇත. දැන් කළ යුත්තේ කුමක්ද?',
    'Flag the rotor for replacement / භ්‍රමකය මාරු කිරීමට සලකුණු කරන්න|Reuse the damaged rotor / කැඩුණු භ්‍රමකය යළි යොදන්න|Change only the gasket / පැකින් එක පමණක් මාරු කරන්න',
    'Compare the length of the vanes. / පෙතිවල දිග සසඳන්න.',
    'A missing tip changes the flow and may unbalance the rotor. A new gasket cannot restore a broken vane. The simulator supplies an intact rotor. / කැඩුණු අග නිසා ප්‍රවාහය හා සමබරතාව වෙනස් විය හැක. පැකින් එකකින් පෙත්ත අලුත්වැඩියා නොවේ. ආකෘතියට හොඳ භ්‍රමකයක් ලැබේ.',
  ),
  tool(
    'The replacement rotor is fitted. What seals the joint between these two flat faces? / නව භ්‍රමකය සවි කර ඇත. මෙම තල දෙක අතර කාන්දුව වළක්වන්නේ කුමක්ද?',
    'Gasket / පැකින් එක|Shaft / දණ්ඩ|Impeller vane / භ්‍රමක පෙත්ත',
    'Find the thin ring on the rim. / දාරයේ තුනී වළල්ල සොයන්න.',
    'The gasket seals the stationary joint between the casing and cover. The shaft transmits rotation and the vanes move water. / පැකින් එක බඳ හා වැස්ම අතර නිසල සන්ධිය මුද්‍රා කරයි. දණ්ඩ භ්‍රමණය ලබා දෙයි. පෙති ජලය ගෙන යයි.',
  ),
  dial(
    'Rotate the cover until the yellow marks line up. Read the angular offset. / කහ සලකුණු එක පෙළට එන තෙක් වැස්ම කරකවන්න. කෝණ වෙනස කියවන්න.',
    -90,
    90,
    5,
    0,
    '°',
    'Watch the two yellow ticks on the circular scale. / වෘත්තාකාර පරිමාණයේ කහ සලකුණු දෙක බලන්න.',
    'The cover mark must meet the original casing mark. At 0° offset the original orientation is restored. / වැස්මේ සලකුණ බඳේ මුල් සලකුණ සමඟ ගැළපිය යුතුය. 0° දී මුල් දිශාව ලැබේ.',
  ),
  tool(
    'The virtual rotor rubs after refitting the cover. What should you check? / වැස්ම යළි සවි කළ පසු භ්‍රමකය ගැටේ. පරීක්ෂා කළ යුත්තේ කුමක්ද?',
    'Gasket seating, spacers and alignment / පැකින් එකේ පිහිටීම, පරතර කොටස් හා පෙළගැස්ම|Outlet colour / පිටවුමේ වර්ණය|Water temperature alone / ජලයේ උෂ්ණත්වය පමණි',
    'What changed when the cover went on? / වැස්ම සවි කිරීමෙන් වෙනස් වූයේ කුමක්ද?',
    'A misplaced spacer or uneven gasket can reduce clearance. The simulator corrects the fit and checks free rotation while isolated. / පරතර කොටසක් හෝ පැකින් එක වැරදි ලෙස සවි වීමෙන් ඉඩ අඩු වේ. ආකෘතිය එය නිවැරදි කර බලය විසන්ධිව තිබියදී නිදහස් භ්‍රමණය පරීක්ෂා කරයි.',
  ),
  tool(
    'Why does an ordinary non-self-priming pump need water in the casing first? / ස්වයං පිරවුමක් නැති පොම්පයක බඳට මුලින් ජලය අවශ්‍ය ඇයි?',
    'Air alone gives too little suction / වාතය පමණක් ඇති විට චූෂණය ප්‍රමාණවත් නැත|Water locks the rotor / ජලය භ්‍රමකය හිර කරයි|Water changes the vane count / ජලය පෙති ගණන වෙනස් කරයි',
    'Compare air with the liquid the pump was designed to move. / පොම්පය සඳහා නියමිත ද්‍රවය වාතය සමඟ සසඳන්න.',
    'The impeller produces too little pressure difference in light air to lift the water in this model. Priming replaces the air with liquid. / අඩු ඝනත්වයක් ඇති වාතයේදී ජලය එසවීමට තරම් පීඩන වෙනසක් මෙහි නොලැබේ. මුලින් පිරවීමෙන් වාතය වෙනුවට ද්‍රවය යෙදේ.',
  ),
];

const lift = [
  dial(
    'The input diameter is 10 mm. Choose an output diameter that gives four times the area. / ආදාන විෂ්කම්භය 10 mm යි. වර්ගඵලය සිව් ගුණයක් වන ප්‍රතිදාන විෂ්කම්භය තෝරන්න.',
    10,
    30,
    1,
    20,
    'mm',
    'Area depends on diameter squared. / වර්ගඵලය විෂ්කම්භයේ වර්ගයට සමානුපාතිකයි.',
    'Double the diameter from 10 to 20 mm. The area ratio is (20 ÷ 10)² = 4. / විෂ්කම්භය 10 සිට 20 mm දක්වා දෙගුණ කරන්න. වර්ගඵල අනුපාතය (20 ÷ 10)² = 4 යි.',
  ),
  dial(
    'Press the small piston through 20 mm. Watch the large piston rise. / කුඩා පිස්ටනය 20 mm පහළට ගෙන යන්න. විශාල පිස්ටනය ඉහළ යන අයුරු බලන්න.',
    0,
    40,
    1,
    20,
    'mm',
    'Read the input travel on the left. / වම් පැත්තේ ආදාන දුර බලන්න.',
    'The reference stroke is 20 mm. Both sides sweep the same volume, so the larger piston rises a shorter distance. / නියමිත දුර 20 mm යි. දෙපස විස්ථාපිත පරිමා සමාන නිසා විශාල පිස්ටනය අඩු දුරක් එසවේ.',
  ),
  dial(
    'Calculate how far the large piston rose during that 20 mm stroke. / එම 20 mm චලනයේදී විශාල පිස්ටනය එසවුණු දුර ගණනය කරන්න.',
    0,
    20,
    1,
    5,
    'mm',
    'Divide the input stroke by the area ratio. / ආදාන දුර වර්ගඵල අනුපාතයෙන් බෙදන්න.',
    'Equal volumes mean A₁ × 20 = 4A₁ × distance. The large piston rises 20 ÷ 4 = 5 mm. / පරිමා සමාන නිසා A₁ × 20 = 4A₁ × දුර වේ. විශාල පිස්ටනය 20 ÷ 4 = 5 mm එසවේ.',
  ),
  dial(
    'Set the input force to balance a 120 N load on the large piston. / විශාල පිස්ටනයේ 120 N භාරය සමතුලිත කිරීමට ආදාන බලය සකසන්න.',
    0,
    60,
    1,
    30,
    'N',
    'The ideal output force is four times the input. / පරිපූර්ණ ප්‍රතිදාන බලය ආදාන බලය මෙන් සිව් ගුණයකි.',
    'Equal pressure means four times the area gives four times the force. The required input is 120 ÷ 4 = 30 N. / පීඩනය සමාන නිසා සිව් ගුණයක වර්ගඵලයෙන් සිව් ගුණයක බලයක් ලැබේ. අවශ්‍ය බලය 120 ÷ 4 = 30 N යි.',
  ),
  tool(
    'The piston now feels springy and the lift falls short. What do the bubbles tell you? / දැන් පිස්ටනය ස්ප්‍රිං මෙන් දැනෙන අතර එසවෙන දුර අඩුයි. බුබුළුවලින් පෙන්වන්නේ කුමක්ද?',
    'Trapped air compresses / සිරවූ වාතය සම්පීඩනය වේ|The piston diameter doubles / පිස්ටනයේ විෂ්කම්භය දෙගුණ වේ|The liquid has disappeared / ද්‍රවය නැති වී ඇත',
    'Some movement squeezes the bubbles. / චලනයෙන් කොටසක් බුබුළු හැකිළීමට වැය වේ.',
    'Air compresses more readily than water. Some input volume shrinks the bubbles instead of lifting the piston. The next trial uses a bubble-free circuit. / ජලයට වඩා පහසුවෙන් වාතය සම්පීඩනය වේ. ආදාන පරිමාවෙන් කොටසක් බුබුළු හැකිළීමට වැය වේ. ඊළඟ පරීක්ෂාවේ බුබුළු නැත.',
  ),
  dial(
    'A new 30 mm output piston must rise 4 mm. Set the 10 mm input piston stroke. / නව 30 mm ප්‍රතිදාන පිස්ටනය 4 mm එසවිය යුතුයි. 10 mm ආදාන පිස්ටනයේ දුර සකසන්න.',
    0,
    40,
    1,
    36,
    'mm',
    'The diameter ratio is now 3. Square it. / දැන් විෂ්කම්භ අනුපාතය 3 යි. එහි වර්ගය ගන්න.',
    'Three times the diameter gives nine times the area. To lift 4 mm the input must travel 9 × 4 = 36 mm. / විෂ්කම්භය තුන් ගුණයක් නිසා වර්ගඵලය නව ගුණයකි. 4 mm එසවීමට ආදාන දුර 9 × 4 = 36 mm විය යුතුයි.',
  ),
  tool(
    'Compare the work on both sides of the ideal lift. Which statement fits the readings? / පරිපූර්ණ එසවුමේ දෙපස කාර්යය සසඳන්න. කියවීම්වලට ගැළපෙන්නේ කුමක්ද?',
    'Equal work / කාර්යය සමානයි|Nine times more output work / ප්‍රතිදාන කාර්යය නව ගුණයකි|No output work / ප්‍රතිදාන කාර්යයක් නැත',
    'Multiply force by distance on each side. / දෙපසම බලය දුරින් ගුණ කරන්න.',
    'Input work is 30 × 36 = 1080 N·mm. Output work is 270 × 4 = 1080 N·mm. The extra force costs travel. / ආදාන කාර්යය 30 × 36 = 1080 N·mm යි. ප්‍රතිදාන කාර්යය 270 × 4 = 1080 N·mm යි. වැඩි බලයක් ලැබෙන්නේ අඩු දුරක් චලනය වීමෙනි.',
  ),
];
export const fluidJobs = missions
  .filter((m) => m.zone === 9)
  .map((m) =>
    m.id === 57
      ? {
          ...m,
          actions: pump,
          theorySi:
            'ජලය භ්‍රමකයේ මැදින් ඇතුළු වේ. භ්‍රමණය වන පෙති ජලයට ශක්තිය ලබා දෙයි. බඳ තුළ වේගය අඩු වන විට පීඩනය වැඩි වේ.',
          example:
            'Follow water from the centre to the outer rim and out through the side port. / මැදින් ඇතුළු වන ජලය පිටත දාරය හරහා පැති විවරයෙන් පිටවන අයුරු බලන්න.',
        }
      : {
          ...m,
          actions: lift,
          why: 'In this ideal lift, the pressure change is shared and both pistons displace equal volumes. The wider piston produces more force but moves less.',
          theorySi:
            'මෙම පරිපූර්ණ එසවුමේ පීඩන වෙනස දෙපසටම ලැබේ. පිස්ටන දෙකෙන් විස්ථාපනය වන පරිමා සමානයි. පළල් පිස්ටනය වැඩි බලයක් ලබා දෙන අතර චලනය වන දුර අඩුයි.',
          example:
            'An ideal hydraulic jack trades a long push on a narrow piston for a short lift under a heavy load. / ද්‍රව ජැක්කුවක කුඩා පිස්ටනය දිගු දුරක් තල්ලු කිරීමෙන් විශාල භාරයක් කුඩා දුරක් එසවේ.',
        },
  );
