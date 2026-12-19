import { missions } from './course.js';
import { dial, place, tool } from './workshop.js';

// Dimensions and clearances are specific to this simulation.
const gap = () =>
  dial(
    'Set the virtual plug to 0.80 mm. / ආදර්ශ පේනුවේ පරතරය 0.80 mm කරන්න.',
    0.65,
    1,
    0.05,
    0.8,
    'mm',
    '0.80 mm = 0.8 mm',
    'The spark crosses the gap between the plug electrodes. The mark on this model is 0.80 mm, the same as 0.8 mm. / පුලිඟුව පනිනුයේ පේනුවේ ඉලෙක්ට්‍රෝඩ අතරිනි. මේ ආකෘතියේ සලකුණ 0.80 mm හෙවත් 0.8 mm වේ.',
  );
const jobs = {
  10: [
    tool(
      'Which end of the rod belongs between the piston bosses? / පිස්ටන් ඇණය සම්බන්ධ වන්නේ දණ්ඩේ කුමන කෙළවරට ද?',
      'Small end / කුඩා කෙළවර|Big end / විශාල කෙළවර|Neither / දෙකම නොවේ',
      'The larger eye turns around the crank pin. / විශාල කෙළවර දඟර අක්ෂයේ ඇණයට සම්බන්ධ වේ.',
      'The piston pin passes through the small end. The big end fits around the crank pin, so it belongs at the other end of the rod. / පිස්ටන් ඇණය දණ්ඩේ කුඩා කෙළවර හරහා යයි. විශාල කෙළවර සම්බන්ධ වන්නේ දඟර අක්ෂයේ ඇණයටයි.',
    ),
    dial(
      'Slide the blue pin until its centre offset is zero. / නිල් ඇණය මැදට ගෙන එහි විස්ථාපනය බිංදුව කරන්න.',
      -10,
      10,
      1,
      0,
      'mm',
      'Aim for equal ends. / දෙපස දුර සමාන කරන්න.',
      'An offset measures distance from the centre. At zero the pin extends equally on both sides. / විස්ථාපනයෙන් මධ්‍යයේ සිට ඇති වෙනස මනිනු ලැබේ. එය බිංදුව වූ විට ඇණයේ දෙපස සමානයි.',
    ),
    place(
      'Fit the two retainers on the cutaway model. / ආකෘතියේ දෙපස රැඳවුම් වළලු සවි කරන්න.',
      2,
      'Tap both ends of the blue pin. / නිල් ඇණයේ දෙකෙළවර තෝරන්න.',
      'A retainer at each end stops the pin sliding out in either direction. / දෙකෙළවරටම රැඳවුම් වළලු යෙදීමෙන් ඇණය දෙපසින්ම පිටතට ලිස්සා යාම වැළකේ.',
    ),
    tool(
      'Which movement should the joint allow? / මෙම සන්ධියෙන් ඉඩ දිය යුතු චලනය කුමක්ද?',
      'Rod pivots on pin / දණ්ඩ ඇණය වටා හැරේ|Pin slides out / ඇණය පිටතට යයි|Rod stays rigid / දණ්ඩ නොසෙල්වේ',
      'The clips keep the pin inside while the rod swings. / වළලු ඇණය රඳවා ගනී. දණ්ඩට හැරිය හැකිය.',
      'The piston travels straight while the crank turns. The rod must pivot on the pin to follow both movements. / පිස්ටනය කෙළින් ගමන් කරන අතර දඟර අක්ෂය භ්‍රමණය වේ. එම චලන දෙකටම ගැළපීමට දණ්ඩ ඇණය වටා හැරිය යුතුයි.',
    ),
  ],
  11: [
    tool(
      'When should the model’s breaker gap be measured? / විස්පර්ශක තුඩු පරතරය මනින්නේ කවදා ද?',
      'At maximum opening / උපරිම විවරයේදී|At first contact / මුලින්ම ස්පර්ශ වන විට|When closed / වැසුණු විට',
      'Look for the widest separation. / වැඩිම පරතරය සොයන්න.',
      'The cam opens the points progressively. Only the highest part of the lobe gives the full gap. Measuring earlier gives a smaller reading. / කැමය කැරකෙන විට තුඩු ක්‍රමයෙන් විවෘත වේ. උපරිම පරතරය ලැබෙන්නේ කැමයේ උසම තැනදීය. කලින් මැන්නොත් අඩු අගයක් ලැබේ.',
    ),
    dial(
      'Set the left contacts to the training mark of 0.40 mm. / වම්පස තුඩු පරතරය ආදර්ශ අගය වන 0.40 mm කරන්න.',
      0.2,
      0.6,
      0.05,
      0.4,
      'mm',
      '0.40 mm',
      'These are the breaker points on the left. At maximum opening this model specifies 0.40 mm, which equals 0.4 mm. / වම්පස ඇත්තේ විස්පර්ශක තුඩුයි. උපරිම විවරයේදී මේ ආකෘතියේ පරතරය 0.40 mm හෙවත් 0.4 mm වේ.',
    ),
    gap(),
    tool(
      'Which gap changes the voltage needed for a spark? / පුලිඟුව සඳහා අවශ්‍ය වෝල්ටීයතාව වෙනස් කරන පරතරය කුමක්ද?',
      'Plug electrodes / පේනු ඉලෙක්ට්‍රෝඩ|Belt span / පටි පරාසය|Valve clearance / කපාට පරතරය',
      'The spark crosses the plug gap. / පුලිඟුව පේනුවේ ඉලෙක්ට්‍රෝඩ අතර පනී.',
      'A spark jumps between the plug electrodes. A wider air gap usually needs a higher voltage for the spark to jump. / පුලිඟුව පේනුවේ ඉලෙක්ට්‍රෝඩ අතරින් පනී. වායු පරතරය වැඩි නම් සාමාන්‍යයෙන් වැඩි වෝල්ටීයතාවක් අවශ්‍ය වේ.',
    ),
  ],
  12: [
    tool(
      'Where does this trainer measure belt deflection? / මෙම ආකෘතියේ පටියේ නැමීම මනින්නේ කොතැනද?',
      'Middle of the free span / නිදහස් දිගෙහි මැද|Pulley hub / කප්පියේ කේන්ද්‍රය|Cap seal / මූඩියේ මුද්‍රාව',
      'Choose the unsupported section. / ආධාරක නොමැති කොටස සොයන්න.',
      'The pulleys support the belt at its ends. The midpoint is equally far from both supports and gives a consistent place to compare deflection. / කප්පි දෙපසින් පටියට ආධාර සපයයි. මැද ලක්ෂ්‍යය ආධාර දෙකටම සමාන දුරින් ඇති නිසා එතැනදී නැමීම් සැසඳිය හැකිය.',
    ),
    dial(
      'Move the probe to the midpoint of the 8–10 mm band. / මිනුම් තුඩ 8–10 mm පරාසයේ මධ්‍ය අගයට ගෙන යන්න.',
      4,
      16,
      1,
      9,
      'mm',
      '(8 + 10) ÷ 2',
      'The midpoint lies equally far from both limits. Add 8 and 10, then divide by 2 to get 9 mm. / මැද අගය සීමා දෙකටම සමාන දුරින් ඇත. (8 + 10) ÷ 2 = 9 mm වේ.',
    ),
    tool(
      'The detached cap has a torn seal. What could the model lose? / ගැලවූ මූඩියේ මුද්‍රාව ඉරී ඇත. අඩු විය හැක්කේ කුමක් ද?',
      'Held pressure / රඳවාගත් පීඩනය|Pulley diameter / කප්පි විෂ්කම්භය|Belt length / පටි දිග',
      'The seal keeps the test chamber closed. / මුද්‍රාව මඟින් පරීක්ෂණ කුටිය වසා තබයි.',
      'The seal closes the test chamber. A tear gives air an escape path, so the model loses pressure. / මුද්‍රාවෙන් පරීක්ෂණ කුටිය වැසේ. ඉරීමක් නිසා වාතය පිටවී පීඩනය අඩු වේ.',
    ),
  ],
  13: [
    tool(
      'Trace oil from inlet to outlet in this gear pump. / පොම්පය තුළ තෙල් ගමන් කරන මාර්ගය තෝරන්න.',
      'Around the outer teeth / පිටත දත් අතරින්|Through the shafts / අක්ෂ තුළින්|Through meshing teeth / දැති හමුවන තැනින්',
      'Oil travels in the pockets next to the casing. / තෙල් බඳ අසල දැති අතර රැඳී ගමන් කරයි.',
      'Oil fills pockets between the gear teeth and casing. Those pockets carry it around the outside until the teeth mesh and push it out. / දැති හා බඳ අතර හිඩැස් තෙල්වලින් පිරේ. ඒවා තෙල් පිටත වටයෙන් ගෙන යයි. දැති එකිනෙකට බැඳෙන විට තෙල් පිටතට තල්ලු වේ.',
    ),
    dial(
      'Record the largest of three readings, 0.12, 0.18 and 0.14 mm. / 0.12, 0.18 හා 0.14 mm අගයන්ගෙන් විශාලම මිනුම සටහන් කරන්න.',
      0.1,
      0.22,
      0.01,
      0.18,
      'mm',
      '18 > 14 > 12',
      'Compare hundredths of a millimetre. Of 12, 18 and 14 hundredths, 18 is largest, so record 0.18 mm. / මිලිමීටරයක සියයෙන් කොටස් 12, 18 සහ 14 සසඳන්න. වැඩිම අගය 18 නිසා 0.18 mm සටහන් කරන්න.',
    ),
    dial(
      'How far above the 0.15 mm limit is that reading? / එම අගය 0.15 mm සීමාව ඉක්මවන්නේ කොපමණකින් ද?',
      0,
      0.07,
      0.01,
      0.03,
      'mm',
      '0.18 − 0.15',
      'The excess is the measured clearance minus the limit. Subtract 0.15 from 0.18 to get 0.03 mm. / වැඩි ප්‍රමාණය සොයන්නේ මිනුමෙන් සීමාව අඩු කිරීමෙනි. 0.18 − 0.15 = 0.03 mm යි.',
    ),
    tool(
      'Predict the effect of the extra clearance. / වැඩි පරතරය නිසා ඇති වන ප්‍රතිඵලය තෝරන්න.',
      'More internal leakage / අභ්‍යන්තර කාන්දුව වැඩි වේ|No leakage / කාන්දුවක් නැත|Larger gears / රෝද විශාල වේ',
      'The wider gap lets oil slip back. / විශාල පරතරයෙන් තෙල් ආපසු යයි.',
      'A wider clearance gives oil a larger path back towards the inlet. Less of it reaches the outlet. / පරතරය වැඩි වන විට තෙල් ආපසු ඇතුළු වන පැත්තට කාන්දු වීමට වැඩි ඉඩක් ලැබේ. පිටවන තෙල් ප්‍රමාණය අඩු වේ.',
    ),
  ],
  14: [
    tool(
      'The pushrod enters from the left. Which piston is closest? / තල්ලු දණ්ඩ වමේ සිට ඇතුළු වේ. ඊට ළඟම පිස්ටනය කුමක් ද?',
      'Primary / ප්‍රාථමික|Secondary / ද්විතීයික|Both equally / දෙකම සමානයි',
      'Follow the pushrod to its first piston. / දණ්ඩ මුලින්ම හමුවන පිස්ටනය බලන්න.',
      'The pushrod acts directly on the primary piston. Follow the rod from the left to the first piston it touches. / තල්ලු දණ්ඩ සෘජුවම ක්‍රියා කරන්නේ ප්‍රාථමික පිස්ටනය මතයි. වමේ සිට දණ්ඩ මුලින්ම ස්පර්ශ කරන පිස්ටනය බලන්න.',
    ),
    place(
      'Add a reservoir feed to each chamber. / එක් එක් කුටියට දියර සැපයුම සම්බන්ධ කරන්න.',
      2,
      'There are two hydraulic paths. / ද්‍රව මාර්ග දෙකක් ඇත.',
      'Each hydraulic chamber needs its own feed from the reservoir. One connection cannot supply both separate paths. / එක් එක් ද්‍රව කුටියට ටැංකියෙන් වෙනම සැපයුමක් අවශ්‍ය වේ. එක් සම්බන්ධතාවකින් වෙන් වූ පථ දෙකම පිරවිය නොහැකිය.',
    ),
    dial(
      'Return the pistons by the full 18 mm stroke. / පිස්ටන 18 mm සම්පූර්ණ පහර දුර ආපසු ගෙන යන්න.',
      0,
      18,
      1,
      18,
      'mm',
      '18 − 18 = 0',
      'The stroke is 18 mm. Returning all 18 mm leaves 18 − 18 = 0 mm of travel. / මුළු ගමන් දුර 18 mm යි. සම්පූර්ණයෙන් ආපසු පැමිණි විට ඉතිරි දුර 18 − 18 = 0 mm වේ.',
    ),
    tool(
      'What reopens after full return? / සම්පූර්ණයෙන් ආපසු පැමිණි විට නැවත විවෘත වන්නේ කුමක් ද?',
      'Compensation ports / පූරණ සිදුරු|Spark plug gap / පේනු පරතරය|Pump casing / පොම්ප බඳ',
      'Both chambers can communicate with the reservoir again. / කුටි දෙකම නැවත ටැංකියට සම්බන්ධ වේ.',
      'At rest the piston seals uncover the compensation ports. Fluid can then move between each chamber and the reservoir. / පිස්ටන ආපසු පැමිණි විට මුද්‍රාවලින් වැසුණු පූරණ සිදුරු විවෘත වේ. එවිට කුටි හා ටැංකිය අතර ද්‍රවය ගමන් කළ හැකිය.',
    ),
  ],
  15: [
    tool(
      'Which part of the relay does the small button control? / කුඩා බොත්තම පාලනය කරන්නේ පිළියවනයේ කුමන කොටස ද?',
      'Coil / දඟරය|Horn diaphragm / නළා පටලය|Lamp glass / ලාම්පු වීදුරුව',
      'The control path creates a magnetic field. / පාලන පථය චුම්බක ක්ෂේත්‍රයක් ඇති කරයි.',
      'The button sends a small current through the coil. Its magnetic field closes the contacts in the separate load circuit. / බොත්තමෙන් දඟරය හරහා කුඩා ධාරාවක් ගලා යයි. එහි චුම්බක ක්ෂේත්‍රයෙන් වෙනම භාර පරිපථයේ ස්පර්ශක වැසේ.',
    ),
    place(
      'Complete both coloured paths on the virtual board. / ආදර්ශ පුවරුවේ වර්ණ පථ දෙක සම්පූර්ණ කරන්න.',
      2,
      'Join both gaps. / හිඩැස් දෙකම සම්බන්ධ කරන්න.',
      'The coil and the lamp have separate circuits. Each coloured gap needs its own link. / දඟරයට හා ලාම්පුවට වෙනම පරිපථ ඇත. එක් එක් වර්ණ පථයේ හිඩැසට වෙනම සම්බන්ධයක් අවශ්‍ය වේ.',
    ),
    {
      kind: 'switches',
      prompt:
        'Close both paths to light the horn test lamp. / නළා පරීක්ෂණ ලාම්පුව දැල්වීමට පථ දෙකම වසන්න.',
      min: 0,
      target: 3,
      reason:
        'Closing the coil circuit pulls the relay contacts together. The lamp lights only if the load path is also closed. / දඟර පරිපථය වැසූ විට පිළියවනයේ ස්පර්ශක වැසේ. ලාම්පුව දැල්වීමට භාර පථයත් වැසී තිබිය යුතුයි.',
      hint: 'The lamp needs both the coil and the load path. / ලාම්පුවට දඟර හා භාර පථ දෙකම අවශ්‍යයි.',
    },
    {
      kind: 'switches',
      prompt:
        'Release just the coil button. Leave the load path connected. / භාර පථය සම්බන්ධව තබා දඟර බොත්තම පමණක් මුදා හරින්න.',
      min: 3,
      target: 2,
      reason:
        'Releasing the coil opens the relay contacts. The lamp goes out even though the load path is still connected. / දඟර බොත්තම මුදා හැරිය විට පිළියවනයේ ස්පර්ශක විවෘත වේ. භාර පථය සම්බන්ධව තිබුණත් ලාම්පුව නිවේ.',
      hint: 'Coil off, load connected. / දඟරය අක්‍රියයි. භාරය සම්බන්ධයි.',
    },
  ],
  72: [
    tool(
      'Which seat shows an unbroken contact ring? / අඛණ්ඩ ස්පර්ශ වළල්ලක් ඇති ආසනය කුමක් ද?',
      'Right / දකුණ|Left / වම|Both / දෙකම',
      'Look for the missing gold segment. / රන් වළල්ලේ අඩු කොටස බලන්න.',
      'Follow the gold mark all the way around. The right ring is continuous, while the gap on the left shows a loss of contact. / රන් සලකුණ වටේටම බලන්න. දකුණු වළල්ල අඛණ්ඩයි. වම් වළල්ලේ හිඩැසෙන් ස්පර්ශය නැති තැන පෙනේ.',
    ),
    dial(
      'Set the trainer valve clearance to 0.20 mm. / ආකෘතියේ කපාට පරතරය 0.20 mm කරන්න.',
      0.1,
      0.3,
      0.01,
      0.2,
      'mm',
      '0.20 mm',
      'The training mark is twenty hundredths of a millimetre. That is 0.20 mm, the same as 0.2 mm. / ආකෘතියේ සලකුණ මිලිමීටරයක සියයෙන් කොටස් 20 යි. එනම් 0.20 mm හෙවත් 0.2 mm වේ.',
    ),
    tool(
      'A second reading is 0.24 mm. Compare it with the target. / දෙවන අගය 0.24 mm යි. ඉලක්කය සමඟ සසඳන්න.',
      '0.04 mm wider / 0.04 mm වැඩියි|0.04 mm narrower / 0.04 mm අඩුයි|Equal / සමානයි',
      '0.24 − 0.20',
      'Subtract the target from the reading. The difference is positive, 0.24 − 0.20 = +0.04 mm, so the gap is wider. / මිනුමෙන් ඉලක්කය අඩු කරන්න. 0.24 − 0.20 = +0.04 mm යි. වෙනස ධන නිසා පරතරය වැඩියි.',
    ),
  ],
  73: [
    dial(
      'Set the lever to 25 cm in metres. / ලීවරයේ දිග 25 cm ට සමාන මීටර් ගණනට සකසන්න.',
      0.1,
      0.5,
      0.05,
      0.25,
      'm',
      '25 ÷ 100',
      'One metre contains 100 cm. Divide 25 by 100 to convert the lever length to 0.25 m. / මීටරයකට සෙන්ටිමීටර 100 යි. 25 ÷ 100 = 0.25 m යි.',
    ),
    dial(
      'Apply a perpendicular force for 20 N·m at 0.25 m. / 0.25 m දුරින් 20 N·m ලබා ගැනීමට ලම්බ බලය යොදන්න.',
      0,
      120,
      5,
      80,
      'N',
      '20 ÷ 0.25',
      'Torque equals perpendicular force times lever length. Divide 20 N·m by 0.25 m to get 80 N. / ව්‍යාවර්තය යනු ලම්බ බලය හා ලීවර දිගෙහි ගුණිතයයි. 20 N·m ÷ 0.25 m = 80 N යි.',
    ),
    tool(
      'Release the model brake. What confirms a full return? / ආදර්ශ තිරිංග මුදා හරින්න. සම්පූර්ණ ආපසු පැමිණීම තහවුරු කරන්නේ කුමක් ද?',
      'Zero residual travel / ඉතිරි දුර ශුන්‍යයි|Half travel / දුරින් අඩක්|Lever stays down / ලීවරය පහළම පවතී',
      'Compare the resting position with the start. / මුල් පිහිටීම සමඟ සසඳන්න.',
      'A full return brings the piston back to its starting position. Any remaining travel means it has stopped short. / සම්පූර්ණයෙන් ආපසු පැමිණි විට පිස්ටනය මුල් ස්ථානයට ළඟා වේ. ඉතිරි දුරක් ඇත්නම් එය අතරමඟ නතර වී ඇත.',
    ),
  ],
  80: [
    dial(
      'Mock exam · The plug reads 0.95 mm. Record the excess over 0.85 mm. / ආදර්ශ විභාගය · පේනු පරතරය 0.95 mm නම් 0.85 mm ට වැඩි ප්‍රමාණය සොයන්න.',
      0,
      0.15,
      0.01,
      0.1,
      'mm',
      '0.95 − 0.85',
      'Subtract the upper limit from the measured gap. The excess is 0.95 − 0.85 = 0.10 mm. / මනින ලද පරතරයෙන් ඉහළ සීමාව අඩු කරන්න. වැඩි ප්‍රමාණය 0.95 − 0.85 = 0.10 mm වේ.',
    ),
    tool(
      'Which gauge checks this round electrode gap? / මෙම පේනු පරතරය පරීක්ෂා කරන මිනුම කුමක් ද?',
      'Wire gap gauge / කම්බි ආමානය|Torque wrench / ව්‍යාවර්ත යතුර|Belt gauge / පටි ආමානය',
      'Match a calibrated wire to the gap. / පරතරයට ගැළපෙන කම්බිය සොයන්න.',
      'The calibrated wire has a known diameter. The wire that just fits between the electrodes indicates the gap. / මිනුම් කම්බියේ විෂ්කම්භය දන්නා අගයකි. ඉලෙක්ට්‍රෝඩ අතරට හරියටම ගැළපෙන කම්බියෙන් පරතරය දැනගත හැකිය.',
    ),
    gap(),
    tool(
      'The points are at 0.40 mm and the plug is at 0.80 mm. What goes in the report? / තුඩු 0.40 mm හා පේනුව 0.80 mm යි. වාර්තා කළ යුත්තේ කුමක් ද?',
      'Two labelled readings / නාම සහිත අගයන් දෙක|Only the mean / මධ්‍යන්‍යය පමණයි|Only the sum / එකතුව පමණයි',
      'These gaps have different functions. / මෙම පරතරවල කාර්යයන් වෙනස් ය.',
      'The breaker points and plug have different functions. Recording each gap separately lets you compare each with its own target. / විස්පර්ශක තුඩු හා පේනුවේ කාර්යයන් වෙනස්ය. පරතර වෙන වෙනම ලියූ විට එක් එක් අගය අදාළ ඉලක්කය සමඟ සැසඳිය හැකිය.',
    ),
  ],
};
const theory = {
  10: 'පිස්ටන් ඇණය හරහා බලය දණ්ඩට ලැබේ. රැඳවුම් වළලු ඇණය රඳවා ගන්නා අතර දණ්ඩට ඇණය වටා හැරිය හැකිය.',
  11: 'විස්පර්ශක තුඩු පරතරය ඒවා වැසී පවතින කෝණයට බලපායි. පේනු පරතරය පුලිඟුවට අවශ්‍ය වෝල්ටීයතාවට බලපායි.',
  12: 'පටි ආතතිය ලිස්සා යාමට බලපායි. විකිරක මූඩිය නියමිත පීඩනය තෙක් පීඩනය රඳවා ගනී.',
  13: 'තෙල් දැති හා බඳ අතරින් ගමන් කරයි. පරතරය වැඩි වීමෙන් අභ්‍යන්තර කාන්දුව වැඩි වේ.',
  14: 'පිස්ටන දෙක වෙන වෙනම කුටි දෙකක් සාදයි. ආපසු පැමිණි විට පූරණ සිදුරු විවෘත වේ.',
  15: 'බොත්තම දඟර ධාරාව පාලනය කරයි. දඟරය ක්‍රියාත්මක වූ විට ස්පර්ශක වැසී භාරයට ධාරාව ගලා යයි.',
  72: 'සම්පූර්ණ වළල්ල ආසනය වටා ස්පර්ශය පෙන්වයි. කපාට පරතරය වෙනම මැනිය යුතුය.',
  73: 'ව්‍යාවර්තය යනු ලම්බ බලය හා හැරවුම් ලක්ෂ්‍යයට ඇති දුරේ ගුණිතයයි. බලය සෙවීමට ව්‍යාවර්තය දුරෙන් බෙදන්න.',
};
export const autoJobs = missions
  .filter((m) => m.zone === 1)
  .map((m) => ({
    ...m,
    si: m.id === 80 ? 'ජ්වලන පරීක්ෂණය' : m.si,
    why:
      m.why ||
      (m.id === 72
        ? 'A continuous mark shows contact around the seat. The valve clearance is a separate measurement.'
        : 'Torque equals the perpendicular force times the lever length. A shorter lever needs more force for the same torque.'),
    actions: jobs[m.id],
    theorySi: theory[m.id === 80 ? 11 : m.id],
  }));
