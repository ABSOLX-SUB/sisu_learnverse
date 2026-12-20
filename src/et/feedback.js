// Corrections are based on the current simulation state, never the shuffled button order.
export function workshopCorrection(action, choice, done, t) {
  const local = (s) => {
    const [en, si = en] = s.split(' / ');
    return t(en, si);
  };
  const reason = local(action.reason);
  if (action.kind === 'reading')
    return {
      given: choice + ' ' + action.unit,
      answer: action.target + ' ' + action.unit,
      reason,
      retry: t(
        'Check the units and enter the corrected value.',
        'ඒකක පරීක්ෂා කර නිවැරදි අගය ඇතුළත් කරන්න.',
      ),
    };
  if (action.kind === 'tool') {
    return {
      given: local(action.options[choice]),
      answer: local(action.options[0]),
      reason,
      retry: t('Choose the correct option to continue.', 'ඉදිරියට යාමට නිවැරදි පිළිතුර තෝරන්න.'),
    };
  }
  if (action.kind === 'dial') {
    const unit = action.unit === '×' ? t('strokes', 'වරක්') : action.unit;
    const display = (v) => (unit ? `${v} ${unit}` : String(v));
    const difference = display(Number(Math.abs(action.target - choice).toFixed(2)));
    return {
      given: display(choice),
      answer: display(action.target),
      reason,
      retry:
        choice === action.target
          ? t('The reading matches. Check your measurement.', 'අගය නිවැරදියි. මිනුම පරීක්ෂා කරන්න.')
          : choice < action.target
            ? t(
                `Increase your reading by ${difference} and check again.`,
                `අගය ${difference} කින් වැඩි කර නැවත පරීක්ෂා කරන්න.`,
              )
            : t(
                `Decrease your reading by ${difference} and check again.`,
                `අගය ${difference} කින් අඩු කර නැවත පරීක්ෂා කරන්න.`,
              ),
    };
  }
  if (action.kind === 'switches') {
    if (action.describe)
      return {
        given: action.describe(choice, t),
        answer: action.describe(action.target, t),
        reason,
        retry: action.retry(choice, action.target, t),
      };
    const state = (v) =>
      action.labels
        ? action.labels
            .map((label, i) => label + ' = ' + (action.states?.[(v >> i) & 1] ?? (v >> i) & 1))
            .join(' · ')
        : [
            v & 1 ? t('Coil closed', 'දඟර පථය වසා ඇත') : t('Coil open', 'දඟර පථය විවෘතයි'),
            v & 2 ? t('load closed', 'භාර පථය වසා ඇත') : t('load open', 'භාර පථය විවෘතයි'),
          ].join(' · ');
    const change = choice ^ action.target;
    return {
      given: state(choice),
      answer: state(action.target),
      reason,
      retry:
        change === 0
          ? t('The paths match. Check the circuit.', 'පථ නිවැරදියි. පරිපථය පරීක්ෂා කරන්න.')
          : change === 3
            ? t('Toggle both switches and check again.', 'ස්විච දෙකම මාරු කර නැවත පරීක්ෂා කරන්න.')
            : action.labels
              ? t(
                  `Toggle only ${action.labels[change - 1]} and check again.`,
                  `${action.labels[change - 1]} පමණක් මාරු කර නැවත පරීක්ෂා කරන්න.`,
                )
              : change === 1
                ? t(
                    'Toggle just the coil button and check again.',
                    'දඟර බොත්තම පමණක් මාරු කර නැවත පරීක්ෂා කරන්න.',
                  )
                : t(
                    'Toggle just the load path and check again.',
                    'භාර පථය පමණක් මාරු කර නැවත පරීක්ෂා කරන්න.',
                  ),
    };
  }
  const empty = Array.from({ length: action.count }, (_, i) => i).find((i) => !done.includes(i));
  return {
    given: action.pads?.[choice] ?? String(choice + 1),
    answer: action.pads?.[empty] ?? String(empty + 1),
    reason,
    retry: local(action.hint),
  };
}

export function planCorrection(m, cursor, choice, t) {
  const step = t('Step', 'පියවර');
  return {
    given: m.steps[choice],
    answer: `${step} ${cursor + 1} · ${m.steps[cursor]}`,
    reason:
      m.why ||
      t(
        'This action prepares the model for the operation you selected.',
        'ඔබ තේරූ කාර්යයට පෙර මේ පියවරෙන් ආකෘතිය සූදානම් කළ යුතුයි.',
      ),
    retry: t(
      `Choose the highlighted action for step ${cursor + 1}. Your selection comes later.`,
      `${cursor + 1} වන පියවරට වර්ණයෙන් දැක්වෙන ක්‍රියාව තෝරන්න. ඔබ තේරූ ක්‍රියාව යෙදෙන්නේ ඉන් පසුවයි.`,
    ),
  };
}

export function instrumentCorrection(a, position, choice, t) {
  const measuring = choice == null;
  const x = measuring ? a.goal : a.probe;
  const result = a.read(x);
  const given = measuring
    ? `${a.input} = ${a.values[position]} → ${a.output} = ${a.read(a.values[position])}`
    : String(choice);
  const answer = measuring ? `${a.input} = ${x}` : `${a.output} = ${result}`;
  const working = a.working
    ? a.working.replaceAll('{x}', x) + ' → ' + result
    : `${a.input} = ${x} → ${a.output} = ${result}`;
  return {
    given,
    answer,
    reason: a.rule,
    working,
    retry: measuring
      ? t(
          `Set the input to ${x} and record the reading again.`,
          `ආදානය ${x} ලෙස සකසා පාඨාංකය නැවත සටහන් කරන්න.`,
        )
      : t(
          `Select ${result} to finish this prediction.`,
          `මෙම අනුමානය සම්පූර්ණ කිරීමට ${result} තෝරන්න.`,
        ),
  };
}

// One live region per question. Keep it visible while the student adjusts the controls.
export function showCorrection(host, correction, t, button) {
  const { given, answer, reason, working, retry } = correction;
  host.replaceChildren();
  const card = document.createElement('div');
  card.className = 'etCorrection';
  function line(tag, value) {
    const row = document.createElement(tag);
    row.textContent = value;
    card.append(row);
  }
  line('span', t('Your answer', 'ඔබේ පිළිතුර') + ' · ' + given);
  line('strong', t('Correct answer', 'නිවැරදි පිළිතුර') + ' · ' + answer);
  line('div', reason);
  if (working) line('code', working);
  line('b', retry);
  host.append(card);
  if (button) {
    button.classList.add('etCorrectChoice');
    button.focus({ preventScroll: true });
  }
  card.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
