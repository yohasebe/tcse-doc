// Schematic of the search form: only the controls a page talks about.
import { COLOR, text, ring, step, svgDoc, joined, link, select, checkbox } from './svg.mjs';

const MARGIN = 44;   // left edge of the controls; step markers sit in the margin
const TOP = 26;      // space above the first line and below the last
const ROW_GAP = 26;  // space between the boxes of consecutive lines

const LINE = ['target', 'translation', 'advanced'];

// spec: {query, show: [control ids], set: {control: value}, steps: {control: n}, label: string or {en, ja}}
// join: [a, b] lets steps name the two controls as one, 'a+b'.
// Controls: query, translation, target, advanced, talkInfo, enOnly, expanded, randomize
export async function searchForm(m, t, spec) {
  const set = spec.set || {};
  const steps = spec.steps || {};
  const body = [];
  const boxes = {};
  let right = 0;
  let bottom = TOP - ROW_GAP;

  // Each line is drawn at y = 0 and then moved down so that the space between
  // the boxes of consecutive lines (and so between their rings) is always ROW_GAP.
  const addRow = (parts) => {
    const top = Math.min(...parts.map((p) => p.box.y));
    const dy = bottom + ROW_GAP - top;
    body.push(`<g transform="translate(0 ${dy})">${parts.map((p) => p.svg).join('')}</g>`);
    for (const p of parts) {
      const box = { ...p.box, y: p.box.y + dy };
      if (p.id) boxes[p.id] = box;
      right = Math.max(right, box.x + box.w);
      bottom = Math.max(bottom, box.y + box.h);
    }
  };
  const as = (id, c) => ({ id, ...c });

  const colors = t.controls;
  const width = Math.ceil(await m(t.button_search, 14)) + 56;
  const split = MARGIN + colors.queryWidth - width;
  const height = colors.queryHeight;
  const mid = height / 2;
  const field = joined(MARGIN, 0, split - MARGIN, width, height, ['#fff', colors.search], colors.border) +
    text(MARGIN + 12, mid + 5, spec.query || '', { size: 16 });
  const search = `<g transform="translate(${split + 16} ${mid - 8})" fill="none" stroke="${colors.searchText}" stroke-width="2">
    <circle cx="6" cy="6" r="5"/><path d="M10 10l5 5" stroke-linecap="round"/>
  </g>` + text(split + 40, mid + 5, t.button_search, { size: 14, fill: colors.searchText });
  // Leave a gap between the two rings at the shared edge.
  const inset = 9;
  addRow([
    { id: 'query', svg: field, box: { x: MARGIN, y: 0, w: split - MARGIN - inset, h: height } },
    { id: 'search', svg: search, box: { x: split + inset, y: 0, w: width - inset, h: height } },
  ]);

  // The search target, the translation and advanced search share a line, as on the page.
  const line = [];
  let start = MARGIN;
  const addToLine = (id, c) => {
    line.push(as(id, c));
    start = c.box.x + c.box.w + (steps[id] && c.box.x > MARGIN ? 48 : 24);
  };
  for (const id of spec.show || []) {
    if (line.length && !LINE.includes(id)) addRow(line.splice(0));
    if (id === 'translation') {
      const lw = await m(t.translation, 12, 700);
      const s = await select(m, start + lw + 10, -15, set.translation || t.not_specified, { h: 30, minW: 130 });
      const svg = text(start, 4, t.translation, { size: 12, weight: 700 }) + s.svg;
      addToLine(id, { svg, box: { x: start - 2, y: -15, w: s.box.x + s.box.w - start + 2, h: 30 } });
    } else if (id === 'target') {
      const label = t.search_target;
      const lw = await m(label, 12, 700);
      const tr = set.target === 'tr';
      const x = start + lw + 10;
      const left = Math.ceil(await m(t.english, 12, 700)) + 22;
      const right = Math.ceil(await m(t.target_translation, 12, 700)) + 22;
      const fills = [colors.selected, '#fff'];
      const option = (cx, name, active) => text(cx, 4, name, {
        size: 12, weight: 700, anchor: 'middle', fill: active ? colors.selectedText : COLOR.text,
      });
      const svg = text(start, 4, label, { size: 12, weight: 700 }) +
        joined(x, -15, left, right, 30, tr ? fills.reverse() : fills, colors.border) +
        option(x + left / 2, t.english, !tr) + option(x + left + right / 2, t.target_translation, tr);
      addToLine(id, { svg, box: { x: start - 2, y: -15, w: x + left + right - start + 2, h: 30 } });
    } else if (id === 'advanced') {
      addToLine(id, await checkbox(m, start, 0, !!set.advanced,
        [{ t: t.advanced_search, weight: 700 }, { t: '  ' + t.hint_english }]));
    } else if (id === 'talkInfo') {
      addRow([as(id, await checkbox(m, MARGIN, 0, !!set.talkInfo,
        [{ t: t.search_talk_info, weight: 700 }, { t: '  ' + t.hint_talk }]))]);
    } else if (id === 'enOnly') {
      addRow([as(id, await checkbox(m, MARGIN, 0, set.enOnly !== false, [{ t: t.search_english_only_too, weight: 700 }]))]);
    } else if (id === 'expanded') {
      addRow([as(id, await checkbox(m, MARGIN, 0, set.expanded !== false, [{ t: t.use_expanded_segments, weight: 700 }]))]);
    } else if (id === 'randomize') {
      addRow([as(id, await checkbox(m, MARGIN, 0, set.randomize !== false,
        [{ t: t.randomize, weight: 700 }, { t: `(${t.random_seed}: 0.5)` }]))]);
    } else if (id === 'playOptions') {
      const a = await checkbox(m, MARGIN, 0, !!set.earlier, [{ t: t.play_video_earlier, weight: 700 }]);
      const c = await checkbox(m, a.box.x + a.box.w + 16, 0, !!set.stop, [{ t: t.stop_automatically, weight: 700 }]);
      addRow([as('earlier', a), as('stop', c)]);
    } else if (id === 'talkButtons') {
      addRow([
        as('listAll', await link(m, MARGIN, 0, t.list_all_talks, colors.link)),
        as('lucky', await link(m, MARGIN, 30, t.feeling_lucky, colors.link)),
      ]);
    }
  }

  if (line.length) addRow(line);
  if (spec.join) {
    const [a, b] = spec.join.map((id) => boxes[id]);
    boxes[spec.join.join('+')] = { x: a.x, y: a.y, w: b.x + b.w - a.x, h: a.h };
  }

  for (const [id, n] of Object.entries(steps)) {
    const bx = boxes[id];
    body.push(ring(bx));
    // A figure for a single setting only rings it (step number null)
    if (n === null) continue;
    const cy = bx.y + bx.h / 2;
    // In the left margin for a control that starts a line; just right of the ring otherwise.
    if (bx.x <= MARGIN) body.push(step(n, MARGIN - 24, cy));
    else { body.push(step(n, bx.x + bx.w + 22, cy)); right = Math.max(right, bx.x + bx.w + 33); }
  }
  const w = Math.ceil(right) + 30;
  const h = Math.ceil(bottom) + TOP;
  // spec.label is a string or {en, ja}, so the image is named in the language of its labels.
  return svgDoc(w, h, body, typeof spec.label === 'object' ? spec.label[t.lang] : spec.label);
}
