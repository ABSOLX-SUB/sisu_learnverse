import { ictUnits } from './guide.js';
import { lessonTools } from '../bst/lesson-tools.js';
import { bank } from './evolution-quiz.js';
const unit = ictUnits[1];
export const jobs = unit.stations.map(([id, page, name], i) => {
  const [prompt, a, b, c, reason] = bank[id].check;
  const topic = '2.' + (i + 1);
  return {
    id,
    page,
    name,
    grade: unit.grade,
    code: topic,
    topic,
    zone: 1,
    check: { prompt, options: [a, b, c], reason },
  };
});
export function evolutionCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const scene = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, i) => i),
    );
  return {
    chipTrail: scene(
      0,
      'Count eight visitors and five new arrivals. Compare the electronic switches that made computers smaller.~අමුත්තන් අට දෙනාට තවත් පස් දෙනෙක් එකතු වෙති. පරිගණක කුඩා කළ ඉලෙක්ට්‍රොනික ස්විච සසඳන්න.',
      set(
        'Abacus~ඇබකසය',
        'Add 5 to 8. Slide to the new total. Count the beads on the left of each row.~8 ට 5 එකතු කර නව එකතුව සකසන්න. එක් පේළියේ වම් පස පබළු ගණන් කරන්න.',
        0,
        19,
        1,
        8,
        '',
        13,
        'Ten ones become one ten. The top row holds one ten and the lower row holds three ones.~ඒකක දහයක් දහයේ එකකි. ඉහළ පේළියේ දහයේ එකක් හා පහළ පේළියේ ඒකක තුනක් ඇත.',
      ),
      mark(
        'First generation~පළමු පරම්පරාව',
        'Which switch used a heated filament inside a glass envelope?~වීදුරු ආවරණයක් තුළ රත් කළ සූත්‍රිකාවක් තිබූ උපාංගය කුමක්ද?',
        [
          'A · Transistor~A · ට්‍රාන්සිස්ටරය',
          'B · Vacuum tube~B · රික්ත නළය',
          'C · IC~C · සංගෘහිත පරිපථය',
        ],
        1,
        'B is a vacuum tube. Large banks of heated tubes required space and cooling.~B රික්ත නළයයි. නළ රැසක් සඳහා වැඩි ඉඩක් හා සිසිලනය අවශ්‍ය විය.',
      ),
      mark(
        'Second generation~දෙවන පරම්පරාව',
        'Tap the smaller three-lead component that replaced tubes as a switch.~රික්ත නළ වෙනුවට යෙදූ අග්‍ර තුනේ කුඩා උපාංගය තෝරන්න.',
        ['A · Transistor', 'B · Tube', 'C · IC'],
        0,
        'A is the transistor. It switches electronically without a heated filament.~A ට්‍රාන්සිස්ටරයයි. රත් වන සූත්‍රිකාවක් නොමැතිව එය ක්‍රියා කරයි.',
      ),
      pick(
        'Integration~ඒකාබද්ධ කිරීම',
        'After integrated circuits, what brought the CPU onto a single chip?~සංගෘහිත පරිපථවලින් පසු CPU එක තනි චිපයකට ගෙන ආවේ කුමක්ද?',
        ['Magnetic tape~චුම්බක පටිය', 'Keyboard~යතුරු පුවරුව', 'Microprocessor~ක්ෂුද්‍ර සකසනය'],
        2,
        'Third-generation machines used integrated circuits. A microprocessor integrates CPU functions on a chip.~තෙවන පරම්පරාවේ සංගෘහිත පරිපථ යොදා ගත්තා. ක්ෂුද්‍ර සකසනයක CPU කාර්යයන් චිපයකට එක් කරයි.',
      ),
    ),
    ticketDesk: scene(
      1,
      'Choose input and output equipment for a museum ticket desk. Store the visitor log for use on another computer.~කෞතුකාගාර ටිකට් කවුළුවට ආදාන හා ප්‍රතිදාන උපකරණ තෝරන්න. වාර්තාව වෙනත් පරිගණකයකට ගෙන යන්න.',
      mark(
        'Read~කියවීම',
        'Scan a striped ticket code without typing. Which device is the input?~ටිකට්පතේ තීරු කේතය යතුරු ලියනය නොකර කියවන උපකරණය තෝරන්න.',
        ['A · Reader~A · කියවනය', 'B · Screen~B · තිරය', 'C · Printer~C · මුද්‍රකය'],
        0,
        'A reads the bar pattern as an identifier. OMR would detect filled marks on a form instead.~A තීරු රටාවෙන් අංකය කියවයි. OMR මඟින් පෝරමයක පිරවූ සලකුණු කියවයි.',
      ),
      mark(
        'Interact~අන්තර්ක්‍රියාව',
        'Visitors tap the time they see. Which device can both display and receive a selection?~පෙන්වන වේලාව ස්පර්ශ කර තේරීමට හැකි උපකරණය කුමක්ද?',
        ['A · Reader', 'B · Touchscreen', 'C · Printer'],
        1,
        'B displays the schedule and senses touch. It serves as both output and input.~B වේලාවන් පෙන්වා ස්පර්ශය හඳුනා ගනී. එය ප්‍රතිදානය හා ආදානය දෙකම සපයයි.',
      ),
      mark(
        'Print~මුද්‍රණය',
        'Select the device that produces a paper receipt.~කඩදාසි රිසිට්පතක් ලබා දෙන උපකරණය තෝරන්න.',
        ['A · Reader', 'B · Touchscreen', 'C · Printer'],
        2,
        'C produces a hard copy. A plotter is better suited to a large line drawing.~C මුද්‍රිත පිටපතක් දෙයි. විශාල රේඛා චිත්‍රයකට ලකුණුකරණ යන්ත්‍රයක් වඩා ගැළපේ.',
      ),
      pick(
        'Transfer~මාරු කිරීම',
        'Carry the log to an offline computer with a compatible USB port.~ජාලයට සම්බන්ධ නැති USB කෙවෙනියක් ඇති පරිගණකයකට වාර්තාව ගෙන යන්න.',
        ['RAM', 'USB flash drive~USB ෆ්ලෑෂ් ධාවකය', 'Monitor~තිරය'],
        1,
        'A USB drive retains files without power. Check the port and available capacity first.~USB ධාවකය විදුලිය නැති විටත් ගොනු රඳවයි. කෙවෙනිය හා ඉතිරි ධාරිතාව බලන්න.',
      ),
    ),
    cpuTrace: scene(
      2,
      'Memory holds both instructions and data. Follow a three-instruction program with one address per instruction. ACC is the accumulator.~උපදෙස් හා දත්ත එකම මතකයේ ඇත. උපදෙසකට එක් ලිපිනයක් බැගින් උපදෙස් තුනක් අනුගමනය කරන්න. ACC යනු සමුච්චායකයයි.',
      pick(
        'Fetch~ආහරණය',
        'PC holds 10. Which address goes into the memory address register to fetch the first instruction?~PC අගය 10 යි. පළමු උපදෙස ගැනීමට මතක ලිපින රෙජිස්තරයට දෙන ලිපිනය කුමක්ද?',
        ['30', '10', '31'],
        1,
        'The program counter gives the instruction address 10. The control unit decodes LOAD 30 and reads the data at 30.~වැඩසටහන් ගණකය දෙන උපදෙස් ලිපිනය 10 යි. පාලන ඒකකය LOAD 30 විකේතනය කර 30 හි දත්ත කියවයි.',
      ),
      set(
        'ADD 31',
        'ACC holds 7 after LOAD 30. Address 31 holds 5. Set ACC after the ALU adds them.~LOAD 30 පසු ACC හි 7 යි. 31 හි 5 යි. එකතු කළ පසු ACC අගය සකසන්න.',
        0,
        20,
        1,
        7,
        '',
        12,
        'ADD 31 adds the contents of address 31. The ALU calculates 7 + 5 = 12.~ADD 31 මඟින් එකතු කරන්නේ 31 හි ඇති දත්තයි. ALU මඟින් 7 + 5 = 12 ලබා ගනී.',
      ),
      set(
        'STORE 32',
        'Set the destination address for STORE 32. The result travels on the data bus.~STORE 32 සඳහා ගමනාන්ත ලිපිනය සකසන්න. ප්‍රතිඵලය දත්ත බසයෙන් යයි.',
        30,
        34,
        1,
        30,
        '',
        32,
        'The address bus selects 32. The control bus signals a write and the data bus carries 12.~ලිපින බසය 32 තෝරයි. පාලන බසයෙන් ලිවීම දන්වයි. දත්ත බසය 12 ගෙන යයි.',
      ),
      set(
        'Next PC~ඊළඟ PC',
        'Instructions at 10, 11 and 12 ran without a jump. Set the next PC.~10, 11 හා 12 උපදෙස් අනුපිළිවෙළින් අවසන් විය. ඊළඟ PC අගය සකසන්න.',
        10,
        16,
        1,
        12,
        '',
        13,
        'Each fetch advances PC by one in this model. The next instruction is at 13.~මෙහි එක් ආහරණයකදී PC එකකින් වැඩි වේ. ඊළඟ උපදෙස 13 හි ඇත.',
      ),
    ),
    memoryVault: scene(
      3,
      'Compare cache, RAM and an SSD. Estimate average access time and save the log before switching off.~නිහිත මතකය, RAM සහ SSD සසඳන්න. සාමාන්‍ය ප්‍රවේශ කාලය සොයා වාර්තාව සුරකින්න.',
      mark(
        'Cache~නිහිත මතකය',
        'Which of these three typically gives the CPU the fastest access?~මෙම තුනෙන් සාමාන්‍යයෙන් CPU වෙත වේගවත්ම ප්‍රවේශය දෙන්නේ කුමක්ද?',
        ['A · SSD', 'B · RAM', 'C · Cache'],
        2,
        'Cache often uses fast SRAM. Registers inside the CPU are even closer to the calculation.~නිහිත මතකයේ බොහෝ විට වේගවත් SRAM යොදා ගනී. CPU රෙජිස්තර ගණනයට තවත් සමීපය.',
      ),
      set(
        'Average~සාමාන්‍යය',
        '90 hits take 2 ns each. 10 misses take 52 ns each in total. Set the mean time per access.~ප්‍රවේශ 90 කට එකකට 2 ns ද අනෙක් 10 ට එකකට මුළු කාලය 52 ns ද වේ. සාමාන්‍යය සොයන්න.',
        0,
        52,
        1,
        0,
        ' ns',
        7,
        '(90 × 2 + 10 × 52) ÷ 100 = 7 ns. The 52 ns already includes the cache lookup.~(90 × 2 + 10 × 52) ÷ 100 = 7 ns. 52 ns තුළ නිහිත මතකය බැලූ කාලය ද ඇත.',
      ),
      mark(
        'Save~සුරකින්න',
        'Where should the visitor log be written to survive power loss?~විදුලිය නැති වූ විටත් වාර්තාව තබා ගැනීමට එය ලියන්නේ කොතැනටද?',
        ['A · SSD', 'B · RAM', 'C · Cache'],
        0,
        'Flash storage on the SSD retains the saved log. Ordinary RAM and cache need power.~SSD හි ෆ්ලෑෂ් මතකය සුරැකි වාර්තාව රඳවයි. සාමාන්‍ය RAM හා නිහිත මතකයට විදුලිය අවශ්‍යයි.',
      ),
      pick(
        'Power off~විදුලිය විසන්ධි කිරීම',
        'The saved log has 12 entries. One more entry exists only in RAM. How many remain on the SSD after power loss?~සුරැකි වාර්තාවේ සටහන් 12 යි. තවත් එකක් RAM හි පමණි. විදුලිය නැති වූ පසු SSD හි කීයක් ඉතිරි වේද?',
        ['13', '0', '12'],
        2,
        'The saved 12 remain. The unsaved change disappears when RAM loses power.~සුරැකි 12 ඉතිරි වේ. RAM වෙත විදුලිය නැති විට සුරැකුවේ නැති වෙනස මැකේ.',
      ),
    ),
  };
}
