import { unzipSync } from 'fflate';
import { excerpt, inQuestion, plainText, videoId, videoUrl } from './material.js';

const types = '.pdf,.docx,.txt,.md,.csv,.srt,.vtt';
async function readDocx(file) {
  const path = 'word/document.xml';
  try {
    const entries = unzipSync(new Uint8Array(await file.arrayBuffer()), {
      filter: (e) => e.name === path && e.originalSize <= 12000000,
    });
    if (!entries[path]) throw Error();
    const xml = new DOMParser().parseFromString(
      new TextDecoder().decode(entries[path]),
      'application/xml',
    );
    return [...xml.getElementsByTagNameNS('*', 'p')].map((p) => p.textContent).join('\n');
  } catch {
    throw Error('Could not read this Word file. Save a copy as PDF or TXT.');
  }
}

async function requestText(path, body, signal) {
  const response = await fetch('/api/' + path, {
    method: 'POST',
    body,
    headers: {
      'Content-Type': path === 'pdf' ? 'application/pdf' : 'application/json',
    },
    signal,
  });
  const result = await response.json();
  if (!response.ok) throw Error(result);
  return result;
}

export function attachments({ find, ui, input, medium, status, defaultStatus }) {
  const menu = find('.classTools'),
    trigger = find('.newTool'),
    chip = find('.studyChip'),
    picker = find('.studyFile');
  const events = new AbortController();
  let source;
  const originalPlaceholder = input.placeholder;
  const icon = ui.icon;
  menu.innerHTML = `
    <button type="button" id="attachFile">${icon('clip')}<span>Attach file<small>PDF, DOCX, text or captions · 8 MB</small></span></button>`;
  picker.accept = types;
  function toggle(show) {
    menu.hidden = !show;
    trigger.setAttribute('aria-expanded', String(show));
    if (show) find('#attachFile').focus();
  }
  trigger.onclick = () => toggle(menu.hidden);
  menu.onclick = () => toggle(false);
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!menu.hidden && !menu.contains(e.target) && !trigger.contains(e.target)) toggle(false);
    },
    { signal: events.signal },
  );
  menu.onkeydown = (e) => {
    if (e.key === 'Escape') {
      toggle(false);
      trigger.focus();
    }
  };
  menu.onfocusout = (e) => {
    if (e.relatedTarget && !menu.contains(e.relatedTarget) && !trigger.contains(e.relatedTarget))
      toggle(false);
  };
  function set(next) {
    source = next;
    chip.hidden = !next;
    status.textContent = defaultStatus();
    input.placeholder = next
      ? medium === 'si'
        ? 'මේ ගැන අසන්න…'
        : 'Ask about this or send to explain…'
      : originalPlaceholder;
    if (!next) return;
    chip.innerHTML =
      icon(next.id ? 'video' : 'clip') +
      '<span></span><button type="button" aria-label="Remove attachment">' +
      icon('close') +
      '</button>';
    chip.querySelector('span').textContent = next.label;
    chip.querySelector('button').onclick = () => {
      set();
      input.focus();
    };
    input.focus();
  }

  function videoDialog(link = '', message = '') {
    ui.show(`<form class="videoForm">
      <h2>YouTube link</h2>
      <p>Your teacher uses the captions to explain the video. If you leave the transcript blank, Sisu requests captions from YouTube when you send your question.</p>
      <label>Video link<input name="link" required placeholder="https://youtu.be/…" autocomplete="off" maxlength="2048"></label>
      <p role="alert" class="linkError"></p>
      <label>Transcript <small>Optional if captions are available</small>
        <textarea name="transcript" placeholder="Paste the spoken words here…" rows="5" maxlength="1000000"></textarea>
      </label>
      <button class="primary">Attach video</button>
    </form>`);
    const form = ui.panel.querySelector('.videoForm');
    const { link: url, transcript } = form.elements;
    url.value = link;
    const error = form.querySelector('.linkError');
    error.textContent = message;
    (message ? transcript : url).focus();
    form.onsubmit = (e) => {
      e.preventDefault();
      const id = videoId(url.value.trim());
      if (!id) {
        error.textContent = 'Enter a YouTube video link, including its video ID.';
        url.focus();
        return;
      }
      if (message && url.value.trim() === link && !transcript.value.trim()) {
        error.textContent = 'Paste the transcript or close this window to retry.';
        transcript.focus();
        return;
      }
      ui.panel.close();
      attachVideo(id, transcript.value.trim());
    };
  }
  function attachVideo(id, transcript = '') {
    set({ id, label: videoUrl(id) + (transcript ? ' · Pasted transcript' : ''), text: transcript });
  }
  find('#attachFile').onclick = () => picker.click();
  function attachFile(file) {
    if (!file) return;
    const ext = file.name.toLowerCase().match(/\.\w+$/)?.[0];
    if (!types.split(',').includes(ext) || file.size > 8 * 1024 * 1024 || !file.size) {
      status.textContent = 'Choose a nonempty PDF, DOCX, TXT, MD, CSV, SRT or VTT file up to 8 MB.';
      return;
    }
    set({ file, ext, label: file.name });
  }
  picker.onchange = () => {
    attachFile(picker.files[0]);
    picker.value = '';
  };
  input.onpaste = (e) => {
    if (input.readOnly) return;
    const data = e.clipboardData;
    if (data.files.length) {
      e.preventDefault();
      attachFile(data.files[0]);
      return;
    }
    const pasted = data.getData('text/plain').trim();
    const links = inQuestion(pasted);
    if (links.length === 1 && links[0] === pasted && videoId(pasted)) {
      e.preventDefault();
      attachVideo(videoId(pasted));
    }
  };
  const desk = find('.desk');
  desk.ondragover = (e) => {
    if (e.dataTransfer.types.includes('Files')) e.preventDefault();
  };
  desk.ondrop = (e) => {
    if (e.dataTransfer.files.length) {
      e.preventDefault();
      if (!input.readOnly) attachFile(e.dataTransfer.files[0]);
    }
  };

  function question() {
    let q = input.value.trim();
    const links = inQuestion(q);
    if (links.length) {
      const id = videoId(links[0]);
      if (!id) {
        status.textContent = 'Check the YouTube link. It must include a video ID.';
        return '';
      }
      if (links.length > 1 || (source && source.id !== id)) {
        status.textContent = 'Use one YouTube video link or one file at a time.';
        return '';
      }
      q = q.replace(links[0], '').trim();
      input.value = q;
      input.oninput();
      if (!source) attachVideo(id);
    }
    if (!q && source) {
      if (medium === 'si') return 'මෙහි ප්‍රධාන කරුණු සරලව පැහැදිලි කරන්න.';
      return source.id
        ? 'Explain the main ideas in this video.'
        : 'Explain the main ideas in this file.';
    }
    return q;
  }
  async function prepare(q, signal) {
    const s = source;
    if (!s) return {};
    if (!s.text) {
      status.textContent = s.id
        ? 'Reading YouTube captions…'
        : 'Reading your file… A scanned paper can take a few minutes.';
      if (s.id) {
        try {
          s.text = await requestText('captions', JSON.stringify({ text: s.id, medium }), signal);
        } catch (error) {
          if (!signal.aborted)
            videoDialog(
              videoUrl(s.id),
              'Captions unavailable. Paste the transcript below to continue.',
            );
          throw error;
        }
      } else if (s.ext === '.pdf') s.text = await requestText('pdf', s.file, signal);
      else if (s.ext === '.docx') s.text = await readDocx(s.file);
      else s.text = await s.file.text();
    }
    signal.throwIfAborted();
    const content = plainText(s.text, !!s.id || ['.vtt', '.srt'].includes(s.ext));
    if (!content || content.includes('\0'))
      throw Error('No readable text found. Try a text file or a selectable PDF.');
    const material = excerpt(content, q);
    return { material, label: s.label + (material === content ? '' : ' · Excerpts') };
  }
  return { question, prepare, clear: () => set(), dispose: () => events.abort() };
}
