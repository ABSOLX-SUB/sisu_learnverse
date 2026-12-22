// Controls and worked scenarios checked against
// https://www.cdc.gov/niosh/hierarchy-of-controls/about/index.html
// https://www.hse.gov.uk/agriculture/topics/machinery/safe-use-4.htm
// https://www.hse.gov.uk/retail/slips-and-trips.htm
// https://www.hse.gov.uk/agriculture/topics/visitor-attractions.htm
// https://www.epa.gov/safepestcontrol/storing-pesticides-safely
export const safetyBank = {
  farmHazards: {
    check: [
      'Why does the plan include fixed guards as well as personal protective equipment (PPE)?~පෞද්ගලික ආරක්ෂක උපකරණ සමඟ ස්ථිර ආවරණත් සැලැස්මට ඇතුළත් කරන්නේ ඇයි?',
      'A guard blocks access to the hazard at its source~ආවරණය අනතුර ඇති තැනදීම ප්‍රවේශය වළක්වයි',
      'A guard removes the need for training~ආවරණයක් තිබෙන විට පුහුණුව අවශ්‍ය නැහැ',
      'PPE stops the machine from starting~පෞද්ගලික ආරක්ෂක උපකරණ යන්ත්‍රය පණ ගැන්වීම වළක්වයි',
      'Remove or isolate hazards where possible. PPE depends on correct selection and use. Workers still need training and supervision.~හැකි විට අනතුරු ඉවත් කරන්න හෝ වෙන් කරන්න. පෞද්ගලික ආරක්ෂාවට නිවැරදි උපකරණ තෝරා භාවිත කළ යුතුයි. පුහුණුව හා අධීක්ෂණයද අවශ්‍යයි.',
    ],
    questions: [
      [
        'A visitor spots a missing belt guard. What should the visitor do first?~පටියේ ආවරණය නැති බව අමුත්තෙක් දකියි. මුලින්ම කළ යුත්තේ කුමක්ද?',
        'Stay clear and notify the supervisor~ඈතින් සිට අධීක්ෂකට දැනුම් දීම',
        'Wait beside the belt~පටිය ළඟ බලා සිටීම',
        'Assume a silent machine is safe~නිහඬ යන්ත්‍රයක් ආරක්ෂිත යැයි සිතීම',
        'Silence does not rule out a restart. Keep away so trained staff can deal with the fault.~නිහඬ වුවත් යන්ත්‍රය නැවත ක්‍රියාත්මක විය හැකියි. පුහුණු සේවකයන්ට දෝෂය විසඳීමට ඉඩ දී ඈතින් සිටින්න.',
      ],
      [
        'The rain has stopped but the path is still wet. Which measure prevents pupils from entering it?~වැස්ස නතර වුවත් මඟ තවම තෙතයි. සිසුන් එයට පිවිසීම වළක්වන්නේ කුමකින්ද?',
        'A barrier and a dry alternative route~බාධකයක් හා වෙනත් වියළි මඟක්',
        'A warning in yesterday’s newsletter~ඊයේ පුවත් ලිපියේ අනතුරු ඇඟවීමක්',
        'A sign beside the puddle alone~වතුර අසල පුවරුවක් පමණක්',
        'A barrier blocks entry. A dry detour lets the group pass while the supervisor checks the path.~බාධකය ප්‍රවේශය වළක්වයි. අධීක්ෂක මඟ පරීක්ෂා කරන අතර කණ්ඩායමට වියළි මඟෙන් යා හැකියි.',
      ],
      [
        'Pupils have left the animal area and are about to eat. What should the visit leader supervise?~සත්ත්ව ප්‍රදේශයෙන් පිට වූ සිසුන් කෑමට සූදානම්. භාරකරු අධීක්ෂණය කළ යුත්තේ කුමක්ද?',
        'Washing hands with soap and running water, then drying them~සබන් හා ගලා යන ජලයෙන් අත් සෝදා වියළීම',
        'Wiping hands on clothing~ඇඳුමේ අත් පිසීම',
        'Using hand gel alone~අත් පිරිසිදු කරන ජෙල් පමණක් යෙදීම',
        'Even a gate can carry contamination. Everyone should wash and dry their hands, including pupils who did not touch an animal.~ගේට්ටුවක පවා අපද්‍රව්‍ය තිබිය හැකියි. සතුන් ඇල්ලුවේ නැති සිසුන් ඇතුළු සියලු දෙනා අත් සෝදා වියළා ගත යුතුයි.',
      ],
      [
        'Which record shows that the pesticide store controls both access and identification?~පළිබෝධනාශක ගබඩාවේ ප්‍රවේශය හා ද්‍රව්‍ය හඳුනාගැනීම යන දෙකම සලකා ඇති වාර්තාව කුමක්ද?',
        'Locked store, original labelled containers~අගුළු දැමූ ගබඩාව හා මුල් ලේබල සහිත මුල් බඳුන්',
        'Locked store, missing labels~අගුළු දැමූ ගබඩාව හා ලේබල නැති බඳුන්',
        'Open door, original labels~විවෘත දොර හා මුල් ලේබල',
        'The lock restricts access. The original container and label keep product information with the contents.~අගුලෙන් ප්‍රවේශය සීමා වේ. මුල් බඳුන හා ලේබලය නිසා ද්‍රව්‍යය සමඟ එහි තොරතුරුද පවතී.',
      ],
      [
        'A report lists dust, exposed workers and an extraction system. What is missing from this four-part plan?~වාර්තාවක දූවිලි, ඊට නිරාවරණය වන සේවකයන් හා දූවිලි ඉවත් කරන පද්ධතිය සඳහන්. කොටස් හතරේ සැලැස්මේ අඩු කුමක්ද?',
        'Who is responsible for checking the system~පද්ධතිය පරීක්ෂා කිරීම භාර කාටද යන්න',
        'The colour of the building~ගොඩනැගිල්ලේ වර්ණය',
        'The market price of the crop~බෝගයේ වෙළෙඳ මිල',
        'The report has the hazard, people and control. Naming the responsible person makes follow-up clear.~අනතුර, නිරාවරණය වන අය හා පාලන පියවර සඳහන්. වගකිව යුතු අය නම් කළ විට පසු විපරම කාගේ වගකීමද යන්න පැහැදිලි වේ.',
      ],
    ],
  },
};
