// Interactive things the teacher puts on the board in a lesson step, from its Visual: line
// (see teaching.mjs): a graph with a slider, a calculator with sliders, a real diagram from
// the library's books, or a question to tap an answer. Each one has a short animation when
// the teacher reaches its step, and a hint telling the student what to touch.

// ---------------------------------------------------------------- formulas
// A small, safe reader for the formulas the model writes: numbers, names, + - * / ^,
// brackets, and a few functions. Nothing is ever evaluated as code.
const functions = {
  sqrt: Math.sqrt,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  log: Math.log10,
  ln: Math.log,
  exp: Math.exp,
  abs: Math.abs,
};
const constants = { pi: Math.PI, e: Math.E };

export function formula(text) {
  const tokens = String(text)
    .replace(/[×·]/g, '*')
    .replace(/[÷]/g, '/')
    .replace(/[−–]/g, '-')
    .match(/\d+(?:\.\d+)?|[a-zA-Z_][a-zA-Z0-9_]*|[-+*/^()]|\S/g);
  if (!tokens) throw Error('Empty formula');
  let at = 0;
  const names = new Set();
  const peek = () => tokens[at];
  const take = (t) => {
    if (tokens[at] !== t) throw Error('Expected ' + t);
    at++;
  };
  // Precedence: + - , then * / and side-by-side (2x), then unary minus, then ^ (right to left).
  function sum() {
    let left = product();
    while (peek() === '+' || peek() === '-') {
      const op = tokens[at++],
        a = left,
        b = product();
      left = op === '+' ? (s) => a(s) + b(s) : (s) => a(s) - b(s);
    }
    return left;
  }
  function product() {
    let left = unary();
    for (;;) {
      const t = peek();
      if (t === '*' || t === '/') {
        at++;
        const a = left,
          b = unary();
        left = t === '*' ? (s) => a(s) * b(s) : (s) => a(s) / b(s);
      } else if (t && (t === '(' || /^[a-zA-Z_\d]/.test(t))) {
        const a = left,
          b = unary();
        left = (s) => a(s) * b(s);
      } else return left;
    }
  }
  function unary() {
    if (peek() === '-') {
      at++;
      const a = unary();
      return (s) => -a(s);
    }
    if (peek() === '+') {
      at++;
      return unary();
    }
    return power();
  }
  function power() {
    const base = atom();
    if (peek() !== '^') return base;
    at++;
    const exponent = unary();
    return (s) => base(s) ** exponent(s);
  }
  function atom() {
    const t = tokens[at++];
    if (t === undefined) throw Error('Formula ends early');
    if (/^\d/.test(t)) {
      const v = Number(t);
      return () => v;
    }
    if (t === '(') {
      const inner = sum();
      take(')');
      return inner;
    }
    if (/^[a-zA-Z_]/.test(t)) {
      const key = t.toLowerCase();
      if (Object.hasOwn(functions, key) && peek() !== undefined && !/^[-+*/^)]$/.test(peek())) {
        const f = functions[key],
          arg = peek() === '(' ? atom() : power();
        return (s) => f(arg(s));
      }
      if (Object.hasOwn(constants, key) && !names.has(t)) {
        const v = constants[key];
        return () => v;
      }
      names.add(t);
      return (s) => (Object.hasOwn(s, t) ? s[t] : NaN);
    }
    throw Error('Unexpected ' + t);
  }
  const run = sum();
  if (at < tokens.length) throw Error('Unexpected ' + tokens[at]);
  return { run, names };
}

// ---------------------------------------------------------------- reading a Visual: line

const range = (text) => {
  const m = /^\s*([a-zA-Z][a-zA-Z0-9_]*)\s+from\s+(-?[\d.]+)\s+to\s+(-?[\d.]+)\s*$/.exec(text);
  if (!m) return null;
  const [min, max] = [Number(m[2]), Number(m[3])].sort((a, b) => a - b);
  return min < max ? { name: m[1], min, max } : null;
};

