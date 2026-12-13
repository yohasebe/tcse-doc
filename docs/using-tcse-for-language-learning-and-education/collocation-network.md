# Collocation network

The **Network** tab in Collocation mode draws the collocations of the search word as a graph. It usually opens first after a search. When the graph would have too few words, **N-gram** with **2 words** selected opens instead.

![Collocation network for decision](images/17.png)

## Reading the graph

- **Nodes** are lemmas. A search for *makes* is first turned into the lemma *make*, which covers *make*, *makes*, *made*, and *making*. The [collocation tables](collocation-analysis.md#what-the-numbers-cover) work differently: they match the word as entered.
- **Edges** connect words that co-occur. The search word is connected to its collocates, and collocates that also co-occur with each other are connected too. A thicker edge means a higher MI score.
- **Node size** shows how frequent the word is in the corpus.
- **Node color** shows the part of speech:

| Color | Part of speech |
| :--- | :--- |
| Blue | Noun (including proper nouns) |
| Red | Verb (including auxiliaries) |
| Green | Adjective |
| Orange | Adverb |
| Gray | Other |

## Controls

- **MI ≥** (2, 3, 4, 5): the lowest MI score an edge needs. Higher values leave only the strongest collocations. By default the threshold starts at 3; if the graph has fewer than 5 words, including the search word, TCSE lowers it step by step to 2 before switching to **N-gram** with **2 words** selected.
- **Max nodes** (15, 30, 50): the largest number of words in the graph. The default is 50.
- **Spacing** (100–800, default 300): how far apart the nodes push each other. Raise it when labels overlap.
- **Zoom** (10%–200%): the magnification of the graph.
- The graph adjusts to the width of the window. After dragging or using the **Zoom** slider, click **Show all** to bring all the nodes back into view.

## Interaction

- Drag the background to move the whole graph, and drag a node to move it.
- Point at a node to highlight its edges and show their MI scores.
- Click the search word to search for `[lemma]`, which shows all its examples in the corpus.
- Click another word to see the 2- to 4-word patterns in which it occurs with the search word, by frequency. Click a pattern to search for its examples.

Open **Connections** below the graph to see each connected pair, the part of speech and frequency of each word, and the MI score. Use Tab to reach a word and Enter to select it. Choosing the search word opens its examples. Choosing another word shows its patterns with the search word.

## Which collocations are drawn

A collocation is drawn only if it meets all of these:

- its MI score is at or above the **MI ≥** setting;
- it occurs at least 3 times;
- it occurs in at least 3 talks. As in the collocation tables, the talk count of a lemma pair is the largest talk count among its forms.

The talk count keeps out pairs that come from a single talk. It counts talks, not speakers: two talks by the same speaker count as two.

### Excluded words

These function words are not drawn as collocates. You can still search for them.

- Articles: *the, a, an*
- Be verbs: *is, was, are, were, be, been, being*
- Prepositions: *of, in, to, for, on, with, at, by, from, about, into, over, after, before, between, through, during, as*
- Conjunctions: *and, or, but, if, so, than*
- Negation: *not*
- Auxiliaries: *has, have, had, do, does, did, will, would, can, could, may, might, shall, should, must*
- Pronouns: *it, its, this, that, there, their, they, them, he, she, him, her, his, we, our, you, your, who, which, what, how*
- Quantifiers and determiners: *all, some, no, any, each, much, many, more, most, such, only, other*
- Numerals: *one* through *ten*, *first, second, third, last, next*
- High-frequency adverbs: *also, just, even, still, back, up, out, then, too, when, where, here*

Numbers, words of one letter, and named entity types such as `%PERSON` are also left out. Content words (nouns, verbs, adjectives, and most adverbs) are not excluded.
