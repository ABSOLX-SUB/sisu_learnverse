import { missions } from './course.js';
import { dial, place, tool } from './workshop.js';

// Exercise models. Voltages are in V, current in A and capacitance in µF.
export const diodePairs = ['XY', 'YX'];
export const probes = ['12', '13', '21', '23', '31', '32'];
export const drops = [null, null, 0.64, 0.67, null, null];
export const bridgePeak = 6 * Math.SQRT2 - 2 * 0.7;
export const ripple = (cap) => 0.05 / (100 * cap * 1e-6);
export const regulated = (vin) => Math.min(9, Math.max(0, vin - 2));
export const ledCurrent = (5 - 2 - 0.2) / 330;
export const threshold = 5.6;
export const gain = (rf) => -rf / 10;
export const limit = 1; // peak swing in the common-emitter exercise
export const clip = (v) => Math.max(-limit, Math.min(limit, v));

const plans = {
  43: [
    'ඩයෝඩයක ඉදිරි දිශාවේ ප්‍රතිරෝධය අඩුය. ප්‍රතිරෝධ මිනුමේදී ධන පරීක්ෂක තුඩ වර්ණයෙන් පමණක් හඳුනාගත නොහැක.',
    'The band on our reference diode marks the cathode. First establish which probe is positive on this meter range. / ආදර්ශ ඩයෝඩයේ පටියෙන් කැතෝඩය දක්වයි. මුලින්ම මෙම පරාසයේ ධන තුඩ හඳුනාගන්න.',
    tool(
      'The reference diode conducts with black on the anode and red on the band. Which probe is positive on this range? / කළු තුඩ ඇනෝඩයටත් රතු තුඩ පටියටත් තැබූ විට ධාරාව ගලයි. මෙම පරාසයේ ධන තුඩ කුමක්ද?',
      'Black / කළු|Red / රතු|Both / දෙකම',
      'The positive probe is on the anode during conduction. / සන්නයනයේදී ධන තුඩ ඇනෝඩය මතයි.',
      'Black touches the anode in the conducting direction. This analogue meter uses black as positive on this range. Other meters can differ. / සන්නයනයේදී කළු තුඩ ඇනෝඩය මතයි. මෙම ප්‍රතිසම මීටරයේ මේ පරාසයේ කළු තුඩ ධන වේ. වෙනත් මීටරවල මෙය වෙනස් විය හැක.',
    ),
    {
      ...place(
        'Test the unknown diode both ways. XY means black on X and red on Y. / නොදන්නා ඩයෝඩය දෙපසටම මනින්න. XY යනු කළු තුඩ X මතත් රතු තුඩ Y මතත් තැබීමයි.',
        2,
        'Select each probe order once. / එක් එක් අනුපිළිවෙළ වරක් තෝරන්න.',
        'Swapping probes lets you compare both directions on the same range. / තුඩු මාරු කිරීමෙන් එකම පරාසයේ දිශා දෙක සසඳන්න පුළුවන්.',
      ),
      pads: diodePairs,
    },
    tool(
      'Read the two results. Which end is the anode? / මිනුම් දෙක අනුව ඇනෝඩය කුමන කෙළවරද?',
      'X|Y|Neither / දෙකම නොවේ',
      'Find the lower resistance. / අඩු ප්‍රතිරෝධය සොයන්න.',
      'XY gives low resistance with the positive black probe on X. That makes X the anode and Y the cathode. / XY හි ධන කළු තුඩ X මත තිබියදී ප්‍රතිරෝධය අඩුයි. එබැවින් X ඇනෝඩයත් Y කැතෝඩයත් වේ.',
    ),
    tool(
      'An LED reads high both ways. What can you conclude? / LED එකක් දෙපසටම ඉහළ ප්‍රතිරෝධයක් දක්වයි. නිගමනය කුමක්ද?',
      'More evidence needed / තව දත්ත අවශ්‍යයි|Definitely broken / අනිවාර්යයෙන් කැඩී ඇත|Definitely shorted / අනිවාර්යයෙන් ලුහුවත් වී ඇත',
      'Consider the meter’s test voltage. / මීටරයේ පරීක්ෂණ වෝල්ටීයතාව සලකන්න.',
      'The meter may supply too little voltage for this LED to conduct. Two high readings alone cannot confirm a fault. / LED එක සන්නයනය කිරීමට මීටරයේ වෝල්ටීයතාව ප්‍රමාණවත් නොවිය හැක. ඉහළ කියවීම් දෙකකින් පමණක් දෝෂයක් තහවුරු කළ නොහැක.',
    ),
  ],
  44: [
    'සේතු සෘජුකාරකය අර්ධ චක්‍ර දෙකේම භාර ධාරාව එක දිශාවකට යවයි. ධාරිත්‍රකය උපරිම අතරදී භාරයට ආරෝපණය සපයයි.',
    'A reservoir capacitor charges near each peak. A heavier load drains it faster, increasing ripple. / උපරිම අසලදී ධාරිත්‍රකය ආරෝපණය වේ. වැඩි භාර ධාරාවකින් එය ඉක්මනින් විසර්ජනය වී රැලිති වැඩි වේ.',
    tool(
      'A full bridge has four diodes. How many carry load current at once in each conducting half-cycle? / සේතු සෘජුකාරකයේ ඩයෝඩ හතරකි. එක් අර්ධ චක්‍රයක සන්නයනයේදී එකවර භාර ධාරාව ගෙන යන්නේ කීයක්ද?',
      '2|1|4',
      'Count the outgoing and return paths. / යන හා එන මාර්ග ගණන් කරන්න.',
      'One diode takes current to the load and another returns it. The opposite pair conducts on the next half-cycle. / එක් ඩයෝඩයක් භාරයට ධාරාව ගෙන යයි. තවත් එකකින් එය ආපසු එයි. ඊළඟ අර්ධ චක්‍රයේ අනෙක් යුගලය සන්නයනය කරයි.',
    ),
    dial(
      'Find the peak repetition frequency after full-wave rectification of 50 Hz. / 50 Hz පූර්ණ තරංග සෘජුකරණයෙන් පසු උපරිම ඇතිවන සංඛ්‍යාතය සොයන්න.',
      25,
      200,
      25,
      100,
      'Hz',
      'Count the peaks in one input cycle. / එක් ආදාන චක්‍රයකට ලැබෙන උපරිම ගණින්න.',
      'Both half-cycles produce a peak. Two peaks per cycle × 50 cycles per second gives 100 Hz. / එක් එක් අර්ධ චක්‍රයෙන් උපරිමයක් ලැබේ. තත්පරයකට 2 × 50 = 100 Hz වේ.',
    ),
    dial(
      'Estimate the peak for 6 V RMS with two 0.7 V diode drops. Round to 0.1 V. / 6 V RMS සඳහා 0.7 V බැගින් ඩයෝඩ දෙකක පහත වැටීම් සහිත උපරිමය දශමස්ථාන එකකට සොයන්න.',
      5,
      9,
      0.1,
      7.1,
      'V',
      'Multiply RMS by √2 before subtracting the drops. / පහත වැටීම් අඩු කිරීමට පෙර RMS අගය √2 න් ගුණ කරන්න.',
      'The AC peak is 6 × √2 ≈ 8.49 V. Subtract 1.4 V for the conducting pair to get about 7.1 V. / AC උපරිමය 6 × √2 ≈ 8.49 V යි. යුගලයට 1.4 V අඩු කළ විට ආසන්නව 7.1 V ලැබේ.',
    ),
    dial(
      'Tune the capacitor for 0.50 V peak-to-peak ripple at 50 mA and 100 Hz. / 50 mA හා 100 Hz දී ශිඛර අතර රැලිති 0.50 V කිරීමට ධාරිතාව සකසන්න.',
      200,
      2000,
      100,
      1000,
      'µF',
      'Larger capacitance reduces ripple. Watch the trace. / ධාරිතාව වැඩි කළ විට රැලිති අඩු වේ. තරංගය බලන්න.',
      'Using ΔV ≈ I ÷ (fC), C ≈ 0.05 ÷ (100 × 0.50) = 0.001 F = 1000 µF. More stored charge keeps the voltage steadier. / ΔV ≈ I ÷ (fC) අනුව C ≈ 0.05 ÷ (100 × 0.50) = 0.001 F = 1000 µF. වැඩි ආරෝපණයක් ගබඩා වීමෙන් වෝල්ටීයතාව වඩා ස්ථාවර වේ.',
    ),
  ],
  45: [
    'රේඛීය යාමකයට ප්‍රතිදානය ස්ථාවරව තබා ගැනීමට ප්‍රමාණවත් අමතර ආදාන වෝල්ටීයතාවක් අවශ්‍යයි. අතිරික්ත බලය තාපය බවට පත් වේ.',
    'The simulation uses a fixed 2 V headroom for the 9 V regulator. Real devices vary with load and temperature. / මෙම 9 V යාමක ආකෘතියට අමතර 2 V අවශ්‍යයි. සැබෑ උපකරණවල මෙය භාරය හා උෂ්ණත්වය සමඟ වෙනස් වේ.',
    tool(
      'Read the output of the 7809 model at 12 V input. / 12 V ආදානයේදී 7809 ආකෘතියේ ප්‍රතිදානය කියවන්න.',
      '9 V|12 V|3 V',
      'Read OUT on the display. / තිරයේ OUT කියවන්න.',
      'The regulator holds 9 V at the output. The 3 V difference appears across the regulator. / යාමකය ප්‍රතිදානය 9 V හි තබයි. ඉතිරි 3 V යාමකය හරහා පවතී.',
    ),
    dial(
      'Find the lowest input that holds 9 V with 2 V headroom. / අමතර 2 V අවශ්‍ය විට 9 V පවත්වා ගන්නා අවම ආදානය සොයන්න.',
      8,
      14,
      0.5,
      11,
      'V',
      'Raise the input until OUT first reaches 9 V. / OUT මුලින්ම 9 V වන තෙක් ආදානය වැඩි කරන්න.',
      '9 V + 2 V = 11 V. Below 11 V this model drops out of regulation. Higher inputs also work but exceed the minimum. / 9 V + 2 V = 11 V යි. 11 V ට අඩුවෙන් යාමනය නැති වේ. වැඩි අගයන් අවම අගය ඉක්මවයි.',
    ),
    dial(
      'Estimate heat loss at 12 V in, 9 V out and 50 mA. Ignore ground current. / ආදානය 12 V, ප්‍රතිදානය 9 V හා ධාරාව 50 mA නම් තාප හානිය සොයන්න. භූ ධාරාව නොසලකන්න.',
      0,
      0.5,
      0.01,
      0.15,
      'W',
      'Multiply the voltage difference by current in amperes. / වෝල්ටීයතා වෙනස ඇම්පියර්වලින් දුන් ධාරාවෙන් ගුණ කරන්න.',
      'The regulator drops 3 V at 0.05 A. Its dissipation is 3 × 0.05 = 0.15 W. / යාමකයේ 0.05 A දී 3 V පහත වැටේ. තාප හානිය 3 × 0.05 = 0.15 W යි.',
    ),
    tool(
      'Input averages 12 V but dips to 10.5 V. What happens at the dip? / සාමාන්‍ය ආදානය 12 V වුවත් අවමය 10.5 V වේ. එවිට කුමක් සිදු වේද?',
      'Output dips to 8.5 V / ප්‍රතිදානය 8.5 V ට බසී|Output stays at 9 V / ප්‍රතිදානය 9 V ම පවතී|Output rises to 12 V / ප්‍රතිදානය 12 V ට නගී',
      'Check the lowest input. / අවම ආදානය බලන්න.',
      'At the trough only 10.5 − 2 = 8.5 V is available. A high average can hide brief dips below 11 V. / අවමයේදී ලැබෙන්නේ 10.5 − 2 = 8.5 V පමණි. සාමාන්‍ය අගයෙන් 11 V ට අඩු වීම නොපෙනිය හැක.',
    ),
  ],
  46: [
    'ද්විධ්‍රැව ට්‍රාන්සිස්ටරයේ සන්ධි දෙකටම පොදු අග්‍රය පාදමයි. සන්නයනය ඇති වන ධ්‍රැවීයතාවෙන් NPN හෝ PNP වර්ගය හඳුනාගත හැක.',
    'The digital tester uses red as positive. A reading of OL means no forward conduction detected here. / මෙම ඩිජිටල් මීටරයේ රතු තුඩ ධන වේ. OL යනු මෙහි ඉදිරි සන්නයනයක් හඳුනා නොගත් බවයි.',
    {
      ...place(
        'Test all six directions. For 21 the positive red probe touches lead 2 and black touches lead 1. / දිශා හයම මනින්න. 21 යනු ධන රතු තුඩ 2 මතත් කළු තුඩ 1 මතත් තැබීමයි.',
        6,
        'Tap the untested numbers. / නොමැනූ අංක තෝරන්න.',
        'Each pair has two possible polarities. Three pairs give six readings. / යුගලයකට ධ්‍රැවීයතා දෙකකි. යුගල තුනකට කියවීම් හයකි.',
      ),
      pads: probes,
    },
    tool(
      'Which lead is common to both forward readings? / ඉදිරි කියවීම් දෙකටම පොදු අග්‍රය කුමක්ද?',
      '2|1|3',
      'Find the two numbers with voltage readings. / වෝල්ටීයතා ලැබුණු අංක දෙක බලන්න.',
      '21 reads 0.64 V and 23 reads 0.67 V. Both conduct with red on lead 2, so 2 is the base. / 21 දී 0.64 V හා 23 දී 0.67 V ලැබේ. දෙකේම රතු තුඩ 2 මත බැවින් පාදම 2 යි.',
    ),
    tool(
      'Positive red on the base gives both forward readings. Which type fits? / පාදම මත ධන රතු තුඩ තැබූ විට ඉදිරි කියවීම් දෙකම ලැබේ. වර්ගය කුමක්ද?',
      'NPN|PNP|LED',
      'The base is positive relative to both other leads. / අනෙක් අග්‍ර දෙකට සාපේක්ෂව පාදම ධනයි.',
      'A positive base forward biases both junctions in these separate tests on an NPN transistor. A PNP would require the opposite polarity. / NPN එකක වෙන් වෙන්ව කළ මිනුම්වලදී ධන පාදමෙන් සන්ධි දෙකම ඉදිරියට නැඹුරු වේ. PNP සඳහා විරුද්ධ ධ්‍රැවීයතාව අවශ්‍යයි.',
    ),
    tool(
      'How can you reliably distinguish collector and emitter? / සංග්‍රාහකය හා විමෝචකය විශ්වාසයෙන් වෙන් කරන්නේ කෙසේද?',
      'Match the package diagram / ආවරණයේ අග්‍ර සටහන සසඳන්න|Pick the larger reading / වැඩි අගය තෝරන්න|Assume pin 1 / පළමු අග්‍රය යැයි සිතන්න',
      'Check the exact part and viewing side. / අදාළ කොටස හා බලන පැත්ත තහවුරු කරන්න.',
      'The two drops are similar and vary by device. The exact part diagram and viewing side identify the remaining leads. / සන්ධි වෝල්ටීයතා දෙක සමානයි. උපකරණයෙන් උපකරණයට වෙනස් වේ. නිවැරදි අග්‍ර සටහන හා බලන පැත්ත අනුව ඉතිරි අග්‍ර හඳුනාගන්න.',
    ),
  ],
  47: [
    'කුඩා පාදම ධාරාවක් මඟින් වැඩි සංග්‍රාහක ධාරාවක් පාලනය කරයි. සංතෘප්තියේදී සංග්‍රාහකය හා විමෝචකය අතර වෝල්ටීයතාව අඩුයි.',
    'This virtual switch includes a 4.7 kΩ base resistor and a 330 Ω LED resistor. Compare the light with the collector voltage. / ආකෘතියේ පාදමට 4.7 kΩ හා LED එකට 330 Ω ප්‍රතිරෝධ ඇත. ආලෝකය හා සංග්‍රාහක වෝල්ටීයතාව සසඳන්න.',
    dial(
      'Switch the base drive from low to high to light the LED. / LED එක දැල්වීමට පාදම ආදානය පහළ සිට ඉහළට මාරු කරන්න.',
      0,
      5,
      5,
      5,
      'V',
      'Choose the other input level. / අනෙක් ආදාන මට්ටම තෝරන්න.',
      'The 5 V signal drives a small current through the base resistor. The transistor then conducts and lights the LED. / 5 V සංඥාවෙන් පාදම ප්‍රතිරෝධය හරහා කුඩා ධාරාවක් ගලයි. එවිට ට්‍රාන්සිස්ටරය සන්නයනය වී LED එක දැල්වේ.',
    ),
    dial(
      'Find the voltage across 330 Ω. The LED drops 2.0 V and the transistor drops 0.2 V. / LED එකේ 2.0 V හා ට්‍රාන්සිස්ටරයේ 0.2 V පහත වැටේ. 330 Ω හරහා වෝල්ටීයතාව සොයන්න.',
      0,
      5,
      0.1,
      2.8,
      'V',
      'Subtract both drops from 5 V. / 5 V න් පහත වැටීම් දෙකම අඩු කරන්න.',
      'The three series drops add up to 5 V. The resistor takes 5 − 2.0 − 0.2 = 2.8 V. / ශ්‍රේණියේ මුළු වෝල්ටීයතාව 5 V යි. ප්‍රතිරෝධයට 5 − 2.0 − 0.2 = 2.8 V ලැබේ.',
    ),
    dial(
      'Estimate LED current for 2.8 V across 330 Ω. Round to 0.1 mA. / 330 Ω හරහා 2.8 V නම් LED ධාරාව ආසන්න 0.1 mA ට සොයන්න.',
      0,
      15,
      0.1,
      Number((ledCurrent * 1000).toFixed(1)),
      'mA',
      'Use I = V ÷ R and convert to mA. / I = V ÷ R යොදා mA වලට හරවන්න.',
      '2.8 ÷ 330 ≈ 0.00848 A, or 8.5 mA. The LED and resistor carry the same series current. / 2.8 ÷ 330 ≈ 0.00848 A හෙවත් 8.5 mA යි. ශ්‍රේණිගත LED හා ප්‍රතිරෝධයේ ධාරාව සමානයි.',
    ),
    tool(
      'Why is the collector voltage low while the LED shines? / LED එක දැල්වෙන විට සංග්‍රාහක වෝල්ටීයතාව අඩු ඇයි?',
      'Transistor is saturated / ට්‍රාන්සිස්ටරය සංතෘප්තයි|Base current is zero / පාදම ධාරාව ශුන්‍යයි|LED path is open / LED පථය විවෘතයි',
      'Compare the collector with the grounded emitter. / සංග්‍රාහකය භූගත විමෝචකය සමඟ සසඳන්න.',
      'In saturation the collector is only 0.2 V above the emitter in this model. Most of the supply voltage appears across the LED and resistor. / මෙම ආකෘතියේ සංතෘප්තියේදී සංග්‍රාහකය විමෝචකයට වඩා 0.2 V ක් ඉහළයි. ඉතිරි වෝල්ටීයතාව LED හා ප්‍රතිරෝධය හරහා පවතී.',
    ),
  ],
  48: [
    'නිවැරදි නැඹුරුවෙන් සංඥාවට දෙපසටම වෙනස් වීමට ඉඩ ලැබේ. සංග්‍රාහක ධාරාව වැඩි වූ විට එහි වෝල්ටීයතාව අඩු වන නිසා සංඥාව පෙරළේ.',
    'The scope centres each trace on its own resting level. Compare the peak-to-peak readings in the same unit. / තිරයේ එක් එක් තරංගය එහි නිශ්චල මට්ටම වටා දක්වයි. ශිඛර අතර අගයන් එකම ඒකකයෙන් සසඳන්න.',
    dial(
      'Find gain magnitude for 20 mVpp input and 0.80 Vpp output. / ආදානය 20 mVpp හා ප්‍රතිදානය 0.80 Vpp නම් ලාභයේ විශාලත්වය සොයන්න.',
      0,
      80,
      5,
      40,
      'V/V',
      'Convert 0.80 V to mV. / 0.80 V අගය mV වලට හරවන්න.',
      '0.80 V is 800 mV. Divide output by input to get 800 ÷ 20 = 40. / 0.80 V යනු 800 mV යි. ප්‍රතිදානය ආදානයෙන් බෙදූ විට 800 ÷ 20 = 40 යි.',
    ),
    tool(
      'The output falls when the input rises. What is the signed gain? / ආදානය ඉහළ යද්දී ප්‍රතිදානය පහළ යයි. ලකුණ සහිත ලාභය කීයද?',
      '−40|+40|−0.025',
      'Compare the peaks and troughs. / උපරිම හා අවම සසඳන්න.',
      'Inversion adds a minus sign. More collector current increases the resistor drop and lowers the collector voltage, giving gain −40. / පෙරළීම නිසා ඍණ ලකුණ ලැබේ. ධාරාව වැඩි වන විට ප්‍රතිරෝධයේ පහත වැටීම වැඩි වී සංග්‍රාහක වෝල්ටීයතාව අඩු වේ. ලාභය −40 යි.',
    ),
    tool(
      'At 80 mVpp input the output has flat peaks. What happened? / 80 mVpp ආදානයේදී ප්‍රතිදාන ශිඛර පැතලි වේ. සිදු වූයේ කුමක්ද?',
      'Clipping / ශිඛර කැපීම|Frequency doubled / සංඛ්‍යාතය දෙගුණ විය|Gain became zero / ලාභය ශුන්‍ය විය',
      'The model can swing only ±1 V around the bias point. / නැඹුරු ලක්ෂ්‍යය වටා වෙනස ±1 V ට සීමා වේ.',
      'A gain of 40 would require 3.2 Vpp. This model can deliver only 2 Vpp, so both ends of the wave flatten. / 40 ක ලාභයකට 3.2 Vpp අවශ්‍යයි. මෙහි දිය හැක්කේ 2 Vpp පමණක් නිසා දෙපස ශිඛර කැපේ.',
    ),
    {
      ...dial(
        'Reduce the input until the output is a clean 1.20 Vpp sine. / පිරිසිදු 1.20 Vpp සයින් තරංගයක් ලැබෙන තෙක් ආදානය අඩු කරන්න.',
        5,
        80,
        5,
        30,
        'mVpp',
        'Divide 1200 mV by the gain magnitude. / 1200 mV අගය ලාභයේ විශාලත්වයෙන් බෙදන්න.',
        '1200 ÷ 40 = 30 mVpp. This keeps the output peaks at ±0.60 V, inside the available swing. / 1200 ÷ 40 = 30 mVpp යි. ප්‍රතිදාන ශිඛර ±0.60 V තුළ පවතින නිසා කැපීමක් නැත.',
      ),
      start: 80,
    },
  ],
  49: [
    'සංසන්දකයේ ධන ආදානය ඍණ ආදානය ඉක්මවන විට ප්‍රතිදානය ඉහළ යයි. මෙහි ආලෝකය අඩු වන විට LDR ප්‍රතිරෝධය හා සංවේදක වෝල්ටීයතාව වැඩි වේ.',
    'The LDR is the lower arm of the divider. The sensor feeds + and the 5.6 V reference feeds −. / LDR එක විභාජකයේ පහළ කොටසේය. සංවේදකය + වෙතත් 5.6 V යොමුව − වෙතත් යොදා ඇත.',
    tool(
      'In bright light the sensor reads 4.9 V. Predict the comparator output. / දීප්තිමත් ආලෝකයේ සංවේදකය 4.9 V පෙන්වයි. ප්‍රතිදානය කුමක්ද?',
      'Low / පහළ|High / ඉහළ|Both / දෙකම',
      'Compare the + and − inputs. / + හා − ආදාන සසඳන්න.',
      '4.9 V is below the 5.6 V reference, so the output is low and the indicator stays off. / 4.9 V යනු යොමු අගය 5.6 V ට අඩු නිසා ප්‍රතිදානය පහළයි. පහන නොදැල්වේ.',
    ),
    tool(
      'Shade raises the reading to 6.1 V. What does the indicator do? / සෙවණේදී කියවීම 6.1 V දක්වා නගී. දර්ශකයට කුමක් වේද?',
      'Lights up / දැල්වේ|Stays off / නිවී පවතී|Always flickers / නිතර නිවී දැල්වේ',
      'The sensor is on the positive input. / සංවේදකය ධන ආදානයට යොදා ඇත.',
      '6.1 V is above 5.6 V. The comparator output goes high and the buffered LED lights. / 6.1 V යනු 5.6 V ට වැඩියි. ප්‍රතිදානය ඉහළ ගොස් LED එක දැල්වේ.',
    ),
    dial(
      'Raise the sensor in 0.1 V steps. Stop at the first reading strictly above the reference. / සංවේදකය 0.1 V බැගින් ඉහළ දමන්න. යොමුව ඉක්මවන පළමු අගයේ නවත්වන්න.',
      4.9,
      6.1,
      0.1,
      5.7,
      'V',
      'At equality this simulation marks the boundary. / අගයන් සමාන විට මෙම ආකෘතිය සීමාව පෙන්වයි.',
      '5.6 V is the boundary. One 0.1 V step higher gives 5.7 V, the first reading above it. / 5.6 V සීමාවයි. ඊට 0.1 V එකතු කළ විට සීමාව ඉක්මවන පළමු අගය 5.7 V ලැබේ.',
    ),
    tool(
      'Why might the light flicker near the threshold? / සීමාව අසලදී පහන නිවී දැල්විය හැක්කේ ඇයි?',
      'Repeated crossings / සීමාව නැවත නැවත පසු කරයි|Constant darkness / නියත අඳුර|Fixed high input / නියත ඉහළ ආදානය',
      'Compare 5.5 V and 5.7 V with 5.6 V. / 5.5 V හා 5.7 V අගයන් 5.6 V සමඟ සසඳන්න.',
      'Small fluctuations can cross 5.6 V repeatedly. Separate switch-on and switch-off thresholds can reduce flicker. / කුඩා වෙනස්කම් නිසා 5.6 V සීමාව නැවත නැවත පසු වේ. දැල්වීමට හා නිවීමට වෙනම සීමා යෙදීමෙන් මෙය අඩු කළ හැක.',
    ),
  ],
  50: [
    'ඍණ ප්‍රතිපෝෂණයෙන් රේඛීය ක්‍රියාවේදී අපවර්තක ආදානය යොමු වෝල්ටීයතාවට ආසන්නව පවතී. ප්‍රතිරෝධ අනුපාතයෙන් ලාභය ලැබේ.',
    'Rin is the input resistor. Rf returns part of the output to the inverting input. The ideal gain is −Rf ÷ Rin. / Rin ආදාන ප්‍රතිරෝධයයි. Rf මඟින් ප්‍රතිදානයෙන් කොටසක් අපවර්තක ආදානයට යවයි. පරිපූර්ණ ලාභය −Rf ÷ Rin යි.',
    tool(
      'Which op-amp input receives feedback through Rf for this inverting amplifier? / මෙම අපවර්තක වර්ධකයේ Rf හරහා ප්‍රතිපෝෂණය ලැබෙන්නේ කුමන ආදානයටද?',
      'Inverting (−) / අපවර්තක (−)|Non-inverting (+) / අනපවර්තක (+)|Neither / දෙකම නොවේ',
      'Trace the path from OUT back to the triangle. / OUT සිට ත්‍රිකෝණයට එන මාර්ගය බලන්න.',
      'Returning output to the − input produces negative feedback. The + input is the zero reference in this model. / ප්‍රතිදානය − ආදානයට යැවීමෙන් ඍණ ප්‍රතිපෝෂණය ලැබේ. මෙහි + ආදානය ශුන්‍ය යොමුවයි.',
    ),
    dial(
      'Set Rf for gain −10 with Rin fixed at 10 kΩ. / Rin අගය 10 kΩ දී −10 ලාභයක් සඳහා Rf සකසන්න.',
      10,
      150,
      10,
      100,
      'kΩ',
      'Use gain = −Rf ÷ Rin. / ලාභය = −Rf ÷ Rin යොදන්න.',
      'The feedback resistor must be ten times the input resistor. 10 × 10 kΩ = 100 kΩ. / ප්‍රතිපෝෂණ ප්‍රතිරෝධය ආදාන ප්‍රතිරෝධය මෙන් දස ගුණයක් විය යුතුයි. 10 × 10 kΩ = 100 kΩ.',
    ),
    dial(
      'Find output peak-to-peak voltage for 20 mVpp input and gain −10. / 20 mVpp ආදානයක් හා −10 ලාභයක් සඳහා ප්‍රතිදානයේ ශිඛර අතර වෝල්ටීයතාව සොයන්න.',
      0,
      400,
      10,
      200,
      'mVpp',
      'Use gain magnitude for peak-to-peak voltage. / ශිඛර අතර අගය සඳහා ලාභයේ විශාලත්වය යොදන්න.',
      '20 × 10 = 200 mVpp. The minus sign indicates inversion. Peak-to-peak size is positive. / 20 × 10 = 200 mVpp යි. ඍණ ලකුණ පෙරළීම දක්වයි. ශිඛර අතර අගය ධනයි.',
    ),
    tool(
      'Replace Rf with 47 kΩ. Rin stays at 10 kΩ. What is the new gain? / Rf අගය 47 kΩ කරන්න. Rin අගය 10 kΩ ම වේ. නව ලාභය කීයද?',
      '−4.7|+4.7|−47',
      'Divide the new Rf by Rin and apply the sign. / නව Rf අගය Rin න් බෙදා ලකුණ යොදන්න.',
      '−47 ÷ 10 = −4.7. The same 20 mVpp input now gives an inverted 94 mVpp output. / −47 ÷ 10 = −4.7 යි. එම 20 mVpp ආදානයට දැන් පෙරළුණු 94 mVpp ප්‍රතිදානයක් ලැබේ.',
    ),
  ],
};
export const analogueJobs = missions
  .filter((m) => m.zone === 7)
  .map((m) => {
    const [theorySi, example, ...actions] = plans[m.id];
    return { ...m, actions, theorySi, example };
  });
