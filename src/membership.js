import {
  terms,
  balance,
  number,
  wallet,
  subscribe,
  setRenewal,
  previewActive,
  previewUntil,
} from './credits.js';
import { courses } from './subjects.js';
import { glyph } from './glyphs.js';

const stamp = (t) =>
  new Date(t).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
const credits = glyph('credit');
const trial = glyph('clock');
const previewInfo = () =>
  previewActive()
    ? `<p>All lessons and labs are open until ${stamp(previewUntil)} on this computer. Your credits and free trials won’t be used.</p>`
    : '';
const fullText = number(terms.full);
const rates = `English uses ${terms.rates.en} credit per token. Sinhala uses ${terms.rates.si} credits per token.`;
export function balanceButton(learner, product) {
  if (product && previewActive())
    return `<button class="balanceButton" data-act="credits" aria-haspopup="dialog" title="Ends ${stamp(previewUntil)}">${trial}Full preview</button>`;
  const b = balance(learner);
  if (product === 'game')
    return `<a href="#pricing" class="balanceButton">${trial}${b.bundled ? 'Bundle active' : b.remaining ? b.remaining + ' free trial' + (b.remaining === 1 ? '' : 's') + ' left' : 'Practical pricing'}</a>`;
  return `<button class="balanceButton" data-act="credits" aria-haspopup="dialog">${credits}${b.full ? 'Monthly' : 'Free'} · ${number(b.credits)} credits</button>`;
}
function period(b) {
  return b.full
    ? (b.renewing ? 'Credits reset on ' : 'Access ends on ') + stamp(b.until) + '.'
    : 'You can try lessons with your free credits.';
}
export function planPage(page, learner, icon) {
  const b = balance(learner);
  const list = (items) =>
    `<ul>${items.map((item) => `<li>${icon('tick')}${item}</li>`).join('')}</ul>`;
  page.innerHTML = `<section class="shelf subscriptions">
 <h1>Plans &amp; pricing</h1>
 ${previewInfo()}
 <p>All prices are in USD. You can try these options in the demo without being charged.</p>
 <div class="optionsGrid">
 <article>
 <div class="planName"><h2>${glyph('game')} Practical World</h2><span>One-time</span></div>
 <div class="planAmount">$${terms.gameUSD} <small>per subject</small></div>
 ${list(['Permanent access to all activities in one subject', 'Unlimited practice in English and Sinhala', 'No classroom credits required'])}
 <div class="planLinks"><a href="#game">Choose a subject ${icon('right')}</a></div>
 <small class="planTrial">${b.bundled ? 'Your previous bundle is still active.' : b.remaining ? `Try ${b.remaining} ${b.remaining === 1 ? 'subject' : 'subjects'} free for ${terms.trialHours} hours each.` : 'You’ve used your free game trials.'}</small>
 </article>
 <article class="featuredPlan${b.full ? ' currentPlan' : ''}">
 <div class="planName"><h2>${glyph('lesson')} Virtual Classroom</h2><span>${b.full ? (b.renewing ? 'Active' : 'Ending soon') : 'Monthly'}</span></div>
 <div class="planAmount">$${terms.monthlyUSD} <small>per month</small></div>
 ${list([`${fullText} credits each month across all subjects`, `English · ${terms.rates.en} credit per token`, `Sinhala · ${terms.rates.si} credits per token`])}
 <div class="planLinks"><button data-act="${b.full ? 'credits' : 'subscribe'}">${b.full ? 'Manage subscription' : 'Subscribe monthly'} ${icon('right')}</button></div>
 <small class="planTrial">${b.full ? period(b) : `<a href="#lesson">${b.credits ? 'Try lessons with ' + number(b.credits) + ' free credits' : 'Browse lessons'}</a>`}</small>
 </article>
 </div>
 <div class="planNotes"><section><h3>How much does a lesson cost?</h3><p>You’ll see the credit cost before you start. A 100-token lesson uses ${100 * terms.rates.en} credits in English or ${100 * terms.rates.si} in Sinhala. Replay it in the same language for free for ${terms.replayHours} hours.</p></section>
 <section><h3>How does renewal work?</h3><p>Your classroom balance resets to ${fullText} credits each month. Unused credits expire. You can cancel renewal anytime and keep the practical activities you’ve purchased.</p></section></div>
 </section>`;
}

