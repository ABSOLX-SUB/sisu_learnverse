export function lessonTools(t) {
  const text = (pair) => t(...pair.split('~'));
  const pick = (label, prompt, choices, answer, why) => ({
    label: text(label),
    prompt: text(prompt),
    choices: choices.map(text),
    answer,
    why: text(why),
  });
  const mark = (label, prompt, choices, answer, why) => ({
    ...pick(label, prompt, choices, answer, why),
    marked: true,
  });
  const set = (label, prompt, min, max, step, start, unit, answer, why) => ({
    label: text(label),
    prompt: text(prompt),
    dial: { min, max, step, start, unit },
    answer,
    why: text(why),
  });
  const lesson = (name, intro, steps, frames) => ({
    name: text(name),
    intro: text(intro),
    steps,
    demo: frames.map((i) => [i, steps[i].answer, steps[i].why]),
  });
  return { pick, mark, set, lesson };
}
