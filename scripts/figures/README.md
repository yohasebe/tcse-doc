# Figures

Scripts that make the figures in `docs/*/images/`. Each figure is made in two versions: `X.svg` or `X.png` with the English interface, and `X.ja.svg` or `X.ja.png` with the Japanese interface, which the Japanese pages show in its place.

Run them from `scripts/` after `npm install`.

- `node figures/build.mjs [id ...]` draws the schematic SVG figures defined in `figures.mjs` (for example `searching-for-words/03`).
- `node figures/capture.mjs [id ...]` takes screenshots of a running TCSE (default `http://localhost:8080/tcse`, or set `TCSE_URL`). Each file in `fixtures/` describes one screenshot.

Screenshots of talks use invented speakers, titles, and text from the fixtures; names and titles are shown as gray blocks. Screenshots of n-gram statistics and of the construction list show the corpus data as it is.

`ui-text.json` is taken from TCSE. To refresh it without the two messages containing contact addresses, run this from `scripts/`, then rebuild the figures.

```sh
node -e 'const ui = require(process.argv[1]); for (const t of Object.values(ui)) { delete t.using_and_citing_text; delete t.biblio_message; } process.stdout.write(JSON.stringify(ui))' ../../tcse/public/js/ui_text.json > figures/ui-text.json
```
