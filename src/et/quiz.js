import { missions as etMissions, districts as etDistricts } from './course.js';
import { questions as etQuestions, saveQuiz as saveEtQuiz } from './mcq.js';
import { drawer } from './projection.js';
import './quiz.css';

export function practicalQuiz(
  host,
  {
    learner,
    t,
    persist,
    storage,
    safe,
    model,
    practice,
    missions = etMissions,
    districts = etDistricts,
    questions = etQuestions,
    saveQuiz = saveEtQuiz,
    best = (m) => learner.etMcq?.[m.key],
    linkText = () => t('Open practical', 'ප්‍රායෝගිකයට'),
    preview = t('Equipment preview', 'උපකරණ ආදර්ශය'),
  },
) {
  const dialog = document.createElement('dialog');
  dialog.className = 'etQuiz';
  dialog.setAttribute('aria-labelledby', 'eqTitle');
  host.append(dialog);
  const find = (s) => dialog.querySelector(s);
  const title = (m) => safe(t(m.title, m.si));
  const heading = t('Practical MCQs', 'ප්‍රායෝගික බහුවරණ ප්‍රශ්න');
  const close = t('Close', 'වසන්න');

  const bestText = (m) =>
    best(m) == null ? t('Not tried', 'උත්සාහ කර නැත') : t('Best', 'හොඳම') + ' ' + best(m) + '/5';
  let zone = 0,
    station,
    items,
    index,
    choices,
    fromList;
  function frame(name, content) {
    dialog.innerHTML = `<header class="eqBar"><h2 id="eqTitle">${name}</h2><button data-close aria-label="${close}">×</button></header>${content}`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }
  function list(selected = zone) {
    zone = selected;
    const batch = missions.filter((m) => m.zone === zone);
    frame(
      heading,
      `<div class="eqLibrary"><label>${t('Workshop', 'වැඩමුළුව')}
 <select>${districts.map(([en, si], i) => `<option value="${i}" ${i === zone ? 'selected' : ''}>${String(i + 1).padStart(2, '0')} · ${t(en, si)}</option>`).join('')}</select></label>
 <p>${t('5 questions per set. Your best score counts separately from XP and stars.', 'එක් කට්ටලයකට ප්‍රශ්න 5යි. හොඳම ලකුණු XP හා තරුවලින් වෙන්ව සටහන් වේ.')}</p>
 ${batch.map((m) => `<div class="eqEntry"><button data-set="${m.id}"><small>${m.code} · ${bestText(m)}</small><strong>${title(m)}</strong><span>${t('Start quiz', 'අරඹන්න')} →</span></button><button data-practical="${m.id}">${linkText(m)} ↗</button></div>`).join('')}</div>`,
    );
    find('select').onchange = (e) => list(+e.target.value);
    find('select').focus({ preventScroll: true });
  }
  function open(id, library = false) {
    fromList = library;
    station = missions[id];
    items = questions(id, t);
    index = 0;
    choices = [];
    frame(
      `${t(...districts[station.zone])} &ensp; / &ensp; ${station.code}`,
      `<div class="eqBody"><div class="eqBench">
 ${fromList ? `<button data-library>← ${heading}</button>` : `<small>${heading}</small>`}
 <h3>${title(station)}</h3>
 <canvas width="840" height="640" aria-label="${title(station)}"></canvas>
 <span class="eqCaption">${preview}</span>
 <div class="eqSetup"><small>${t('Test conditions', 'පරීක්ෂණ තත්ත්ව')}</small>${safe(items.find((q) => q.setup)?.setup ?? '')}</div>
 </div><div class="eqPaper"></div></div>`,
    );
    drawer(find('canvas'))(model(station));
    question();
  }
  function paper(html) {
    find('.eqPaper').innerHTML = html;
    dialog.scrollTop = 0;
    find('.eqPaper h3').focus({ preventScroll: true });
  }
  function readings(q) {
    return q.rows.length
      ? `<table>${q.rows.map(([x, y], i) => `<tr><th>${safe(x)}</th>${i === 0 && q.rows.length > 2 ? `<th>${safe(y)}</th>` : `<td>${safe(y)}</td>`}</tr>`).join('')}</table>`
      : '';
  }
  function question() {
    const q = items[index];
    find('.eqSetup').hidden = !q.setup;
    paper(`<div class="eqStep"><small>${q.type}</small><b>${index + 1} / ${items.length}</b></div>
 <div class="eqTrack" aria-hidden="true">${items.map((item, i) => `<i class="${i === index ? 'now' : i > index ? '' : choices[i] === item.answer ? 'eqCorrect' : 'eqWrong'}"></i>`).join('')}</div>
 <h3 tabindex="-1">${safe(q.prompt)}</h3>
 ${readings(q)}
 <div class="eqOptions ${q.rows.length > 2 ? 'eqLetters' : ''}">${q.options.map((opt, i) => `<button data-pick="${i}">${q.rows.length <= 2 ? `<span>${'ABCDEF'[i]}</span>` : ''}${safe(opt)}</button>`).join('')}</div>
 <div class="eqFeedback" role="status"></div>`);
  }
  const score = () => choices.filter((v, i) => items[i].answer === v).length;
  function respond(i) {
    const q = items[index];
    if (choices.length !== index) return;
    choices.push(q.options[i]);
    const correct = choices[index] === q.answer;
    const last = index === items.length - 1;
    if (last) {
      saveQuiz(learner, station, score());
      persist();
    }
    find('.eqOptions')
      .querySelectorAll('button')
      .forEach((button, k) => {
        button.disabled = true;
        if (q.options[k] === q.answer) button.classList.add('eqCorrect');
        else if (k === i) button.classList.add('eqWrong');
      });
    const feedback = find('.eqFeedback');
    feedback.innerHTML = `<div class="eqReason ${correct ? 'eqCorrect' : 'eqWrong'}"><strong>${correct ? t('✓ Correct', '✓ නිවැරදියි') : t('Incorrect. Correct answer', 'පිළිතුර වැරදියි. නිවැරදි පිළිතුර') + ' · ' + safe(q.answer)}</strong>${safe(q.reason)}</div>
 <button class="eqPrimary" data-forward>${last ? t('View score', 'ලකුණු බලන්න') : t('Next question', 'ඊළඟ ප්‍රශ්නය')} →</button>`;
    find('[data-forward]').focus({ preventScroll: true });
    feedback.scrollIntoView({ block: 'nearest' });
  }
  function result() {
    find('.eqSetup').hidden = false;
    const misses = items
      .map((q, i) =>
        choices[i] === q.answer
          ? ''
          : `<details><summary>${i + 1}. ${safe(q.prompt)}</summary>${readings(q)}<p>${t('Your answer', 'ඔබේ පිළිතුර')} · ${safe(choices[i])}</p><b>${t('Correct answer', 'නිවැරදි පිළිතුර')} · ${safe(q.answer)}</b><p>${safe(q.reason)}</p></details>`,
      )
      .join('');
    paper(`<small>${t('Quiz complete', 'ප්‍රශ්න අවසන්')}</small>
 <h3 tabindex="-1" class="eqScore">${score()} / ${items.length}</h3><p>${bestText(station)} ${storage() ? '' : t('· Session only', '· මෙම සැසියට පමණි')}</p>
 ${misses ? `<h4>${t('Review mistakes', 'වැරදි නැවත බලන්න')}</h4>${misses}` : `<p>${t('All five answers are correct.', 'පිළිතුරු පහම නිවැරදියි.')}</p>`}
 <button class="eqPrimary" data-again>${t('Try again', 'නැවත උත්සාහ කරන්න')} ↻</button>
 <button class="eqReturn" ${fromList ? 'data-library' : 'data-close'}>← ${fromList ? heading : t('Return to activity', 'ක්‍රියාකාරකමට ආපසු')}</button>`);
  }
  dialog.onclose = () => {
    if (!dialog.open) dialog.replaceChildren();
  };
  dialog.onkeydown = (e) => e.stopPropagation();
  dialog.onclick = (e) => {
    e.stopPropagation();
    const b = e.target.closest('button');
    if (!b || b.disabled) return;
    const d = b.dataset;
    if ('close' in d) dialog.close();
    else if ('library' in d) list();
    else if ('set' in d) open(+d.set, true);
    else if ('practical' in d) {
      dialog.close();
      practice(missions[+d.practical]);
    } else if ('pick' in d) respond(+d.pick);
    else if ('forward' in d) {
      if (++index === items.length) result();
      else question();
    } else if ('again' in d) open(station.id, fromList);
  };
  return {
    list,
    open,
    dispose() {
      dialog.close();
      dialog.remove();
    },
  };
}