// The visual a step describes, or null when the line can't be used.
export function readVisual(line) {
  if (typeof line !== 'string') return null;
  const parts = line.split('|').map((p) => p.trim());
  const kind = parts.shift()?.toLowerCase();
  try {
    if (kind === 'graph') {
      const expression = parts[0]?.replace(/^y\s*=\s*/i, '');
      const control = range(parts[1] ?? '');
      if (!expression || !control) return null;
      const f = formula(expression);
      if ([...f.names].some((n) => n !== 'x' && n !== control.name)) return null;
      // A range on x itself sets the part of the curve to show, with nothing to drag.
      if (control.name === 'x') return { kind, expression, control: null, domain: control, f: f.run };
      return { kind, expression, control, f: f.run };
    }
    if (kind === 'slider') {
      const [result, expression] = (parts[0] ?? '').split('=').map((p) => p?.trim());
      const controls = parts.slice(1).map(range);
      if (!result || !expression || !controls.length || controls.some((c) => !c)) return null;
      const f = formula(expression);
      const free = [...f.names].filter((n) => !controls.some((c) => c.name === n));
      // y = a*x^2 with a range for a only is a graph to explore, not a calculator.
      if (free.length === 1 && free[0] === 'x' && controls.length === 1)
        return { kind: 'graph', expression, control: controls[0], f: f.run };
      if (free.length) return null;
      return { kind, result, expression, controls, f: f.run };
    }
    if (kind === 'picture') {
      const words = parts.join(' ').trim();
      return words.length > 2 ? { kind, words } : null;
    }
    if (kind === 'check') {
      // An optional last part says why the answer is right.
      const why = /^why\s+(.+)$/i.exec(parts.at(-1) ?? '')?.[1].trim() ?? '';
      if (why || /^why$/i.test(parts.at(-1) ?? '')) parts.pop();
      const answer = /^answer\s+([1-4])$/i.exec(parts.at(-1) ?? '');
      // The model sometimes numbers the choices itself ("1) ...", "B. ..."): drop that.
      const [question, ...choices] = parts.slice(0, -1).map((p, i) => (i ? p.replace(/^\s*(?:[1-4a-dA-D][).:]|\([1-4a-dA-D]\))\s+/, '') : p))
        // A repeated answer key ("answer 2 | answer 2") is not a choice.
        .filter((p, i) => i === 0 || !/^\s*answer\s*[1-4]\s*$/i.test(p));
      if (!answer || !question || choices.length < 2 || choices.length > 4) return null;
      const right = Number(answer[1]) - 1;
      if (right >= choices.length || !fairQuestion(question, choices)) return null;
      return { kind, question, choices, right, why };
    }
  } catch {
    return null;
  }
  return null;
}

// ---------------------------------------------------------------- drawing them

const round = (v) => {
  if (!Number.isFinite(v)) return '—';
  const a = Math.abs(v);
  const digits = a >= 1000 ? 0 : a >= 100 ? 1 : a >= 1 ? 2 : 3;
  return Number(v.toFixed(digits)).toLocaleString('en-GB', { maximumFractionDigits: digits });
};
const step = (c) => {
  const span = c.max - c.min;
  return span <= 2 ? 0.01 : span <= 20 ? 0.1 : span <= 200 ? 1 : Math.round(span / 200);
};
const html = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
};
// A quick question works only when exactly one choice can be right. Leave out one that has
// the answer key as a choice ("answer 2"), the same choice twice, two choices that mean the
// same (zero and neutral), or that asks for several things at once (what are the three...).
const sameMeaning = [
  ['zero', 'neutral', 'no charge', 'uncharged', 'none', 'nothing', '0'],
  ['increases', 'increase', 'rises', 'goes up', 'becomes higher', 'higher', 'gets larger'],
  ['decreases', 'decrease', 'falls', 'drops', 'goes down', 'becomes lower', 'lower', 'gets smaller'],
  ['stays the same', 'remains the same', 'remains constant', 'unchanged', 'does not change', 'constant', 'no change'],
];
const plainChoice = (c) =>
  c.toLowerCase().replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\b(?:a|an|the|it|is|are)\b/g, ' ').replace(/\s+/g, ' ').trim();
export function fairQuestion(question, choices) {
  if (choices.some((c) => /^\s*(?:answer\s*[1-4]?|why)\b/i.test(c) || !c.trim())) return false;
  const plain = choices.map(plainChoice);
  if (new Set(plain).size < plain.length) return false;
  const groups = plain.map((c) => sameMeaning.findIndex((g) => g.includes(c)));
  if (groups.some((g, i) => g >= 0 && groups.indexOf(g) !== i)) return false;
  if (/\b(?:what|which|name) (?:are|were) the (?:two|three|four|\d)\b|\bname (?:two|three|four|all)\b|\b(?:list|select) all\b/i.test(question))
    return false;
  return true;
}

// Formulas as a student writes them: π, √, × and powers as superscripts where simple.
const pretty = (f) =>
  f
    .replace(/\bpi\b/gi, 'π')
    .replace(/\bsqrt\s*/gi, '√')
    .replace(/\s*\*\s*/g, ' × ')
    .replace(/\^2\b/g, '²')
    .replace(/\^3\b/g, '³');
