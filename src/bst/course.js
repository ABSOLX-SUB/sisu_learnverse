import topics from './topics.json' with { type: 'json' };
import tasks from './tasks.json' with { type: 'json' };
import bank from './stations.json' with { type: 'json' };

// IDs follow the supplied BST index, including the combined Grade 13 A/B entry.
// The prompts and worked examples are original exercises, not handbook answers.
export const names = [
  '',
  'Soil & weather~පස හා කාලගුණය',
  'Land surveying~බිම් මැනීම',
  'Water quality~ජලයේ ගුණාත්මකභාවය',
  'Plant propagation~ශාක ප්‍රචාරණය',
  'Aquaculture~ජලජීවී වගාව',
  'Poultry~කුකුළු පාලනය',
  'Food science~ආහාර විද්‍යාව',
  'Crops & products~බෝග හා නිෂ්පාදන',
  'Pumps & irrigation~පොම්ප හා ජලසම්පාදනය',
  'Farm machinery~කෘෂි යන්ත්‍ර',
  'Smart farming~සුහුරු ගොවිතැන',
  'Landscaping & enterprise~භූමි අලංකරණය හා ව්‍යාපාර',
];
export function local(pair, si) {
  const [en, s] = pair.split('~');
  return si && s ? s : en;
}
function question([zone, prompt, ...options], index, station) {
  const reason = options.pop();
  let dial;
  if (options.length === 1) {
    const [min, max, target, unit, step = '1'] = options[0].split(',');
    dial = { min: +min, max: +max, target: +target, unit, step: +step };
    options = [];
  }
  return {
    ...topics[index + (station ? tasks.length : 0)],
    id: index + 1,
    zone,
    prompt,
    options,
    dial,
    reason,
  };
}
export const stations = bank.map((row, i) => question(row, i, true));
export const jobs = tasks.map(([zone, ref, ...row], i) => ({
  ...question([zone, ...row], i, false),
  check: stations[ref - 1],
}));
export const inZone = (z) => jobs.filter((x) => x.zone === z);
export function unlocked(job, record) {
  const list = inZone(job.zone);
  return list.slice(0, list.indexOf(job)).every((x) => record[x.id] > 0);
}
export function award(record, job, errors) {
  if (!unlocked(job, record)) return 0;
  const before = record[job.id] || 0;
  record[job.id] = Math.max(before, 3 - Math.min(2, errors));
  return (record[job.id] - before) * 30 + (before ? 0 : 10);
}
export const xp = (record) =>
  jobs.reduce((n, j) => n + (record[j.id] ? record[j.id] * 30 + 10 : 0), 0);
