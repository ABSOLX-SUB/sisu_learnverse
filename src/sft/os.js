import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'bootDesk',
    code: '66A',
    page: 69,
    topic: '22.1',
    name: 'Boot a computer and explore the desktop~පරිගණකය අරඹා වැඩතලය හඳුනාගනිමු',
    check: {
      prompt:
        'You opened a folder with an icon, then listed its contents in a terminal. What changed?~නිරූපකයකින් ෆෝල්ඩරයක් විවෘත කර ටර්මිනලයෙන් එහි අන්තර්ගතය ලැයිස්තුගත කළා. වෙනස් වූයේ කුමක්ද?',
      options: [
        'The interface~අතුරු මුහුණත',
        'The operating system~මෙහෙයුම් පද්ධතිය',
        'The folder contents~ෆෝල්ඩරයේ අන්තර්ගතය',
      ],
      reason:
        'A graphical user interface (GUI) and a command line (CLI) can access the same files on one operating system.~එකම මෙහෙයුම් පද්ධතියේ චිත්‍රක අතුරු මුහුණතෙන් (GUI) හා විධාන පේළියෙන් (CLI) එකම ගොනු වෙත පිවිසිය හැකියි.',
    },
  },
  {
    id: 'taskMeter',
    code: '66B',
    page: 69,
    topic: '22.1',
    name: 'Share RAM between apps~යෙදුම් අතර RAM බෙදා දෙමු',
    check: {
      prompt:
        'Why might an app slow down even with low CPU usage?~CPU භාවිතය අඩු වුවත් යෙදුමක් මන්දගාමී විය හැක්කේ ඇයි?',
      options: [
        'It may be waiting for data from storage~ගබඩාවෙන් දත්ත ලැබෙන තුරු රැඳී සිටිය හැකියි',
        'The CPU must be off~CPU එක අක්‍රිය වී තිබිය යුතුයි',
        'The keyboard uses all RAM~යතුරු පුවරුව සියලු RAM භාවිත කරයි',
      ],
      reason:
        'With little available RAM, the OS may transfer memory pages to and from slower storage. Check disk activity as well as CPU usage.~RAM හි ඉඩ අඩු වූ විට මෙහෙයුම් පද්ධතිය මතක පිටු මන්දගාමී ගබඩාව සමඟ හුවමාරු කළ හැකියි. CPU භාවිතය සමඟ තැටි ක්‍රියාකාරිත්වයත් බලන්න.',
    },
  },
  {
    id: 'reportFiles',
    code: '67',
    page: 70,
    topic: '22.2',
    name: 'Organise a flow experiment report~ප්‍රවාහ පරීක්ෂණයේ ගොනු සකසමු',
    check: {
      prompt:
        'How can you deliver the table as a real PDF?~වගුව සැබෑ PDF ගොනුවක් ලෙස ලබා දෙන්නේ කෙසේද?',
      options: [
        'Export as PDF in the spreadsheet app~පැතුරුම්පත් යෙදුමෙන් PDF ලෙස නිර්යාත කරන්න',
        'Rename .csv to .pdf~.csv වෙනුවට .pdf යොදන්න',
        'Move it to Reports~Reports වෙත ගෙන යන්න',
      ],
      reason:
        'Export creates a PDF with the right internal format. Renaming changes the label and moving changes the path. Neither converts the data.~නිර්යාත කිරීමෙන් නිවැරදි අභ්‍යන්තර ආකෘතිය සහිත PDF ගොනුවක් ලැබේ. නම හෝ මාර්ගය වෙනස් කිරීමෙන් දත්ත ආකෘතිය වෙනස් නොවේ.',
    },
  },
].map((job) => ({ ...job, grade: 13, zone: 0 }));

