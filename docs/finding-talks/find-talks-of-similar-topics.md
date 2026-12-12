# Find talks of similar topics

Click the keywords icon in a result row to open the keyword panel of that talk.

![The keywords icon](images/07.svg)

![The keyword panel](images/08.png)

*Example data for illustration, not taken from the corpus.*

The upper part of the panel shows up to 35 nouns that are characteristic of the talk, ranked by TF-IDF: words used often in this talk but rarely in other talks. Larger words rank higher.

The lower part lists the five talks most similar to this one, with their similarity scores. Similarity is the cosine similarity between the TF-IDF keyword profiles of the two talks, so talks that share characteristic vocabulary score higher. Click the play icon at the end of a row to watch that talk.
