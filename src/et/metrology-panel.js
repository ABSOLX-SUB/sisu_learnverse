import './vernier.css';
export function metrologyPanel(t, code, title, views, { topic, page = 74 } = {}) {
  const d = document.createElement('dialog');
  const $ = (q) => d.querySelector(q);
  const b = (key, label, css = '', extra = '') =>
    `<button type="button" data-vn="${key}" class="${css}" ${extra}>${label}</button>`;
  d.className = 'mtLab vnLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>ET &nbsp;/&nbsp; ${code}</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport">
 <div class="mtStage"><div class="vnSheet"><div class="vnGraphic"></div><div class="vnMarks"></div></div></div>
 <div class="vnStatus"></div>
 <div class="vnZoom">${b('out', '−', '', `aria-label="${t('Zoom out', 'කුඩා කරන්න')}"`)}${b('in', '+', '', `aria-label="${t('Zoom in', 'විශාල කරන්න')}"`)}</div>
 <div class="vnDock">${Object.entries(views)
   .map(([id, n]) => b(id, n))
   .join('')}</div>
 </div>
 <div class="mtPanel"><div class="vnMeta"><span>${topic ?? t('Precision measurement', 'නිරවද්‍ය මිනුම්')}</span><b class="mtStep"></b></div>
 <div class="vnTitle" tabindex="-1"></div><div class="vnMeter"></div><div class="vnInputs"></div><div role="status" class="vnNote"></div><div class="vnActions"></div>
 <div class="mtBase">${t(`Simulation · ${code} · p. ${page}`, `ආදර්ශය · ${code} · පි. ${page}`)}</div></div></div>`;
  document.body.append(d);
  d.showModal();

  return { d, $, b };
}
