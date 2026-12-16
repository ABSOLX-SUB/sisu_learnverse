// Each follow-up has one older parent. Legacy conversations default to chronological order.
export function ancestry(turns, index) {
  const path = [];
  while (index > 0 && index <= turns.length) {
    const turn = turns[index - 1];
    path.unshift(turn);
    index =
      Number.isInteger(turn.parent) && turn.parent >= 0 && turn.parent < index
        ? turn.parent
        : index - 1;
  }
  return path;
}
