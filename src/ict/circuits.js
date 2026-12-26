import { ictUnits } from './guide.js';
import { lessonTools } from '../bst/lesson-tools.js';
import { bank } from './circuit-quiz.js';
const unit = ictUnits[3];
export const jobs = unit.stations.map(([id, page, name, topic]) => {
  const [prompt, a, b, c, reason] = bank[id].check;
  return {
    id,
    page,
    name,
    topic,
    code: topic,
    grade: unit.grade,
    zone: unit.unit - 1,
    check: { prompt, options: [a, b, c], reason },
  };
});
export const gray = [0, 1, 3, 2, 4, 5, 7, 6];
export const minterms = (v) => gray.filter((i) => (v >> i) & 1).sort((a, b) => a - b);
export const mapMask = (indices) => indices.reduce((m, i) => m | (1 << i), 0);
const ab = ['A', 'B'],
  abc = ['A', 'B', 'C'],
  add = ['A', 'B', 'Cin'];
export function circuitCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, n) => n),
    );
  function switches(label, prompt, inputs, start, answer, why) {
    const q = set(label, prompt, 0, 2 ** inputs.length - 1, 1, start, '', answer, why);
    q.bitLabels = inputs;
    q.switchOnly = true;
    q.dial.format = (v) =>
      inputs.map((input, i) => input + '=' + ((v >> (inputs.length - 1 - i)) & 1)).join(' · ');
    return q;
  }
  function cells(label, prompt, start, answer, why) {
    const q = switches(
      label,
      prompt,
      gray.map((i) => 'm' + i),
      mapMask(start),
      mapMask(answer),
      why,
    );
    q.bitOrder = gray;
    q.dial.format = (v) => '{' + minterms(v).join(', ') + '}';
    return q;
  }
  return {
    gateTester: station(
      0,
      'Try all four combinations of A and B. Compare the three lamps from left to right. A lit lamp means 1.~A සහ B ආදාන සංයෝජන හතරම පරීක්ෂා කරන්න. වමේ සිට දකුණට පහන් තුන සසඳන්න. දැල්වෙන පහනක් 1 දක්වයි.',
      switches(
        'AND',
        'Turn on the AND lamp. Which two switches must be on?~AND පහන දල්වන්න. ක්‍රියාත්මක කළ යුතු ස්විච දෙක කුමක්ද?',
        ab,
        0,
        3,
        'AND requires both inputs. With 11, AND and OR light up together while XOR stays off.~AND සඳහා ආදාන දෙකම 1 විය යුතුයි. 11 විට AND හා OR දැල්වී XOR නිවී පවතී.',
      ),
      switches(
        'XOR',
        'Keep B off. Light the XOR lamp and compare it with OR.~B නිවා තබන්න. XOR පහන දල්වා OR සමඟ සසඳන්න.',
        ab,
        3,
        2,
        'Set A to 1 and B to 0. Exactly one input is high, so both XOR and OR give 1.~A ට 1 ද B ට 0 ද යොදන්න. එක් ආදානයක් පමණක් 1 නිසා XOR හා OR දෙකම 1 යි.',
      ),
      switches(
        'NOR',
        'The bank now shows NAND, NOR and XNOR. Find the only row with NOR on.~දැන් NAND, NOR හා XNOR පෙන්වයි. NOR දැල්වෙන එකම පේළිය සොයන්න.',
        ab,
        3,
        0,
        'NOR inverts OR. Only 00 gives OR = 0. Both inputs match, so XNOR also lights.~NOR යනු OR හි ප්‍රතිලෝමයයි. OR = 0 වන්නේ 00 විට පමණි. ආදාන සමාන නිසා XNOR ද දැල්වේ.',
      ),
      pick(
        'NAND',
        'Join both inputs of a NAND gate to the same switch A. Which operation does it perform?~NAND ද්වාරයේ ආදාන දෙකටම A සම්බන්ධ කළ විට ලැබෙන ක්‍රියාව කුමක්ද?',
        ['A', 'NOT A', 'A XOR A'],
        1,
        'A AND A equals A. NAND inverts that output, so 0 becomes 1 and 1 becomes 0.~A AND A යනු A යි. NAND එය ප්‍රතිලෝම කරන බැවින් 0 වෙනුවට 1 ද 1 වෙනුවට 0 ද ලැබේ.',
      ),
    ),
    logicMatch: station(
      1,
      'Compare a network with a simpler replacement. A difference on just one row rules out a replacement. A prime (′) means NOT.~පරිපථයක් හා සරල විකල්පයක් සසඳන්න. එක් පේළියක හෝ ප්‍රතිදාන වෙනස් නම් විකල්පය වැරදියි. (′) ලකුණ NOT දක්වයි.',
      switches(
        'AB + AB′',
        'Light the AB′ branch while AB stays off. Compare the combined output with A.~AB නිවා තබා AB′ ශාඛාව දල්වන්න. ඒකාබද්ධ ප්‍රතිදානය A සමඟ සසඳන්න.',
        ab,
        0,
        2,
        'With A = 1 and B = 0, AB′ = 1. Factoring gives A(B + B′) = A for every input.~A = 1 හා B = 0 විට AB′ = 1 යි. පොදු සාධකය ගත් විට සෑම ආදානයකටම A(B + B′) = A යි.',
      ),
      switches(
        'A + A′B',
        'Someone removed the A′B branch. Find the row where A + A′B and A disagree.~A′B ශාඛාව ඉවත් කළ විට A + A′B සහ A වෙනස් වන පේළිය සොයන්න.',
        ab,
        0,
        1,
        'At 01 the original gives 1 but A alone gives 0. Keep B in the simplified circuit.~01 විට මුල් ප්‍රතිදානය 1 වුවත් A පමණක් ගත් විට 0 යි. සරල පරිපථයේ B තබාගන්න.',
      ),
      switches(
        'De Morgan~ඩී මෝගන්',
        'Make (A + B)′ and A′B′ both high. Try changing either input afterwards.~(A + B)′ සහ A′B′ දෙකම 1 කරන්න. අනෙක් අවස්ථාත් පරීක්ෂා කර බලන්න.',
        ab,
        3,
        0,
        'At 00 both inverted inputs are 1. Inverting an OR gives the AND of the inverted inputs.~00 විට ප්‍රතිලෝම ආදාන දෙකම 1 යි. OR හි ප්‍රතිලෝමය ආදානවල ප්‍රතිලෝම දෙකේ AND අගයයි.',
      ),
      pick(
        'Equivalent circuit~සමතුල්‍ය පරිපථය',
        'Which expression matches AB + AB′ + A′B on every row?~සෑම පේළියකදීම AB + AB′ + A′B ට සමාන ප්‍රකාශය කුමක්ද?',
        ['AB', 'A', 'A + B'],
        2,
        'AB + AB′ reduces to A. Then A + A′B = (A + A′)(A + B) = A + B. Both output columns read 0111.~AB + AB′ සරල කළ විට A යි. ඉන්පසු A + A′B = (A + A′)(A + B) = A + B යි. ප්‍රතිදාන තීරු දෙකම 0111 යි.',
      ),
    ),
    karnaughTiles: station(
      2,
      'Build F = Σm(0,2,4,6,7). Rows are A, columns are BC in Gray order. The left and right edges touch.~F = Σm(0,2,4,6,7) සකසන්න. පේළි A හා තීරු ග්‍රේ අනුපිළිවෙළේ BC යි. වම් හා දකුණු දාර යාබදයි.',
      cells(
        'SOP',
        'For F = Σm(0,2,4,6,7), tap every cell where F is 1. The cell number is the decimal value of ABC.~F = Σm(0,2,4,6,7) සඳහා F අගය 1 වන සෑම කොටුවක්ම තෝරන්න. කොටුවේ අංකය ABC හි දශම අගයයි.',
        [],
        [0, 2, 4, 6, 7],
        'Light m0, m2, m4, m6 and m7. The columns are 00, 01, 11, 10 so only one bit changes between neighbours.~m0, m2, m4, m6 හා m7 දල්වන්න. තීරු 00, 01, 11, 10 නිසා යාබද තීරු අතර වෙනස් වන්නේ එක් බිටුවකි.',
      ),
      cells(
        'Group four~හතරේ කාණ්ඩය',
        'Keep only the four corner cells. They form one group across the edges.~කෙළවරේ කොටු හතර පමණක් තබන්න. දාර හරහා ඒවා එක් කාණ්ඩයක් සාදයි.',
        [0, 2, 4, 6, 7],
        [0, 2, 4, 6],
        'In 0, 2, 4 and 6 both A and B vary. C stays 0 so the term is C′.~0, 2, 4 හා 6 තුළ A හා B වෙනස් වේ. C සෑම විටම 0 නිසා පදය C′ යි.',
      ),
      cells(
        'Overlap~අතිච්ඡාදනය',
        'For F = Σm(0,2,4,6,7), select m7 and its neighbouring 1 in the same row. Reuse a corner if needed.~F = Σm(0,2,4,6,7) සඳහා m7 සමඟ එම පේළියේම යාබද 1 තෝරන්න. කෙළවරක කොටුවක් නැවත භාවිත කළ හැක.',
        [],
        [6, 7],
        'm6 = 110 and m7 = 111. Only C changes, leaving AB. Combining both groups gives C′ + AB.~m6 = 110 හා m7 = 111 යි. C පමණක් වෙනස් වන නිසා AB ඉතිරි වේ. කාණ්ඩ එක් කළ විට C′ + AB යි.',
      ),
      pick(
        'POS',
        'Which product of sums matches C′ + AB?~C′ + AB ට සමාන එකතුවන්ගේ ගුණිතය කුමක්ද?',
        ['(C′ + A)(C′ + B)', '(C + A)(C + B)', '(C′ + A)B'],
        0,
        'Distribute C′ over both factors. (C′ + A)(C′ + B) is zero at m1, m3 and m5 only.~විභජන නීතියෙන් (C′ + A)(C′ + B) ලැබේ. එය 0 වන්නේ m1, m3 හා m5 හි පමණි.',
      ),
    ),

    signalLamp: station(
      3,
      'Switches A and B request light. Signal C blocks it. Follow X = A + B and Y = C′ through the final AND gate.~A හා B ස්විචවලින් පහන දැල්විය හැක. C සංඥාව එය වළක්වයි. X = A + B හා Y = C′ අවසාන AND ද්වාරය දක්වා හඹා යන්න.',
      switches(
        'B → OR',
        'Light the lamp using B alone. Keep the blocking signal off.~B පමණක් භාවිත කර පහන දල්වන්න. අවහිර කරන සංඥාව නිවා තබන්න.',
        abc,
        0,
        2,
        '010 gives X = 1 and Y = 1. Both AND inputs are high so F = 1.~010 විට X = 1 හා Y = 1 යි. AND ආදාන දෙකම 1 නිසා F = 1 වේ.',
      ),
      switches(
        'C → NOT',
        'Turn on both requests and block the lamp with C.~ඉල්ලීම් දෙකම ක්‍රියාත්මක කර C මඟින් පහන දැල්වීම වළක්වන්න.',
        abc,
        2,
        7,
        'At 111, X stays 1 but Y falls to 0. AND needs both, so the lamp goes out.~111 විට X = 1 ලෙස පැවතුණත් Y = 0 වේ. AND සඳහා දෙකම අවශ්‍ය නිසා පහන නිවේ.',
      ),
      switches(
        'OR / XOR',
        'Find the only input where replacing OR with XOR would turn a lit lamp off.~OR වෙනුවට XOR යෙදූ විට දැල්වෙන පහන නිවෙන එකම ආදානය සොයන්න.',
        abc,
        7,
        6,
        '110 gives OR = 1 and XOR = 0. With C = 0 the final gate passes that difference to the lamp.~110 විට OR = 1 හා XOR = 0 යි. C = 0 බැවින් එම වෙනස අවසාන ද්වාරය හරහා පහනට ලැබේ.',
      ),
      pick(
        'F = (A + B)C′',
        'Read F from 000 through 111 with C changing fastest. Which output column fits?~C වේගයෙන්ම මාරු කර 000 සිට 111 දක්වා F කියවන්න. නිවැරදි තීරුව කුමක්ද?',
        ['00101000', '00101010', '01010101'],
        1,
        'Only 010, 100 and 110 light the lamp. Every row ending in 1 is blocked.~පහන දැල්වෙන්නේ 010, 100 හා 110 විට පමණි. 1 න් අවසන් වන සෑම පේළියක්ම අවහිර වේ.',
      ),
    ),
    carryClock: station(
      4,
      'Add two bits, then include a carry from the previous column. The final station records one bit on a rising clock edge.~බිටු දෙකක් එකතු කර පෙර තීරුවෙන් ගෙන එන බිටුවත් එක් කරන්න. අවසානයේ ඔරලෝසු සංඥාවේ නැඟෙන දාරයකදී බිටුවක් සුරකින්න.',
      switches(
        'Half adder~අර්ධ එකතුකාරකය',
        'Set two inputs so the sum bit is 0 and the carry bit is 1.~එකතුවේ බිටුව 0 හා ගෙනයන බිටුව 1 වන ලෙස ආදාන දෙක සකසන්න.',
        ab,
        0,
        3,
        '1 + 1 = 10₂. XOR gives the sum bit 0 and AND gives the carry 1.~1 + 1 = 10₂ යි. XOR මඟින් එකතුව 0 ද AND මඟින් ගෙනයන බිටුව 1 ද ලැබේ.',
      ),
      switches(
        'Full adder~පූර්ණ එකතුකාරකය',
        'Try A = 1, B = 0 with a carry-in of 1. Read Cout followed by S.~A = 1 හා B = 0 සමඟ පෙර තීරුවෙන් 1 ගෙන එන්න. මුලින් Cout ද ඉන්පසු S ද කියවන්න.',
        add,
        0,
        5,
        'A XOR B gives 1. Add Cin = 1 to get 10₂. The second half adder produces the carry.~A XOR B මඟින් 1 ලැබේ. Cin = 1 එකතු කළ විට 10₂ යි. ගෙනයන බිටුව දෙවන අර්ධ එකතුකාරකයෙන් ලැබේ.',
      ),
      switches(
        'Cout · S',
        'Make both output lamps light. The input total must be three.~ප්‍රතිදාන පහන් දෙකම දල්වන්න. ආදාන එකතුව තුනක් විය යුතුයි.',
        add,
        5,
        7,
        '1 + 1 + 1 = 11₂. The first pair creates a carry and the last input leaves S = 1.~1 + 1 + 1 = 11₂ යි. පළමු යුගලයෙන් ගෙනයන බිටුව ලැබේ. අවසන් ආදානයෙන් S = 1 වේ.',
      ),
      pick(
        'D flip-flop',
        'At the rising edge D = 1. D then falls to 0 before the next rising edge. With reset inactive, what is Q now?~නැඟෙන දාරයේදී D = 1 යි. මීළඟ නැඟෙන දාරයට පෙර D = 0 වේ. යළි පිහිටුවීම අක්‍රිය නම් දැන් Q කීයද?',
        ['0', 'D′ at all times~සැමවිටම D′', '1'],
        2,
        'Q captures 1 at the rising edge and holds it. A later change of D alone cannot change the stored bit.~නැඟෙන දාරයේදී Q විසින් 1 ගබඩා කර තබා ගනී. පසුව D පමණක් වෙනස් වීමෙන් ගබඩා කළ බිටුව වෙනස් නොවේ.',
      ),
    ),
  };
}
