let sequence = 0;

// The drawing is made from reusable vector parts so every coefficient can be
// represented by the corresponding number of whole molecules on the board.
function artwork(id) {
  const atom = (element, r, shades, ink) => `
    <radialGradient id="${id}${element}skin" cx=".34" cy=".25" r=".77">
      ${shades.map(([at, color]) => `<stop offset="${at}" stop-color="${color}"/>`).join('')}
    </radialGradient>
    <g id="${id}${element}" transform="scale(${r / 30})">
      <circle r="30" fill="url(#${id}${element}skin)"/>
      <circle r="29.7" fill="url(#${id}rim)" stroke="#242243" stroke-opacity=".08" stroke-width=".6"/>
      <ellipse cx="-11" cy="-14" rx="13" ry="8" transform="rotate(-32 -11 -14)" fill="url(#${id}shine)"/>
      <path d="M-20,-14Q-16,-20 -9,-22" stroke="white" opacity=".84" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="-22" cy="-9.5" r="1.3" fill="white" opacity=".68"/>
      <path d="M11 25Q19 22 23 14" opacity=".4" stroke="white" stroke-width="1.4" stroke-linecap="round" fill="none"/>
      <text y="7" x=".7" text-anchor="middle" font-family="Inter, sans-serif" font-size="19" font-weight="740" fill="${ink}">${element}</text>
    </g>`;

  const bond = (x1, y1, x2, y2, width) =>
    `<rect transform="translate(${x1} ${y1}) rotate(${(Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI})" y="${-width / 2}" width="${Math.hypot(x2 - x1, y2 - y1)}" height="${width}" fill="url(#${id}bond)"/>`;

  return `<svg aria-hidden="true" style="position:absolute;width:0;height:0;pointer-events:none">
    <defs>
      <linearGradient id="${id}bond" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#85829a"/><stop offset=".23" stop-color="#f7f9ff"/>
        <stop offset=".61" stop-color="#b2b4ca"/><stop offset=".92" stop-color="#6d6d82"/><stop offset="1" stop-color="#b2b3bf"/>
      </linearGradient>
      <radialGradient id="${id}rim">
        <stop offset=".69" stop-color="white" stop-opacity="0"/><stop offset=".94" stop-color="#fff5e1" stop-opacity=".03"/>
        <stop offset="1" stop-color="#fff8f3" stop-opacity=".46"/>
      </radialGradient>
      <radialGradient id="${id}shine">
        <stop stop-color="white" stop-opacity=".75"/><stop offset="1" stop-color="white" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="${id}shadow">
        <stop stop-color="#3b335d" stop-opacity=".18"/><stop offset=".6" stop-color="#423965" stop-opacity=".065"/>
        <stop offset="1" stop-color="#443957" stop-opacity="0"/>
      </radialGradient>
      ${atom(
        'H',
        21,
        [
          [0, '#ffffff'],
          [0.39, '#f3f9ff'],
          [0.64, '#d2deed'],
          [0.86, '#8da3bd'],
          [1, '#6f7b93'],
        ],
        '#485e7e',
      )}
      ${atom(
        'O',
        28,
        [
          [0, '#ffbbb4'],
          [0.31, '#ff6255'],
          [0.59, '#f13631'],
          [0.83, '#c31428'],
          [1, '#910f25'],
        ],
        '#fff8f5',
      )}
      <g id="${id}0">
        <ellipse cy="33" rx="51" ry="9" fill="url(#${id}shadow)"/>
        ${bond(-27, 11, 27, -11, 12)}
        <use href="#${id}H" x="-27" y="11"/><use href="#${id}H" x="27" y="-11"/>
      </g>
      <g id="${id}1">
        <ellipse cy="44" rx="63" ry="11" fill="url(#${id}shadow)"/>
        ${bond(-35, -18, 35, 4, 9)}${bond(-35, -4, 35, 18, 9)}
        <use href="#${id}O" x="-35" y="-11"/><use href="#${id}O" x="35" y="11"/>
      </g>
      <g id="${id}2">
        <ellipse cy="43" rx="68" ry="11" fill="url(#${id}shadow)"/>
        ${bond(-44, 19, 0, -15, 12)}${bond(44, 19, 0, -15, 12)}
        <use href="#${id}O" y="-15"/>
        <use href="#${id}H" x="-44" y="19"/><use href="#${id}H" x="44" y="19"/>
      </g>
    </defs>
  </svg>`;
}

