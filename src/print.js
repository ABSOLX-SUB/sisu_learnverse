import { campaign } from './campaign.js';
import { texture } from './studio.js';

const typeReady = Promise.allSettled([
  document.fonts.load('800 113px Jakarta'),
  document.fonts.load('700 131px Caveat'),
  document.fonts.load('800 50px Jakarta'),
]);
export function printNotice(lab, invalidate) {
  const art = new Image();
  art.src = lab ? 'assets/practical.png' : 'assets/classroom.png';
  const map = texture(900, 1200, () => {});
  function paint(image) {
    const c = map.image.getContext('2d');
    c.setTransform(1.5, 0, 0, 1.5, 0, 0);
    campaign(c, lab, image);
    map.needsUpdate = true;
  }
  paint(null);
  Promise.all([typeReady, art.decode()])
    .then(() => paint(art))
    .catch(() => paint(null))
    .finally(invalidate);
  return map;
}