export function showBalance(learner, show, safe) {
  const b = balance(learner);
  const events = wallet(learner).history.map((item) => {
    const s = courses.find((s) => s.id === item.id);
    const name =
      {
        full: 'Previous bundle',
        subscription: 'Virtual Classroom',
        renewal: 'Monthly reset',
        purchase: s?.name,
        trial: s?.lab.name,
        game: s?.lab.name,
      }[item.type] ??
      s?.title ??
      'Activity';
    const amount = item.usd
      ? '$' + number(item.usd) + ' demo'
      : item.amount
        ? (item.amount > 0 ? '+' : '') + number(item.amount)
        : 'Free game';
    const detail = item.tokens
      ? `${item.medium === 'si' ? 'Sinhala' : 'English'} · ${item.tokens} tokens × ${item.rate} · `
      : item.type === 'purchase'
        ? 'Practical World · '
        : '';
    return `<li><div>${name}<small>${detail}${stamp(item.time)}</small></div><b>${amount}</b></li>`;
  });
  show(`<section class="walletDialog">
 <div class="tag">Virtual Classroom · ${safe(learner.name)}</div>
 <h2>My credits</h2>
 ${previewInfo()}
 <div class="walletSummary">
 <div><strong>${number(b.credits)}</strong> of ${number(b.capacity)} credits</div>
 <progress value="${b.credits}" max="${b.capacity}" aria-label="Classroom credits remaining"></progress>
 <div>${period(b)}</div>
 </div>
 <p class="muted">${rates} Replays in the same language are free for ${terms.replayHours} hours.</p>
 ${b.full ? (b.bundled ? '' : `<button class="primary" data-act="renewal">${b.renewing ? 'Cancel' : 'Resume'} monthly renewal</button>`) : `<button class="primary" data-act="subscribe">Subscribe for $${terms.monthlyUSD} / month · Demo</button>`}
 <h3>Practical World</h3><p class="muted">${b.owned} purchased · ${b.remaining} free trials left. Purchased subjects stay yours.</p>
 <div class="inline"><a href="#game" class="minor">My games</a><a href="#pricing" class="minor">Pricing</a></div>
 ${events.length ? `<h3>Recent activity</h3><ul class="creditHistory">${events.join('')}</ul>` : ''}
 </section>`);
}
export function confirmPlan(
  { student, panel, show, safe, persist, refresh, tone, storage },
  changeRenewal = false,
) {
  const learner = student();
  const b = balance(learner);
  if (b.full !== changeRenewal || b.bundled) return showBalance(learner, show, safe);
  const cancel = changeRenewal && b.renewing;
  const title = changeRenewal
    ? cancel
      ? 'Cancel renewal?'
      : 'Resume renewal?'
    : 'Virtual Classroom';
  const detail = cancel
    ? `Your current credits remain available until ${stamp(b.until)}. Then you’ll return to your free balance. Your Practical World purchases stay yours.`
    : `$${terms.monthlyUSD} per month for ${fullText} classroom credits. Your balance resets to ${fullText} on each monthly renewal. Unused monthly credits expire. You can cancel renewal anytime. Practical World is sold separately.`;
  show(`<section class="walletDialog">
 <div class="tag">Subscription demo · ${safe(learner.name)}</div><h2>${title}</h2>
 <p>${detail}</p>
 <p class="muted">No money will be charged. ${storage() ? 'This demo is saved on this browser only.' : 'Storage is unavailable. Access lasts until you reload.'}</p>
 <button class="primary" id="activatePlan">${changeRenewal ? (cancel ? 'Confirm cancellation' : 'Resume monthly renewal') : 'Confirm demo subscription'}</button>
 <button class="minor" data-act="close">Go back</button>
 </section>`);
  panel.querySelector('#activatePlan').onclick = (e) => {
    e.currentTarget.disabled = true;
    if (learner !== student()) return panel.close();
    if (changeRenewal ? setRenewal(learner, !cancel) : subscribe(learner)) {
      persist();
      tone(2);
    }
    refresh();
    showBalance(learner, show, safe);
  };
}
