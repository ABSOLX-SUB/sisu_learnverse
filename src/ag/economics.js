import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';
import { economicsBank } from './economics-quiz.js';

// AG Theory & Practice, Grade 13, pp. 74–79. Measurements are classroom records.
const unit = agUnits[15];

const crops = ['A · Vegetables~A · එළවළු', 'B · Mung beans~B · මුං', 'C · Maize~C · බඩඉරිඟු'];
export const jobs = [
  ['cropChoice', '16.1', 'Choose a crop for one plot~එක ඉඩමකට බෝගයක් තෝරමු'],
  ['marketCurves', '16.2–16.3', 'Trade at the farm market~ගොවි වෙළෙඳපොළේ ගනුදෙනු කරමු'],
  ['priceGap', '16.4', 'Balance supply and demand~ඉල්ලුම හා සැපයුම සමතුලිත කරමු'],
  ['batchCosts', '16.5', 'Compare two harvest costs~අස්වනු දෙකක පිරිවැය සසඳමු'],
  ['inputReturn', '16.6', 'Decide how much input to use~යෙදවුම් ප්‍රමාණය තීරණය කරමු'],
  ['fruitPacks', '16.7–16.8', 'Run a fruit pack business~පලතුරු පැකට් ව්‍යාපාරයක් කරමු'],
].map(([id, topic, name], i) => {
  const [prompt, a, b, c, reason] = economicsBank[id].check;
  return {
    id,
    topic,
    name,
    grade: unit.grade,
    page: unit.first + i,
    code: String(unit.first + i - agUnits[0].first + 1),
    zone: 0,
    check: { prompt, options: [a, b, c], reason },
  };
});

