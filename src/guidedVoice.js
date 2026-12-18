// The diagrams are shared across syllabuses. Each line accompanies one frame,
// with quantities written for speech so the voice needn't interpret the symbols.
const scripts = {
  chemistry: {
    en: [
      'Imagine taking these models apart and using the very same pieces to make water. Follow the red oxygen atoms. We start with a pair, but one water molecule uses only one of them. Where can the other one go?',
      'Give each red atom its own water molecule. The big two in front means two complete copies. Changing the little numbers inside the formula would change the substance. Now count the blue hydrogen atoms in those two copies.',
      'Each water molecule needs two hydrogen atoms, so we need four altogether. On the left, hydrogen comes in pairs. Two pairs supply exactly four, and that leaves our oxygen count alone.',
      'Check each row across the table. Four hydrogen atoms on each side, and two oxygen atoms on each side. The atoms have new partners, but we can account for every single one. That is what makes the equation balanced.',
    ],
    si: [
      'මේ ආකෘතිවල කොටස් ගලවලා ඒවායින්ම ජල අණු හදනවා කියලා හිතමු. රතු පාට ඔක්සිජන් පරමාණු දෙකක් තියෙනවා. ඒත් එක් ජල අණුවකට ඕනේ එකයි. ඉතිරි එකට මොකද වෙන්නේ?',
      'රතු පරමාණු දෙකට වෙන වෙනම ජල අණු දෙකක් හදමු. සූත්‍රය ඉදිරියේ ඇති ලොකු දෙකෙන් කියන්නේ මුළු අණුවම දෙවරක් ගන්න කියලා. සූත්‍රය ඇතුළේ කුඩා ඉලක්කම් වෙනස් කළොත් හැදෙන්නේ වෙනත් ද්‍රව්‍යයක්.',
      'දැන් නිල් පාට හයිඩ්‍රජන් පරමාණු ගණන් කරමු. ජල අණුවකට දෙක බැගින් අණු දෙකට හතරක් ඕනේ. වම් පැත්තේ හයිඩ්‍රජන් තියෙන්නේ යුගල වශයෙන්. යුගල දෙකක් ගත්තම හතරම ලැබෙනවා.',
      'වගුවේ එක් එක් පේළියේ දෙපැත්ත සසඳන්න. දෙපැත්තේම හයිඩ්‍රජන් පරමාණු හතර බැගිනුත් ඔක්සිජන් පරමාණු දෙක බැගිනුත් තියෙනවා. පරමාණු එකතු වී ඇති විදිහ වෙනස් වුණත් එකක්වත් නැති වෙලා නැහැ. දැන් සමීකරණය තුලිතයි.',
    ],
  },
  physics: {
    en: [
      'Find the dotted line at right angles to the mirror. We call it the normal. Imagine folding the picture along that line. The two yellow rays would line up because they make equal angles with the normal.',
      'Turn the mirror ten degrees and the normal turns ten degrees too. That line has to stay halfway between the rays. The incoming ray stays fixed, so the outgoing ray has to turn twice as far. That gives us twenty degrees.',
      'Now imagine aiming the reflected light thirty degrees farther round. How far does the halfway line move? Half of thirty is fifteen, so a fifteen degree turn of the mirror does the job.',
    ],
    si: [
      'දර්පණයට ලම්බව ඇඳ ඇති තිත් රේඛාව බලන්න. ඒකට කියන්නේ අභිලම්බය කියලා. ඒ රේඛාව දිගේ රූපය නැමුවොත් කහ පාට කිරණ දෙක එක මත එක වැටෙනවා. ඒ දෙක අභිලම්බය සමඟ සාදන කෝණ සමානයි.',
      'දර්පණය අංශක දහයකින් හැරෙද්දී අභිලම්බයත් ඒ තරමටම හැරෙනවා. අභිලම්බය කිරණ දෙක අතර කෝණය හරි මැදින් බෙදන්න ඕනේ. පතන කිරණය ස්ථිර නිසා පරාවර්තිත කිරණය දෙගුණයකින්, ඒ කියන්නේ අංශක විස්සකින් හැරෙනවා.',
      'දැන් පරාවර්තිත කිරණය අංශක තිහකින් හරවන්න ඕනේ කියලා හිතමු. මැද රේඛාව හැරෙන්නේ ඒකෙන් භාගයක්. ඉතින් දර්පණය අංශක පහළොවකින් හැරෙව්වම ඇති.',
    ],
  },
  maths: {
    en: [
      'Think of the curve as a nine metre peak with a drop on either side. The drop is the square of the horizontal distance from the centre. At three metres across, that distance is zero, so the water reaches its highest point.',
      'Follow the purple dot. Two metres across puts us one metre to the left of centre. One squared is one, so the water is one metre below the peak. Nine minus one gives a height of eight metres.',
      'For a height of five metres, the drop must be four. What distance squares to four? Two metres. Move two metres either way from three and you land at one and five. The stream passes that height going up and coming down.',
    ],
    si: [
      'වතුර මලේ ඉහළම තැන මීටර් නවයක් උසයි. එතැනින් දෙපැත්තටම උස අඩු වෙන්නේ මැද සිට ඇති තිරස් දුරේ වර්ගය අනුවයි. තිරස්ව මීටර් තුනක් ගිය තැන අපි හරි මැද. එතැනදී අඩු වෙන ප්‍රමාණය බිංදුවයි.',
      'දම් පාට තිත බලන්න. ආරම්භයේ සිට මීටර් දෙකක් ගිය තැන මැදට වඩා මීටරයක් වම් පැත්තේ තියෙන්නේ. එකේ වර්ගය එකයි. ඒ නිසා නවයෙන් එකක් අඩු කළාම උස මීටර් අටයි.',
      'උස මීටර් පහක් වෙන්න නම් ඉහළම තැනට වඩා මීටර් හතරක් පහළින් ඉන්න ඕනේ. දෙකේ වර්ගය හතරයි. ඉතින් මීටර් තුනේ සිට දෙපැත්තටම මීටර් දෙක බැගින් ගියොත් මීටර් එකේදීත් පහේදීත් ඒ උස ලැබෙනවා.',
    ],
  },
  biology: {
    en: [
      'Look at the tall peaks in the trace. Each marks a beat. The picture shows just three seconds. Imagine counting for fifteen seconds instead. That gives us a quarter of a minute to use as a sample.',
      'Suppose we count eighteen beats in those fifteen seconds. If the rhythm holds steady, we would count another eighteen in the next quarter. That makes thirty six in half a minute. Double that and we get about seventy two beats per minute.',
      'We can work backwards too. Divide eighty four beats into four equal stretches of fifteen seconds. That gives twenty one beats per stretch. If the runner slows down, the next count could change. That is why we call it an estimate.',
    ],
    si: [
      'රූපයේ උස මුදුන් බලන්න. එක් මුදුනකින් එක ස්පන්දනයක් පෙන්නනවා. මෙහි පෙන්වන්නේ තත්පර තුනක් විතරයි. අපි තත්පර පහළොවක් ගණන් කළොත් මිනිත්තුවෙන් හතරෙන් එකකට අදාළ අගය ලැබෙනවා.',
      'තත්පර පහළොවකට ස්පන්දන දහඅටක් ගණන් කළා කියලා හිතමු. එකම වේගය පැවතුණොත් ඊළඟ තත්පර පහළොවටත් දහඅටයි. එතකොට මිනිත්තු භාගයකට තිස්හයයි. ඒක දෙගුණ කළාම මිනිත්තුවකට ස්පන්දන හැත්තෑ දෙකක් පමණ ලැබෙනවා.',
      'දැන් අනිත් පැත්තට හිතමු. ස්පන්දන අසූහතර සමාන කොටස් හතරකට බෙදුවොත් තත්පර පහළොවකට ස්පන්දන විසි එකයි. ධාවකයා වේගය අඩු කළොත් ඊළඟ ගණන වෙනස් වෙන්න පුළුවන්. ඒ නිසයි මේක ඇස්තමේන්තුවක් වෙන්නේ.',
    ],
  },
  science: {
    en: [
      'Think of a tap filling a bucket. Power is like how fast the water flows, and energy is like how much you collect. A panel supplying two hundred watts for one hour gives two hundred watt hours of energy.',
      'Count the three blue panels. Together they supply six hundred watts. Imagine getting that same output for five hours. Five lots of six hundred give three thousand watt hours, assuming no losses.',
      'For the same five hours, one panel contributes a thousand watt hours. To reach four thousand we need four panels, just one more than the picture shows. If clouds cut the power, the same panels would supply less energy.',
    ],
    si: [
      'කරාමයකින් බාල්දියකට වතුර පුරවන හැටි හිතන්න. බලය කියන්නේ වතුර ගලා එන වේගය වගේ. ශක්තිය කියන්නේ එකතු වුණු වතුර ප්‍රමාණය වගේ. වොට් දෙසීයක බලයක් පැයක් පුරා ලැබුණොත් ශක්තිය වොට් පැය දෙසීයයි.',
      'නිල් පාට පැනල තුන බලන්න. ඒ තුනේ මුළු බලය වොට් හයසීයයි. පැය පහක් පුරා ඒ බලයම ලැබෙනවා කියලා හිතමු. හානි නොසලකා හැරියොත් හයසීය පහෙන් ගුණ කළාම ශක්තිය වොට් පැය තුන්දහසයි.',
      'ඒ පැය පහ තුළ එක පැනලයකින් වොට් පැය දහසක් ලැබෙනවා. ඉතින් වොට් පැය හාරදහසකට පැනල හතරක් ඕනේ. රූපයේ තියෙන ගණනට තව එකක් එකතු කරන්න වෙනවා. වලාකුළු නිසා බලය අඩු වුණොත් ලැබෙන ශක්තියත් අඩු වෙනවා.',
    ],
  },
  engineering: {
    en: [
      'Watch where the gears meet. Each tooth on the small wheel pushes the larger wheel along by one tooth. One full turn moves twelve teeth past that point. At a hundred and twenty turns a minute, that makes fourteen hundred and forty teeth a minute.',
      'Now follow the white dot on the larger wheel. Twelve teeth take it only halfway round because the wheel has twenty four teeth. It takes two turns of the small wheel to bring the dot back. So the big wheel makes sixty turns a minute.',
      'What if we want just forty turns a minute? The small wheel would make three turns for each turn of the large one. Three lots of twelve teeth have to fit around the larger wheel. That gives us thirty six teeth.',
    ],
    si: [
      'රෝද දෙකේ දැති එකිනෙකට සම්බන්ධ වෙන තැන බලන්න. කුඩා රෝදයේ එක දැත්තක් යද්දී විශාල රෝදයේත් එක දැත්තක් යනවා. කුඩා රෝදය වටයකට දැති දොළහ බැගින් මිනිත්තුවකට වට එකසිය විස්සක් කැරකෙනවා. ඒ කියන්නේ දැති එක්දහස් හාරසිය හතළිහක්.',
      'විශාල රෝදයේ සුදු තිත ගැන හිතන්න. ඒ රෝදයට දැති විසිහතරක් තියෙන නිසා දැති දොළහක් යද්දී තිත යන්නේ වට භාගයයි. තිත ආපහු මුලට එන්න කුඩා රෝදය වට දෙකක් යන්න ඕනේ. ඒ නිසා විශාල රෝදය මිනිත්තුවකට යන්නේ වට හැටයි.',
      'වේගය මිනිත්තුවකට වට හතළිහක් කළොත් මොකද වෙන්නේ? විශාල රෝදයේ එක වටයකට කුඩා රෝදය වට තුනක් යන්න ඕනේ. එතකොට දොළහ බැගින් තුන් වරක් ගත්තම විශාල රෝදයට දැති තිස්හයක් අවශ්‍යයි.',
    ],
  },
  it: {
    en: [
      'Imagine giving every colour a code made of switches. Each switch is one bit, either off or on. Add a switch and every old code gets two versions, one ending in zero and one ending in one.',
      'Start with two choices for one bit. With two bits we get four choices, then eight, then sixteen with four bits. You can check that in the picture. There are four rows of four colours.',
      'Keep doubling from sixteen. A fifth bit gives thirty two colours, and a sixth gives sixty four. Add just one more and we can choose from a hundred and twenty eight colours for a single pixel.',
    ],
    si: [
      'පාටකට ස්විච් කිහිපයකින් කේතයක් හදමු. එක් ස්විචයක් එක බිටුවක් වගේ. ඒක ක්‍රියාත්මක හෝ අක්‍රිය වෙන්න පුළුවන්. තව ස්විචයක් එකතු කළාම කලින් හැම කේතයකටම අගට බිංදුව හෝ එක දාන්න පුළුවන්.',
      'එක බිටුවකට තේරීම් දෙකයි. බිටු දෙකට හතරයි. තුනට අටයි. හතරට දහසයයි. රූපයෙන් ඒක පරීක්ෂා කරමු. එක පේළියක පාට හතර බැගින් පේළි හතරක් තියෙනවා.',
      'දහසයේ ඉඳලා දෙගුණ කරගෙන යමු. පස්වැනි බිටුව එක් කළාම පාට තිස්දෙකයි. හයවැනි බිටුව එක් කළාම හැට හතරයි. තව එකක් එකතු කළොත් එක පික්සලයකට පාට එකසිය විසිඅටකින් එකක් තෝරන්න පුළුවන්.',
    ],
  },
  agriculture: {
    en: [
      'Imagine catching the water in a measuring jug before it reaches the plants. In one minute you collect two litres. As long as the flow stays steady, every extra minute gives you another jugful.',
      'With the timer set for eight minutes, that is eight lots of two litres. The total is sixteen litres. Look at the blue level on the scale. It sits between ten and twenty, a little above halfway.',
      'How much more water would take us from sixteen to twenty four litres? Eight litres. At two litres a minute that takes four more minutes. Add those to the original eight and the timer needs twelve minutes in all.',
    ],
    si: [
      'පැළවලට යන වතුර මිනුම් භාජනයකට එකතු කරනවා කියලා හිතන්න. මිනිත්තුවකදී ලීටර් දෙකක් එකතු වෙනවා. ප්‍රවාහ වේගය වෙනස් වුණේ නැත්නම් හැම මිනිත්තුවකම ඒ තරම්ම එකතු වෙනවා.',
      'මිනිත්තු අටක් වතුර දුන්නොත් ලීටර් දෙක බැගින් අට වතාවක් ලැබෙනවා. එකතුව ලීටර් දහසයයි. පරිමාණයේ නිල් පාට මට්ටම බලන්න. ඒක දහයත් විස්සත් අතර මැදට වඩා ටිකක් ඉහළින් තියෙන්නේ.',
      'ලීටර් දහසයේ ඉඳලා විසිහතරට යන්න තව ලීටර් අටක් ඕනේ. මිනිත්තුවකට ලීටර් දෙක බැගින් ඒකට තව මිනිත්තු හතරක් යනවා. මුල් මිනිත්තු අටට ඒ හතර එකතු කළාම මුළු කාලය මිනිත්තු දොළහයි.',
    ],
  },
  biosystems: {
    en: [
      'Imagine a square tray one metre wide and one metre long. A layer of rain just one millimetre deep fills it with one litre. Our school roof covers the same ground as twenty of those trays.',
      'Five millimetres gives us five litres per tray, or a hundred litres across the roof. Some water splashes away or stays on the roof. If four litres in every five reach the tank, the blue level rises to eighty litres.',
      'The garden needs a hundred and sixty litres. Look at the next mark on the tank. That is twice what we collected. With the same roof and collection rate, we need twice the rain, or ten millimetres.',
    ],
    si: [
      'දිගත් පළලත් මීටරය බැගින් ඇති තැටියක් ගැන හිතන්න. ඒකේ මිලිමීටරයක් උසට වැසි වතුර පිරුණොත් වතුර ලීටරයක් තියෙනවා. පාසලේ වහලයෙන් වැහෙන බිමට ඒ වගේ තැටි විස්සක් තියන්න පුළුවන්.',
      'මිලිමීටර් පහක් වැස්සොත් එක තැටියකට ලීටර් පහයි. වහලය පුරාම ලීටර් සීයක් ලැබෙනවා. වතුර ටිකක් ඉවතට විසි වෙනවා. තවත් ටිකක් වහලයේ රැඳෙනවා. ලීටර් පහෙන් හතරක් බැගින් ටැංකියට ගියොත් එකතු වෙන්නේ ලීටර් අසූවයි.',
      'වත්තට ලීටර් එකසිය හැටක් ඕනේ. ටැංකියේ නිල් පාට ජල මට්ටමට උඩින් තියෙන ඊළඟ සලකුණ බලන්න. ඒ ප්‍රමාණය අපි රැස් කළ වතුර වගේ දෙගුණයක්. එකම වහලයෙන් එකම අනුපාතයට වතුර එකතු කළොත් වැස්සත් දෙගුණයක් ඕනේ. ඒ කියන්නේ මිලිමීටර් දහයක්.',
    ],
  },
  'ol-science': {
    en: [
      'Picture riding to school at a steady pace. Your speed tells you how far you would travel in one hour. Our ride lasts thirty minutes, so we can split that hour into two equal rides.',
      'At twelve kilometres per hour you cover twelve kilometres in the full hour. Each half takes you six kilometres. Find the bicycle on the scale. It is one kilometre past the five kilometre mark.',
      'Suppose school is nine kilometres away and you still have only half an hour. Imagine doing that ride twice in an hour. Twice nine is eighteen, so you need an average speed of eighteen kilometres per hour.',
    ],
    si: [
      'එකම වේගයෙන් පාපැදියෙන් පාසලට යන හැටි හිතන්න. පැයට කිලෝමීටර්වලින් දෙන වේගය කියන්නේ පැයකදී යන දුරයි. අපේ ගමනට ගත වෙන්නේ මිනිත්තු තිහයි. ඉතින් පැයක් ඒ වගේ ගමන් දෙකකට බෙදන්න පුළුවන්.',
      'පැයට කිලෝමීටර් දොළහක වේගයෙන් ගියොත් පැයක් ඇතුළත කිලෝමීටර් දොළහක් යනවා. ඒකෙන් භාගයකට කිලෝමීටර් හයයි. රූපයේ පාපැදිය තියෙන්නේ කිලෝමීටර් පහේ ලකුණට වඩා එකක් ඉදිරියෙන්.',
      'පාසලට කිලෝමීටර් නවයක් දුරයි කියලා හිතමු. පැය භාගයකින් ඒ දුර ගියොත් පැයක් තුළ ඒ වගේ ගමන් දෙකක් යන්න පුළුවන්. නවය දෙගුණ කළාම අවශ්‍ය සාමාන්‍ය වේගය පැයට කිලෝමීටර් දහඅටයි.',
    ],
  },
  'ol-maths': {
    en: [
      'Imagine covering the purple floor with square tiles, each one metre on a side. Count down one column. Six tiles fit along the length, so each new column adds six square metres of floor.',
      'Now count the columns across the purple part. There are six. Six columns with six tiles each give thirty six tiles. Each covers a square metre, so the area is thirty six square metres.',
      'We want forty eight square metres. That leaves twelve more tiles to fit. Six go into each new column, so we need two more columns. Our original six metres of width become eight metres.',
    ],
    si: [
      'දම් පාට බිමට පැත්තක දිග මීටරයක් වන හතරැස් උළු කැට අල්ලනවා කියලා හිතන්න. එක තීරුවක උඩ සිට පහළට කැට හයක් තියෙනවා. ඉතින් තව තීරුවක් එකතු කළාම බිම වර්ග මීටර් හයකින් වැඩි වෙනවා.',
      'දැන් දම් පාට කොටසේ වමේ සිට දකුණට තීරු ගණන් කරමු. තීරු හයයි. එක තීරුවකට කැට හය බැගින් මුළු කැට තිස්හයයි. එක කැටයක් වර්ග මීටරයක් ආවරණය කරන නිසා වර්ගඵලය වර්ග මීටර් තිස්හයයි.',
      'අපට වර්ග මීටර් හතළිස් අටක් ඕනේ. ඒකට තව කැට දොළහක් අවශ්‍යයි. තීරුවකට හය බැගින් තව තීරු දෙකයි. මුල් පළල මීටර් හයට තව මීටර් දෙකක් එකතු කළාම පළල මීටර් අටයි.',
    ],
  },
};

export function guidedVoice(subject, si, lab) {
  const lines = scripts[subject.source]?.[si ? 'si' : 'en'];
  return lab.steps.map((step, i) => lines?.[i] ?? step.voice ?? step.note ?? lab.idea);
}
