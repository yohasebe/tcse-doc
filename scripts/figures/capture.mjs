// Captures views of a running TCSE.
// Pages about talks use invented data: the page is the real interface, and its data
// requests are answered from a fixture, so no figure shows an actual talk. Pages of
// corpus statistics and the construction list (kind "page") are shown as they are.
//   TCSE_URL=http://localhost:8080/tcse node figures/capture.mjs [fixture name ...]
// Writes <section>/images/<name>.png (English UI) and <name>.ja.png (Japanese UI).
import fs from 'fs';
import path from 'path';
import { COLOR } from './svg.mjs';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';

const here = path.dirname(fileURLToPath(import.meta.url));
const DOCS = path.resolve(here, '../../docs');
const FIXTURES = path.join(here, 'fixtures');
const UI = JSON.parse(fs.readFileSync(path.join(here, 'ui-text.json'), 'utf8'));
const BASE = process.env.TCSE_URL || 'http://localhost:8080/tcse';
// Window width for the captures: about the width of a documentation page, so the
// figures are shown near the size of the interface rather than scaled down.
const WIDTH = 800;
const TYPES = [['TED Stage Talk', 'vtype1'], ['TED-Ed Original', 'vtype2'], ['TEDx Talk', 'vtype3']];
// The labels the server gives for the five levels of speed and readability.
const SPEED = ['very slow', 'slow', 'medium', 'fast', 'very fast'];
const EASE = ['very easy', 'easy', 'medium', 'difficult', 'very difficult'];
// A stand-in for a talk's poster: a speaker on a stage, drawn for these figures.
const POSTER = 'data:image/svg+xml,' + encodeURIComponent(fs.readFileSync(path.join(here, 'assets', 'poster.svg'), 'utf8'));
// Invented speakers, titles, and events are shown as gray blocks, so that no one
// takes them for real talks. The text inside only sets the width.
const PH = t => (t ? `<span class='doc-ph'>${t}</span>` : '');
// Titles are escaped by the interface. Mask them after it has rendered them.
const title = t => t ? `⟦${t}⟧` : '';
const PH_CSS = '.doc-ph,.doc-ph *{color:transparent!important;border-color:transparent!important}' +
  '.doc-ph *{background:transparent!important}.doc-ph{background:#d6dbe1;border-radius:3px;-webkit-box-decoration-break:clone;box-decoration-break:clone}' +
  '#to-top{display:none!important}';
// The interface writes "speaker: title"; between two blocks the colon is dropped.
const dropColons = page => page.evaluate(() => document.querySelectorAll('.doc-ph').forEach(e => {
  const n = e.nextSibling;
  if (n && n.nodeType === 3 && /^\s*:\s*$/.test(n.textContent) && n.nextSibling && n.nextSibling.classList && n.nextSibling.classList.contains('doc-ph')) n.textContent = ' ';
}));
// A tooltip left open by the last click would show up in the figure without a reason.
const dropTooltips = async page => {
  await page.mouse.move(0, 0);
  await page.evaluate(() => {
    if (!document.activeElement.matches('#modal-text')) document.activeElement.blur();
  });
};
const withHeading = fx => ({ ...fx, heading: `${PH(fx.speaker)} ${PH(fx.title)}`, tr_title: PH(fx.tr_title) });
const pad = n => String(n).padStart(2, '0');
const clock = s => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;

// [[word]] marks a token matched by an advanced query; the server sends it as a span.
const markup = s => ' ' + s.replace(/\[\[(.+?)\]\]/g, "<span class='adv-match adv-first'>$1</span>");

// Invented talks for talk searches, the talk list, and the keyword panel.
function talkRows(fx) {
  return fx.talks_data.map((t, i) => {
    const [type, tag] = TYPES[i % 3];
    const total = 420 + (i * 97) % 900;
    return {
      talk_id: String(900101 + i * 37), en_title: title(t.title), en_speaker: title(t.speaker), en_desc: t.desc || '',
      keywords: t.keywords || '', tr_title: title(t.tr_title), tr_desc: t.tr_desc || '',
      num_elements: String(1500 + i * 113), num_segments: String(180 + i * 11), num_sentences: String(120 + i * 7),
      duration: String(total * 1000), total_sec: String(total), length: clock(total),
      wpm: String(150 + (i * 13) % 40), flesch_kincaid: String(55 + (i * 7) % 25),
      scale_wpm: SPEED[i % 5], scale_flesch_kincaid: EASE[(i * 2) % 5],
      speed: String(1 + i % 5), difficulty: String(1 + (i * 2) % 5),
      video_type: type, video_tag: tag, hls_url: 'https://example.invalid/manifest.m3u8',
      dcount: String(fx.total), index: String(i + 1),
    };
  });
}

