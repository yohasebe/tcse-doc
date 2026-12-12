// Schematic of the search form: only the controls a page talks about.
import { COLOR, text, ring, step, svgDoc, button, input, select, checkbox, radio } from './svg.mjs';

const MARGIN = 44;   // left edge of the controls; step markers sit in the margin
const TOP = 26;      // space above the first line and below the last
const ROW_GAP = 26;  // space between the boxes of consecutive lines

// spec: {query, show: [control ids], set: {control: value}, steps: {control: n}, label: string or {en, ja}}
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

  const q = await input(m, MARGIN, 0, 340, spec.query || '');
  const b = await button(m, MARGIN + 364, 2, t.button_search, { h: 30 });
  addRow([as('query', q), as('search', b)]);

  for (const id of spec.show || []) {
    if (id === 'translation') {
      const s = await select(m, MARGIN, 14, set.translation || t.not_specified);
      const svg = text(MARGIN, 4, t.translation, { size: 12, weight: 700 }) + s.svg;
      addRow([{ id, svg, box: { x: MARGIN - 2, y: -8, w: s.box.w + 4, h: s.box.h + 24 } }]);
    } else if (id === 'target') {
      const label = t.search_target;
      const lw = await m(label, 12, 700);
      const tr = set.target === 'tr';
      const r1 = await radio(m, MARGIN + lw + 10, 0, !tr, [{ t: t.english_transcript, weight: 700 }]);
      const r2 = await radio(m, r1.box.x + r1.box.w + 16, 0, tr, [{ t: t.translated_text, weight: 700 }]);
      const svg = text(MARGIN, 4, label, { size: 12, weight: 700 }) + r1.svg + r2.svg;
      addRow([{ id, svg, box: { x: MARGIN - 2, y: -10, w: r2.box.x + r2.box.w - MARGIN + 2, h: 20 } }]);
    } else if (id === 'advanced') {
      addRow([as(id, await checkbox(m, MARGIN, 0, !!set.advanced,
        [{ t: t.advanced_search, weight: 700, fill: COLOR.danger }, { t: t.english_only }]))]);
    } else if (id === 'talkInfo') {
      addRow([as(id, await checkbox(m, MARGIN, 0, !!set.talkInfo,
        [{ t: t.search_talk_info, weight: 700, fill: COLOR.primary }, { t: t.talk_info_explanation }]))]);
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
      const opts = { fill: '#fff', color: COLOR.primary, stroke: COLOR.border, size: 11, weight: 400, h: 26, padX: 10 };
      const a = await button(m, MARGIN, 0, t.list_all_talks, opts);
      const c = await button(m, a.box.x + a.box.w + 8, 0, t.feeling_lucky, opts);
      addRow([as('listAll', a), as('lucky', c)]);
    }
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
