import { button } from './boardTools.js';
const paperColors = ['#ffea8a', '#bdf4df', '#e3d2ff', '#ffccd8', '#c8e9ff'];
const inkColors = ['#262338', '#7843de', '#de4766', '#117a68', '#2264cf'];
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const ns = 'http://www.w3.org/2000/svg';
export function canvas(find, save, { txt, restorePin, comparePin }) {
  const pad = find('.canvasPort'),
    world = find('.canvasWorld'),
    items = find('.annotations'),
    palette = find('.inkChoices');
  const art = find('.artTools'),
    hint = find('.canvasHint');
  const undo = find('[data-edit="undo"]'),
    redo = find('[data-edit="redo"]');
  const controls = [...art.querySelectorAll('[data-tool]')];
  const history = new WeakMap();
  let diagram,
    scene,
    tool,
    pen = 0,
    paper = 0,
    drag,
    zoom = 1,
    x = 0,
    y = 0,
    previous = [],
    later = [],
    timer;
  function message(text) {
    clearTimeout(timer);
    hint.hidden = !text;
    hint.textContent = text;
    if (text) timer = setTimeout(() => (hint.hidden = true), 3200);
  }
  function view() {
    world.style.transform = `translate(${x}px,${y}px) scale(${zoom})`;
    pad.style.backgroundPosition = `${x}px ${y}px`;
    pad.style.backgroundSize = 22 * clamp(zoom, 0.65, 2) + 'px ' + 22 * clamp(zoom, 0.65, 2) + 'px';
    find('[data-zoom="reset"]').textContent = Math.round(zoom * 100) + '%';
  }
  function fit(all = false) {
    const w = pad.clientWidth,
      h = pad.clientHeight;
    if (!w || !h) return;
    const small = w < 840;
    const stacked = scene?.stacked ?? small;
    pad.classList.toggle('stacked', stacked);
    if (scene)
      scene.items.forEach((item, i) => {
        if (item.slot === undefined) return;
        Object.assign(item, pinPosition(item.slot, stacked));
        const card = items.querySelector('[data-item="' + i + '"]');
        if (card) place(card, item);
      });
    const top = small ? 55 : 64,
      bottom = small ? (innerHeight < 780 ? 201 : 242) : 114;
    if (diagram) {
      const { width, height, focus } = diagram;
      const room = h - top - (small ? 178 : bottom);
      zoom = clamp(
        Math.min((w - 68) / width, room / height),
        all ? 0.07 : small ? 0.48 : 0.76,
        1.32,
      );
      x = w / 2 - zoom * (width * zoom > w - 68 ? focus.x + 144 : width / 2);
      y = top + room / 2 - zoom * (height * zoom > room ? focus.y + 73 : height / 2);
      view();
      return;
    }
    let left = 0,
      right = stacked ? 584 : 1230,
      low = stacked ? 785 : 520,
      high = 0;
    if (all)
      for (const item of scene?.items || []) {
        const points = item.points || [
          [item.x, item.y],
          [item.x + 222, item.y + 180],
        ];
        for (const [px, py] of points) {
          left = Math.min(left, px - 25);
          right = Math.max(right, px + 25);
          high = Math.min(high, py - 25);
          low = Math.max(low, py + 25);
        }
      }
    const available = h - top - bottom;
    zoom = clamp(
      Math.min((w - (small ? 24 : 162)) / (right - left), available / (low - high)),
      all ? 0.08 : small ? 0.42 : 0.55,
      1.37,
    );
    x = (w - (right + left) * zoom) / 2 + (small ? 0 : 14);
    y = top + Math.max(0, (available - (low - high) * zoom) / 2) - high * zoom;
    view();
  }
  function scale(amount, atX = pad.clientWidth / 2, atY = pad.clientHeight / 2) {
    const z = clamp(amount, 0.08, 3.2);
    x = atX - ((atX - x) * z) / zoom;
    y = atY - ((atY - y) * z) / zoom;
    zoom = z;
    view();
  }
  find('.viewTools').onclick = (e) => {
    const k = e.target.closest('button')?.dataset.zoom;
    if (k === 'fit') fit(true);
    else if (k) scale(k === 'reset' ? 1 : zoom * (k === 'in' ? 1.2 : 1 / 1.2));
  };
  pad.onwheel = (e) => {
    if (!e.ctrlKey && !e.metaKey && e.target.closest('textarea,.stepText')) {
      const field = e.target.closest('textarea,.stepText');
      if (field.scrollHeight > field.clientHeight) return;
    }
    e.preventDefault();
    const r = pad.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey)
      scale(zoom * Math.exp(-e.deltaY * 0.009), e.clientX - r.left, e.clientY - r.top);
    else {
      x -= e.deltaX;
      y -= e.deltaY;
      view();
    }
  };
  function point(e) {
    const rect = pad.getBoundingClientRect();
    return [
      Math.round((e.clientX - rect.left - x) / zoom),
      Math.round((e.clientY - rect.top - y) / zoom),
    ];
  }
  function select(k) {
    tool = k;
    pad.dataset.mode = k;
    for (const b of controls) b.setAttribute('aria-pressed', b.dataset.tool === k);
    palette.hidden = !['pen', 'connect', 'sticky', 'text'].includes(k);
    message(
      {
        sticky: 'Tap the board to place a note',
        text: 'Tap the board to type',
        connect: 'Drag between two ideas',
        eraser: 'Select a mark or note to remove it',
        hand: 'Drag the board to move around',
      }[k],
    );
    if (palette.hidden) return;
    const sticky = k === 'sticky';
    palette.replaceChildren();
    for (const [i, c] of (sticky ? paperColors : inkColors).entries()) {
      const btn = document.createElement('button');
      btn.style.setProperty('--color', c);
      btn.setAttribute(
        'aria-label',
        (sticky
          ? ['Yellow', 'Mint', 'Lavender', 'Rose', 'Sky']
          : ['Graphite', 'Purple', 'Coral', 'Green', 'Blue'])[i],
      );
      btn.setAttribute('aria-pressed', i === (sticky ? paper : pen));
      btn.onclick = () => {
        if (sticky) paper = i;
        else pen = i;
        select(k);
      };
      palette.append(btn);
    }
  }
  function change() {
    if (scene.items.some((it) => it.slot === undefined))
      scene.stacked = pad.classList.contains('stacked');
    else delete scene.stacked;
    undo.disabled = !previous.length;
    redo.disabled = !later.length;
    save();
  }
  function checkpoint() {
    previous.push(structuredClone(scene.items));
    if (previous.length > 40) previous.shift();
    later = [];
  }
  function travel(from, to) {
    if (!from.length) return;
    to.push(scene.items);
    scene.items = from.pop();
    redraw();
    change();
  }
  undo.onclick = () => travel(previous, later);
  redo.onclick = () => travel(later, previous);
  art
    .querySelectorAll('[data-tool]')
    .forEach((btn) => (btn.onclick = () => select(btn.dataset.tool)));
  function remove(i) {
    checkpoint();
    scene.items.splice(i, 1);
    redraw();
    change();
  }
  function drawPath(el, item) {
    const p = item.points,
      [a, b] = p[0],
      [c, d] = p.at(-1);
    let path = 'M' + p.join(' L');
    if (item.type === 'connect') {
      const r = Math.atan2(d - b, c - a),
        edge = (s) => [c - 16 * Math.cos(r + s), d - 16 * Math.sin(r + s)];
      path += `M${edge(0.46)} L${[c, d]} L${edge(-0.46)}`;
    }
    el.setAttribute('d', path);
  }
  function place(el, item) {
    el.style.left = item.x + 'px';
    el.style.top = item.y + 'px';
  }
  function render(item, i) {
    if (item.points) {
      const svg = document.createElementNS(ns, 'svg'),
        line = document.createElementNS(ns, 'path');
      svg.append(line);
      items.append(svg);
      line.dataset.item = i;
      line.setAttribute('stroke', inkColors[item.color]);
      drawPath(line, item);
      return line;
    }
    const el = document.createElement('div');
    el.className = 'written ' + item.type;
    el.dataset.item = i;
    place(el, item);
    if (item.type === 'sticky') el.style.backgroundColor = paperColors[item.color];
    else el.style.color = inkColors[item.color];
    el.innerHTML = `<div><button class="moveNote" title="Move with arrow keys or drag" aria-label="Move note">⠿</button>${button('close', 'Delete note', 'class="deleteNote"')}</div><textarea maxlength="480" aria-label="Your note" placeholder="Write here…"></textarea>`;
    if (item.type === 'resultPin') {
      const content = document.createElement('strong');
      content.textContent = item.text;
      el.querySelector('textarea').replaceWith(content);
      const row = document.createElement('footer');
      for (const [action, label] of [
        [restorePin, txt('Restore', 'යළි සකසන්න')],
        [comparePin, txt('Compare', 'සසඳන්න')],
      ]) {
        const btn = document.createElement('button');
        btn.textContent = label;
        btn.onclick = () => action(item);
        row.append(btn);
      }
      el.append(row);
    } else {
      const area = el.querySelector('textarea');
      area.value = item.text;
      let started = false;
      area.oninput = () => {
        if (!started) {
          checkpoint();
          started = true;
        }
        item.text = area.value;
        change();
      };
      area.onblur = () => (started = false);
    }
    el.querySelector('.deleteNote').onclick = () => remove(i);
    el.querySelector('.moveNote').onkeydown = (e) => {
      if (e.key.startsWith('Arrow')) {
        e.preventDefault();
        e.stopPropagation();
        checkpoint();
        delete item.slot;
        item.x += e.key === 'ArrowLeft' ? -12 : e.key === 'ArrowRight' ? 12 : 0;
        item.y += e.key === 'ArrowUp' ? -12 : e.key === 'ArrowDown' ? 12 : 0;
        place(el, item);
        change();
      }
    };
    items.append(el);
    return el;
  }
  function redraw() {
    items.replaceChildren();
    scene.items.forEach(render);
  }
  function insert(px, py) {
    checkpoint();
    const item = {
      type: tool,
      x: px - 108,
      y: py - 32,
      text: '',
      color: tool === 'sticky' ? paper : pen,
    };
    scene.items.push(item);
    const el = render(item, scene.items.length - 1);
    select('pointer');
    change();
    el.querySelector('textarea').focus({ preventScroll: true });
  }
  function pinPosition(n, stacked) {
    return {
      x: (stacked ? 55 : 379) + 240 * (n % 2),
      y: (stacked ? 820 : 515) + 175 * Math.floor(n / 2),
    };
  }
  function pin(snapshot) {
    let index = scene.items.findIndex((it) => it.type === 'resultPin' && it.text === snapshot.text);
    if (index === -1) {
      checkpoint();
      let slot = 0;
      while (scene.items.some((it) => it.slot === slot)) slot++;
      const item = {
        type: 'resultPin',
        slot,
        ...pinPosition(slot, pad.classList.contains('stacked')),
        ...snapshot,
      };
      index = scene.items.push(item) - 1;
      render(item, index);
      change();
    } else
      message(
        txt(
          'Already pinned. Change the model to compare results.',
          'මෙය සටහන් කර ඇත. ආකෘතිය වෙනස් කර සසඳන්න.',
        ),
      );
    const item = scene.items[index];
    const small = pad.clientWidth < 840;
    // Leave room for both the experiment and the first row of results.
    if (!small && item.slot < 2 && zoom * 685 > pad.clientHeight - 148) {
      scale(Math.max(0.48, (pad.clientHeight - 148) / 685));
    }
    const bottom = pad.clientHeight - (small ? 248 : 120);
    y = Math.min(y, bottom - (item.y + 165) * zoom);
    y = Math.max(y, 75 - item.y * zoom);
    x = clamp(x, 40 - item.x * zoom, pad.clientWidth - 18 - (item.x + 216) * zoom);
    view();
    const el = items.querySelector('[data-item="' + index + '"]');
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches)
      el.animate([{ outline: '4px solid #7950ed' }, { outline: '4px solid transparent' }], 800);
  }
  const touches = new Map();
  let pinch;
  function gesture() {
    const [a, b] = [...touches.values()],
      r = pad.getBoundingClientRect();
    return {
      cx: (a[0] + b[0]) / 2 - r.left,
      cy: (a[1] + b[1]) / 2 - r.top,
      dist: Math.max(1, Math.hypot(a[0] - b[0], a[1] - b[1])),
    };
  }
  pad.onpointerdown = (e) => {
    if (e.button !== 0 && e.button !== 1) return;
    const target = e.target.closest('[data-item]');
    if (e.pointerType === 'touch' && !e.target.closest('textarea,input,button')) {
      touches.set(e.pointerId, [e.clientX, e.clientY]);
      if (touches.size === 2) {
        finish();
        pinch = gesture();
        pad.setPointerCapture(e.pointerId);
        return;
      }
    }
    if (drag || pinch) return;
    const [px, py] = point(e),
      i = Number(target?.dataset.item);
    if (tool === 'eraser' && target) {
      e.preventDefault();
      remove(i);
      return;
    }
    if (
      e.target.closest('input,textarea,button,label,a,.stepText') &&
      !e.target.closest('.moveNote')
    )
      return;
    if (tool === 'sticky' || tool === 'text') {
      insert(px, py);
      return;
    }
    let type = 'pan',
      item,
      el;
    if (tool === 'pen' || tool === 'connect') {
      checkpoint();
      item = {
        type: tool,
        points: [
          [px, py],
          [px, py],
        ],
        color: pen,
      };
      scene.items.push(item);
      el = render(item, scene.items.length - 1);
      type = 'ink';
    } else if (tool === 'pointer' && target && !scene.items[i].points) {
      checkpoint();
      item = scene.items[i];
      el = target;
      type = 'move';
    }
    drag = {
      type,
      el,
      item,
      id: e.pointerId,
      cx: e.clientX,
      cy: e.clientY,
      ox: item?.x ?? x,
      oy: item?.y ?? y,
    };
    pad.setPointerCapture(e.pointerId);
    if (type === 'pan') pad.classList.add('grabbing');
  };
  pad.onpointermove = (e) => {
    if (touches.has(e.pointerId)) touches.set(e.pointerId, [e.clientX, e.clientY]);
    if (pinch) {
      const g = gesture();
      x += g.cx - pinch.cx;
      y += g.cy - pinch.cy;
      scale((zoom * g.dist) / pinch.dist, g.cx, g.cy);
      pinch = g;
      return;
    }
    if (e.pointerId !== drag?.id) return;
    const { type, el, item, cx, cy, ox, oy } = drag;
    if (type === 'ink') {
      const p = point(e),
        prev = item.points.at(-1);
      if (item.type === 'connect') item.points[1] = p;
      else if (item.points.length < 3000 && Math.hypot(prev[0] - p[0], prev[1] - p[1]) > 2)
        item.points.push(p);
      drawPath(el, item);
    } else if (type === 'move') {
      delete item.slot;
      item.x = Math.round(ox + (e.clientX - cx) / zoom);
      item.y = Math.round(oy + (e.clientY - cy) / zoom);
      place(el, item);
    } else {
      x = ox + e.clientX - cx;
      y = oy + e.clientY - cy;
      view();
    }
  };
  function finish() {
    if (drag && drag.type !== 'pan') change();
    drag = null;
    pad.classList.remove('grabbing');
  }
  pad.onpointerup =
    pad.onpointercancel =
    pad.onlostpointercapture =
      (e) => {
        touches.delete(e.pointerId);
        if (touches.size < 2) pinch = null;
        if (e.pointerId === drag?.id) finish();
      };
  function key(e) {
    if (
      !['board', 'map'].includes(find('.studio').dataset.view) ||
      document.querySelector('dialog[open]')
    )
      return;
    if (e.key === 'Escape') {
      select('pointer');
      return;
    }
    if (e.target.closest('input,textarea,select')) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') {
      e.preventDefault();
      (e.shiftKey ? redo : undo).click();
      return;
    }
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (
      e.target.closest('.artTools') &&
      e.key === 'Enter' &&
      ['sticky', 'text'].includes(e.target.dataset.tool) &&
      e.target.dataset.tool === tool
    ) {
      e.preventDefault();
      insert((pad.clientWidth / 2 - x) / zoom, (pad.clientHeight / 2 - y) / zoom);
      return;
    }
    if (e.target !== pad && e.target !== document.body) return;
    const delta = {
      ArrowLeft: [65, 0],
      ArrowRight: [-65, 0],
      ArrowUp: [0, 65],
      ArrowDown: [0, -65],
    }[e.key];
    if (delta) {
      e.preventDefault();
      x += delta[0];
      y += delta[1];
      view();
    }
    if (['+', '=', '-', '0'].includes(e.key))
      e.key === '0' ? fit(true) : scale(zoom * (e.key === '-' ? 0.8 : 1.25));
  }
  document.addEventListener('keydown', key);
  const observer = new ResizeObserver(() => fit(Boolean(scene?.items.length)));
  observer.observe(pad);
  return {
    pin,
    message,
    load(state, tree = null) {
      diagram = tree;
      finish();
      touches.clear();
      pinch = null;
      if (scene) history.set(scene, { previous, later });
      scene = state;
      scene.items ??= [];
      ({ previous, later } = history.get(scene) || { previous: [], later: [] });
      undo.disabled = !previous.length;
      redo.disabled = !later.length;
      select('pointer');
      redraw();
      fit(Boolean(scene.items.length));
    },
    fit,
    dispose() {
      observer.disconnect();
      document.removeEventListener('keydown', key);
      clearTimeout(timer);
    },
  };
}
