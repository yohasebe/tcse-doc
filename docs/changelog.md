# Changelog

Main changes to TCSE by version.

## v14

- **New interface** (v14.0.0) — TCSE runs without Bootstrap. Analysis has two levels of tabs, word links in N-gram and collocation tables, and a resizable network graph with a list of connections. Controls and dialogs work with the keyboard, and the video player lists its shortcuts.

## v13

- **Narrow screens** (v13.10.0) — pages no longer scroll sideways; N-gram and collocation tables scroll on their own. List text is shown at normal weight, and secondary text is darker.
- **Full transcript view** (v13.9.2) — redesigned; the translation line appears only when there is one. Help links open the documentation in the language of the interface.
- **Interface text** (v13.9.1) — the remaining English text is translated. One-word slots in advanced search no longer match punctuation.
- **Saved settings** (v13.9.0) — the settings panel and the list or KWIC view are kept in the browser. **Reset to defaults** clears them.
- **Row counts in advanced search** (v13.8.0) — totals count segments or sentences instead of matches. Totals are smaller than before.
- **Faster searches** (v13.7.0–v13.7.1) — the random order now depends on the seed and the result ID, so a given seed shows different rows than in earlier versions.
- **Literal `%` and `_`** (v13.6.3) — `%` and `_` in a search are matched as characters. `*` is the wildcard.
- **Order of tied collocations** (v13.6.2) — rows that tie on the selected measure are ordered by frequency, then alphabetically.
- **Chunk-head lemma alternatives** (v13.6.0) — `_{[part|role]}` matches chunks headed by either lemma.
- **Chunk-head lemma condition** (v13.5.0) — `_{[life]}` matches chunks headed by the lemma *life*.
- **Lemma echo** (v13.3.0–v13.4.0) — `:N` binds a lemma and `=N` refers to it, as in `{noun:1} [after] _{=1}`.
- **Named entity types in chunk conditions** (v13.2.0) — `_{%PERSON}`, `_{%PERSON|%ORG}`.
- **Noun-chunk conditions** (v13.1.0) — `_{COND}` constrains a chunk by its head token, as in `[give] _{pron} _`.

See [Advanced search query syntax](searching-for-words/advanced-search-query-syntax.md) for the query syntax.

## v11–v12

- **Interface languages** — English, Japanese, Chinese, and Korean.
- **No reset button** — enter a query and press **SEARCH** to start a new search.
- **KWIC view** — switch between the list and KWIC views.
- **Named entity search** — `%PERSON`, `%ORG`, `%GPE`, `%DATE` and other types in Advanced Search.
- **Collocation analysis** — MI, t-score, and DP, grouped by lemma.
- **Collocation network** — a graph of the collocates of a word.
- **Export** — search results as TSV (ZIP) or JSON.
- **Named entities in n-grams** — entities counted as `%TYPE`, as in `%PERSON said`.
- **Network zoom** — a slider from 50% to 200%.
- **Text highlight** — off by default.
- **Construction categories** — Phrasal Verb, Idiom, Grammatical, Collocation, Discourse, and NER Pattern, with a filter.
- **Constructions** — 1,167 patterns.
- **Talks** — 6,419 TED Talks.
