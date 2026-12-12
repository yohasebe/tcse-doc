# Search in advanced mode

1. Type a query in the [advanced search syntax](advanced-search-query-syntax.md)
2. Make sure **Search Target** is set to **English Transcript**
3. Check **Advanced Search**
4. Click **SEARCH**

![Settings for advanced search](images/07.svg)

![Results of an advanced search](images/08.png)

*Example data for illustration, not taken from the corpus.*

The query in the figure, `[help] _ {v}`, finds a form of *help* followed by a noun chunk and a verb, as in *help their students find*. Advanced queries can use parts of speech, lemmas, dependency relations, morphological features, named entities, wildcards, noun chunks with conditions (`_{pron}`, `_{%PERSON}`, `_{[life]}`), and a lemma shared between slots (`:N` / `=N`). See the [query syntax reference](advanced-search-query-syntax.md).

The total counts rows (segments, or expanded segments), as in a regular search. A row that matches more than once counts once and has all of its matches highlighted; the KWIC view centers on the first.
