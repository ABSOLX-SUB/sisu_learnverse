import { labDialog } from './lab-dialog.js';
import { shopFrame, quotes, rates } from './business-models.js';
import { jobs } from './business.js';

export function openShop(id, t) {
  const supply = id === 'shopSupply',
    trade = id === 'shopTrade';
  const job = jobs.find((j) => j.id === id);
  const heading = t(...job.name.split('~'));
  const range = (key, label, min, max, step) =>
    `<label class="iotRead" for="biz-${key}">${label}<b data-read="${key}"></b></label><input data-range="${key}" id="biz-${key}" type="range" min="${min}" max="${max}" step="${step}">`;
  const role = (side, label) =>
    `<strong>${label}</strong><div class="iotPresets" role="group" aria-label="${label}"><button data-side="${side}" data-role="B">${t('Business', 'ව්‍යාපාරය')}</button><button data-side="${side}" data-role="C">${t('Individual', 'පුද්ගලයා')}</button></div>`;
  const controls = supply
    ? `<p>${t('A charges Rs 90 per book plus Rs 900 delivery. B charges Rs 95 plus Rs 100 delivery. Choose the lower total. Can you find a tie?', 'A එකකට රු. 90 යි, බෙදාහැරීමට රු. 900 යි. B එකකට රු. 95 යි, බෙදාහැරීමට රු. 100 යි. අඩුම එකතුව තෝරන්න. දෙකම සමාන වන්නේ කවදාද?')}</p>
 ${range('qty', t('Books', 'පොත්'), 10, 250, 10)}
 <div class="iotPresets"><button data-vendor="A"></button><button data-vendor="B"></button></div>`
    : trade
      ? `<p>${t('Change the parties on the same marketplace. Predict the code, then send the parcel.', 'එකම වේදිකාවේ ගනුදෙනු කරන දෙපාර්ශ්වය වෙනස් කරන්න. කේතය අනුමාන කර පාර්සලය යවන්න.')}</p>
 ${role('seller', t('Seller', 'විකුණුම්කරු'))}${role('buyer', t('Buyer', 'ගැනුම්කරු'))}<div class="iotPresets"><button data-send>${t('Send parcel', 'පාර්සලය යවන්න')} →</button></div>`
      : `<p>${t('Each view allows one click and each click allows one purchase. Hold sales steady while changing clicks. Which rates change?', 'එක් දර්ශනයකට එක් ක්ලික් කිරීමක් හා එක් ක්ලික් කිරීමකට එක් මිලදී ගැනීමක් කළ හැකියි. විකුණුම් ගණන එලෙසම තබා ක්ලික් ගණන වෙනස් කරන්න. වෙනස් වන අනුපාත මොනවාද?')}</p>
 ${range('views', t('Views', 'දර්ශන'), 0, 4000, 100)}
 ${range('clicks', t('Clicks', 'ක්ලික්'), 0, 2000, 1)}
 ${range('sales', t('Sales', 'විකුණුම්'), 0, 100, 1)}
 <div class="iotPresets"><button data-preset="A">A · 100 / 8</button><button data-preset="B">B · 150 / 9</button></div>`;
  const { d, $, canvas, paint } = labDialog(
    t,
    t('Bookshop lab', 'පොත්හලේ පුහුණුව') + ' · ' + job.topic,
    heading,
    `<h2>${heading}</h2>${controls}<div class="iotNote" aria-live="polite"></div>`,
  );
  const log = $('.iotLog'),
    note = $('.iotNote');
  let s, angle, frame;
  function reset() {
    s = {
      id,
      k: 0,
      n: 3,
      qty: 100,
      compare: supply,
      seller: 'B',
      buyer: 'C',
      views: 2000,
      clicks: 100,
      sales: 8,
    };
    angle = 0;
    refresh();
  }
  function draw() {
    const scene = shopFrame({ ...s, code: s.seller + '2' + s.buyer, reveal: s.k === 1 }, angle);
    paint(scene.parts);
    scene.lettering(canvas, t);
  }
  function animate() {
    cancelAnimationFrame(frame);
    const start = performance.now(),
      still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    function move() {
      if (!d.open) return;
      s.k = still ? 1 : Math.min(1, (performance.now() - start) / 1100);
      draw();
      if (s.k < 1) frame = requestAnimationFrame(move);
    }
    move();
  }
  function refresh(run = false) {
    cancelAnimationFrame(frame);
    s.k = 0;
    if (!supply && !trade) {
      s.clicks = Math.min(s.views, s.clicks);
      s.sales = Math.min(s.clicks, s.sales);
      $('#biz-clicks').max = s.views;
      $('#biz-sales').max = s.clicks;
    }
    for (const el of d.querySelectorAll('[data-range]')) {
      const key = el.dataset.range;
      el.value = s[key];
      $('[data-read="' + key + '"]').textContent = s[key];
    }
    if (supply) {
      const { a, b, saving, best } = quotes(s.qty);
      for (const el of d.querySelectorAll('[data-vendor]')) {
        const v = el.dataset.vendor;
        el.textContent = v + ' · Rs ' + (v === 'A' ? a : b).toLocaleString('en-US');
        el.setAttribute('aria-pressed', v === s.vendor);
      }
      note.textContent = !s.vendor
        ? t('Choose A or B to send the delivery.', 'බෙදාහැරීම සඳහා A හෝ B තෝරන්න.')
        : !saving
          ? t('Tie! Both delivery totals are equal.', 'සමානයි! බෙදාහැරීම සමඟ එකතු දෙකම සමානයි.')
          : s.vendor === best
            ? t('You saved Rs ', 'ඔබේ ඉතිරිය රු. ') + saving
            : best + t(' would save Rs ', ' තෝරාගත් විට ඉතිරිය රු. ') + saving;
      log.innerHTML = `<span>A · ${s.qty} × 90 + 900 = ${a}</span><span>B · ${s.qty} × 95 + 100 = ${b}</span>`;
    } else if (trade) {
      for (const el of d.querySelectorAll('[data-side]'))
        el.setAttribute('aria-pressed', s[el.dataset.side] === el.dataset.role);
      const code = s.seller + '2' + s.buyer;
      const example = {
        B2B: t('Printer → Bookshop', 'මුද්‍රණාලය → පොත්හල'),
        B2C: t('Bookshop → Student', 'පොත්හල → සිසුවා'),
        C2C: t('Student → Classmate', 'සිසුවා → පන්තියේ මිතුරා'),
        C2B: t('Individual designer → Publisher', 'නිර්මාණකරු → ප්‍රකාශකයා'),
      };
      note.textContent = example[code];
      log.textContent = run
        ? code + ' · ' + example[code]
        : t('Read from seller to buyer.', 'විකුණුම්කරුගෙන් ගැනුම්කරු වෙත කියවන්න.');
    } else {
      const [ctr, conversion, overall] = rates(s.views, s.clicks, s.sales);
      const row = (name, n, base, r) =>
        `<tr><th>${name}</th><td>${n} / ${base}</td><td>${r}</td></tr>`;
      log.innerHTML =
        '<table><tbody>' +
        row(t('Clicks / views', 'ක්ලික් / දර්ශන'), s.clicks, s.views, ctr) +
        row(t('Sales / clicks', 'විකුණුම් / ක්ලික්'), s.sales, s.clicks, conversion) +
        row(t('Sales / views', 'විකුණුම් / දර්ශන'), s.sales, s.views, overall) +
        '</tbody></table>';
      note.textContent =
        s.clicks === 0
          ? t('A dash means the denominator is zero.', 'ඉරක් යොදා ඇත්තේ හරය බිංදුව වන විටයි.')
          : t('Sales per click', 'ක්ලික් අනුව විකුණුම්') +
            ' ' +
            conversion +
            ' · ' +
            t('per view', 'දර්ශන අනුව') +
            ' ' +
            overall;
    }
    if (run) animate();
    else frame = requestAnimationFrame(draw);
  }
  d.oninput = (e) => {
    const key = e.target.dataset.range;
    if (!key) return;
    s[key] = e.target.valueAsNumber;
    s.vendor = null;
    refresh();
  };
  d.onclick = (e) => {
    const a = e.target.closest('button')?.dataset;
    if (!a) return;
    if ('close' in a) return d.close();
    if ('again' in a) return reset();
    if (a.turn) {
      angle += (Number(a.turn) * Math.PI) / 4;
      draw();
      return;
    }
    if (a.side) s[a.side] = a.role;
    if (a.vendor) s.vendor = a.vendor;
    if (a.preset)
      Object.assign(s, {
        views: 2000,
        clicks: a.preset === 'A' ? 100 : 150,
        sales: a.preset === 'A' ? 8 : 9,
      });
    refresh(!!a.vendor || 'send' in a || !!a.preset);
  };
  d.onclose = () => {
    cancelAnimationFrame(frame);
    d.remove();
  };
  reset();
  return () => d.close();
}
