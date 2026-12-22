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

export function ictWorkshops(t) {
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
  ];
}
