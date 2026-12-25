import { mockHistory, mockFocus } from './mock-data.js';
import { topics } from './revision-data.js';
import { items } from './paper-one-data.js';
import { ictUnits } from './guide.js';

export function historyCard(mock, t, compact = false) {
  const { rows, count, best, delta } = mockHistory(mock);
  if (!rows.length) return '';
  const date = new Intl.DateTimeFormat(t('en-GB', 'si-LK'), {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
  const change =
    delta === null
      ? t('First score', 'පළමු ලකුණු')
      : delta === 0
        ? t('No change', 'වෙනසක් නැත')
        : (delta > 0 ? '+' : '') + delta + ' ' + t('vs previous', 'පෙරට සාපේක්ෂව');
  const row = (s) => `<div class="mhRow">
    <div><b>#${Number(s.number)}</b> ${Number.isFinite(s.date) ? date.format(s.date) : ''}</div>
    <div class="mhBar" aria-hidden="true"><i style="width:${Number(s.first)}%"></i><i style="width:${Number(s.second)}%"></i><i style="width:${Number(s.written)}%"></i></div>
    <strong>${Number(s.total)}/100</strong>
    <small>I · ${Number(s.first)}/50 &nbsp; II · ${Number(s.second)}/25 &nbsp; ${t('Self', 'ස්වයං')} · ${Number(s.written)}/25</small>
    </div>`;
  return `<section class="mhCard ${compact ? 'idPanel' : ''}">
    <div class="mhTop"><h3>${t('Mock exam history', 'ආදර්ශ විභාග ඉතිහාසය')}</h3><b>★ ${t('Best', 'හොඳම')} ${best}/100</b></div>
    <div class="mhLast"><strong>${Number(rows[0].total)}/100</strong><span>${t('Latest', 'නවතම')} · ${change}</span></div>
    <details ${compact ? '' : 'open'}><summary>${t('Recent scores', 'මෑත ලකුණු')} · ${rows.length}/${Number(count)}</summary>
    <div class="mhKey"><span>I</span><span>II · ${t('Short', 'කෙටි')}</span><span>${t('Self-assessed', 'ස්වයං ඇගයීම')}</span></div>
    ${rows.map(row).join('')}</details>
    </section>`;
}

export function focusPanel(mock, t) {
  const focus = mockFocus(mock);
  if (!focus) return '';
  const { question, topic, low } = focus;
  const q =
    question == null
      ? ''
      : `<button data-mock="focusFirst"><b>${t('Paper I', 'I පත්‍රය')} · Q${question + 1}</b><span>${ictUnits[items[question].unit - 1][t('en', 'si')]}</span> →</button>`;
  const c =
    topic == null
      ? ''
      : `<button data-mock="focusSecond"><b>${t('Paper II', 'II පත්‍රය')} · ${low}/10</b><span>${t(...topics[topic].title.split('~'))}</span> →</button>`;
  if (!q && !c) return '';
  return `<section class="mhFocus"><h3>${t('What to revise next', 'ඊළඟට පුනරීක්ෂණය කරන්න')}</h3>${q + c}</section>`;
}
