# Search in transcripts

1. Type a word or phrase in the search box
2. Click **SEARCH**, or press Enter

![The search box](images/03.svg)

![Search results](images/04.png)

*Example data for illustration, not taken from the corpus.*

On narrow screens, open **Details** in a result row to see the full transcript, the talk keywords or the direct video URL. The URL is available only for talks with video.

Use Tab to enter the results, the arrow keys to move between controls, and Enter or Space to activate one. A tooltip appears when you point at an icon or move keyboard focus to it. Press Escape to dismiss it.

## What a search matches

A search looks for the text anywhere in the English transcripts and ignores case. It also matches inside longer words: `important` finds *importantly* as well. A match that is a whole word is shown in red; a match inside a longer word has a yellow background. The search text must be at least two characters long and cannot contain `_`. Matches are not highlighted when the search text contains `*` or characters other than letters and spaces.

To search by part of speech, lemma, or grammatical relation, use [advanced search](search-in-advanced-mode.md).

## Wildcard

In a regular search, `*` matches any sequence of characters, including spaces. `take * granted` finds *take it for granted*, *take that for granted*, and *taken for granted*.

## Segments

Transcripts are divided into **segments**. A segment is the text shown on one subtitle screen of the talk video. It usually holds one to three sentences and may end in the middle of a sentence.

When **Use Expanded Segments** is checked (the default), segment boundaries are moved to sentence breaks, so that each result contains at least one complete sentence. The total above the results shows which unit is counted.

## Pages

Results are shown 200 at a time. Use the page numbers above or below the results, or **Prev 200** and **Next 200**, to move between pages. The [KWIC view](kwic-concordance-view.md) shows the same results with the keyword aligned in the center.

## Result order

Results are shown in random order by default, so that the first page is not filled by the same few talks.

- **Randomize Result Order**: uncheck it to list results talk by talk, from the highest talk ID down, and in order of appearance within each talk.
- **random seed** slider (0 to 1): the same seed always produces the same order, so a list can be reproduced. Move the slider to get a different order.

Talks added to the corpus later appear among the existing results without changing the order of the existing results relative to each other.
