import { missions } from './course.js';
import { dial, place, tool } from './workshop.js';

export const pairs = ['AB', 'AC', 'AD', 'BC', 'BD', 'CD'];
export const resistance = [8, null, null, null, null, 19];
export const rotation = (bits) => (bits === 1 || bits === 2 ? -1 : 1);
export const speed = (amps) => Math.round(2100 - (amps - 0.12) * 2500);
export const loads = [
  { ohms: 100, volts: 4 },
  { ohms: 50, volts: 3.6 },
];
export const orders = ['ABC', 'ACB', 'BCA'];
const reverse = (labels, start, target, prompt, hint, reason) => ({
  kind: 'switches',
  labels,
  states: ['+', '−'],
  start,
  target,
  prompt,
  hint,
  reason,
});
const ac = ['M', 'A'],
  dc = ['F', 'A'];

const plans = {
  36: [
    'ප්‍රධාන හා සහායක එතුම්වල ධාරා අතර කලා වෙනසක් ඇති කිරීමට ධාරිත්‍රකය උපකාරී වේ. මෙයින් ආරම්භක ව්‍යාවර්තයක් ලැබේ.',
    'A finite reading shows a path. The model diagram tells you its role. / සීමිත කියවීමකින් පථයක් ඇති බව පෙනේ. එහි කාර්යය ආකෘතියේ සටහනෙන් හඳුනාගන්න.',
    {
      ...place(
        'Test all six pairs on the virtual meter. Each pad saves one reading. / අනුකරණ මීටරයෙන් යුගල හයම මනින්න. එක් බොත්තමකින් එක් කියවීමක් සටහන් වේ.',
        6,
        'Tap the untested pairs. / නොමැනූ යුගල තෝරන්න.',
        'Four terminals give six distinct pairs. AB and BA are the same test. / අග්‍ර හතරකින් වෙනස් යුගල හයක් ලැබේ. AB හා BA එකම පරීක්ෂාවයි.',
      ),
      pads: pairs,
    },
    tool(
      'Which pairs have continuous paths? / අඛණ්ඩ පථ ඇත්තේ කුමන යුගලවලද?',
      'AB + CD|AC + BD|AD + BC',
      'Look for numbers in ohms. / ඕම් අගයන් සොයන්න.',
      'AB reads 8 Ω and CD reads 19 Ω. The four other pairs read open, so they do not link the two windings. / AB අගය 8 Ω හා CD අගය 19 Ω යි. අනෙක් යුගල හතර විවෘත බැවින් එතුම් දෙක අතර සම්බන්ධයක් නැහැ.',
    ),
    tool(
      'This model’s diagram identifies AB as main. Which is the auxiliary winding? / ආකෘතියේ ප්‍රධාන එතුම AB නම් සහායක එතුම කුමක්ද?',
      'CD · 19 Ω|AB · 8 Ω|AD',
      'Choose the other continuous pair. / අඛණ්ඩ අනෙක් යුගලය තෝරන්න.',
      'The diagram confirms AB as main, leaving CD as auxiliary. Resistance alone cannot name the windings on every design. / සටහන අනුව AB ප්‍රධාන බැවින් CD සහායකයි. ප්‍රතිරෝධයෙන් පමණක් සෑම මෝටරයකම එතුම් නම් කළ නොහැකියි.',
    ),
    tool(
      'What does the capacitor change in the auxiliary branch? / සහායක ශාඛාවේ ධාරිත්‍රකය වෙනස් කරන්නේ කුමක්ද?',
      'Current phase / ධාරාවේ කලාව|Number of poles / ධ්‍රැව ගණන|Shaft length / අක්ෂයේ දිග',
      'Compare the timing of the two currents. / ධාරා දෙකේ කාල වෙනස බලන්න.',
      'The auxiliary current shifts in phase relative to the main current. The two windings then produce starting torque. / ප්‍රධාන ධාරාවට සාපේක්ෂව සහායක ධාරාවේ කලාව වෙනස් වේ. එතුම් දෙකෙන් ආරම්භක ව්‍යාවර්තය ලැබේ.',
    ),
  ],
  37: [
    'භ්‍රමණ දිශාව එතුම් දෙකේ සාපේක්ෂ ධ්‍රැවීයතාව මත රඳා පවතී. සසඳන විට එකම අගයෙන් බලන්න.',
    'The simulator keeps the same shaft end in view. Each sign change starts a fresh trial. / අනුකරණයේ එකම අක්ෂ අගය පෙනේ. ලකුණක් මාරු කරන විට නව පරීක්ෂාවක් ඇරඹේ.',
    tool(
      'Read the starting direction from the marked shaft end. / ලකුණු කළ අක්ෂ අගයෙන් ආරම්භක දිශාව කියවන්න.',
      'Clockwise / දක්ෂිණාවර්ත|Anticlockwise / වාමාවර්ත|Stationary / නිශ්චලයි',
      'Follow the curved arrow. / වක්‍ර ඊතලය බලන්න.',
      'The reference arrow runs clockwise when M and A are both positive in this model. Keep this viewing end fixed. / මෙම ආකෘතියේ M හා A ධන විට ඊතලය දක්ෂිණාවර්තයි. එකම අගයෙන් බලන්න.',
    ),
    reverse(
      ac,
      0,
      2,
      'Reverse the virtual start using only the auxiliary sign A. / සහායක A ලකුණ පමණක් මාරු කර ආරම්භක දිශාව හරවන්න.',
      'Leave M positive. / M ධනව තබන්න.',
      'M stays positive and A becomes negative. Reversing one winding flips their relative polarity. / M ධනව තබා A ඍණ කරන්න. එක් එතුමක් මාරු කළ විට සාපේක්ෂ ධ්‍රැවීයතාව මාරු වේ.',
    ),
    reverse(
      ac,
      2,
      3,
      'Now set both signs opposite to the original + + trial. / දැන් මුල් + + අවස්ථාවට විරුද්ධව ලකුණු දෙකම සකසන්න.',
      'A is already negative. / A දැනටමත් ඍණයි.',
      'A is already reversed. Set M negative too. The two signs match again, restoring the initial direction. / A දැනටමත් ඍණයි. M ද ඍණ කළ විට ලකුණු දෙක යළි ගැළපී මුල් දිශාව ලැබේ.',
    ),
    tool(
      'Why do + + and − − give the same direction? / + + හා − − අවස්ථා දෙකේ දිශාව සමාන ඇයි?',
      'Relative polarity is unchanged / සාපේක්ෂ ධ්‍රැවීයතාව එකමයි|The capacitor vanishes / ධාරිත්‍රකය නැති වේ|The shaft stops / අක්ෂය නවතී',
      'Compare one sign with the other. / ලකුණු දෙක සසඳන්න.',
      'Both signs change together. Their relationship stays the same, so the starting direction is unchanged. / ලකුණු දෙකම එකවර මාරු වුවත් ඒවායේ සම්බන්ධය එකමයි. ආරම්භක දිශාව වෙනස් නොවේ.',
    ),
  ],
  38: [
    'තෙකලා ධාරාවල ධන උපරිම අනුපිළිවෙළ අනුව චුම්බක ක්ෂේත්‍රයේ භ්‍රමණ දිශාව තීරණය වේ.',
    'ABC, BCA and CAB follow the same cycle. Start reading at a different peak to see it. / ABC, BCA හා CAB එකම චක්‍රයයි. වෙනත් උපරිමයකින් කියවීම අරඹන්න.',
    tool(
      'Read the three marked positive peaks from left to right. / ලකුණු කළ ධන උපරිම තුන වමේ සිට දකුණට කියවන්න.',
      'ABC|ACB|BAC',
      'Follow the peaks in time order. / කාලය අනුව උපරිම බලන්න.',
      'A peaks first, B second and C third. ABC is our reference sequence. / A පළමුවත් B දෙවනුවත් C තෙවනුවත් උපරිම වේ. ABC යොමු අනුපිළිවෙළයි.',
    ),
    tool(
      'The simulation has exchanged B and C. How does ACB compare with ABC? / B හා C මාරු කර ඇත. ABC සමඟ සසඳන විට ACB හි දිශාව කෙසේද?',
      'Opposite / ප්‍රතිවිරුද්ධයි|Same / සමානයි|No rotating field / භ්‍රමණ ක්ෂේත්‍රයක් නැහැ',
      'Which letter follows A? / A ට පසු එන්නේ කුමක්ද?',
      'After A comes C instead of B. Exchanging one pair reverses the rotating field. / A ට පසු දැන් C එයි. යුගලයක් මාරු කළ විට ක්ෂේත්‍රයේ භ්‍රමණ දිශාව මාරු වේ.',
    ),
    tool(
      'Start at B and read BCA. What changed compared with ABC? / B සිට BCA කියවන්න. ABC ට සාපේක්ෂව වෙනස් වූයේ කුමක්ද?',
      'Starting point only / ආරම්භය පමණයි|Direction / දිශාව|Frequency / සංඛ්‍යාතය',
      'Repeat ABC twice. / ABC දෙවරක් ලියන්න.',
      'ABCABC contains BCA in order. A cyclic shift keeps the original direction. / ABCABC තුළ BCA අනුපිළිවෙළට ඇත. චක්‍රීය මාරුවකින් දිශාව වෙනස් නොවේ.',
    ),
    dial(
      'Calculate field speed for 50 Hz and four poles. / 50 Hz හා ධ්‍රැව හතරක් සඳහා ක්ෂේත්‍ර වේගය සොයන්න.',
      500,
      3000,
      50,
      1500,
      'rpm',
      'Field speed = 120 × frequency ÷ poles. / ක්ෂේත්‍ර වේගය = 120 × සංඛ්‍යාතය ÷ ධ්‍රැව ගණන.',
      '120 × 50 ÷ 4 = 1500 rpm. This is the field speed. A loaded induction motor normally turns a little slower. / 120 × 50 ÷ 4 = 1500 rpm යනු ක්ෂේත්‍ර වේගයයි. භාරයක් සහිත ප්‍රේරණ මෝටරය සාමාන්‍යයෙන් මඳක් සෙමින් හැරේ.',
    ),
  ],
  39: [
    'ආමේචර ධාරාව අනුව ව්‍යාවර්තය වෙනස් වේ. වේගය සසඳන විට භාරය හා වෝල්ටීයතාව ගැනත් සලකන්න.',
    'This fixed-voltage test increases the load. A voltage sweep at a fixed load is a different experiment. / මෙහි වෝල්ටීයතාව ස්ථිරව තබා භාරය වැඩි කරයි. භාරය ස්ථිරව තබා වෝල්ටීයතාව වෙනස් කිරීම වෙනත් පරීක්ෂාවකි.',
    tool(
      'To plot speed against armature current, which quantity belongs on the horizontal axis? / ආමේචර ධාරාවට එරෙහිව වේගය ඇඳීමට තිරස් අක්ෂයට යොදන්නේ කුමක්ද?',
      'Current · A / ධාරාව · A|Speed · rpm / වේගය · rpm|Voltage · V / වෝල්ටීයතාව · V',
      'Speed is the vertical reading. / වේගය සිරස් අක්ෂයේය.',
      'Current goes on the horizontal axis and speed on the vertical axis. Here voltage stays fixed as load changes. / තිරස් අක්ෂයේ ධාරාවත් සිරස් අක්ෂයේ වේගයත් යොදයි. මෙහි භාරය වෙනස් වන විට වෝල්ටීයතාව ස්ථිරයි.',
    ),
    dial(
      'Move the graph marker to the current at 2000 rpm. / 2000 rpm ට අදාළ ධාරාවට ප්‍රස්තාර ලකුණ ගෙන යන්න.',
      0.12,
      0.2,
      0.01,
      0.16,
      'A',
      'Look halfway between the two endpoints. / අන්ත දෙකේ මැද බලන්න.',
      'The midpoint of 0.12 A and 0.20 A is 0.16 A. On this straight line it corresponds to 2000 rpm. / 0.12 A හා 0.20 A අතර මැද 0.16 A යි. මෙම සරල රේඛාවේ එය 2000 rpm ට ගැළපේ.',
    ),
    dial(
      'Find the drop in speed between 0.12 A and 0.20 A. / 0.12 A සිට 0.20 A දක්වා වේගය අඩු වූ ප්‍රමාණය සොයන්න.',
      0,
      400,
      25,
      200,
      'rpm',
      'Subtract the final speed from the first. / මුල් වේගයෙන් අවසන් වේගය අඩු කරන්න.',
      '2100 − 1900 = 200 rpm. The question asks for the change, so use the difference. / 2100 − 1900 = 200 rpm යි. වෙනස ඇසූ නිසා අගයන් අඩු කරන්න.',
    ),
    tool(
      'At fixed voltage, why can current rise while speed falls? / ස්ථිර වෝල්ටීයතාවක වේගය අඩුවන විට ධාරාව වැඩි විය හැක්කේ ඇයි?',
      'Load needs more torque / භාරයට වැඩි ව්‍යාවර්තයක් අවශ්‍යයි|Voltage rises / වෝල්ටීයතාව වැඩි වේ|Load disappears / භාරය නැති වේ',
      'Think about the resisting load. / ප්‍රතිරෝධී භාරය ගැන සිතන්න.',
      'The heavier load slows the shaft, reducing back EMF. More current then produces more torque in this permanent magnet motor. / භාරයෙන් අක්ෂය මන්දගාමී වී ප්‍රති විද්‍යුත්ගාමක බලය අඩු වේ. වැඩි ධාරාවෙන් වැඩි ව්‍යාවර්තයක් ලැබේ.',
    ),
  ],
  40: [
    'චුම්බක ක්ෂේත්‍රයක සන්නායකයක් චලනය වන විට වෝල්ටීයතාවක් ප්‍රේරණය වේ. එකම වේගයේදී භාර ප්‍රතිරෝධය අඩු කළ විට ධාරාව වැඩි විය හැක.',
    'With the load disconnected, a spinning generator can show voltage while delivering no current. / භාරය විසන්ධි කළ විට භ්‍රමණය වන ජනකයේ වෝල්ටීයතාවක් තිබුණත් භාරයට ධාරාවක් නොලැබේ.',
    tool(
      'Which quantity must stay constant to isolate the effect of changing the load? / භාරයේ බලපෑම පමණක් සසඳන්නට නියතව තබා ගත යුත්තේ කුමක්ද?',
      'Drive speed / ධාවන වේගය|Load resistance / භාර ප්‍රතිරෝධය|Output current / ප්‍රතිදාන ධාරාව',
      'Watch the shared shaft. / පොදු අක්ෂය දෙස බලන්න.',
      'Speed affects induced voltage. Hold the shaft speed steady so that the only change you make is the load. / ප්‍රේරිත වෝල්ටීයතාවට වේගය බලපායි. අක්ෂයේ වේගය නියතව තබා භාරය පමණක් වෙනස් කරන්න.',
    ),
    dial(
      'Find the load current in mA for 4 V across 100 Ω. / 100 Ω භාරයට 4 V ලැබේ. ධාරාව mA වලින් සොයන්න.',
      0,
      100,
      2,
      40,
      'mA',
      'Divide voltage by resistance and multiply by 1000. / වෝල්ටීයතාව ප්‍රතිරෝධයෙන් බෙදා 1000 න් ගුණ කරන්න.',
      '4 ÷ 100 = 0.04 A. Each ampere is 1000 mA, giving 40 mA. / 4 ÷ 100 = 0.04 A. ඇම්පියරයකට mA 1000 බැවින් ධාරාව 40 mA වේ.',
    ),
    dial(
      'How much power reaches the first load at 4 V and 40 mA? / 4 V හා 40 mA දී පළමු භාරයට ලැබෙන බලය කීයද?',
      0,
      0.4,
      0.01,
      0.16,
      'W',
      'Use P = VI with current in amperes. / P = VI සඳහා ධාරාව ඇම්පියර්වලින් යොදන්න.',
      '40 mA is 0.04 A. Multiplying by 4 V gives 0.16 W at the load. / 40 mA යනු 0.04 A යි. එය 4 V න් ගුණ කළ විට භාරයට ලැබෙන බලය 0.16 W වේ.',
    ),
    dial(
      'At the same speed, a 50 Ω load reads 3.6 V. Find the new current. / එම වේගයේම 50 Ω භාරයට 3.6 V ලැබේ. නව ධාරාව සොයන්න.',
      0,
      100,
      2,
      72,
      'mA',
      'Use the second voltage reading. / දෙවන වෝල්ටීයතා කියවීම යොදන්න.',
      '3.6 ÷ 50 = 0.072 A = 72 mA. Resistance halved while voltage fell only slightly, so current rose. / 3.6 ÷ 50 = 0.072 A = 72 mA. ප්‍රතිරෝධය අඩක් වුවත් වෝල්ටීයතාව අඩු වූයේ මඳක් නිසා ධාරාව වැඩි විය.',
    ),
  ],
  41: [
    'ව්‍යාවර්තයේ දිශාව තීරණය වන්නේ ක්ෂේත්‍ර ස්‍රාවයේ හා ආමේචර ධාරාවේ දිශා දෙක අනුවයි.',
    'Each sign represents a separate trial from rest. F is field flux and A is armature current. / සෑම අවස්ථාවක්ම නිශ්චලතාවයෙන් ඇරඹේ. F ක්ෂේත්‍ර ස්‍රාවයයි. A ආමේචර ධාරාවයි.',
    reverse(
      dc,
      0,
      2,
      'Reverse the virtual motor by changing A only. / A පමණක් වෙනස් කර අතථ්‍ය මෝටරයේ දිශාව හරවන්න.',
      'Keep F positive. / F ධන ලෙස තබන්න.',
      'A negative armature current with positive flux makes the torque negative. / ධන ස්‍රාවය සමඟ ඍණ ආමේචර ධාරාවක් ලැබුණු විට ව්‍යාවර්තය ඍණ වේ.',
    ),
    reverse(
      dc,
      2,
      3,
      'Set both signs negative. Observe the direction. / ලකුණු දෙකම ඍණ කර දිශාව බලන්න.',
      'Change F and keep A negative. / F වෙනස් කර A ඍණ ලෙස තබන්න.',
      'Two negative signs multiply to a positive torque, restoring the original direction. / ඍණ ලකුණු දෙකක ගුණිතය ධන බැවින් මුල් දිශාව යළි ලැබේ.',
    ),
    reverse(
      dc,
      3,
      1,
      'Test a negative field F with positive current A. / ඍණ F ක්ෂේත්‍රය සමඟ ධන A ධාරාව පරීක්ෂා කරන්න.',
      'Keep F negative. / F ඍණ ලෙස තබන්න.',
      'Negative flux and positive current give negative torque, just like reversing A alone. / ඍණ ස්‍රාවය හා ධන ධාරාව නිසා A පමණක් හැරවූ විට මෙන් ඍණ ව්‍යාවර්තයක් ලැබේ.',
    ),
    tool(
      'Which two trials reverse the original torque? Read F first. / මුල් ව්‍යාවර්තය හරවන අවස්ථා දෙක කුමක්ද? මුලින් F කියවන්න.',
      '+ −  &  − +|+ +  &  − −|+ −  &  − −',
      'Look for opposite signs. / ප්‍රතිවිරුද්ධ ලකුණු සොයන්න.',
      'Torque follows the product of flux and current. Only unlike signs give a negative product. / ව්‍යාවර්තය ස්‍රාවයේ හා ධාරාවේ ගුණිතයට අනුව වෙනස් වේ. ඍණ ගුණිතයක් දෙන්නේ වෙනස් ලකුණු දෙකක් පමණි.',
    ),
  ],
  42: [
    'වෝල්ටීයතා අනුපාතය දඟර පොට ගණන් අනුපාතයට ආසන්නයි. වෝල්ටීයතාව යළි ලැබුණත් ශක්ති හානි පවතී.',
    'Compare real power before and after the pair. Winding resistance and magnetic core losses heat the transformers. / යුගලයට පෙර හා පසු සත්‍ය බලය සසඳන්න. එතුම් ප්‍රතිරෝධය හා හර හානි නිසා පරිණාමක රත් වේ.',
    dial(
      'Ideal model 1 has a 4∶1 turns ratio. Find its output for 12 V AC. / පළමු පරිපූර්ණ ආකෘතියේ පොට අනුපාතය 4∶1 යි. 12 V AC සඳහා ප්‍රතිදානය සොයන්න.',
      0,
      16,
      1,
      3,
      'V',
      'Use secondary turns divided by primary turns. / ද්විතීයික පොට ගණන ප්‍රාථමික පොට ගණනෙන් බෙදන්න.',
      'The secondary has a quarter as many turns. 12 × 1 ÷ 4 = 3 V. / ද්විතීයිකයේ පොට ගණන හතරෙන් එකකි. 12 × 1 ÷ 4 = 3 V.',
    ),
    tool(
      'Ideal model 2 has ratio 1∶4 and receives 3 V. Find the final voltage. / 1∶4 අනුපාතය ඇති දෙවන පරිපූර්ණ ආකෘතියට 3 V ලැබේ. අවසාන වෝල්ටීයතාව කීයද?',
      '12 V|0.75 V|48 V',
      'Use the intermediate voltage. / අතරමැදි වෝල්ටීයතාව යොදන්න.',
      'The second ratio multiplies 3 V by four. The ideal pair restores the original 12 V. / දෙවන අනුපාතයෙන් 3 V හතර ගුණයක් කරයි. මුල් 12 V යළි ලැබේ.',
    ),
    dial(
      'Under load, 10 W enters and 8.1 W reaches the lamp. Find total loss. / භාරය යෙදූ විට 10 W ඇතුළු වී 8.1 W පහනට ලැබේ. මුළු හානිය කීයද?',
      0,
      5,
      0.1,
      1.9,
      'W',
      'Subtract useful output from input. / ආදානයෙන් ප්‍රයෝජනවත් ප්‍රතිදානය අඩු කරන්න.',
      '10 − 8.1 = 1.9 W. Part of the input heats the windings and cores. / 10 − 8.1 = 1.9 W. ආදාන බලයෙන් කොටසක් එතුම් හා හර රත් කරයි.',
    ),
    dial(
      'What is the combined efficiency of the pair? / යුගලයේ සමස්ත කාර්යක්ෂමතාව කීයද?',
      0,
      100,
      1,
      81,
      '%',
      'Divide useful power by input power, then multiply by 100. / ප්‍රයෝජනවත් බලය ආදාන බලයෙන් බෙදා 100 න් ගුණ කරන්න.',
      '8.1 ÷ 10 × 100 = 81%. The remaining 19% is the loss, even though the ideal voltage ratios cancel. / 8.1 ÷ 10 × 100 = 81% යි. පරිපූර්ණ වෝල්ටීයතා අනුපාත අවලංගු වුවත් ඉතිරි 19% හානි වේ.',
    ),
  ],
};
export const machineJobs = missions
  .filter((m) => m.zone === 6)
  .map((m) => {
    const [theorySi, example, ...actions] = plans[m.id];
    return { ...m, actions, theorySi, example };
  });
