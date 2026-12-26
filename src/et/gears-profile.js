import { tau, angle } from './gears-state.js';
// External involute flanks, with a small running clearance on each side.
// A 25° pressure angle allows the twelve-tooth pinion to keep a full root.
export function profile({ n, r, module: m }) {
  const pressure = (25 * tau) / 360,
    base = r * Math.cos(pressure);
  const root = r - 1.25 * m,
    tip = r + m;
  const involute = (a) => Math.tan(a) - a;
  const half = tau / (4 * n) + involute(pressure) - (0.025 * m) / r;
  const points = [];
  function point(radius, a) {
    points.push([radius * Math.cos(a), radius * Math.sin(a)]);
  }
  for (let j = 0; j < n; j++) {
    const mid = (j * tau) / n;
    const start = Math.max(root, base);
    for (const side of [-1, 1]) {
      if (side === -1) point(root, mid - tau / (2 * n));
      if (side === -1 && root < base) point(root, mid - half - (0.04 * m) / r);
      for (let i = 0; i <= 6; i++) {
        const radius = start + ((tip - start) * (side === 1 ? 6 - i : i)) / 6;
        point(radius, mid + side * (half - involute(Math.acos(base / radius))));
      }
      if (side === 1 && root < base) point(root, mid + half + (0.04 * m) / r);
    }
  }
  return points;
}
export const holes = (g) =>
  g.role === 'output'
    ? Array.from({ length: 6 }, (_, i) => [
        g.r * 0.56 * Math.cos((i * tau) / 6),
        g.r * 0.56 * Math.sin((i * tau) / 6),
        g.r * 0.18,
      ])
    : [];
export function gearDiagram(host, gears, act) {
  const path = (pts) =>
    pts.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(4) + ' ' + y.toFixed(4)).join('') + 'Z';
  const circle = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" />`;
  const bg = '#13272e';
  host.innerHTML = `<svg class="grPlan" viewBox="-7.6 -5.25 15.2 10.5" aria-hidden="true">
 ${gears
   .map((g) => {
     const color = { input: '#ffc269', output: '#c3d4d7', idler: '#75b9bd' }[g.role];
     return `<g data-wheel="${g.role}">
 <path d="${path(profile(g))}" fill="${color}" stroke="#192c32" stroke-width=".014"/>
 ${holes(g)
   .map((p) => circle(...p, bg))
   .join('')}
 <circle r="${g.r}" stroke="#754417" stroke-dasharray=".12 .08" stroke-width=".025" fill="none"/>
 ${circle(0, 0, g.r * 0.32, '#51626d')}${circle(0, 0, g.r * 0.19, bg)}
 <path transform="rotate(${(-angle(g, 0) * 360) / tau})" d="M0 ${-g.r * 0.36}V${-g.r * 0.91}" stroke="${g.role === 'input' ? '#ae3410' : '#007b6e'}" stroke-width=".13"/>
 </g>
 <text x="${g.x}" y="${g.r + 0.77}" fill="white" font-size=".39" text-anchor="middle">${g.n}T</text>`;
   })
   .join('')}
 ${gears
   .slice(0, -1)
   .map((g) => circle(g.x + g.r, 0, 0.107, '#ed4927'))
   .join('')}
 </svg>`;
  const els = host.querySelectorAll('[data-wheel]');
  els.forEach((el, i) => (el.onclick = () => act(gears[i].role)));
  return (travel) =>
    els.forEach((el, i) =>
      el.setAttribute(
        'transform',
        'translate(' + gears[i].x + ' 0) rotate(' + (angle(gears[i], travel) * 360) / tau + ')',
      ),
    );
}
