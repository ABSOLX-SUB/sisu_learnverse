// Worked examples use separate values so students can practise the reasoning before the scored task.
export function example(item, t) {
  const examples = {
    0: t(
      'Two samples contain the same grains. If damp sand occupies 110 mL and settles to 100 mL, the extra 10 mL is 10% of the settled volume. Compare the heights before and after settling.',
      'එකම වැලි කැට තෙත් විට 110 mL ද පසු බසින විට 100 mL ද නම් වෙනස 10 mL යි. එය අවසන් පරිමාවෙන් 10% කි. මට්ටම් සසඳන්න.',
    ),
    1: t(
      'If the fine layer is 3 mm deep above 60 mm of sand, the estimate is 3 ÷ 60 × 100 = 5%. Notice which layer you use as the denominator.',
      '60 mm වැලි මත රොන්මඩ 3 mm නම් ඇස්තමේන්තුව 3 ÷ 60 × 100 = 5% යි. හරය සඳහා ගත් තට්ටුව බලන්න.',
    ),
    2: t(
      'Look at a corner from above. A header shows its short end and a stretcher shows its long face. Compare the two rows. The top bricks bridge the joints below.',
      'මුල්ල ඉහළින් බලන්න. බඩගලක කෙටි මුහුණත් දිග්ගලක දිගු මුහුණත් පෙනේ. ඉහළ වරියේ ගල් පහළ මූට්ටු හරහා විහිදේ.',
    ),
    3: t(
      'A model slab 0.5 m long, 0.2 m wide and 0.05 m thick has a volume of 0.005 m³, or 5 L. Watch how the small supports hold the mesh above the base.',
      'දිග 0.5 m, පළල 0.2 m හා ඝනකම 0.05 m වන පුවරුවක පරිමාව 0.005 m³ හෙවත් 5 L යි. ආධාරක මඟින් දැල පතුලට ඉහළින් රඳවන අයුරු බලන්න.',
    ),
    4: t(
      'Imagine unfolding the loop. With four 100 mm sides, 80 mm of hooks and a 20 mm total bend deduction, this drawing gives 400 + 80 − 20 = 460 mm.',
      'වළල්ල දිග හරින අයුරු සිතන්න. පැති හතර 100 mm බැගින් ද කොකු 80 mm ද නැමුම් අඩු කිරීම 20 mm ද නම් දිග 400 + 80 − 20 = 460 mm යි.',
    ),
    5: t(
      'A 100 mm square face has 10,000 mm² of area. A load of 150,000 N on that face gives 15 N/mm², which equals 15 MPa.',
      'පැත්ත 100 mm වූ සමචතුරස්‍ර මුහුණක වර්ගඵලය 10,000 mm² යි. 150,000 N භාරයකදී 15 N/mm² හෙවත් 15 MPa ලැබේ.',
    ),
    6: t(
      'If the original height is 300 mm and the centre settles to 245 mm, the drop is 55 mm. This reading describes the fresh mix. The cube test measures hardened concrete.',
      'මුල් උස 300 mm හා අවසාන මැද උස 245 mm නම් බැහුම 55 mm වේ. මෙය නැවුම් මිශ්‍රණය පිළිබඳ මිනුමකි. ඝනක පරීක්ෂාවෙන් දැඩි වූ කොන්ක්‍රීට් මනී.',
    ),
    7: t(
      'For two 40 mm pieces, taking 20 mm from opposite faces of each leaves 20 + 20 = 40 mm at the crossing. Compare the separated and fitted views.',
      '40 mm දැව කොටස් දෙකක විරුද්ධ මුහුණුවලින් 20 mm බැගින් ඉවත් කළ විට හන්දියේ 20 + 20 = 40 mm ඉතිරි වේ. වෙන් කළ හා එක් කළ දසුන් සසඳන්න.',
    ),
    8: t(
      'On a 45° slope, a 20 mm rise corresponds to a 20 mm horizontal run. Trace where the two faces meet above the supporting timber.',
      '45° බෑවුමක 20 mm උසකට තිරස් දුර 20 mm යි. ආධාරක දැවය මත මුහුණු දෙක හමුවන තැන බලන්න.',
    ),
    9: t(
      'Four tiles make three internal joints. If the tiles together span 800 mm in an 809 mm opening with no edge allowance, each joint takes 9 ÷ 3 = 3 mm.',
      'උළු හතරකට අභ්‍යන්තර මූට්ටු තුනකි. දෙපස ඉඩක් නොතබා 809 mm තුළ උළු 800 mm නම් එක් මූට්ටුව 9 ÷ 3 = 3 mm යි.',
    ),
    74: t(
      'A wall 5 m wide and 3 m high covers 15 m². A 2 m² opening leaves 13 m² of wall finish. Toggle the model to see which area disappears.',
      '5 m දිග හා 3 m උස බිත්තිය 15 m² යි. 2 m² විවරයක් අඩු කළ විට ආලේපයට 13 m² ඉතිරි වේ. දසුන් දෙක සසඳන්න.',
    ),
    78: t(
      'If 12 L of damp sand settles to 10 L, the ratio is 1.2. For a settled equivalent of 20 L, the damp measure is 20 × 1.2 = 24 L.',
      'තෙත් වැලි 12 L සිට 10 L දක්වා අඩු වුවහොත් අනුපාතය 1.2 යි. 20 L ට සමාන තෙත් මිනුම 20 × 1.2 = 24 L යි.',
    ),
    79: t(
      'A rectangle 600 mm by 800 mm has a 1,000 mm diagonal. The diagonal checks the corner in plan. A plumb line checks a different property, the vertical face.',
      '600 mm හා 800 mm පැති ඇති සෘජුකෝණාස්‍රයක විකර්ණය 1,000 mm යි. විකර්ණයෙන් තිරස් මුල්ලත් ලඹයෙන් සිරස් මුහුණත් පරීක්ෂා වේ.',
    ),
    81: t(
      'The cuts can be unequal. For 36 mm stock with one recess 15 mm deep, the matching recess must be 36 − 15 = 21 mm for a flush crossing.',
      'කැපුම් අසමාන විය හැකිය. 36 mm දැවයක එක් කැපුම 15 mm නම් මතුපිට සම වීමට අනෙක් කැපුම 36 − 15 = 21 mm විය යුතුය.',
    ),
    10: t(
      'Your elbow bends while your upper arm stays connected to your forearm. The piston pin acts like that pivot. Compare the loose rod with the assembled joint, then explore the four strokes.',
      'වැලමිට නැමුණත් අතේ කොටස් වෙන් නොවේ. පිස්ටන් ඇණය එවැනි හැරවුම් ලක්ෂ්‍යයකි. වෙන් කළ දණ්ඩ හා සවි කළ සන්ධිය සසඳා පහර හතර බලන්න.',
    ),
    11: t(
      'On a traditional ignition system the points open to interrupt current in the coil. The changing magnetic field induces a high voltage. The spark jumps at the plug on the right. Modern systems often switch electronically.',
      'පැරණි ජ්වලන පද්ධතියේ තුඩු විවර වීමෙන් දඟර ධාරාව බිඳේ. වෙනස් වන චුම්බක ක්ෂේත්‍රයෙන් ඉහළ වෝල්ටීයතාවක් ප්‍රේරණය වේ. දකුණු පස පේනුවේ පුලිඟුව පනී. නව පද්ධතිවල බොහෝ විට ඉලෙක්ට්‍රොනික ස්විච භාවිත වේ.',
    ),
    12: t(
      'Think of a loose bicycle drive slipping under load. At the same test force, a looser belt deflects farther. The separate blue cap belongs to the cooling system.',
      'එකම පරීක්ෂණ බලයට ලිහිල් පටියක් වැඩිපුර නැමේ. වැඩි භාරයකදී එය ලිස්සිය හැකිය. වෙනම ඇති නිල් මූඩිය සිසිලන පද්ධතියට අයත්ය.',
    ),
    13: t(
      'Follow a drop of oil around the outside of a gear. A gap of 0.17 mm against a model limit of 0.15 mm is 0.02 mm over. A wider gap gives oil more space to leak back.',
      'දැති රෝදයක පිටතින් තෙල් බිඳුවක් ගමන් කරන අයුරු සිතන්න. 0.15 mm සීමාවට සාපේක්ෂව 0.17 mm යනු 0.02 mm වැඩිය. වැඩි ඉඩෙන් තෙල් ආපසු කාන්දු විය හැකිය.',
    ),
    14: t(
      'The red piston receives the push first. The blue one serves a second circuit. If a model travels 12 mm but returns 10 mm, 2 mm of travel remains.',
      'මුලින්ම තල්ලුව ලැබෙන්නේ රතු පිස්ටනයටයි. නිල් පිස්ටනය දෙවන පරිපථයට අයත්ය. 12 mm ගමන් කර 10 mm ආපසු ආ විට තවත් 2 mm ඉතිරියි.',
    ),
    15: t(
      'Imagine pressing the horn button. The coil becomes an electromagnet, closing a second switch. In this model a lamp stands in for the horn. Watch what happens when the coil is released.',
      'නළා බොත්තම එබූ විට දඟරය විද්‍යුත් චුම්බකයක් වී දෙවන ස්විචය වසයි. ආකෘතියේ නළාව වෙනුවට ලාම්පුවක් ඇත. දඟරය අක්‍රිය කළ විට සිදු වන දෙය බලන්න.',
    ),
    72: t(
      'A continuous ring records contact all the way round. A gap in the mark suggests a place to inspect. The separate clearance measurement checks space in the operating mechanism.',
      'අඛණ්ඩ වළල්ලෙන් වටය පුරා ස්පර්ශය පෙන්වයි. වළල්ලේ බිඳීමක් පරීක්ෂා කළ යුතු ස්ථානයක් පෙන්වයි. පරතරය මැනීමෙන් ක්‍රියාකාරී යාන්ත්‍රණයේ ඉඩ පරීක්ෂා කරයි.',
    ),
    73: t(
      'A door is easier to open at the handle than near the hinge. A 40 N perpendicular force 0.3 m from a pivot produces 12 N·m. Double the distance and the torque doubles.',
      'සරනේරුව අසලට වඩා මිට ළඟින් දොරක් ඇරීම පහසුය. හැරවුම් ලක්ෂ්‍යයෙන් 0.3 m දුරින් 40 N ලම්බ බලයක් 12 N·m ලබා දෙයි. දුර දෙගුණ කළ විට ව්‍යාවර්තයත් දෙගුණ වේ.',
    ),
    80: t(
      'Keep a separate record for each gap. If a plug reads 0.90 mm and the model’s upper limit is 0.82 mm, the excess is 0.08 mm. This tells you nothing about the breaker gap.',
      'පරතර දෙක වෙන වෙනම ලියන්න. පේනුව 0.90 mm හා උපරිම සීමාව 0.82 mm නම් 0.08 mm වැඩියි. එයින් තුඩු පරතරය දැනගත නොහැකිය.',
    ),
  };
  return examples[item.id];
}
