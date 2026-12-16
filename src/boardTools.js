// Shared classroom board and topic controls.
const paths = {
  document: 'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4',
  next: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  bookmark: 'M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4z',
  topics: 'M4 6h.01M4 12h.01M4 18h.01M9 6h11M9 12h11M9 18h11',
  shrink: 'M4 9h5V4M15 4v5h5M9 20v-5H4m16 0h-5v5',
  plus: 'M5 12h14M12 5v14',
  settings:
    'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0M13 17a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
  lab: 'M8 3h8M10 3v7l-6 9q-1 2 1 2h14q2 0 1-2l-6-9V3M7 14h10',
  send: 'M12 20V4m-7 7 7-7 7 7',
  check: 'm5 12 5 5L20 6',
  expand: 'M4 10V4h6M14 20h6v-6M4 4l6 6m4 4 6 6',
};
export const mark = (key) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
export const button = (key, label, attrs = '') =>
  `<button type="button" aria-label="${label}" title="${label}" ${attrs}>${mark(key)}</button>`;
export const studioTools = `
<div class="sceneNav floating">
  <button id="sceneMenu" aria-label="Choose a topic" aria-expanded="false">${mark('topics')}<span></span>${mark('down')}</button>
  <button id="newBoard" title="New board" aria-label="New board">${mark('plus')}</button>
  <div class="topicList floating" hidden></div>
</div>
<div class="canvasHint" role="status"></div>`;

export function setupScenes(find, choose) {
  const list = find('.topicList'),
    menu = find('#sceneMenu');
  const close = () => {
    list.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
  };
  function update(items, selected) {
    close();
    menu.querySelector('span').textContent = 'Topics';
    menu.title = items[selected];
    menu.setAttribute('aria-label', 'Topics · ' + items[selected]);
    list.replaceChildren();
    items.forEach((title, i) => {
      const btn = document.createElement('button');
      btn.innerHTML =
        mark(i === 0 ? 'lab' : 'document') +
        '<span></span>' +
        (i === selected ? mark('check') : '');
      btn.querySelector('span').textContent = title;
      btn.onclick = () => {
        close();
        choose(i);
        menu.focus();
      };
      list.append(btn);
    });
  }
  menu.onclick = () => {
    if (!list.hidden) return close();
    list.hidden = false;
    menu.setAttribute('aria-expanded', 'true');
    list.querySelector('button').focus();
  };
  const events = new AbortController();
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.target.closest('.sceneNav')) close();
    },
    { signal: events.signal },
  );
  list.onkeydown = (e) => {
    if (e.key === 'Escape') {
      close();
      menu.focus();
    }
  };
  list.onfocusout = (e) => {
    if (e.relatedTarget && !e.relatedTarget.closest('.sceneNav')) close();
  };
  return { update, close, dispose: () => events.abort() };
}
