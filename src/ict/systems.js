import { ictUnits } from './guide.js';
import { lessonTools } from '../bst/lesson-tools.js';
import { bank } from './system-quiz.js';
const unit = ictUnits[4];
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
export const blockIds = Array.from({ length: 10 }, (_, i) => i + 1);
export const allocated = (mask) => blockIds.filter((i) => mask & (1 << (10 - i)));
export const fileMask = (1 << 8) | (1 << 5) | 2;

// Both processes arrive at t=0 in P, Q order. No I/O or switching overhead.
export function schedule(quantum) {
  if (!Number.isInteger(quantum) || quantum < 1)
    throw new RangeError('Expected positive whole milliseconds');
  const left = [5, 3],
    end = [0, 0],
    slots = [];
  while (left.some(Boolean))
    for (let i = 0; i < 2; i++) {
      const run = Math.min(quantum, left[i]);
      if (!run) continue;
      slots.push(...Array(run).fill(i ? 'Q' : 'P'));
      left[i] -= run;
      end[i] = slots.length;
    }
  const wait = [end[0] - 5, end[1] - 3];
  return { slots, end, wait, mean: (wait[0] + wait[1]) / 2 };
}
export function translate(address, frame) {
  const page = Math.floor(address / 1024),
    offset = address % 1024;
  return { page, offset, physical: frame == null ? null : frame * 1024 + offset };
}
export const states = [
  ['Ready~සූදානම්', 'Ready~සූදානම්', 'Admit~ඇතුළත් කිරීම'],
  ['Running~ධාවනය', 'Ready~සූදානම්', 'Dispatch P~P ට CPU ලබා දීම'],
  ['Waiting~රැඳී සිටී', 'Running~ධාවනය', 'Read file~ගොනුව කියවීම'],
  ['Ready~සූදානම්', 'Running~ධාවනය', 'I/O complete~කියවා අවසන්'],
  ['Running~ධාවනය', 'Ready~සූදානම්', 'Q timeout~Q කාලය අවසන්'],
  ['Done~නිමයි', 'Running~ධාවනය', 'P exits~P නිමා වේ'],
];
export function systemCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  function station(i, intro, ...steps) {
    return lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      [0, 1, 2, 3],
    );
  }
  function switches(label, prompt, names, start, answer, format, why) {
    const q = set(label, prompt, 0, 2 ** names.length - 1, 1, start, '', answer, why);
    q.dial.format = format;
    return { ...q, bitLabels: names, switchOnly: true };
  }
  const apps = [t('Editor', 'සංස්කාරකය'), t('Calculator', 'ගණකය')];
  const appSet = (mask) =>
    apps.filter((_, i) => mask & (2 >> i)).join(' + ') || t('No apps', 'යෙදුම් නැත');
  const event = (prompt, start, answer, why) =>
    set('P · Q', prompt, 0, 5, 1, start, '', answer, why);
  return {
    taskDesk: station(
      0,
      'The OS shares the CPU, memory, files and devices. Try a desktop with 512 MiB of RAM. The OS uses 128 MiB, the editor 96 and the calculator 32 in this model.~මෙහෙයුම් පද්ධතිය CPU, මතකය, ගොනු හා උපාංග බෙදා දෙයි. මේ ආකෘතියේ RAM ධාරිතාව 512 MiB යි. පද්ධතිය 128 MiB, සංස්කාරකය 96 MiB සහ ගණකය 32 MiB භාවිත කරයි.',
      switches(
        'RAM',
        'Open both apps. Watch how much of the 512 MiB remains free.~යෙදුම් දෙකම විවෘත කරන්න. 512 MiB වලින් කොපමණ ඉතිරි වේදැයි බලන්න.',
        apps,
        0,
        3,
        appSet,
        '128 + 96 + 32 = 256 MiB in use. Half the memory is still free.~භාවිතය 128 + 96 + 32 = 256 MiB යි. මතකයෙන් අඩක් තවම හිස් යි.',
      ),
      pick(
        'CPU',
        'Both apps make progress on one core with one hardware thread. How?~එක් දෘඩාංග ත්‍රෙඩයක් ඇති තනි හරයක යෙදුම් දෙකම ඉදිරියට යන්නේ කෙසේද?',
        [
          'Two users sign in~පරිශීලකයන් දෙදෙනෙක් පිවිසෙති',
          'The OS alternates CPU time~පද්ධතිය මාරුවෙන් මාරුවට CPU කාලය දෙයි',
          'Extra RAM creates a core~අමතර RAM මඟින් හරයක් සෑදේ',
        ],
        1,
        'Short time slices let both tasks progress. This is multitasking. Multi-user support concerns different users.~කුඩා කාල කොටස් නිසා වැඩ දෙකම ඉදිරියට යයි. මෙය බහුකාර්ය බවයි. බහු පරිශීලක බව යනු කිහිප දෙනකුට පද්ධතිය භාවිත කළ හැකි බවයි.',
      ),
      switches(
        'RAM',
        'Keep the editor open. Free 32 MiB by closing just the calculator.~සංස්කාරකය විවෘතව තබන්න. ගණකය පමණක් වසා 32 MiB නිදහස් කරන්න.',
        apps,
        3,
        2,
        appSet,
        'Only the editor and OS remain. Free RAM rises from 256 to 288 MiB in this model.~ඉතිරි වන්නේ සංස්කාරකය හා පද්ධතියයි. මෙහි හිස් මතකය 256 සිට 288 MiB දක්වා ඉහළ යයි.',
      ),
      pick(
        'GUI · CLI',
        'You click Save in the editor. Which OS service organises the named file in a folder?~සංස්කාරකයේ Save ක්ලික් කළ විට නමක් ඇති ගොනුව ෆෝල්ඩරයක සංවිධානය කරන සේවාව කුමක්ද?',
        [
          'CPU scheduling~CPU කාලය වෙන් කිරීම',
          'Display brightness~තිර දීප්තිය',
          'File management~ගොනු කළමනාකරණය',
        ],
        2,
        'The graphical interface accepts your click. The file system manages the name, path and storage. Commands can request the same service.~චිත්‍රක අතුරුමුහුණත ක්ලික් කිරීම ලබා ගනී. ගොනු පද්ධතිය නම, මාර්ගය හා ගබඩාව පාලනය කරයි. විධාන මඟින් ද එම සේවාව ඉල්ලිය හැක.',
      ),
    ),
    blockStore: station(
      1,
      'Save a 10 KiB report on a disk with 4 KiB blocks. Only blocks 2, 5 and 9 are free. Count data blocks only.~4 KiB බ්ලොක් සහිත තැටියක 10 KiB වාර්තාවක් තබමු. හිස්ව ඇත්තේ 2, 5 හා 9 පමණි. දත්ත බ්ලොක් පමණක් ගණන් කරන්න.',
      set(
        '4 KiB',
        'Reserve the fewest whole 4 KiB blocks that can hold 10 KiB.~10 KiB සඳහා ප්‍රමාණවත් අවම සම්පූර්ණ 4 KiB බ්ලොක් ගණන වෙන් කරන්න.',
        1,
        5,
        1,
        1,
        '',
        3,
        'Two blocks hold 8 KiB. The last 2 KiB need a third block, so round 10 ÷ 4 up to 3.~බ්ලොක් දෙකකට 8 KiB පමණක් අඩංගු වේ. අවසන් 2 KiB සඳහා තුන්වැන්න අවශ්‍ය නිසා 10 ÷ 4 ඉහළට වට කළ විට 3 යි.',
      ),
      switches(
        '2 → 5 → 9',
        'Select the three free blocks 2, 5 and 9 for the report. Follow the links in ascending order.~වාර්තාව සඳහා හිස් බ්ලොක් 2, 5 හා 9 තෝරන්න. වැඩිවන පිළිවෙළට සබැඳි බලන්න.',
        blockIds,
        0,
        fileMask,
        (m) => allocated(m).join(' → ') || '∅',
        'Linked allocation can follow 2 → 5 → 9. Contiguous allocation would need three neighbouring free blocks.~සබැඳි වෙන් කිරීමේදී 2 → 5 → 9 ලෙස යා හැක. අඛණ්ඩ වෙන් කිරීමට යාබද හිස් බ්ලොක් තුනක් අවශ්‍යයි.',
      ),
      set(
        'KiB',
        'Three 4 KiB blocks hold the 10 KiB report. Mark the unused space in the last block.~4 KiB බ්ලොක් තුනේ 10 KiB වාර්තාව ඇත. අවසන් බ්ලොක් එකේ භාවිත නොවන ඉඩ සලකුණු කරන්න.',
        0,
        4,
        1,
        0,
        'KiB',
        2,
        '12 − 10 = 2 KiB. This unused space inside an allocated block is internal fragmentation.~12 − 10 = 2 KiB යි. වෙන් කළ බ්ලොක් එකක් තුළ ඉතිරි ඉඩ අභ්‍යන්තර ඛණ්ඩනයයි.',
      ),
      pick(
        'Index~දර්ශකය',
        'Which method keeps the addresses 2, 5 and 9 together in a separate list?~2, 5 හා 9 ලිපින වෙනම ලැයිස්තුවක එකට තබන ක්‍රමය කුමක්ද?',
        ['Contiguous~අඛණ්ඩ', 'Indexed~දර්ශක', 'Linked~සබැඳි'],
        1,
        'An index lists the block addresses together. A linked file instead points to the next block along its chain.~දර්ශකය බ්ලොක් ලිපින එකට තබයි. සබැඳි ක්‍රමයේ එක් බ්ලොක් එකකින් ඊළඟ බ්ලොක් එක දක්වයි.',
      ),
    ),
    processRail: station(
      2,
      'Follow two processes on one core. P asks for a file while Q is ready. Move along the events to see who can run.~තනි හරයක ක්‍රියාවලි දෙකක් බලමු. Q සූදානම්ව සිටින විට P ගොනුවක් ඉල්ලයි. එක් එක් සිද්ධියේදී ධාවනය විය හැකි ක්‍රියාවලිය බලන්න.',
      event(
        'Move to the first event where P has the CPU and Q is ready.~P ට CPU ලැබී Q සූදානම්ව සිටින පළමු සිද්ධිය තෝරන්න.',
        0,
        1,
        'At event 1 the dispatcher gives P the CPU. Q can run but must wait for its turn.~සිද්ධි 1 දී P ට CPU ලැබේ. Q ධාවනයට සූදානම් වුවත් එහි වාරය එන තෙක් සිටිය යුතුයි.',
      ),
      event(
        'Stop when P is waiting for a file read and Q has taken the CPU.~P ගොනුව කියවන තෙක් රැඳී සිටින අතර Q ට CPU ලැබුණු අවස්ථාවේ නවත්වන්න.',
        1,
        2,
        'At event 2 P needs I/O. The OS saves its context and runs Q while the device works.~සිද්ධි 2 දී P ට ආදාන අවශ්‍යයි. පද්ධතිය P හි සන්දර්භය සුරකියි. උපාංගය වැඩ කරන අතර Q ධාවනය වේ.',
      ),
      event(
        'Find the event when the file is ready but Q is still running.~ගොනුව කියවා අවසන් නමුත් Q තවමත් ධාවනය වන සිද්ධිය සොයන්න.',
        2,
        3,
        'At event 3 the completion interrupt makes P ready. Q keeps the CPU until its slice ends in this example.~සිද්ධි 3 දී කියවීම අවසන් බව දක්වන බාධාවෙන් P සූදානම් වේ. මෙහි Q හි කාලය අවසන් වන තෙක් එය CPU භාවිත කරයි.',
      ),
      pick(
        'PCB',
        'Q uses its whole time slice and still has work. It needs no I/O. Which state comes next for Q?~Q හි කාල කොටස අවසන් වුවත් තවත් වැඩ ඇත. ආදාන හෝ ප්‍රතිදාන අවශ්‍ය නැත. Q ඊළඟට යන තත්ත්වය කුමක්ද?',
        [
          'Terminated~නිමා වූ',
          'Waiting for I/O~ආදාන හෝ ප්‍රතිදාන සඳහා රැඳී සිටින',
          'Ready~සූදානම්',
        ],
        2,
        'At event 4 Q returns to Ready. Its process control block saves the program counter and registers for the next turn. P runs and then exits at event 5.~සිද්ධි 4 දී Q යළි සූදානම් වේ. එහි ක්‍රියාවලි පාලන ඛණ්ඩයේ වැඩසටහන් ගණකය හා රෙජිස්තර අගයන් සුරැකේ. P ධාවනය වී සිද්ධි 5 දී නිමා වේ.',
      ),
    ),
    timeSlice: station(
      3,
      'P and Q arrive at 0 ms, P first. They need 5 and 3 ms of CPU time. Each tile is 1 ms. Ignore I/O and switching cost.~P හා Q දෙකම 0 ms දී පැමිණේ. P පළමුව යි. CPU කාලය 5 හා 3 ms යි. කොටුවක් 1 ms යි. ආදාන, ප්‍රතිදාන හා මාරු කාලය නොසලකන්න.',
      set(
        'Round Robin',
        'Set the time slice so Q first gets the CPU at 2 ms. Both arrive at 0 and P runs first.~දෙකම 0 දී පැමිණ P පළමුව ධාවනය වේ. Q ට මුලින්ම 2 ms දී CPU ලැබෙන ලෙස කාල කොටස සකසන්න.',
        1,
        5,
        1,
        5,
        'ms',
        2,
        'The order is P 0–2, Q 2–4, P 4–6, Q 6–7 and P 7–8. A shorter final turn returns the CPU early.~පිළිවෙළ P 0–2, Q 2–4, P 4–6, Q 6–7 හා P 7–8 යි. අවසන් වාරය කෙටි නම් CPU කලින් නිදහස් වේ.',
      ),
      set(
        'P',
        'P arrives at 0 ms, runs for 5 ms in total and finishes at 8 ms. Mark its total waiting time. Each dash on the top row is 1 ms of waiting.~P පැමිණෙන්නේ 0 ms දී යි. මුළු ධාවන කාලය 5 ms හා නිමාව 8 ms යි. ඉහළ පේළියේ ඉරක් පොරොත්තු කාලය 1 ms දක්වයි. මුළු පොරොත්තු කාලය සලකුණු කරන්න.',
        0,
        8,
        1,
        0,
        'ms',
        3,
        'P waits from 2 to 4 and from 6 to 7. That is 8 − 0 − 5 = 3 ms.~P 2 සිට 4 හා 6 සිට 7 දක්වා පොරොත්තුවේ සිටී. එනම් 8 − 0 − 5 = 3 ms යි.',
      ),
      set(
        'P + Q',
        'With a 2 ms slice, Q finishes at 7 after 3 ms of work. Both arrived at 0. Count the waiting marks on both rows and find the mean wait.~2 ms කාල කොටසකදී Q වැඩ 3 ms කර 7 දී නිමා වේ. දෙකම 0 දී පැමිණියේය. පේළි දෙකේම ඉරි ගණන් කර සාමාන්‍ය පොරොත්තු කාලය සොයන්න.',
        0,
        6,
        0.5,
        0,
        'ms',
        3.5,
        'Q waits 7 − 3 = 4 ms. P waits 3 ms. Their mean is (3 + 4) ÷ 2 = 3.5 ms.~Q හි පොරොත්තුව 7 − 3 = 4 ms යි. P සඳහා 3 ms යි. සාමාන්‍යය (3 + 4) ÷ 2 = 3.5 ms යි.',
      ),
      pick(
        'FCFS',
        'Run P for 5 ms, then Q for 3 ms without interruption. Both arrive at 0. What is the mean wait?~දෙකම 0 දී පැමිණේ. P සඳහා 5 ms ද ඉන්පසු Q සඳහා 3 ms ද අඛණ්ඩව දෙන්න. සාමාන්‍ය පොරොත්තුව කීයද?',
        ['3.5 ms', '2.5 ms', '5 ms'],
        1,
        'First come, first served gives P zero wait and Q 5 ms. The mean is 2.5 ms, though Q starts later than with a 2 ms slice.~පළමුව පැමිණි P ට පොරොත්තුවක් නැත. Q ට 5 ms යි. සාමාන්‍යය 2.5 ms වුවත් Q ඇරඹෙන්නේ 2 ms කාල කොටසක් දුන් විටට වඩා පසුවයි.',
      ),
    ),
    pageBridge: station(
      4,
      'An editor sends a report to the printer. Trace virtual byte address 2500 through the memory management unit (MMU). Pages and frames start at zero.~සංස්කාරකයෙන් වාර්තාවක් මුද්‍රණයට යවමු. අතථ්‍ය බයිට් ලිපිනය 2500 මතක කළමනාකරණ ඒකකය හරහා යන අයුරු බලන්න. පිටු හා රාමු අංක 0 සිට ඇරඹේ.',
      set(
        '1024 B',
        'Each page holds 1024 bytes. Select the page containing address 2500, counting from page 0.~පිටුවකට බයිට් 1024 යි. 0 සිට ගණන් කර ලිපිනය 2500 අයත් පිටුව තෝරන්න.',
        0,
        3,
        1,
        0,
        '',
        2,
        'Page 2 spans 2048 to 3071. Whole division gives 2500 ÷ 1024 = 2 with 452 left over.~පිටු 2 හි පරාසය 2048 සිට 3071 යි. 2500 අගය 1024 න් බෙදූ විට ලබ්ධිය 2 හා ශේෂය 452 යි.',
      ),
      pick(
        'Offset~විස්ථාපනය',
        'Page 2 starts at 2048. How many bytes from its start is address 2500?~පිටු 2 ආරම්භය 2048 යි. එතැන් සිට 2500 දක්වා බයිට් කීයද?',
        ['1024 B', '2048 B', '452 B'],
        2,
        '2500 − 2048 = 452. The offset stays the same when the MMU replaces a page number with a frame number.~2500 − 2048 = 452 යි. MMU මඟින් පිටු අංකය වෙනුවට රාමු අංකය යෙදූ විට විස්ථාපනය වෙනස් නොවේ.',
      ),
      set(
        'MMU',
        'Keep offset 452. Select the 1024-byte frame that gives physical address 5572.~විස්ථාපනය 452 ලෙස තබන්න. භෞතික ලිපිනය 5572 ලබා දෙන බයිට් 1024 රාමුව තෝරන්න.',
        0,
        7,
        1,
        0,
        '',
        5,
        'Frame 5 begins at 5120. Add 452 to reach 5572. If the page is absent from RAM, a page fault occurs.~රාමු 5 ආරම්භය 5120 යි. 452 එක් කළ විට 5572 යි. පිටුව RAM තුළ නැත්නම් පිටු දෝෂයක් ඇති වේ.',
      ),
      pick(
        'Spooling',
        'The printer is busy. How can the editor hand off the report and keep working?~මුද්‍රකය කාර්යබහුලයි. වාර්තාව භාර දී සංස්කාරකයට දිගටම වැඩ කළ හැක්කේ කෙසේද?',
        [
          'Stop the CPU~CPU නවතන්න',
          'Queue the job with the spooler~මුද්‍රණ පෝලිමට කාර්යය දෙන්න',
          'Delete the report~වාර්තාව මකන්න',
        ],
        1,
        'The spooler holds the job and sends it to the printer when its turn arrives. The editor can continue before printing finishes.~මුද්‍රණ සේවාව කාර්යය තබාගෙන වාරය පැමිණි විට මුද්‍රකයට යවයි. මුද්‍රණය අවසන් වීමට පෙර සංස්කාරකයට වැඩ කළ හැක.',
      ),
    ),
  };
}
