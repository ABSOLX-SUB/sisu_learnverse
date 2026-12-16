// Shared type baselines, artwork and margins for the two wall prints.
export function campaign(c, lab, art) {
  const ink = '#242038',
    accent = lab ? '#006d68' : '#602ba0',
    mark = lab ? '#ff9d39' : '#fa8456';
  const base = lab ? '#e0f6ed' : '#ede4ff',
    tint = lab ? '#97e3d2' : '#ceb1fa';
  function label(copy, y, font, color, max, tracking = 0) {
    c.font = font;
    c.textAlign = 'center';
    c.fillStyle = color;
    c.letterSpacing = tracking + 'px';
    c.fillText(copy, 300, y, max);
    c.letterSpacing = '0px';
  }
  function path(col, shape) {
    c.fillStyle = col;
    c.fill(new Path2D(shape));
  }
  c.lineCap = 'round';
  c.lineJoin = 'round';
  const wash = c.createLinearGradient(0, 35, 0, 700);
  wash.addColorStop(0, '#fff');
  wash.addColorStop(0.35, '#fffefc');
  wash.addColorStop(1, base);
  c.fillStyle = wash;
  c.fillRect(0, 0, 600, 800);
  label('SISU LEARNVERSE', 69, '800 22px Jakarta,Arial', accent, 425, 4.3);
  label(lab ? 'Practical' : 'Virtual', 174, '800 113px Jakarta,Arial', ink, 500, -6);
  c.save();
  c.translate(300, 235);
  c.rotate(-0.044);
  c.translate(-300, -235);
  label(lab ? 'World' : 'Classroom', 264, '700 131px Caveat,cursive', accent, 514, -3);
  path(
    mark,
    lab ? 'M184 286Q281 267 411 282Q299 278 224 291Z' : 'M114 286Q287 267 482 282Q306 277 158 291Z',
  );
  c.restore();
  label(
    lab ? 'Practise real-world skills.' : 'Learn through real-life examples.',
    332,
    '700 29px Jakarta,Arial',
    ink,
    512,
    -0.45,
  );

  c.save();
  c.globalAlpha = 0.45;
  path(
    tint,
    'M0 615Q27 524 121 539Q151 427 257 451Q345 340 444 461Q511 436 547 517Q602 502 612 571V666H0Z',
  );
  c.restore();
  c.save();
  c.translate(300, 670);
  c.scale(1, 0.065);
  const shadow = c.createRadialGradient(0, 0, 0, 0, 0, 288);
  shadow.addColorStop(0, '#24124163');
  shadow.addColorStop(1, '#382a5900');
  c.fillStyle = shadow;
  c.fillRect(-291, -291, 582, 582);
  c.restore();
  if (art) c.drawImage(art, 31, 354, 538, (538 * 660) / 1080);
  c.fillStyle = '#ed1c2b';
  c.beginPath();
  c.roundRect(144, 700, 312, 70, 35);
  c.fill();
  label('JOIN NOW', 754, '800 50px Jakarta,Arial', '#fff', 252, 0.25);
}
