const tau = 2 * Math.PI;
export function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, tau);
  ctx.fillStyle = fill;
  ctx.fill();
}
export function ball(ctx, x, y, r, light, mid, dark) {
  const g = ctx.createRadialGradient(x - 0.35 * r, y - 0.43 * r, 0, x, y, r);
  g.addColorStop(0, light);
  g.addColorStop(0.36, mid);
  g.addColorStop(0.9, dark);
  g.addColorStop(1, mid);
  ellipse(ctx, x, y, r, r, g);
  ellipse(ctx, x - r * 0.32, y - r * 0.42, r * 0.18, r * 0.105, '#ffffffaf');
}
export function badge(ctx, x, y, text, color) {
  ctx.font = 'bold 26px system-ui, sans-serif';
  const w = ctx.measureText(text).width + 34;
  ctx.beginPath();
  ctx.roundRect(x - w / 2, y - 23, w, 46, 15);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y + 1);
}
