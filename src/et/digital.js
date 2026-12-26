import { missions } from './course.js';
import { tool, dial } from './workshop.js';
import { timer, toggleLatch, latchText, latchRetry, gates, maskForRow, row } from './digital-state.js';

const switches = (start, target, prompt, hint, reason) => ({
  kind: 'switches',
  labels: ['A', 'B', 'C'],
  start,
  target,
  prompt,
  hint,
  reason,
  names: (t) => Array(3).fill(t('Input', 'ආදානය')),
  describe: (v) => `ABC = ${row(v)}`,
  retry: (v, goal, t) => {
    const keys = ['A', 'B', 'C'].filter((_, i) => (v ^ goal) & (1 << i)).join(' → ');
    return keys
      ? t(`Toggle ${keys} and check again.`, `${keys} මාරු කර නැවත පරීක්ෂා කරන්න.`)
      : t('The inputs match. Check the circuit.', 'ආදාන ගැළපේ. පරිපථය පරීක්ෂා කරන්න.');
  },
});
const latch = (...args) => ({
  ...switches(...args),
  labels: ['S', 'E'],
  names: (t) => [t('Start', 'ආරම්භය'), t('Enable', 'සක්‍රිය කිරීම')],
  toggle: toggleLatch,
  describe: latchText,
  retry: latchRetry,
});
const flip = (letter, target) =>
  switches(
    5,
    target,
    `Start at 101. Flip only ${letter} and check the lamp. / 101 සිට ${letter} පමණක් මාරු කර පහන බලන්න.`,
    'Each trial starts again at 101. Read A, B, C from left to right. / සෑම වාරයක්ම 101 න් ඇරඹේ. වමේ සිට දකුණට A, B, C කියවන්න.',
    `Flipping ${letter} changes 101 to ${row(target)}. The number of ones changes from two to ${target === 7 ? 'three' : 'one'}, so XOR turns the lamp on. / ${letter} මාරු කළ විට 101 සිට ${row(target)} ලැබේ. එකේ ඉලක්කම් ගණන ඉරට්ටේ සිට ඔත්තේ වන නිසා XOR මඟින් පහන දැල්වේ.`,
  );