function keywordPanel(fx) {
  const k = fx.keywords_panel;
  return {
    title: `${title(k.speaker)} ${title(k.title)}`,
    kwords: k.words.map((w, i) => ({ lemma: w, pos: 'noun', wf_in_talk: 20 - Math.floor(i / 3), tfidf: 16000 - i * 400 })),
    similar_talks: k.similar.map((t, i) => ({
      id: String(900501 + i * 41), speaker: title(t.speaker), title: title(t.title), duration: String(600000 + i * 45000),
      slug: 'example', hls_url: 'https://example.invalid/manifest.m3u8', poster: '', csim: String(Math.round((0.5812 - i * 0.0317) * 10000) / 10000),
    })),
  };
}

function talkInfo(fx) {
  const k = fx.talk_info;
  return {
    talk_id: '900101', en_speaker: title(k.speaker), en_title: title(k.title), en_desc: k.desc, tr_title: title(k.tr_title), tr_desc: k.tr_desc || '',
    recorded_on: '2021-05-14', date: 'May 14, 2021', event: PH(k.event), slug: 'example',
    num_elements: '2412', num_segments: '231', num_sentences: '148', duration: '738000', total_sec: '738', length: '12:18',
    wpm: '168.2', scale_wpm: 'medium', speed: '3', flesch_kincaid: '64.3', scale_flesch_kincaid: 'easy', difficulty: '2',
    cefr_profile: { A1: { tokens: 1402, types: 318 }, A2: { tokens: 196, types: 104 }, B1: { tokens: 141, types: 92 },
      B2: { tokens: 88, types: 51 }, C1: { tokens: 34, types: 22 }, C2: { tokens: 6, types: 5 }, NA: { tokens: 545, types: 96 },
      total_tokens: 2412, total_types: 688 },
    syntax_profile: { avg_nchunk_len: 1.8, num_nchunks: 590, num_sentences: 148, passive_rate: 0.088, relcl_rate: 0.172, subord_rate: 0.466 },
    video_type: 'TED Stage Talk', video_tag: 'vtype1', hls_url: 'https://example.invalid/manifest.m3u8', poster: POSTER,
    lang_code: fx.lang ? fx.lang.code : 'en', sp_country: '', sp_birth: '', sp_sex: '', sp_occupation: '', sp_description: '', sp_desc: '',
  };
}

function response(fx) {
  if (fx.kind === 'talks') {
    return { total: fx.total, offset: 0, targets: talkRows(fx), flag: true, check: 't',
      message: 'Search completed successfully', lang: fx.lang || { code: '', name: '' } };
  }
  if (fx.kind === 'list') {
    return { total: fx.total, offset: 0, targets: talkRows(fx), flag: true, lang: fx.lang || { code: '', name: '' } };
  }
  const targets = fx.rows.map((r, i) => {
    const num = 60 + (i * 37) % 140, order = 1 + (i * 53) % num;
    const total = 420 + (i * 97) % 900, start = Math.round(total * order / num);
    const [type, tag] = TYPES[i % 3];
    return {
      talk_id: 900101 + i * 37, id: 990001 + i, s_order: order, num_targets: num,
      en: markup(r.en), tr: r.tr || '', prev_en: r.prev || '', next_en: r.next || '',
      start_sec: start, end_sec: start + 3, total_sec: total,
      start_time: start * 1000, total_time: total * 1000, content_start: 0, duration: 3000,
      start_digits: clock(start), total_digits: clock(total),
      video_type: type, video_tag: tag, index: i + 1, dcount: fx.total, tcount: fx.talks,
      hls_url: 'https://example.invalid/manifest.m3u8',
    };
  });
  return {
    total: fx.total, offset: 0, targets, flag: true, check: 't', num_talks: fx.talks,
    message: 'Search completed successfully',
    lang: fx.lang || { code: '', name: '' },
  };
}

