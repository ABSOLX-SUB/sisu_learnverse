import { roster } from './web-models.js';
import { jobs } from './web.js';

const title = '<h1>Workshop day</h1>';
const sessions =
  '<section id="sessions">\n  <p>09:00 · Web design</p>\n  <p>10:00 · Logic</p>\n</section>';
const schedule =
  '<table>\n  <tr><th>Time</th><th>Workshop</th></tr>\n  <tr><td>09:00</td><td>Web design</td></tr>\n  <tr><td>10:00</td><td>Logic</td></tr>\n  <tr><td colspan="1">Lunch break</td></tr>\n</table>';
const theme = `body {
  background: #f3f0e7;
  color: #183831;
  font: 16px/1.5 system-ui;
  margin: 0;
  padding: 16px;
}
main {
  margin: 12px auto;
  padding: 24px;
  max-width: 390px;
  background: white;
  border-radius: 18px;
}
small {
  color: #00765c;
  font-weight: bold;
  letter-spacing: .1em;
}
h1 {
  font-size: 32px;
  line-height: 1.1;
  letter-spacing: -.04em;
  margin: 16px 0 24px;
}
button, a {
  display: inline-block;
  background: #105849;
  color: white;
  border: 0;
  border-radius: 24px;
  padding: 10px 18px;
  text-decoration: none;
  font: bold 15px system-ui;
}
section, ul, table {
  background: #eef5ef;
  padding: 12px 24px;
  border-radius: 12px;
  margin: 16px 0;
}
li, p { margin: 8px 0; }
section:target { background: #ffdf89; }
table { width: 100%; padding: 10px; }
td, th { padding: 6px; text-align: left; }
td[colspan="2"] { background: #ffdf89; }
input {
  width: 100%;
  padding: 8px;
  box-sizing: border-box;
  border: 1px solid #789a91;
  font: inherit;
}
@media (max-height: 270px) {
  body { padding: 6px; font-size: 14px; }
  main { margin: auto; padding: 10px 14px; }
  h1 { margin: 4px 0 8px; font-size: 20px; }
  section, ul, table { margin: 4px 0; padding: 4px 18px; }
  td, th, input { padding: 2px; }
  p, li { margin: 2px 0; }
  button, a { padding: 6px 12px; font-size: 13px; }
}`;
function matchesRule(css, selector, key, value) {
  const sheet = new CSSStyleSheet();
  sheet.replaceSync(css);
  return (
    Array.from(sheet.cssRules)
      .filter((r) => r.selectorText === selector && r.style[key])
      .at(-1)?.style[key] === value
  );
}
export function exercise(id, t) {
  const items = {
    webBrief: [
      '<p>Web design · 09:00</p>\n<button>Go</button>',
      t(
        'Replace “Go” with “Book a seat” so visitors know what happens next.',
        'ඊළඟ ක්‍රියාව පැහැදිලි කිරීමට “Go” වෙනුවට “Book a seat” ලියන්න.',
      ),
      t('Change the text between the button tags.', 'button ටැග අතර පාඨය වෙනස් කරන්න.'),
      (d) => d.querySelector('button')?.textContent.trim().toLowerCase() === 'book a seat',
    ],
    webRoute: [
      '<a href="#home">See sessions ↓</a>\n' + sessions,
      t(
        'Point the link to #sessions. Click it to highlight the timetable.',
        'සබැඳිය #sessions වෙත යොමු කරන්න. කාලසටහන ඉස්මතු කිරීමට එය ඔබන්න.',
      ),
      t('Match the href fragment to the section id.', 'href හි # පසුව section හි id යොදන්න.'),
      (d) => d.querySelector('a[href="#sessions"]') && d.querySelector('section#sessions'),
    ],
    webDocument: [
      '<p>Workshop day</p>\n' + sessions,
      t('Make “Workshop day” the main h1 heading.', '“Workshop day” ප්‍රධාන h1 මාතෘකාව කරන්න.'),
      t('Replace both p tags around the title with h1.', 'මාතෘකාව වටා ඇති p ටැග දෙකම h1 කරන්න.'),
      (d) => d.querySelector('h1')?.textContent.trim() === 'Workshop day',
    ],
    webLinks: [
      '<ul>\n  <li>Web design</li>\n  <li>Logic</li>\n</ul>',
      t(
        'Add Robotics as the third item in the list.',
        'ලැයිස්තුවේ තුන්වන අයිතමය ලෙස Robotics එක් කරන්න.',
      ),
      t('Insert another li inside the ul.', 'ul ඇතුළත තවත් li එකක් යොදන්න.'),
      (d) =>
        d.querySelector('ul > li:nth-child(3)')?.textContent.trim().toLowerCase() === 'robotics',
    ],
    webSchedule: [
      schedule,
      t(
        'Make the lunch break cell span both columns.',
        'දිවා විවේකය සහිත කොටුව තීරු දෙකටම පතුරවන්න.',
      ),
      t('Set colspan to 2 on the last td.', 'අවසන් td හි colspan අගය 2 කරන්න.'),
      (d) =>
        d.querySelector('table tr:last-child td[colspan="2"]')?.textContent.trim() ===
        'Lunch break',
    ],
    webStyles: [
      '<p class="note">5 seats left</p>\n<button>Book a seat</button>',
      t(
        'Set the .note text colour to teal in style.css.',
        'style.css හි .note පාඨයේ වර්ණය teal කරන්න.',
      ),
      t('Use color: teal inside the .note rule.', ' .note රීතියේ color: teal යොදන්න.'),
      (d, c) => d.querySelector('.note') && matchesRule(c, '.note', 'color', 'teal'),
      '.note {\n  color: gray;\n  font-weight: bold;\n}',
    ],
    webInspect: [
      sessions,
      t(
        'Fit the 520px timetable inside the phone with max-width.',
        'max-width යොදා 520px කාලසටහන දුරකථන තිරයට ගළපන්න.',
      ),
      t('Change max-width to 100% in #sessions.', '#sessions හි max-width අගය 100% කරන්න.'),
      (d, c) => d.querySelector('#sessions') && matchesRule(c, '#sessions', 'maxWidth', '100%'),
      '#sessions {\n  box-sizing: border-box;\n  width: 520px;\n  max-width: none;\n}',
    ],
    webSubmit: [
      '<form>\n  <label>Student ID\n    <input value="2">\n  </label>\n</form>',
      t(
        'Give the input the name sid so the form sends sid=2.',
        'පෝරමයෙන් sid=2 යැවීමට input එකට sid නම දෙන්න.',
      ),
      t('Add name="sid" inside the input tag.', 'input ටැගය තුළ name="sid" එක් කරන්න.'),
      (d) => d.querySelector('form input[name="sid"][value="2"]'),
    ],
    webServer: [
      '<p>Workshop ID</p>\n<input name="wid" value="10">',
      t(
        'Change the HTML value to 20. Which student booked Logic?',
        'HTML හි value අගය 20 කරන්න. Logic වෙන් කළේ කුමන සිසුවාද?',
      ),
      t(
        'Edit the value attribute of wid in index.html.',
        'index.html හි wid සඳහා value ගුණාංගය වෙනස් කරන්න.',
      ),
      (d) => d.querySelector('input[name="wid"][value="20"]'),
    ],
    webLaunch: [
      '<label for="old">Student ID</label>\n<input id="sid">',
      t(
        'Fix the broken label. Clicking Student ID should focus its input.',
        'Student ID එබූ විට අදාළ කොටුව සක්‍රිය වන ලෙස ලේබලය සකසන්න.',
      ),
      t(
        'Make the label’s for value match the input id.',
        'label හි for අගය input හි id අගයට සමාන කරන්න.',
      ),
      (d) => d.querySelector('label[for="sid"]') && d.querySelector('input#sid'),
    ],
  };
  const [body, goal, hint, check, style] = items[id];
  const content = [
    '<small>ICT CLUB &nbsp; / &nbsp; 2026</small>',
    ...(id === 'webDocument' ? [] : [title]),
    body,
  ].join('\n');
  return {
    goal,
    hint,
    check,
    file: style ? 'css' : 'html',
    html: '<main>\n  ' + content.replaceAll('\n', '\n  ') + '\n</main>',
    css: style ? style + '\n\n' + theme : theme,
  };
}

