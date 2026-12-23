import { drawer } from '../et/projection.js';
export function labDialog(t, title, description, body) {
  const d = document.createElement('dialog');
  d.className = 'iotLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-labelledby', 'iotTitle');
  d.innerHTML = `<div class="iotHead"><b id="iotTitle">${title}</b><button data-again aria-label="${t('Reset', 'යළි අරඹන්න')}">↺ <span>${t('Reset', 'යළි අරඹන්න')}</span></button><button data-close aria-label="${t('Close', 'වසන්න')}">✕</button></div>
 <div class="iotBody"><div class="iotScene"><canvas width="840" height="640" role="img" aria-label="${description}"></canvas>
 <div class="iotRotate"><button data-turn="-1" aria-label="${t('Rotate left', 'වමට')}">↶</button><button data-turn="1" aria-label="${t('Rotate right', 'දකුණට')}">↷</button></div></div>
 <section>${body}</section></div>
 <div class="iotLog"></div>`;
  document.body.append(d);
  d.showModal();
  const $ = (sel) => d.querySelector(sel);
  const canvas = $('canvas'),
    paint = drawer(canvas);
  return { d, $, canvas, paint };
}
