import { lessonTools } from '../bst/lesson-tools.js';

// Grade 13, learning outcome 21.1. All three stations belong to lesson 65.
export const jobs = [
  {
    id: 'socketBoard',
    name: 'Fit the parts on a motherboard~මවු පුවරුවට කොටස් සවි කරමු',
    check: {
      prompt:
        'Which part holds the startup firmware while power is off?~විදුලිය විසන්ධි කළ විටත් ආරම්භක උපදෙස් රඳවා ගන්නේ කුමක්ද?',
      options: ['ROM / flash', 'RAM', 'CPU'],
      reason:
        'The CPU runs startup instructions stored in non-volatile memory such as ROM or flash. RAM loses its contents without power.~CPU එක ROM හෝ ෆ්ලෑෂ් වැනි නෂ්‍ය නොවන මතකයේ ඇති ආරම්භක උපදෙස් ක්‍රියාත්මක කරයි. විදුලිය නැති විට RAM හි දත්ත නැති වේ.',
    },
  },
  {
    id: 'saveTrace',
    name: 'Trace a keystroke into a file~යතුරු පුවරුවේ සිට ගොනුව දක්වා',
    check: {
      prompt:
        'You save 81, then type 95. Autosave is off. What will you find if you discard changes and reopen the file?~81 සුරැකීමෙන් පසු 95 ඇතුළත් කළා. ස්වයංක්‍රීය සුරැකීම අක්‍රියයි. වෙනස්කම් ඉවත දමා ගොනුව නැවත විවෘත කළ විට පෙනෙන්නේ කුමක්ද?',
      options: ['81', '95', '0'],
      reason:
        'The screen showed the working copy. The last successful save wrote 81 to storage, so reopening retrieves 81.~තිරයේ පෙනුණේ වැඩ කරන පිටපතයි. අවසන් වරට ගබඩාවට ලියූ අගය 81 නිසා නැවත ලැබෙන්නේ 81 යි.',
    },
  },
  {
    id: 'deviceDesk',
    name: 'Equip a ticket counter~ප්‍රවේශපත් කවුළුවට උපකරණ තෝරමු',
    check: {
      prompt:
        'A laptop combines the screen and keyboard in one case. Does that change their roles?~ලැප්ටොප් පරිගණකයක තිරය හා යතුරු පුවරුව එකම ඒකකයක තිබීමෙන් ඒවායේ කාර්ය වෙනස් වේද?',
      options: [
        'No, classify each by data direction~නැහැ, දත්ත ගමන් කරන දිශාව බලන්න',
        'Both become inputs~දෙකම ආදාන වේ',
        'Both become outputs~දෙකම ප්‍රතිදාන වේ',
      ],
      reason:
        'The keyboard sends input and the display presents output, just as on a desktop. A touch layer can also receive input.~ඩෙස්ක්ටොප් පරිගණකයක මෙන්ම යතුරු පුවරුව ආදාන ලබා දෙන අතර තිරය ප්‍රතිදාන පෙන්වයි. ස්පර්ශ ස්තරයකට ආදානත් ලබාගත හැකියි.',
    },
  },
].map((job, i) => ({ ...job, grade: 13, zone: 0, page: 68, code: '65' + 'ABC'[i], topic: '21.1' }));