// Narrows a capture of rows to the part that holds something: the rows span the
// whole window, and most of their right side is empty.
async function trimRight(page, clip, margin = 16) {
  const right = await page.evaluate(c => {
    const sx = window.scrollX, sy = window.scrollY;
    const inside = r => r.width > 0 && r.height > 0 && r.bottom + sy > c.y && r.top + sy < c.y + c.height && r.left + sx < c.x + c.width;
    let max = 0;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    while (walker.nextNode()) {
      const n = walker.currentNode;
      if (!n.textContent.trim()) continue;
      range.selectNodeContents(n);
      for (const r of range.getClientRects()) if (inside(r)) max = Math.max(max, r.right + sx);
    }
    for (const e of document.querySelectorAll('img, svg, canvas, video, input, select, textarea, button, [style*="outline"], body > div[style*="z-index: 100000"]')) {
      const r = e.getBoundingClientRect();
      if (inside(r)) max = Math.max(max, r.right + sx);
    }
    return max;
  }, clip);
  const width = Math.min(clip.width, Math.ceil(right + margin - clip.x));
  return width > 0 && width < clip.width * 0.9 ? { ...clip, width } : clip;
}

async function dialogClip(page) {
  // Include all of the scrollable content in the still image.
  await page.addStyleTag({ content: '.tcse-dialog::backdrop{background:white}.tcse-dialog-body{max-height:none}' });
  return page.$eval('dialog.tcse-dialog[open]', dialog => {
    const b = dialog.getBoundingClientRect();
    const m = 12;
    return { x: b.left - m, y: b.top + window.scrollY - m, width: b.width + 2 * m, height: b.height + 2 * m };
  });
}

async function drawRings(page, selectors) {
  // Rings are drawn as separate boxes, so the element's own styles cannot tint them.
  await page.evaluate(({ ring, color }) => {
    for (const sel of ring) {
      const r = document.querySelector(sel).getBoundingClientRect();
      const pad = Math.min(5, r.top + window.scrollY);
      const d = document.createElement('div');
      Object.assign(d.style, { position: 'absolute', left: `${r.left + window.scrollX - pad}px`, top: `${r.top + window.scrollY - pad}px`,
        width: `${r.width + 2 * pad}px`, height: `${r.height + 2 * pad}px`, border: `3px solid ${color}`, borderRadius: '7px',
        boxSizing: 'border-box', zIndex: 100000, pointerEvents: 'none' });
      document.body.appendChild(d);
    }
  }, { ring: selectors, color: COLOR.ring });
}

async function lightPage(browser) {
  const page = await browser.newPage();
  await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
  return page;
}

