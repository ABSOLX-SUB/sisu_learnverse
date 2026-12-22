import { jobs as area } from './area.js';
import { jobs as measurement } from './measurement.js';
import { jobs as pythagoras } from './pythagoras.js';
import { jobs as living } from './living.js';
import { jobs as energy } from './energy.js';
import { jobs as trig } from './trig.js';
import { jobs as rotation } from './rotation.js';
import { jobs as electricity } from './electricity.js';
import { jobs as environment } from './environment.js';
import { jobs as internet } from './internet.js';
import { jobs as applications } from './applications.js';
import { jobs as os } from './os.js';
import { jobs as hardware } from './hardware.js';
import { jobs as statistics } from './statistics.js';
import { jobs as coordinates } from './coordinates.js';
import { jobs as natural } from './natural.js';
import { jobs as industry } from './industry.js';
import { jobs as fluids } from './fluids.js';
import { jobs as elasticity } from './elasticity.js';
import { jobs as polymers } from './polymers.js';
import { jobs as biomolecules } from './biomolecules.js';
import { jobs as kinetics } from './kinetics.js';
import { jobs as thermochemistry } from './thermochemistry.js';
import { jobs as thermal } from './thermal.js';
import { jobs as forces } from './forces.js';

export const workshops = [
  area,
  measurement,
  pythagoras,
  living,
  forces,
  energy,
  trig,
  rotation,
  electricity,
  thermal,
  thermochemistry,
  kinetics,
  biomolecules,
  polymers,
  elasticity,
  fluids,
  industry,
  natural,
  coordinates,
  statistics,
  hardware,
  os,
  applications,
  internet,
  environment,
];
export const allJobs = workshops.flat();
const groupOf = (job) => workshops.find((list) => list.includes(job));
export function unlocked(job, scores, jobs = groupOf(job)) {
  if (!jobs) return false;
  const i = jobs.indexOf(job);
  return i >= 0 && jobs.slice(0, i).every((j) => scores[j.id] > 0);
}
export function totals(scores, jobs = allJobs) {
  let count = 0,
    xp = 0,
    stars = 0;
  for (const j of jobs) {
    const s = scores[j.id];
    if (!s) continue;
    count++;
    stars += s;
    xp += 10 + 30 * s;
  }
  return { count, xp, stars };
}
export function award(job, scores, errors, group = groupOf(job)) {
  if (!unlocked(job, scores, group)) return null;
  const stars = Math.max(1, 3 - errors),
    before = totals(scores, group);
  const best = (scores[job.id] = Math.max(stars, scores[job.id] || 0));
  const { count, xp } = totals(scores, group);
  return { stars, best, count, gain: xp - before.xp };
}