function truthRow(_, n) {
  const v = maskForRow(n),
    { a, b, c, x, y } = gates(v, true);
  const correct = `${x}${y}`;
  return tool(
    `ABC = ${row(v)}. Predict X = A XOR B, then Y = X XOR C. Choose XY. / ABC = ${row(v)}. මුලින් X = A XOR B ද ඉන්පසු Y = X XOR C ද සොයා XY තෝරන්න.`,
    [correct, ...['00', '01', '10', '11'].filter((x) => x !== correct)].join('|'),
    'Two different bits give 1. Matching bits give 0. / බිටු වෙනස් නම් 1 යි. සමාන නම් 0 යි.',
    `First, ${a} XOR ${b} = ${x}. Then ${x} XOR ${c} = ${y}. Write the intermediate bit first to get ${correct}. / මුලින් ${a} XOR ${b} = ${x}. ඉන්පසු ${x} XOR ${c} = ${y}. අතරමැදි බිටුව මුලින් ලියූ විට ${correct} ලැබේ.`,
  );
}
const plans = {
  51: [
    'එක් දොරක් හෝ විවෘත නම් OR ප්‍රතිදානය 1 වේ. දොර විවෘත වීම 1 ලෙසත් වැසීම 0 ලෙසත් සලකන්න.',
    'The first gate checks A and B. Its output X goes to a second OR gate with C. / පළමු ද්වාරය A හා B පරීක්ෂා කරයි. එහි X ප්‍රතිදානය සහ C දෙවන OR ද්වාරයට යයි.',
    switches(
      0,
      1,
      'Open only door A. Watch the first gate X and alarm Y. / A දොර පමණක් විවෘත කරන්න. පළමු ද්වාරයේ X හා අනතුරු සංඥාව Y බලන්න.',
      'Open is 1. Closed is 0. / විවෘත නම් 1 යි. වසා ඇත්නම් 0 යි.',
      'With A open, 100 gives X = 1 OR 0 = 1. This makes the final alarm Y high even with C closed. / A විවෘත කළ විට 100 දී X = 1 OR 0 = 1 යි. C වසා තිබුණත් Y සක්‍රිය වේ.',
    ),
    switches(
      1,
      3,
      'Keep A open and open B. Leave C closed. / A විවෘතව තබා B විවෘත කරන්න. C වසා තබන්න.',
      'Read ABC in order. / ABC පිළිවෙළට කියවන්න.',
      '110 has two open doors. An OR gate stays high when both inputs are high, so X and Y are still 1. / 110 දී දොරවල් දෙකක් විවෘතයි. OR ද්වාරයේ ආදාන දෙකම 1 විටත් X හා Y දෙකම 1 වේ.',
    ),
    switches(
      3,
      0,
      'Close all doors to silence the alarm. / අනතුරු සංඥාව නවත්වන්න දොරවල් සියල්ල වසන්න.',
      'Every input must be zero. / සියලු ආදාන ශුන්‍ය විය යුතුයි.',
      'Only 000 makes both OR stages low. Any open door leaves at least one path to the alarm. / OR ද්වාර දෙකම 0 වන්නේ 000 දී පමණි. එක් දොරක් හෝ විවෘත නම් සංඥාව සක්‍රියයි.',
    ),
    tool(
      'Which gate lights for 110 but stays off for 000? / 110 දී දැල්වී 000 දී නිවෙන ද්වාරය කුමක්ද?',
      'OR|XOR|NOR',
      'Compare the two open doors with odd parity. / විවෘත දොරවල් දෙක ඔත්තේ බව සමඟ සසඳන්න.',
      'OR detects at least one high. XOR gives 0 for two highs. NOR gives 1 when all inputs are 0. / OR එකකට හෝ වැඩි ගණනකට 1 දෙයි. 1 දෙකක් ඇති විට XOR අගය 0 යි. සියල්ල 0 විට NOR අගය 1 යි.',
    ),
  ],
  52: [
    'ප්‍රතිපෝෂණයෙන් පෙර ප්‍රතිදානය ඊළඟ තත්ත්වයට බලපායි. E ශුන්‍ය කළ විට ප්‍රතිදානය මැකේ.',
    'Q next = (S OR Q) AND E. The output feeds back into the first gate. / ඊළඟ Q = (S OR Q) AND E. ප්‍රතිදානය යළි පළමු ද්වාරයට යයි.',
    latch(
      2,
      7,
      'The latch is enabled. Press start S and leave E high. / පරිපථය සක්‍රියයි. E ඉහළ තබා S ඔබන්න.',
      'Set S and E to 1. / S හා E දෙකම 1 කරන්න.',
      'S = 1 sets the OR result to 1. With E = 1 the final AND passes it on, setting Q to 1. / S = 1 විට OR ප්‍රතිදානය 1 යි. E = 1 නිසා AND හරහා Q = 1 වේ.',
    ),
    latch(
      7,
      6,
      'Release S while keeping the light on through feedback. / ප්‍රතිපෝෂණයෙන් පහන දැල්වී තිබියදී S අතහරින්න.',
      'Leave E at 1. If Q cleared, press S again before releasing it. / E අගය 1 තබන්න. Q මැකී ඇත්නම් නැවත S ඔබා අතහරින්න.',
      'After start is released, Q feeds 1 back into OR. With E still high, S = 0 and E = 1 can hold Q at 1. / S අතහැරියත් Q මඟින් OR වෙත 1 යළි ලැබේ. E ඉහළ බැවින් S = 0 හා E = 1 විට Q අගය 1 හි පවතී.',
    ),
    latch(
      6,
      0,
      'Stop the latch. Set E low with S released. / S අතහැර E පහළ කර පරිපථය නවත්වන්න.',
      'Clear both inputs. / ආදාන දෙකම 0 කරන්න.',
      'The last AND has a zero input whenever E is low, so Q clears even if it was previously 1. / E පහළ විට අවසාන AND ද්වාරයට 0 ලැබේ. පෙර Q අගය 1 වුවත් එය මැකේ.',
    ),
    latch(
      0,
      2,
      'Restore E without restarting. Finish with the indicator off. / යළි ආරම්භ නොකර E සක්‍රිය කරන්න. දර්ශකය නිවී තිබිය යුතුය.',
      'Keep S released while restoring E. / E සක්‍රිය කරන විට S අතහැර තබන්න.',
      'With S and the stored Q both at 0, OR remains low. Restoring E alone leaves Q at 0. / S හා ගබඩා කළ Q දෙකම 0 බැවින් OR අගය 0 යි. E පමණක් සක්‍රිය කළත් Q අගය 0 ම වේ.',
    ),
  ],
  53: [
    'ආදාන අතර 1 ඇති ගණන ඔත්තේ නම් XOR ප්‍රතිදානය 1 යි. එක් ස්විචයක් මාරු කළ විට ඔත්තේ හෝ ඉරට්ටේ බව මාරු වේ.',
    'Three switches can control one lamp. Start at 101 and try a different switch each time. / ස්විච තුනකින් එක් පහනක් පාලනය කළ හැක. 101 සිට වරකට වෙනස් ස්විචයක් මාරු කරන්න.',
    flip('A', 4),
    flip('B', 7),
    flip('C', 1),
    tool(
      'Why is the lamp on at 111? / 111 දී පහන දැල්වෙන්නේ ඇයි?',
      'Three highs are odd / 1 ගණන ඔත්තේය|XOR always gives 1 / XOR සැමවිටම 1 දෙයි|X is high / X ඉහළයි',
      'Work from left to right. / වමේ සිට දකුණට ගණනය කරන්න.',
      '1 XOR 1 gives X = 0, then 0 XOR 1 gives Y = 1. Three highs have odd parity. / 1 XOR 1 නිසා X = 0 යි. ඉන්පසු 0 XOR 1 නිසා Y = 1 යි. 1 තුනක් ඔත්තේ ගණනකි.',
    ),
  ],
  54: [
    'අස්ථායී ක්‍රමයේ ධාරිත්‍රකය නැවත නැවත ආරෝපණය හා විසර්ජනය වේ. ඒකස්ථායී ක්‍රමයේ එක් ප්‍රේරණයකට එක් ස්පන්දනයක් ලැබේ.',
    'RA = RB = 10 kΩ for the repeating timer. The one-shot uses R = 100 kΩ. / නැවත නැවත ක්‍රියා කරන විට RA = RB = 10 kΩ යි. එක් ස්පන්දනයක් සඳහා R = 100 kΩ යි.',
    dial(
      'Add the high and low times of the repeating NE555 signal. Round the period to 1 ms. / NE555 තරංගයේ ඉහළ හා පහළ කාල එකතු කර ආවර්ත කාලය ආසන්න ms එකට සොයන්න.',
      180,
      250,
      1,
      208,
      'ms',
      'One period contains both intervals. / එක් ආවර්තයක කොටස් දෙකම ඇත.',
      '138.6 + 69.3 = 207.9 ms, about 208 ms. That is one full cycle, or about 4.81 cycles per second. / 138.6 + 69.3 = 207.9 ms හෙවත් 208 ms පමණයි. එය එක් චක්‍රයකි. තත්පරයකට චක්‍ර 4.81 ක් පමණ ලැබේ.',
    ),
    dial(
      'Tune C to double the period to about 416 ms. / ආවර්ත කාලය දෙගුණ කර 416 ms පමණ වීමට C සකසන්න.',
      10,
      30,
      1,
      20,
      'µF',
      'Keep both resistances fixed. / ප්‍රතිරෝධ දෙකම නියතව තබන්න.',
      'Period is proportional to capacitance. Doubling 10 µF to 20 µF doubles 207.9 ms to 415.8 ms. / ආවර්ත කාලය ධාරිතාවට සමානුපාතිකයි. 10 µF සිට 20 µF කළ විට 207.9 ms සිට 415.8 ms වේ.',
    ),
    {
      ...dial(
        'Trigger the one-shot. Calculate its width for 100 kΩ and 10 µF. / එක් ස්පන්දනයක් ලබාගන්න. 100 kΩ හා 10 µF සඳහා එහි පළල සොයන්න.',
        0.1,
        2,
        0.1,
        1.1,
        's',
        'Use 1.1 × R × C in ohms and farads. / ඕම් හා ෆැරඩ් වලින් 1.1 × R × C යොදන්න.',
        '10 µF equals 0.000010 F. The width is 1.1 × 100000 × 0.000010 = 1.1 s. / 10 µF යනු 0.000010 F යි. පළල 1.1 × 100000 × 0.000010 = 1.1 s වේ.',
      ),
      pulseMs: timer(10).width,
    },
    tool(
      'Which mode gives one timed light after a short press? / කෙටි එබීමකින් පසු එක් වරක් නියමිත කාලයක් පහන දැල්වීමට අවශ්‍ය ක්‍රමය කුමක්ද?',
      'Monostable / ඒකස්ථායී|Astable / අස්ථායී|Binary counter / ද්විමය ගණකය',
      'Look for a single pulse. / එක් ස්පන්දනයක් සොයන්න.',
      'A monostable returns to rest after one pulse. An astable repeats on its own. / ඒකස්ථායී ක්‍රමය එක් ස්පන්දනයකට පසු නිශ්චල වේ. අස්ථායී ක්‍රමය තනිවම නැවත නැවත ක්‍රියා කරයි.',
    ),
  ],
  55: [
    'සෑම වලංගු ඔරලෝසු සංක්‍රමණයකදීම ගණන එකකින් වැඩි වේ. බිටු හතරක ද්විමය ගණකයට තත්ත්ව 16 ක් හා දශම ගණකයට තත්ත්ව 10 ක් ඇත.',
    'Read the LEDs from left to right with weights 8, 4, 2 and 1. Add the weights of the lit LEDs. / වමේ සිට දකුණට LED අගයන් 8, 4, 2 හා 1 යි. දැල්වෙන අගයන් එකතු කරන්න.',
    dial(
      'Advance the clock from reset until both counters first show 1001. / ගණක දෙකම මුලින්ම 1001 පෙන්වන තෙක් ශුන්‍යයෙන් පටන් ගෙන ස්පන්දන දෙන්න.',
      0,
      16,
      1,
      9,
      '↑',
      'Each + adds one clean rising edge. / එක් + එබීමකින් එක් නැගී එන දාරයක් ලැබේ.',
      'The lit weights are 8 and 1. Their sum is 9, so the ninth edge gives 1001 in both counters. / දැල්වෙන අගයන් 8 හා 1 යි. එකතුව 9 බැවින් නවවන දාරයේදී දෙකම 1001 පෙන්වයි.',
    ),
    tool(
      'What changes at the tenth edge? / දසවන දාරයේදී වෙනස් වන්නේ කුමක්ද?',
      'Binary 1010, decimal 0000 / ද්විමය 1010, දශම 0000|Both 1010 / දෙකම 1010|Both 0000 / දෙකම 0000',
      'A decimal digit goes from 0 to 9. / දශම ඉලක්කමක් 0 සිට 9 දක්වා යයි.',
      'The decimal stage wraps after 9. The binary stage continues to 8 + 2 = 10, printed as 1010. / දශම ගණකය 9 ට පසු 0 වේ. ද්විමය ගණකයේ 8 + 2 = 10 හෙවත් 1010 වේ.',
    ),
    dial(
      'Continue from edge 10 to the first binary rollover. / දසවන දාරයේ සිට ද්විමය ගණකය මුලින්ම යළි 0 වන තෙක් ඉදිරියට යන්න.',
      10,
      20,
      1,
      16,
      '↑',
      'Look for the transition from 1111 to 0000. / 1111 සිට 0000 වෙත මාරු වන තැන බලන්න.',
      'Four bits have 16 states from 0 to 15. Edge 16 rolls the binary counter to 0000 while the decimal stage shows 6. / බිටු හතරට 0 සිට 15 දක්වා තත්ත්ව 16 කි. දාර 16 දී ද්විමය ගණකය 0000 වන අතර දශම ගණකය 6 පෙන්වයි.',
    ),
    tool(
      'One mechanical press sometimes counts twice. What should you check first? / එක් වරක් එබූ විට සමහර විට දෙවරක් ගණන් වේ. මුලින් පරීක්ෂා කළ යුත්තේ කුමක්ද?',
      'Contact bounce / ස්පර්ශක කම්පනය|Binary weights / ද්විමය අගයන්|LED colour / LED වර්ණය',
      'A counter responds to edges. / ගණකය දාරවලට ප්‍රතිචාර දක්වයි.',
      'Bouncing contacts can create extra edges. Compare with a single clean simulator pulse to isolate the cause. / ස්පර්ශක කම්පනයෙන් අමතර දාර ලැබිය හැක. හේතුව හඳුනා ගැනීමට අනුකරණයේ පිරිසිදු එක් ස්පන්දනයක් සමඟ සසඳන්න.',
    ),
  ],
  56: [
    'ගණකවල බෙදුම් අනුපාත ගුණ වේ. පළමුව දහයෙන්ද පසුව පහෙන්ද බෙදූ විට ආදාන චක්‍ර පනහකට එක් ප්‍රතිදාන සිදුවීමක් ලැබේ.',
    'Use the virtual 50 Hz clock. Measure from one rising edge to the next. Pulse width and period are different. / අතථ්‍ය 50 Hz ඔරලෝසුව යොදන්න. එක් නැගී එන දාරයක සිට ඊළඟ දාරයට මනින්න. ස්පන්දන පළල හා ආවර්තය වෙනස්ය.',
    dial(
      'Find the period of the simulated 50 Hz clock in milliseconds. / අතථ්‍ය 50 Hz ඔරලෝසුවේ ආවර්තය මිලි තත්පරවලින් සොයන්න.',
      5,
      50,
      5,
      20,
      'ms',
      'Divide 1000 ms by the cycles per second. / 1000 ms තත්පරයක චක්‍ර ගණනෙන් බෙදන්න.',
      'One second contains 50 cycles. Each lasts 1000 ÷ 50 = 20 ms. / තත්පරයකට චක්‍ර 50 ක් ඇත. එක් චක්‍රයකට 1000 ÷ 50 = 20 ms ගත වේ.',
    ),
    dial(
      'The first stage divides by 10. Find its output frequency. / පළමු අදියර 10 න් බෙදයි. ප්‍රතිදාන සංඛ්‍යාතය සොයන්න.',
      1,
      10,
      1,
      5,
      'Hz',
      'Count one output event every ten cycles. / චක්‍ර දහයකට එක් ප්‍රතිදාන සිදුවීමක් ගණින්න.',
      '50 ÷ 10 = 5 Hz, so the first stage produces one event every 0.20 s. / 50 ÷ 10 = 5 Hz යි. පළමු අදියර සෑම 0.20 s කටම එක් සිදුවීමක් ලබා දෙයි.',
    ),
    dial(
      'Set the second divisor to produce one pulse per second. / තත්පරයකට එක් ස්පන්දනයක් ලැබීමට දෙවන බෙදුම සකසන්න.',
      1,
      10,
      1,
      5,
      '',
      'The second stage receives 5 Hz. / දෙවන අදියරට 5 Hz ලැබේ.',
      'The divisors multiply. 10 × 5 = 50, so 50 Hz ÷ 50 = 1 Hz. / බෙදුම් ගුණ වේ. 10 × 5 = 50 නිසා 50 Hz ÷ 50 = 1 Hz යි.',
    ),
    dial(
      'At 1 Hz, measure from the first rising edge to the sixth. / 1 Hz දී පළමු නැගී එන දාරයේ සිට හයවන දාරය දක්වා කාලය මනින්න.',
      1,
      9,
      1,
      5,
      's',
      'Count the gaps between the markers. / ලකුණු අතර හිඩැස් ගණින්න.',
      'Six edges enclose five intervals of one second each. The elapsed time is 5 s regardless of pulse width. / දාර හයක් අතර තත්පර එක බැගින් පරතර පහක් ඇත. ස්පන්දන පළල කුමක් වුවත් කාලය 5 s වේ.',
    ),
  ],
  83: [
    'එක් ස්විචයක් මාරු කරන සෑම විටම පහනේ තත්ත්වය මාරු වීමට XOR ද්වාර දෙකක් යොදන්න.',
    'Station F · Try all eight rows. X is the first gate output and Y is the lamp. / F ස්ථානය · පේළි අටම පරීක්ෂා කරන්න. X පළමු ද්වාරයේ ප්‍රතිදානයයි. Y පහනයි.',
    tool(
      'Select a circuit that changes the lamp every time a single switch flips. / එක් ස්විචයක් මාරු කළ හැම විටම පහනේ තත්ත්වය මාරු වන පරිපථය තෝරන්න.',
      '(A XOR B) XOR C|(A OR B) OR C|(A AND B) AND C',
      'Which gate follows odd parity? / ඔත්තේ බව අනුගමනය කරන ද්වාරය කුමක්ද?',
      'Two XOR gates detect odd parity. Flipping any one input changes the parity, so the lamp always changes. / XOR ද්වාර දෙකක් ඔත්තේ බව හඳුනාගනී. එක් ආදානයක් මාරු කළ විට එය වෙනස් වන නිසා පහනත් මාරු වේ.',
    ),
    ...Array.from({ length: 8 }, truthRow),
    flip('A', 4),
    flip('B', 7),
    tool(
      'Which row distinguishes this XOR lamp from an OR alarm? / XOR පහන හා OR අනතුරු සංඥාව වෙන් කර හඳුනාගත හැක්කේ කුමන පේළියෙන්ද?',
      '011|001|111',
      'Try two high inputs. / ඉහළ ආදාන දෙකක් බලන්න.',
      '011 has two highs. OR reports at least one and gives 1. XOR sees an even count and gives 0. Both gates give 1 for 001 and 111. / 011 හි 1 දෙකකි. OR අගය 1 යි. ඉරට්ටේ නිසා XOR අගය 0 යි. 001 හා 111 දී දෙකම 1 දෙයි.',
    ),
  ],
};
export const digitalJobs = missions
  .filter((m) => m.zone === 8)
  .map((m) => {
    const [theorySi, example, ...actions] = plans[m.id];
    return { ...m, theorySi, example, actions };
  });