const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

function hint(el, text) {
  const h = html('span', 'visualHint', text);
  h.setAttribute('aria-hidden', 'true');
  el.append(h);
  const done = () => h.remove();
  el.addEventListener('pointerdown', done, { once: true });
  el.addEventListener('keydown', done, { once: true });
  return done;
}

function sliderRow(control, value, onInput) {
  const row = html('label', 'visualSlider');
  const name = html('span', 'visualName', control.name);
  const input = document.createElement('input');
  input.type = 'range';
  input.min = control.min;
  input.max = control.max;
  input.step = step(control);
  input.value = value;
  input.setAttribute('aria-label', control.name);
  const shown = html('output', 'visualValue', round(Number(value)));
  input.oninput = () => {
    shown.textContent = round(Number(input.value));
    onInput(Number(input.value));
  };
  row.append(name, input, shown);
  return { row, input, set: (v) => ((input.value = v), input.oninput()) };
}

// A short demonstration: move a slider from one end to the other, then back to the middle.
function sweep(slider, control, ms = 2200) {
  if (reduce()) return;
  const start = performance.now(),
    mid = (control.min + control.max) / 2;
  const frame = (now) => {
    const t = Math.min(1, (now - start) / ms);
    const v =
      t < 0.5
        ? control.min + (control.max - control.min) * (t / 0.5)
        : control.max - (control.max - mid) * ((t - 0.5) / 0.5);
    slider.set(v);
    if (t < 1 && slider.input.isConnected && !slider.input.matches(':active')) requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

function graph(v, words) {
  const box = html('figure', 'visual visualGraph');
  const W = 340,
    H = 210,
    pad = 26;
  const [x0, x1] = v.domain ? [v.domain.min, v.domain.max] : [-10, 10];
  const xs = Array.from({ length: 161 }, (_, i) => x0 + ((x1 - x0) * i) / 160);
  const name = v.control?.name ?? '_';
  const at = (x, k) => v.f({ x, [name]: k });
  // Fixed axes for every slider value, so moving the slider visibly changes the curve.
  const ks = v.control
    ? Array.from({ length: 9 }, (_, i) => v.control.min + ((v.control.max - v.control.min) * i) / 8)
    : [0];
  const ys = ks
    .flatMap((k) => xs.map((x) => at(x, k)))
    .filter(Number.isFinite)
    .sort((a, b) => a - b);
  if (!ys.length) return null;
  let lo = ys[Math.floor(ys.length * 0.04)],
    hi = ys[Math.ceil(ys.length * 0.96) - 1];
  if (hi - lo < 1e-6) (lo -= 1), (hi += 1);
  const span = hi - lo;
  (lo -= span * 0.12), (hi += span * 0.12);
  const X = (x) => pad + ((x - x0) / (x1 - x0)) * (W - 2 * pad);
  const Y = (y) => H - pad - ((y - lo) / (hi - lo)) * (H - 2 * pad);
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  svg.setAttribute('role', 'img');
  const axis = (x1, y1, x2, y2) => {
    const l = document.createElementNS(svgNS, 'line');
    Object.entries({ x1, y1, x2, y2 }).forEach(([k, val]) => l.setAttribute(k, val));
    l.setAttribute('class', 'axis');
    svg.append(l);
  };
  if (lo < 0 && hi > 0) axis(pad / 2, Y(0), W - pad / 2, Y(0));
  else axis(pad / 2, H - pad, W - pad / 2, H - pad);
  if (x0 < 0 && x1 > 0) axis(X(0), pad / 2, X(0), H - pad / 2);
  else axis(pad, pad / 2, pad, H - pad / 2);
  const curve = document.createElementNS(svgNS, 'path');
  curve.setAttribute('class', 'curve');
  curve.setAttribute('pathLength', '1');
  svg.append(curve);
  // Touch or point at the curve to read a point on it.
  const dot = document.createElementNS(svgNS, 'circle');
  dot.setAttribute('r', '5');
  dot.setAttribute('class', 'dot');
  const readout = document.createElementNS(svgNS, 'text');
  readout.setAttribute('class', 'readout');
  svg.append(dot, readout);
  const label = html('figcaption', 'visualFormula');
  let k = v.control ? (v.control.min + v.control.max) / 2 : 0,
    traceX = null;
  function trace(x) {
    traceX = x;
    const y = at(x, k);
    const show = x !== null && Number.isFinite(y) && y >= lo && y <= hi;
    dot.style.display = readout.style.display = show ? '' : 'none';
    if (!show) return;
    dot.setAttribute('cx', X(x));
    dot.setAttribute('cy', Y(y));
    readout.textContent = '(' + round(x) + ', ' + round(y) + ')';
    const right = X(x) > W - 110;
    readout.setAttribute('x', X(x) + (right ? -10 : 10));
    readout.setAttribute('y', Math.max(14, Y(y) - 10));
    readout.setAttribute('text-anchor', right ? 'end' : 'start');
  }
  svg.addEventListener('pointermove', (e) => {
    const r = svg.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * W;
    trace(Math.min(x1, Math.max(x0, x0 + ((px - pad) / (W - 2 * pad)) * (x1 - x0))));
  });
  svg.addEventListener('pointerdown', (e) => svg.dispatchEvent(new PointerEvent('pointermove', e)));
  trace(null);
  function draw(value) {
    k = value;
    let d = '',
      pen = false;
    for (const x of xs) {
      const y = at(x, k);
      if (!Number.isFinite(y) || y < lo - span * 3 || y > hi + span * 3) {
        pen = false;
        continue;
      }
      d += (pen ? 'L' : 'M') + X(x).toFixed(1) + ' ' + Y(y).toFixed(1);
      pen = true;
    }
    curve.setAttribute('d', d);
    label.textContent =
      'y = ' +
      (v.control
        ? v.expression.replace(new RegExp('\\b' + v.control.name + '\\b', 'g'), '(' + round(k) + ')')
        : v.expression
      ).replace(/.+/, pretty);
    svg.setAttribute('aria-label', 'Graph of ' + label.textContent);
    if (traceX !== null) trace(traceX);
  }
  draw(k);
  box.append(svg, label);
  const slider = v.control && sliderRow(v.control, k, draw);
  if (slider) box.append(slider.row);
  // Without a slider, a point runs along the curve once to show how to read it.
  function run() {
    if (reduce()) return;
    const start = performance.now();
    const frame = (now) => {
      const t = Math.min(1, (now - start) / 1600);
      trace(x0 + (x1 - x0) * (0.1 + 0.8 * t));
      if (t < 1 && box.isConnected) requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  box.focusStep = () => {
    box.classList.remove('drawn');
    void box.offsetWidth;
    box.classList.add('drawn');
    setTimeout(() => (slider ? sweep(slider, v.control) : run()), reduce() ? 0 : 700);
  };
  hint(box, slider ? words.drag : words.trace);
  return box;
}

function calculator(v, words) {
  const box = html('figure', 'visual visualCalc');
  const scope = {};
  const result = html('output', 'visualResult');
  const line = html('figcaption', 'visualFormula');
  const sliders = v.controls.map((c) => {
    scope[c.name] = Number(((c.min + c.max) / 2).toFixed(2));
    return sliderRow(c, scope[c.name], (value) => {
      scope[c.name] = value;
      update();
    });
  });
  function update() {
    const value = v.f(scope);
    result.textContent = v.result + ' = ' + round(value);
    line.textContent =
      v.result +
      ' = ' +
      pretty(v.expression.replace(/[a-zA-Z_][a-zA-Z0-9_]*/g, (n) => (n in scope ? round(scope[n]) : n)));
    result.classList.remove('pulse');
    void result.offsetWidth;
    result.classList.add('pulse');
  }
  update();
  box.append(result, line, ...sliders.map((s) => s.row));
  box.focusStep = () => setTimeout(() => sweep(sliders[0], v.controls[0], 1800), reduce() ? 0 : 400);
  hint(box, words.drag);
  return box;
}

function picture(v, words, ctx) {
  const box = html('figure', 'visual visualPicture loading');
  const frame = html('button', 'visualImage');
  frame.type = 'button';
  frame.setAttribute('aria-label', words.zoom);
  const img = document.createElement('img');
  img.alt = v.words;
  const caption = html('figcaption', 'visualSource', words.finding);
  frame.append(img);
  box.append(frame, caption);
  let url = '';
  fetch('/api/picture', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: v.words, subject: ctx.subject, medium: ctx.medium, topic: ctx.topic ?? '' }),
  })
    .then(async (r) => {
      if (!r.ok) throw Error('No picture');
      const source = decodeURIComponent(r.headers.get('X-Source') || '');
      url = URL.createObjectURL(await r.blob());
      img.src = url;
      await img.decode().catch(() => {});
      box.classList.remove('loading');
      caption.textContent = source ? words.from + ' ' + source : '';
      hint(box, words.tap);
    })
    .catch(() => box.remove());
  frame.onclick = () => {
    if (!url) return;
    const zoom = html('div', 'visualZoom');
    zoom.setAttribute('role', 'dialog');
    zoom.setAttribute('aria-label', v.words);
    const big = document.createElement('img');
    big.src = url;
    big.alt = v.words;
    const close = html('button', 'visualClose', '×');
    close.type = 'button';
    close.setAttribute('aria-label', words.close);
    const shut = () => {
      zoom.remove();
      document.removeEventListener('keydown', key);
      frame.focus();
    };
    const key = (e) => e.key === 'Escape' && shut();
    zoom.onclick = (e) => e.target !== big && shut();
    // Tapping the picture again toggles a closer look.
    big.onclick = () => big.classList.toggle('closer');
    close.onclick = shut;
    document.addEventListener('keydown', key);
    zoom.append(big, close);
    document.body.append(zoom);
    close.focus();
  };
  box.focusStep = () => {
    box.classList.remove('shown');
    void box.offsetWidth;
    box.classList.add('shown');
  };
  return box;
}

function check(v, words) {
  const box = html('figure', 'visual visualCheck');
  const question = html('figcaption', 'visualQuestion', v.question);
  const list = html('div', 'visualChoices');
  list.setAttribute('role', 'group');
  list.setAttribute('aria-label', v.question);
  const said = html('p', 'visualVerdict');
  said.setAttribute('role', 'status');
  const because = html('p', 'visualWhy');
  because.hidden = true;
  let misses = 0;
  // Mix the answers, so the right one is not always where the model put it.
  const order = v.choices.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const buttons = [];
  function solved(text) {
    box.classList.add('solved');
    said.textContent = text;
    if (v.why) {
      because.textContent = v.why;
      because.hidden = false;
    }
    // The lesson waits for the answer before the teacher goes on.
    box.dispatchEvent(new Event('solved'));
  }
  order.forEach((i, place) => {
    const choice = v.choices[i];
    const b = html('button', 'visualChoice', choice);
    b.type = 'button';
    b.style.setProperty('--i', place);
    buttons[i] = b;
    b.onclick = () => {
      if (box.classList.contains('solved')) return;
      if (i === v.right) {
        b.classList.add('right');
        solved(misses ? words.rightAfter : words.right);
      } else {
        misses++;
        b.classList.remove('wrong');
        void b.offsetWidth;
        b.classList.add('wrong');
        b.disabled = true;
        said.textContent = words.wrong;
        if (misses >= 2) {
          buttons[v.right].classList.add('right');
          solved(words.shown);
        }
      }
    };
    list.append(b);
  });
  box.append(question, list, said, because);
  box.focusStep = () => {
    box.classList.remove('shown');
    void box.offsetWidth;
    box.classList.add('shown');
  };
  hint(box, words.choose);
  return box;
}

const text = {
  en: {
    drag: 'Drag the slider',
    trace: 'Touch the curve',
    tap: 'Tap to zoom',
    zoom: 'See the picture larger',
    finding: 'Finding a picture…',
    from: 'From',
    close: 'Close',
    choose: 'Tap your answer',
    right: 'Correct! Well done.',
    rightAfter: 'Correct. Good, you found it.',
    wrong: 'Not quite. Think again and try another.',
    shown: 'Here is the right answer.',
    waiting: 'Tap an answer to go on.',
  },
  si: {
    drag: 'ස්ලයිඩරය අදින්න',
    trace: 'වක්‍රය ස්පර්ශ කරන්න',
    tap: 'විශාල කිරීමට තට්ටු කරන්න',
    zoom: 'පින්තූරය විශාලව බලන්න',
    finding: 'පින්තූරයක් සොයමින්…',
    from: 'මූලාශ්‍රය:',
    close: 'වසන්න',
    choose: 'ඔබේ පිළිතුර තට්ටු කරන්න',
    right: 'නිවැරදියි! හොඳයි.',
    rightAfter: 'නිවැරදියි. හොඳයි.',
    wrong: 'තවම නැහැ. නැවත සිතා බලන්න.',
    waiting: 'ඉදිරියට යාමට පිළිතුරක් තට්ටු කරන්න.',
    shown: 'නිවැරදි පිළිතුර මෙයයි.',
  },
};

// The element for a step's Visual: line, or null. ctx: { subject, medium, topic }.
export function visualElement(line, ctx) {
  const v = readVisual(line);
  if (!v) return null;
  const words = text[ctx.medium] ?? text.en;
  if (v.kind === 'graph') return graph(v, words);
  if (v.kind === 'slider') return calculator(v, words);
  if (v.kind === 'picture') return picture(v, words, ctx);
  return check(v, words);
}
