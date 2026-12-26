import { jobs as examJobs, examCourse, bank as examBank } from './exam.js';
import { examView, examModel } from './exam-models.js';
import { jobs as projectJobs, projectCourse, bank as projectBank } from './project.js';
import { projectView, projectModel } from './project-models.js';
import { openProject } from './project-lab.js';
import { jobs as trendJobs, trendCourse, bank as trendBank } from './trends.js';
import { trendView, trendModel } from './trend-models.js';
import { openTrend } from './trend-lab.js';
import { jobs as businessJobs, businessCourse, bank as businessBank } from './business.js';
import { businessView, businessModel } from './business-models.js';
import { openShop } from './business-lab.js';
import { jobs as iotJobs, iotCourse, bank as iotBank } from './iot.js';
import { iotView, iotModel } from './iot-models.js';
import { openSimulator } from './iot-simulator.js';
import { jobs as webJobs, webCourse } from './web.js';
import { webModel, webView } from './web-models.js';
import { bank as webBank } from './web-quiz.js';
import { jobs as programJobs, programmingCourse } from './programming.js';
import { programmingModel, programmingView } from './programming-models.js';
import { bank as programBank } from './programming-quiz.js';
import { jobs as databaseJobs, databaseCourse } from './database.js';
import { databaseModel, databaseView } from './database-models.js';
import { bank as databaseBank } from './database-quiz.js';
import { openSql } from './database-sql.js';
import { jobs as analysisJobs, analysisCourse } from './analysis.js';
import { analysisModel, analysisView } from './analysis-models.js';
import { bank as analysisBank } from './analysis-quiz.js';
import { jobs as netJobs, netCourse } from './network.js';
import { netModel, netView } from './net-models.js';
import { bank as netBank } from './net-quiz.js';
import { jobs as systemJobs, systemCourse } from './systems.js';
import { systemModel, systemView } from './system-models.js';
import { bank as systemBank } from './system-quiz.js';
import { jobs as circuitJobs, circuitCourse } from './circuits.js';
import { circuitModel, circuitView } from './circuit-models.js';
import { bank as circuitBank } from './circuit-quiz.js';
import { jobs as dataJobs, dataCourse } from './data.js';
import { dataModel, dataView } from './data-models.js';
import { bank as dataBank } from './data-quiz.js';
import { jobs as evolutionJobs, evolutionCourse } from './evolution.js';
import { evolutionModel, evolutionView } from './evolution-models.js';
import { bank as evolutionBank } from './evolution-quiz.js';
import { ictUnits } from './guide.js';
import { jobs, foundationsCourse } from './foundations.js';
import { foundationsModel, foundationsView } from './foundations-models.js';
import { bank } from './foundations-quiz.js';
import { lessonQuestions } from '../sft/quiz.js';

