// Figure definitions, keyed by "<section>/<image name>".
// Each function returns the SVG for one interface language (t = UI strings).
import { COLOR, rect, bar, ring, step, text, arrow, svgDoc } from './svg.mjs';
import { searchForm } from './forms.mjs';

const BADGES = ['rgba(220,80,70,0.8)', 'rgba(100,185,200,0.8)', 'rgba(220,150,80,0.8)'];

// The results toolbar: view toggle, then pagination.
function toolbar(x, y, label, out) {
  out.push(ring({ x, y, w: 76, h: 24 }));
  out.push(rect(x, y, 76, 24, { fill: COLOR.primary, rx: 4 }));
  out.push(text(x + 38, y + 16.5, label, { size: 12, weight: 700, fill: '#fff', anchor: 'middle' }));
  const px = x + 92;
  out.push(rect(px, y, 46, 24, { fill: COLOR.successLight, rx: 4 }));
  for (let i = 0; i < 5; i++) {
    out.push(rect(px + 54 + i * 22, y, 20, 24, { fill: i === 0 ? COLOR.primaryLight : '#fff', stroke: COLOR.panelBorder, rx: 3 }));
  }
  out.push(rect(px + 170, y, 46, 24, { fill: COLOR.success, rx: 4 }));
  out.push(bar(x + 140, y + 40, px + 216 - x - 140));
}

function rowHead(x, cy, i, out) {
  out.push(rect(x, cy - 6, 16, 12, { fill: BADGES[i % BADGES.length], rx: 3 }));
  out.push(rect(x + 24, cy - 4, 30, 8, { fill: COLOR.primary, rx: 4, opacity: 0.85 }));
}

function listPanel(x, y, out) {
  out.push(rect(x, y, 360, 300, { fill: '#fff', stroke: COLOR.panelBorder, rx: 10 }));
  toolbar(x + 20, y + 20, 'KWIC', out);
  const rows = [[0.35, 1], [0.62, 2], [0.10, 1], [0.48, 2]];   // keyword position, lines
  let ry = y + 100;
  rows.forEach(([k, lines], i) => {
    const h = 22 + 14 * lines;
    out.push(rect(x + 12, ry, 336, h, { fill: COLOR.rowBg }));
    rowHead(x + 20, ry + h / 2, i, out);
    for (let l = 0; l < lines; l++) {
      const ly = ry + 18.5 + l * 14;
      out.push(bar(x + 90, ly, l < lines - 1 ? 250 : 250 * (0.55 + 0.1 * i)));
      if (l === 0) out.push(bar(x + 90 + 250 * k, ly, 40, COLOR.danger));
    }
    ry += h + 8;
  });
}

function kwicPanel(x, y, label, out) {
  out.push(rect(x, y, 360, 300, { fill: '#fff', stroke: COLOR.panelBorder, rx: 10 }));
  toolbar(x + 20, y + 20, label, out);
  const cx = x + 212;
  for (let i = 0; i < 7; i += 2) out.push(rect(x + 12, y + 95 + i * 26, 336, 22, { fill: COLOR.rowBg }));
  out.push(rect(cx - 26, y + 95, 52, 7 * 26 - 4, { fill: COLOR.keyBg }));
  const lefts = [80, 104, 62, 96, 88, 70, 100], rights = [92, 70, 104, 80, 98, 66, 86];
  for (let i = 0; i < 7; i++) {
    const cy = y + 106 + i * 26;
    rowHead(x + 20, cy, i, out);
    out.push(bar(cx - 28 - lefts[i], cy, lefts[i]));
    out.push(bar(cx - 20, cy, 40, COLOR.danger));
    out.push(bar(cx + 28, cy, rights[i]));
  }
}

function kwicToggle(t) {
  const out = [];
  listPanel(10, 20, out);
  out.push(arrow(378, 156, 418, 156), arrow(422, 184, 382, 184));
  kwicPanel(430, 20, t.view_list, out);
  return svgDoc(800, 330, out, `${t.view_list} / ${t.view_kwic}`);
}

export const FIGURES = {
  // Search in transcripts
  'searching-for-words/03': (m, t) => searchForm(m, t, {
    label: { en: 'Search box', ja: '検索ボックス' }, query: 'important', steps: { query: 1, search: 2 },
  }),
  // Show translation
  'searching-for-words/01': (m, t) => searchForm(m, t, {
    label: { en: 'Settings for showing translations', ja: '対訳を表示するときの設定' }, query: 'important',
    show: ['translation', 'target', 'enOnly'],
    set: { translation: 'Japanese', enOnly: false },
    steps: { query: 1, translation: 2, target: 3, enOnly: 4, search: 5 },
  }),
  // Search in translation
  'searching-for-words/05': (m, t) => searchForm(m, t, {
    label: { en: 'Settings for searching translations', ja: '対訳テキストを検索するときの設定' }, query: '大切',
    show: ['translation', 'target'],
    set: { translation: 'Japanese', target: 'tr' },
    steps: { query: 1, translation: 2, target: 3, search: 4 },
  }),
  // Advanced search
  'searching-for-words/07': (m, t) => searchForm(m, t, {
    label: { en: 'Settings for advanced search', ja: 'アドバンスト・サーチの設定' }, query: '[help] _ {v}',
    show: ['target', 'advanced'], set: { advanced: true },
    steps: { query: 1, target: 2, advanced: 3, search: 4 },
  }),
  // Named entity search
  'searching-for-words/11': (m, t) => searchForm(m, t, {
    label: { en: 'Named entity query', ja: '固有表現の検索式' }, query: '%PERSON said',
    show: ['advanced'], set: { advanced: true },
    steps: { query: 1, advanced: 2, search: 3 },
  }),
  "searching-for-words/09": (m, t) => kwicToggle(t),
};

