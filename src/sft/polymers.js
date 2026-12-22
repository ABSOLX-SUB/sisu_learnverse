import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'peChain',
    name: 'Build a polyethylene chain~පොලිඑතිලීන් දාමයක් සාදමු',
    check: {
      prompt:
        'The pattern continues for 50 ethene units. How many carbon atoms do they supply?~එතීන් ඒකක 50 ක් දක්වා රටාව දිගු වේ. ඒවායින් ලැබෙන කාබන් පරමාණු ගණන කීයද?',
      options: ['100', '50', '200'],
      reason:
        'Each CH₂=CH₂ supplies two carbons. Joining the units keeps all 50 × 2 carbon atoms.~සෑම CH₂=CH₂ අණුවකින්ම කාබන් පරමාණු දෙකක් ලැබේ. සම්බන්ධ වූ පසුත් 50 × 2 ම දාමයේ ඉතිරි වේ.',
    },
  },
  {
    id: 'floatSort',
    name: 'Sort plastics in water~ජලයේදී ප්ලාස්ටික් වෙන් කරමු',
    check: {
      prompt:
        'The air pocket leaks and fills completely with water. What happens to the PET sample?~වාත කුහරය කාන්දු වී සම්පූර්ණයෙන්ම ජලයෙන් පිරේ. PET නියැදියට කුමක් වේද?',
      options: [
        'It sinks~ගිලේ',
        'It floats higher~තවත් ඉහළට මතු වේ',
        'The plastic becomes PP~ප්ලාස්ටික් PP බවට හැරේ',
      ],
      reason:
        'Once the air escapes, the cavity no longer keeps water out. The PET itself is denser than water.~වාතය පිට වූ විට කුහරයට ජලය ඇතුළු වේ. PET ද්‍රව්‍යයේ ඝනත්වය ජලයට වඩා වැඩියි.',
    },
  },
  {
    id: 'flexBench',
    name: 'Compare two PVC strips~PVC පටි දෙකක් සසඳමු',
    check: {
      prompt:
        'Which comparison best isolates the effect of a plasticiser?~සුනම්‍යකාරකයක බලපෑම පමණක් සොයා ගැනීමට හොඳම සැසඳීම කුමක්ද?',
      options: [
        'Vary only the plasticiser content~සුනම්‍යකාරක ප්‍රමාණය පමණක් වෙනස් කිරීම',
        'Make B longer too~B හි දිගත් වැඩි කිරීම',
        'Double the load on A only~A මත පමණක් භාරය දෙගුණ කිරීම',
      ],
      reason:
        'Length, thickness and load all affect bending. Keep the strips and test conditions alike except for the additive.~දිග, ඝනකම හා භාරය නැමීමට බලපායි. ආකලනය හැර අනෙක් සියලු සාධක සමානව තබන්න.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  page: i === 2 ? 47 : 46,
  code: ['43A', '43B', '44'][i],
  topic: i === 2 ? '14.2' : '14.1',
}));

