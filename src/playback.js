// Narrated steps are driven by speech completion. With voice off (or missing),
// leave time to read each step, including across a pause and resume.
export function playback(player, { si, voice, advance, changed, unavailable }) {
  let state = 'idle',
    timer,
    until,
    remaining,
    narration = false,
    token = 0;
  function update(next) {
    state = next;
    changed?.(next);
  }
  function stop() {
    token++;
    clearTimeout(timer);
    remaining = 0;
    narration = false;
    player.stop();
    update('idle');
  }
  function start(text, prepared) {
    stop();
    const run = token;
    update('playing');
    const finish = () => {
      if (token !== run || state !== 'playing') return;
      narration = false;
      remaining = 0;
      if (!advance()) update('ended');
    };
    function wait(ms) {
      remaining = ms;
      until = performance.now() + ms;
      if (state === 'playing') timer = setTimeout(finish, ms);
    }
    function silent() {
      wait(Math.max(4000, text.split(/\s+/).length * 380));
    }
    if (!voice()) silent();
    else {
      narration = true;
      player.read(
        text,
        si,
        (error) => {
          if (token !== run) return;
          narration = false;
          if (error && unavailable) {
            update('idle');
            unavailable();
          } else if (error) silent();
          else wait(650);
        },
        prepared,
      );
    }
    resumeTimer = () => wait(remaining);
  }
  let resumeTimer;
  return {
    start,
    stop,
    get state() {
      return state;
    },
    pause() {
      if (state !== 'playing') return;
      if (narration) player.pause();
      else {
        clearTimeout(timer);
        remaining = Math.max(0, until - performance.now());
      }
      update('paused');
    },
    resume() {
      if (state !== 'paused') return;
      update('playing');
      if (narration) player.resume();
      else resumeTimer();
    },
  };
}
