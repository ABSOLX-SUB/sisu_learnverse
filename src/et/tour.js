// Keep the spotlight outside the page and workshop dialogs so it also covers 3D frames.
const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

export function placement(box, width, height, w, h) {
  const gap = 18,
    edge = 12;
  const x = (box.left + box.right) / 2,
    y = (box.top + box.bottom) / 2;
  const left = clamp(x - w / 2, edge, width - w - edge);
  const top = clamp(y - h / 2, edge, height - h - edge);
  const along = clamp(x - left, 24, w - 24);
  const across = clamp(y - top, 24, h - 24);
  if (width - box.right >= w + gap + edge)
    return { left: box.right + gap, top, arrow: 'left', offset: across };
  if (box.left >= w + gap + edge)
    return { left: box.left - w - gap, top, arrow: 'right', offset: across };
  if (height - box.bottom >= h + gap + edge)
    return { left, top: box.bottom + gap, arrow: 'top', offset: along };
  if (box.top >= h + gap + edge)
    return { left, top: box.top - h - gap, arrow: 'bottom', offset: along };
  // Very short landscape screens may not fit both the control and the full tip.
  return { left, top: y < height / 2 ? height - h - edge : edge, arrow: 'none', offset: 0 };
}

export function tourButton(t) {
  const label = t('Take a tour', 'භාවිතය ඉගෙන ගන්න');
  return `<button class="etTourStart" aria-label="${label}" title="${label}" data-tour aria-haspopup="dialog">
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9 9a3 3 0 1 1 4.5 2.6c-1 .6-1.5 1-1.5 2.1M12 17h.01"/></svg>
  <span>${label}</span></button>`;
}

export function guide(t, si) {
  let stop;
  function run(root, steps, { screen, finish, last } = {}) {
    stop?.();
    const origin = document.activeElement;
    const top = window.scrollY;
    const scrolls = new Map();
    const dialog = document.createElement('dialog');
    dialog.className = 'etTour';
    dialog.lang = si ? 'si' : 'en';
    dialog.setAttribute('aria-labelledby', 'etTipTitle');
    dialog.setAttribute('aria-describedby', 'etTipText');
    dialog.innerHTML = `<div class="etSpot"></div><div class="etTip">
      <div aria-live="polite" aria-atomic="true"><div class="etTipCount"></div>
        <div class="etTipTitle" id="etTipTitle"></div><div id="etTipText"></div></div>
      <div class="etTipActions"><button data-skip>${t('Skip tour', 'මඟ හරින්න')}</button>
      <button data-back>${t('Back', 'ආපසු')}</button><button data-forward></button></div>
    </div>`;
    document.body.append(dialog);
    const find = (s) => dialog.querySelector(s);
    const tip = find('.etTip'),
      spot = find('.etSpot'),
      next = find('[data-forward]'),
      back = find('[data-back]');
    let i = 0,
      current,
      target,
      scope = root,
      frame;
    const position = () => {
      if (!target?.isConnected) return;
      const box = target.getBoundingClientRect();
      const width = dialog.clientWidth,
        height = dialog.clientHeight;
      const left = Math.max(4, box.left - 4),
        top = Math.max(4, box.top - 4);
      const right = Math.min(width - 4, box.right + 4),
        bottom = Math.min(height - 4, box.bottom + 4);
      Object.assign(spot.style, {
        left: left + 'px',
        top: top + 'px',
        width: right - left + 'px',
        height: bottom - top + 'px',
      });
      const p = placement(
        { left, top, right, bottom },
        width,
        height,
        tip.offsetWidth,
        tip.offsetHeight,
      );
      tip.style.left = p.left + 'px';
      tip.style.top = p.top + 'px';
      tip.dataset.arrow = p.arrow;
      tip.style.setProperty('--pointer', p.offset + 'px');
    };
    const reveal = () => {
      for (let el = target.parentElement; el && el !== document.body; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight && !scrolls.has(el)) scrolls.set(el, el.scrollTop);
      }
      const rect = target.getBoundingClientRect();
      const visible =
        rect.top >= (scope === root && !root.open ? 84 : 12) && rect.bottom <= innerHeight - 12;
      const clipped = [...scrolls.keys()].some((el) => {
        if (!el.contains(target)) return false;
        const bounds = el.getBoundingClientRect();
        return rect.top < bounds.top || rect.bottom > bounds.bottom;
      });
      if (!visible || clipped)
        target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' });
      position();
    };
    const resize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(reveal);
    };
    window.addEventListener('resize', resize);
    const observer = new ResizeObserver(position);
    document.addEventListener('scroll', position, true);
    stop = (done = false) => {
      stop = null;
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      document.removeEventListener('scroll', position, true);
      dialog.close();
      dialog.remove();
      for (const [el, y] of scrolls) if (el.isConnected) el.scrollTop = y;
      window.scrollTo({ top, behavior: 'instant' });
      finish?.(done);
      if (origin?.isConnected) origin.focus({ preventScroll: true });
    };
    function show(index) {
      if (index < 0) return;
      if (index === steps.length) return stop(true);
      i = index;
      const step = steps[i];
      if (step.screen !== current) {
        dialog.close();
        current = step.screen;
        scope = screen(current) || root;
      }
      target = scope.querySelector(step.selector);
      if (!target) return stop();
      observer.disconnect();
      observer.observe(tip);
      observer.observe(target);
      // Measure the control at rest, even when opening a workshop mid-tour.
      for (const animation of scope.getAnimations()) {
        if (animation.animationName === 'enter') animation.finish();
      }
      const n = i + 1;
      find('.etTipCount').textContent =
        t('Practical tour', 'ප්‍රායෝගික මඟපෙන්වීම') + '  ·  ' + n + ' / ' + steps.length;
      find('.etTipTitle').textContent = step.title;
      find('#etTipText').textContent = step.body;
      back.hidden = !i;
      next.textContent = n === steps.length ? last || t('Done', 'අවසන්') : t('Next →', 'ඊළඟ →');
      if (!dialog.open) dialog.showModal();
      next.focus({ preventScroll: true });
      tip.scrollTop = 0;
      reveal();
    }
    next.onclick = () => show(i + 1);
    back.onclick = () => show(i - 1);
    find('[data-skip]').onclick = () => stop();
    dialog.oncancel = (e) => {
      e.preventDefault();
      stop();
    };
    dialog.onkeydown = (e) => {
      e.stopPropagation();
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        show(i + (e.key === 'ArrowRight' ? 1 : -1));
      }
    };
    show(0);
  }
  return {
    run,
    dispose() {
      stop?.();
    },
  };
}
