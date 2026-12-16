import { mark } from './boardTools.js';

// Each follow-up has one older parent. Legacy conversations default to chronological order.
export function ancestry(turns, index) {
  const path = [];
  while (index > 0 && index <= turns.length) {
    const turn = turns[index - 1];
    path.unshift(turn);
    index =
      Number.isInteger(turn.parent) && turn.parent >= 0 && turn.parent < index
        ? turn.parent
        : index - 1;
  }
  return path;
}

export function arrange(turns) {
  const nodes = [{ depth: 0, children: [] }];
  for (const [i, t] of turns.entries()) {
    const parent = Number.isInteger(t.parent) && t.parent >= 0 && t.parent <= i ? t.parent : i;
    nodes.push({ depth: nodes[parent].depth + 1, parent, children: [] });
    nodes[parent].children.push(i + 1);
  }
  // Allocate each subtree a separate row, centering the parent over its children.
  let row = 0;
  const stack = [0];
  while (stack.length) {
    const n = nodes[stack.pop()];
    if (n.children.length) stack.push(...n.children);
    else n.row = row++;
  }
  for (let i = nodes.length - 1; i >= 0; i--) {
    const n = nodes[i];
    if (n.children.length) n.row = (nodes[n.children[0]].row + nodes[n.children.at(-1)].row) / 2;
    n.x = 375 * n.depth;
    n.y = (row - 1 - n.row) * 204;
  }
  return nodes;
}

export function branchMap(root, { book, lab, index, state, show, txt, short }) {
  root.replaceChildren();
  const turns = book.turns;
  const nodes = arrange(turns);
  const colors = ['#794ad6', '#138870', '#d88527', '#3475ca', '#dd537c'];
  const size = { width: 0, height: 0 };
  function node(x, y, label, title, summary, color, fn, active = false) {
    const tile = document.createElement('button');
    tile.className = 'branchNode';
    tile.style.cssText = `left:${x}px;top:${y}px;--branch:${color}`;
    tile.setAttribute('aria-current', String(active));
    tile.innerHTML = `<span></span><b></b><small></small>${mark('arrow')}`;
    tile.querySelector('span').textContent = label;
    tile.querySelector('b').textContent = title;
    tile.querySelector('small').textContent = summary;
    tile.onclick = fn;
    root.append(tile);
    size.width = Math.max(size.width, x + 288);
    size.height = Math.max(size.height, y + 146);
  }
  function connect(a, b, color) {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.classList.add('branchEdge');
    svg.innerHTML = `<path d="M${a.x + 286} ${a.y + 73} C${a.x + 348} ${a.y + 73} ${b.x - 60} ${b.y + 73} ${b.x} ${b.y + 73}" stroke="${color}"/><circle cx="${b.x}" cy="${b.y + 73}" r="5" fill="${color}"/>`;
    root.prepend(svg);
  }
  if (!turns.length) {
    nodes[0].y = 106;
    for (const [i, info] of [
      [0, [txt('Explore', 'ගවේෂණය'), lab.challenge, 'board']],
      [1, [txt('Recall', 'මතකය'), lab.question, 'recall']],
    ]) {
      const pos = { x: 375, y: i * 212 };
      connect(nodes[0], pos, colors[i + 1]);
      node(
        pos.x,
        pos.y,
        info[0],
        info[1],
        i
          ? txt('Explain it in your own words', 'ඔබේ වචනවලින්')
          : txt('Try the interactive model', 'ආකෘතිය බලන්න'),
        colors[i + 1],
        () => show(0, info[2]),
      );
    }
  }
  nodes.forEach((n, i) => {
    const t = turns[i - 1],
      color = colors[n.depth % colors.length];
    const rating = state.pages[i]?.rating;
    const suffix =
      rating === 'got'
        ? txt(' · Got it', ' · තේරුණා')
        : rating === 'again'
          ? txt(' · Review again', ' · නැවත බලන්න')
          : '';
    if (i) connect(nodes[n.parent], n, color);
    node(
      n.x,
      n.y,
      (i ? txt('Question ', 'ප්‍රශ්නය ') + i : txt('Interactive model', 'ආකෘතිය')) + suffix,
      i ? short(t.q, 64) : lab.title,
      i ? short(t.a, 86) : lab.idea,
      color,
      () => show(i),
      i === index,
    );
  });
  return { ...size, focus: nodes[index] };
}
