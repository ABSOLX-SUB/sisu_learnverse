// A is the first switch (mask 1) and the leftmost printed digit.
export const row = (v) => [v & 1, (v >> 1) & 1, (v >> 2) & 1].join('');
export const maskForRow = (n) => ((n & 1) << 2) | (n & 2) | ((n & 4) >> 2);
export function gates(v, xor) {
  const [a, b, c] = [v & 1, (v >> 1) & 1, (v >> 2) & 1];
  const x = xor ? a ^ b : a | b;
  return { a, b, c, x, y: xor ? x ^ c : x | c };
}

// The two inputs occupy bits 0 and 1. Bit 2 stores the settled feedback output.
export function toggleLatch(v, mask) {
  const pins = (v ^ mask) & 3;
  return pins | (pins & 2 && (pins & 1 || v & 4) ? 4 : 0);
}
export const latchText = (v) => `S = ${v & 1} · E = ${(v >> 1) & 1} · Q = ${(v >> 2) & 1}`;
export function latchRetry(v, target, t) {
  const changed = v ^ target;
  if (!changed) return t('The states match. Check the circuit.', 'තත්ත්ව ගැළපේ. පරිපථය පරීක්ෂා කරන්න.');
  // Breadth-first search gives a valid sequence even after the learner resets Q by accident.
  const queue = [[v, []]],
    seen = new Set([v]);
  for (const [current, path] of queue) {
    for (const mask of [1, 2]) {
      const next = toggleLatch(current, mask);
      if (seen.has(next)) continue;
      const moves = [...path, mask === 1 ? 'S' : 'E'];
      if (next === target)
        return t(
          `Toggle ${moves.join(' → ')} and check again.`,
          `${moves.join(' → ')} මාරු කර නැවත පරීක්ෂා කරන්න.`,
        );
      queue.push([next, moves]);
      seen.add(next);
    }
  }
}
export function timer(cap) {
  // RA = RB = 10 kΩ in astable mode. R = 100 kΩ for the one-shot. Time in ms.
  const high = 0.693 * 20 * cap,
    low = 0.693 * 10 * cap;
  return { high, low, period: high + low, width: 110 * cap };
}
export function counter(edges) {
  return { binary: edges % 16, decimal: edges % 10 };
}
export function divide(n) {
  return { hz: 50 / 10 / n, seconds: n / 5 };
}

export function digitalState(id, s, v) {
  switch (id) {
    case 51:
    case 53:
    case 83: {
      const exam = id === 83;
      const quiz = exam && s >= 1 && s <= 8;
      const bits = quiz
        ? maskForRow(s - 1)
        : exam
          ? s === 9 || s === 10
            ? v
            : 5
          : s < 3
            ? v
            : id === 51
              ? 3
              : 7;
      return { bits, ...gates(bits, id !== 51), quiz: exam && s <= 8, exam };
    }
    case 52:
      return { bits: s >= 4 ? 2 : v };
    case 54: {
      const cap = s === 1 ? Math.max(10, Math.min(30, v)) : 10;
      return { ...timer(cap), cap, single: s >= 2 };
    }
    case 55: {
      const edges = s === 0 || s === 2 ? v : s === 1 ? 10 : 16;
      return { ...counter(edges), edges };
    }
    case 56: {
      const divisor = s === 2 ? Math.max(1, Math.min(10, v)) : s >= 3 ? 5 : 1;
      return { divisor, ...divide(divisor) };
    }
  }
}