export function hardwareCourse(t) {
  const { lesson, mark, pick } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: true })),
      steps.map((_, n) => n),
    );
  const parts = ['A · CPU', 'B · RAM', 'C · SSD'];
  const devices = [
    'A · Trackball~A · මාර්ග ගුලාව',
    'B · Touchscreen~B · ස්පර්ශ තිරය',
    'C · Printer~C · මුද්‍රකය',
    'D · Speaker~D · ස්පීකරය',
  ];
  const type = (label, prompt, answer, why) => ({
    entry: true,
    label: t(...label.split('~')),
    prompt: t(...prompt.split('~')),
    answer,
    why: t(...why.split('~')),
  });
  return {
    socketBoard: station(
      0,
      'The motherboard connects the parts of a computer. Select a letter on the virtual board to fit each part. Watch how the square socket, long slot and drive bay differ.~මවු පුවරුව පරිගණකයේ කොටස් සම්බන්ධ කරයි. කොටස සවි කිරීමට ආකෘතියේ අකුරක් තෝරන්න. හතරැස් කෙවෙනිය, දිගු විවරය හා ධාවකය සඳහා ඇති ඉඩ සසඳන්න.',
      [
        mark(
          'Processor~සකසනය',
          'Fit the part that executes program instructions.~ක්‍රමලේඛයේ උපදෙස් ක්‍රියාත්මක කරන කොටස සවි කරන්න.',
          parts,
          0,
          'A is the CPU. It fits the square socket and executes instructions such as adding two numbers.~A යනු CPU එකයි. එය හතරැස් කෙවෙනියට සවි වන අතර සංඛ්‍යා දෙකක් එකතු කිරීම වැනි උපදෙස් ක්‍රියාත්මක කරයි.',
        ),
        mark(
          'Working memory~තාවකාලික මතකය',
          'Install the memory module that holds data while a program is running.~ක්‍රමලේඛය ක්‍රියාත්මක වන විට දත්ත තාවකාලිකව රඳවන මතක ඒකකය සවි කරන්න.',
          parts,
          1,
          'B is RAM. The long module holds the working copy of your data while the machine is powered.~B යනු RAM එකයි. මෙම දිගු මතක ඒකකයේ විදුලිය ඇති විට වැඩ කරන දත්ත පිටපත රඳවා ගනී.',
        ),
        mark(
          'Storage~ගබඩාව',
          'Fit the drive that can keep your saved files after shutdown.~පරිගණකය වසා දැමූ පසුවත් සුරැකි ගොනු රඳවා ගන්නා ධාවකය සවි කරන්න.',
          parts,
          2,
          'C is the solid-state drive (SSD). It stores files in flash memory that retains data without power.~C යනු SSD ධාවකයයි. එහි ෆ්ලෑෂ් මතකය විදුලිය නොමැතිවත් ගොනු රඳවා ගනී.',
        ),
      ],
    ),
    saveTrace: station(
      1,
      'Enter a mark into a new file. Compare the display, RAM and SSD after each action. Autosave is off in this simulation.~නව ගොනුවකට ලකුණක් ඇතුළත් කරන්න. එක් එක් පියවරෙන් පසු තිරය, RAM හා SSD අගයන් සසඳන්න. ආකෘතියේ ස්වයංක්‍රීය සුරැකීම අක්‍රියයි.',
      [
        type(
          'Input~ආදානය',
          'Type 42 using your keyboard. Watch the monitor as you type.~යතුරු පුවරුවෙන් 42 ඇතුළත් කරමින් තිරය බලන්න.',
          42,
          'The keyboard sends 42 as input. The CPU runs the editor, which keeps the working copy in RAM and displays 42. The file has not been saved yet.~යතුරු පුවරුවෙන් 42 යන ආදානය ලැබේ. CPU එක සංස්කාරකය ක්‍රියාත්මක කරයි. වැඩ කරන පිටපත RAM හි ඇති අතර තිරයේ 42 පෙනේ. ගොනුව තවම සුරැකී නැත.',
        ),
        pick(
          'Save~සුරකින්න',
          'Keep 42 available after shutdown. Choose the command.~වසා දැමීමෙන් පසුවත් 42 ලබා ගැනීමට අවශ්‍ය විධානය තෝරන්න.',
          ['Copy~පිටපත් කරන්න', 'Save~සුරකින්න', 'Print~මුද්‍රණය කරන්න'],
          1,
          'Save writes 42 to the SSD. Copy puts it on the clipboard and Print sends it to a printer.~සුරැකීමෙන් 42 අගය SSD එකට ලියවේ. පිටපත් කිරීමෙන් එය පසුරු පුවරුවටත් මුද්‍රණයෙන් මුද්‍රකයටත් යයි.',
        ),
        type(
          'Edit~සංස්කරණය',
          'Replace the mark with 57. Leave this change unsaved.~ලකුණ 57 ලෙස වෙනස් කරන්න. වෙනස සුරකින්න එපා.',
          57,
          'The screen and RAM now show 57. The SSD still holds 42 because no second save occurred.~තිරයේ හා RAM හි දැන් 57 ඇත. දෙවන වරට සුරැකුවේ නැති නිසා SSD හි තවමත් 42 ඇත.',
        ),
        pick(
          'Reopen~නැවත විවෘත කරන්න',
          'Predict the mark after discarding the edit and reopening the saved file.~වෙනස ඉවත දමා සුරැකි ගොනුව විවෘත කළ විට ලැබෙන ලකුණ තෝරන්න.',
          ['57', '0', '42'],
          2,
          'Reopening reads the saved 42 from the SSD into RAM. The unsaved 57 disappears from the display.~නැවත විවෘත කිරීමෙන් SSD හි සුරැකි 42 අගය RAM වෙත කියවයි. සුරැකුවේ නැති 57 තිරයෙන් ඉවත් වේ.',
        ),
      ],
    ),
    deviceDesk: station(
      2,
      'A passenger needs to select a route, hear an announcement and collect a ticket. Choose the device for each action. Think about which way the data travels.~මගියෙකුට මාර්ගයක් තෝරා නිවේදනය අසා ප්‍රවේශපතක් ලබාගත යුතුයි. දත්ත ගමන් කරන දිශාව අනුව එක් එක් කාර්යයට උපකරණය තෝරන්න.',
      [
        mark(
          'Touch~ස්පර්ශය',
          'Show the routes and accept a tap on the same surface.~මාර්ග පෙන්වන පෘෂ්ඨය මතම ස්පර්ශයෙන් තේරීමක් ලබාගන්න.',
          devices,
          1,
          'B shows the route as output. Its touch sensor sends the position of a tap back as input.~B තිරය මාර්ගය ප්‍රතිදානය ලෙස පෙන්වයි. එහි සංවේදකය ස්පර්ශ කළ ස්ථානය ආදානයක් ලෙස යවයි.',
        ),
        mark(
          'Point~දර්ශකය',
          'The clerk has very little desk space. Roll a ball to move the pointer without sliding the device.~මේසයේ ඉඩ අඩුයි. උපකරණය නොසොල්වා ගෝලයක් කරකවා දර්ශකය ගෙන යන්න.',
          devices,
          0,
          'A is a trackball. Its base stays still while its sensors convert the rolling motion into pointer input.~A යනු මාර්ග ගුලාවයි. පාදම නිශ්චලව තිබියදී ගෝලයේ චලනය සංවේදක මගින් දර්ශකයට ආදානයක් ලෙස ලබා දෙයි.',
        ),
        mark(
          'Audio~ශබ්දය',
          'Play a spoken confirmation for the passenger.~මගියාට තේරීම හඬින් දැනුම් දෙන්න.',
          devices,
          3,
          'D is a speaker. It turns an electrical signal into sound output. A microphone would capture sound instead.~D ස්පීකරය විදුලි සංඥාව ශබ්ද ප්‍රතිදානයක් කරයි. මයික්‍රොෆෝනය ශබ්දය ආදානයක් ලෙස ලබා ගනී.',
        ),
        mark(
          'Print~මුද්‍රණය',
          'Issue a paper ticket the passenger can carry.~මගියාට ගෙන යා හැකි කඩදාසි ප්‍රවේශපතක් නිකුත් කරන්න.',
          devices,
          2,
          'C prints the ticket. The digital record becomes a physical output the passenger can keep.~C මුද්‍රකය ප්‍රවේශපත මුද්‍රණය කරයි. අංකිත වාර්තාව මගියාට තබා ගත හැකි භෞතික ප්‍රතිදානයක් බවට පත් වේ.',
        ),
      ],
    ),
  };
}
