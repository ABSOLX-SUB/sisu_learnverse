// Browsers can omit hardware hints. Keep full quality if no limit is known.
export function graphicsBudget({ deviceMemory, hardwareConcurrency, connection }, touch) {
  const limited = deviceMemory <= 4 || hardwareConcurrency <= 4 || !!connection?.saveData;
  return {
    limited,
    pixels: limited ? 900000 : touch ? 1600000 : 3200000,
    density: limited ? 1.2 : 1.55,
    frameInterval: limited ? 32 : 16,
    shadow: limited || touch ? 1024 : 2048,
  };
}

export function renderScale(width, height, density, budget) {
  return Math.min(density, budget.density, 2160 / Math.max(width, height),
    Math.sqrt(budget.pixels / (width * height)));
}

// Some keyboards resize the whole page, others only the visual viewport.
export function keyboardInset(height, viewport) {
  if (!viewport || viewport.scale !== 1) return 0;
  return Math.max(0, Math.round(height - viewport.height - viewport.offsetTop));
}
