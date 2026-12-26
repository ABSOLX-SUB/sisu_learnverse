import { recordStudy } from './activity.js';
import { sections, jobs } from './exam.js';

export function scorePaper(answers) {
  const marks = sections.map(
    ({ items }, q) => items.filter((_, i) => answers[q * 10 + i] === 0).length,
  );
  return { marks, total: marks.reduce((a, b) => a + b, 0) };
}
export function openPaper(t, save, persist, storage) {
  const tr = (s) => t(...s.split('~'));
  const dialog = document.createElement('dialog');
  dialog.className = 'ictPaper';
  dialog.setAttribute('aria-label', t('ICT practice paper', 'ICT පුහුණු ප්‍රශ්න පත්‍රය'));
  document.body.append(dialog);
  const fresh = () => ({ q: 0, answers: {}, seconds: 0, done: false });
  let paper = (save.ictPaper ??= fresh());
  let last = Date.now(),
    confirming = false;
  const tick = () => {
    if (!paper.done) {
      const elapsed = Math.max(0, Math.floor((Date.now() - last) / 1000));
      paper.seconds += elapsed;
      last += elapsed * 1000;
    }
    const label = dialog.querySelector('time');
    if (label)
      label.textContent =
        Math.floor(paper.seconds / 60) +
        ':' +
        String(paper.seconds % 60).padStart(2, '0') +
        ' / 60:00';
  };
  const timer = setInterval(tick, 1000);

  function write() {
    tick();
    persist();
  }
  window.addEventListener('pagehide', write);
  function close() {
    if (!dialog.isConnected) return;
    clearInterval(timer);
    window.removeEventListener('pagehide', write);
    write();
    dialog.close();
    dialog.remove();
  }
  dialog.oncancel = (e) => {
    e.preventDefault();
    close();
  };
  const count = (q) =>
    sections[q].items.filter((_, i) => Number.isInteger(paper.answers[q * 10 + i])).length;
  function refresh() {
    dialog
      .querySelectorAll('[data-q] small')
      .forEach((el, i) => (el.textContent = count(i) + '/10'));
    dialog.querySelector('.ipCount').textContent =
      Object.keys(paper.answers).length + '/40 ' + t('answered', 'පිළිතුරු දී ඇත');
  }
  function draw() {
    const { q, answers, done } = paper;
    const { marks, total } = scorePaper(answers);
    const { intro, data, items } = sections[q];
    const final = q === 3;
    const answered = Object.keys(answers).length;
    dialog.innerHTML = `<div class="ipHeader"><b>ICT · ${t('Practice paper', 'පුහුණු ප්‍රශ්න පත්‍රය')}</b><time></time><button data-close aria-label="${t('Close', 'වසන්න')}">×</button></div>
 <div class="ipNav">${jobs.map((job, i) => `<button data-q="${i}" aria-pressed="${i === q}">Q${i + 1} <small>${done ? marks[i] : count(i)}/10</small></button>`).join('')}</div>
 <article tabindex="-1">
 ${done ? `<div class="ipAside" role="status"><strong>${t('Score', 'ලකුණු')} ${total}/40</strong> · ${t('Best', 'හොඳම ලකුණු')} ${save.ictPaperBest}/40</div>` : ''}
 <div class="ipMeta">Q${q + 1} · ${t('Guide p. ', 'පිටුව ')}${jobs[q].page} · ${t('10 marks · Suggested time 15 min', 'ලකුණු 10 · යෝජිත කාලය විනාඩි 15')}</div>
 <h2>${tr(jobs[q].name)}</h2><p>${tr(intro)}</p><pre></pre>
 ${items
   .map(([prompt, , , , why], i) => {
     const key = q * 10 + i,
       selected = answers[key];
     const order = [
       [2, 0, 1],
       [1, 2, 0],
       [0, 2, 1],
       [2, 1, 0],
       [1, 0, 2],
       [0, 1, 2],
     ][[1, 4, 2, 0, 5, 3, 4, 2, 3, 0][(i + q * 3) % 10]];
     return `<fieldset><legend>${i + 1}. ${tr(prompt)}</legend><div>${order.map((v) => `<label class="${done ? (v === 0 ? 'ipRight' : v === selected ? 'ipWrong' : '') : ''}"><input type="radio" name="${key}" value="${v}" ${v === selected ? 'checked' : ''} ${done ? 'disabled' : ''}><span></span></label>`).join('')}</div>
 ${done ? `<p><b>${selected === 0 ? t('Correct', 'නිවැරදියි') : selected == null ? t('Unanswered', 'පිළිතුරු දී නැත') : t('Incorrect', 'වැරදියි')} · ${selected === 0 ? 1 : 0}/1</b> · ${t('Answer', 'පිළිතුර')} <strong></strong><br>${tr(why)}</p>` : ''}</fieldset>`;
   })
   .join('')}</article>
 <div class="ipFooter">${
   confirming
     ? `<span>${40 - answered} ${t('unanswered. Submit for marking?', 'කට පිළිතුරු දී නැත. ලකුණු බලමුද?')}</span><button data-cancel>${t('Go back', 'ආපසු')}</button><button data-submit>${t('Submit paper', 'භාර දෙන්න')}</button>`
     : `
 <div><b class="ipCount">${done ? total + '/40' : ''}</b><small>${storage() ? t('Saved on this device', 'මෙම උපාංගයේ සුරැකිණි') : t('Session only', 'මෙම සැසියට පමණි')}</small></div>
 ${q ? '<button data-prev>← Q' + q + '</button>' : ''}
 ${done ? '<button data-retry>' + t('Retake', 'නැවත කරන්න') + '</button>' : ''}
 ${!final ? '<button data-next>' + t('Next', 'ඊළඟ') + ' →</button>' : done ? '<button data-close>' + t('Close', 'වසන්න') + '</button>' : '<button data-finish>' + t('Finish', 'අවසන් කරන්න') + '</button>'}`
 }</div>`;
    dialog.querySelector('pre').textContent = data;
    dialog.querySelectorAll('fieldset').forEach((field, i) => {
      for (const input of field.querySelectorAll('input'))
        input.nextElementSibling.textContent = tr(items[i][1 + Number(input.value)]);
      if (done) field.querySelector('strong').textContent = tr(items[i][1]);
    });
    if (!done && !confirming) refresh();
    tick();
    if (dialog.open) dialog.querySelector(confirming ? '[data-cancel]' : 'article').focus();
  }
  dialog.onchange = (e) => {
    if (paper.done || e.target.type !== 'radio') return;
    paper.answers[e.target.name] = Number(e.target.value);
    recordStudy(save);
    write();
    if (confirming) {
      confirming = false;
      draw();
    } else refresh();
  };
  dialog.onclick = (e) => {
    const a = e.target.closest('button')?.dataset;
    if (!a) return;
    if ('close' in a) return close();
    confirming = 'finish' in a;
    if ('q' in a) paper.q = Number(a.q);
    if ('next' in a) paper.q++;
    if ('prev' in a) paper.q--;
    if ('submit' in a) {
      tick();
      paper.done = true;
      paper.q = 0;
      save.ictPaperBest = Math.max(save.ictPaperBest ?? 0, scorePaper(paper.answers).total);
    }
    if ('retry' in a) {
      last = Date.now();
      paper = save.ictPaper = fresh();
    }
    write();
    draw();
  };
  draw();
  dialog.showModal();
  return close;
}