export function economicsCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const dial = (label, prompt, max, step, u, answer, why) =>
    set(label, prompt, 0, max, step, 0, u, answer, why);
  const activity = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );

  const rs = t('Rs', 'රු.'),
    perKg = rs + '/kg';
  const price = (label, prompt, answer, why) =>
    set(label, prompt, 80, 220, 5, 80, perKg, answer, why);
  return {
    cropChoice: activity(
      0,
      'One plot, one season, three crops. The figures are expected net returns in rupees for the whole plot. Assume equal risk.~එක ඉඩමක එක කන්නයක වගා කළ හැක්කේ එක් බෝගයක් පමණයි. අගයන් මුළු ඉඩමේ අපේක්ෂිත ශුද්ධ ලැබීම් රුපියල්වලින් දක්වයි. අවදානම සමානයි.',
      mark(
        'Crop choice~බෝග තේරීම',
        'Choose the crop with the highest net return for this season.~මේ කන්නයේ වැඩිම ශුද්ධ ලැබීම දෙන බෝගය තෝරන්න.',
        crops,
        0,
        'A earns Rs 60,000 after costs. That is the largest of the three returns.~වියදම් අඩු කළ පසු A හි රු. 60,000 ක් ලැබේ. එය වැඩිම අගයයි.',
      ),
      mark(
        'Next best~ඊළඟ හොඳම',
        'The plot goes to vegetables. Which alternative are you giving up that is worth the most?~එළවළු තෝරාගත් විට අත්හරින විකල්ප අතර වැඩිම ලැබීම දෙන්නේ කුමක්ද?',
        crops,
        1,
        'Mung beans would earn Rs 45,000, more than the Rs 35,000 from maize.~මුං වගාවෙන් රු. 45,000 ක් ලැබේ. එය බඩඉරිඟුවලින් ලැබෙන රු. 35,000 ට වඩා වැඩියි.',
      ),
      dial(
        'Opportunity cost~අවස්ථා පිරිවැය',
        'Set the opportunity cost of growing vegetables in rupees.~එළවළු වගාවේ අවස්ථා පිරිවැය රුපියල්වලින් සකසන්න.',
        80000,
        5000,
        rs,
        45000,
        'Only one alternative fits the plot. Count the Rs 45,000 forgone from mung beans once. Adding maize would count the land twice.~ඉඩමට ගැළපෙන්නේ එක් විකල්පයයි. අත්හරින හොඳම ලැබීම වන මුං වගාවේ රු. 45,000 ගන්න. බඩඉරිඟුත් එකතු කළොත් එකම ඉඩම දෙවරක් ගණන් ගනී.',
      ),
      pick(
        'Resources~සම්පත්',
        'Which factor of production is the irrigation pump?~ජල පොම්පය අයත් නිෂ්පාදන සාධකය කුමක්ද?',
        ['Land~භූමිය', 'Labour~ශ්‍රමය', 'Capital~ප්‍රාග්ධනය'],
        2,
        'A pump is equipment made for production. The plot is land and the work of the operator is labour.~පොම්පය නිෂ්පාදනයට සෑදූ උපකරණයක් නිසා ප්‍රාග්ධනයකි. ඉඩම භූමියයි. ක්‍රියාකරුගේ වැඩ ශ්‍රමයයි.',
      ),
    ),
    marketCurves: activity(
      1,
      'Move the price P in rupees per kg. Buyers want 500 − 2P kg a day. Sellers offer 50 + P kg. Follow the two markers on the graph.~කිලෝවක මිල P රුපියල්වලින් වෙනස් කරන්න. දිනකට ගැනුම්කරුවන් ඉල්ලන්නේ කිලෝ (500 − 2P) යි. විකුණුම්කරුවන් සපයන්නේ කිලෝ (50 + P) යි. ප්‍රස්තාරයේ ලකුණු දෙක බලන්න.',
      price(
        'Buyers~ගැනුම්කරුවන්',
        'Set P so buyers want 300 kg per day. Qd = 500 − 2P.~දිනකට 300 kg ඉල්ලන මිල සකසන්න. Qd = 500 − 2P යි.',
        100,
        'At Rs 100, buyers want 500 − 200 = 300 kg. Sellers offer 50 + 100 = 150 kg.~රු. 100 දී ඉල්ලුම් ප්‍රමාණය 500 − 200 = 300 kg යි. සැපයුම් ප්‍රමාණය 50 + 100 = 150 kg යි.',
      ),
      price(
        'Sellers~විකුණුම්කරුවන්',
        'Set P so sellers offer 250 kg per day. Qs = 50 + P.~දිනකට 250 kg සපයන මිල සකසන්න. Qs = 50 + P යි.',
        200,
        'At Rs 200, sellers offer 250 kg. Buyers want only 100 kg. Price changed, so the markers moved along the curves.~රු. 200 දී 250 kg සපයන නමුත් ඉල්ලන්නේ 100 kg පමණයි. මිල වෙනස් වූ නිසා ලකුණු වක්‍ර දිගේ ගමන් කළා.',
      ),
      pick(
        'Drought~නියඟය',
        'A drought reduces supply by 60 kg at every price. What happens to the supply curve?~නියඟයෙන් සෑම මිලකදීම සැපයුම 60 kg කින් අඩු වේ. සැපයුම් වක්‍රයට කුමක් වේද?',
        ['Moves right~දකුණට යයි', 'Moves left~වමට යයි', 'Stays in place~වෙනස් නොවේ'],
        1,
        'At the same Rs 150, supply falls from 200 to 140 kg. The entire supply curve shifts left. Demand stays put.~එකම රු. 150 මිලේදී සැපයුම 200 සිට 140 kg දක්වා අඩු වේ. මුළු සැපයුම් වක්‍රයම වමට යයි. ඉල්ලුම වෙනස් නොවේ.',
      ),
      price(
        'New balance~නව සමතුලිතය',
        'After the drought, find the price where Qd = 500 − 2P equals Qs = P − 10.~නියඟයෙන් පසු Qd = 500 − 2P හා Qs = P − 10 සමාන වන මිල සොයන්න.',
        170,
        '500 − 2P = P − 10 gives 3P = 510. Both sides reach 160 kg at Rs 170. The new price is higher and less is traded.~500 − 2P = P − 10 අනුව 3P = 510 යි. රු. 170 දී දෙපසම 160 kg යි. මිල ඉහළ ගියත් හුවමාරු වන ප්‍රමාණය අඩුයි.',
      ),
    ),
    priceGap: activity(
      2,
      'Start again with a normal harvest. At price P, daily demand is 500 − 2P kg and supply is 50 + P kg. Watch the gap between the two stalls.~සාමාන්‍ය අස්වැන්නක් සමඟ යළි අරඹන්න. P මිලේදී දෛනික ඉල්ලුම් ප්‍රමාණය කිලෝ (500 − 2P) යි. සැපයුම් ප්‍රමාණය කිලෝ (50 + P) යි. කුටි දෙක අතර වෙනස බලන්න.',
      price(
        'Equilibrium~සමතුලිතය',
        'Find the price where buyers and sellers agree on the quantity.~ඉල්ලුම් හා සැපයුම් ප්‍රමාණ සමාන වන මිල සොයන්න.',
        150,
        '500 − 2P = 50 + P gives 450 = 3P. At Rs 150, buyers and sellers both choose 200 kg.~500 − 2P = 50 + P නිසා 450 = 3P යි. රු. 150 දී දෙපසම 200 kg යි.',
      ),
      dial(
        'Shortage~හිඟය',
        'A price ceiling holds the price at Rs 120. How many kg of demand go unmet each day?~උපරිම මිල රු. 120 ලෙස නියම කළ විට දිනකට සැපයිය නොහැකි ඉල්ලුම් ප්‍රමාණය කිලෝ කීයද?',
        300,
        10,
        'kg',
        90,
        'Buyers want 260 kg and sellers supply 170 kg. The shortage is 260 − 170 = 90 kg.~260 kg ඉල්ලුවත් සපයන්නේ 170 kg යි. හිඟය 260 − 170 = 90 kg යි.',
      ),
      pick(
        'Surplus~අතිරික්තය',
        'Now the price is Rs 180. Which side has 90 kg left over?~දැන් මිල රු. 180 යි. 90 kg ක් ඉතිරි වන්නේ කා ළඟද?',
        [
          'Buyers still need 90 kg~ගැනුම්කරුවන්ට තව 90 kg අවශ්‍යයි',
          'Sellers have 90 kg unsold~විකුණුම්කරුවන්ට 90 kg විකුණාගත නොහැක',
          'All goods are sold~සියල්ල විකිණේ',
        ],
        1,
        'Sellers offer 230 kg but buyers want 140 kg. The extra 90 kg may spoil if the crop is perishable.~230 kg සැපයුවත් ඉල්ලන්නේ 140 kg යි. ඉක්මනින් නරක් වන බෝගයක් නම් ඉතිරි 90 kg අපතේ යා හැකියි.',
      ),
    ),
    batchCosts: activity(
      3,
      'The shed costs Rs 12,000 for the season at either output. Growing 400 kg costs another Rs 28,000. At 600 kg that variable cost becomes Rs 36,000.~වාරයට මඩුවේ ස්ථාවර පිරිවැය රු. 12,000 යි. 400 kg සඳහා විචල්‍ය පිරිවැය රු. 28,000 යි. 600 kg සඳහා එය රු. 36,000 යි.',
      dial(
        'Total cost~මුළු පිරිවැය',
        'For 400 kg, add Rs 12,000 fixed cost to Rs 28,000 variable cost. How much in total?~400 kg සඳහා ස්ථාවර රු. 12,000 හා විචල්‍ය රු. 28,000 එකතු කළ විට මුළු පිරිවැය කීයද?',
        60000,
        1000,
        rs,
        40000,
        'The shed and growing costs both count. Rs 12,000 + 28,000 = Rs 40,000.~මඩුවේ හා වගාවේ වියදම් දෙකම ගන්න. රු. 12,000 + 28,000 = රු. 40,000 යි.',
      ),
      dial(
        'Average cost~සාමාන්‍ය පිරිවැය',
        'At 600 kg the total cost is Rs 48,000. Find the cost per kg.~600 kg සඳහා මුළු පිරිවැය රු. 48,000 යි. කිලෝවක සාමාන්‍ය පිරිවැය සොයන්න.',
        150,
        5,
        perKg,
        80,
        '48,000 ÷ 600 = Rs 80 per kg. At 400 kg it was 40,000 ÷ 400 = Rs 100 per kg.~48,000 ÷ 600 අනුව කිලෝවකට රු. 80 යි. 400 kg දී එය 40,000 ÷ 400 = රු. 100 යි.',
      ),
      dial(
        'Extra cost~අමතර පිරිවැය',
        'Output rises from 400 to 600 kg and total cost rises from Rs 40,000 to 48,000. What is the cost per extra kg over this interval?~ඵලය 400 සිට 600 kg දක්වාත් මුළු පිරිවැය රු. 40,000 සිට 48,000 දක්වාත් වැඩි වේ. මේ පරාසයේ අමතර කිලෝවකට වැය කීයද?',
        150,
        5,
        perKg,
        40,
        'Divide the change in cost by the change in output. 8,000 ÷ 200 = Rs 40 per extra kg. The shed cost did not change.~පිරිවැය වෙනස ඵලයේ වෙනසින් බෙදන්න. 8,000 ÷ 200 = අමතර කිලෝවකට රු. 40 යි. මඩුවේ වියදම වෙනස් වී නැහැ.',
      ),
      pick(
        'No harvest~ඵලය ශුන්‍යයි',
        'No crop was planted and no variable costs were paid. The shed is still rented. What remains?~වගා කළේ නැහැ. විචල්‍ය වියදම් නැහැ. මඩුව තවමත් කුලියට ගෙන තිබේ. ඉතිරි වියදම කීයද?',
        ['Rs 0', 'Rs 12,000', 'Rs 28,000'],
        1,
        'Rent of Rs 12,000 is still due. At zero output we cannot divide total cost by the number of kilograms.~රු. 12,000 ක කුලිය තවමත් ගෙවිය යුතුයි. ඵලය ශුන්‍ය විට කිලෝවක සාමාන්‍ය පිරිවැය ගණනය කළ නොහැකියි.',
      ),
    ),
    inputReturn: activity(
      4,
      'Adding 0, 1, 2, 3 or 4 input units gives 0, 10, 18, 23 or 25 kg. Each unit costs Rs 400. Each kg sells for Rs 100. Fixed costs are the same for every choice.~යෙදවුම් ඒකක 0, 1, 2, 3, 4 දී ඵලය පිළිවෙළින් 0, 10, 18, 23, 25 kg යි. ඒකකයකට රු. 400 යි. කිලෝව රු. 100 යි. ස්ථාවර පිරිවැය සමානයි.',
      dial(
        'Extra yield~අමතර ඵලය',
        'The second unit raises yield from 10 to 18 kg. Find its marginal product.~දෙවන ඒකකයෙන් ඵලය 10 සිට 18 kg දක්වා වැඩි වේ. එහි ආන්තික ඵලය කීයද?',
        20,
        1,
        'kg',
        8,
        'The second unit adds 18 − 10 = 8 kg. The first added 10 kg.~දෙවන ඒකකයේ අමතර ඵලය 18 − 10 = 8 kg යි. පළමු ඒකකයෙන් 10 kg ලැබුණා.',
      ),
      dial(
        'Extra revenue~අමතර ආදායම',
        'The third unit raises yield from 18 to 23 kg. At Rs 100 per kg, find the extra revenue.~තෙවන ඒකකයෙන් ඵලය 18 සිට 23 kg දක්වා වැඩි වේ. කිලෝවකට රු. 100 බැගින් අමතර ආදායම කීයද?',
        1200,
        100,
        rs,
        500,
        'The extra 5 kg earns Rs 500. After paying Rs 400 for that unit, Rs 100 remains.~අමතර 5 kg සඳහා රු. 500 ක් ලැබේ. ඒකකයට රු. 400 ගෙවූ පසු රු. 100 ක් ඉතිරි වේ.',
      ),
      dial(
        'Best return~හොඳම ලැබීම',
        'Try 0 to 4 units. Which number leaves the most revenue after paying for inputs?~ඒකක 0 සිට 4 දක්වා අත්හදා බලන්න. යෙදවුම් වියදම අඩු කළ පසු වැඩිම මුදලක් ඉතිරි වන්නේ ඒකක කීයකදීද?',
        4,
        1,
        t('units', 'ඒකක'),
        3,
        'Three units leave Rs 2,300 − 1,200 = Rs 1,100 before fixed costs. Four leave only Rs 900.~ඒකක 3 දී ස්ථාවර වියදම් අඩු කිරීමට පෙර රු. 2,300 − 1,200 = රු. 1,100 යි. ඒකක 4 දී රු. 900 යි.',
      ),
      pick(
        'Fourth unit~සිව්වන ඒකකය',
        'The last unit adds 2 kg at Rs 100 per kg and costs Rs 400. How does it change profit?~අවසන් ඒකකයෙන් කිලෝව රු. 100 බැගින් 2 kg වැඩි වේ. ඒකකයට රු. 400 යි. ලාභයේ වෙනස කුමක්ද?',
        ['+ Rs 200', '+ Rs 400', '− Rs 200'],
        2,
        'The fourth unit earns only Rs 200 more but costs Rs 400. Profit falls by Rs 200 even though output rises.~සිව්වන ඒකකයෙන් වැඩිපුර ලැබෙන්නේ රු. 200 ක් පමණයි. එයට රු. 400 වැය වේ. ඵලය වැඩි වුණත් ලාභය රු. 200 කින් අඩු වේ.',
      ),
    ),
    fruitPacks: activity(
      5,
      'Trace fruit from the grower through packing to the shop. Each pack sells for Rs 150 and costs Rs 100 to prepare. Fixed costs are Rs 6,000. Assume every pack sells.~ගොවියාගෙන් ඇසුරුම් මධ්‍යස්ථානය හරහා වෙළෙඳසලට පලතුරු ගෙන යමු. පැකට්ටුවක මිල රු. 150 යි. විචල්‍ය වියදම රු. 100 යි. ස්ථාවර වියදම රු. 6,000 යි. සියලු පැකට් විකිණෙයි කියා සිතන්න.',
      mark(
        'Value chain~අගය දාමය',
        'Which station adds value by sorting fruit and sealing portions before sale?~විකිණීමට පෙර පලතුරු වර්ග කර කොටස් ලෙස ඇසුරුම් කර අගය එකතු කරන්නේ කොතැනදීද?',
        ['A · Grower~A · ගොවියා', 'B · Packer~B · ඇසුරුම්කරු', 'C · Shop~C · වෙළෙඳසල'],
        1,
        'At B, loose fruit becomes a sealed portion that is convenient for the customer.~B හිදී පාරිභෝගිකයාට පහසු ලෙස පලතුරු කොටස් කර ඇසුරුම් කරනවා.',
      ),
      dial(
        'Per pack~පැකට්ටුවකට',
        'Each sale brings in Rs 150 with Rs 100 in variable costs. How much goes towards fixed costs?~මිල රු. 150 යි. විචල්‍ය වියදම රු. 100 යි. එක් පැකට්ටුවකින් ස්ථාවර පිරිවැය පියවීමට ඉතිරි වන්නේ කීයද?',
        150,
        5,
        rs,
        50,
        'Subtract only the variable cost here. Rs 150 − 100 = Rs 50 per pack.~මෙහිදී විචල්‍ය වියදම පමණක් අඩු කරන්න. පැකට්ටුවකට රු. 150 − 100 = රු. 50 යි.',
      ),
      dial(
        'Break-even~සමච්ඡේදය',
        'Move the sales slider until revenue equals total cost. How many packs cover Rs 6,000 at Rs 50 each?~මුළු ආදායම හා මුළු පිරිවැය සමාන වන තෙක් විකුණුම් වෙනස් කරන්න. රු. 50 බැගින් රු. 6,000 පියවීමට පැකට් කීයක් අවශ්‍යද?',
        200,
        5,
        t('packs', 'පැකට්'),
        120,
        '6,000 ÷ 50 = 120 packs. Revenue and total cost both reach Rs 18,000. Profit is zero.~6,000 ÷ 50 = පැකට් 120 යි. ආදායම හා මුළු පිරිවැය දෙකම රු. 18,000 යි. ලාභය ශුන්‍යයි.',
      ),
      dial(
        'Profit~ලාභය',
        'At 160 packs sold, each contributes Rs 50. Subtract Rs 6,000 fixed costs. What profit remains?~පැකට් 160 ක් විකිණූ විට එකකින් රු. 50 බැගින් ලැබේ. ස්ථාවර රු. 6,000 අඩු කළ විට ලාභය කීයද?',
        8000,
        100,
        rs,
        2000,
        '160 × 50 − 6,000 = Rs 2,000. Only the 40 packs beyond break-even contribute to profit.~160 × 50 − 6,000 = රු. 2,000 යි. ලාභය ලැබෙන්නේ සමච්ඡේදය ඉක්මවූ පැකට් 40 න් පමණයි.',
      ),
    ),
  };
}
