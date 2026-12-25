# Changelog

Main changes to TCSE by version.

## v15

- **Display and search results** (v15.0.0) — Choose a light or dark theme and a display density. Set the text size to Standard or Large. Links, buttons and selected items use blue. The interface language is chosen from a menu. Wide screens show talk details and context beside results. Translation names follow the interface language.
- **New talks** (v15.0.0) — 288 talks are added. The corpus has 6,707 talks. 19 of the new talks have a Japanese translation.
- **New translations** (v15.0.0) — Translations in 31 languages are added to 1,216 talks.
- **Collocations** (v15.0.0) — Tables group matches by lemma and part of speech before applying thresholds. The network shows MI for one connection at a time and uses brighter, more distinct colors for parts of speech. A link from an inflected form keeps that form.
- **Talk ratings** (v15.0.0) — Speed and difficulty use only talks with valid measurements for each scale. Reading ease is labeled Flesch.
- **Corrected data** (v15.0.0) — Some translations are matched to different English lines. Sentence durations and speaking speed are recalculated. Noun chunks before punctuation are found, so searches such as `_ .` return more rows.
- **Rebuilt statistics** (v15.0.0) — Similar talks are compared over all words of both talks, so the lists differ from earlier versions. Construction counts equal the number of rows in the search they open. Counts and scores differ slightly from earlier versions.
- **Exports** (v15.0.0) — Advanced Search exports list every word of a matched noun chunk or named entity. Export again any earlier files that need them.
- **Video playback** (v15.0.0) — Playback starts at the correct position, the current caption is highlighted, and search results and exports show the correct start time.
- **Regular search and speaker profiles** (v15.0.0) — Regular English transcript searches match straight and curly apostrophes. Profiles are hidden when speakers share a name.
- **Contractions** (v15.0.0) — Advanced Search, N-gram and Constructions treat straight and curly apostrophes alike in contractions.
- **Token analysis** (v15.0.0) — Click a part of speech, tag, dependency or morphological feature to read what it means. Advanced Search accepts a feature with its value, as in `{#tense=past}`.
- **Named entity search** (v15.0.0) — A word after an entity type, as in `%PERSON said`, also matches after entities of two or more words.
- **Speed and busy periods** (v15.0.0) — Advanced searches for a sequence of words, N-grams and collocations of 3 or 4 words, and the list of constructions are faster. A message appears when the server is busy; wait a moment and search again.
- **Translations** (v15.0.0) — Empty translations are excluded from translation choices, searches and exports.
- **Corrected lemmas** (v15.0.2) — The lemmas of 13,802 words are corrected, such as the adjective *better* (*good*), *hoping* (*hope*), *taxes* (*tax*), *clothes*, and *mathematics*. Lemma searches, collocations, n-gram statistics, and construction counts change slightly. Run saved searches again if you need current counts.
- **Notice of the previous version** (v15.0.1) — A notice at the top of the search, collocation and construction pages links to version 14.0.0 until January 31, 2027. Close it with ×.
- **Previous version** (v15.0.0) — Version 14.0.0 stays available at [yohasebe.com/tcse14](https://yohasebe.com/tcse14/) until January 31, 2027. Export the results you need by then.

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
