import '../et/vernier.css';
// Shell for a BST 3D practical. It follows the ET metrology panel so both subjects
// share one layout, and it labels the header and footer for the BST guide.
export function labPanel(t, job, title, views, topic) {
  const d = document.createElement('dialog');
  const $ = (q) => d.querySelector(q);
  const b = (key, label, css = '', extra = '') =>
    `<button type="button" data-vn="${key}" class="${css}" ${extra}>${label}</button>`;
  d.className = 'mtLab vnLab btLab';
  d.lang = t('en', 'si');
  d.setAttribute('aria-label', title);
  d.innerHTML = `<div class="mtHeader">${b('exit', '← ' + t('Back', 'ආපසු'))}<b>${title}</b><span>BST &nbsp;/&nbsp; ${job.code}</span>${b('reset', '↺ ' + t('Reset', 'යළි අරඹන්න'))}</div>
 <div class="mtBody"><div class="mtViewport">
 <div class="mtStage"><div class="vnSheet"><div class="vnGraphic"></div><div class="vnMarks"></div></div></div>
 <div class="vnStatus"></div>
 <div class="vnZoom">${b('out', '−', '', `aria-label="${t('Zoom out', 'කුඩා කරන්න')}"`)}${b('in', '+', '', `aria-label="${t('Zoom in', 'විශාල කරන්න')}"`)}${b('cam', '⟲', '', `aria-label="${t('Reset camera', 'කැමරාව යළි සකසන්න')}"`)}</div>
 <div class="vnDock">${Object.entries(views)
   .map(([id, n]) => b(id, n))
   .join('')}</div>
 </div>
 <div class="mtPanel"><div class="vnMeta"><span>${topic}</span><b class="mtStep"></b></div>
 <div class="vnTitle" tabindex="-1"></div><div class="vnMeter"></div><div class="vnInputs"></div><div role="status" class="vnNote"></div><div class="vnActions"></div>
 <div class="mtBase">${t(`Simulation · Grade ${job.grade} · ${job.code} · Guide p. ${job.page}`, `ආදර්ශය · ${job.grade} ශ්‍රේණිය · ${job.code} · අත්වැල පිටුව ${job.page}`)}</div></div></div>`;
  document.body.append(d);
  d.showModal();
  return { d, $, b };
}
