// SVG building blocks for schematic figures of the TCSE interface.
// Text widths are measured in the same browser engine that renders the SVG.

export const COLOR = {
  primary: '#1b809e',
  primaryLight: '#76b2c4',
  danger: '#a94442',
  text: '#333',
  muted: '#696969',
  blue: '#337ab7',
  border: '#ccc',
  inputBorder: '#ddd',
  rowBg: '#f9f9f9',
  keyBg: '#fff3cd',
  bar: '#c9ccd1',
  ring: '#f0ad4e',
  success: '#5cb85c',
  successLight: '#9fd49f',
  panel: '#fff',
  panelBorder: '#ddd',
};

export const FONT = "'Noto Sans','Hiragino Sans','Hiragino Kaku Gothic ProN','Yu Gothic',Meiryo,'Helvetica Neue',Arial,sans-serif";

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Measures text with a canvas in a headless browser page.
export async function makeMeasurer(page) {
  await page.setContent(`<html><body style="font-family:${FONT}">x</body></html>`);
  const cache = new Map();
  return async (str, size = 13, weight = 400) => {
    const key = `${weight}|${size}|${str}`;
    if (!cache.has(key)) {
      cache.set(key, await page.evaluate((s, f) => {
        const c = document.createElement('canvas').getContext('2d');
        c.font = f;
        return c.measureText(s).width;
      }, str, `${weight} ${size}px ${FONT}`));
    }
    return cache.get(key);
  };
}

export function text(x, y, str, { size = 13, weight = 400, fill = COLOR.text, anchor = 'start' } = {}) {
  return `<text x="${x}" y="${y}" font-family="${esc(FONT)}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}" style="white-space:pre">${esc(str)}</text>`;
}

export function rect(x, y, w, h, { fill = 'none', stroke = 'none', rx = 0, sw = 1, opacity } = {}) {
  const op = opacity === undefined ? '' : ` opacity="${opacity}"`;
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${op}/>`;
}

// A placeholder line standing for text that the figure does not spell out.
export function bar(x, y, w, fill = COLOR.bar, h = 7) {
  return rect(x, y - h / 2, w, h, { fill, rx: h / 2 });
}

// Highlight ring around a box {x, y, w, h}.
export function ring(b, pad = 5) {
  return rect(b.x - pad, b.y - pad, b.w + pad * 2, b.h + pad * 2, { stroke: COLOR.ring, sw: 3, rx: 7 });
}

// Numbered marker matching a numbered step in the text.
export function step(n, cx, cy) {
  return `<circle cx="${cx}" cy="${cy}" r="11" fill="${COLOR.ring}"/>` +
    text(cx, cy + 4.5, String(n), { size: 13, weight: 700, fill: '#fff', anchor: 'middle' });
}

export function arrowDefs() {
  return `<defs><marker id="ah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 z" fill="#9aa0a6"/></marker></defs>`;
}

export function arrow(x1, y1, x2, y2) {
  return `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#9aa0a6" stroke-width="3" fill="none" marker-end="url(#ah)"/>`;
}

export function svgDoc(w, h, body, label) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(label)}">\n` +
    arrowDefs() + '\n' + rect(0, 0, w, h, { fill: '#fff' }) + '\n' + body.join('\n') + '\n</svg>\n';
}

// Controls. Each returns {svg, box} where box is the area to ring.

export async function button(m, x, y, label, { fill = COLOR.primary, color = '#fff', size = 14, weight = 700, h = 34, padX = 12, stroke } = {}) {
  const w = Math.ceil(await m(label, size, weight)) + padX * 2;
  const svg = rect(x, y, w, h, { fill, rx: 4, stroke: stroke || 'none' }) +
    text(x + w / 2, y + h / 2 + size * 0.36, label, { size, weight, fill: color, anchor: 'middle' });
  return { svg, box: { x, y, w, h } };
}

export async function input(m, x, y, w, value, { h = 34, size = 14 } = {}) {
  const svg = rect(x, y, w, h, { fill: '#fff', stroke: COLOR.border, rx: 4 }) +
    (value ? text(x + 12, y + h / 2 + size * 0.36, value, { size }) : '');
  return { svg, box: { x, y, w, h } };
}

export async function select(m, x, y, value, { size = 14, h = 34, minW = 200 } = {}) {
  const w = Math.max(minW, Math.ceil(await m(value, size)) + 40);
  const cx = x + w - 14, cy = y + h / 2;
  const svg = rect(x, y, w, h, { fill: '#fff', stroke: COLOR.border, rx: 4 }) +
    text(x + 10, y + h / 2 + size * 0.36, value, { size }) +
    `<path d="M${cx - 4} ${cy - 2} L${cx} ${cy + 2} L${cx + 4} ${cy - 2}" stroke="#555" stroke-width="1.5" fill="none"/>`;
  return { svg, box: { x, y, w, h } };
}

// parts: [{t, weight, fill}] drawn after the box, on one line.
async function labelled(m, x, y, mark, parts, size) {
  let cx = x + 20, svg = mark;
  for (const p of parts) {
    const weight = p.weight || 400;
    svg += text(cx, y + size * 0.36, p.t, { size, weight, fill: p.fill || COLOR.text });
    cx += await m(p.t, size, weight) + (p.gap ?? 4);
  }
  return { svg, box: { x: x - 2, y: y - 10, w: cx - x, h: 20 } };
}

export async function checkbox(m, x, y, checked, parts, { size = 12 } = {}) {
  const mark = rect(x, y - 6.5, 13, 13, { fill: checked ? COLOR.primary : '#fff', stroke: checked ? COLOR.primary : '#888', rx: 2 }) +
    (checked ? `<path d="M${x + 3} ${y} L${x + 5.5} ${y + 3} L${x + 10} ${y - 3}" stroke="#fff" stroke-width="2" fill="none"/>` : '');
  return labelled(m, x, y, mark, parts, size);
}

export async function radio(m, x, y, checked, parts, { size = 12 } = {}) {
  const mark = `<circle cx="${x + 6.5}" cy="${y}" r="6.5" fill="#fff" stroke="${checked ? COLOR.primary : '#888'}"/>` +
    (checked ? `<circle cx="${x + 6.5}" cy="${y}" r="3.5" fill="${COLOR.primary}"/>` : '');
  return labelled(m, x, y, mark, parts, size);
}