// Parse in an inert template. Only the exercise vocabulary reaches the sandbox.
const allowed = new Set(
  'main header footer nav article aside section div span p h1 h2 h3 h4 h5 h6 em strong i b small br hr ul ol li a table caption thead tbody tfoot tr th td form fieldset legend label input button select option textarea'.split(
    ' ',
  ),
);
const attrs = new Set(
  'id class title lang scope colspan rowspan required name value for selected checked placeholder'.split(
    ' ',
  ),
);
function parse(source) {
  const tpl = document.createElement('template');
  tpl.innerHTML = source;
  for (const el of tpl.content.querySelectorAll('*')) {
    if (!allowed.has(el.localName) || el.namespaceURI !== 'http://www.w3.org/1999/xhtml') {
      el.remove();
      continue;
    }
    for (const { name, value } of Array.from(el.attributes)) {
      if (
        attrs.has(name) ||
        (name === 'href' && /^#[\w-]+$/.test(value)) ||
        (name === 'type' && /^(text|number|radio|checkbox|button)$/.test(value))
      )
        continue;
      el.removeAttribute(name);
    }
  }
  return tpl;
}
export function webLab({ id, t, save, persist, storage }) {
  const item = exercise(id, t),
    job = jobs.find((j) => j.id === id);
  const drafts = (save.webLab ??= {});
  const initial = { html: item.html, css: item.css };
  const draft = { ...initial, ...drafts[id] };
  let file = item.file,
    editor,
    mount,
    timer,
    dirty = false,
    reset = false;
  const dialog = document.createElement('dialog');
  dialog.className = 'wl';
  dialog.setAttribute('aria-label', 'Web Lab');
  dialog.innerHTML = `<div class="wlHead"><strong><b>&lt;/&gt;</b> Web Lab</strong><span>ICT · ${job.topic}</span><button data-close aria-label="${t('Close', 'වසන්න')}">✕</button></div>
 <div class="wlGoal"><small>${t('YOUR EDIT', 'ඔබේ වෙනස')} · ${item.file === 'css' ? 'style.css' : 'index.html'}</small><div></div></div>
 <div class="wlBody">
 <div class="wlPane"><div class="wlNav"><button data-file="html">index.html</button><button data-file="css">style.css</button><button data-reset>↺ ${t('Reset', 'යළි සකසන්න')}</button></div>
 <div class="wlEditor"></div></div>
 <div class="wlPane">
 <div class="wlNav"><span>● ${t('Live preview', 'සජීවී පෙරදසුන')}</span><button data-size="wide">${t('Wide', 'පුළුල්')}</button><button data-size="phone">${t('Phone', 'දුරකථනය')}</button></div>
 <iframe title="${t('Live preview', 'සජීවී පෙරදසුන')}" sandbox="" referrerpolicy="no-referrer"></iframe>
 ${id === 'webServer' || id === 'webSubmit' ? '<div class="wlQuery"></div>' : ''}
 </div></div>
 <div class="wlFoot"><output aria-live="polite"></output><button data-check>✓ ${t('Check edit', 'පරීක්ෂා කරන්න')}</button></div>`;
  const $ = (s) => dialog.querySelector(s);
  const box = $('.wlEditor'),
    frame = $('iframe'),
    out = $('output');
  $('.wlGoal div').textContent = item.goal;
  document.body.append(dialog);
  dialog.showModal();
  function message(msg, ok = '') {
    out.dataset.ok = ok;
    out.textContent = msg;
  }
  function flush() {
    clearTimeout(timer);
    if (dirty) {
      drafts[id] = { ...draft };
      persist();
      dirty = false;
    }
  }
  function render() {
    const tpl = parse(draft.html);
    // Keep fragment links inside the preview even when the app uses hash routing.
    for (const link of tpl.content.querySelectorAll('a[href]'))
      link.setAttribute('href', 'about:srcdoc' + link.getAttribute('href'));
    frame.srcdoc = `<!doctype html><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'"><style>${draft.css.replaceAll('<', '\\3c ')}</style>${tpl.innerHTML}`;
    const query = $('.wlQuery');
    if (query) {
      const input = tpl.content.querySelector('input');
      const name = input?.getAttribute('name'),
        value = input?.getAttribute('value');
      query.textContent =
        id === 'webServer'
          ? t('Simulated PHP / MySQL', 'ආදර්ශ PHP / MySQL') +
            ' · wid=' +
            value +
            ' → sid: ' +
            ((name === 'wid' && roster(Number(value)).join(', ')) || '—')
          : t('Form data', 'පෝරම දත්ත') +
            ' → ' +
            (name ? new URLSearchParams([[name, value]]) : '—');
    }
  }
  function change(value) {
    draft[file] = value;
    dirty = true;
    reset = false;
    message(
      storage()
        ? t('Draft saved on this device', 'කෙටුම්පත මෙම උපාංගයේ සුරැකේ')
        : t('Session only', 'මෙම සැසියට පමණි'),
    );
    clearTimeout(timer);
    timer = setTimeout(() => {
      render();
      flush();
    }, 240);
  }
  function edit(key) {
    editor?.destroy();
    file = key;
    for (const b of dialog.querySelectorAll('[data-file]'))
      b.setAttribute('aria-pressed', b.dataset.file === file);
    box.replaceChildren();
    if (mount) editor = mount(box, draft[file], change, null, file.toUpperCase());
    else {
      const area = document.createElement('textarea');
      area.value = draft[file];
      area.spellcheck = false;
      area.setAttribute('aria-label', file.toUpperCase() + ' editor');
      area.oninput = () => change(area.value);
      box.append(area);
    }
  }
  function size(mode) {
    frame.style.maxWidth = mode === 'phone' ? '320px' : '100%';
    for (const b of dialog.querySelectorAll('[data-size]'))
      b.setAttribute('aria-pressed', b.dataset.size === mode);
  }
  dialog.onclick = (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const a = b.dataset;
    if ('close' in a) return dialog.close();
    if ('reset' in a) {
      if (!reset) {
        reset = true;
        return message(
          t(
            'Press Reset again to restore both starter files.',
            'ගොනු දෙකම මුල් තත්ත්වයට ගැනීමට නැවත ඔබන්න.',
          ),
        );
      }
      Object.assign(draft, initial);
      edit(item.file);
      change(draft[file]);
    } else reset = false;
    if (a.file) edit(a.file);
    if (a.size) size(a.size);
    if ('check' in a) {
      flush();
      render();
      const ok = !!item.check(parse(draft.html).content, draft.css);
      message(
        ok
          ? t(
              'Correct! Close Web Lab to continue the practical.',
              'නිවැරදියි! ප්‍රායෝගිකය ඉදිරියට ගෙන යාමට වෙබ් විද්‍යාගාරය වසන්න.',
            )
          : item.hint,
        String(ok),
      );
    }
  };
  dialog.onclose = () => {
    flush();
    editor?.destroy();
    dialog.remove();
  };
  size(id === 'webInspect' ? 'phone' : 'wide');
  message(
    t(
      'HTML & CSS only · No scripts or network requests',
      'HTML හා CSS පමණි · ස්ක්‍රිප්ට් හා ජාල ඉල්ලීම් අක්‍රියයි',
    ),
  );
  render();
  edit(file);
  import(new URL('assets/ict/editor.js?v=3', location.href).href)
    .then((mod) => {
      if (!dialog.open) return;
      const focused = box.contains(document.activeElement);
      mount = mod.mount;
      edit(file);
      if (focused) editor.focus();
    })
    .catch(() => {
      /* The plain text editor remains available offline. */
    });
  return () => dialog.close();
}
