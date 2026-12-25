import * as T from 'three';

// The open front keeps the lamps and both switches visible from the same camera.
export function interior(st) {
  const {
    scene,
    group,
    mat,
    mesh,
    box,
    cyl,
    brass,
    graphite,
    rubber,
    black,
    trim,
    keep,
    texture,
    film,
    shadow,
  } = st;
  const oak = mat(0xb47546, 0.03, 0.56),
    walnut = mat(0x704127),
    ivory = mat(0xf8e9d5),
    linen = mat(0xe5dcc5),
    teal = mat(0x176966);
  function sphere(p, m, x, y, z, a, b, d) {
    const ball = mesh(p, new T.SphereGeometry(1, 24, 16), m, x, y, z);
    ball.scale.set(a, b, d);
    return ball;
  }
  function picture(p, m, x, y, z, w, h) {
    const wall = group(p, x, y, z);
    wall.rotation.x = Math.PI / 2;
    return film(wall, m, 0, 0, 0, w, h);
  }
  const glow = (map) => keep(new T.MeshBasicMaterial({ map }));
  const plank = texture(512, 128, (c) => {
    c.fillStyle = '#ba8459';
    c.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 230; i++) {
      const y = Math.random() * 128;
      c.strokeStyle = i % 3 ? '#4d26120e' : '#fff1c51c';
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(190, y - 5, 334, y + 5, 512, y - 1);
      c.stroke();
    }
  });
  const boards = [0xfff4e2, 0xf4e6d2, 0xd7b79c, 0xfffeee].map((color) =>
    mat(color, 0.02, 0.58, { map: plank }),
  );
  const home = group(scene, 0, 0.81, 0);
  for (let i = 0; i < 10; i++) {
    let start = -6.5;
    for (let j = 0; start < 6.48; j++) {
      const span = Math.min(6.5 - start, j === 0 ? 1.42 + (i % 4) * 0.66 : 3.5);
      box(
        home,
        boards[(i * 5 + j * 3) % 4],
        start + span / 2,
        -0.044,
        -3.8 + i * 0.57,
        span - 0.012,
        0.088,
        0.56,
      );
      start += span;
    }
  }
  function windowAt(p, x) {
    const night = texture(420, 560, (c) => {
      const gradient = c.createLinearGradient(0, 0, 0, 560);
      gradient.addColorStop(0, '#10233c');
      gradient.addColorStop(0.6, '#536f98');
      gradient.addColorStop(1, '#f6a575');
      c.fillStyle = gradient;
      c.fillRect(0, 0, 420, 560);
      c.fillStyle = '#ffedd0';
      c.beginPath();
      if (x > 0) c.arc(307, 135, 38, 0, 2 * Math.PI);
      c.fill();
      for (let i = 0; i < 90; i++) c.fillRect(Math.random() * 420, Math.random() * 300, 2, 2);
      for (let j = 0; j < 2; j++)
        for (let x = 0; x < 420; x += 44) {
          const y = 280 + j * 100 + Math.random() * 125;
          c.fillStyle = j ? '#122438' : '#314059';
          c.fillRect(x, y, 43, 560 - y);
          for (let a = x + 6; a < x + 40; a += 11)
            for (let b = y + 10; b < 560; b += 19) {
              c.fillStyle = Math.random() > 0.5 ? '#ffdd91' : '#46567d';
              c.fillRect(a, b, 5, 9);
            }
        }
    });
    const view = glow(night);
    box(p, walnut, x, 2.65, -3.85, 1.97, 2.79, 0.15, 0.04);
    picture(p, view, x, 2.65, -3.755, 1.77, 2.58);
    box(p, ivory, x, 2.65, -3.73, 0.05, 2.61, 0.06);
    box(p, ivory, x, 2.48, -3.73, 1.8, 0.047, 0.06);
    box(p, oak, x, 1.23, -3.7, 2.14, 0.104, 0.42, 0.02);
    for (let i = 0; i < 4; i++)
      box(p, linen, x, 3.98 - i * 0.117, -3.64, 2.06, 0.07, 0.16, 0.015).rotation.x = 0.28;
  }
  function art(p, x, y, w, h, accent) {
    const poster = texture(270, 360, (c) => {
      c.fillStyle = '#f1dfbd';
      c.fillRect(0, 0, 270, 360);
      c.fillStyle = accent;
      c.beginPath();
      c.arc(x < 0 ? 78 : 169, 117, 62, 0, Math.PI * 2);
      c.fill();
      for (const [color, top, offset] of [
        ['#58998a', 141, 26],
        ['#225064', 212, 200],
        ['#142d34', 272, 82],
      ]) {
        c.fillStyle = color;
        c.beginPath();
        c.moveTo(0, top + 61);
        c.lineTo(offset, top);
        c.lineTo(270, top + 77);
        c.lineTo(270, 360);
        c.lineTo(0, 360);
        c.fill();
      }
    });
    box(p, walnut, x, y, -3.86, w + 0.12, h + 0.12, 0.112, 0.018);
    picture(p, mat(0xffffff, 0, 0.8, { map: poster }), x, y, -3.79, w, h);
  }
  const green = [mat(0x3e794c), mat(0x69914e), mat(0x27533a)];
  function plant(p, x, y, z, scale) {
    const g = group(p, x, y, z);
    g.scale.setScalar(scale);
    mesh(g, new T.CylinderGeometry(0.39, 0.289, 0.61, 30), ivory, 0, 0.31, 0);
    cyl(g, walnut, 0, 0.62, 0, 0.345, 0.025);
    for (let i = 0; i < 13; i++) {
      const branch = group(g, 0, 0.62, 0);
      branch.rotation.y = i * 2.4;
      const h = 1.37 - (i % 5) * 0.14;
      const leaf = sphere(branch, green[i % 3], 0.28, h / 2, 0, 0.153, h * 0.53, 0.066);
      leaf.rotation.z = -0.23 - (i % 5) * 0.13;
    }
  }
  function rug(p, x, z, w, d, color, band) {
    box(p, color, x, 0.021, z, w, 0.038, d, 0.018);
    for (const sign of [-1, 1]) {
      for (const margin of [0.12, 0.21])
        box(p, band, x, 0.042, z + sign * (d / 2 - margin), w, 0.005, 0.028);
      for (let i = 0; i < 24; i++)
        box(
          p,
          color,
          x - w * 0.47 + (i * w * 0.94) / 23,
          0.018,
          z + (sign * d) / 2,
          0.034,
          0.02,
          0.16,
        );
    }
  }
  const rooms = [group(home, -3.23, 0, 0), group(home, 3.23, 0, 0)];
  const colors = [mat(0x578286), mat(0xb89c89)];
  for (const [i, p] of rooms.entries()) {
    const side = i ? 1 : -1;
    box(p, colors[i], 0, 2.26, -4.05, 6.48, 4.52, 0.22);
    box(p, colors[i], side * 3.19, 2.26, -1.25, 0.2, 4.52, 5.66);
    box(p, ivory, 0, 0.13, -3.89, 6.27, 0.26, 0.12);
    box(p, ivory, side * 3.04, 0.13, -1.23, 0.12, 0.26, 5.5);
    box(p, oak, 0, 4.53, -4.04, 6.54, 0.112, 0.265, 0.022);
    box(p, oak, side * 3.19, 4.53, -1.25, 0.26, 0.11, 5.72, 0.02);
    box(p, oak, side * 3.19, 2.26, 1.55, 0.225, 4.5, 0.08, 0.02);
    windowAt(p, side * 1.79);
  }
  box(home, ivory, 0, 2.25, -1.22, 0.182, 4.5, 5.75);
  box(home, oak, 0, 4.535, -1.22, 0.226, 0.11, 5.78, 0.019);
  box(home, oak, 0, 2.26, 1.63, 0.22, 4.55, 0.088, 0.02);
  const [study, bed] = rooms;
  art(study, 0.01, 2.91, 1.15, 1.52, '#e0783f');
  rug(study, -0.36, -0.47, 3.85, 2.84, mat(0x124a56), linen);
  const desk = group(study, -0.32, 0, -2.27);
  shadow(desk, 0, 0.054, 0, 5.2, 3.1);
  for (const x of [-1.77, 1.77])
    for (const z of [-0.64, 0.64]) box(desk, black, x, 0.72, z, 0.095, 1.44, 0.103);
  box(desk, oak, 0, 1.46, 0, 3.92, 0.148, 1.8, 0.046);
  box(desk, black, 0, 1.57, -0.33, 0.86, 0.067, 0.46, 0.03);
  box(desk, graphite, 0, 1.87, -0.36, 0.134, 0.62, 0.145);
  box(desk, rubber, 0, 2.36, -0.34, 1.8, 1.01, 0.102, 0.05);
  const monitor = texture(480, 250, (c) => {
    c.fillStyle = '#132639';
    c.fillRect(0, 0, 480, 250);
    c.fillStyle = '#275061';
    c.fillRect(0, 0, 480, 34);
    for (let i = 0; i < 3; i++) {
      c.fillStyle = ['#ef9179', '#ffd179', '#59dfc8'][i];
      c.fillRect(13 + i * 19, 12, 11, 10);
    }
    for (let i = 0; i < 11; i++) {
      c.fillStyle = i % 3 ? '#98dcca' : '#ffd87a';
      c.fillRect(37 + (i % 4) * 19, 55 + i * 16, 37 + ((i * 37) % 128), 7);
    }
    c.strokeStyle = '#5ef1d4';
    c.lineWidth = 4;
    c.beginPath();
    for (let i = 0; i < 162; i++) c.lineTo(282 + i, 134 - 37 * Math.sin(i / 22));
    c.stroke();
  });
  picture(desk, glow(monitor), 0, 2.36, -0.281, 1.68, 0.891);
  box(desk, graphite, 0, 1.561, 0.463, 1.41, 0.062, 0.418, 0.028);
  for (let j = 0; j < 4; j++) box(desk, trim, 0, 1.599, 0.306 + j * 0.096, 1.34, 0.02, 0.068);
  sphere(desk, black, 0.979, 1.577, 0.48, 0.133, 0.068, 0.188);
  plant(desk, -1.5, 1.54, -0.34, 0.49);
  box(desk, linen, 1.42, 1.58, -0.194, 0.62, 0.09, 0.83, 0.022).rotation.y = 0.19;
  const chair = group(study, -0.26, 0.04, -0.31);
  chair.rotation.y = -0.24;
  cyl(chair, black, 0, 0.49, 0, 0.084, 0.85);
  for (let i = 0; i < 5; i++) {
    const foot = group(chair);
    foot.rotation.y = (i * 2 * Math.PI) / 5;
    box(foot, graphite, 0, 0.133, 0.31, 0.104, 0.092, 0.72, 0.028);
    sphere(foot, rubber, 0, 0.083, 0.62, 0.083, 0.081, 0.068);
  }
  box(chair, teal, 0, 0.92, 0, 1.19, 0.21, 1.07, 0.102);
  box(chair, black, 0, 1.22, 0.48, 0.24, 0.68, 0.106);
  box(chair, teal, 0, 1.58, 0.515, 1.17, 1, 0.202, 0.093).rotation.x = 0.1;
  const books = [teal, ivory, mat(0xbd603e), mat(0xe4a84a), mat(0x304758)];
  const shelf = group(study, 2.418, 0, -3.23);
  box(shelf, walnut, 0, 1.65, -0.525, 1.18, 3.3, 0.086);
  for (const x of [-0.56, 0.56]) box(shelf, oak, x, 1.65, 0, 0.1, 3.3, 1.09);
  for (let j = 0; j < 5; j++) {
    box(shelf, oak, 0, 0.09 + j * 0.8, 0, 1.16, 0.081, 1.13);
    if (j === 4) break;
    for (let i = 0; i < 5; i++) {
      const h = 0.48 + ((j + i * 3) % 4) * 0.048;
      box(
        shelf,
        books[(j + i) % 5],
        -0.39 + 0.19 * i,
        0.13 + 0.8 * j + h / 2,
        0.14,
        0.164,
        h,
        0.679,
        0.012,
      );
      box(shelf, linen, -0.39 + 0.19 * i, 0.26 + 0.8 * j, 0.487, 0.139, 0.024, 0.01);
    }
  }
  plant(study, -2.31, 0, 0.49, 0.952);
  art(bed, -1.24, 2.95, 1.02, 1.3, '#df864e');
  rug(bed, -0.06, -0.95, 4.76, 4.3, mat(0x954d42), linen);
  const frame = group(bed, -0.69, 0.04, -1.406);
  shadow(frame, 0, 0.014, 0, 5.48, 6.28);
  box(frame, walnut, 0, 0.319, 0, 2.95, 0.47, 4.44, 0.07);
  box(frame, oak, 0, 1.09, -2.17, 3.02, 1.916, 0.146, 0.065);
  box(frame, ivory, 0, 0.742, 0, 2.896, 0.451, 4.369, 0.169);
  for (const x of [-0.69, 0.69])
    box(frame, linen, x, 1.1, -1.584, 1.248, 0.334, 0.77, 0.166).rotation.x = 0.19;
  box(frame, teal, 0, 0.973, 0.454, 2.964, 0.23, 3.156, 0.114);
  box(frame, mat(0x318584), 0, 1.12, -0.939, 2.981, 0.174, 0.48, 0.082);
  const blanket = mat(0xc6793b, 0.02, 0.9);
  box(frame, blanket, 0, 1.105, 1.37, 2.982, 0.138, 0.796, 0.068);
  for (let j = 0; j < 3; j++) box(frame, linen, 0, 1.177, 1.509 + j * 0.084, 2.899, 0.008, 0.027);
  const stand = group(bed, 1.55, 0, -2.917);
  box(stand, walnut, 0, 0.55, 0, 1.136, 1.041, 1.172, 0.038);
  for (const h of [0.363, 0.826]) {
    box(stand, oak, 0, h, 0.59, 1.022, 0.405, 0.064, 0.019);
    sphere(stand, brass, 0, h, 0.66, 0.071, 0.071, 0.071);
  }
  plant(stand, 0, 1.09, 0, 0.54);
  return rooms;
}
