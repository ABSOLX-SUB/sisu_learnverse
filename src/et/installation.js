import { missions } from './course.js';
import { tool, dial } from './workshop.js';

// The low bit is switch A. Each new test starts from the previous accepted state.
const pair = (start, target, prompt, hint, reason) => ({
  kind: 'switches',
  labels: ['A', 'B'],
  start,
  target,
  prompt,
  hint,
  reason,
});
const rooms = [
  pair(
    0,
    1,
    'Light the study on the left. Leave the bedroom dark. / වම් පස පාඩම් කාමරයේ පහන පමණක් දල්වන්න.',
    'Tap A on the model or use the buttons. / ආකෘතියේ A ඔබන්න හෝ බොත්තම් භාවිත කරන්න.',
    'A controls the study. The bedroom has its own branch, so B stays at 0. / පාඩම් කාමරය පාලනය කරන්නේ A යි. නිදන කාමරයට වෙනම ශාඛාවක් ඇති නිසා B අගය 0 වේ.',
  ),
  pair(
    1,
    3,
    'Someone enters the bedroom. Keep the study lit and turn on the bedroom light. / කෙනෙක් නිදන කාමරයට පැමිණේ. පාඩම් කාමරයේ පහන දැල්වී තිබියදීම නිදන කාමරයේ පහන දල්වන්න.',
    'Change only the second branch. / දෙවන ශාඛාව පමණක් වෙනස් කරන්න.',
    'Both lamps need a complete path. Setting B to 1 lights the bedroom without interrupting A. / පහන් දෙකටම සම්පූර්ණ මාර්ග අවශ්‍යයි. B අගය 1 කළ විට A ට බාධාවක් නැතිව නිදන කාමරයේ පහන දැල්වේ.',
  ),
  pair(
    3,
    2,
    'Turn off the study light without changing the bedroom. / නිදන කාමරයේ පහන වෙනස් නොකර පාඩම් කාමරයේ පහන නිවන්න.',
    'Which switch is beside the desk? / මේසය අසල ඇති ස්විචය කුමක්ද?',
    'Opening A only interrupts the study branch. B stays at 1 because the lamps are in parallel. / A විවෘත කළ විට පාඩම් කාමරයේ ශාඛාව පමණක් විසන්ධි වේ. පහන් සමාන්තර නිසා B අගය 1 ලෙස පවතී.',
  ),
  pair(
    2,
    0,
    'Both rooms are empty. Switch both lamps off. / කාමර දෙකම හිස්ය. පහන් දෙකම නිවන්න.',
    'Each lamp follows its own switch. / එක් එක් පහනට වෙනම ස්විචයක් ඇත.',
    'Both branches are open at 00. The separate outlet is independent of the light switches. / 00 අවස්ථාවේ ශාඛා දෙකම විවෘතය. වෙනම ඇති කෙවෙනිය පහන් ස්විචවලින් පාලනය නොවේ.',
  ),
  dial(
    'The dummy outlet has a separate 1,150 W resistive load at 230 V. Calculate its current. / ආදර්ශ කෙවෙනියේ වෙනම 1,150 W ප්‍රතිරෝධී භාරයක් ඇත. 230 V දී එහි ධාරාව සොයන්න.',
    0,
    10,
    0.5,
    5,
    'A',
    'For this model, divide power by voltage. / මෙම ආකෘතියේ ජවය වෝල්ටීයතාවෙන් බෙදන්න.',
    'I = P ÷ V = 1,150 ÷ 230 = 5 A. The two lamps are separate loads. / I = P ÷ V = 1,150 ÷ 230 = 5 A යි. පහන් දෙක වෙනම භාර වේ.',
  ),
];
const stairs = [
  pair(
    0,
    1,
    'At the foot of the stairs, turn the lamp off using A alone. / පඩිපෙළ පාමුල සිට A පමණක් යොදා පහන නිවන්න.',
    'The two switches currently select the same path. / දැන් ස්විච දෙකෙන්ම එකම මාර්ගය තෝරා ඇත.',
    'A changes to 1 while B stays at 0. They select different routes, breaking the path. / A අගය 1 වන අතර B අගය 0 වේ. වෙනස් මාර්ග තෝරා ඇති නිසා පථය බිඳේ.',
  ),
  pair(
    1,
    3,
    'From the landing, use B to turn the light back on. / ඉහළ මහලේ සිට B යොදා පහන නැවත දල්වන්න.',
    'Match B to the route selected by A. / A තෝරා ඇති මාර්ගයට B ගළපන්න.',
    'At 11 both switches select route 1. The path is complete and the lamp lights. / 11 දී දෙකම මාර්ගය 1 තෝරන නිසා පථය සම්පූර්ණ වී පහන දැල්වේ.',
  ),
  pair(
    3,
    2,
    'The person downstairs changes A once. Reproduce the new state. / පහළ සිටින කෙනා A වරක් මාරු කරයි. නව අවස්ථාව පෙන්වන්න.',
    'B stays at 1. / B අගය 1 ම වේ.',
    'A now selects 0 and B selects 1. The routes differ, so the lamp goes out. / දැන් A අගය 0 හා B අගය 1 වේ. මාර්ග වෙනස් නිසා පහන නිවේ.',
  ),
  pair(
    2,
    0,
    'Select route 0 at the landing to light the lamp. / පහන දැල්වීමට ඉහළ මහලේදී මාර්ගය 0 තෝරන්න.',
    'Change the upper switch. / ඉහළ ස්විචය මාරු කරන්න.',
    'At 00 both switches choose route 0. Here 0 names a route, so the lamp can be on. / 00 දී දෙකම තෝරන්නේ මාර්ගය 0 යි. මෙහි 0 යනු මාර්ගයක් බැවින් පහන දැල්විය හැකියි.',
  ),
  tool(
    'Which pairs light this straight-traveller model? / සෘජු සබැඳි ඇති මෙම ආකෘතියේ පහන දැල්වෙන අවස්ථා මොනවාද?',
    '00 + 11|01 + 10|00 + 01',
    'Look at the four results below the stairs. / පඩිපෙළට පහළින් ඇති ප්‍රතිඵල හතර බලන්න.',
    'A complete route exists when both ends choose the same traveller. Changing either end reverses the lamp state. / දෙකෙළවරින්ම එකම සබැඳිය තෝරන විට පථය සම්පූර්ණ වේ. එක් ස්විචයක් මාරු කළ විට පහනේ තත්ත්වය වෙනස් වේ.',
  ),
];
const panel = [
  tool(
    'On the mock panel, which device represents isolation of the whole model? / ආදර්ශ පුවරුවේ මුළු පද්ධතියම වෙන් කිරීම නිරූපණය කරන්නේ කුමක්ද?',
    'Main isolator / ප්‍රධාන වෙන්කරණය|Branch breaker / ශාඛා පරිපථ බිඳිනය|Neutral bar / උදාසීන දණ්ඩ',
    'Look for the control shared by all branches. / සියලු ශාඛාවලට පොදු පාලකය සොයන්න.',
    'The main isolator represents the common disconnect. A branch breaker covers only its assigned branch. / ප්‍රධාන වෙන්කරණයෙන් පොදු විසන්ධි කිරීම නිරූපණය වේ. ශාඛා බිඳිනය අදාළ ශාඛාවට පමණයි.',
  ),
  tool(
    'Which protection responds to excessive current in one model branch? / ආදර්ශ ශාඛාවක අධික ධාරාවට ප්‍රතිචාර දක්වන්නේ කුමක්ද?',
    'MCB|RCD|Main isolator / ප්‍රධාන වෙන්කරණය',
    'Look for overcurrent protection. / අධිධාරා ආරක්ෂාව සොයන්න.',
    'The miniature circuit breaker (MCB) responds to overcurrent. The RCD in this model compares outgoing and returning currents. / කුඩා පරිපථ බිඳිනය (MCB) අධිධාරාවට ප්‍රතිචාර දක්වයි. මෙහි RCD මඟින් පිටවන සහ ආපසු එන ධාරා සසඳයි.',
  ),
  tool(
    'The simulator reports unequal outgoing and returning currents. Which device detects the imbalance? / ආකෘතියේ පිටවන සහ ආපසු එන ධාරා අසමානයි. එම වෙනස හඳුනාගන්නේ කුමක්ද?',
    'RCD|MCB|Circuit label / පරිපථ ලේබලය',
    'This question compares two currents. / මෙම ප්‍රශ්නයේ ධාරා දෙකක් සසඳයි.',
    'A residual current device (RCD) detects a difference between outgoing and returning currents. This can happen without an overload. / අවශේෂ ධාරා උපාංගය (RCD) පිටවන සහ ආපසු එන ධාරා අතර වෙනස හඳුනාගනී. අධිභාරයක් නැතිවත් එය සිදු විය හැකියි.',
  ),
  tool(
    'Match the two bar labels on the diagram. What does PE mean? / රූපයේ දණ්ඩ ලේබල දෙක සසඳන්න. PE යන්නෙන් අදහස් කරන්නේ කුමක්ද?',
    'Protective earth / ආරක්ෂක භූගත සම්බන්ධතාව|Neutral / උදාසීන|Power estimate / ජව ඇස්තමේන්තුව',
    'N identifies the neutral bar. / N මඟින් උදාසීන දණ්ඩ හඳුන්වයි.',
    'PE identifies protective earth. N identifies the normal return path. They have different functions. / PE මඟින් ආරක්ෂක භූගත සම්බන්ධතාවත් N මඟින් සාමාන්‍ය ආපසු මාර්ගයත් හඳුන්වයි. ඒවායේ කාර්ය වෙනස්ය.',
  ),
  tool(
    'Compare the schedule with the tags. Choose the correct label for branch 02. / ලැයිස්තුව හා ලේබල සසඳා 02 ශාඛාවට නිවැරදි ලේබලය තෝරන්න.',
    'Stairs / පඩිපෙළ|Outlet / කෙවෙනිය|Rooms / කාමර',
    'Read the second row of the schedule. / ලැයිස්තුවේ දෙවන පේළිය බලන්න.',
    'The schedule assigns 02 to the stair lamp and 03 to the outlet. Correcting a label does not test a protective device. / ලැයිස්තුවේ 02 පඩිපෙළේ පහනටත් 03 කෙවෙනියටත් අදාළය. ලේබලය නිවැරදි කිරීමෙන් ආරක්ෂක උපාංගය පරීක්ෂා නොවේ.',
  ),
];
const energy = [
  tool(
    'The study lamp is rated at 60 W. Convert its power to kilowatts. / පාඩම් කාමරයේ පහනේ ජවය 60 W යි. එය කිලෝවොට්වලට හරවන්න.',
    '0.060 kW|0.60 kW|6 kW',
    'One kilowatt equals 1,000 watts. / කිලෝවොට් එකක් වොට් 1,000 යි.',
    '60 W ÷ 1,000 = 0.060 kW. Power tells you the rate of energy use. / 60 W ÷ 1,000 = 0.060 kW වේ. ජවයෙන් ශක්තිය වැය වන ශීඝ්‍රතාව දැක්වේ.',
  ),
  dial(
    'Set the total lighting hours for 5 hours a day over 30 days. / දින 30 ක් දිනකට පැය 5 බැගින් පහන දැල්වෙන මුළු කාලය සකසන්න.',
    0,
    240,
    10,
    150,
    'h',
    'Multiply hours per day by days. / දිනකට පැය ගණන දින ගණනින් ගුණ කරන්න.',
    '5 × 30 = 150 hours. Both lamps are compared over this same period. / 5 × 30 = පැය 150 යි. පහන් දෙකම මේ කාලයට සසඳයි.',
  ),
  dial(
    'Calculate the energy used by the 60 W lamp in 150 hours. / පැය 150 කදී 60 W පහන වැය කරන ශක්තිය සොයන්න.',
    0,
    15,
    0.5,
    9,
    'kWh',
    'Multiply kilowatts by hours. / කිලෝවොට් අගය පැය ගණනින් ගුණ කරන්න.',
    '0.060 kW × 150 h = 9 kWh. A kilowatt-hour measures energy. / 0.060 kW × 150 h = 9 kWh යි. කිලෝවොට් පැය ශක්තිය මැනීමේ ඒකකයකි.',
  ),
  dial(
    'A 9 W LED gives the same light in this model. How many kWh would you save over the same month? / මෙහි 9 W LED පහනකින් සමාන ආලෝකයක් ලැබේ. එම මාසයේ ඉතිරි වන ශක්තිය kWh කීයද?',
    0,
    9,
    0.15,
    7.65,
    'kWh',
    'Subtract the LED energy from 9 kWh. / 9 kWh වලින් LED පහන වැය කළ ශක්තිය අඩු කරන්න.',
    'The LED uses 0.009 × 150 = 1.35 kWh. The saving is 9 − 1.35 = 7.65 kWh. / LED පහනට 0.009 × 150 = 1.35 kWh වැය වේ. ඉතිරිය 9 − 1.35 = 7.65 kWh යි.',
  ),
];
const plans = {
  28: [
    rooms,
    'සමාන්තර ශාඛා නිසා එක් එක් පහන වෙන වෙනම පාලනය කළ හැකියි. කෙවෙනියේ භාරය වෙනම සලකන්න.',
    'A student can study while someone in the next room sleeps. One switch changes just one room. / එක් කාමරයක සිසුවකු පාඩම් කරන අතර අනෙක් කාමරයේ කෙනෙකුට නිදාගත හැකියි. එක් ස්විචයකින් එක් කාමරයක් පමණක් වෙනස් වේ.',
  ],
  29: [
    stairs,
    'එක් එක් දෙමං ස්විචයෙන් සබැඳි දෙකෙන් එකක් තෝරයි. මෙහි දෙකම එකම සබැඳිය තෝරන විට පථය සම්පූර්ණ වේ.',
    'Start downstairs with the light on. Change either switch and the lamp goes out. Change the other one and it lights again. / පහළදී පහන දැල්වී ඇතැයි සිතන්න. එක් ස්විචයක් මාරු කළොත් එය නිවේ. අනෙක මාරු කළොත් යළි දැල්වේ.',
  ],
  30: [
    panel,
    'වෙන් කිරීම, අධිධාරා ආරක්ෂාව හා අවශේෂ ධාරා ආරක්ෂාව වෙන වෙනම කාර්යයන්ය. ශාඛා අංක ලැයිස්තුවේ ලේබල සමඟ සසඳන්න.',
    'Two identical outlet tags can hide a missing lighting label. Use the branch numbers to check the schedule on this virtual board. / එකම කෙවෙනි ලේබලය දෙවරක් තිබුණොත් පහන් ලේබලයක් මඟහැරී තිබිය හැකියි. ආදර්ශ පුවරුවේ ශාඛා අංක ලැයිස්තුව සමඟ සසඳන්න.',
  ],
  76: [
    energy,
    'ජවය කිලෝවොට්වලින් ගෙන කාලය පැයවලින් ගුණ කළ විට වැය වූ ශක්තිය කිලෝවොට් පැයවලින් ලැබේ.',
    'A 20 W lamp used for 50 hours consumes 0.020 × 50 = 1 kWh. / 20 W පහනක් පැය 50 ක් දැල්වූ විට 0.020 × 50 = 1 kWh වැය වේ.',
  ],
};
export const installationJobs = missions
  .filter((m) => m.zone === 4)
  .map((m) => {
    const [actions, theorySi, example] = plans[m.id];
    return {
      ...m,
      actions,
      theorySi,
      example,
      why:
        m.why ||
        'Power in kilowatts multiplied by hours gives energy in kilowatt-hours. Compare the two lamps over equal times.',
    };
  });
