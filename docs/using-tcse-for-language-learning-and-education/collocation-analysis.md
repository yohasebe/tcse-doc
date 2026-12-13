# Collocation analysis

Collocation analysis shows which words frequently co-occur with your search word.

## How to access

1. Click **Collocation** under **Mode** to switch to Collocation mode
2. Type a word and click **SEARCH**
3. Choose **Collocation** in the top row of tabs, then **2 words** or **3 words** in the second row

Use **Tab** to reach the active tab in each row. **Left** and **Right** switch tabs within that row. **Home** selects the first tab and **End** the last.

Choose **2 words** for adjacent pairs containing the search word or **3 words** for sequences of three words.

![Two-word results for decision, sorted by MI](images/10.png)

## Sort options

Use the **Sort by** buttons to sort the list by one of these measures. Click **Colloc: statistics and candidate selection** under the buttons for a short explanation in the page itself.

| Measure | Description |
| :--- | :--- |
| **MI** (Mutual Information) | Measures how strongly two words are associated. Higher values indicate stronger, often more specific collocations. |
| **t-score** | Balances association strength with frequency. Tends to highlight frequent, reliable collocations. |
| **Freq** (Frequency) | Simple co-occurrence frequency count. |
| **DP** (deviation of proportions) | A dispersion measure (Gries 2008) between 0 and 1. It compares how the pair's occurrences are spread over the talks with how long those talks are. A value near 0 means the pair is spread in proportion to talk length; a value near 1 means it is concentrated in a few talks. It does not measure how strongly the two words attract each other. Sorting by DP puts the most concentrated pairs first. |

## Lemma-based grouping

Collocation results are **grouped by lemma** (base form), so the inflected forms of a pair appear as one entry. Searching for *make* in the two-word table gives, among others:

- *make + mistake* — combining *make mistakes*, *makes mistakes*, *made mistakes* and *making mistakes*
- *make + decision* — combining the inflected forms of the same two words

The frequency shown for each pair is the sum over those forms. When a lemma has more than one form, the **Forms** button shows their count. Click it to open or close the list.

Click any word link in the row to search for examples of the whole combination with lemma search syntax (`[lemma]{pos}`). Use the arrow keys to move between word links and Enter to follow one. The search uses one part of speech for each word, so its count can differ from **Freq**.

The two-word table counts **adjacent** pairs. In *make a mistake*, the article separates *make* and *mistake*, so look for the phrase in the three-word table.

### What the numbers cover

- The rows that are grouped are the corpus's n-gram rows, one per word/lemma/part-of-speech combination, so the same written form can contribute more than one row.
- A row enters the group only if it occurs at least 3 times in at least 2 talks. That threshold is applied before grouping, so **Freq** is the sum over the rows that pass it, not over every row.
- **Talks** is the largest talk count among the grouped rows, not the number of distinct talks that contain any of them. It can be lower than that number.
- The list is built by taking the 500 most frequent candidates, ranking those by the measure you choose, and showing at most 100. It is not the top of the whole corpus by MI, t-score or DP.
- **DP** for a grouped row is the plain mean of the DP values of the grouped rows, not weighted by frequency and not recalculated on the combined distribution.
- Grouping happens after the search word is matched, so entering an inflected form such as *makes* collects the rows that matched *makes*, not every form of *make*. Enter the base form to see them all. The [network](collocation-network.md) turns *makes* into *make* before it looks for collocates.

## Collocation network

The **Network** tab draws the collocations as a graph. See [Collocation network](collocation-network.md).
