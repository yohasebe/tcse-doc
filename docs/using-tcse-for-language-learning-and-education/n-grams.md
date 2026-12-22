# N-grams

Click **Collocation** in the header, type a word and click **SEARCH**. The top row of tabs selects the analysis. Choose **N-gram**, then select **1 word**, **2 words**, **3 words** or **4 words** in the second row. The **Network** tab usually opens first. If there are too few words for a graph, TCSE opens **N-gram** with **2 words** selected.

Use **Tab** to reach the active tab in each row. **Left** and **Right** switch tabs within that row. **Home** selects the first tab and **End** the last.

![Collocation tab in the header](images/06.png)

An n-gram is a sequence of *n* consecutive items. Their frequencies show which sequences are common in TED Talks.

## N-gram tabs

Here *n* counts **items**. A named entity (*the united states*, *new york*) and a group of nouns inside a longer noun phrase (*immune system*) each count as one item, so a 1-gram can be several words long. Other words are counted one by one, and articles inside a noun phrase are left out. See [Multi-word items](#multi-word-items) below.

To find `I'm` or `I’m`, choose **2 words** or more. Both spellings match the two consecutive items `i` and `'m`. A position button sets the position of the first item.

Results for *wait* with **2 words** selected.

![2-gram results for wait](images/07.png)

Each row shows the n-gram, the part of speech at the matching position (**Target POS**), the frequency (**Freq**), and the number of talks it occurs in (**Talks**). Rows are ordered by the number of talks, then by frequency, and up to 500 are shown. All positions use the same minimum of two talks. Click any word link in a row to find examples of the whole n-gram in the transcripts. The table counts occurrences of the n-gram. The search looks for the displayed words in sentences, so its numbers of matches and talks can differ from the table. Use the arrow keys to move between links and Enter to follow one.

The **Collocation** and **Network** tabs use a separate series in which every item is a single word. Because the two series count different units, the same string can have different frequencies in them.

## Position of the search word

Use the buttons above the table to choose the position of the search word. **All** includes every position. Choose **1st word** to see sequences that start with the search word, or **2nd word** for sequences where it comes second.

![2-gram results with wait in the first position](images/14.png)

## Multi-word items

Cells with a **light blue background** are items of more than one word: named entities and groups of nouns inside a longer noun phrase. Other cells are single words. The 1-gram results for *system*:

![1-gram results for system, with chunks in light blue](images/08.png)

## Named entities

The tables also contain n-grams in which a named entity is replaced by its type, such as *wait %TIME* in the results for *wait*. They show how a word combines with types of entities rather than with particular names. To search for them directly, enter a type such as `%PERSON` or `%GPE`.

## Collocation analysis and network

The **2 words** and **3 words** tabs under **Collocation** list collocations of the search word grouped by lemma and part of speech; see [Collocation analysis](collocation-analysis.md). The **Network** tab draws them as a graph; see [Collocation network](collocation-network.md).
