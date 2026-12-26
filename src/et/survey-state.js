// Dimensions are in metres. Positive offsets are to the right when facing B.
export const mmOnPlan = (metres, scale) => (metres * 1000) / scale;
export const rad = (angle) => (angle * Math.PI) / 180;
export const opposite = (base, degrees) => base * Math.tan(rad(degrees));
export const treeHeight = (base, degrees) => 1.5 + opposite(base, degrees);
export const fixed = (v, d = 2) => Number(v.toFixed(d));
export const site = { A: [0, 1.56], B: [0, -1.56], T: [1.86, -0.52], H: [-1.66, 0.34] };
export const plot = { A: [-2.25, 0.54], B: [2.25, 0.54], C: [0.63, -1.62], D: [0.63, 1.62] };
// Page 82, station G. Use millimetres for the closure calculation.
export const observations = {
  benchmark: 50000,
  back: 1230,
  intermediate: 1540,
  fore: 1890,
  newBack: 960,
  last: 1100,
  known: 49205,
};
export function levelBook({ benchmark, back, intermediate, fore, newBack, last, known }) {
  const hi = benchmark + back,
    p = hi - intermediate,
    cp = hi - fore,
    second = cp + newBack,
    end = second - last;
  return { hi, p, cp, second, end, change: back + newBack - fore - last, error: end - known };
}
export const book = levelBook(observations);
export function surveyState(id, s, v) {
  switch (id) {
    case 58:
      return { sketch: true };
    case 59:
      return { chain: s === 0 ? v : 12, offset: s === 0 ? 0 : s === 1 ? v : 3 };
    case 60:
      return { distance: s < 2 ? 10 : 7, angle: s === 0 || s === 2 ? v : s === 1 ? 35 : 45 };
    case 61:
      return { turn: s === 0 ? v : 90, angle: s === 1 ? v : s > 1 ? 40 : 0 };
    case 62:
      return { baseline: s === 0 ? v : 50 };
    case 63:
      return { staff: s === 1 ? v : 1.68, level: 1.68 };
    case 64:
      return { bearing: s === 1 ? v : s === 0 || s >= 3 ? 0 : 60 };
    case 84:
      return { staff: s === 1 ? v : 1.23, level: 1.23, second: s >= 5 };
  }
}
