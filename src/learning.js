export const approaches = {
  theory: {
    label: 'Theory first',
    detail: 'Start with the concept and explain why it works before using an example.',
    instruction:
      'Lead with the core concept and its meaning. Explain the principle and why it works before giving a brief illustration.',
  },
  examples: {
    label: 'Worked examples',
    detail: 'Follow a worked example and connect each step to the underlying idea.',
    instruction:
      'Teach through a worked example. Explain why each step follows and connect it to the underlying idea.',
  },
  revision: {
    label: 'Revision',
    detail: 'Review the key facts, important formulas and common mistakes.',
    instruction:
      'Use compact revision notes with the essential idea, key facts and a common misconception if relevant.',
  },
};
export const sizes = [10, 11, 12, 13, 14, 15];
export function learningPreferences(learner) {
  const { focus, fontSize } = learner.classroom ?? {};
  return {
    focus: Object.hasOwn(approaches, focus) ? focus : 'theory',
    fontSize: sizes.includes(fontSize) ? fontSize : 14,
  };
}
export function teachingInstruction(focus) {
  return (Object.hasOwn(approaches, focus) ? approaches[focus] : approaches.theory).instruction;
}
export function sizeSelect(size) {
  return `<label class="sizeChoice" title="Whiteboard font size"><span aria-hidden="true">Aa</span><select name="fontSize" aria-label="Whiteboard font size">${sizes.map((n) => `<option value="${n}" ${size === n ? 'selected' : ''}>${n} pt</option>`).join('')}</select></label>`;
}
export function focusOptions(selected) {
  return Object.entries(approaches)
    .map(
      ([key, item]) =>
        `<option value="${key}" ${key === selected ? 'selected' : ''}>${item.label}</option>`,
    )
    .join('');
}
