import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'toolBoard',
    name: 'Organise a production bench~නිෂ්පාදන වැඩබිම සකසමු',
    check: {
      prompt:
        'How would you check whether labels really cut search time?~ලේබල් නිසා සෙවීමේ කාලය අඩු වූ බව තහවුරු කරන්නේ කෙසේද?',
      options: [
        'Repeat with the same three tools and several students~සිසුන් කිහිප දෙනෙකු සමඟ එකම මෙවලම් තුන යොදා නැවත මනින්න',
        'Keep only the fastest trial~වේගවත්ම වාරය පමණක් ගන්න',
        'Change the tools each time~සෑම විටම මෙවලම් වෙනස් කරන්න',
      ],
      reason:
        'Keep the task fixed. Compare repeated times before and after labelling to reduce the effect of one lucky search.~කාර්යය එකම ලෙස තබන්න. අහඹු ලෙස ඉක්මනින් සොයාගත් එක් වාරයක බලපෑම අඩු කිරීමට ලේබල් යෙදීමට පෙර හා පසු වාර කිහිපයක් සසඳන්න.',
    },
  },
  {
    id: 'processLog',
    name: 'Read a reactor control panel~ප්‍රතික්‍රියා කුටීරයේ පාලක පුවරුව කියවමු',
    check: {
      prompt:
        'A reading is exactly 38 °C. Does it meet the 40 ± 2 °C specification?~පාඨාංකය හරියටම 38 °C යි. එය 40 ± 2 °C සීමාවට අයත් ද?',
      options: [
        'Yes, it is the lower limit~ඔව්, එය පහළ සීමාවයි',
        'No, only 40 °C qualifies~නැහැ, 40 °C පමණක් ගැළපේ',
        'No, both endpoints are excluded~නැහැ, සීමා අගයන් දෙකම බැහැර වේ',
      ],
      reason:
        '40 − 2 = 38 °C. Both 38 and 42 °C are allowed. Readings beyond them need review.~40 − 2 = 38 °C යි. 38 හා 42 °C දෙකම පිළිගත හැකියි. ඉන් පිටත අගයන් විමසා බලන්න.',
    },
  },
  {
    id: 'soapSamples',
    name: 'Compare soap and biodiesel products~සබන් හා ජෛව ඩීසල් නිෂ්පාදන සසඳමු',
    check: {
      prompt:
        'Which substance is a co-product of both oil conversions shown?~මෙහි දැක්වූ තෙල් පරිවර්තන දෙකේම අතුරු ඵලයක් වන්නේ කුමක්ද?',
      options: ['Glycerol~ග්ලිසරෝල්', 'Calcium soap~කැල්සියම් සබන්', 'Cellulose~සෙලියුලෝස්'],
      reason:
        'Both reactions release the glycerol part of the oil molecule. The other products are fatty acid salts in soap and alkyl esters in biodiesel.~ප්‍රතික්‍රියා දෙකේදීම තෙල් අණුවේ ග්ලිසරෝල් කොටස නිදහස් වේ. අනෙක් ඵල වන්නේ සබන්වල මේද අම්ල ලවණ හා ජෛව ඩීසල්වල ඇල්කිල් එස්ටරයි.',
    },
  },
  {
    id: 'paperMill',
    name: 'Inspect minerals, paint and recycled paper~ඛනිජ, තීන්ත හා ප්‍රතිචක්‍රීකෘත කඩදාසි පරීක්ෂා කරමු',
    check: {
      prompt:
        'A dried sheet looks patchy against a light. What should you check first?~වියළි පත්‍රය ආලෝකයට ඇල්ලූ විට තැන් තැන්වලින් වෙනස්ව පෙනේ. මුලින් පරීක්ෂා කරන්නේ කුමක්ද?',
      options: [
        'How evenly the pulp covered the mesh~පල්පය දැල මත ඒකාකාරව පැතිරුණාද යන්න',
        'The colour of the press~තෙරපුම් යන්ත්‍රයේ වර්ණය',
        'The clock display~ඔරලෝසුවේ තිරය',
      ],
      reason:
        'Thin regions often let more light through. The average mass per area can hide local differences in fibre coverage.~තුනී තැන්වලින් වැඩිපුර ආලෝකය ගමන් කළ හැකියි. ඒකක වර්ගඵලයක සාමාන්‍ය ස්කන්ධයෙන් තන්තු පැතිරීමේ ප්‍රාදේශීය වෙනස්කම් නොපෙනෙන්න පුළුවන්.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  page: 54 + i,
  code: String(51 + i),
  topic: '17.' + (i + 1),
}));