function molecules(id, index, count) {
  const scale = [
    [1.36, 1.04, 1.06],
    [0.87, 0.69, 0.64],
    [0.72, 0.54, 0.51],
    [0.68, 0.54, 0.51],
    [0.46, 0.36, 0.35],
    [0.46, 0.36, 0.35],
  ][count - 1][index];
  return Array.from({ length: count }, (_, n) => {
    let x = 77,
      y = 61;
    if (count === 2) {
      x = n ? 108 : 46;
      y = n ? 88 : 36;
    } else if (count > 2) {
      const full = Math.ceil(count / 2);
      const row = n < full ? 0 : 1;
      const cols = row ? count - full : full;
      x = (((n % full) + 0.5) * 154) / cols;
      y = row ? 91 : 32;
    }
    return `<use href="#${id}${index}" transform="translate(${x} ${y}) scale(${scale})"/>`;
  }).join('');
}

const styles = `
.waterModel {
  margin-inline:auto; width:min(526px,100%); container-type:inline-size;
  color:#222238;font:520 14px/1.45 Inter,Noto,sans-serif;
  font-variant-numeric:tabular-nums;user-select:none;
}
.waterModel .reaction {display:grid;grid-template-columns:1fr 5% 1fr 7% 1fr;align-items:center}
.waterModel .chemical {display:grid;justify-items:center;min-width:0}
.waterModel .particle {display:block;width:100%;max-height:130px;overflow:visible}
.waterModel .operator {width:100%;align-self:start;margin-top:9.4cqw;color:#70678b;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;stroke-width:2.5;fill:none}
.waterModel .coefficient {display:flex;align-items:center;gap:clamp(2px,1.4cqw,8px);margin:12px 0 18px}
.waterModel .formula {font:730 clamp(15px,4.4cqw,23px)/1.2 Inter,sans-serif;letter-spacing:-.035em;white-space:nowrap}
.waterModel .formula b {color:#6236c9;font-weight:730;margin-right:2px}
.waterModel button {
  font:630 14px/1.45 Inter,Noto,sans-serif;
  padding:0;display:inline-flex;align-items:center;justify-content:center;
  background:none;border:none;cursor:pointer;transform:none;border-radius:10px;
  color:#6236c9;position:relative;flex:none;gap:5px;letter-spacing:0;
}
.waterModel .coefficient button {
  width:clamp(22px,6.3cqw,34px);aspect-ratio:1;
  background:#f5f2ff;border:1px solid #e3ddf9;
}
.waterModel button::after {content:'';position:absolute;inset:-5px;}
.waterModel button:disabled {color:#a7a3b8;background:#f7f7fa;border-color:#eeedf3;cursor:default}
.waterModel button:hover:enabled {background:#ebe4ff;color:#4b20ac;transform:none}
.waterModel button:focus-visible {outline:2px solid #6236c9;outline-offset:2px}
.waterModel button svg,.waterModel .result svg {width:16px;height:16px;stroke:currentColor;stroke-width:2;fill:none;stroke-linecap:round;stroke-linejoin:round}
.waterModel .waterMeter {display:flex;align-items:center;gap:4%;border-top:1px solid #eeebf5;padding-top:13px}
.waterModel .total {display:inline-flex;align-items:center;gap:6px;color:#47435c;white-space:nowrap;font-weight:600}
.waterModel .total b {font-weight:700;border-radius:50%;width:25px;height:25px;display:grid;place-items:center;background:#e8f1ff;color:#375783;font-size:13px}
.waterModel .total:nth-child(2) b {background:#ffebe8;color:#b52624}
.waterModel .total.mismatch {color:#a03811}
.waterModel .result {display:inline-flex;align-items:center;gap:5px;border-radius:30px;color:#0b7253;background:#e3f7ef;padding:6px 11px;font-weight:660;font-size:13px}
.waterModel .result.mismatch {background:#fff0de;color:#944007}
.waterModel .restart {margin-left:auto;color:#675e7a;font-size:13px;padding:8px}
@container (max-width:430px) {
  .waterModel .waterMeter {gap:8px;flex-wrap:wrap;padding-top:10px}
  .waterModel .total,.waterModel .result {font-size:12px;gap:4px}
  .waterModel .total b {width:20px;height:20px;font-size:11px}
  .waterModel .restart span {display:none}
  .waterModel .coefficient {margin-bottom:10px}
}
@container (max-width:335px) {
  .waterModel .coefficient {display:grid;grid-template-columns:1fr 1fr;gap:4px 10px}
  .waterModel .coefficient button {width:30px}
  .waterModel .formula {grid-area:1/1/2/-1;text-align:center}
  .waterModel .result {padding:4px 6px}
}
`;

const mark = (d) => `<svg aria-hidden="true" viewBox="0 0 20 20"><path d="${d}"/></svg>`;

