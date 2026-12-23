# Search in transcripts

1. Type a word or phrase in the search box
2. Click **SEARCH**, or press Enter

![The search box](images/03.svg)

The search box widens as you type a long query and shrinks as you delete text. On narrow screens it uses the full available width.

![Search results](images/04.png)

*Example data for illustration, not taken from the corpus.*

On narrow screens, open **Details** in a result row to see the full transcript, the talk keywords or the direct video URL. The URL is available only for talks with video.

Use Tab to enter the results, the arrow keys to move between controls, and Enter or Space to activate one. Pause over an icon for about 0.4 seconds to see its description at the bottom left of the screen. With keyboard focus, the description appears immediately. Press Escape to dismiss it.

## What a search matches

A search looks for the text anywhere in the English transcripts and ignores case. Straight and curly apostrophes match each other. For example, `don't` and `don’t` find the same rows. Results keep the original spelling. It also matches inside longer words: `important` finds *importantly* as well. Both kinds of matches appear in bold red text. Spaces before and after the search text count too: typing `art` with a space on each side leaves out *part* and *artist*, but also *art* next to a punctuation mark or at the end of a line. The search text must be at least two characters long and cannot contain `_`.

To search by part of speech, lemma, or grammatical relation, use [advanced search](search-in-advanced-mode.md).

## Wildcard

In a regular search, `*` matches any sequence of characters, including spaces. `take * granted` finds *take it for granted*, *take that for granted*, and *taken for granted*.

## Segments

Transcripts are divided into **segments**. A segment is the text shown on one subtitle screen of the talk video. It usually holds one to three sentences and may end in the middle of a sentence.

When **Use Expanded Segments** is checked (the default), segment boundaries are moved to sentence breaks, so that each result contains at least one complete sentence. The total above the results shows which unit is counted.

## Pages

Results are shown 200 at a time. Use the page numbers above or below the results, or the left and right arrows, to move between pages. The [KWIC view](kwic-concordance-view.md) shows the same results with the keyword aligned in the center.

## Result order

Open **More settings** → **Results** to change the order.

Results are shown in random order by default, so that the first page is not filled by the same few talks.

- **Randomize Result Order**: uncheck it to list results talk by talk, from the highest talk ID down, and in order of appearance within each talk.
- **random seed** slider (0 to 1): the same seed always produces the same order, so a list can be reproduced. Move the slider to get a different order.

Talks added to the corpus later appear among the existing results without changing the order of the existing results relative to each other.
