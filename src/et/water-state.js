// ET Practicals pp. 72, 78 and 82. Dimensions in mm, times in seconds.
export const cut = (gap, depth) => gap + 2 * depth;
export const exam = [270, 410].map((gap) => cut(gap, 18));
export const volume = 1.5;
export const rate = (seconds) => (60 * volume) / seconds;
export const runs = [
  [15, 18],
  [22.5, 30],
];
export const means = runs.map(([a, b]) => (rate(a) + rate(b)) / 2);
export const saved = (minutes) => (means[0] - means[1]) * minutes;

// A upstream master, B tap, C shower. The two branches share one supply.
export const sockets = () => [
  [-1.72, 1.16, -0.65],
  [0.88, 1.88, -0.65],
  [-0.38, 2.31, -0.38],
];
export function outlets(mask) {
  return { tap: (mask & 3) === 3, shower: (mask & 5) === 5 };
}
export const routeText = (mask, t) => {
  const { tap, shower } = outlets(mask);
  return tap && shower
    ? t('Both outlets', 'පිටවුම් දෙකම')
    : tap
      ? t('Tap only', 'කරාමය පමණි')
      : shower
        ? t('Shower only', 'ජල මල පමණි')
        : t('No flow', 'ජලය ගලන්නේ නැත');
};
export function waterState(id, step, value = 0, done = []) {
  if (id === 77) {
    const setting = step >= 2 ? 1 : 0;
    const duration = runs[setting][0];
    const elapsed = step === 0 || step === 2 ? value : duration;
    return {
      setting,
      elapsed,
      litres: (volume * elapsed) / duration,
      filling: elapsed > 0 && elapsed !== duration,
    };
  }
  const mock = id === 85;
  const fitting = mock ? 4 : 3;
  const tracing = step >= 5 && step <= (mock ? 5 : 7);
  const connected = (i) => step > fitting || (step === fitting && done.includes(i));
  // The mock exam is a dry trace. Only the practical runs simulated water.
  const mask = tracing ? value : step < 5 ? 0 : 6;
  return {
    mock,
    mask,
    ...outlets(mask),
    leak: !mock && step === 7 && Boolean(mask & 1),
    main: connected(0),
    branch: connected(1),
    measuring: !mock && step === 1,
    length: !mock && step === 1 ? value : cut(350, 20),
  };
}
