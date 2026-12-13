# Find basic information about a talk

Click the talk ID in a result row to open the talk information panel. The segment number and the time in a result row also open it, and so do the speaker name and the title in the results of a talk information search and in the list of all talks.

Use Tab and Shift+Tab to move between controls in the dialog. Press Escape to close it and return focus to the control that opened it.

![The talk ID](images/01.svg)

![The talk information panel](images/02.png)

*Example data for illustration, not taken from the corpus.*

The panel shows:

- The title, with its translation if a translation language is selected
- **Watch this talk on TCSE**, which opens the video page
- **Recorded on** and **Event**
- **Number of elements** (tokens, including punctuation), **Number of segments**, and **Number of sentences**
- **Duration**
- **Words per minute**, with a label from *very slow* to *very fast*
- **Readability (FK)**, the Flesch reading-ease score, with a label from *very easy* to *very difficult*
- **Vocabulary (CEFR)** and **Syntax Profile** (see below)
- **Video Type**
- A link to the talk's official page on TED
- Information about the speaker from Wikipedia, where available
- **Synopsis**: the talk's description, with its translation if available

The two labels place the talk among all talks in the corpus: each label covers one fifth of the talks.

## Vocabulary (CEFR)

The bar shows how the tokens of the talk are distributed over the six CEFR levels, from A1 (green) through A2, B1, B2, and C1 to C2 (purple). The width of each part is the share of tokens at that level. Hover over a part to see its percentage and its numbers of tokens and types.

Tokens without a CEFR level, such as names, numbers, and punctuation, are counted in the total but have no color, so the bar does not reach the right end.

## Syntax Profile

| Measure | What it shows |
| :--- | :--- |
| **NP complexity** | The average length of noun chunks, in words |
| **Passive voice** | The share of sentences with a passive subject |
| **Relative clauses** | The share of sentences with a relative clause |
| **Subordination** | The share of sentences with a subordinate clause: an adverbial clause, a clausal complement, a clausal modifier of a noun, or a relative clause |

The three shares count sentences, not clauses: a sentence with two relative clauses counts once.
