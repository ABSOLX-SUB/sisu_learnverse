import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'webRoute',
    topic: '24.1',
    name: 'Trace a web request~වෙබ් ඉල්ලීමක ගමන බලමු',
    check: {
      prompt:
        'What changes when you open /sft/chart.pdf on the same host instead?~එම සත්කාරකයේම /sft/chart.pdf විවෘත කළ විට වෙනස් වන්නේ කුමක්ද?',
      options: [
        'The path~මාර්ගය',
        'The domain~වසම',
        'The internet provider~අන්තර්ජාල සේවා සපයන්නා',
      ],
      reason:
        'Both files are on example.org. Changing the final part requests a different resource there.~ගොනු දෙකම example.org හි ඇත. මාර්ගය වෙනස් කළ විට එහි වෙනත් සම්පතක් ඉල්ලයි.',
    },
  },
  {
    id: 'sourceDesk',
    topic: '24.1',
    name: 'Check a flow-rate claim~ප්‍රවාහ ශීඝ්‍රතාව පරීක්ෂා කරමු',
    check: {
      prompt:
        'A chat message repeats the 2025 result. What should your report cite for the measurement?~සංවාදයක 2025 ප්‍රතිඵලය නැවත පළ වේ. මිනුම සඳහා සඳහන් කළ යුතු මූලාශ්‍රය කුමක්ද?',
      options: [
        'The original dated lab record~දිනය සහිත මුල් පරීක්ෂණ වාර්තාව',
        'The number of replies~පිළිතුරු ගණන',
        'The search box~සෙවුම් කොටුව',
      ],
      reason:
        'Readers can check the method, date and readings in the original record. Repeating a claim adds no new evidence.~මුල් වාර්තාවෙන් ක්‍රමය, දිනය හා පාඨාංක පරීක්ෂා කළ හැකියි. ප්‍රකාශයක් නැවත කිරීමෙන් අලුත් සාක්ෂි නොලැබේ.',
    },
  },
  {
    id: 'mailDraft',
    topic: '24.2',
    name: 'Prepare the class email~පන්තියට විද්‍යුත් ලිපියක් සකසමු',
    check: {
      prompt:
        'The teacher asks for a correction meant only for them. Which action starts your response?~ගුරුවරයා තමාට පමණක් එවිය යුතු නිවැරදි කිරීමක් ඉල්ලයි. තෝරාගත යුතු ක්‍රියාව කුමක්ද?',
      options: ['Reply', 'Reply All', 'Forward'],
      reason:
        'Reply addresses the sender. Check the recipient before sending. Reply All can include other visible recipients.~Reply මගින් යවන්නාට පිළිතුරු දෙයි. යැවීමට පෙර ලිපිනය බලන්න. Reply All මගින් අනෙක් පෙනෙන ලබන්නන්ටත් පිළිතුර යා හැකියි.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  code: String(i === 2 ? 73 : 72),
  page: i === 2 ? 76 : 75,
}));

