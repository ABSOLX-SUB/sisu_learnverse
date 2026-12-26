// Pascal's principle and displacement for a closed, ideal lift. Units are mm and N.
// https://openstax.org/books/university-physics-volume-1/pages/14-3-pascals-principle-and-hydraulics
export function hydraulic(diameter, stroke, force) {
  const ratio = (diameter / 10) ** 2;
  return { diameter, stroke, force, ratio, rise: stroke / ratio, output: force * ratio };
}
export function liftState(step, v) {
  const diameter = step === 0 ? v : step >= 5 ? 30 : 20;
  const stroke = step === 0 ? 0 : step === 1 || step === 5 ? v : step >= 6 ? 36 : 20;
  const r = hydraulic(diameter, stroke, step === 3 ? v : 30);
  // One observed short stroke illustrates air compression, not a gas-law model.
  return step === 4 ? { ...r, rise: 3, air: true } : r;
}

export function pumpState(step, v) {
  const slide = step === 2 ? v / 100 : step >= 3 && step <= 5 ? 1 : 0;
  return { slide, removed: step === 4, angle: step === 6 ? v : 0, rub: step === 7, primed: step >= 9 };
}