export function industryCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((a, b = a) => t(a, b));
  const lab = (i, intro, steps, frames) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({
        ...q,
        replay: t('Replay', 'නැවත බලන්න'),
        animateAnswer: true,
        stopOnInput: true,
      })),
      frames,
    );
  return {
    toolBoard: lab(
      0,
      'Look for the three gold handles among ten tools. Watch the tools move into marked spaces, then compare search times. The five Ms are people, machines, materials, methods and money.~මෙවලම් දහය අතරින් රන් පැහැති මිටවල් තුන සොයමු. මෙවලම් නම් කළ ස්ථානවලට යන සැටි බලා සෙවීමේ කාල සසඳන්න. 5M සාධක වන්නේ මිනිස් ශ්‍රමය, යන්ත්‍ර, ද්‍රව්‍ය, ක්‍රම හා මුදල් ය.',
      [
        pick(
          'Sort first~මුලින් වෙන් කරමු',
          'Before assigning spaces to tools, what comes first in 5S?~මෙවලම් සඳහා ස්ථාන වෙන් කිරීමට පෙර 5S ක්‍රමයේ මුලින්ම කරන්නේ කුමක්ද?',
          [
            'Separate needed items from unneeded ones~අවශ්‍ය දේ අනවශ්‍ය දේවලින් වෙන් කිරීම',
            'Label everything immediately~වහාම සියල්ලට ලේබල් යෙදීම',
            'Buy more tools~තවත් මෙවලම් මිලදී ගැනීම',
          ],
          0,
          'First sort. Then set in order, clean, standardise and sustain. The three gold tools now have fixed places among the ten.~මුලින් වෙන් කරමු. ඉන්පසු පිළිවෙළට තබා පිරිසිදු කර ප්‍රමිතිගත කරමු. ඒ පුරුදු දිගටම පවත්වා ගනිමු. දැන් රන් පැහැති මෙවලම් තුනට නියමිත ස්ථාන ඇත.',
        ),
        set(
          'Search time~සෙවීමේ කාලය',
          'The first search took 50 s. Set the new time to save 40% of the original time.~මුල් සෙවීමට 50 s ගත විය. මුල් කාලයෙන් 40% ක් ඉතිරි වන ලෙස නව කාලය සකසන්න.',
          10,
          50,
          5,
          45,
          's',
          30,
          '40% of 50 s is 20 s. Subtract the saving from 50 s to get 30 s. The original time is the denominator.~50 s න් 40% ක් යනු 20 s යි. 50 s න් ඉතිරි වූ කාලය අඩු කළ විට 30 s ලැබේ. ප්‍රතිශතය ගණනයේදී බෙදන්නේ මුල් කාලයෙනි.',
        ),
        pick(
          'Five Ms~5M සාධක',
          'A team replaces several different inspection routines with one written procedure. Which M changed?~කණ්ඩායමක් වෙනස් පරීක්ෂණ ක්‍රම කිහිපයක් වෙනුවට එකම ලිඛිත ක්‍රමයක් යොදා ගනී. වෙනස් වූ 5M සාධකය කුමක්ද?',
          ['Materials~ද්‍රව්‍ය', 'Money~මුදල්', 'Method~ක්‍රමය'],
          2,
          'The method describes how work is done. Checking the calibration of a measuring device would address the equipment instead.~ක්‍රමය යනු වැඩ කරන ආකාරයයි. මිනුම් උපකරණයක ක්‍රමාංකනය පරීක්ෂා කිරීම උපකරණයට අදාළයි.',
        ),
        set(
          'Quality check~තත්ත්ව පරීක්ෂාව',
          'A line makes 110 units in 2 hours. Set the number rejected so 50 good units per hour remain. Each box represents 5 units.~පැය 2 කදී ඒකක 110 ක් නිපදවයි. පැයකට හොඳ ඒකක 50 ක් ඉතිරි වන ලෙස ප්‍රතික්ෂේප කරන ගණන සකසන්න. පෙට්ටියකට ඒකක 5 කි.',
          0,
          30,
          5,
          20,
          '',
          10,
          '50 × 2 = 100 acceptable units. Of the 110 made, 110 − 100 = 10 fail inspection. Two red boxes represent these ten units.~50 × 2 = 100 බැවින් හොඳ ඒකක 100 ක් අවශ්‍යයි. 110 − 100 = 10 ක් අසමත් වේ. රතු පෙට්ටි දෙකෙන් ඒ ඒකක දහය දැක්වේ.',
        ),
        pick(
          'Output rate~නිෂ්පාදන වේගය',
          'If only 5 of the 110 units fail in 2 hours, what is the good output per hour?~පැය 2 තුළ ඒකක 110 න් 5 ක් පමණක් අසමත් නම් පැයකට හොඳ ඒකක ගණන කීයද?',
          ['55', '52.5', '105'],
          1,
          'Subtract the five rejects, then divide by two hours. 105 ÷ 2 = 52.5 good units per hour on average.~අසමත් ඒකක පහ අඩු කර පැය දෙකෙන් බෙදන්න. 105 ÷ 2 = 52.5 යනු පැයකට හොඳ ඒකකවල සාමාන්‍ය ගණනයි.',
        ),
      ],
      [0, 1, 3],
    ),
    processLog: lab(
      1,
      'Inspect a cutaway mixing vessel. The central shaft stirs the contents. The blue jacket exchanges heat. Read four logged temperatures against a target of 40 ± 2 °C.~කැපුම් දර්ශනයෙන් මිශ්‍රණ කුටීරය බලන්න. මැද දණ්ඩෙන් මිශ්‍රණය කලතයි. නිල් ආවරණය හරහා තාපය හුවමාරු වේ. සටහන් කළ උෂ්ණත්ව හතර 40 ± 2 °C ඉලක්කය සමඟ සසඳමු.',
      [
        pick(
          'Production mode~නිෂ්පාදන ක්‍රමය',
          'Material enters and product leaves throughout operation. Which process does this describe?~වැඩ කරන කාලය පුරාම අමුද්‍රව්‍ය ඇතුළු වී නිෂ්පාදන පිට වේ. මෙය කුමන ක්‍රමයද?',
          ['Batch~කාණ්ඩ ක්‍රමය', 'Continuous~අඛණ්ඩ ක්‍රමය', 'Storage only~ගබඩා කිරීම පමණයි'],
          1,
          'Continuous operation has ongoing input and output. In a batch process the vessel is charged for one run and emptied at the end.~අඛණ්ඩ ක්‍රමයේදී ආදානය හා පිටවීම දිගටම සිදුවේ. කාණ්ඩ ක්‍රමයේදී එක් වාරයකට ද්‍රව්‍ය යොදා අවසානයේ ඵල ඉවත් කරයි.',
        ),
        set(
          'Read the log~වාර්තාව කියවමු',
          'Select the first reading outside 38–42 °C. The readings in order are 39, 41, 44 and 43 °C.~38–42 °C පරාසයෙන් පිටත ඇති මුල්ම පාඨාංකයේ අංකය තෝරන්න. අනුපිළිවෙළින් අගයන් 39, 41, 44 හා 43 °C යි.',
          1,
          4,
          1,
          1,
          '',
          3,
          'Readings 1 and 2 are inside the band. Reading 3 is 44 °C, which is 2 °C above the upper limit. Reading 4 is also high.~1 හා 2 පාඨාංක සීමාව තුළයි. 3 වන අගය 44 °C බැවින් ඉහළ සීමාවට වඩා 2 °C වැඩියි. 4 වන අගයත් සීමාව ඉක්මවයි.',
        ),
        pick(
          'Mixing~කැලතීම',
          'What is the main purpose of the rotating blades?~භ්‍රමණය වන තලවල ප්‍රධාන කාර්යය කුමක්ද?',
          [
            'Reduce concentration differences~සාන්ද්‍රණ වෙනස්කම් අඩු කිරීම',
            'Measure pressure~පීඩනය මැනීම',
            'Filter the product~ඵලය පෙරීම',
          ],
          0,
          'Stirring moves material between regions and makes the concentration more uniform. Sensors take the readings.~කැලතීමෙන් කුටීරයේ විවිධ තැන් අතර ද්‍රව්‍ය ගමන් කර සාන්ද්‍රණය වඩා ඒකාකාර වෙයි. පාඨාංක ලබා දෙන්නේ සංවේදකයි.',
        ),
        set(
          'Upper limit~ඉහළ සීමාව',
          'Set the upper marker for a specification of 40 ± 2 °C.~40 ± 2 °C සඳහා ඉහළ සීමාවේ ලකුණ සකසන්න.',
          40,
          45,
          1,
          45,
          '°C',
          42,
          'Add the tolerance to the target. 40 + 2 = 42 °C. The fourth reading of 43 °C is still above this line.~ඉලක්කයට අවසර ඇති වෙනස එකතු කරමු. 40 + 2 = 42 °C යි. සිව්වන අගය 43 °C නිසා එයත් මේ රේඛාවට ඉහළින් ඇත.',
        ),
        pick(
          'Heat exchange~තාප හුවමාරුව',
          'Why track temperature in a reaction that releases heat?~තාපය පිට කරන ප්‍රතික්‍රියාවක උෂ්ණත්වය නිරීක්ෂණය කරන්නේ ඇයි?',
          [
            'Heat always stops the reaction~තාපයෙන් සැමවිටම ප්‍රතික්‍රියාව නවතී',
            'It measures product mass~එයින් ඵලයේ ස්කන්ධය මැනේ',
            'A faster reaction may release heat faster~ප්‍රතික්‍රියාව වේගවත් වන විට තාපය පිට වන වේගය වැඩි විය හැකියි',
          ],
          2,
          'A temperature rise can speed up the reaction and heat release. An unusual reading calls for a review of the sensor, mixing and cooling records.~උෂ්ණත්වය වැඩි වීමෙන් ප්‍රතික්‍රියාවත් තාපය පිට වීමත් වේගවත් විය හැකියි. අසාමාන්‍ය අගයක් ලැබුණොත් සංවේදක, මිශ්‍රණ හා සිසිලන වාර්තා පරීක්ෂා කළ යුතුයි.',
        ),
      ],
      [0, 1, 3],
    ),
    soapSamples: lab(
      2,
      'Compare equal samples after the same number of shakes. A contains soft water and B contains hard water. Look for foam and scum. Then explore a 50 L fuel blend by volume.~එකම වාර ගණනක් සෙලවූ සමාන සාම්පල සසඳන්න. A හි මෘදු ජලයත් B හි තද ජලයත් ඇත. පෙණ හා මණ්ඩි බලන්න. ඉන්පසු 50 L ඉන්ධන මිශ්‍රණයක පරිමා අනුපාත බලමු.',
      [
        mark(
          'Soap test~සබන් පරීක්ෂාව',
          'Tap the sample where soap produces less foam and visible scum.~සබන් යෙදූ විට අඩු පෙණ හා පැහැදිලි මණ්ඩි පෙන්වන සාම්පලය තෝරන්න.',
          ['A · Soft water~A · මෘදු ජලය', 'B · Hard water~B · තද ජලය'],
          1,
          'B contains calcium and magnesium ions. They form insoluble salts with soap, so less soap remains available to form foam.~B හි කැල්සියම් හා මැග්නීසියම් අයන ඇත. ඒවා සබන් සමඟ අද්‍රාව්‍ය ලවණ සාදන නිසා පෙණ සෑදීමට ඉතිරි වන සබන් අඩුයි.',
        ),
        pick(
          'Soap molecules~සබන් අණු',
          'Which part of a soap particle points into an oil droplet in water?~ජලයේ ඇති තෙල් බිඳුවක් තුළට යොමු වන්නේ සබන් අංශුවේ කුමන කොටසද?',
          [
            'Charged head~ආරෝපිත හිස',
            'Water molecule~ජල අණුව',
            'Hydrocarbon tail~හයිඩ්‍රොකාබන් වලිගය',
          ],
          2,
          'The tail is attracted to oil. Charged heads face the water, helping to keep small oil droplets dispersed.~වලිගය තෙල් වෙත ආකර්ෂණය වේ. ආරෝපිත හිස් ජලය දෙසට හැරී කුඩා තෙල් බිඳිති විසිරී තබා ගැනීමට උදව් කරයි.',
        ),
        pick(
          'Detergent comparison~සේදුම් ද්‍රව්‍ය සසඳමු',
          'In a fresh pair of samples, the detergent gives similar foam in A and B. What can we conclude?~අලුත් සාම්පල යුගලයේ කෘත්‍රිම සේදුම් ද්‍රව්‍යය A හා B හි සමාන පෙණ ලබා දෙයි. නිගමනය කුමක්ද?',
          [
            'Hardness has less effect on its foam here~මෙහි පෙණට ජලයේ තද බවේ බලපෑම අඩුයි',
            'Both waters must be soft~දෙකම මෘදු ජලයයි',
            'It removes every stain~සෑම පැල්ලමක්ම ඉවත් කරයි',
          ],
          0,
          'Many detergents form less scum in hard water. This comparison measures foaming only. Cleaning performance needs a separate test.~බොහෝ කෘත්‍රිම සේදුම් ද්‍රව්‍ය තද ජලයේ අඩුවෙන් මණ්ඩි සාදයි. මෙහි සසඳන්නේ පෙණ පමණයි. පිරිසිදු කිරීමේ හැකියාව වෙනම පරීක්ෂා කළ යුතුයි.',
        ),
        set(
          'Blend by volume~පරිමාව අනුව මිශ්‍ර කරමු',
          'The two gauges show the portions before blending. Set the biodiesel volume for a 50 L blend containing 20% biodiesel.~මාන දෙකෙන් මිශ්‍ර කිරීමට පෙර කොටස් දෙක පෙන්වයි. 50 L මිශ්‍රණයක ජෛව ඩීසල් 20% ක් වීමට එහි පරිමාව සකසන්න.',
          0,
          50,
          5,
          25,
          'L',
          10,
          '20 ÷ 100 × 50 = 10 L of biodiesel. The other 50 − 10 = 40 L is conventional diesel.~20 ÷ 100 × 50 = 10 L ජෛව ඩීසල් අවශ්‍යයි. ඉතිරි 50 − 10 = 40 L සාමාන්‍ය ඩීසල් වේ.',
        ),
        pick(
          'Products from oil~තෙල්වලින් ලැබෙන ඵල',
          'Which pair identifies the main products from the two oil conversion routes?~තෙල් පරිවර්තන ක්‍රම දෙකේ ප්‍රධාන ඵල නිවැරදිව දැක්වෙන්නේ කුමන යුගලයෙන්ද?',
          [
            'Both are fatty acid salts~දෙකම මේද අම්ල ලවණයි',
            'Soap is a salt and biodiesel contains esters~සබන් ලවණයකි. ජෛව ඩීසල්වල එස්ටර ඇත',
            'Both are detergents for washing~දෙකම සේදුම් ද්‍රව්‍යයි',
          ],
          1,
          'Alkaline hydrolysis of oil gives fatty acid salts and glycerol. Ester exchange with an alcohol gives fatty acid alkyl esters and glycerol.~තෙල්වල ක්ෂාරීය ජලවිච්ඡේදනයෙන් මේද අම්ල ලවණ හා ග්ලිසරෝල් ලැබේ. ඇල්කොහොලයක් සමඟ එස්ටර හුවමාරුවෙන් මේද අම්ල ඇල්කිල් එස්ටර හා ග්ලිසරෝල් ලැබේ.',
        ),
      ],
      [0, 2, 3],
    ),
    paperMill: lab(
      3,
      'Inspect Eppawala apatite and the parts of a paint film. Then follow recycled fibres onto a mesh and through a press. Compare sheets using dry mass per square metre.~එප්පාවල ඇපටයිට් හා තීන්ත පටලයක සංරචක බලමු. ඉන්පසු ප්‍රතිචක්‍රීකරණය කරන තන්තු දැල මත අතුරා තෙරපන හැටි නරඹමු. වර්ග මීටරයක වියළි ස්කන්ධය අනුව පත්‍ර සසඳමු.',
      [
        pick(
          'Local resource~දේශීය සම්පත',
          'Why is the availability of phosphate from Eppawala apatite important when considering it for fertiliser?~එප්පාවල ඇපටයිට් පොහොර සඳහා සලකා බලන විට පොස්පේට් ලබාගත හැකි බව වැදගත් ඇයි?',
          [
            'The rock evaporates readily~පාෂාණය පහසුවෙන් වාෂ්ප වේ',
            'It has low water solubility~එහි ජල ද්‍රාව්‍යතාව අඩුයි',
            'It consists of cellulose~එය සෙලියුලෝස්වලින් සෑදී ඇත',
          ],
          1,
          'Apatite contains phosphate but dissolves poorly in water. Processing can make more of the phosphate available to plants.~ඇපටයිට්වල පොස්පේට් තිබුණත් ජලයේ දිය වන්නේ අඩුවෙනි. සැකසීමෙන් ශාකවලට වඩා පහසුවෙන් පොස්පේට් ලබාගත හැකියි.',
        ),
        pick(
          'Paint film~තීන්ත පටලය',
          'Which paint component holds the pigment in a film after drying?~වියළුණු පසු වර්ණකය පටලයක් තුළ රඳවා ගන්නේ කුමන සංරචකයද?',
          ['Binder~බන්ධකය', 'Solvent~ද්‍රාවකය', 'Pigment~වර්ණකය'],
          0,
          'The binder forms the film. Pigment provides colour and coverage. Solvent helps the wet paint flow.~බන්ධකයෙන් පටලය සෑදේ. වර්ණකය වර්ණය හා ආවරණය ලබා දෙයි. ද්‍රාවකය තෙත් තීන්ත ගලා යාමට උදව් කරයි.',
        ),
        pick(
          'Form the sheet~පත්‍රය සාදමු',
          'After separating and cleaning the fibres, what comes just before pressing?~තන්තු වෙන් කර පිරිසිදු කළ පසු තෙරපීමට පෙර කළ යුත්තේ කුමක්ද?',
          [
            'Paint the fibres~තන්තුවලට තීන්ත ගාන්න',
            'Weigh the wet pulp as dry paper~තෙත් පල්පය වියළි කඩදාසි ලෙස කිරන්න',
            'Spread the pulp evenly on mesh~පල්පය දැල මත ඒකාකාරව අතුරන්න',
          ],
          2,
          'The mesh drains water and holds the fibres. Pressing removes more water. Dry the sheet before comparing its mass.~දැලෙන් ජලය බැස යන අතර තන්තු රැඳේ. තෙරපීමෙන් තවත් ජලය ඉවත් වෙයි. ස්කන්ධය සැසඳීමට පෙර පත්‍රය වියළන්න.',
        ),
        set(
          'Dry mass~වියළි ස්කන්ධය',
          'Set the dry mass of a 20 cm × 25 cm sheet to obtain 80 g/m².~20 cm × 25 cm පත්‍රයක වර්ග මීටරයකට 80 g ලැබෙන ලෙස වියළි ස්කන්ධය සකසන්න.',
          1,
          8,
          1,
          2,
          'g',
          4,
          'The area is 0.20 × 0.25 = 0.05 m². Multiply 80 g/m² by 0.05 m² to get 4 g.~වර්ගඵලය 0.20 × 0.25 = 0.05 m² යි. 80 g/m² අගය 0.05 m² න් ගුණ කළ විට 4 g ලැබේ.',
        ),
        set(
          'Compare sheets~පත්‍ර සසඳමු',
          'A second sheet weighs 8 g and is 25 cm long. Set its width to match the first sheet at 80 g/m².~දෙවන පත්‍රයේ ස්කන්ධය 8 g හා දිග 25 cm යි. පළමු පත්‍රය මෙන් 80 g/m² වීමට පළල සකසන්න.',
          10,
          50,
          5,
          20,
          'cm',
          40,
          'Twice the mass needs twice the area for the same mass per square metre. 8 ÷ 80 = 0.10 m². Divide by 0.25 m to get 0.40 m.~වර්ග මීටරයක ස්කන්ධය සමාන වීමට ස්කන්ධය දෙගුණ වන විට වර්ගඵලයත් දෙගුණ විය යුතුයි. 8 ÷ 80 = 0.10 m² යි. එය 0.25 m න් බෙදූ විට 0.40 m ලැබේ.',
        ),
      ],
      [1, 2, 3],
    ),
  };
}