// The video type list, with one type unchecked; the total follows the checked types.
async function videoTypes(m, t, types, off) {
  const out = [];
  const x = 24, size = 12;
  let y = 30;
  out.push(text(x, y, t.video_types, { size: 13, weight: 700 }));
  y += 20;
  const labelW = Math.max(...await Promise.all(types.map(v => m(v.name, 11, 700)))) + 16;
  const countX = x + labelW + 90, boxX = countX + 14;
  let total = 0;
  for (const [i, v] of types.entries()) {
    const on = i !== off;
    if (on) total += v.count;
    out.push(rect(x - 6, y, boxX + 26 - x, 24, { fill: i % 2 ? '#fff' : COLOR.rowBg }));
    const lw = Math.ceil(await m(v.name, 11, 700)) + 12;
    out.push(rect(x, y + 4, lw, 16, { fill: v.color, rx: 3 }));
    out.push(text(x + lw / 2, y + 16, v.name, { size: 11, weight: 700, fill: '#fff', anchor: 'middle' }));
    out.push(text(countX, y + 16.5, v.count.toLocaleString('en-US'), { size, anchor: 'end' }));
    out.push(checkMark(boxX, y + 12, on));
    y += 24;
  }
  out.push(`<path d="M${x - 6} ${y + 2} H${boxX + 20}" stroke="#ddd"/>`);
  y += 22;
  out.push(text(x, y, t.total, { size, weight: 700 }));
  const totalBox = { x: countX - 60, y: y - 15, w: 64, h: 22 };
  out.push(text(countX, y, total.toLocaleString('en-US'), { size, weight: 700, anchor: 'end' }));
  out.push(ring(totalBox, 3));
  y += 22;
  let bx = countX - 120;
  for (const label of [t.check_all, t.uncheck_all]) {
    const w = Math.ceil(await m(label, 10)) + 14;
    out.push(rect(bx, y, w, 20, { fill: '#fff', stroke: COLOR.border, rx: 3 }));
    out.push(text(bx + w / 2, y + 13.5, label, { size: 10, fill: '#555', anchor: 'middle' }));
    bx += w + 6;
  }
  const offRow = 50 + off * 24;
  out.push(ring({ x: boxX - 2, y: offRow + 4, w: 17, h: 17 }, 3));
  return svgDoc(boxX + 50, y + 36, out, t.video_types);
}

function checkMark(x, cy, on) {
  return rect(x, cy - 6.5, 13, 13, { fill: on ? COLOR.primary : '#fff', stroke: on ? COLOR.primary : '#888', rx: 2 }) +
    (on ? `<path d="M${x + 3} ${cy} L${x + 5.5} ${cy + 3} L${x + 10} ${cy - 3}" stroke="#fff" stroke-width="2" fill="none"/>` : '');
}

FIGURES['searching-for-words/13'] = (m, t, ctx) => videoTypes(m, t, ctx.videoTypes, 6);

// One result row with its icons; `mark` rings one part: id, position, time, text, keywords, play, link, sentence.
const ICON = {
  text: (x, y) => [0, 4, 8, 12].map(d => rect(x, y + d, 16, 1.5, { fill: COLOR.text, rx: 0.75 })).join(''),
  keywords: (x, y) => `<path d="M${x + 4} ${y} h6 l7 7 l-6 6 l-7 -7 v-6 z" fill="${COLOR.text}"/><circle cx="${x + 6.5}" cy="${y + 3}" r="1.4" fill="#fff"/>` +
    `<path d="M${x + 1} ${y + 2} v5 l7 7" stroke="${COLOR.text}" stroke-width="1.6" fill="none"/>`,
  play: (x, y) => `<path d="M${x + 4} ${y + 1} q0 -1 1 -0.5 l10 6 q1 0.5 0 1 l-10 6 q-1 0.5 -1 -0.5 z" fill="${COLOR.danger}"/>`,
  link: (x, y) => `<path d="M${x + 11} ${y + 3} L${x + 4} ${y + 10} a2.5 2.5 0 0 0 3.5 3.5 L${x + 15} ${y + 6} a4 4 0 0 0 -5.5 -5.5 L${x + 2} ${y + 8}" stroke="${COLOR.text}" stroke-width="1.5" fill="none"/>`,
};

