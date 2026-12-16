// Shared controls for the lesson board, transcript and recall view.
const paths = {
  pin: 'M14 3l7 7-3 1-4 5v4l-5-5-6 6 6-6-5-5h4l5-4z',
  map: 'M3 9h6v6H3zM15 3h6v6h-6zM15 15h6v6h-6zM9 12h3V6h3m-3 6v6h3',
  board: 'M4 4h7v7H4zM14 4h6v16h-6zM4 14h7v6H4z',
  notes: 'M5 3h10l4 4v14H5zM14 3v5h5M9 12h6M9 16h4',
  recall:
    'M7 16h10a3 3 0 0 0 3-3V6a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3ZM6 19h12M9 22h6M10 8c0-3 4-3 4 0 0 1.6-2 1.3-2 2.6M12 13h.01',
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  back: 'M15 6l-6 6 6 6',
  next: 'm9 6 6 6-6 6',
  down: 'm6 9 6 6 6-6',
  pointer: 'M4 3l16 9-7 1.6L9.7 21z',
  hand: 'M7.4 12V5a1.6 1.6 0 0 1 3.2 0v5-7a1.6 1.6 0 0 1 3.2 0v7-5a1.6 1.6 0 0 1 3.2 0v6-3a1.6 1.6 0 0 1 3.2 0v6c0 5-2.7 8-7.4 8-3.1 0-4.8-1.1-6.6-3.7L3 13a1.8 1.8 0 0 1 2.7-2.3L7.4 13Z',
  pen: 'm15 5 4 4M4 16 17 3q1-1 2 0l2 2q1 1 0 2L8 20l-5 1zM4 16l4 4',
  sticky: 'M4 4h16v10l-6 6H4zM14 20v-6h6',
  text: 'M4 7V4h16v3M12 4v16M8 20h8',
  connect: 'M3 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0M7 17c9 0 1-11 13-11m-4-4 4 4-4 4',
  eraser: 'M10 20H7l-5-5L14 3l8 8-9 9H9M7 10l8 8m-3 2h9',
  undo: 'M4 10h11a5 5 0 0 1 0 10h-4M9 5l-5 5 5 5',
  redo: 'M20 10H9a5 5 0 0 0 0 10h4M15 5l5 5-5 5',
  fit: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
  minus: 'M5 12h14',
  plus: 'M5 12h14M12 5v14',
  close: 'M6 6l12 12M6 18 18 6',
  settings:
    'M3 7h4m4 0h10M3 17h10m4 0h4M7 7a2 2 0 1 1 4 0 2 2 0 1 1-4 0M13 17a2 2 0 1 1 4 0 2 2 0 1 1-4 0',
  lab: 'M8 3h8M10 3v7l-6 9q-1 2 1 2h14q2 0 1-2l-6-9V3M7 14h10',
  send: 'M12 20V4m-7 7 7-7 7 7',
  clear: 'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  check: 'm5 12 5 5L20 6',
  expand: 'M4 10V4h6M14 20h6v-6M4 4l6 6m4 4 6 6',
  help: 'M2 12a10 10 0 1 0 20 0 10 10 0 0 0-20 0M9 9a3 3 0 1 1 5 2.2c-1.4 1-2 1-2 2.8M12 17h.01',
};
export const mark = (key) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
export const button = (key, label, attrs = '') =>
  `<button type="button" aria-label="${label}" title="${label}" ${attrs}>${mark(key)}</button>`;
export const modeButtons = `<div class="studyModes" role="group" aria-label="Classroom view">${['board', 'map', 'notes', 'recall'].map((k) => `<button data-view="${k}" title="${k[0].toUpperCase() + k.slice(1)}" aria-pressed="false">${mark(k)}<span>${k[0].toUpperCase() + k.slice(1)}</span></button>`).join('')}</div>`;
export const studioTools = `
<div class="sceneNav floating">
  <button id="sceneMenu" aria-label="Choose a topic" aria-expanded="false">${mark('lab')}<span></span>${mark('down')}</button>
  <button id="newBoard" title="New board" aria-label="New board">${mark('plus')}</button>
  <div class="topicList floating" hidden></div>
</div>
<div class="artTools floating" role="group" aria-label="Whiteboard tools">
  ${[
    ['pointer', 'Select or move'],
    ['hand', 'Pan'],
    ['pen', 'Draw'],
    ['sticky', 'Sticky note'],
    ['text', 'Add text'],
    ['connect', 'Draw an arrow'],
    ['eraser', 'Erase an annotation'],
  ]
    .map(([k, label]) => button(k, label, `data-tool="${k}" aria-pressed="false"`))
    .join('')}
  <hr>${button('undo', 'Undo', 'data-edit="undo"') + button('redo', 'Redo', 'data-edit="redo"')}
  <div class="inkChoices floating" hidden></div>
</div>
<div class="viewTools floating">
  ${button('minus', 'Zoom out', 'data-zoom="out"')}<button data-zoom="reset" title="Actual size">100%</button>${button('plus', 'Zoom in', 'data-zoom="in"')}
  ${button('fit', 'Fit to screen', 'data-zoom="fit"')}
</div>
<div class="canvasHint" role="status" hidden></div>`;

export function setupScenes(find, { choose, saveView }) {
  const list = find('.topicList'),
    menu = find('#sceneMenu');
  const close = () => {
    list.hidden = true;
    menu.setAttribute('aria-expanded', 'false');
  };
  function update(items, selected, view) {
    close();
    menu.querySelector('span').textContent = items[selected];
    menu.title = items[selected];
    menu.querySelector('svg').outerHTML = mark(selected ? 'notes' : 'lab');
    list.replaceChildren();
    items.forEach((title, i) => {
      const btn = document.createElement('button');
      btn.innerHTML =
        mark(i === 0 ? 'lab' : 'notes') + '<span></span>' + (i === selected ? mark('check') : '');
      btn.querySelector('span').textContent = title;
      btn.onclick = () => {
        close();
        choose(i);
        menu.focus();
      };
      list.append(btn);
    });
    for (const btn of document.querySelectorAll('.studyModes button'))
      btn.setAttribute('aria-pressed', btn.dataset.view === view);
    find('.studio').dataset.view = view;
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
  document.querySelector('.studyModes').onclick = (e) => {
    const view = e.target.closest('[data-view]')?.dataset.view;
    if (view) saveView(view);
  };
  return { update, dispose: () => events.abort() };
}
