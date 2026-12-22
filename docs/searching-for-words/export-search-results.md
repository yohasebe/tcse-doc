# Export search results

You can save the results of a search in transcripts as data files for analysis in a spreadsheet or a program.

## How to export

1. Run a search in transcripts (regular, advanced, or in translated text)
2. Click **TSV** or **JSON** above the results

![TSV and JSON buttons above the results](images/19.png)

The file contains the **page shown on the screen** (up to 200 results). To save other pages, move to them with the page numbers or the left and right arrows, and export again.

## Export formats

### TSV (ZIP download)

The **TSV** button downloads a ZIP archive containing two files:

- **data.tsv** — Tab-separated values file (UTF-8 with BOM for Excel compatibility). Each row is one search hit with all data fields as columns.
- **metadata.json** — Export metadata including the query, the total number of hits, the result order, and license information.

Use this format to open the results in a spreadsheet application such as Excel or Google Sheets.

### JSON (single file download)

The **JSON** button downloads one JSON file containing both the metadata and the data:

```json
{
  "metadata": { "export_format_version": 3, "query": "...", "total_hits": 1234, ... },
  "data": [ { "talk_id": 1, "match": "...", ... }, ... ]
}
```

Use this format to process the results with Python, R, or other programming languages.

## Metadata

The JSON `metadata` object and the ZIP's `metadata.json` include `export_format_version` (currently **3**) and four objects that say where the file came from:

| Object | Contents |
| :--- | :--- |
| `corpus` | `talks` (number of talks in the corpus), `updated_at` (when the corpus data last changed, UTC), `updating` (`true` while a data update is in progress) |
| `app_version` | The application version shown on the site |
| `conditions` | The search as it was executed: `text`, `advanced`, `search`, `if_talk`, `target`, `translation_language` (language code or `null`), `video_types` (names, not codes), `allow_en_only`, `randomize`, `seed` (the **random seed** × 100, e.g. `50.0` for 0.5), `offset`, `uilang` |
| `observation` | `total_hits` and its `count_unit` (`segment` or `sentence`), `returned_rows` and its `row_unit`, `page`, `page_size`, `evaluated_at` (UTC) |

`total_hits` is an observation, not a condition. It counts the same rows that are exported, so in advanced search a segment or sentence with several matches counts once. The `match`, `pos`, `lemma` and `dep` columns describe a row's first match.

### Older files

Files from earlier versions differ as follows. When you combine them with new exports, normalize these fields or export the results again.

- **`count_unit` is `match_start`** (older advanced search files): `total_hits` counts matches, not rows.
- **Version 2**: no `corpus`, `app_version`, `conditions` or `observation` objects.
- **No `export_format_version`**: the two `context_before_*` fields are reversed, as are the two `translation_context_before_*` fields, and `translation_lang` is an object in JSON and a Ruby hash representation in TSV.

## Data fields

Each exported hit includes:

| Field | Description |
| :--- | :--- |
| talk_id | Talk ID |
| talk_title | Title of the TED Talk |
| speaker | Speaker name |
| year | Year the talk was recorded, taken from its recording date. This is not the year the talk was published. |
| video_type | Talk type (e.g., "TED Stage Talk", "TEDx Talk", "TED-Ed Original") |
| talk_duration | Total talk duration in seconds |
| talk_url | URL to the talk on ted.com |
| segment_id | ID of the unit that matched: a segment ID when the search unit is the segment, a sentence ID (from a different table) when it is the sentence. `conditions.target` in the metadata says which. |
| match | The query for regular search. For regular English queries with apostrophes, the first match as written in the transcript. For advanced search, the lowercase words of the first match separated by spaces, including every word of a noun chunk or named entity and excluding words skipped by `*` |
| segment_text | Full segment text containing the match |
| segment_position | Position in talk (e.g., "42/187") |
| start_time | Segment start time in seconds |
| duration | Segment duration in seconds |
| context_before_1 | One segment before the match |
| context_before_2 | Two segments before the match |
| context_after_1 | One segment after the match |
| context_after_2 | Two segments after the match |

### Advanced search fields

For example, `I’m` in the transcript stays `I’m` in `segment_text` and appears as `i 'm` in `match`. The entries in each field use the same word order as `match`.

| Field | Description |
| :--- | :--- |
| pos | Part of speech of each word in `match`, separated by spaces |
| lemma | Lemma (base form) of each word in `match`, separated by spaces |
| dep | Dependency label of each word in `match`, separated by spaces |

### Translation fields

Selecting a translation language adds the following fields. If you include English-only talks, a missing or empty translation leaves the translation text and context fields blank. The language code still records your selection.

| Field | Description |
| :--- | :--- |
| translation_lang | Translation language code as a string (e.g., `"ja"`) |
| translation_segment | Translated text of the matching segment |
| translation_context_before_1 | Translation of one segment before |
| translation_context_before_2 | Translation of two segments before |
| translation_context_after_1 | Translation of one segment after |
| translation_context_after_2 | Translation of two segments after |

## Pages and file names

Each export contains one page of results, the same page you see. As long as the corpus has not changed, the same page gives the same data: in talk order with **Randomize Result Order** unchecked, or with the same **random seed** with it on. To collect all results for a query, export each page in turn.

File names contain the date, the time, and the page number, for example `tcse_export_20261211_153012_p3.zip`.

Besides the version 3 objects above, the metadata has these fields:

- `query`, `search_mode` (`regular`, `advanced`, or `translation`)
- `total_hits`, `exported_count` (results in this file, at most 200), `page`, `total_pages`
- `randomized`: whether the results are in random order
- `license` and `exported_at`

To run the same search again, use `conditions`. `app_version` and `corpus.updated_at` tell you whether the application or the corpus has changed since; if they have, the results can differ.

After an export, the buttons are disabled for 5 seconds. Pause over a button or move keyboard focus to it to see the remaining time at the bottom left of the screen.

## License

Exported data includes TED Talk transcripts used under the **Creative Commons BY-NC-ND 4.0** license. The metadata file includes a license notice. Exported data is intended for **research and educational purposes only**.
