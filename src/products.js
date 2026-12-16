import { campus } from './campus.js';

// Keyboard and touch targets cover the paper. WebGL draws all the printed content.
export function productMarkup() {
  return `<h1 class="noticeTitle">Learning experiences</h1>
  <div class="noticeSheet"><a href="#game" aria-label="Practical World subjects"><span>Practical World</span></a>
  <button data-act="joinLab" aria-label="Join Practical World">Join now</button></div>
  <div class="noticeSheet"><a href="#lesson"><span>Virtual Classroom</span></a>
  <button data-act="joinLesson" aria-label="Join Virtual Classroom">Join now</button></div>`;
}

export function productStudio(renderer, invalidate) {
  let courtyard;
  let start;
  return {
    resize() {
      courtyard ??= campus(invalidate);
      courtyard.resize();
    },
    draw(t, ease, camera, travel) {
      start ??= t;
      courtyard.draw(renderer, t - start, ease, camera, travel);
    },
    leave() {
      start = undefined;
    },
  };
}
