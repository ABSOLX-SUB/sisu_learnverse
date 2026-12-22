import { agUnits } from './guide.js';
import { developmentCourse, jobs } from './development.js';
import { developmentModel, developmentView, developmentCampus } from './development-models.js';
import { developmentBank } from './development-quiz.js';
import { lessonQuestions } from '../sft/quiz.js';

import { climateCourse, jobs as climateJobs } from './climate.js';
import { climateBank } from './climate-quiz.js';
import { climateModel, climateView, climateCampus } from './climate-models.js';
export function agricultureWorkshops(t) {
  return [
    {
      jobs,
      course: developmentCourse,
      model: developmentModel,
      view: developmentView,
      campus: developmentCampus,
      questions: (job) => lessonQuestions(developmentBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.2, frame: 48 },
      intro: t(
        'Follow a harvest from field to mill. Which farm decisions make the biggest difference?',
        'කුඹුරේ සිට මෝල දක්වා අස්වැන්නේ ගමන බලමු. ගොවියාගේ තීරණවලින් ප්‍රතිඵල වෙනස් වන්නේ කෙසේද?',
      ),
    },
    {
      jobs: climateJobs,
      course: climateCourse,
      model: climateModel,
      view: climateView,
      campus: climateCampus,
      questions: (job) => lessonQuestions(climateBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Compare rainfall patterns, test how wind dries a cloth, measure rain and choose land for rice and pepper.',
        'වැසි රටා සසඳමු. සුළඟින් රෙදි වියළෙන හැටි බලමු. වැසි මැන වී හා ගම්මිරිස් සඳහා සුදුසු බිම් තෝරමු.',
      ),
    },
  ].map((lab, i) => ({ ...lab, name: agUnits[i].en + '~' + agUnits[i].si }));
}
