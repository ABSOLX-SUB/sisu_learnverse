import { localized } from './medium.js';

export const terms = Object.freeze({
  free: 300,
  full: 10000,
  gamePicks: 2,
  trialHours: 24,
  gameUSD: 20,
  monthlyUSD: 15,
  replayHours: 24,
  rates: Object.freeze({ en: 1, si: 3 }),
});
const hour = 3600000;
// The local preview deadline is shared across learners and never enters their wallets.
export let previewUntil = 0;
export const previewActive = (now = Date.now()) => previewUntil > 0 && now < previewUntil;
export async function loadPreview({ hostname, protocol }, request = fetch) {
  previewUntil = 0;
  if (protocol !== 'http:' || !['localhost', '127.0.0.1'].includes(hostname)) return;
  try {
    const response = await request('/.local/preview.json', {
      cache: 'no-store',
      signal: AbortSignal.timeout(1500),
    });
    if (response.status !== 200) return;
    const { until } = await response.json();
    const now = Date.now();
    if (Number.isSafeInteger(until) && until > now && until <= now + 24 * hour) previewUntil = until;
  } catch {
    // A missing or unreadable local configuration keeps normal access rules.
  }
}
export const number = (n) => n.toLocaleString('en-US');
const language = (learner) => (learner.catalog?.medium === 'si' ? 'si' : 'en');

// The demo uses a sample lesson to quote fixed classroom access before joining.
export function lessonQuote(subject, medium) {
  if (!Object.hasOwn(terms.rates, medium)) throw new RangeError('Unknown medium');
  const s = localized(subject, medium);
  const text = [s.title, s.question, ...s.options, s.explain].join(' ');
  const tokens = text.trim().split(/\s+/u).length;
  const rate = terms.rates[medium];
  return { medium, tokens, rate, cost: tokens * rate };
}

export function wallet(learner) {
  const w = (learner.wallet ??= { free: terms.free, picks: [], lessons: {}, history: [] });
  // Retain pre-split purchases, permanent free picks and the last bundled term.
  if (!w.owned) {
    w.owned = [];
    w.trials = {};
    if (w.until) w.bundleUntil = w.until;
  }
  return w;
}
function log(w, entry) {
  w.history.unshift(entry);
  w.history.length = Math.min(w.history.length, 15);
}

// Calculate anniversaries from the original day so February doesn't move a March renewal.
function anniversary(anchor, offset) {
  const date = new Date(anchor);
  const day = date.getUTCDate();
  date.setUTCMonth(date.getUTCMonth() + offset + 1, 0);
  date.setUTCDate(Math.min(day, date.getUTCDate()));
  return date.getTime();
}
export function balance(learner, now = Date.now()) {
  const w = wallet(learner);
  if (w.renew && now >= w.until) {
    const a = new Date(w.anchor),
      d = new Date(now);
    let months = (d.getUTCFullYear() - a.getUTCFullYear()) * 12 + d.getUTCMonth() - a.getUTCMonth();
    if (anniversary(w.anchor, months) > now) months--;
    w.until = anniversary(w.anchor, months + 1);
    w.paid = terms.full;
    log(w, { type: 'renewal', time: anniversary(w.anchor, months), amount: terms.full });
  }
  const full = now < w.until;
  return {
    full,
    credits: full ? w.paid : w.free,
    capacity: full ? terms.full : terms.free,
    remaining: Math.max(0, terms.gamePicks - w.picks.length - Object.keys(w.trials).length),
    owned: w.owned.length,
    until: full ? w.until : null,
    renewing: full && !!w.renew,
    bundled: now < w.bundleUntil,
  };
}
export function subscribe(learner, now = Date.now()) {
  if (balance(learner, now).full) return false;
  const w = wallet(learner);
  w.anchor = now;
  w.until = anniversary(now, 1);
  w.renew = true;
  w.paid = terms.full;
  log(w, { type: 'subscription', time: now, amount: terms.full });
  return true;
}
export function setRenewal(learner, enabled, now = Date.now()) {
  const b = balance(learner, now);
  if (!b.full || b.bundled || b.renewing === enabled) return false;
  wallet(learner).renew = enabled;
  return true;
}
export function access(learner, product, subject, now = Date.now(), medium = language(learner)) {
  if (learner.unlocks?.includes(product + '/' + subject.id)) return 'legacy';
  const w = wallet(learner);
  const b = balance(learner, now);
  const key = subject.source;
  if (product === 'game') {
    if (w.owned.includes(key)) return 'owned';
    if (w.picks.includes(key)) return 'picked';
    if (b.bundled) return 'included';
    if (w.trials[key] > now) return 'trial';
    if (previewActive(now)) return 'preview';
    return b.remaining && !w.trials[key] ? 'pick' : 'buy';
  }
  if (product === 'lesson' && Object.hasOwn(terms.rates, medium)) {
    if (w.lessons[key] > now || w.lessons[key + '/' + medium] > now) return 'replay';
    if (previewActive(now)) return 'preview';
    return b.credits >= lessonQuote(subject, medium).cost ? 'spend' : 'limit';
  }
  return 'invalid';
}
export const available = (status) =>
  ['legacy', 'included', 'owned', 'picked', 'trial', 'replay', 'preview'].includes(status);

export function start(
  learner,
  product,
  subject,
  expected,
  now = Date.now(),
  medium = language(learner),
) {
  if (previewActive(now)) return false;
  const status = access(learner, product, subject, now, medium);
  const w = wallet(learner);
  const entry = { id: subject.id, time: now };
  if (product === 'game' && expected === 'buy' && ['pick', 'buy', 'trial'].includes(status)) {
    w.owned.push(subject.source);
    log(w, { ...entry, type: 'purchase', usd: terms.gameUSD });
    return true;
  }
  if (status !== expected) return false;
  if (status === 'pick') {
    w.trials[subject.source] = now + terms.trialHours * hour;
    log(w, { ...entry, type: 'trial', amount: 0 });
  } else if (status === 'spend') {
    const quote = lessonQuote(subject, medium);
    const field = balance(learner, now).full ? 'paid' : 'free';
    w[field] -= quote.cost;
    w.lessons[subject.source + '/' + medium] = now + terms.replayHours * hour;
    log(w, { ...entry, ...quote, type: 'lesson', amount: -quote.cost });
  } else return false;
  return true;
}
