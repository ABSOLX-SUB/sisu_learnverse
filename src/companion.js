// Position is a fraction of the available travel, so a saved corner stays
// attached to the board across rotations, resizing and multi-line input.
const icon = (d) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const move = icon('M12 2v20M2 12h20M9 5l3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3');
const pause = icon('M8 5v14M16 5v14');
const play = icon('M6 4l13 8-13 8z');
const speaker = 'M3 9h4l5-4v14l-5-4H3z';
const audible = icon(speaker + 'M16 8q4 4 0 8m3-11q7 7 0 14');
const muted = icon(speaker + 'M16 9l6 6m0-6-6 6');
const replay = icon('M3 4v6h6M3 10a9 9 0 1 1 1 7');
const cancel = icon('M6 6l12 12M18 6 6 18');
const hide = icon('M5 12h14');
const clamp = (v) => Math.max(0, Math.min(1, v));

export function companion(find, learner, ui, player) {
  const bounds = find('.companionArea');
  const pet = find('.companion');
  const handle = pet.querySelector('.moveTeacher');
  const toggle = find('#showTeacher');
  const motion = find('.idleMotion');
  const explain = pet.querySelector('.explainLesson');
  const volume = pet.querySelector('.teacherVoice');
  const enabled = find('.autoRead');
  const close = pet.querySelector('.hideTeacher');
  const pref = (learner.companion ??= { x: 1, y: 1 });
  let state = 'idle';
  // Stopping idle movement should never switch the teacher to a still portrait
  // while a lesson is being spoken.
  function playbackState(next) {
    state = next;
    const speaking = state === 'playing';
    const action = {
      playing: [pause, 'Pause', 'Pause explanation'],
      paused: [play, 'Resume', 'Resume explanation'],
      ended: [replay, 'Replay', 'Replay explanation'],
      preparing: [cancel, 'Cancel', 'Cancel explanation'],
      writing: [play, 'Wait', 'Preparing lesson'],
      idle: [play, 'Explain', 'Explain lesson'],
    };
    const [symbol, caption, label] = action[state];
    explain.disabled = state === 'writing';
    explain.innerHTML = symbol + '<span>' + caption + '</span>';
    explain.title = !enabled.checked && !explain.disabled ? 'Unmute and explain lesson' : label;
    explain.setAttribute('aria-label', explain.title);
    volume.title = enabled.checked ? 'Mute teacher' : 'Unmute teacher';
    volume.setAttribute('aria-label', volume.title);
    volume.innerHTML = enabled.checked ? audible : muted;
    volume.classList.toggle('muted', !enabled.checked);
    pet.dataset.playback = state;
    player.animate(!pref.hidden && (!pref.paused || speaking));
  }
  function place() {
    pet.style.setProperty('--x', 100 * pref.x + '%');
    pet.style.setProperty('--y', 100 * pref.y + '%');
  }
  function dock() {
    pref.x = pref.x < 0.5 ? 0 : 1;
    place();
  }
  function update() {
    pet.hidden = !!pref.hidden;
    toggle.hidden = !pref.hidden;
    motion.checked = !pref.paused;
    playbackState(state);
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
    (handle.offsetWidth ? handle : volume).focus({ preventScroll: true });
    ui.persist();
  };
  motion.onchange = () => {
    pref.paused = !motion.checked;
    update();
    ui.persist();
  };

  let drag, moved;
  pet.onpointerdown = (e) => {
    if (
      !handle.offsetWidth ||
      !e.isPrimary ||
      e.button !== 0 ||
      e.target.closest('.explainLesson,.teacherVoice,.hideTeacher')
    )
      return;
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
  return playbackState;
}
