const ink = '19394c',
  soil = '8c4f35',
  earth = 'b87445',
  grass = '9dc751',
  leaf = '2d8848',
  pine = '196543',
  lime = 'c3df54',
  gold = 'ffbe32',
  red = 'dc5534',
  white = 'fff6dc',
  sky = '87def2',
  water = '269ad5',
  teal = '068579',
  steel = '91a9ba';
function ground(b) {
  b.box(0, 0.04, 0, 6.12, 0.18, 2.98, ink);
  b.box(0, 0.2, 0, 6.04, 0.17, 2.92, soil);
  b.box(0, 0.32, 0, 6.04, 0.085, 2.92, grass);
}
function sprout(b, x, y, z, h) {
  b.tube(x, y + h * 0.5, z, 0.044, h, pine);
  for (const s of [-1, 1])
    b.box(
      x + s * h * 0.22,
      y + h * 0.73,
      z,
      h * 0.59,
      0.055,
      0.125,
      s > 0 ? lime : leaf,
      -1,
      s * 0.67,
    );
}
function palm(b, x, z, h) {
  b.tube(x, 0.36 + h / 2, z, 0.119, h, 'a86030', 0.68);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    b.box(
      x + 0.229 * Math.cos(a),
      0.36 + h,
      z - 0.229 * Math.sin(a),
      0.54,
      0.099,
      0.19,
      i % 2 ? leaf : pine,
      -1,
      -0.38,
      a,
    );
  }
  b.tube(x, 0.41 + h, z, 0.245, 0.23, grass, 0.1);
}
export const positions = (count) => (count === 3 ? [181, 420, 659] : [241, 599]);
export function readout(ctx, q, v, k) {
  function box(x, y, w, h, c, r = 9) {
    ctx.fillStyle = '#' + c;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function text(value, x, y, max, color = white, size = 32) {
    ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
    ctx.fillStyle = '#' + color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y, max);
  }
  box(47, 55, 746, 208, ink, 22);
  if (q.marked) {
    const xs = positions(q.choices.length),
      w = xs.length === 2 ? 340 : 219;
    q.choices.forEach((s, i) => {
      box(xs[i] - w / 2, 74, w, 102, v === i && k > 0.2 ? '68e4ae' : white, 13);
      text(s, xs[i], 126, w - 16, ink);
    });
    return;
  }
  return { box, text };
}
export {
  ground,
  sprout,
  palm,
  ink,
  soil,
  earth,
  grass,
  leaf,
  pine,
  lime,
  gold,
  red,
  white,
  sky,
  water,
  teal,
  steel,
};