export function osCourse(t) {
  const { lesson, pick, set, mark } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, n) => n),
    );
  const command = (prompt, answer, why) => ({
    command: true,
    label: t('Terminal', 'ටර්මිනලය'),
    prompt: t(...prompt.split('~')),
    answer,
    why: t(...why.split('~')),
  });
  return {
    bootDesk: station(
      0,
      'Start a virtual Linux desktop. Follow the boot sequence, then compare a folder window with a text command. All commands here are simulated.~අතථ්‍ය Linux වැඩතලය අරඹමු. ආරම්භක පියවර අනුගමනය කර ෆෝල්ඩර කවුළුවක් සහ පෙළ විධානයක් සසඳමු. මෙහි සියලු විධාන අනුකරණ පමණයි.',
      [
        pick(
          'Power on~බල ගැන්වීම',
          'The computer is off. Start it with the control that runs the firmware checks.~පරිගණකය අක්‍රියයි. ස්ථිරාංග පරීක්ෂා ආරම්භ වන පාලකය තෝරන්න.',
          ['Open Files~Files විවෘත කරන්න', 'Press Power~බල බොත්තම ඔබන්න', 'Sign in~පිවිසෙන්න'],
          1,
          'Power starts the firmware, which checks the hardware and finds a boot device. Watch the test lights come on.~බලය ලැබුණු විට ස්ථිරාංග දෘඩාංග පරීක්ෂා කර ආරම්භක උපාංගයක් සොයා ගනී. පරීක්ෂණ ලාම්පු දැල්වෙන හැටි බලන්න.',
        ),
        pick(
          'Boot~ආරම්භය',
          'The boot loader has found the operating system. Where should it load the kernel for the CPU to run?~ආරම්භක පූරකයට මෙහෙයුම් පද්ධතිය හමු විය. CPU එකට ක්‍රියාත්මක කිරීමට එහි කර්නලය පූරණය කළ යුත්තේ කොතැනටද?',
          ['ROM', 'USB mouse~USB මූසිකය', 'RAM'],
          2,
          'The boot loader loads the kernel into RAM. The kernel manages hardware and starts the services needed for a session. This PC signs in automatically.~ආරම්භක පූරකය කර්නලය RAM වෙත පූරණය කරයි. කර්නලය දෘඩාංග කළමනාකරණය කර අවශ්‍ය සේවා අරඹයි. මෙම පරිගණකය ස්වයංක්‍රීයව පිවිසෙයි.',
        ),
        pick(
          'GUI',
          'Open the SFT folder using the graphical interface.~චිත්‍රක අතුරු මුහුණතෙන් SFT ෆෝල්ඩරය විවෘත කරන්න.',
          [
            'Change wallpaper~පසුබිම් රූපය වෙනස් කරන්න',
            'Double-click the SFT icon~SFT නිරූපකය දෙවරක් ක්ලික් කරන්න',
            'Open sound settings~ශබ්ද සැකසුම් විවෘත කරන්න',
          ],
          1,
          'The file manager shows Data and Figures inside SFT. A GUI presents files as icons you can select.~ගොනු කළමනාකරු SFT තුළ ඇති Data හා Figures පෙන්වයි. GUI මගින් ගොනු තෝරාගත හැකි නිරූපක ලෙස පෙන්වයි.',
        ),
        command(
          'The terminal is in SFT. Type the two-letter Linux command that lists the contents (lowercase L followed by lowercase S).~ටර්මිනලය SFT තුළයි. අන්තර්ගතය ලැයිස්තුගත කරන Linux විධානය ලියන්න. L හා S යන අකුරු දෙකම කුඩා අකුරින් යොදන්න.',
          'ls',
          'ls lists Data and Figures in the same folder. It leaves both folders unchanged.~ls විධානය එම ෆෝල්ඩරයේම Data සහ Figures පෙන්වයි. එයින් ෆෝල්ඩර දෙක වෙනස් නොවේ.',
        ),
      ],
    ),
    taskMeter: station(
      1,
      'This lab PC has 8 GB of RAM. The OS uses 2 GB and Files uses 1 GB. Each open photo adds 1 GB in this model. CPU readings are sampled separately.~පරිගණකයේ RAM ධාරිතාව 8 GB යි. මෙහෙයුම් පද්ධතිය 2 GB හා Files යෙදුම 1 GB භාවිත කරයි. මෙම ආකෘතියේ විවෘත කරන සෑම ඡායාරූපයකටම 1 GB අවශ්‍යයි. CPU භාවිතය වෙනම මනියි.',
      [
        pick(
          'Baseline~මුල් අගය',
          'The OS uses 2 GB and Files uses 1 GB. How much of the 8 GB is still free?~මෙහෙයුම් පද්ධතිය 2 GB හා Files යෙදුම 1 GB භාවිත කරයි. මුළු 8 GB න් කොපමණ ඉඩ ඉතිරිද?',
          ['3 GB', '7 GB', '5 GB'],
          2,
          'The blue and green blocks occupy 3 GB together. Subtract 3 from 8 to get 5 GB free.~නිල් හා කොළ කොටස් එකතුව 3 GB යි. 8 න් 3 ක් අඩු කළ විට 5 GB ඉතිරි වේ.',
        ),
        set(
          'Photos~ඡායාරූප',
          'Open photos with the slider until RAM is full. Each photo needs 1 GB. Watch the amber blocks.~RAM පිරෙන තුරු සරකය ගෙන ඡායාරූප විවෘත කරන්න. එකකට 1 GB අවශ්‍යයි. කහ කොටස් බලන්න.',
          0,
          5,
          1,
          1,
          t('GB', 'GB'),
          5,
          'Five photos fill the remaining 5 GB. The CPU meter is still at 20%. Full RAM alone does not prove that the processor is busy.~ඡායාරූප පහෙන් ඉතිරි 5 GB පිරේ. CPU භාවිතය තවමත් 20% යි. RAM පිරීමෙන් පමණක් සකසනය කාර්යබහුල බව තීරණය කළ නොහැකියි.',
        ),
        set(
          'Make space~ඉඩ ලබාගනිමු',
          'Keep as many photos open as possible while freeing 2 GB for the editor. Set the RAM budget for photos at 1 GB each.~සංස්කාරකයට 2 GB ඉතිරි කර උපරිම ඡායාරූප ගණනක් විවෘතව තබන්න. එකකට 1 GB බැගින් ඡායාරූප සඳහා RAM ප්‍රමාණය සකසන්න.',
          0,
          5,
          1,
          5,
          t('GB', 'GB'),
          3,
          'Closing two photos releases 2 GB. Three photos plus the OS and Files now use 6 GB.~ඡායාරූප දෙකක් වැසූ විට 2 GB නිදහස් වේ. ඉතිරි ඡායාරූප තුන, මෙහෙයුම් පද්ධතිය සහ Files එකතුව 6 GB භාවිත කරයි.',
        ),
        pick(
          'Launch~විවෘත කිරීම',
          'Start the editor in the space you freed without closing Files.~Files වසා නොදමා නිදහස් කළ ඉඩෙහි සංස්කාරකය අරඹන්න.',
          ['Restart~යළි අරඹන්න', 'Open Editor~Editor විවෘත කරන්න', 'Sign out~ඉවත් වන්න'],
          1,
          'The OS assigns 2 GB to the editor. The CPU briefly works harder during launch. The OS shares processor time between runnable processes.~මෙහෙයුම් පද්ධතිය සංස්කාරකයට 2 GB වෙන් කරයි. ආරම්භයේදී CPU භාවිතය මොහොතකට ඉහළ යයි. ක්‍රියාත්මක වීමට සූදානම් ක්‍රියාවලි අතර සකසන කාලය බෙදා දෙයි.',
        ),
      ],
    ),
    reportFiles: station(
      2,
      'Keep the raw measurements safe while preparing a report. Work inside the simulated SFT folder. Blue marks the original and violet marks your working copy.~වාර්තාව සකසන අතර මුල් මිනුම් රැකගමු. අතථ්‍ය SFT ෆෝල්ඩරය තුළ වැඩ කරන්න. නිල් පැහැයෙන් මුල් ගොනුවත් දම් පැහැයෙන් වැඩ කරන පිටපතත් දැක්වේ.',
      [
        command(
          'Create a subfolder named Reports under SFT. Type mkdir followed by a space and the exact folder name.~SFT තුළ Reports නමින් උපෆෝල්ඩරයක් සාදන්න. mkdir ලියා හිස්තැනක් තබා ෆෝල්ඩර නම නිවැරදිව ලියන්න.',
          'mkdir Reports',
          'mkdir Reports creates SFT/Reports beside Data and Figures. In this Linux simulation the capital R matters.~mkdir Reports මගින් Data හා Figures සමඟ SFT/Reports සෑදේ. මෙම Linux ආකෘතියේ R අකුර කැපිටල් විය යුතුයි.',
        ),
        mark(
          'Source~මූලාශ්‍රය',
          'Select the folder containing SFT/Data/Flow.csv.~SFT/Data/Flow.csv ගොනුව අඩංගු ෆෝල්ඩරය තෝරන්න.',
          ['A · Data', 'B · Reports', 'C · Figures'],
          0,
          'Read the path from left to right. Data is the folder inside SFT that contains Flow.csv.~මාර්ගය වමේ සිට දකුණට කියවන්න. Flow.csv ඇත්තේ SFT තුළ ඇති Data ෆෝල්ඩරයේයි.',
        ),
        pick(
          'Duplicate~පිටපත',
          'Put Flow.csv in Reports while keeping the raw file in Data.~Data තුළ මුල් ගොනුව තබාගෙන Flow.csv ගොනුව Reports තුළට දමන්න.',
          ['Move~ගෙන යන්න', 'Rename~නම වෙනස් කරන්න', 'Copy and paste~පිටපත් කර අලවන්න'],
          2,
          'Copy creates a second file in Reports. Move would remove the original from Data. The two paths distinguish files with identical names.~පිටපත් කළ විට Reports තුළ දෙවැනි ගොනුවක් ලැබේ. ගෙන ගියොත් Data තුළ මුල් ගොනුව ඉතිරි නොවේ. නම එකම වුවත් මාර්ග දෙක වෙනස්ය.',
        ),
        pick(
          'Version~අනුවාදය',
          'Rename the copy to show version 01 and keep its CSV extension.~පිටපතේ CSV දිගුව තබාගෙන අනුවාදය 01 ලෙස පෙනෙන සේ නම වෙනස් කරන්න.',
          ['Flow-v01.pdf', 'Flow-v01.csv', 'Flow.csv-v01'],
          1,
          'Reports now holds Flow-v01.csv. The final .csv is the extension. Data still holds Flow.csv.~දැන් Reports තුළ Flow-v01.csv ඇත. අවසාන .csv කොටස දිගුවයි. Data තුළ Flow.csv තවමත් ඇත.',
        ),
        mark(
          'Move~ගෙන යමු',
          'A chart named Plot.png was saved in Reports. Move only the chart to the folder for figures. Choose its destination.~Plot.png ප්‍රස්තාරය Reports තුළ සුරැකුණා. ප්‍රස්තාරය පමණක් රූප සඳහා ඇති ෆෝල්ඩරයට ගෙන යන්න. ගමනාන්තය තෝරන්න.',
          ['A · Data', 'B · Reports', 'C · Figures'],
          2,
          'Moving changes the path to SFT/Figures/Plot.png. The chart leaves Reports while both CSV files stay where they were.~ගෙන යාමෙන් මාර්ගය SFT/Figures/Plot.png බවට වෙනස් වේ. ප්‍රස්තාරය Reports වෙතින් ඉවත් වන අතර CSV ගොනු දෙක තිබූ තැන්වලම පවතී.',
        ),
      ],
    ),
  };
}
