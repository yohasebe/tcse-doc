# N-grams

To look at n-grams in TED Talks, click **Collocation** under **Mode** to switch to Collocation mode, type a word, and click **SEARCH**. The **Network** tab usually opens first (the **2-gram** tab opens when there are too few words for a graph); click **2-gram** or another n-gram tab to see the tables described here.

![Collocation button under Mode](images/06.png)

An n-gram is a sequence of *n* consecutive items. Their frequencies show which sequences are common in TED Talks.

## N-gram tabs

There are four n-gram tabs, **1-gram** to **4-gram**. Here *n* counts **items, not words**. A named entity (*the united states*, *new york*) and a group of nouns inside a longer noun phrase (*immune system*) each count as one item, so a 1-gram can be several words long. Other words are counted one by one, and articles inside a noun phrase are left out. See [Multi-word items](#multi-word-items) below.

The results for *wait* on the **2-gram** tab:

![2-gram results for wait](images/07.png)

Each row shows the n-gram, the part of speech of the search word (**Target POS**), the frequency (**Freq**), and the number of talks it occurs in (**Talks**). Rows are ordered by the number of talks, then by frequency, and up to 500 are shown. **ALL** lists n-grams that occur in two or more talks; **#1**, **#2**, and so on list those that occur in three or more. Click a row to search for its examples in the transcripts.

The **Colloc** and **Network** tabs use a separate series in which every item is a single word. Because the two series count different units, the same string can have different frequencies in them.

## Position of the search word

Above the table is a list of positions: **ALL** shows n-grams with the search word in any position, **#1** only those where it comes first, **#2** only those where it comes second, and so on. Click a line to switch.

![2-gram results with wait in the first position](images/14.png)

## Multi-word items

Cells with a **light blue background** are items of more than one word: named entities and groups of nouns inside a longer noun phrase. Other cells are single words. The 1-gram results for *system*:

![1-gram results for system, with chunks in light blue](images/08.png)

## Named entities

The tables also contain n-grams in which a named entity is replaced by its type, such as *wait %TIME* in the results for *wait*. They show how a word combines with types of entities rather than with particular names. To search for them directly, enter a type such as `%PERSON` or `%GPE`.

## Collocation analysis and network

The **Colloc 2** and **Colloc 3** tabs list collocations of the search word grouped by lemma; see [Collocation analysis](collocation-analysis.md). The **Network** tab draws them as a graph; see [Collocation network](collocation-network.md).
