import { agUnits } from './guide.js';
import { developmentCourse, jobs } from './development.js';
import { developmentModel, developmentView, developmentCampus } from './development-models.js';
import { developmentBank } from './development-quiz.js';
import { lessonQuestions } from '../sft/quiz.js';

import { climateCourse, jobs as climateJobs } from './climate.js';
import { climateBank } from './climate-quiz.js';
import { climateModel, climateView, climateCampus } from './climate-models.js';
import { soilCourse, jobs as soilJobs } from './soil.js';
import { soilBank } from './soil-quiz.js';
import { soilModel, soilCampus, soilView } from './soil-models.js';

import { nutritionCourse, jobs as nutritionJobs } from './nutrition.js';
import { nutritionBank } from './nutrition-quiz.js';
import { nutritionModel, nutritionView, nutritionCampus } from './nutrition-models.js';

import { establishmentCourse, jobs as establishmentJobs } from './establishment.js';
import { establishmentBank } from './establishment-quiz.js';
import {
  establishmentModel,
  establishmentView,
  establishmentCampus,
} from './establishment-models.js';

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
    {
      jobs: soilJobs,
      course: soilCourse,
      model: soilModel,
      view: soilView,
      campus: soilCampus,
      questions: (job) => lessonQuestions(soilBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Look beneath the surface. Compress a soil core, refill a root zone and test how mulch protects a slope.',
        'පස තුළ බලමු. පස් නියැදියක් තද කර මුල් කලාපයට ජලය සපයමු. වසුනෙන් බෑවුම රැකෙන හැටි බලමු.',
      ),
    },
    {
      jobs: nutritionJobs,
      course: nutritionCourse,
      model: nutritionModel,
      view: nutritionView,
      campus: nutritionCampus,
      questions: (job) => lessonQuestions(nutritionBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Compare leaf symptoms, read a fertiliser label and balance the nitrogen needs of a crop.',
        'පත්‍ර ලක්ෂණ සසඳමු. පොහොර ලේබලයක් කියවා බෝගයක නයිට්‍රජන් අවශ්‍යතාව ගණනය කරමු.',
      ),
    },
    {
      jobs: establishmentJobs,
      course: establishmentCourse,
      model: establishmentModel,
      view: establishmentView,
      campus: establishmentCampus,
      questions: (job) => lessonQuestions(establishmentBank[job.id], job.code, t),
      scrub: true,
      timing: { duration: 2.4, frame: 48 },
      intro: t(
        'Prepare a seedbed, compare tools and plan a field. How many seedlings will you need, and how many will take root?',
        'බීජ යහනක් සකසා උපකරණ සසඳමු. බිමට අවශ්‍ය පැළ ගණන හා සිටුවීමෙන් පසු පැළ පිහිටීම ගණනය කරමු.',
      ),
    },
  ].map((lab, i) => ({ ...lab, name: agUnits[i].en + '~' + agUnits[i].si }));
}