export function ictWorkshops(t, openPython, openWeb) {
  return [
    {
      name: ictUnits[0].en + '~' + ictUnits[0].si,
      jobs,
      course: foundationsCourse,
      model: foundationsModel,
      view: foundationsView,
      questions: (job) => lessonQuestions(bank[job.id].questions, job.topic, t),
      timing: { duration: 2.4, frame: 48 },
      scrub: true,
      intro: t(
        'Run a school open day. Count visitors, update a timetable and check quiz scores before sharing the results.',
        'පාසල් විවෘත දිනයක් පවත්වන්න. අමුත්තන් ගණන් කර කාලසටහන යාවත්කාලීන කරන්න. ප්‍රතිඵල පළ කිරීමට පෙර ලකුණු පරීක්ෂා කරන්න.',
      ),
    },
    {
      name: ictUnits[1].en + '~' + ictUnits[1].si,
      jobs: evolutionJobs,
      course: evolutionCourse,
      model: evolutionModel,
      view: evolutionView,
      questions: (job) => lessonQuestions(evolutionBank[job.id].questions, job.topic, t),
      timing: { duration: 2.4, frame: 48 },
      scrub: true,
      intro: t(
        'Open a computer museum. Try an abacus, scan tickets, follow an instruction through a CPU and save the visitor log before a power cut.',
        'පරිගණක කෞතුකාගාරය විවෘත කරමු. ඇබකසය භාවිත කරන්න. ටිකට්පත් කියවා සකසනයේ උපදෙසක් ක්‍රියාත්මක වන අයුරු බලන්න. විදුලිය විසන්ධි වීමට පෙර වාර්තාව සුරකින්න.',
      ),
    },
    {
      name: ictUnits[2].en + '~' + ictUnits[2].si,
      jobs: dataJobs,
      course: dataCourse,
      model: dataModel,
      view: dataView,
      questions: (job) => lessonQuestions(dataBank[job.id].questions, job.topic, t),
      timing: { duration: 2.4, frame: 48 },
      scrub: true,
      intro: t(
        'Build a digital display for a school exhibition. Set the bits, encode a name and check how much space a colour photo needs.',
        'පාසල් ප්‍රදර්ශනයට ඩිජිටල් තිරයක් සකසමු. බිටු සකසා නමක් කේතනය කරන්න. වර්ණ ඡායාරූපයකට අවශ්‍ය ඉඩ ගණනය කරන්න.',
      ),
    },
    {
      name: ictUnits[3].en + '~' + ictUnits[3].si,
      jobs: circuitJobs,
      course: circuitCourse,
      model: circuitModel,
      view: circuitView,
      questions: (job) => lessonQuestions(circuitBank[job.id].questions, job.topic, t),
      timing: { duration: 2.4, frame: 48 },
      scrub: true,
      intro: t(
        'Switch inputs and follow the signals. Simplify a circuit, test a lamp controller and capture a sum on a clock edge.',
        'ආදාන මාරු කර සංඥා ගමන් කරන අයුරු බලන්න. පරිපථයක් සරල කර පහනක පාලකයක් පරීක්ෂා කරන්න. ස්පන්දන දාරයකදී එකතුව සුරකින්න.',
      ),
    },
    {
      name: ictUnits[4].en + '~' + ictUnits[4].si,
      jobs: systemJobs,
      course: systemCourse,
      model: systemModel,
      view: systemView,
      questions: (job) => lessonQuestions(systemBank[job.id].questions, job.topic, t),
      timing: { duration: 2.8, frame: 48 },
      scrub: true,
      intro: t(
        'Run a school computer lab. Watch apps share memory, place a file on disk and decide how long each process gets the CPU.',
        'පාසලේ පරිගණක විද්‍යාගාරය පාලනය කරමු. යෙදුම් මතකය බෙදාගන්නා අයුරු බලන්න. ගොනුවක් තැටියේ තබා එක් එක් ක්‍රියාවලියට CPU කාලය වෙන් කරන්න.',
      ),
    },
    {
      name: ictUnits[5].en + '~' + ictUnits[5].si,
      jobs: netJobs,
      course: netCourse,
      model: netModel,
      view: netView,
      questions: (job) => lessonQuestions(netBank[job.id].questions, job.topic, t),
      timing: { duration: 3, frame: 50 },
      scrub: true,
      intro: t(
        'Connect the school network. Tune a signal, follow a packet across a router and find out why a page loads without its logo.',
        'පාසල් ජාලය සම්බන්ධ කරමු. සංඥාවක් සකසා මාර්ගකයක් හරහා පැකට්ටුවක් යන අයුරු බලන්න. වෙබ් පිටුවේ ලාංඡනය නොපෙනෙන හේතුව සොයන්න.',
      ),
    },
    {
      name: ictUnits[6].en + '~' + ictUnits[6].si,
      jobs: analysisJobs,
      course: analysisCourse,
      model: analysisModel,
      view: analysisView,
      questions: (job) => lessonQuestions(analysisBank[job.id].questions, job.topic, t),
      timing: { duration: 2.7, frame: 50 },
      scrub: true,
      intro: t(
        'Design a booking system for your school workshops. Try a prototype, catch a missing seat and check every record before launch.',
        'පාසලේ වැඩමුළු සඳහා ආසන වෙන් කිරීමේ පද්ධතියක් සැලසුම් කරන්න. මූලාකෘතිය අත්හදා බලා අහිමි වූ ආසනය සොයා ආරම්භයට පෙර වාර්තා සසඳන්න.',
      ),
    },
    {
      name: ictUnits[7].en + '~' + ictUnits[7].si,
      jobs: databaseJobs,
      course: databaseCourse,
      model: databaseModel,
      view: databaseView,
      questions: (job) => lessonQuestions(databaseBank[job.id].questions, job.topic, t),
      tool: { label: t('Try SQL', 'SQL අත්හදා බලන්න'), open: openSql },
      timing: { duration: 2.7, frame: 50 },
      scrub: true,
      intro: t(
        'Build the database behind the school booking system. Link students to workshops, stop duplicate bookings and run SQL on sample records.',
        'පාසලේ වෙන් කිරීමේ පද්ධතියට දත්ත සමුදායක් සාදන්න. සිසුන් හා වැඩමුළු සම්බන්ධ කර ද්විත්ව වෙන් කිරීම් වළක්වා නියැදි දත්ත මත SQL ධාවනය කරන්න.',
      ),
    },
    {
      name: ictUnits[8].en + '~' + ictUnits[8].si,
      jobs: programJobs,
      course: programmingCourse,
      model: programmingModel,
      view: programmingView,
      questions: (job) => lessonQuestions(programBank[job.id].questions, job.topic, t),
      tool: openPython && {
        label: t('Try Python', 'Python අත්හදා බලන්න'),
        open: (id) => openPython(programJobs.find((j) => j.id === id).page),
      },
      timing: { duration: 2.8, frame: 50 },
      scrub: true,
      intro: t(
        'Trace the code, predict the output and fix the matching Python file. Start with school marks and finish by building a sorting algorithm.',
        'කේතය හඹා ගොස් ප්‍රතිදානය අනුමාන කර අදාළ Python ගොනුව නිවැරදි කරන්න. ලකුණු ගණනයෙන් අරඹා අවසානයේ තේරීමේ ඇල්ගොරිතමයක් සාදන්න.',
      ),
    },
    {
      name: ictUnits[9].en + '~' + ictUnits[9].si,
      jobs: webJobs,
      course: webCourse,
      model: webModel,
      view: webView,
      questions: (job) => lessonQuestions(webBank[job.id].questions, job.topic, t),
      tool: openWeb && { label: t('Web Lab', 'වෙබ් විද්‍යාගාරය'), open: openWeb },
      timing: { duration: 2.6, frame: 50 },
      scrub: true,
      intro: t(
        'Build a school workshop website. Plan the pages, edit HTML and CSS, test a booking and follow it to a simulated server.',
        'පාසල් වැඩමුළු සඳහා වෙබ් අඩවියක් හදමු. පිටු සැලසුම් කර HTML හා CSS වෙනස් කරන්න. වෙන් කිරීමක් පරීක්ෂා කර ආදර්ශ සේවාදායකය තෙක් එය හඹා යන්න.',
      ),
    },
    {
      name: ictUnits[10].en + '~' + ictUnits[10].si,
      jobs: iotJobs,
      course: iotCourse,
      model: iotModel,
      view: iotView,
      questions: (job) => lessonQuestions(iotBank[job.id].questions, job.topic, t),
      tool: openPython && {
        label: t('Try Python', 'Python අත්හදා බලන්න'),
        open: (id) => openPython(iotJobs.find((j) => j.id === id).page),
      },
      explore: { label: t('Sensor lab', 'සංවේදක විද්‍යාගාරය'), open: openSimulator },
      timing: { duration: 3, frame: 60 },
      scrub: true,
      intro: t(
        'Make a classroom light respond to darkness. Cut the network for an hour, then trace the saved readings back to the dashboard.',
        'අඳුර වැටෙන විට පන්ති කාමරයේ පහන දල්වන්න. පැයකට ජාලය විසන්ධි කර සුරැකි කියවීම් නැවත දර්ශක පුවරුවට යන හැටි බලන්න.',
      ),
    },
    {
      name: ictUnits[11].en + '~' + ictUnits[11].si,
      jobs: businessJobs,
      course: businessCourse,
      model: businessModel,
      view: businessView,
      questions: (job) => lessonQuestions(businessBank[job.id].questions, job.topic, t),
      tool: openPython && {
        label: t('Try Python', 'Python අත්හදා බලන්න'),
        open: (id) => openPython(businessJobs.find((j) => j.id === id).page),
      },
      explore: { label: t('Bookshop lab', 'පොත්හලේ පුහුණුව'), open: openShop },
      timing: { duration: 3, frame: 60 },
      scrub: true,
      intro: t(
        'Run a school bookshop. Compare two suppliers, follow a book from seller to buyer and measure how many ad clicks lead to sales.',
        'පාසල් පොත්හලක් පවත්වාගෙන යමු. සැපයුම්කරුවන් දෙදෙනකු සසඳා පොතක් විකුණුම්කරුගෙන් ගැනුම්කරුට යන හැටි බලන්න. දැන්වීමේ ක්ලික් කීයක් මිලදී ගැනීම් බවට පත්වේදැයි සොයන්න.',
      ),
    },
    {
      name: ictUnits[12].en + '~' + ictUnits[12].si,
      jobs: trendJobs,
      course: trendCourse,
      model: trendModel,
      view: trendView,
      questions: (job) => lessonQuestions(trendBank[job.id].questions, job.topic, t),
      tool: openPython && {
        label: t('Try Python', 'Python අත්හදා බලන්න'),
        open: (id) => openPython(trendJobs.find((j) => j.id === id).page),
      },
      explore: { label: t('Explore lab', 'අත්හදා බලන්න'), open: openTrend },
      timing: { duration: 3, frame: 60 },
      scrub: true,
      intro: t(
        'Can a system score 95% and miss everyone who needs help? Audit its decisions, negotiate a hall booking and follow ants along three routes.',
        '95% ක් නිවැරදි පද්ධතියකට උදව් අවශ්‍ය සියල්ලන් මඟ හැරිය හැකිද? තීරණ පරීක්ෂා කර ශාලාවක් වෙන් කරන්න. මාර්ග තුනක යන කුහුඹුවන් නිරීක්ෂණය කරන්න.',
      ),
    },
    {
      name: ictUnits[13].en + '~' + ictUnits[13].si,
      jobs: projectJobs,
      course: projectCourse,
      model: projectModel,
      view: projectView,
      questions: (job) => lessonQuestions(projectBank[job.id].questions, job.topic, t),
      tool: openPython && {
        label: t('Try Python', 'Python අත්හදා බලන්න'),
        open: (id) => openPython(projectJobs.find((j) => j.id === id).page),
      },
      explore: { label: t('Project lab', 'ව්‍යාපෘති පුහුණුව'), open: openProject },
      timing: { duration: 3, frame: 60 },
      scrub: true,
      intro: t(
        'One student clicks twice. Should the workshop lose two seats? Find the bug, fix the booking rule and use your test results in a five-minute demonstration.',
        'එක් සිසුවෙක් දෙවරක් ක්ලික් කරයි. වැඩමුළුවේ ආසන දෙකක් අඩු විය යුතුද? දෝෂය සොයා නීතිය නිවැරදි කර පරීක්ෂණ ප්‍රතිඵල සමඟ විනාඩි පහක නිරූපණයක් කරන්න.',
      ),
    },
    {
      name: ictUnits[14].en + '~' + ictUnits[14].si,
      jobs: examJobs,
      course: examCourse,
      model: examModel,
      view: examView,
      questions: (job) => lessonQuestions(examBank[job.id].questions, job.topic, t),
      tool: openPython && {
        label: t('Try Python', 'Python අත්හදා බලන්න'),
        open: (id) => openPython(examJobs.find((j) => j.id === id).page),
      },
      timing: { duration: 3, frame: 60 },
      scrub: true,
      intro: t(
        'Try the 40-mark paper or practise each question with a 3D demonstration. Allow 15 minutes per question.',
        'ලකුණු 40 ප්‍රශ්න පත්‍රය කරන්න හෝ ත්‍රිමාණ නිරූපණ සමඟ පුහුණු වන්න. ප්‍රශ්නයකට විනාඩි 15 ක් වෙන් කරන්න.',
      ),
    },
  ];
}
