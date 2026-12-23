import { ictUnits } from './guide.js';
import { workshopJobs, workshopTools } from './workshop-tools.js';

export const bank = {
  shopSupply: {
    check: [
      'What does a payment gateway relay?~ගෙවීම් ද්වාරයක් හුවමාරු කරන්නේ කුමක්ද?',
      'Payment requests and responses~ගෙවීම් ඉල්ලීම් හා ප්‍රතිචාර',
      'Book parcels~පොත් පාර්සල්',
      'Warehouse shelves~ගබඩා රාක්ක',
      'The gateway carries the request to the payment service and returns the result to the shop.~ද්වාරය ගෙවීම් සේවාවට ඉල්ලීම යවා ප්‍රතිඵලය වෙළෙඳසැලට ලබා දෙයි.',
    ],
    questions: [
      [
        'The shop sells online and at a counter. Which model fits?~කවුන්ටරයෙන් හා අන්තර්ජාලයෙන් විකිණෙන පොත්හලේ ආකෘතිය කුමක්ද?',
        'Clicks and bricks~මාර්ගගත හා භෞතික දෙකම',
        'Online only~මාර්ගගත පමණි',
        'Physical only~භෞතික පමණි',
        'Both channels take orders from customers.~මාර්ග දෙකෙන්ම පාරිභෝගික ඇණවුම් ලැබේ.',
      ],
      [
        'The shop invites suppliers to bid for one order. Who competes in this reverse auction?~එක් ඇණවුමකට මිල ඉදිරිපත් කරන ලෙස පොත්හල ඉල්ලයි. මේ ප්‍රතිවෙන්දේසියේ තරග කරන්නේ කවුද?',
        'Suppliers~සැපයුම්කරුවන්',
        'Buyers~ගැනුම්කරුවන්',
        'Readers~පාඨකයන්',
        'One buyer publishes a need and several sellers offer terms.~එක් ගැනුම්කරුවකුගේ අවශ්‍යතාවට විකුණුම්කරුවන් කිහිපදෙනෙක් මිල ඉදිරිපත් කරති.',
      ],
      [
        '50 books cost Rs 90 each. Delivery costs Rs 900 once. What is the total?~පොත් 50 ක එකක මිල රු. 90 යි. බෙදාහැරීමට එක්වරක් රු. 900 යි. මුළු වියදම කීයද?',
        'Rs 5,400',
        'Rs 4,500',
        'Rs 49,500',
        '50 × 90 + 900 = 5,400. Add delivery once per order.~50 × 90 + 900 = 5,400 යි. ඇණවුමට ගාස්තුව එක් වරක් එකතු කරන්න.',
      ],
      [
        'The store has 36 books and ships 9. How many remain?~ගබඩාවේ පොත් 36 කින් 9 ක් යැවූ විට ඉතිරි ගණන කීයද?',
        '27',
        '45',
        '9',
        'The stock record falls by the quantity shipped. 36 − 9 = 27.~යැවූ ගණන තොගයෙන් අඩු වේ. 36 − 9 = 27 යි.',
      ],
      [
        'What connects a dispatch record to the correct order?~යැවීමේ සටහන නිවැරදි ඇණවුමට සම්බන්ධ කරන්නේ කුමක්ද?',
        'Unique order ID~අනන්‍ය ඇණවුම් අංකය',
        'Cover colour~කවරයේ පාට',
        'Unit price~ඒකක මිල',
        'Many books share a price or colour. The order ID identifies this transaction.~පොත් රැසකට එකම මිල හෝ වර්ණය තිබිය හැකියි. ඇණවුම් අංකයෙන් ගනුදෙනුව හඳුනාගත හැකියි.',
      ],
    ],
  },
  shopTrade: {
    check: [
      'Two students trade a used book through a company’s app. The company only introduces them. Classify the sale.~සමාගමක යෙදුමකින් හඳුනාගත් සිසුන් දෙදෙනකු අතර පැරණි පොතක් විකිණෙයි. ගනුදෙනුවේ වර්ගය කුමක්ද?',
      'C2C',
      'B2C',
      'B2B',
      'The students are the seller and buyer. The app is an intermediary.~විකුණුම්කරු හා ගැනුම්කරු සිසුන්ය. යෙදුම අතරමැදියෙකි.',
    ],
    questions: [
      [
        'A paper mill supplies a printing company online. Which model applies?~කඩදාසි කම්හලක් මුද්‍රණ සමාගමකට මාර්ගගතව කඩදාසි සපයයි. වර්ගය කුමක්ද?',
        'B2B',
        'B2C',
        'C2C',
        'Both parties trade as businesses.~පාර්ශ්ව දෙකම ව්‍යාපාර ලෙස ක්‍රියා කරයි.',
      ],
      [
        'A publisher sells an e-book directly to a reader. What is this?~ප්‍රකාශකයකු පාඨකයකුට සෘජුව විද්‍යුත් පොතක් විකුණයි. වර්ගය කුමක්ද?',
        'B2C',
        'C2B',
        'B2B',
        'The publisher is a business and the reader buys for personal use.~ප්‍රකාශකයා ව්‍යාපාරයකි. පාඨකයා පෞද්ගලික භාවිතයට පොත මිලදී ගනී.',
      ],
      [
        'An individual sells a photo licence to a publisher. Which code starts with the seller?~පුද්ගලයකු තම ඡායාරූපයක් භාවිත කිරීමේ අයිතිය ප්‍රකාශකයකුට විකුණයි. විකුණුම්කරුගෙන් ඇරඹෙන කේතය කුමක්ද?',
        'C2B',
        'B2C',
        'C2C',
        'The individual provides the photo and the business buys the licence.~පුද්ගලයා රූපය සපයයි. ව්‍යාපාරය භාවිත අයිතිය මිලදී ගනී.',
      ],
      [
        'Which is an internal e-business task?~ව්‍යාපාරය තුළ සිදුවන ඊ ව්‍යාපාර කාර්යය කුමක්ද?',
        'Updating stock records~තොග වාර්තා යාවත්කාලීන කිරීම',
        'A reader buying online~පාඨකයකු මාර්ගගතව මිලදී ගැනීම',
        'A sale between friends~මිතුරන් අතර විකිණීමක්',
        'E-business includes internal digital operations such as managing stock.~තොග පාලනය වැනි අභ්‍යන්තර අංකිත ක්‍රියා ද ඊ ව්‍යාපාරයට අයත් වේ.',
      ],
      [
        'A shop buys one book from another shop online. Does the small quantity change B2B?~පොත්හලක් වෙනත් පොත්හලකින් මාර්ගගතව එක් පොතක් ගනී. කුඩා ප්‍රමාණය නිසා B2B වෙනස් වේද?',
        'No, both are businesses~නැහැ, දෙකම ව්‍යාපාරයි',
        'Yes, it becomes C2C~ඔව්, C2C වේ',
        'Yes, it becomes B2C~ඔව්, B2C වේ',
        'The roles of the seller and buyer determine the code regardless of quantity.~ප්‍රමාණය කුමක් වුවත් කේතය තීරණය කරන්නේ පාර්ශ්ව දෙකේ භූමිකා මතයි.',
      ],
    ],
  },
  shopAds: {
    check: [
      'To compare two shops’ purchase rates fairly, what needs the same definition?~පොත්හල් දෙකක මිලදී ගැනීමේ අනුපාත සසඳන විට එකම අර්ථයෙන් යොදාගත යුත්තේ කුමක්ද?',
      'The base and time period~පාදකය හා කාලසීමාව',
      'The logo~ලාංඡනය',
      'The price of a book~පොතක මිල',
      'Use the same outcome, denominator and reporting period for both shops.~දෙකටම එකම ප්‍රතිඵලය, හරය හා වාර්තා කාලය යොදාගන්න.',
    ],
    questions: [
      [
        'A banner gets 60 clicks from 1,500 views. Find the click-through rate.~දර්ශන 1,500 කින් ක්ලික් 60 යි. ක්ලික් අනුපාතය කීයද?',
        '4%',
        '25%',
        '0.04%',
        '60 ÷ 1,500 × 100 = 4%. Multiply the fraction by 100.~60 ÷ 1,500 × 100 = 4% යි. භාගය 100 න් ගුණ කරන්න.',
      ],
      [
        'Five purchases follow 50 clicks. What percentage of clicks led to a sale?~ක්ලික් 50 කින් මිලදී ගැනීම් 5 යි. ක්ලික් අනුව විකුණුම් ප්‍රතිශතය කීයද?',
        '10%',
        '5%',
        '50%',
        'Five in fifty is one in ten, or 10%.~පනහෙන් පහක් යනු දහයෙන් එකකි. එය 10% යි.',
      ],
      [
        'There are no clicks. What should the purchases-per-click report show?~ක්ලික් කිසිවක් නැත. ක්ලික් අනුව මිලදී ගැනීමේ අනුපාතයට පෙන්විය යුත්තේ කුමක්ද?',
        'Undefined~අර්ථ දක්වා නැත',
        '0%',
        '100%',
        'Division by zero is undefined. Use a dash or NA.~බිංදුවෙන් බෙදීම අර්ථ දක්වා නැත. ඉරක් හෝ NA යොදන්න.',
      ],
      [
        'Which CRM data helps recommend the next volume of a series?~පොත් මාලාවක ඊළඟ කොටස නිර්දේශ කිරීමට උපකාරී වන CRM දත්ත කුමක්ද?',
        'Consented purchase history~අනුමැතිය සහිත මිලදී ගැනීම් ඉතිහාසය',
        'Ad dimensions~දැන්වීමේ ප්‍රමාණය',
        'Delivery fee~බෙදාහැරීමේ ගාස්තුව',
        'With permission, the previous volume purchased can guide a relevant suggestion.~අවසර ඇති විට කලින් මිලදී ගත් කොටස අනුව අදාළ යෝජනාවක් කළ හැකියි.',
      ],
      [
        '200 clicks at a 5% purchase rate give how many sales?~ක්ලික් 200 කින් 5% ක් මිලදී ගනී. විකුණුම් කීයද?',
        '10',
        '5',
        '40',
        'Multiply the number of clicks by 0.05. 200 × 0.05 = 10.~ක්ලික් ගණන 0.05 න් ගුණ කරන්න. 200 × 0.05 = 10 යි.',
      ],
    ],
  },
};
export const jobs = workshopJobs(ictUnits[11], bank);
export function businessCourse(t) {
  const { lab, choice, dial } = workshopTools(jobs, t);
  const rate = (label, prompt, answer, why) => {
    const q = dial(label, prompt, 0, 10, 0, answer, why);
    q.dial.format = (v) => v + '%';
    return q;
  };
  return {
    shopSupply: lab(
      0,
      'The bookshop needs 100 identical books. A quotes Rs 90 each plus Rs 900 delivery. B quotes Rs 95 each plus Rs 100 delivery. Follow the order from quote to delivery.~පොත්හලට එකම වර්ගයේ පොත් 100 ක් අවශ්‍යයි. A පොතකට රු. 90 ක් හා බෙදාහැරීමට රු. 900 ක් අය කරයි. B පොතකට රු. 95 ක් හා බෙදාහැරීමට රු. 100 ක් අය කරයි. ඇණවුම ලැබෙන තෙක් හඹා යන්න.',
      choice(
        'Order~ඇණවුම',
        'Two suppliers compete for one bookshop order. What is this process called?~එකම ඇණවුමට සැපයුම්කරුවන් දෙදෙනකු මිල ඉදිරිපත් කර තරග කරයි. මෙය හඳුන්වන්නේ කෙසේද?',
        [
          'Stock count~තොග ගණනය',
          'Reverse auction~ප්‍රතිවෙන්දේසිය',
          'Customer survey~පාරිභෝගික සමීක්ෂණය',
        ],
        1,
        'In a reverse auction the buyer states a need and suppliers compete to fill it. Compare quotes for equal quality.~ප්‍රතිවෙන්දේසියක ගැනුම්කරු අවශ්‍යතාව දක්වයි. සැපයුම්කරුවෝ එය සපුරාලීමට තරග කරති. එකම ගුණත්වයේ මිල සසඳන්න.',
      ),
      dial(
        'Delivered cost~මුළු වියදම',
        'A charges Rs 90 per book plus Rs 900 once. Set the total for 100 books in rupees.~A පොතකට රු. 90 ක් සහ එක්වරක් රු. 900 ක් අය කරයි. පොත් 100 ට මුළු වියදම රුපියල්වලින් සකසන්න.',
        9000,
        10500,
        9000,
        9900,
        '100 × 90 = 9,000. Add the delivery charge once to get Rs 9,900.~100 × 90 = 9,000 යි. බෙදාහැරීමේ ගාස්තුව එක් වරක් එකතු කළ විට රු. 9,900 යි.',
        100,
      ),
      choice(
        'Compare bids~මිල සසඳමු',
        'A costs Rs 9,900 delivered. B charges Rs 95 each plus Rs 100 for delivery. Which offer saves money on 100 books?~A සඳහා මුළු ගාස්තුව රු. 9,900 යි. B පොතකට රු. 95 ක් සහ බෙදාහැරීමට රු. 100 ක් අය කරයි. පොත් 100 ට වඩා වාසිදායක කුමක්ද?',
        ['A · Rs 500', 'B · Rs 500', 'B · Rs 300'],
        2,
        'B costs 100 × 95 + 100 = Rs 9,600. Its lower delivery charge saves Rs 300 overall.~B හි මුළු වියදම 100 × 95 + 100 = රු. 9,600 යි. බෙදාහැරීමේ ගාස්තුව අඩු නිසා රු. 300 ක් ඉතිරි වේ.',
      ),
      dial(
        'Delivery~බෙදාහැරීම',
        'The shop has 20 books. It receives all 100 ordered books. Set the new stock level.~පොත්හලේ පොත් 20 ක් ඇත. ඇණවුම් කළ පොත් 100 ම ලැබුණි. නව තොගය සකසන්න.',
        0,
        150,
        20,
        120,
        'Only the delivery changes the physical count here. 20 + 100 = 120 books on hand.~මෙහි භෞතික තොගය වෙනස් වන්නේ පොත් ලැබුණු විටයි. 20 + 100 = පොත් 120 යි.',
        10,
      ),
    ),
    shopTrade: lab(
      1,
      'Follow four sales on the same marketplace. Read each code from seller to buyer. B means business and C means an individual acting as a consumer.~එකම වෙළෙඳ වේදිකාවේ ගනුදෙනු හතරක් බලන්න. කේතය විකුණුම්කරුගේ සිට ගැනුම්කරු දක්වා කියවන්න. B ව්‍යාපාරයකි. C පාරිභෝගිකයකු ලෙස ක්‍රියා කරන පුද්ගලයෙකි.',
      choice(
        'Wholesale~තොග වෙළෙඳාම',
        'A printer sells books online to a bookshop for resale. Classify the sale.~මුද්‍රණාලයක් නැවත විකිණීම සඳහා පොත්හලකට මාර්ගගතව පොත් විකුණයි. වර්ගය තෝරන්න.',
        ['B2C', 'B2B', 'C2B'],
        1,
        'The printer and the bookshop are both businesses, so the order is B2B.~මුද්‍රණාලය හා පොත්හල දෙකම ව්‍යාපාර නිසා මෙය B2B වේ.',
      ),
      choice(
        'Retail~සිල්ලර වෙළෙඳාම',
        'The bookshop sells one book through its website to a student. Which code fits?~පොත්හල සිය වෙබ් අඩවියෙන් සිසුවකුට පොතක් විකුණයි. කේතය කුමක්ද?',
        ['C2B', 'B2B', 'B2C'],
        2,
        'The business sells and the student buys for personal use. Read B first, then C.~ව්‍යාපාරය විකුණයි. සිසුවා පෞද්ගලික භාවිතයට ගනී. මුලින් B ද පසුව C ද කියවන්න.',
      ),
      choice(
        'Resale~නැවත විකිණීම',
        'A student sells a used book to a classmate through an app. Which model applies?~සිසුවකු යෙදුමක් හරහා පාවිච්චි කළ පොතක් පන්තියේ මිතුරකුට විකුණයි. වර්ගය කුමක්ද?',
        ['B2C', 'C2C', 'B2B'],
        1,
        'Both students act as individuals. The app connects them without buying the book.~සිසුන් දෙදෙනාම පුද්ගලයන් ලෙස ක්‍රියා කරති. යෙදුම ඔවුන් සම්බන්ධ කරයි.',
      ),
      choice(
        'Creative work~නිර්මාණ කාර්යය',
        'An individual sells a cover design to a publisher online. Choose the seller-to-buyer code.~පුද්ගලයකු පොත් කවරයක නිර්මාණයක් ප්‍රකාශකයකුට මාර්ගගතව විකුණයි. විකුණුම්කරුගේ සිට ගැනුම්කරුට අදාළ කේතය තෝරන්න.',
        ['C2C', 'B2C', 'C2B'],
        2,
        'The individual supplies the design. The business buys it, so C comes before B.~පුද්ගලයා නිර්මාණය සපයයි. ව්‍යාපාරය එය මිලදී ගනී. එබැවින් C අකුර B ට පෙර යෙදේ.',
      ),
    ),
    shopAds: lab(
      2,
      'One ad gets 2,000 views, 100 clicks and 8 purchases. Each purchase follows one click. Check what the percentage is measured against.~දැන්වීමකට දර්ශන 2,000 ක්, ක්ලික් 100 ක් හා මිලදී ගැනීම් 8 ක් ලැබේ. සෑම මිලදී ගැනීමක්ම එක් ක්ලික් කිරීමකට පසුව සිදු වේ. ප්‍රතිශතයේ හරය බලන්න.',
      rate(
        'Click rate~ක්ලික් අනුපාතය',
        '100 clicks from 2,000 views. Set the click-through rate as a percentage.~දර්ශන 2,000 කින් ක්ලික් 100 යි. ක්ලික් ප්‍රතිශතය සකසන්න.',
        5,
        '100 ÷ 2,000 × 100 = 5%. That is five clicks per hundred views.~100 ÷ 2,000 × 100 = 5% යි. දර්ශන සියයකට ක්ලික් පහකි.',
      ),
      rate(
        'Sales per click~ක්ලික් අනුව විකුණුම්',
        'Eight sales followed 100 clicks. What percentage of clicks led to a sale?~ක්ලික් 100 කින් විකුණුම් 8 යි. ක්ලික් අනුව විකුණුම් ප්‍රතිශතය කීයද?',
        8,
        '8 ÷ 100 × 100 = 8%. Count only clicks in this denominator.~8 ÷ 100 × 100 = 8% යි. මෙහි හරයට ගන්නේ ක්ලික් පමණයි.',
      ),
      choice(
        'Sales per view~දර්ශන අනුව විකුණුම්',
        'What are the same eight sales as a percentage of all 2,000 views?~එම විකුණුම් අට දර්ශන 2,000 න් කී ප්‍රතිශතයක්ද?',
        ['4%', '0.4%', '8%'],
        1,
        '8 ÷ 2,000 × 100 = 0.4%. The numerator stays at eight while the base grows to 2,000.~8 ÷ 2,000 × 100 = 0.4% යි. ලවය අට ලෙසම පැවතියත් හරය 2,000 දක්වා වැඩි විය.',
      ),
      choice(
        'Compare ads~දැන්වීම් සසඳමු',
        'A made 8 sales from 100 clicks. B made 9 from 150 clicks. Which had a higher purchase rate per click?~A ට ක්ලික් 100 කින් විකුණුම් 8 යි. B ට ක්ලික් 150 කින් විකුණුම් 9 යි. ක්ලික් අනුව මිලදී ගැනීමේ අනුපාතය වැඩි කුමකද?',
        ['B', 'Equal~සමානයි', 'A'],
        2,
        'Use clicks for both. A reached 8%, B reached 6%. B recorded one more sale and 50 more clicks.~දෙකටම හරය ලෙස ක්ලික් ගන්න. A 8% යි. B 6% යි. B හි විකුණුම් එකකින් ද ක්ලික් 50 කින් ද වැඩියි.',
      ),
    ),
  };
}