export const addressParts = ['https://', 'example.org', '/sft/flow.pdf'];
export const records = [
  { year: 2025, litres: null, seconds: null },
  { year: 2023, litres: 16, seconds: 4 },
  { year: 2025, litres: 12, seconds: 4 },
];
export const source = records.findIndex((row) => row.year === 2025 && row.litres !== null);
export const flow = records[source].litres / records[source].seconds;
export function internetCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, i) => i),
    );
  return {
    webRoute: station(
      0,
      'Open a simulated lab PDF. Follow the address from your browser through a name lookup to the web server and back.~ආදර්ශ PDF වාර්තාවක් විවෘත කරමු. බ්‍රවුසරය වසම් නාමය සොයා වෙබ් සේවාදායකයෙන් පිළිතුර ලබාගන්නා හැටි බලන්න.',
      [
        mark(
          'Protocol~නියමාවලිය',
          'Select the part of the URL that specifies how the browser connects.~බ්‍රවුසරය සම්බන්ධ වන ක්‍රමය දක්වන URL කොටස තෝරන්න.',
          addressParts,
          0,
          'The scheme is https. The browser uses HTTPS to request the document over an encrypted connection.~මෙහි ක්‍රමය https යි. බ්‍රවුසරය සංකේතනය කළ සම්බන්ධතාවකින් ලේඛනය ඉල්ලීමට HTTPS භාවිත කරයි.',
        ),
        mark(
          'Domain~වසම',
          'Which part names the host that serves the report?~වාර්තාව සපයන සත්කාරකයේ නම කුමන කොටසද?',
          addressParts,
          1,
          'The host name is example.org. It comes after the double slash and ends before the next slash.~සත්කාරක නාමය example.org යි. එය ද්විත්ව ඇල ඉරට පසුව ඇරඹී ඊළඟ ඇල ඉරට පෙර අවසන් වේ.',
        ),
        pick(
          'Name lookup~නාම සෙවුම',
          'The school has internet access through its ISP. Which service finds an IP address for example.org?~පාසලට ISP මගින් අන්තර්ජාල සම්බන්ධතාව ලැබේ. example.org සඳහා IP ලිපිනයක් සොයන සේවාව කුමක්ද?',
          ['Email~විද්‍යුත් තැපෑල', 'DNS', 'Search engine~සෙවුම් යන්ත්‍රය'],
          1,
          'DNS looks up a host name. In this simulation the answer is 192.0.2.24. The ISP provides the connection.~DNS මගින් සත්කාරක නාමයට අදාළ IP ලිපිනය සොයයි. මෙහි ආදර්ශ පිළිතුර 192.0.2.24 යි. ISP සම්බන්ධතාව ලබා දෙයි.',
        ),
        mark(
          'Path~මාර්ගය',
          'Select the path the browser requests from the web server.~බ්‍රවුසරය වෙබ් සේවාදායකයෙන් ඉල්ලන මාර්ගය තෝරන්න.',
          addressParts,
          2,
          'The path /sft/flow.pdf identifies this report on the host. Watch the request travel out and the PDF come back.~මෙම සත්කාරකයේ වාර්තාව හඳුනාගන්නේ /sft/flow.pdf මාර්ගයෙනි. ඉල්ලීම යන හැටිත් PDF ගොනුව ආපසු එන හැටිත් බලන්න.',
        ),
      ],
    ),
    sourceDesk: station(
      1,
      'A post claims that pump P1 delivered 4 L/s in 2025. Compare three simulated search results, then check the original measurements.~2025 දී P1 පොම්පයේ ප්‍රවාහ ශීඝ්‍රතාව 4 L/s බව පළ වී ඇත. ආදර්ශ සෙවුම් ප්‍රතිඵල තුන සසඳා මුල් මිනුම් බලමු.',
      [
        pick(
          'Search~සෙවුම',
          'Which search includes the pump ID, quantity, year and source?~පොම්ප අංකය, රාශිය, වසර හා මූලාශ්‍රය ඇතුළත් සෙවුම තෝරන්න.',
          ['P1 4', 'P1 flow 2025 lab', 'pump'],
          1,
          'Use the pump ID and year to narrow the results. Searching only for the claimed number can hide other results.~පොම්ප අංකය හා වසර යොදා ප්‍රතිඵල සීමා කරන්න. ප්‍රකාශයේ අගය පමණක් සෙවීමෙන් වෙනත් ප්‍රතිඵල මඟහැරිය හැකියි.',
        ),
        mark(
          'Evidence~සාක්ෂි',
          'Select the 2025 record with both volume and time. Look at the dates and units.~පරිමාවත් කාලයත් ඇති 2025 වාර්තාව තෝරන්න. දින හා ඒකක බලන්න.',
          ['A · 2025 · 4 L/s', 'B · 2023 · 16 L / 4 s', 'C · 2025 · 12 L / 4 s'],
          source,
          'A repeats the claim with no readings. B is from 2023. C records 12 L collected in 4 seconds in 2025.~A හි පාඨාංක නැත. B අයත් වන්නේ 2023 ටයි. C හි 2025 දී තත්පර 4 කදී ලීටර 12 ක් රැස් වූ බව සටහන් වේ.',
        ),
        set(
          'Flow rate~ප්‍රවාහ ශීඝ්‍රතාව',
          'Set the rate so the tank collects 12 L in 4 s. Use volume divided by time.~තත්පර 4 කදී ටැංකියට ලීටර 12 ක් ලැබෙන සේ ශීඝ්‍රතාව සකසන්න. පරිමාව කාලයෙන් බෙදන්න.',
          1,
          5,
          1,
          1,
          'L/s',
          flow,
          '12 L ÷ 4 s = 3 L/s. At the claimed rate of 4 L/s the tank would hold 16 L after 4 s.~12 L ÷ 4 s = 3 L/s. 4 L/s නම් තත්පර 4 කට පසු ලීටර 16 ක් තිබිය යුතුයි.',
        ),
        pick(
          'Report~වාර්තාව',
          'Which note gives the measured result and lets a reader trace it?~මිනුම් ප්‍රතිඵලය හා එහි මූලාශ්‍රය සොයාගත හැකි සටහන තෝරන්න.',
          ['P1 · 4 L/s · A', 'P1 · 3 L/s', 'P1 · 3 L/s · C (2025)'],
          2,
          'Include the pump, rate, unit and dated source. The 4 L/s value fits the earlier test only.~පොම්පය, ශීඝ්‍රතාව, ඒකකය හා දිනය සහිත මූලාශ්‍රය දක්වන්න. 4 L/s අගය ගැළපෙන්නේ පෙර පරීක්ෂණයට පමණයි.',
        ),
      ],
    ),
    mailDraft: station(
      2,
      'Prepare a draft for the teacher, copy the lab assistant and keep student addresses private. This practice inbox never sends mail.~ගුරුවරයාට කෙටුම්පතක් සකසා විද්‍යාගාර සහායකට පිටපතක් එක් කරමු. සිසුන්ගේ ලිපින රහසිගතව තබමු. මෙහි කිසිදු ලිපියක් සැබැවින්ම යැවෙන්නේ නැත.',
      [
        pick(
          'To~ප්‍රධාන ලබන්නා',
          'The teacher will review the report. Put their address in To.~වාර්තාව පරීක්ෂා කරන ගුරුවරයාගේ ලිපිනය To වෙත යොදන්න.',
          ['lab@example.org', 'teacher@example.org', 'class@example.org'],
          1,
          'To names the main recipient. The teacher needs to act on your request.~ප්‍රධාන ලබන්නා To හි දක්වයි. මෙහි වාර්තාව පරීක්ෂා කළ යුත්තේ ගුරුවරයායි.',
        ),
        pick(
          'Copy~පිටපත',
          'The lab assistant should receive a visible copy. Choose the field for lab@example.org.~විද්‍යාගාර සහායකට අනෙක් අයට පෙනෙන පිටපතක් යවන්න. lab@example.org යොදන ක්ෂේත්‍රය තෝරන්න.',
          ['Bcc', 'Subject', 'Cc'],
          2,
          'Cc sends a visible copy. The teacher can see that the assistant is included.~Cc මගින් පෙනෙන පිටපතක් යවයි. සහායකයාටත් පිටපතක් ලැබෙන බව ගුරුවරයාට පෙනේ.',
        ),
        mark(
          'Private copies~රහස් පිටපත්',
          'Select the field for three students who should not see each other’s addresses.~සිසුන් තිදෙනාගේ ලිපින එකිනෙකාට නොපෙනීමට යොදන ක්ෂේත්‍රය තෝරන්න.',
          ['To', 'Cc', 'Bcc'],
          2,
          'Bcc hides these addresses from the other recipients. Check the message itself for personal details too.~Bcc මගින් එම ලිපින අනෙක් ලබන්නන්ට නොපෙන්වයි. ලිපියේ අන්තර්ගතයෙත් පෞද්ගලික තොරතුරු තිබේදැයි බලන්න.',
        ),
        pick(
          'Subject~විෂය',
          'Choose a subject that identifies the experiment, class and year.~පරීක්ෂණය, පන්තිය හා වසර හඳුනාගත හැකි විෂයක් තෝරන්න.',
          ['Report~වාර්තාව', '13A · P1 flow · 2025', 'See attached~ඇමුණුම බලන්න'],
          1,
          'The subject identifies the report before it is opened. In the message, ask for a review and state the measured rate of 3 L/s.~විෂයෙන් ලිපිය විවෘත කිරීමට පෙර වාර්තාව හඳුනාගත හැකියි. ලිපියේ 3 L/s අගය දක්වා වාර්තාව පරීක්ෂා කරන ලෙස ඉල්ලන්න.',
        ),
        pick(
          'Message~පණිවිඩය',
          'Choose a short message that asks for a review and reports the verified result.~වාර්තාව පරීක්ෂා කරන ලෙස ඉල්ලා තහවුරු කළ ප්‍රතිඵලය දක්වන කෙටි පණිවිඩය තෝරන්න.',
          [
            'Please review P1. We measured 4 L/s.~P1 වාර්තාව බලන්න. අප මැනගත් අගය 4 L/s යි.',
            'Please review P1. We measured 3 L/s (record C).~P1 වාර්තාව බලන්න. අප මැනගත් අගය 3 L/s යි (C වාර්තාව).',
            'Here is our file.~මේ අපේ ගොනුවයි.',
          ],
          1,
          'A clear request tells the teacher what to do. Quoting 3 L/s with record C lets the teacher check the result.~පැහැදිලි ඉල්ලීමෙන් ගුරුවරයා කළ යුතු දේ දැනගනියි. 3 L/s අගය සමග C වාර්තාව දැක්වීමෙන් ප්‍රතිඵලය පරීක්ෂා කළ හැකියි.',
        ),
        pick(
          'Attachment~ඇමුණුම',
          'Attach the final PDF for pump P1 from 2025. Leave the class list out.~2025 වසරේ P1 පොම්පයේ අවසන් PDF වාර්තාව අමුණන්න. පන්ති නාම ලේඛනය ඇතුළත් නොකරන්න.',
          ['P1-2023.pdf', '13A-contacts.xlsx', 'P1-2025.pdf'],
          2,
          'Open the attachment to check the year and source. Review all addresses, the subject and the result before sending. This stays a draft.~ඇමුණුම විවෘත කර වසර හා මූලාශ්‍රය බලන්න. යැවීමට පෙර ලිපින, විෂය හා ප්‍රතිඵලය පරීක්ෂා කරන්න. මෙය කෙටුම්පතක් ලෙස පවතී.',
        ),
      ],
    ),
  };
}
