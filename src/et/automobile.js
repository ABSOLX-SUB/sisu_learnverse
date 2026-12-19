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
  );
const jobs = {
  10: [
    tool(
      'Which end of the rod belongs between the piston bosses? / පිස්ටන් ඇණය සම්බන්ධ වන්නේ දණ්ඩේ කුමන කෙළවරට ද?',
      'Small end / කුඩා කෙළවර|Big end / විශාල කෙළවර|Neither / දෙකම නොවේ',
      'The larger eye turns around the crank pin. / විශාල කෙළවර දඟර අක්ෂයේ ඇණයට සම්බන්ධ වේ.',
    ),
    dial(
      'Slide the blue pin until its centre offset is zero. / නිල් ඇණය මැදට ගෙන එහි විස්ථාපනය බිංදුව කරන්න.',
      -10,
      10,
      1,
      0,
      'mm',
      'Aim for equal ends. / දෙපස දුර සමාන කරන්න.',
    ),
    place(
      'Fit the two retainers on the cutaway model. / ආකෘතියේ දෙපස රැඳවුම් වළලු සවි කරන්න.',
      2,
      'Tap both ends of the blue pin. / නිල් ඇණයේ දෙකෙළවර තෝරන්න.',
    ),
    tool(
      'Which movement should the joint allow? / මෙම සන්ධියෙන් ඉඩ දිය යුතු චලනය කුමක්ද?',
      'Rod pivots on pin / දණ්ඩ ඇණය වටා හැරේ|Pin slides out / ඇණය පිටතට යයි|Rod stays rigid / දණ්ඩ නොසෙල්වේ',
      'The clips keep the pin inside while the rod swings. / වළලු ඇණය රඳවා ගනී. දණ්ඩට හැරිය හැකිය.',
    ),
  ],
  11: [
    tool(
      'When should the model’s breaker gap be measured? / විස්පර්ශක තුඩු පරතරය මනින්නේ කවදා ද?',
      'At maximum opening / උපරිම විවරයේදී|At first contact / මුලින්ම ස්පර්ශ වන විට|When closed / වැසුණු විට',
      'Look for the widest separation. / වැඩිම පරතරය සොයන්න.',
    ),
    dial(
      'Set the left contacts to the training mark of 0.40 mm. / වම්පස තුඩු පරතරය ආදර්ශ අගය වන 0.40 mm කරන්න.',
      0.2,
      0.6,
      0.05,
      0.4,
      'mm',
      '0.40 mm',
    ),
    gap(),
    tool(
      'Which gap changes the voltage needed for a spark? / පුලිඟුව සඳහා අවශ්‍ය වෝල්ටීයතාව වෙනස් කරන පරතරය කුමක්ද?',
      'Plug electrodes / පේනු ඉලෙක්ට්‍රෝඩ|Belt span / පටි පරාසය|Valve clearance / කපාට පරතරය',
      'The spark crosses the plug gap. / පුලිඟුව පේනුවේ ඉලෙක්ට්‍රෝඩ අතර පනී.',
    ),
  ],
  12: [
    tool(
      'Where does this trainer measure belt deflection? / මෙම ආකෘතියේ පටියේ නැමීම මනින්නේ කොතැනද?',
      'Middle of the free span / නිදහස් දිගෙහි මැද|Pulley hub / කප්පියේ කේන්ද්‍රය|Cap seal / මූඩියේ මුද්‍රාව',
      'Choose the unsupported section. / ආධාරක නොමැති කොටස සොයන්න.',
    ),
    dial(
      'Move the probe to the midpoint of the 8–10 mm band. / මිනුම් තුඩ 8–10 mm පරාසයේ මධ්‍ය අගයට ගෙන යන්න.',
      4,
      16,
      1,
      9,
      'mm',
      '(8 + 10) ÷ 2',
    ),
    tool(
      'The detached cap has a torn seal. What could the model lose? / ගැලවූ මූඩියේ මුද්‍රාව ඉරී ඇත. අඩු විය හැක්කේ කුමක් ද?',
      'Held pressure / රඳවාගත් පීඩනය|Pulley diameter / කප්පි විෂ්කම්භය|Belt length / පටි දිග',
      'The seal keeps the test chamber closed. / මුද්‍රාව මඟින් පරීක්ෂණ කුටිය වසා තබයි.',
    ),
  ],
  13: [
    tool(
      'Trace oil from inlet to outlet in this gear pump. / පොම්පය තුළ තෙල් ගමන් කරන මාර්ගය තෝරන්න.',
      'Around the outer teeth / පිටත දත් අතරින්|Through the shafts / අක්ෂ තුළින්|Through meshing teeth / දැති හමුවන තැනින්',
      'Oil travels in the pockets next to the casing. / තෙල් බඳ අසල දැති අතර රැඳී ගමන් කරයි.',
    ),
    dial(
      'Record the largest of three readings, 0.12, 0.18 and 0.14 mm. / 0.12, 0.18 හා 0.14 mm අගයන්ගෙන් විශාලම මිනුම සටහන් කරන්න.',
      0.1,
      0.22,
      0.01,
      0.18,
      'mm',
      '18 > 14 > 12',
    ),
    dial(
      'How far above the 0.15 mm limit is that reading? / එම අගය 0.15 mm සීමාව ඉක්මවන්නේ කොපමණකින් ද?',
      0,
      0.07,
      0.01,
      0.03,
      'mm',
      '0.18 − 0.15',
    ),
    tool(
      'Predict the effect of the extra clearance. / වැඩි පරතරය නිසා ඇති වන ප්‍රතිඵලය තෝරන්න.',
      'More internal leakage / අභ්‍යන්තර කාන්දුව වැඩි වේ|No leakage / කාන්දුවක් නැත|Larger gears / රෝද විශාල වේ',
      'The wider gap lets oil slip back. / විශාල පරතරයෙන් තෙල් ආපසු යයි.',
    ),
  ],
  14: [
    tool(
      'The pushrod enters from the left. Which piston is closest? / තල්ලු දණ්ඩ වමේ සිට ඇතුළු වේ. ඊට ළඟම පිස්ටනය කුමක් ද?',
      'Primary / ප්‍රාථමික|Secondary / ද්විතීයික|Both equally / දෙකම සමානයි',
      'Follow the pushrod to its first piston. / දණ්ඩ මුලින්ම හමුවන පිස්ටනය බලන්න.',
    ),
    place(
      'Add a reservoir feed to each chamber. / එක් එක් කුටියට දියර සැපයුම සම්බන්ධ කරන්න.',
      2,
      'There are two hydraulic paths. / ද්‍රව මාර්ග දෙකක් ඇත.',
    ),
    dial(
      'Return the pistons by the full 18 mm stroke. / පිස්ටන 18 mm සම්පූර්ණ පහර දුර ආපසු ගෙන යන්න.',
      0,
      18,
      1,
      18,
      'mm',
      '18 − 18 = 0',
    ),
    tool(
      'What reopens after full return? / සම්පූර්ණයෙන් ආපසු පැමිණි විට නැවත විවෘත වන්නේ කුමක් ද?',
      'Compensation ports / පූරණ සිදුරු|Spark plug gap / පේනු පරතරය|Pump casing / පොම්ප බඳ',
      'Both chambers can communicate with the reservoir again. / කුටි දෙකම නැවත ටැංකියට සම්බන්ධ වේ.',
    ),
  ],
  15: [
    tool(
      'Which part of the relay does the small button control? / කුඩා බොත්තම පාලනය කරන්නේ පිළියවනයේ කුමන කොටස ද?',
      'Coil / දඟරය|Horn diaphragm / නළා පටලය|Lamp glass / ලාම්පු වීදුරුව',
      'The control path creates a magnetic field. / පාලන පථය චුම්බක ක්ෂේත්‍රයක් ඇති කරයි.',
    ),
    place(
      'Complete both coloured paths on the virtual board. / ආදර්ශ පුවරුවේ වර්ණ පථ දෙක සම්පූර්ණ කරන්න.',
      2,
      'Join both gaps. / හිඩැස් දෙකම සම්බන්ධ කරන්න.',
    ),
    {
      kind: 'switches',
      prompt:
        'Close both paths to light the horn test lamp. / නළා පරීක්ෂණ ලාම්පුව දැල්වීමට පථ දෙකම වසන්න.',
      min: 0,
      target: 3,
      hint: 'The lamp needs both the coil and the load path. / ලාම්පුවට දඟර හා භාර පථ දෙකම අවශ්‍යයි.',
    },
    {
      kind: 'switches',
      prompt:
        'Release just the coil button. Leave the load path connected. / භාර පථය සම්බන්ධව තබා දඟර බොත්තම පමණක් මුදා හරින්න.',
      min: 3,
      target: 2,
      hint: 'Coil off, load connected. / දඟරය අක්‍රියයි. භාරය සම්බන්ධයි.',
    },
  ],
  72: [
    tool(
      'Which seat shows an unbroken contact ring? / අඛණ්ඩ ස්පර්ශ වළල්ලක් ඇති ආසනය කුමක් ද?',
      'Right / දකුණ|Left / වම|Both / දෙකම',
      'Look for the missing gold segment. / රන් වළල්ලේ අඩු කොටස බලන්න.',
    ),
    dial(
      'Set the trainer valve clearance to 0.20 mm. / ආකෘතියේ කපාට පරතරය 0.20 mm කරන්න.',
      0.1,
      0.3,
      0.01,
      0.2,
      'mm',
      '0.20 mm',
    ),
    tool(
      'A second reading is 0.24 mm. Compare it with the target. / දෙවන අගය 0.24 mm යි. ඉලක්කය සමඟ සසඳන්න.',
      '0.04 mm wider / 0.04 mm වැඩියි|0.04 mm narrower / 0.04 mm අඩුයි|Equal / සමානයි',
      '0.24 − 0.20',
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
    ),
    dial(
      'Apply a perpendicular force for 20 N·m at 0.25 m. / 0.25 m දුරින් 20 N·m ලබා ගැනීමට ලම්බ බලය යොදන්න.',
      0,
      120,
      5,
      80,
      'N',
      '20 ÷ 0.25',
    ),
    tool(
      'Release the model brake. What confirms a full return? / ආදර්ශ තිරිංග මුදා හරින්න. සම්පූර්ණ ආපසු පැමිණීම තහවුරු කරන්නේ කුමක් ද?',
      'Zero residual travel / ඉතිරි දුර ශුන්‍යයි|Half travel / දුරින් අඩක්|Lever stays down / ලීවරය පහළම පවතී',
      'Compare the resting position with the start. / මුල් පිහිටීම සමඟ සසඳන්න.',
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
    ),
    tool(
      'Which gauge checks this round electrode gap? / මෙම පේනු පරතරය පරීක්ෂා කරන මිනුම කුමක් ද?',
      'Wire gap gauge / කම්බි ආමානය|Torque wrench / ව්‍යාවර්ත යතුර|Belt gauge / පටි ආමානය',
      'Match a calibrated wire to the gap. / පරතරයට ගැළපෙන කම්බිය සොයන්න.',
    ),
    gap(),
    tool(
      'The points are at 0.40 mm and the plug is at 0.80 mm. What goes in the report? / තුඩු 0.40 mm හා පේනුව 0.80 mm යි. වාර්තා කළ යුත්තේ කුමක් ද?',
      'Two labelled readings / නාම සහිත අගයන් දෙක|Only the mean / මධ්‍යන්‍යය පමණයි|Only the sum / එකතුව පමණයි',
      'These gaps have different functions. / මෙම පරතරවල කාර්යයන් වෙනස් ය.',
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