export function polymersCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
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
    peChain: lab(
      0,
      'Each bead stands for CH₂. Follow a pair of the same colour from ethene into a short section of polyethylene (PE). The colours help you count units. All the pairs have the same chemistry.~සෑම ගෝලයක්ම CH₂ කාණ්ඩයකි. එකම පාට ගෝල යුගලයක් එතීන් අණුවක සිට පොලිඑතිලීන් (PE) දාම කොටසකට එක් වන අයුරු බලන්න. පාට වෙනස් කර ඇත්තේ ඒකක ගණන් කිරීමට පමණි.',
      [
        pick(
          'Ethene to PE~එතීන් සිට PE දක්වා',
          'In the starting ethene molecule, what do the two parallel rods represent?~මුලදී එතීන් අණුවක සමාන්තර දඬු දෙකෙන් පෙන්වන්නේ කුමක්ද?',
          [
            'A carbon–carbon double bond~කාබන් අතර ද්විත්ව බන්ධනයක්',
            'Two hydrogen atoms~හයිඩ්‍රජන් පරමාණු දෙකක්',
            'Two separate chains~වෙන් වූ දාම දෙකක්',
          ],
          0,
          'Ethene is CH₂=CH₂. As units join, the double bond becomes a single bond and new single bonds link the pairs.~එතීන් යනු CH₂=CH₂ යි. ඒකක එක් වන විට ද්විත්ව බන්ධනය තනි බන්ධනයක් වන අතර අලුත් තනි බන්ධනවලින් යුගල යා වේ.',
        ),
        set(
          'Chain length~දාමයේ දිග',
          'Set the number of ethene molecules to show six carbon atoms in the chain segment.~දාම කොටසේ කාබන් පරමාණු හයක් පෙන්වීමට අවශ්‍ය එතීන් අණු ගණන තෝරන්න.',
          1,
          3,
          1,
          1,
          '',
          3,
          'Three pairs supply six carbon atoms. The short rods at the two ends show where the chain continues.~යුගල තුනකින් කාබන් පරමාණු හයක් ලැබේ. දෙකෙළවර කෙටි දඬුවලින් දාමය තවදුරටත් දිවෙන බව පෙන්වයි.',
        ),
        pick(
          'Repeat unit~පුනරාවර්තන ඒකකය',
          'Trace one coloured pair after joining. Which unit repeats in PE?~එක් වූ පසු එකම පාට යුගලයක් බලන්න. PE තුළ නැවත නැවත යෙදෙන ඒකකය කුමක්ද?',
          ['–CH₂–CHCl–', '–CH₂–CH₂–', 'CH₂=CH₂'],
          1,
          'One pair becomes –CH₂–CH₂–. The gold links connect it to other units through single bonds.~එක් යුගලයක් –CH₂–CH₂– බවට පත් වේ. රන් පැහැති තනි බන්ධනවලින් එය අනෙක් ඒකකවලට සම්බන්ධ වේ.',
        ),
        set(
          'Count hydrogen~හයිඩ්‍රජන් ගණිමු',
          'How many ethene units contribute eight hydrogen atoms? Ignore groups beyond the ends shown.~හයිඩ්‍රජන් පරමාණු අටක් ලබා දීමට එතීන් ඒකක කීයක් අවශ්‍යද? පෙන්වා ඇති කොටස පමණක් සලකන්න.',
          1,
          3,
          1,
          3,
          '',
          2,
          'Each pair has two CH₂ groups, so two pairs supply 2 × 2 × 2 = 8 hydrogen atoms.~යුගලයක CH₂ කාණ්ඩ දෙකකි. එබැවින් යුගල දෙකකින් හයිඩ්‍රජන් පරමාණු 2 × 2 × 2 = 8 ක් ලැබේ.',
        ),
        pick(
          'From chain to product~දාමයෙන් නිෂ්පාදනයට',
          'The chain is low-density PE. Which product makes use of its flexibility?~මෙය අඩු ඝනත්ව පොලිඑතිලීන් දාමයකි. එහි නම්‍යතාව ප්‍රයෝජනයට ගන්නේ කුමකටද?',
          [
            'A rigid PVC pipe~දෘඪ PVC නළයකට',
            'A glass lens~වීදුරු කාචයකට',
            'Thin wrapping film~තුනී ඇසුරුම් පටලයකට',
          ],
          2,
          'Low-density PE forms flexible films that bend around objects. A rigid pipe needs a material that holds its shape.~අඩු ඝනත්ව PE වලින් වස්තු වටා එතිය හැකි නම්‍යශීලී පටල සාදයි. දෘඪ නළයකට හැඩය රඳවාගන්නා ද්‍රව්‍යයක් අවශ්‍යයි.',
        ),
      ],
      [0, 3, 1],
    ),
    floatSort: lab(
      1,
      'Release two solid samples in water of density 1 g/cm³. Both occupy 10 cm³. The PP sample has a mass of 9 g and the PET sample 14 g. Later, add a sealed air pocket above the PET. We ignore the mass of the air and its cover.~ඝනත්වය 1 g/cm³ වූ ජලයට ඝන නියැදි දෙකක් මුදා හරිමු. දෙකේම පරිමාව 10 cm³ බැගිනි. PP ස්කන්ධය 9 g ද PET ස්කන්ධය 14 g ද වේ. පසුව PET මත වාතය සිර කළ කුහරයක් එක් කරමු. වාතයේ හා ආවරණයේ ස්කන්ධ නොසලකමු.',
      [
        pick(
          'Solid samples~ඝන නියැදි',
          'Which sample rises when released underwater without air bubbles?~වායු බුබුළු රහිතව ජලය තුළ මුදා හැරි විට ඉහළ යන්නේ කුමන නියැදියද?',
          ['PP', 'PET', 'Both~දෙකම'],
          0,
          'PP has density 9 ÷ 10 = 0.90 g/cm³, below that of water. PET at 1.40 g/cm³ sinks.~PP ඝනත්වය 9 ÷ 10 = 0.90 g/cm³ යි. එය ජලයේ ඝනත්වයට වඩා අඩුයි. ඝනත්වය 1.40 g/cm³ වන PET ගිලේ.',
        ),
        pick(
          'Average density~සාමාන්‍ය ඝනත්වය',
          'What changes when we trap 10 cm³ of air above the PET?~PET මත වාතය 10 cm³ ක් සිර කළ විට වෙනස් වන්නේ කුමක්ද?',
          [
            'The PET mass doubles~PET ස්කන්ධය දෙගුණ වේ',
            'The combined volume doubles~මුළු පරිමාව දෙගුණ වේ',
            'PET changes into PP~PET ද්‍රව්‍යය PP බවට පත් වේ',
          ],
          1,
          'The assembly occupies 20 cm³ with a mass of 14 g. Its average density falls to 0.70 g/cm³, so it rises.~මුළු පරිමාව 20 cm³ වන අතර ස්කන්ධය 14 g යි. සාමාන්‍ය ඝනත්වය 0.70 g/cm³ දක්වා අඩු වන නිසා එය ඉහළ යයි.',
        ),
        set(
          'Balance point~සමතුලිත ලක්ෂ්‍යය',
          'Adjust the trapped air so the PET assembly stays suspended where released.~PET නියැදිය මුදා හළ තැනම පාවී සිටීමට සිර කළ වාත පරිමාව සකසන්න.',
          0,
          10,
          1,
          0,
          'cm³',
          4,
          'At 4 cm³ of air, 14 ÷ (10 + 4) = 1 g/cm³. The displaced water has the same mass as the assembly.~වාතය 4 cm³ විට 14 ÷ (10 + 4) = 1 g/cm³ යි. විස්ථාපිත ජලයේ ස්කන්ධය නියැදියේ මුළු ස්කන්ධයට සමානයි.',
        ),
        set(
          'First rise~ඉහළ යන මුල් අගය',
          'In whole cm³, find the smallest air pocket that makes the PET assembly rise to the surface.~PET නියැදිය ජල මතුපිටට ගෙන එන කුඩාම වාත පරිමාව පූර්ණ cm³ වලින් සොයන්න.',
          0,
          10,
          1,
          10,
          'cm³',
          5,
          'At 4 cm³ the forces balance. At 5 cm³ the average density is 14 ÷ 15 ≈ 0.93 g/cm³, so it rises.~4 cm³ දී බල තුලනය වේ. 5 cm³ දී සාමාන්‍ය ඝනත්වය 14 ÷ 15 ≈ 0.93 g/cm³ නිසා එය ඉහළට යයි.',
        ),
        pick(
          'Sort reliably~නිවැරදිව වෙන් කරමු',
          'A sealed PET bottle floats. How could you test just the material in this simulation?~වැසූ PET බෝතලයක් පාවේ. මෙහි ද්‍රව්‍යය පමණක් පරීක්ෂා කරන්නේ කෙසේද?',
          [
            'Use a larger sealed bottle~වඩා ලොකු වැසූ බෝතලයක් යොදන්න',
            'Add more air~තවත් වාතය එක් කරන්න',
            'Test a solid piece free of bubbles~බුබුළු නැති ඝන කැබැල්ලක් යොදන්න',
          ],
          2,
          'Air lowers the average density of the sealed bottle. A solid piece removes that effect and reveals how PET behaves in water.~වාතය නිසා වැසූ බෝතලයේ සාමාන්‍ය ඝනත්වය අඩු වේ. ඝන කැබැල්ලකින් එම බලපෑම ඉවත් කර PET ජලයේ හැසිරෙන ආකාරය දැකගත හැකියි.',
        ),
      ],
      [0, 2, 1],
    ),

    flexBench: lab(
      2,
      'Clamp two PVC strips of equal dimensions. A is rigid PVC. B contains a plasticiser. Apply the same load at both tips and measure the drop from the dashed line. The readings are illustrative.~එකම මාන ඇති PVC පටි දෙකක් සවි කරමු. A දෘඪ PVC පටියකි. B හි සුනම්‍යකාරකයක් ඇත. කෙළවර දෙකටම සමාන භාර යොදා කඩ ඉරේ සිට පහළට නැමුණු දුර මනින්න. මේවා ආදර්ශ අගයන්ය.',
      [
        pick(
          'Same load~සමාන භාරය',
          'Which strip bends further under the same load?~එකම භාරය යටතේ වැඩිපුර නැමෙන්නේ කුමන පටියද?',
          ['A', 'B', 'Both equally~දෙකම සමානව'],
          1,
          'The plasticiser makes it easier for PVC chains to move past each other. B bends more under the same load.~සුනම්‍යකාරකය නිසා PVC දාම එකිනෙක පසු කර චලනය වීම පහසු වේ. එකම භාරයට B වැඩිපුර නැමේ.',
        ),
        set(
          'Match the drop~නැමීම සකසමු',
          'Choose the number of equal weights per strip that lowers the tip of B by 18 mm.~B කෙළවර 18 mm කින් පහළ යාමට එක් පටියකට යෙදිය යුතු සමාන පඩි ගණන තෝරන්න.',
          0,
          4,
          1,
          1,
          '',
          3,
          'In this model each weight lowers B by 6 mm. Three weights give 18 mm on B and 6 mm on A.~මෙම ආදර්ශයේ එක් පඩියකින් B කෙළවර 6 mm ක් පහළ යයි. පඩි තුනකට B හි 18 mm ක් හා A හි 6 mm ක් ලැබේ.',
        ),
        pick(
          'Compare readings~පාඨාංක සසඳමු',
          'With four weights on each strip, how many times as far does B bend as A?~එක් පටියකට පඩි හතර බැගින් යෙදූ විට B නැමෙන දුර A මෙන් කී ගුණයක්ද?',
          ['2', '4', '3'],
          2,
          'B drops 24 mm while A drops 8 mm. The ratio is 24 ÷ 8 = 3 for these test strips.~B කෙළවර 24 mm ද A කෙළවර 8 mm ද පහළ යයි. මෙම පටි සඳහා අනුපාතය 24 ÷ 8 = 3 යි.',
        ),
        set(
          'Remove the load~භාරය ඉවත් කරමු',
          'Unload both strips until the tips return to the dashed reference line.~කෙළවර දෙකම කඩ ඉරට නැවත පැමිණෙන තෙක් භාරය ඉවත් කරන්න.',
          0,
          4,
          1,
          4,
          '',
          0,
          'At zero load both strips recover in this elastic model. A permanent bend would leave the tip below the line.~මෙම ප්‍රත්‍යාස්ථ ආදර්ශයේ භාරය ශුන්‍ය වූ විට පටි දෙකම යථා හැඩයට එයි. ස්ථිර නැමීමක් තිබුණේ නම් කෙළවර ඉරට පහළින් පවතී.',
        ),
        pick(
          'Choose a product~නිෂ්පාදනය තෝරමු',
          'Which product benefits most from the flexibility of B?~B පටියේ නම්‍යතාව වඩාත් වැදගත් වන්නේ කුමන නිෂ්පාදනයටද?',
          [
            'A bendable cable jacket~නැමිය හැකි කේබල් ආවරණයකට',
            'A rigid drainpipe~දෘඪ ජලාපවහන නළයකට',
            'A stiff window frame~දෘඪ ජනෙල් රාමුවකට',
          ],
          0,
          'A cable jacket must bend with the cable. Rigid PVC suits a pipe or frame that must hold its shape.~කේබලය සමඟ ආවරණයත් නැමිය යුතුයි. හැඩය රැකිය යුතු නළයකට හෝ රාමුවකට දෘඪ PVC ගැළපේ.',
        ),
      ],
      [0, 1, 2],
    ),
  };
}
