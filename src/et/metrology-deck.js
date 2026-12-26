export function metrologyDeck(
  { scene, group, shadow, box, texture, film, mat, screw },
  green,
  dark,
  rubber,
  legend,
) {
  const deck = group(scene);
  shadow(deck, 0, 0.008, 0, 20, 14);
  box(deck, rubber, 0, 0.14, 0, 16.18, 0.24, 10.26, 0.12);
  box(deck, green, 0, 0.283, 0, 16.22, 0.171, 10.3, 0.079);
  const grid = texture(2048, 1280, (c, w, h) => {
    c.fillStyle = '#23343c';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 120000; i++) {
      c.fillStyle = i % 2 ? '#0619202c' : '#cfedff10';
      c.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    for (let i = 0; i <= 32; i++) {
      c.fillStyle = i % 2 ? '#88b3c21a' : '#88b3c232';
      c.fillRect(i * 64, 0, 1.5, h);
      c.fillRect(0, i * 64, w, 1.5);
    }
    c.strokeStyle = '#91b7bb99';
    c.lineWidth = 2;
    c.strokeRect(40, 40, w - 80, h - 80);
    c.fillStyle = '#c8e4e5';
    for (let i = 128; i < w; i += 256)
      for (let j = 128; j < h; j += 256) {
        c.fillRect(i - 6, j, 13, 1);
        c.fillRect(i, j - 6, 1, 13);
      }
  });
  box(deck, dark, 0, 0.358, 0, 16, 0.084, 10, 0.04);
  film(deck, mat(0xffffff, 0, 0.77, { map: grid }), 0, 0.401, 0, 16, 10);
  for (const x of [-7.65, 7.65]) for (const z of [-4.64, 4.64]) screw(deck, x, 0.401, z, 0.106);
  print(
    deck,
    -5.48,
    0.408,
    -4.25,
    3.49,
    0.365,
    'S I S U    /    M E T R O L O G Y',
    0.198,
    '#cfddd9',
  );
  print(deck, 5.68, 0.408, -4.25, 2.85, 0.366, legend, 0.222, '#ffc462');
  return deck;
}