export async function resultRow(m, t, mark, { sentence = 'Sleep is important for memory.', keyword = 'important' } = {}) {
  const out = [];
  const y = 20, h = 46, cy = y + h / 2;
  out.push(rect(10, y, 760, h, { fill: COLOR.rowBg }));
  const parts = {};
  out.push(rect(20, cy - 8, 18, 16, { fill: BADGES[2], rx: 3 }), text(29, cy + 4.5, '3', { size: 11, weight: 700, fill: '#fff', anchor: 'middle' }));
  out.push(text(52, cy + 5, '900175', { size: 14, weight: 700, fill: COLOR.primary }));
  parts.id = { x: 47, y: cy - 13, w: 58, h: 26 };
  out.push(text(152, cy - 3, '107', { size: 12, fill: '#555', anchor: 'end' }), text(152, cy + 13, '[0.79]', { size: 12, fill: '#555', anchor: 'end' }));
  parts.position = { x: 116, y: cy - 17, w: 41, h: 36 };
  out.push(text(174, cy - 3, '08:10', { size: 12, fill: '#555' }), text(174, cy + 13, '[10:14]', { size: 12, fill: '#555' }));
  parts.time = { x: 170, y: cy - 17, w: 46, h: 36 };
  const icons = [['text', 228], ['keywords', 258], ['play', 288], ['link', 316]];
  for (const [k, ix] of icons) { out.push(ICON[k](ix, cy - 7)); parts[k] = { x: ix - 3, y: cy - 11, w: 22, h: 22 }; }
  // Sentence with the keyword in red.
  const [before, after] = sentence.split(keyword);
  let tx = 350;
  out.push(text(tx, cy + 5, before, { size: 14, fill: '#555' }));
  tx += await m(before, 14);
  const matchWidth = await m(keyword, 14, 700);
  out.push(rect(tx, cy - 9, matchWidth, 18, { fill: COLOR.keyBg }));
  out.push(text(tx, cy + 5, keyword, { size: 14, weight: 700, fill: COLOR.danger }));
  tx += matchWidth;
  out.push(text(tx, cy + 5, after, { size: 14, fill: '#555' }));
  tx += await m(after, 14);
  parts.sentence = { x: 336, y: cy - 13, w: tx - 332, h: 26 };
  // mark: one part to ring, or {part: step number} for several numbered parts.
  if (typeof mark === 'string') out.push(ring(parts[mark], 3));
  else if (mark) for (const [k, n] of Object.entries(mark)) {
    const b = parts[k];
    out.push(ring(b, 3), step(n, b.x + b.w / 2, y + h + 16));
  }
  return svgDoc(Math.ceil(tx) + 20, h + (mark && typeof mark !== 'string' ? 64 : 40), [rect(10, y, Math.ceil(tx) - 4, h, { fill: COLOR.rowBg }), ...out.slice(1)], t.view_list);
}

FIGURES['finding-talks/01'] = (m, t) => searchForm(m, t, {
  label: { en: 'Settings for talk information search', ja: 'トーク情報の検索の設定' }, query: 'climate change',
  show: ['talkInfo'], set: { talkInfo: true }, steps: { query: 1, talkInfo: 2, search: 3 },
});
FIGURES['finding-talks/05'] = (m, t) => searchForm(m, t, {
  label: t.list_all_talks, show: ['talkButtons'], steps: { listAll: 1 },
});
FIGURES['finding-talks/07'] = (m, t) => resultRow(m, t, 'keywords');

const OI = 'obtaining-information-about-talks';
FIGURES[`${OI}/01`] = (m, t) => resultRow(m, t, 'id');
FIGURES[`${OI}/06`] = (m, t) => resultRow(m, t, 'text');
FIGURES[`${OI}/08`] = (m, t) => resultRow(m, t, { id: 1, position: 2, time: 3 });
FIGURES[`${OI}/12`] = (m, t) => resultRow(m, t, 'sentence', { sentence: 'This is really important.' });
FIGURES[`${OI}/09`] = (m, t) => searchForm(m, t, {
  label: t.use_expanded_segments, query: 'important', show: ['expanded'], set: { expanded: true }, steps: { expanded: null },
});
FIGURES[`${OI}/16`] = (m, t) => searchForm(m, t, {
  label: t.translation, query: 'important', show: ['translation'], set: { translation: 'Japanese' }, steps: { translation: 1 },
});

const PV = 'playing-video';
FIGURES[`${PV}/01`] = (m, t) => resultRow(m, t, 'play');
FIGURES[`${PV}/08`] = (m, t) => searchForm(m, t, {
  label: t.feeling_lucky, show: ['talkButtons'], steps: { lucky: null },
});
FIGURES[`${PV}/12`] = (m, t) => searchForm(m, t, {
  label: t.play_video_earlier, query: 'important', show: ['playOptions'], set: { earlier: true }, steps: { earlier: 1, search: 2 },
});
FIGURES[`${PV}/20`] = (m, t) => searchForm(m, t, {
  label: t.stop_automatically, query: 'important', show: ['playOptions'], set: { stop: true }, steps: { stop: 1, search: 2 },
});

FIGURES['using-tcse-for-language-learning-and-education/01'] = (m, t) => resultRow(m, t, 'link');
