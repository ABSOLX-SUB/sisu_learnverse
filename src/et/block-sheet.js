import { outline, layout } from './block-state.js';
const ink = '#d9f5f5',
  mint = '#64f2d2',
  yellow = '#ffc257';
const text = (x, y, v, col = ink) => `<text x="${x}" y="${y}" fill="${col}">${v}</text>`;
const path = (d, c = ink, w = 2.5, fill = 'none', dash = '') =>
  `<path d="${d}" fill="${fill}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}" stroke-linejoin="round"/>`;
const line = (d) => path(d, '#8aabb4', 1.5, 'none', '6 5');
const svg = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">${body}</svg>`;
function iso(s, f, miniature = false) {
  const face = (points, color) => path('M' + points.join('L') + 'Z', '#162f37', 2, color);
  const pt = (x, y) => [55 + x * 5, 265 - y * 5],
    back = ([x, y]) => [x + 86, y - 57];
  const top = (a, b, c) => face([a, b, back(b), back(a)], c);
  const A = pt(0, 30),
    B = pt(f.x, 30),
    C = pt(f.x, f.y),
    D = pt(60, f.y),
    E = pt(60, 0);
  const metal =
    top(A, B, '#d8e6eb') +
    top(B, C, '#80a2ae') +
    top(C, D, '#ffce75') +
    top(D, E, '#8baab6') +
    face([pt(0, 0), A, B, C, D, E], '#5ec9bc');
  const cut =
    s.stage === 'demo'
      ? `<g transform="translate(${f.lift * 0.14} ${-f.lift * 0.43})">${top(B, pt(60, 30), '#ffdb89') + top(pt(60, 30), D, '#c38339') + face([B, C, D, pt(60, 30)], yellow)}</g>`
      : '';
  if (miniature) return metal;
  return svg(
    500,
    310,
    metal +
      cut +
      text(206, 292, '60 mm') +
      text(36, 193, '30') +
      text(413, 256, '40 mm') +
      (s.stage === 'mark' ? line('M' + B + 'L' + back(B)) + text(B[0], 93, '▼', yellow) : ''),
  );
}
function trace(s) {
  const p = ([x, y]) => [60 + x * 6, 240 - y * 6];
  const wire = outline.map(p);
  let body = '';
  for (let i = 0; i <= 6; i++)
    body += path('M' + (60 + i * 60) + ' 60v180', '#64919d', 1) + text(60 + i * 60, 281, i * 10);
  for (let i = 0; i <= 3; i++)
    body += path('M60 ' + (240 - i * 60) + 'h360', '#64919d', 1) + text(22, 246 - i * 60, i * 10);
  body +=
    text(240, 21, '10 mm × 10 mm') + path('M' + wire.join('L'), '#94cbd3', 3, '#7dbcc718', '7 7');
  if (s.trace) body += path('M' + wire.slice(0, s.trace + 1).join('L'), mint, 6);
  for (let y = 60; y <= 240; y += 60)
    for (let x = 60; x <= 420; x += 60)
      body += `<circle cx="${x}" cy="${y}" r="6.4" stroke="#143540" stroke-width="2" fill="#c2e4e9"/>`;
  const [x, y] = wire[s.trace];
  return svg(480, 300, body + `<circle cx="${x}" cy="${y}" r="14" fill="${yellow}" />`);
}
function projections(s, t) {
  const k = s.stage,
    planX = 80 + s.plan * 4,
    rightY = 410 - s.right * 4;
  const front = outline.map(([x, y]) => [80 + 4 * x, 410 - y * 4]);
  const plan = ['plan', 'right', 'area', 'won'].includes(k),
    right = ['right', 'area', 'won'].includes(k);
  let body =
    text(200, 34, t('Plan', 'සැලැස්ම')) +
    text(200, 452, t('Front', 'ඉදිරිය')) +
    text(470, 452, t('Right', 'දකුණ'));
  body += line('M80 218V290 M240 218V290 M320 218V330 M240 290H390 M320 330H390 M320 410H390');
  body +=
    path('M' + front.join('L'), mint, 3, '#186961') +
    path('M80 58h240v160H80Z', ink, 3, '#224753') +
    path('M390 290h160v120H390Z', ink, 3, '#224753');
  if (plan) body += path('M' + planX + ' 58v160', k === 'plan' ? yellow : mint, 5);
  if (right) body += path('M390 ' + rightY + 'h160', k === 'right' ? yellow : mint, 5);
  if (k === 'area' || k === 'won') {
    body +=
      path('M240 290h80v40h-80Z', yellow, 2, '#f7972238', '5 4') +
      text(280, 280, '20', yellow) +
      text(343, 317, '10', yellow);
  }
  body +=
    text(46, 146, 40) +
    text(201, 246, 60) +
    text(48, 358, 30) +
    text(200, 396, 60) +
    text(571, 354, 30);
  if (k === 'plan' || k === 'right') {
    const [x, y] = k === 'plan' ? [planX, 138] : [470, rightY];
    body += `<circle cx="${x}" cy="${y}" r="11" fill="${yellow}" stroke="#15313e" stroke-width="3"/>`;
  }
  body += text(466, 84, 'S1   /   mm', '#99c5d0') + path('M385 101h162', '#628791', 1);
  body += '<g transform="translate(359 97) scale(.394)">' + iso(s, layout(s), true) + '</g>';
  // Axes are aligned with the front view. The plan is above, right view to the right.
  return svg(600, 470, body);
}
export function paintSheet(host, s, t) {
  const draw = s.stage === 'trace';
  host.classList.toggle('canDraw', ['plan', 'right'].includes(s.stage));
  if (draw) {
    if (!host.querySelector('.bkGrid')) {
      const buttons = Array.from({ length: 28 }, (_, i) => {
        const x = i % 7,
          y = 3 - Math.floor(i / 7);
        return `<button class="bkPoint" type="button" data-x="${x * 10}" data-y="${y * 10}" aria-label="X ${x * 10}, Y ${y * 10}" style="left:${(x + 1) * 12.5}%;top:${(4 - y) * 20}%"></button>`;
      }).join('');
      host.innerHTML = '<div class="bkGrid"><div class="bkLines"></div>' + buttons + '</div>';
    }
    host.querySelector('.bkLines').innerHTML = trace(s);
  } else
    host.innerHTML = ['demo', 'face', 'mark', 'cut'].includes(s.stage)
      ? iso(s, layout(s))
      : projections(s, t);
}
export function bindSheet(host, s, act) {
  let pointer;
  function place(e) {
    const k = s.stage;
    if (k !== 'plan' && k !== 'right') return;
    const matrix = host.querySelector('svg')?.getScreenCTM();
    if (!matrix) return;
    const { x, y } = new DOMPoint(e.clientX, e.clientY).matrixTransform(matrix.inverse());
    const horizontal = k === 'plan';
    if (e.type === 'pointerdown') {
      const hit = horizontal
        ? x >= 80 && x <= 320 && y >= 58 && y <= 218
        : x >= 390 && x <= 550 && y >= 290 && y <= 410;
      if (!hit || !e.isPrimary) return;
      host.setPointerCapture(e.pointerId);
      pointer = e.pointerId;
    }
    if (e.pointerId !== pointer) return;
    const raw = horizontal ? (x - 80) / 4 : (410 - y) / 4;
    act(k, Math.min(horizontal ? 55 : 25, Math.max(5, Math.round(raw / 5) * 5)));
  }
  host.onpointerdown = place;
  host.onpointermove = place;
  host.onlostpointercapture = () => {
    pointer = undefined;
  };
}