async function capture(browser, name, fx, ui) {
  const page = await lightPage(browser);
  await page.setViewport({ width: fx.talk_info || fx.keywords_panel || fx.modal || fx.lang || fx.view ? 1100 : WIDTH, height: fx.talk_info ? 2000 : 1400, deviceScaleFactor: 2 });
  const answers = { [fx.kind === 'list' ? '/list' : '/execute']: JSON.stringify(response(fx)) };
  if (fx.keywords_panel) answers['/get_keywords'] = JSON.stringify(keywordPanel(fx));
  if (fx.talk_info) answers['/get_talk_info'] = JSON.stringify(talkInfo(fx));
  await page.setRequestInterception(true);
  page.on('request', req => {
    const hit = req.method() === 'POST' && Object.keys(answers).find(p => req.url().endsWith(p));
    if (hit) req.respond({ status: 200, contentType: 'application/json', body: answers[hit] });
    else if (req.method() === 'POST') req.abort();
    else req.continue();
  });
  await page.goto(`${BASE}/${ui}`, { waitUntil: 'networkidle2' });
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* none saved */ } });
  await page.reload({ waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: PH_CSS });

  const f = fx.form || {};
  await page.select('#trans_selector', f.translation || '0');
  if (f.target === 'tr') await page.click('#lang_tr');
  const setBox = async (sel, on) => {
    if (on === undefined) return;
    if (await page.$eval(sel, el => el.checked) !== on) await page.click(sel);
  };
  await setBox('#if_advanced', f.advanced);
  await setBox('#allow_en_only', f.enOnly);
  await setBox('#if_talk', f.talkInfo);
  await setBox('#expanded', f.expanded);
  if (fx.kind === 'list') {
    await page.click('#list_all');
  } else {
    await page.type('#text', fx.query);
    await page.click('#execute');
  }
  await page.waitForSelector('#response_table tr');
  if (fx.view === 'kwic') {
    await page.click('#kwic_toggle');
    await page.waitForSelector('#response_table.kwic-mode');
  }
  await new Promise(r => setTimeout(r, 800));
  await page.evaluate(() => window.scrollTo(0, 0));

  const maskTitles = () => page.evaluate(() => {
    for (const el of document.querySelectorAll('#response_table, dialog[open]')) {
      for (const item of el.querySelectorAll('td, h4, p')) {
        if (item.textContent.includes('⟦')) item.innerHTML = item.innerHTML.replace(/⟦(.*?)⟧/gs, '<span class="doc-ph">$1</span>');
      }
    }
  });
  let clip;
  if (fx.modal === 'url') {
    // The URL box of the clip icon; the local address is shown as the public one.
    // The row shown in the schematic figure of the clip icon (talk 900175)
    await page.click("#response_table .talk_copy[talk_id='900175']");
    await page.waitForSelector('dialog[open] #modal-text', { visible: true });
    await new Promise(r => setTimeout(r, 800));
    await page.evaluate(() => {
      const t = document.querySelector('#modal-text');
      t.value = t.value.replace(/^https?:\/\/[^/]+\/tcse/, 'https://yohasebe.com/tcse');
      if (!t.value.startsWith('https://yohasebe.com/tcse/v/900175/')) throw new Error('Unexpected video URL');
      t.focus();
      t.select();
    });
    clip = await dialogClip(page);
  } else if (fx.clip === 'controls') {
    // The buttons above the results, with a ring around the ones the text is about.
    await drawRings(page, [fx.ring]);
    clip = await page.evaluate(() => {
      const b = document.querySelector('.tcse-result-toolbar').getBoundingClientRect();
      return { x: b.left, y: b.top + window.scrollY, width: b.width, height: b.height };
    });
  } else if (fx.talk_info || fx.keywords_panel) {
    await page.click(fx.talk_info ? '#response_table .talk_id' : '#response_table .talk_kw');
    await page.waitForSelector(fx.talk_info ? '#modal_info_panel .tcse-talk-info-table' : '#modal_info_panel .wcloud', { visible: true });
    await new Promise(r => setTimeout(r, 800));
    await maskTitles();
    // Capture the panel on white, with a margin, so its rounded corners show cleanly.
    clip = await dialogClip(page);
  } else {
    await maskTitles();
    clip = await page.evaluate(n => {
      const top = document.querySelector('#result-container').getBoundingClientRect();
      const rows = [...document.querySelectorAll('#response_table tr')].filter(r => r.offsetHeight > 0 && r.querySelector('td'));
      const last = rows[Math.min(n, rows.length) - 1].getBoundingClientRect();
      return { x: top.left, y: top.top + window.scrollY, width: top.width, height: last.bottom - top.top };
    }, fx.rowsShown || 8);
    clip = await trimRight(page, clip);
  }
  const file = path.join(DOCS, fx.section, 'images', ui === 'en' ? `${name}.png` : `${name}.ja.png`);
  await dropColons(page);
  await dropTooltips(page);
  await page.screenshot({ path: file, clip });
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* none saved */ } });
  await page.close();
  console.log(path.relative(DOCS, file));
}

