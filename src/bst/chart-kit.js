import * as T from 'three';

// Upright boards, bar charts and line graphs for bench scenes. `st` is a benchStudio().
export function chartKit(st, kit) {
  const { scene, group, box, cyl, mesh, ring, print, mat } = st;
  const ink = '#dff3f1',
    slate = mat(0x12303a, 0.1, 0.6),
    line = mat(0x9fb7bb, 0, 0.6),
    hot = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae });
  // Text standing upright, facing the camera.
  function label(p, x, y, z, w, tall, text, size = 0.3, colour = ink) {
    const g = group(p, x, y, z);
    g.rotation.x = Math.PI / 2;
    print(g, 0, 0.01, 0, w, tall, text, size, colour);
    return g;
  }
  // A dark panel standing on the bench. Its group origin is the bottom centre of the face.
  function board(x, z, w, tall, p = scene) {
    const g = group(p, x, 0.1, z);
    box(g, slate, 0, tall / 2, -0.1, w, tall, 0.16, 0.1);
    return g;
  }
  // Bars on a board. items: { value, colour, label, text }. `text` is the printed value.
  function bars(g, items, { max, height = 3, width = 0.8, gap = 1.6, base = 0.7 }) {
    const x0 = -((items.length - 1) * gap) / 2;
    box(g, line, 0, base - 0.02, 0.05, items.length * gap + 0.4, 0.04, 0.06);
    return items.map((it, i) => {
      const x = x0 + i * gap,
        tall = Math.max(0.03, (it.value / max) * height);
      const bar = box(g, mat(it.colour, 0, 0.5), x, base + tall / 2, 0.14, width, tall, 0.28, 0.04);
      label(g, x, base - 0.32, 0.06, gap * 0.9, 0.42, it.label, 0.3);
      const val = it.text ? label(g, x, base + tall + 0.3, 0.06, gap * 0.95, 0.42, it.text, 0.27, '#ffdc81') : null;
      return { bar, val, x, top: base + tall };
    });
  }
  // A line graph of numbered records on a board.
  function graph(g, values, { min, max, width, height, base = 0.9, ticks = [], guide }) {
    const n = values.length,
      dx = width / (n - 1),
      x0 = -width / 2,
      y = (v) => base + ((v - min) / (max - min)) * height,
      pt = (i) => [x0 + i * dx, y(values[i])];
    box(g, line, 0, base - 0.12, 0.05, width + 0.9, 0.04, 0.06);
    box(g, line, x0 - 0.42, base + height / 2 - 0.1, 0.05, 0.04, height + 0.3, 0.06);
    ticks.forEach((v) => {
      box(g, line, x0 - 0.5, y(v), 0.05, 0.2, 0.03, 0.06);
      label(g, x0 - 0.95, y(v), 0.06, 0.7, 0.36, String(v), 0.26);
    });
    if (guide !== undefined) for (let k = 0; k < 14; k++) box(g, hot, x0 - 0.3 + (k * (width + 0.5)) / 13, y(guide), 0.05, 0.22, 0.03, 0.04);
    values.forEach((_, i) => label(g, x0 + i * dx, base - 0.42, 0.06, 0.6, 0.36, String(i + 1), 0.26));
    const plain = mat(0xffdc81, 0, 0.5),
      segs = values.slice(1).map((_, i) => {
        const [ax, ay] = pt(i),
          [bx, by] = pt(i + 1),
          s = cyl(g, plain, (ax + bx) / 2, (ay + by) / 2, 0.16, 0.045, Math.hypot(bx - ax, by - ay), 8);
        s.rotation.z = Math.atan2(by - ay, bx - ax) - Math.PI / 2;
        return s;
      }),
      dots = values.map((_, i) => mesh(g, new T.SphereGeometry(0.13, 14, 10), plain, ...pt(i), 0.16));
    const halo = group(g, 0, 0, 0.2);
    halo.rotation.x = Math.PI / 2;
    ring(halo, hot, 0, 0, 0, 0.3, 0.04).castShadow = false;
    const drop = box(g, hot, 0, 0, 0.1, 0.03, 1, 0.03);
    return {
      // Puts the ring on record i, or hides it when i is outside the list.
      cursor(i) {
        const on = i >= 0 && i < n;
        halo.visible = drop.visible = on;
        if (!on) return;
        const [x, yy] = pt(i);
        halo.position.set(x, yy, 0.2);
        drop.position.set(x, (yy + base - 0.12) / 2, 0.1);
        drop.scale.y = yy - base + 0.12;
      },
      // Highlights the segments whose indexes are listed.
      mark: (list) => segs.forEach((s, i) => (s.material = list.includes(i) ? hot : plain)),
    };
  }
  return { label, board, bars, graph, hot };
}
