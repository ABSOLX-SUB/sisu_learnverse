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
  ];
}
