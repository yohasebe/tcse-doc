# Collocation analysis

Collocation analysis shows which words frequently co-occur with your search word.

## How to access

1. Click **Collocation** in the header to switch to Collocation mode
2. Type a word and click **SEARCH**
3. Choose **Collocation** in the top row of tabs, then **2 words** or **3 words** in the second row

Use **Tab** to reach the active tab in each row. **Left** and **Right** switch tabs within that row. **Home** selects the first tab and **End** the last.

Choose **2 words** for adjacent pairs containing the search word or **3 words** for sequences of three words.

![Two-word results for decision, sorted by MI](images/10.png)

## Sort options

Use the **Sort by** buttons to sort the list by one of these measures. Click **Colloc: statistics and candidate selection** for a short explanation in the page itself.

| Measure | Description |
| :--- | :--- |
| **MI** (Mutual Information) | Measures how strongly two words are associated. Higher values indicate stronger, often more specific collocations. |
| **t-score** | Balances association strength with frequency. Tends to highlight frequent, reliable collocations. |
| **Freq** (Frequency) | Sorts by **Co-occurrence frequency**. |

## Grouping by lemma and part of speech

TCSE groups matching forms when the lemma and part of speech agree at every position. For example, the two-word table for *make* includes these verb–noun combinations.

- *make + mistake* — combining *make mistakes*, *makes mistakes*, *made mistakes* and *making mistakes*
- *make + decision* — combining the inflected forms of the same two words

The frequency shown for each pair is the sum over those forms. When a lemma has more than one form, the **Forms** button shows their count. Click it to open or close the list.

Click a word to search for the entire sequence using `[lemma]{pos}` for each word. When the search word is an inflected form such as *wrote*, the search keeps that form for it, as in `wrote{verb} [letter]{noun}`. Use the arrow keys to move between links and Enter to follow one. The table counts occurrences. The search counts matching sentences or segments, even when a row contains several matches.

The two-word table counts **adjacent** pairs. In *make a mistake*, the article separates *make* and *mistake*, so look for the phrase in the three-word table.

### What the numbers cover

- The table selects matching forms before grouping. For *makes*, it groups only rows matching *makes*. Enter *make* to include all forms. The [network](collocation-network.md) looks up the lemma first.
- **Co-occurrence frequency** sums occurrences across matching forms. Rows with named entities replaced by type labels are excluded.
- **Talks** gives the number of talks for a single row. When several rows are combined, **≥** marks the largest of their talk counts. For example, **≥4** means at least four talks. The forms may occur in some of the same talks.
- After grouping, TCSE keeps combinations with a total frequency of at least 3 and a talk count of at least 2. It ranks the 500 most frequent candidates by the selected measure and shows up to 100.

## Collocation network

The **Network** tab draws the collocations as a graph. See [Collocation network](collocation-network.md).
