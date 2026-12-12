# Figures

Scripts that make the figures in `docs/*/images/`. Each figure is made in two versions: `X.svg` or `X.png` with the English interface, and `X.ja.svg` or `X.ja.png` with the Japanese interface, which the Japanese pages show in its place.

Run them from `scripts/` after `npm install`.

- `node figures/build.mjs [id ...]` draws the schematic SVG figures defined in `figures.mjs` (for example `searching-for-words/03`).
- `node figures/capture.mjs [id ...]` takes screenshots of a running TCSE (default `http://localhost:8080/tcse`, or set `TCSE_URL`). Each file in `fixtures/` describes one screenshot.

Screenshots of talks use invented speakers, titles, and text from the fixtures; names and titles are shown as gray blocks. Screenshots of n-gram statistics and of the construction list show the corpus data as it is.

`ui-text.json` is a copy of `public/js/ui_text.json` from TCSE. Copy it again when the interface text changes, then rebuild the figures.