export function waterModel({ si = false } = {}) {
  const id = `water-${++sequence}-`;
  const counts = [2, 1, 2];
  const names = si ? ['හයිඩ්‍රජන්', 'ඔක්සිජන්', 'ජලය'] : ['hydrogen', 'oxygen', 'water'];
  const model = document.createElement('div');
  model.className = 'waterModel';
  model.lang = si ? 'si' : 'en';
  model.setAttribute('role', 'group');
  model.setAttribute(
    'aria-label',
    si ? 'ජලය සෑදීමේ ප්‍රතික්‍රියාව තුලනය කරන්න' : 'Balance the equation for water',
  );
  const minus = si ? 'අඩු කරන්න' : 'Decrease';
  const plus = si ? 'වැඩි කරන්න' : 'Increase';
  const reset = si ? 'යළි සකසන්න' : 'Reset';
  const chemical = (index, formula) => `<div class="chemical">
    <svg class="particle" viewBox="0 0 154 126" aria-hidden="true"></svg>
    <div class="coefficient">
      <button type="button" aria-label="${minus} ${names[index]}">${mark('M4 10h12')}</button>
      <span class="formula"><b></b>${formula}</span>
      <button type="button" aria-label="${plus} ${names[index]}">${mark('M4 10h12M10 4v12')}</button>
    </div>
  </div>`;
  model.innerHTML = `<style>${styles}</style>${artwork(id)}
    <div class="reaction">
      ${chemical(0, 'H₂')}
      <svg class="operator" aria-hidden="true" viewBox="0 0 26 26"><path d="M5 13h16M13 5v16"/></svg>
      ${chemical(1, 'O₂')}
      <svg class="operator" aria-hidden="true" viewBox="0 0 36 26"><path d="M3 13h29m-8-8 8 8-8 8"/></svg>
      ${chemical(2, 'H₂O')}
    </div>
    <div class="waterMeter" role="status" aria-atomic="true">
      <span class="total"><b>H</b><span></span></span>
      <span class="total"><b>O</b><span></span></span>
      <span class="result"></span>
      <button type="button" class="restart" title="${reset}" aria-label="${reset}">${mark('M3 3v5h5M3 8a7 7 0 1 1 1 7')}<span>${reset}</span></button>
    </div>`;
  const controls = [...model.querySelectorAll('.chemical')];
  const totals = model.querySelectorAll('.total');
  const result = model.querySelector('.result');
  const paint = () => {
    const [h, o, w] = counts;
    controls.forEach((el, i) => {
      const [down, up] = el.querySelectorAll('button');
      down.disabled = counts[i] === 1;
      up.disabled = counts[i] === 6;
      el.querySelector('b').textContent = counts[i] === 1 ? '' : counts[i];
      el.querySelector('.particle').innerHTML = molecules(id, i, counts[i]);
    });
    [
      [h * 2, w * 2],
      [o * 2, w],
    ].forEach(([left, right], i) => {
      totals[i].classList.toggle('mismatch', left !== right);
      totals[i].lastChild.textContent = left + (left === right ? ' = ' : ' ≠ ') + right;
    });
    const balanced = h === w && 2 * o === w;
    result.classList.toggle('mismatch', !balanced);
    result.innerHTML = balanced
      ? mark('M3 10l5 5L17 5') + (si ? 'තුලිතයි' : 'Balanced')
      : si
        ? 'අතුලිතයි'
        : 'Unbalanced';
  };
  model.snapshot = () => {
    const [h, o, w] = counts;
    const equation =
      (h === 1 ? '' : h) + 'H₂ + ' + (o === 1 ? '' : o) + 'O₂ → ' + (w === 1 ? '' : w) + 'H₂O';
    return { coefficients: counts.slice(), text: equation + ' · ' + result.textContent };
  };
  model.setCounts = (values) => {
    if (
      Array.isArray(values) &&
      values.length === 3 &&
      values.every((n) => Number.isInteger(n) && n >= 1 && n <= 6)
    ) {
      counts.splice(0, 3, ...values);
      paint();
    }
  };
  function update() {
    paint();
    model.dispatchEvent(new CustomEvent('balancechange', { detail: counts.slice() }));
  }
  controls.forEach((el, i) =>
    el.querySelectorAll('button').forEach((b, n) => {
      b.onclick = () => {
        counts[i] += n ? 1 : -1;
        update();
      };
    }),
  );
  model.querySelector('.restart').onclick = () => {
    counts.splice(0, 3, 2, 1, 2);
    update();
  };
  paint();
  return model;
}
