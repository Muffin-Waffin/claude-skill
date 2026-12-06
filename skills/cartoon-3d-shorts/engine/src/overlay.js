const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, attrs = {}) {
  const n = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  return n;
}

function emojiSvg(char) {
  const s = document.createElementNS(SVG_NS, 'svg');
  s.setAttribute('viewBox', '0 0 64 64');
  s.setAttribute('width', '68');
  s.setAttribute('height', '68');
  const face = (fill = '#FFD43B') => el('circle', { cx: 32, cy: 32, r: 28, fill, stroke: '#000', 'stroke-width': 3.5 });
  const eye = (cx, cy, r = 4) => el('circle', { cx, cy, r, fill: '#111' });

  if (char === '❓') {
    s.appendChild(el('circle', { cx: 32, cy: 32, r: 26, fill: '#EF4444', stroke: '#000', 'stroke-width': 3.5 }));
    const t = el('text', { x: 32, y: 46, 'text-anchor': 'middle', fill: '#FFF', 'font-size': 42, 'font-weight': 900, 'font-family': 'sans-serif' });
    t.textContent = '?'; s.appendChild(t); return s;
  }
  if (char === '❤️') {
    s.appendChild(el('path', { d: 'M32 54 C10 38 6 24 14 14 C22 6 32 16 32 20 C32 16 42 6 50 14 C58 24 54 38 32 54 Z', fill: '#EF4444', stroke: '#000', 'stroke-width': 3.5 }));
    return s;
  }
  if (char === '🔍') {
    s.appendChild(el('circle', { cx: 26, cy: 26, r: 16, fill: '#BAE6FD', stroke: '#000', 'stroke-width': 4 }));
    s.appendChild(el('line', { x1: 38, y1: 38, x2: 56, y2: 56, stroke: '#000', 'stroke-width': 8, 'stroke-linecap': 'round' }));
    return s;
  }
  s.appendChild(face(char === '😨' || char === '😱' ? '#93C5FD' : '#FFD43B'));
  s.appendChild(eye(22, 25, char === '😳' ? 5.5 : 4));
  s.appendChild(eye(42, 25, char === '😳' ? 5.5 : 4));
  if (char === '😬') {
    s.appendChild(el('rect', { x: 18, y: 38, width: 28, height: 11, rx: 5, fill: '#FFF', stroke: '#111', 'stroke-width': 2.5 }));
    s.appendChild(el('line', { x1: 18, y1: 43.5, x2: 46, y2: 43.5, stroke: '#111', 'stroke-width': 2 }));
  } else if (char === '😱' || char === '😨' || char === '😫') {
    s.appendChild(el('ellipse', { cx: 32, cy: 44, rx: 8, ry: 10, fill: '#111' }));
  } else if (char === '🥳' || char === '😏') {
    s.appendChild(el('path', { d: 'M20 38 Q32 49 44 38', fill: 'none', stroke: '#111', 'stroke-width': 3.5, 'stroke-linecap': 'round' }));
  } else {
    s.appendChild(el('circle', { cx: 32, cy: 44, r: 4.5, fill: '#111' }));
  }
  return s;
}

export function renderOverlays(items = []) {
  const svg = document.getElementById('overlay-svg');
  const dom = document.getElementById('overlay-dom');
  if (!svg || !dom) return;
  svg.innerHTML = '';
  dom.innerHTML = '';

  for (const it of items) {
    if (it.type === 'emoji') {
      const d = document.createElement('div');
      d.className = 'ov-emoji';
      d.style.left = `${it.x}px`;
      d.style.top = `${it.y}px`;
      d.style.transform = `translate(-50%, -50%) scale(${it.scale ?? 1})`;
      d.appendChild(emojiSvg(it.text));
      dom.appendChild(d);
    } else if (it.type === 'callout') {
      const col = it.color || '#FFD400';
      svg.appendChild(el('line', {
        x1: it.x1, y1: it.y1, x2: it.x2, y2: it.y2,
        stroke: '#000', 'stroke-width': 6, 'stroke-linecap': 'round',
      }));
      svg.appendChild(el('line', {
        x1: it.x1, y1: it.y1, x2: it.x2, y2: it.y2,
        stroke: col, 'stroke-width': 3, 'stroke-linecap': 'round',
      }));
      svg.appendChild(el('circle', { cx: it.x1, cy: it.y1, r: 6, fill: col, stroke: '#000', 'stroke-width': 2.5 }));
      const lbl = document.createElement('div');
      lbl.className = 'ov-callout';
      lbl.style.left = `${it.x2}px`;
      lbl.style.top = `${it.y2 - 22}px`;
      lbl.style.color = col;
      lbl.textContent = it.label;
      dom.appendChild(lbl);
    } else if (it.type === 'stamp') {
      const d = document.createElement('div');
      d.className = `ov-stamp ${it.ok ? 'ok' : 'bad'}`;
      d.style.left = `${it.x}px`;
      d.style.top = `${it.y}px`;
      d.style.transform = `translate(-50%, -50%) scale(${it.scale ?? 1})`;
      d.textContent = it.ok ? '✓' : '✗';
      dom.appendChild(d);
    } else if (it.type === 'arcs') {
      const col = it.color || '#FFD400';
      const phase = (it.t * 3) % 1;
      for (let i = 0; i < 3; i++) {
        const r = 22 + ((i + phase) * 18);
        const a1 = (it.angle ?? -Math.PI / 2) - 0.65;
        const a2 = (it.angle ?? -Math.PI / 2) + 0.65;
        const x1 = it.x + Math.cos(a1) * r, y1 = it.y + Math.sin(a1) * r;
        const x2 = it.x + Math.cos(a2) * r, y2 = it.y + Math.sin(a2) * r;
        svg.appendChild(el('path', {
          d: `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`,
          fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round',
          opacity: Math.max(0.2, 1 - (i + phase) * 0.25),
        }));
      }
    } else if (it.type === 'badge') {
      const d = document.createElement('div');
      d.className = 'ov-badge';
      d.style.left = `${it.x}px`;
      d.style.top = `${it.y}px`;
      d.style.background = it.bg || '#ff3b30';
      d.style.color = it.fg || '#fff';
      d.style.transform = `translate(-50%, -50%) rotate(${it.rot ?? -4}deg) scale(${it.scale ?? 1})`;
      d.textContent = it.text;
      dom.appendChild(d);
    }
  }
}
