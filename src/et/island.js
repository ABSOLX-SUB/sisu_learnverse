import { districts } from './course.js';

export function campusPosition(i) {
  const x = ((i % 4) - 1.5) * 6,
    y = (1 - Math.floor(i / 4)) * 6;
  return [
    50 + (100 * (x + y)) / Math.SQRT2 / 32,
    50 + (100 * (((x - y) * Math.sin((40 * Math.PI) / 180)) / Math.SQRT2 - 0.45)) / 22,
  ];
}

export function island(host, t, still, actions) {
  const find = (s) => host.querySelector(s);
  let frame,
    ready = false,
    timer,
    state,
    zone = -2;
  host.innerHTML = `<div class="etViewport">
    <div class="etDrawing"><img alt=""><div class="etPins"></div></div>
    <div class="etRender"></div>
    <button class="etMode" title="Godot · 32 MB">◇ ${t('Enter 3D', '3D වෙත')}</button>
    <span class="etNotice" role="status"></span>
    <div class="etRotate" hidden><button aria-label="Rotate left">↶</button><button aria-label="Rotate right">↷</button></div>
    <div class="etCaption"></div>
  </div><div class="etGuidance"></div>`;
  const toggle = find('.etMode'),
    notice = find('.etNotice'),
    pins = find('.etPins');
  function send(turn = 0) {
    if (ready) frame.contentWindow.postMessage({ ...state, turn }, location.origin);
  }
  function stop(message = '') {
    clearTimeout(timer);
    ready = false;
    frame?.remove();
    frame = null;
    host.classList.remove('etLive');
    toggle.textContent = '◇ ' + t('Enter 3D', '3D වෙත');
    notice.textContent = message;
    find('.etRotate').hidden = true;
  }
  const failed = () => stop(t('Using the lightweight view.', 'සැහැල්ලු දසුන සක්‍රීයයි.'));
  function receive(e) {
    if (!frame || e.source !== frame.contentWindow || e.origin !== location.origin) return;
    const { et, value, percent } = e.data || {};
    if (et === 'ready') {
      clearTimeout(timer);
      ready = true;
      host.classList.add('etLive');
      toggle.textContent = t('Lite view', 'සරල දසුන');
      find('.etRotate').hidden = zone < 0;
      notice.textContent = '';
      send();
    } else if (et === 'load' && !ready) notice.textContent = percent + '%';
    else if (et === 'failed') failed();
    else if (et === 'zone' && zone < 0 && Number.isInteger(value) && districts[value])
      actions.visit(value);
    else if (et === 'markers' && Array.isArray(value)) actions.markers?.(value);
    else if (et === 'start') actions.start();
    else if (et === 'adjust' && Math.abs(value) === 1) actions.adjust(value);
  }
  window.addEventListener('message', receive);
  toggle.onclick = () => {
    if (frame) return stop();
    frame = document.createElement('iframe');
    frame.title = t('3D campus', 'ත්‍රිමාණ පරිසරය');
    frame.src = 'et/island.html?v=studio3';
    frame.onerror = failed;
    find('.etRender').append(frame);
    timer = setTimeout(failed, 90000);
    toggle.textContent = t('Cancel 3D', 'අවලංගු කරන්න');
    notice.textContent = 'Godot • 32 MB';
  };
  if (location.protocol === 'file:') toggle.hidden = true;
  find('.etRotate').onclick = (e) => send(e.target === find('.etRotate button') ? -0.48 : 0.48);
  function update(index, model, value, caption) {
    if (zone !== index) {
      zone = index;
      const map = zone < 0;
      host.classList.toggle('etMap', map);
      find('img').src = 'et/' + (map ? 'map' : 'zone' + zone) + '.webp?v=studio3';
      find('img').alt = map ? t('Engineering campus', 'ඉංජිනේරු පරිශ්‍රය') : t(...districts[zone]);
      pins.replaceChildren();
      if (map)
        districts.forEach((d, i) => {
          const [left, top] = campusPosition(i);
          const b = document.createElement('button');
          b.style.left = left + '%';
          b.style.top = top + '%';
          b.textContent = i + 1;
          b.title = t(...d);
          b.setAttribute('aria-label', t('Explore ', 'බලන්න ') + b.title);
          b.onclick = () => actions.visit(i);
          pins.append(b);
        });
    }
    find('.etRotate').hidden = !ready || zone < 0;
    find('.etCaption').textContent = caption;
    find('.etGuidance').textContent =
      zone < 0
        ? t('Select a building to explore.', 'ගොඩනැගිල්ලක් තෝරන්න.')
        : model
          ? t(
              'Tap the left or right side to adjust the input. Drag to rotate.',
              'ආදානය වෙනස් කිරීමට වම් හෝ දකුණු පස ඔබන්න. කරකැවීමට අදින්න.',
            )
          : t('Drag to rotate the scene.', 'දසුන කරකැවීමට අදින්න.');
    const pose = model?.pose(value) ?? {
      ratio: 0,
      direction: 1,
      reference: 1,
      frequency: 1,
      phase: 0,
    };
    state = { et: 'state', zone, mode: model?.mode || '', ...pose, motion: !still() };
    send();
  }
  return {
    stop,
    workbench(parts, anchors) {
      state.parts = parts;
      state.anchors = anchors;
      send();
    },
    update,
    dispose() {
      window.removeEventListener('message', receive);
      stop();
    },
  };
}
