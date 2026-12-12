# Check syntactic information

Click the text of a result row to open the details of that segment.

![The text of a result row](images/12.svg)

![The details of a segment](images/13.png)

*The talk title is invented for illustration. The sentence and its analysis are from the corpus.*

The table shows one column for each token. All transcripts are annotated with [spaCy](https://spacy.io/) 3.8 (`en_core_web_lg`).

| Row | Content |
| :--- | :--- |
| **Surface** | The word as it appears in the transcript |
| **Lemma** | The base form |
| **POS** | Universal part of speech (noun, verb, adj, ...) |
| **Tag** | Fine-grained Penn Treebank tag (NN, VBZ, JJ, ...) |
| **Dependency** | Dependency relation (nsubj, dobj, prep, ...) |
| **Morph** | Morphological features (Number, Tense, VerbForm, ...) |
| **Entity** / **Entity Type** | Named entity information, where the token is part of a named entity |
| **Noun Chunk** | An arrow marks the first token of a noun chunk, and the shading covers the chunk |
| **Freq** | How often this word form, with this lemma and part of speech, occurs in the corpus |
| **PerMil** | The same frequency per million tokens |

Below the table are the translations of the segment in the available languages.

See [Linguistic reference](../searching-for-words/linguistic-reference.md) for the lists of tags, dependency relations, and features.
