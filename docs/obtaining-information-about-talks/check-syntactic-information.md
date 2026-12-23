# Check syntactic information

Click the English text of a search result to open the sentence in a separate window. Use **Play video** to start at the result, **Full transcript** to read the English transcript, or **With translation** to include the selected translation.

Use **Back to results** in the top bar to return to your search. If the results window stays in the background, switch windows or choose **Close this window**. A green line marks the last row you opened. Click **✓** at the top right of the row to clear the marker. The window uses the same interface language as the search page.

![The text of a result row](images/12.svg)

![The sentence, translation and token analysis](images/13.png)

*The title, sentence, translations and analysis are examples created for this illustration.*

A bracket below the words marks a noun chunk. A double underline and a label such as PERSON mark a named entity. If the words cannot be aligned with the transcript, the table gives the ranges by row number.

The selected translation appears below the English sentence if available. Expand **Other translations** to see the rest. If you did not choose a language, expand **Translations** to see the languages available for that sentence. Click a translation to open the transcript in that language alongside English.

Hover over a word or a row to highlight both. Click a word to jump to its row, or click the word in **Surface** to return. Press Tab to enter the sentence, use the arrow keys to move between tokens and press Enter to switch between the word and its row.

On a wide screen with enough height, the translation list and the token table scroll independently. The column headings stay visible as you scroll the table. Press Tab to focus the list or the table, then use the up and down arrow keys to scroll. In a narrower or shorter window, scroll the page instead.

When there is enough room, a handle appears below the open translation list. Drag it to change the list height, or press Tab to focus it and use the up and down arrow keys. Home sets the minimum height and End sets the maximum. The browser remembers the height. Double-click the handle to restore the default. Closing the list hides the handle and gives the table more room.

Each row describes one token, including punctuation. On narrow screens each token has its own card. The annotations use [spaCy](https://spacy.io/) 3.8 (`en_core_web_lg`).

| Column | Meaning |
| :--- | :--- |
| **#** | Position in the sentence |
| **Surface** | Lowercase word form |
| **Lemma** | Base form |
| **POS** | Universal part of speech |
| **Tag** | Fine-grained tag, such as NN or VBZ |
| **Dependency** | Relation to the head, such as nsubj |
| **Morph** | Morphological features, such as number and tense |
| **Freq** | Count of this combination of word form, lemma and part of speech in the corpus |
| **PerMil** | The count divided by the total number of tokens in the corpus, multiplied by one million and rounded to the nearest integer |

Click a part of speech, tag, dependency relation or morphological feature to read what it means, with an example. Press Esc or click elsewhere to close the note. **Search with this condition** in the note runs an advanced search in the original search window. For example, **Tense: Past** searches for `{#tense=past}`. Click a lemma to search for it directly. If the original window is unavailable, the search opens in a new tab. See [Linguistic reference](../searching-for-words/linguistic-reference.md) for the labels and features.
