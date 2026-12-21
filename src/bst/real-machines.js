// Workshop 10 · Farm machinery, as a realistic 3D cutaway of a piston and crankshaft.
// The practical turns the crank from top dead centre to the first bottom dead centre: 180°.
import * as T from 'three';
import { ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, room, bench } from './real-kit.js';
import { makeBoard } from './real-food.js';

const good = '#7dffd0',
  gold = '#ffd166',
  up = new T.Vector3(0, 1, 0),
  aim = new T.Vector3();
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
const phases = (f) => ({ a: at(f, 0), b: at(f, 1), c: at(f, 2) });
function stretch(part, from, to) {
  aim.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
  const length = aim.length() || 0.0001;
  part.position.set((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2);
  part.scale.y = length;
  part.quaternion.setFromUnitVectors(up, aim.divideScalar(length));
  return part;
}
const across = (part) => ((part.rotation.x = Math.PI / 2), part);

// 'turn' is true for the practical (0° to 180°) and false for the preview (one full revolution).
function engine(t, turn) {
  const group = new T.Group();
  room(group, { wall: '#e4e6e8', band: '#b5562f' });
  const top = bench(group, 2.2, 0.9),
    r = 0.09,
    l = 0.27,
    y0 = top + 0.24,
    steel = mat('#c5cbd0', { metalness: 0.85, roughness: 0.28 }),
    iron = mat('#4a5258', { metalness: 0.5, roughness: 0.55 }),
    alloy = mat('#e3e6e8', { metalness: 0.7, roughness: 0.35 }),
    paint = mat('#b5562f', { roughness: 0.5, metalness: 0.2 }),
    crank = new T.Group(),
    piston = new T.Group(),
    conrod = mesh(new T.BoxGeometry(0.03, 1, 0.022), steel, 0, 0, 0),
    bigEnd = across(mesh(new T.TorusGeometry(0.034, 0.012, 10, 32), steel, 0, 0, 0)),
    board = makeBoard(group, top, 0.66, -0.2, 0.4, 0.4, 0.46),
    pinY = (angle) => y0 + r * Math.cos(angle) + Math.sqrt(l * l - r * r * Math.sin(angle) ** 2),
    crown = 0.055,
    tdc = pinY(0) + crown,
    bdc = pinY(Math.PI) + crown,
    lines = [tdc, bdc].map((y) => mesh(new T.BoxGeometry(0.34, 0.004, 0.004), glow(gold), 0.13, y, 0.1, false)),
    span = stretch(mesh(new T.CylinderGeometry(0.006, 0.006, 1, 8), glow(good), 0, 0, 0, false), [0.3, bdc, 0.1], [0.3, tdc, 0.1]);
  // Crankshaft: main journals, two webs with counterweights, the offset crank pin and a flywheel.
  crank.position.set(0, y0, 0);
  crank.add(across(tube(0.024, 0.2, steel, 0, 0, -0.145)), across(tube(0.024, 0.2, steel, 0, 0, 0.145)), across(tube(0.022, 0.07, steel, 0, r, 0)));
  for (const z of [-0.04, 0.04]) {
    const weight = across(mesh(new T.CylinderGeometry(0.085, 0.085, 0.016, 32, 1, false, Math.PI / 2, Math.PI), iron, 0, -0.01, z));
    crank.add(box(0.05, r + 0.05, 0.016, iron, 0, r / 2, z), weight);
  }
  const wheel = across(tube(0.15, 0.035, iron, 0, 0, -0.26));
  crank.add(wheel, across(tube(0.05, 0.04, steel, 0, 0, -0.26)), ball(0.014, glow(gold), 0, 0.125, -0.24));
  // Piston with three rings and a gudgeon pin.
  piston.add(tube(0.075, 0.11, alloy, 0, 0, 0), across(tube(0.012, 0.13, steel, 0, 0, 0)));
  for (const y of [0.04, 0.025, 0.008]) piston.add(tube(0.0765, 0.006, iron, 0, y, 0));
  // Bearing blocks, base, cut-away cylinder and head.
  for (const z of [-0.145, 0.145]) group.add(box(0.12, 0.22, 0.05, paint, 0, top + 0.13, z), box(0.2, 0.03, 0.08, paint, 0, top + 0.035, z));
  const liner = mesh(new T.CylinderGeometry(0.081, 0.081, 0.34, 40, 1, true), mat('#dfeaf0', { roughness: 0.05, transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false }), 0, y0 + 0.31, 0, false),
    back = mesh(new T.CylinderGeometry(0.09, 0.09, 0.34, 40, 1, true, Math.PI * 0.5, Math.PI), mat('#8d969c', { metalness: 0.5, roughness: 0.5, side: T.DoubleSide }), 0, y0 + 0.31, 0);
  liner.renderOrder = 5;
  group.add(crank, piston, conrod, bigEnd, liner, back, ...lines, span, box(0.5, 0.02, 0.5, iron, 0, top + 0.01, -0.02), box(0.24, 0.05, 0.22, paint, 0, y0 + 0.505, 0), tube(0.012, 0.07, mat('#f1f3f4', { roughness: 0.3 }), 0, y0 + 0.56, 0), box(0.03, 0.34, 0.03, paint, -0.105, y0 + 0.31, -0.07), box(0.03, 0.34, 0.03, paint, 0.105, y0 + 0.31, -0.07));
  for (let k = 0; k < 5; k++) group.add(box(0.26, 0.006, 0.05, mat('#8d969c', { metalness: 0.5, roughness: 0.5 }), 0, y0 + 0.2 + k * 0.055, -0.1));
  const angle = (f) => {
    const { b, c } = phases(f);
    return turn ? (c > 0 ? Math.PI : Math.PI * ease(b)) : Math.PI * 2 * f;
  };
  return {
    group,
    view: { from: [0.85, top + 0.62, 1.75], at: [0.26, top + 0.4, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        q = angle(f),
        pin = [r * Math.sin(q), y0 + r * Math.cos(q), 0],
        y = pinY(q),
        degrees = Math.round((q * 180) / Math.PI);
      crank.rotation.z = -q;
      piston.position.set(0, y, 0);
      stretch(conrod, pin, [0, y, 0]);
      bigEnd.position.set(...pin);
      lines[0].visible = true;
      lines[1].visible = turn ? b > 0.5 || c > 0 : f > 0.3;
      span.visible = turn ? c > 0.2 : f > 0.95;
      board(`e${degrees}`, (pen, w, h) => {
        // A dial of the crank angle, measured from top dead centre.
        const cx = w / 2,
          cy = h * 0.45,
          R = h * 0.25;
        pen.fillStyle = gold;
        pen.font = `800 ${h * 0.07}px system-ui, sans-serif`;
        pen.textAlign = 'center';
        pen.fillText(t('Crank angle', 'දඟර කෝණය'), cx, h * 0.1);
        pen.strokeStyle = '#3b4b54';
        pen.lineWidth = h * 0.035;
        pen.beginPath();
        pen.arc(cx, cy, R, 0, 6.3);
        pen.stroke();
        pen.strokeStyle = good;
        pen.beginPath();
        pen.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + q);
        pen.stroke();
        pen.fillStyle = '#9fc3cf';
        pen.font = `700 ${h * 0.05}px system-ui, sans-serif`;
        [['0°', 0, -1], ['90°', 1, 0], ['180°', 0, 1], ['270°', -1, 0]].forEach(([name, dx, dy]) => pen.fillText(name, cx + dx * R * 1.32, cy + dy * R * 1.25 + h * 0.018));
        pen.strokeStyle = '#ffffff';
        pen.lineWidth = h * 0.02;
        pen.beginPath();
        pen.moveTo(cx, cy);
        pen.lineTo(cx + Math.sin(q) * R, cy - Math.cos(q) * R);
        pen.stroke();
        pen.fillStyle = '#ffffff';
        pen.beginPath();
        pen.arc(cx, cy, h * 0.022, 0, 6.3);
        pen.fill();
        pen.fillStyle = degrees === 180 || degrees === 360 ? good : '#ffffff';
        pen.font = `800 ${h * 0.11}px system-ui, sans-serif`;
        pen.fillText(`${degrees}°`, cx, h * 0.95);
      });
      void a;
    },
    hud(f) {
      const { a, b, c } = phases(f),
        degrees = Math.round((angle(f) * 180) / Math.PI);
      if (turn)
        return c > 0
          ? say('180°', t('Half a turn carries the piston from its highest to its lowest point', 'වට භාගයකින් පිස්ටනය ඉහළම ස්ථානයේ සිට පහළම ස්ථානයට යයි'), good)
          : b > 0
            ? say(`${degrees}°`, t('The crank pin moves in a circle while the piston slides straight down', 'දඟර ඇණය වෘත්තයක ගමන් කරන අතර පිස්ටනය කෙළින්ම පහළට ලිස්සයි'))
            : say(t('Top dead centre', 'ඉහළ මළ සීමාව'), a > 0.5 ? t('The crank pin is directly above the shaft: 0°', 'දඟර ඇණය අක්ෂයට කෙළින්ම ඉහළින්: 0°') : t('The piston starts at its highest point', 'පිස්ටනය එහි ඉහළම ස්ථානයෙන් අරඹයි'));
      return c > 0.9
        ? say('360°', t('The connecting rod lifts the piston back to the top after a full revolution', 'සම්පූර්ණ වටයකදී සම්බන්ධක දණ්ඩ පිස්ටනය නැවත ඉහළට ගෙන යයි'), good)
        : b > 0.4 && b < 0.6
          ? say('180°', t('At half a turn the crank pin is below the shaft. The piston reaches its lowest point.', 'වට භාගයකදී දඟර ඇණය අක්ෂයට පහළින් පිහිටයි. පිස්ටනය පහළම ස්ථානයට එයි.'))
          : a < 0.15 && b === 0
            ? say(t('Top dead centre', 'ඉහළ මළ සීමාව'), t('The piston starts at top dead centre', 'පිස්ටනය ඉහළ මළ සීමාවෙන් අරඹයි'))
            : say(`${degrees}°`, t('Rotation of the crank becomes straight-line motion of the piston', 'දඟරයේ භ්‍රමණය පිස්ටනයේ සරල රේඛීය චලිතය බවට පත් වේ'));
    },
    labels(f) {
      const { a, b, c } = phases(f),
        q = angle(f),
        parts = turn ? 1 - Math.min(1, b * 5 + c) : f < 0.12 ? 1 : 0,
        low = turn ? (b > 0.5 || c > 0 ? 1 : 0) : f > 0.3 ? 1 : 0;
      return [
        { at: [0.42, tdc, 0.1], text: t('TDC', 'ඉහළ මළ සීමාව'), show: 1, tone: gold },
        { at: [0.42, bdc, 0.1], text: t('BDC', 'පහළ මළ සීමාව'), show: low, tone: gold },
        { at: [0.36, (tdc + bdc) / 2, 0.1], text: t('stroke', 'පහර දුර'), show: turn ? (c > 0.2 ? 1 : 0) : f > 0.95 ? 1 : 0, tone: good },
        { at: [-0.2, pinY(q) + 0.02, 0.05], text: t('Piston', 'පිස්ටනය'), show: parts * (turn ? Math.min(1, a * 4) : 1) },
        { at: [-0.22, y0 + 0.2, 0.05], text: t('Connecting rod', 'සම්බන්ධක දණ්ඩ'), show: parts * (turn ? Math.min(1, Math.max(0, a * 4 - 1)) : 1) },
        { at: [-0.24, y0 + 0.02, 0.1], text: t('Crankshaft', 'දඟර දණ්ඩ'), show: parts * (turn ? Math.min(1, Math.max(0, a * 4 - 2)) : 1) },
        { at: [r * Math.sin(q) + 0.12, y0 + r * Math.cos(q), 0.12], text: t('Crank pin', 'දඟර ඇණය'), show: turn ? (b > 0.05 && c === 0 ? 1 : 0) : 0 },
      ];
    },
  };
}

export const machineWorld = (job, t) => engine(t, job === 36);
// Step captions for the practical, in English and Sinhala.
machineWorld.steps = {
  36: [
    'The piston starts at top dead centre, with the crank pin directly above the shaft.~පිස්ටනය ඉහළ මළ සීමාවෙන් අරඹයි. දඟර ඇණය අක්ෂයට කෙළින්ම ඉහළින් පිහිටයි.',
    'Turn the crank. The pin moves in a circle and the connecting rod lets the piston slide straight down.~දඟරය කරකවන්න. ඇණය වෘත්තයක ගමන් කරන අතර සම්බන්ධක දණ්ඩ පිස්ටනයට කෙළින්ම පහළට ලිස්සීමට ඉඩ දෙයි.',
    'At 180° the piston is at bottom dead centre. Half a turn is one stroke.~180° දී පිස්ටනය පහළ මළ සීමාවේ පිහිටයි. වට භාගයක් එක් පහරකි.',
  ],
};
