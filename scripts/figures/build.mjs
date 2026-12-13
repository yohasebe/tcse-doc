// Builds the schematic SVG figures of the documentation.
//   node figures/build.mjs            all figures
//   node figures/build.mjs <id> ...   only these (e.g. searching-for-words/03)
// Writes <section>/images/<name>.svg (English UI) and <name>.ja.svg (Japanese UI).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';
import { makeMeasurer } from './svg.mjs';
import { FIGURES } from './figures.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const DOCS = path.resolve(here, '../../docs');
const UI = JSON.parse(fs.readFileSync(path.join(here, 'ui-text.json'), 'utf8'));

const only = process.argv.slice(2);
const browser = await puppeteer.launch({ headless: 'new' });
const page = await browser.newPage();
const measure = await makeMeasurer(page);

// Facts read from the running TCSE page, for figures that show them.
const BASE = process.env.TCSE_URL || 'http://localhost:8080/tcse';
const live = await browser.newPage();
await live.goto(`${BASE}/en`, { waitUntil: 'networkidle2' });
const ctx = {
  videoTypes: await live.$$eval('#vd_type_table tr', rows => rows.map(tr => {
    const label = tr.querySelector('span.tcse-badge');
    const box = tr.querySelector('input[name="vd_type_checkboxes"]');
    if (!label || !box) return null;
    return { name: label.textContent.trim(), count: Number(box.dataset.count),
             color: getComputedStyle(label).backgroundColor };
  }).filter(Boolean)),
};
await live.close();
if (!ctx.videoTypes.length) throw new Error(`No video types found at ${BASE}/en; is TCSE running?`);

for (const [id, make] of Object.entries(FIGURES)) {
  if (only.length && !only.includes(id)) continue;
  const [section, name] = id.split('/');
  for (const lang of ['en', 'ja']) {
    const svg = await make(measure, { ...UI[lang], lang }, ctx);
    const file = path.join(DOCS, section, 'images', lang === 'en' ? `${name}.svg` : `${name}.ja.svg`);
    fs.writeFileSync(file, svg);
    console.log(path.relative(DOCS, file));
  }
}
await browser.close();
