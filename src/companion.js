// Position is a fraction of the available travel, so a saved corner stays
// attached to the board across rotations, resizing and multi-line input.
const icon = (d) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const move = icon('M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3');
const pause = icon('M8 5v14M16 5v14');
const play = icon('M6 4l13 8-13 8z');
const hide = icon('M5 12h14');
const clamp = (v) => Math.max(0, Math.min(1, v));

export function companion(find, learner, ui, player) {
  const bounds = find('.companionArea');
  const pet = find('.companion');
  const handle = pet.querySelector('.moveTeacher');
  const toggle = find('#showTeacher');
  const motion = pet.querySelector('.motion');
  const close = pet.querySelector('.hideTeacher');
  const pref = (learner.companion ??= { x: 0, y: 1 });
  const paper = find('.writing');
  const notes = find('.notes');
  // Wrap the lines alongside the docked character. Keep the rest of each
  // paragraph at full width, including text above and below the portrait.
  function wrap() {
    if (pet.hidden || !notes.childElementCount) {
      notes.removeAttribute('data-dock');
      return;
    }
    const rect = pet.getBoundingClientRect();
    const area = notes.getBoundingClientRect();
    const side = pref.x < 0.5 ? 'left' : 'right';
    const width = side === 'left' ? rect.right - area.left : area.right - rect.left;
    const start = Math.max(0, rect.top - area.top - 9);
    const end = Math.max(start, rect.bottom - area.top + 8);
    notes.dataset.dock = side;
    notes.style.setProperty('--wrap-width', width + 16 + 'px');
    notes.style.setProperty('--wrap-top', start + 'px');
    notes.style.setProperty('--wrap-bottom', end + 'px');
  }
  const observer = new ResizeObserver(wrap);
  observer.observe(bounds);
  const turns = new MutationObserver(wrap);
  turns.observe(notes, { childList: true });
  paper.addEventListener('scroll', wrap);
  function place() {
    pet.style.setProperty('--x', 100 * pref.x + '%');
    pet.style.setProperty('--y', 100 * pref.y + '%');
  }
  function dock() {
    pref.x = pref.x < 0.5 ? 0 : 1;
    place();
    wrap();
  }
  function update() {
    pet.hidden = !!pref.hidden;
    toggle.hidden = !pref.hidden;
    motion.innerHTML = pref.paused ? play : pause;
    const label = pref.paused ? 'Resume teacher animation' : 'Pause teacher animation';
    motion.setAttribute('aria-label', label);
    motion.title = label;
    player.animate(!pref.hidden && !pref.paused);
    dock();
  }
  handle.innerHTML = move;
  close.innerHTML = hide;
  close.onclick = () => {
    pref.hidden = true;
    update();
    toggle.focus({ preventScroll: true });
    ui.persist();
  };
  toggle.onclick = () => {
    pref.hidden = false;
    update();
    handle.focus({ preventScroll: true });
    ui.persist();
  };
  motion.onclick = () => {
    pref.paused = !pref.paused;
    update();
    ui.persist();
  };

  let drag, moved;
  pet.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0 || e.target.closest('.motion,.hideTeacher')) return;
    const rect = pet.getBoundingClientRect();
    moved = false;
    drag = {
      x: e.clientX,
      y: e.clientY,
      id: e.pointerId,
      dx: e.clientX - rect.left,
      dy: e.clientY - rect.top,
    };
    (e.target.closest('.moveTeacher') || pet).setPointerCapture(drag.id);
  };
  pet.onpointermove = (e) => {
    if (drag?.id !== e.pointerId) return;
    if (!moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 4) return;
    moved = true;
    const box = bounds.getBoundingClientRect();
    pref.x = clamp((e.clientX - drag.dx - box.left) / Math.max(1, box.width - pet.offsetWidth));
    pref.y = clamp((e.clientY - drag.dy - box.top) / Math.max(1, box.height - pet.offsetHeight));
    place();
  };
  pet.onlostpointercapture = () => {
    drag = null;
    dock();
    ui.persist();
  };
  handle.onkeydown = (e) => {
    const delta = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[
      e.key
    ];
    if (!delta) return;
    e.preventDefault();
    const step = e.shiftKey ? 1 : 0.08;
    pref.x = clamp(pref.x + delta[0]);
    pref.y = clamp(pref.y + step * delta[1]);
    dock();
    ui.persist();
  };
  // Tap the move button to switch sides without dragging.
  handle.onclick = (e) => {
    if (e.detail && moved) return;
    pref.x = pref.x < 0.5 ? 1 : 0;
    dock();
    ui.persist();
  };
  update();
  return () => {
    observer.disconnect();
    turns.disconnect();
    paper.removeEventListener('scroll', wrap);
  };
}