// The full-transcript page (opened from the transcript icon of a result row) is
// rendered by the server, so a real page is loaded and every piece of talk text
// in it is replaced before the capture.
// In rows, [[word]] is a keyword and {{word}} a discourse marker.
const TRANSCRIPT_URL = '/p/2559/310140/8/t/segment';
async function captureTranscript(browser, name, fx, ui) {
  const page = await lightPage(browser);
  await page.setViewport({ width: WIDTH, height: 1400, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/${ui}`, { waitUntil: 'networkidle2' });
  await page.goto(`${BASE}${TRANSCRIPT_URL}/${fx.lang_id || 0}`, { waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: PH_CSS });
  await page.evaluate(fx => {
    const tag = s => s.replace(/\[\[(.+?)\]\]/g, "<span class='kw'>$1</span>").replace(/\{\{(.+?)\}\}/g, "<span class='dsmk-connec'>$1</span>");
    const box = document.querySelector('.tcse-synopsis-box');
    box.querySelector('h4').innerHTML = fx.heading;
    const ps = [...document.querySelectorAll('.tcse-synopsis-box p, .tcse-video-info p')];
    const tr = !!fx.lang_id;
    ps.forEach(p => {
      const t = p.matches('.tcse-synopsis-box p') ? (tr ? fx.tr_title : '') : (p.className ? (tr ? fx.tr_desc : '') : fx.desc);
      if (t) p.innerHTML = t; else p.remove();
    });
    // Each entry is a copy of one the server rendered; only its text and the current mark change.
    const list = document.querySelector('.tcse-transcript');
    const model = list.querySelector('.tcse-transcript__seg:not(.is-current)');
    list.replaceChildren(...fx.rows.map((r, i) => {
      const hit = i + 1 === fx.matched;
      const li = model.cloneNode(true);
      li.classList.toggle('is-current', hit);
      if (hit) li.id = 'seg'; else li.removeAttribute('id');
      li.querySelector('.tcse-transcript__num').textContent = i + 1;
      li.querySelector('.tcse-transcript__time').textContent = r.time;
      li.querySelector('.tcse-transcript__en').innerHTML = tag(r.en);
      const trLine = li.querySelector('.tcse-transcript__tr');
      if (trLine && tr && r.tr) trLine.innerHTML = r.tr; else if (trLine) trLine.remove();
      return li;
    }));
    // The page's own checkbox handlers hold the original spans, so the state is set here.
    document.querySelector('#kwcheckbox').checked = !!fx.keywords;
    document.querySelector('#dmcheckbox').checked = !!fx.markers;
    if (!fx.keywords) document.querySelectorAll('.kw').forEach(e => e.classList.add('kw-shadow'));
    if (!fx.markers) document.querySelectorAll("span[class^='dsmk-']").forEach(e => e.classList.add('dsmk-shadow'));
    window.scrollTo(0, 0);
  }, withHeading(fx));
  await new Promise(r => setTimeout(r, 500));
  let clip = await page.evaluate((from, n) => {
    const top = document.querySelector(from).getBoundingClientRect();
    const segs = document.querySelectorAll('.tcse-transcript__seg');
    const last = segs[Math.min(n, segs.length) - 1].getBoundingClientRect();
    const list = document.querySelector('.tcse-transcript').getBoundingClientRect();
    return { x: list.left - 8, y: top.top + window.scrollY - 8, width: list.width + 16, height: last.bottom - top.top + 8 };
  }, fx.from || '.tcse-synopsis-box', fx.rowsShown || 12);
  clip = await trimRight(page, clip);
  const file = path.join(DOCS, fx.section, 'images', ui === 'en' ? `${name}.png` : `${name}.ja.png`);
  await dropColons(page);
  await dropTooltips(page);
  await page.screenshot({ path: file, clip });
  await page.close();
  console.log(path.relative(DOCS, file));
}

const SEGMENT_URL = '/t/463/759927/88/segment';
async function captureSegment(browser, name, fx, ui) {
  const page = await lightPage(browser);
  await page.setViewport({ width: WIDTH, height: 710, deviceScaleFactor: 2 });
  await page.goto(`${BASE}/${ui}`, { waitUntil: 'networkidle2' });
  await page.goto(`${BASE}${SEGMENT_URL}/${fx.lang_id || 0}/f/f`, { waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: PH_CSS });
  const clip = await page.evaluate(fx => {
    const main = document.querySelector('.tcse-syntax');
    main.querySelector('h1').innerHTML = fx.heading;
    main.querySelector('h1 + p')?.remove();
    const sentence = main.querySelector('.syntax-sentence');
    const body = main.querySelector('#target_table tbody');
    const template = body.rows[0];
    sentence.replaceChildren();
    body.replaceChildren();
    main.querySelector('.syntax-key .syntax-entity')?.remove();
    main.querySelector('.syntax-overview > .syntax-translation a').textContent = fx.translation;
    main.querySelector('details summary').textContent = main.querySelector('summary').textContent.replace(/\d+/, '3');
    main.querySelectorAll('details .syntax-translation').forEach(el => el.remove());
    const heading = main.querySelector('.syntax-analysis h2');
    heading.textContent = heading.textContent.replace(/\d+/, fx.tokens.length);
    let parent = sentence;
    fx.tokens.forEach(([word, ...fields], i) => {
      const n = i + 1;
      if (i && word !== '.') parent.append(' ');
      if (fx.chunks.some(([start]) => start === n)) {
        parent = document.createElement('span');
        parent.className = 'syntax-chunk';
        sentence.append(parent);
      }
      const button = document.createElement('button');
      button.textContent = word;
      parent.append(button);
      if (fx.chunks.some(([, end]) => end === n)) parent = sentence;
      const row = template.cloneNode(true);
      [n, word.toLowerCase(), ...fields].forEach((value, j) => {
        const cell = row.cells[j];
        cell.replaceChildren();
        if (j && j <= 6 && value !== '—' && !(j === 2 && value === '.')) {
          const el = document.createElement(j === 2 ? 'a' : 'button');
          if (j > 2) el.className = 'syntax-label';
          el.textContent = value;
          cell.append(el);
        } else cell.textContent = value;
      });
      if (n === 2) {
        row.classList.add('is-marked');
        button.classList.add('is-marked');
      }
      body.append(row);
    });
    const box = main.getBoundingClientRect();
    return { x: box.left, y: box.top + window.scrollY, width: box.width, height: box.height };
  }, withHeading(fx));
  const file = path.join(DOCS, fx.section, 'images', ui === 'en' ? `${name}.png` : `${name}.ja.png`);
  await dropColons(page);
  await dropTooltips(page);
  await page.screenshot({ path: file, clip });
  await page.close();
  console.log(path.relative(DOCS, file));
}

// The video page: a real page whose video is replaced by the poster drawing and
// whose talk text is replaced by the fixture. Media requests are not sent.
// fx.video: {mode: 'normal'|'full', font: 's'|'m'|'l', current: row number,
//            overlay: true to show the paused-video text, clip: 'page'|'video'|'controller'|'rows'}
async function captureVideo(browser, name, fx, ui) {
  const v = fx.video;
  const page = await lightPage(browser);
  // Fullscreen fills the window: give it the shape of the video and the controller.
  const vw = v.width || WIDTH;
  await page.setViewport({ width: vw, height: v.height || (v.mode === 'full' ? Math.round(vw * 9 / 16) + 42 : 900), deviceScaleFactor: 2 });
  await page.goto(`${BASE}/${ui}`, { waitUntil: 'networkidle2' });
  await page.setRequestInterception(true);
  page.on('request', r => (/ted\.com|tedcdn|\.m3u8|\.ts(\?|$)/.test(r.url()) ? r.abort() : r.continue()));
  await page.goto(`${BASE}/v/2559/segment/8/${fx.lang_id || 0}/f/f/14/100`, { waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: PH_CSS + '#whirl-ctrl,#timeout_alert{display:none!important}#ted_video{background:#000}' });
  await page.evaluate((fx, poster, scale) => {
    const vid = document.querySelector('#ted_video');
    vid.removeAttribute('src');
    vid.setAttribute('poster', poster);
    vid.load();
    document.querySelector('#play_pause').disabled = false;
    const info = document.querySelector('.video_info');
    info.querySelector('h4').innerHTML = fx.heading;
    const trt = info.querySelector('h4 + div');
    if (trt) { if (fx.lang_id) trt.innerHTML = fx.tr_title; else trt.remove(); }
    const cells = [...info.querySelectorAll('.info_table td')];
    const vals = ['May 14, 2021', fx.event_ph, '12:18', 'TED Stage Talk',
      '168.2', `3 / 5 <small class="tcse-muted">(${scale.medium})</small>`,
      `2 / 5 <small class="tcse-muted">(${scale.easy})</small>`, '64.3', fx.speaker_ph];
    cells.forEach((td, i) => { if (i < vals.length) td.innerHTML = vals[i]; else td.closest('tr').remove(); });
    info.querySelector(':scope > p:not([class]):has(b) + p').textContent = fx.desc;
    const translated = info.querySelector(':scope > p[class^="lcode_"]');
    if (translated) {
      if (fx.lang_id) translated.textContent = fx.tr_desc;
      else translated.remove();
    }
    const tr = !!fx.lang_id;
    const lcode = (document.querySelector('td.sec_tr') || {}).className || 'sec_tr lcode_en';
    document.querySelector('#fulltext_table tbody').innerHTML = fx.rows.map((r, i) => {
      const [m, s2] = r.time.split(':').map(Number);
      // Row 8 is the searched segment of the page URL, which the server marks as matched
      return `<tr id='${i + 1}' class='segline p_init${i + 1 === 8 ? ' matched' : ''}${i + 1 === fx.video.current ? ' highlighted curr' : ''}'>` +
        `<td class='seq'>${i + 1}</td><td class='cog'>${TCSE.icon('clock')}</td><td class='time'>${r.time}</td>` +
        `<td class='sec' millisec='${(m * 60 + s2) * 1000}'><span class='en'><strong>${r.en.replace(/\[\[|\]\]|\{\{|\}\}/g, '')}</strong></span><br /></td>` +
        `<td class='${lcode}'><span class='tr'>${tr ? r.tr : ''}</span></td></tr>`;
    }).join('');
  }, { ...withHeading(fx), event_ph: PH(fx.event), speaker_ph: PH(fx.speaker) }, POSTER, UI[ui].ui_scale_words);
  await page.evaluate(({ ringColor, ...v }) => {
    // Script-level variables of the page, so they are set by name.
    duration = 738; // eslint-disable-line no-undef
    inStudy = !!v.study; // eslint-disable-line no-undef
    ({ s: text_small, m: text_medium, l: text_large })[v.font || 's']();
    if (v.mode === 'full') enable_fullscreen();
    if (v.overlay) showOverlay();
    // A red ring around the controls the text talks about.
    for (const sel of v.ring || []) {
      const el = document.querySelector(sel);
      el.style.outline = '3px solid ' + ringColor;
      el.style.outlineOffset = v.clip === 'controller' ? '-3px' : '2px';
      el.style.position = 'relative';
      el.style.zIndex = '1';
      el.style.borderRadius = '4px';
    }
    if (v.mode === 'full') document.querySelector('#videobox').scrollIntoView();
    // As during playback, bring the current segment into view below the video.
    const cur = document.querySelector('tr.segline.highlighted');
    if (cur && v.mode !== 'full' && v.scroll !== false) {
      const vb = document.querySelector('#videobox').getBoundingClientRect();
      window.scrollTo(0, cur.getBoundingClientRect().top + window.scrollY - vb.height - 120);
    }
  }, { ...v, ringColor: COLOR.ring });
  await new Promise(r => setTimeout(r, 800));
  let clip = await page.evaluate(v => {
    const box = sel => document.querySelector(sel).getBoundingClientRect();
    let b;
    if (v.clip === 'video') b = box('#videobox');
    else if (v.clip === 'controller') b = box('#vctrl');
    else if (v.clip === 'rows') {
      const rows = document.querySelectorAll('#fulltext_table tbody tr');
      const a = rows[(v.from || 1) - 1].getBoundingClientRect(), z = rows[Math.min(v.to || 8, rows.length) - 1].getBoundingClientRect();
      b = { left: a.left, top: a.top, width: a.width, bottom: z.bottom };
      b.height = b.bottom - b.top;
    } else {
      const video = box('#videobox');
      const ctrl = box('#vctrl');
      if (v.mode === 'full') return { x: 0, y: video.top + window.scrollY, width: window.innerWidth, height: ctrl.bottom - video.top };
      const rows = [...document.querySelectorAll('tr.segline')];
      const first = rows.find(row => row.getBoundingClientRect().bottom > ctrl.bottom + 1);
      window.scrollBy(0, first.getBoundingClientRect().top - ctrl.bottom);
      const last = rows.filter(row => row.getBoundingClientRect().bottom <= window.innerHeight).pop();
      return { x: 0, y: window.scrollY, width: window.innerWidth, height: last.getBoundingClientRect().bottom };
    }
    // The controller bar is its own frame; a margin would show the page around it.
    const pad = v.clip === 'controller' ? 0 : 4;
    return { x: Math.max(0, b.left - pad), y: b.top + window.scrollY - pad, width: b.width + pad * 2, height: b.height + pad * 2 };
  }, v);
  if (v.clip === 'rows') clip = await trimRight(page, clip);
  const file = path.join(DOCS, fx.section, 'images', ui === 'en' ? `${name}.png` : `${name}.ja.png`);
  await dropColons(page);
  await dropTooltips(page);
  await page.screenshot({ path: file, clip });
  await page.close();
  console.log(path.relative(DOCS, file));
}

// A page shown with corpus data as it is (n-gram statistics, the construction list):
// these show the language, not a particular talk, so nothing is replaced.
// fx.page: {path, query, steps: [{click}|{wait}|{sleep}|{hover}|{eval}], clip: selector,
//           height: max clip height, ring: [selectors], width}
async function capturePage(browser, name, fx, ui) {
  const g = fx.page;
  const page = await lightPage(browser);
  await page.setViewport({ width: g.width || WIDTH, height: 1600, deviceScaleFactor: 2 });
  await page.goto(`${BASE}${g.path}/${ui}`, { waitUntil: 'networkidle2' });
  await page.evaluate(() => { try { localStorage.clear(); } catch (e) { /* none saved */ } });
  await page.reload({ waitUntil: 'networkidle2' });
  await page.addStyleTag({ content: PH_CSS });
  if (g.query !== undefined) {
    await page.type('#text', g.query);
    await page.click('#execute');
  }
  for (const st of g.steps || []) {
    if (st.wait) await page.waitForSelector(st.wait, { visible: true, timeout: 60000 });
    if (st.click) await page.click(st.click);
    if (st.hover) await page.hover(st.hover);
    if (st.eval) await page.evaluate(st.eval);
    await new Promise(r => setTimeout(r, st.sleep || 500));
  }
  if (g.ring) await drawRings(page, g.ring);
  const clip = await page.evaluate(g => {
    // clip may list several elements; the capture covers all of them.
    const rs = [].concat(g.clip).map(sel => document.querySelector(sel).getBoundingClientRect());
    const left = Math.min(...rs.map(r => r.left)), top = Math.min(...rs.map(r => r.top));
    const b = { left, top, width: Math.max(...rs.map(r => r.right)) - left, height: Math.max(...rs.map(r => r.bottom)) - top };
    const m = g.margin ?? 8;
    const bottom = b.top + (g.height || b.height);
    const rows = [...document.querySelectorAll('#result-container tbody tr, .const-item')]
      .map(row => row.getBoundingClientRect()).filter(r => r.height && r.bottom <= bottom);
    const end = g.height && b.height > g.height && rows.length
      ? Math.max(...rows.map(r => r.bottom)) : b.top + b.height + m;
    return { x: Math.max(0, b.left - m), y: b.top + window.scrollY - m, width: b.width + 2 * m, height: end - b.top + m };
  }, g);
  const file = path.join(DOCS, fx.section, 'images', ui === 'en' ? `${name}.png` : `${name}.ja.png`);
  await page.screenshot({ path: file, clip, captureBeyondViewport: true });
  await page.close();
  console.log(path.relative(DOCS, file));
}

const only = process.argv.slice(2);
const browser = await puppeteer.launch({ headless: 'new' });
for (const file of fs.readdirSync(FIXTURES).filter(f => f.endsWith('.json')).sort()) {
  const fx = JSON.parse(fs.readFileSync(path.join(FIXTURES, file), 'utf8'));
  const name = fx.image;
  if (only.length && !only.includes(`${fx.section}/${name}`)) continue;
  for (const ui of ['en', 'ja']) await ({ transcript: captureTranscript, segment: captureSegment, video: captureVideo, page: capturePage }[fx.kind] || capture)(browser, name, fx, ui);
}
await browser.close();
