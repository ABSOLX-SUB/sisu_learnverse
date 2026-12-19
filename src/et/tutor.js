import { settings, teachers } from '../faculty.js';
import { presenter } from '../presenter.js';
import { writeAnswer } from '../board.js';
import { browserTeacher } from '../browserTeacher.js';
import { hostedPreview } from '../hosting.js';

export function coach(host, learner, si, still, current) {
  const { teacher, difficulty } = settings(learner);
  const who = teachers[teacher];
  const t = (en, s) => (si ? s : en);
  const device = hostedPreview ? browserTeacher() : null;
  let player,
    request,
    previous = [],
    lastText = '',
    correction = '';
  host.innerHTML = `<div class="etFace"><img src="${who.portrait}" alt=""></div>
    <div class="etChat"><div class="etBy"><b>${who.name}</b><span>${t('AI teacher', 'AI ගුරුවරයා')}</span>
    <button data-help="read" hidden>${t('Listen', 'අසන්න')}</button></div>
    <div class="etReply" aria-live="polite"></div>
    <div class="etHelp"><button data-help="why">${t('Explain this', 'පැහැදිලි කරන්න')}</button><button data-help="hint">${t('Hint', 'ඉඟියක්')}</button></div>
    <form><input required maxlength="420" aria-label="Ask your teacher" placeholder="${t('Ask about this experiment…', 'ප්‍රශ්නයක් අසන්න…')}"><button aria-label="Send question">↑</button></form>
    <small>${t('Simulation only. Check AI answers with your teacher.', 'අනුකරණයක් පමණි. පිළිතුරු ගුරුවරයා සමඟ තහවුරු කරන්න.')}</small></div>`;
  const find = (s) => host.querySelector(s);
  const read = find('[data-help="read"]');
  const reply = find('.etReply');
  function say(text) {
    lastText = text;
    reply.textContent = text;
    read.hidden = !text;
  }
  function clear(resetStep = true) {
    if (resetStep) correction = '';
    request?.abort();
    request = null;
    player?.stop();
    previous = [];
    say('');
    if (resetStep) find('input').value = '';
    find('form button').disabled = false;
  }
  function hint(type) {
    if (correction && type === 'why') return correction;
    const { m, a, stage, cursor, repair } = current();
    if (repair) return type === 'why' ? repair.why : repair.hint;
    if (!m)
      return t(
        'Choose a building, then select a practical. Plan the method, adjust the model and predict a new reading.',
        'ගොඩනැගිල්ලක් හා ක්‍රියාකාරකමක් තෝරන්න. පියවර සකසා ආකෘතිය වෙනස් කර ප්‍රතිඵලය අනුමාන කරන්න.',
      );
    if (type === 'why') return [m.why, a.rule].filter(Boolean).join(' ');
    return stage === 0 ? m.steps[cursor] : [a.rule, m.mistake].filter(Boolean).join(' ');
  }
  host.onclick = (e) => {
    const type = e.target.closest('button')?.dataset.help;
    if (!type) return;
    if (type === 'read') {
      player ??= presenter(find('.etFace'), still, (on, error) => {
        read.textContent = on ? t('Mute', 'නිහඬ කරන්න') : t('Listen', 'අසන්න');
        if (error) read.textContent = t('Voice unavailable', 'හඬ නොමැත');
      });
      if (!find('.etFace canvas')) player.select(who);
      player.read(lastText, /[\u0d80-\u0dff]/.test(lastText));
      return;
    }
    const explanation = hint(type);
    clear(false);
    say(explanation);
  };
  find('form').onsubmit = async (e) => {
    e.preventDefault();
    const question = find('input').value.trim();
    if (!question || request) return;
    const { m, a, stage, position, cursor, repair } = current();
    if ((!m && !repair) || /^(hint|help|ඉඟියක්)$/i.test(question)) return say(hint('hint'));
    if (/^(why|explain( this)?|ඇයි)\??$/i.test(question)) return say(hint('why'));
    player?.stop();
    const owner = (request = new AbortController());
    const signal = owner.signal;
    const report = (s) => {
      if (!signal.aborted) reply.textContent = s;
    };
    const options = {
      subject: 'Engineering Technology',
      level: difficulty,
      medium: si ? 'si' : 'en',
      style: who.style,
      focus: 'examples',
      history: previous,
    };
    const task =
      correction ||
      (repair
        ? repair.description
        : stage === 0
          ? 'Next simulated step: ' + m.steps[cursor]
          : stage === 1
            ? `${a.input} = ${a.values[position]}, ${a.output} = ${a.read(a.values[position])}. Target: ${a.target}`
            : stage === 2
              ? `Guide the student to predict ${a.output} for ${a.input} = ${a.probe} without giving the final answer`
              : `Explain why ${a.input} = ${a.probe} gives ${a.output} = ${a.correct}`);
    const context = `Virtual school model only. Keep the discussion inside the simulation. ${repair ? repair.why : [m.title, m.why, a.rule].join(' ')} ${task}. Student asks: ${question}`;
    read.hidden = true;
    find('form button').disabled = true;
    report(t('Thinking…', 'සිතමින්…'));
    try {
      const result = device
        ? await device.answer(
            context,
            { ...options, subject: { name: options.subject, source: 'et-lab' }, si },
            {
              signal,
              report,
              stream: report,
              confirmModel: () =>
                window.confirm(
                  t(
                    'Download the optional AI teacher (about 407 MB) for this browser? Your questions stay on this device. Hints work without it.',
                    'AI ගුරුවරයා සඳහා 407 MB පමණ බාගන්නද? ඉඟි සඳහා බාගැනීමක් අවශ්‍ය නැත.',
                  ),
                ),
            },
          )
        : await writeAnswer(context, options, signal, report);
      if (signal.aborted) return;
      if (!result) return say(hint('why'));
      const answer = [...new Set(result.flatMap((s) => [s.note, s.voice]).filter(Boolean))].join(' ');
      previous = [{ q: question, a: answer }];
      say(answer);
      find('input').value = '';
    } catch {
      if (!signal.aborted) say(t('AI unavailable. Station guide — ', 'AI සේවාව නොමැත. ') + hint('why'));
    } finally {
      if (owner === request) {
        request = null;
        find('form button').disabled = false;
      }
    }
  };
  return {
    clear,
    correct({ answer, reason, working }) {
      clear(false);
      correction = [answer, reason, working].filter(Boolean).join(' · ');
    },
    dispose() {
      clear();
      player?.dispose();
      device?.dispose();
    },
  };
}
