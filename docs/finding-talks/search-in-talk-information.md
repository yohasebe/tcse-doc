# Search in talk information

A talk information search finds talks rather than sentences. It looks in the title, speaker name, description, and extracted keywords of each talk.

1. Type a word or phrase in the search box
2. Check **Search Talk Info**
3. Click **SEARCH**

![Settings for a talk information search](images/01.svg)

![Results of a talk information search](images/02.png)

*Example data for illustration, not taken from the corpus.*

Each result shows the talk's title, description, and extracted keywords, with the search words in red. The icons on the first line open the full transcript, the keyword panel, and the video, and show the URL of the video.

## How talks are matched

Talks match in either of two ways:

- The search words appear in the talk information, in any form. *climate changes* finds talks that mention *climate change*.
- The search string appears as it is, without regard to case, in the title, speaker name, or keywords.

The search string needs at least two characters.

Results are ordered by how well the talk information matches: words in the title count most, then the speaker name, the keywords, and the description. When **Randomize Result Order** is checked, the results are shuffled instead.

Talk information search works only as a regular search: checking **Search Talk Info** unchecks **Advanced Search** and disables **Use Expanded Segments**, **Play Video 10 Seconds Earlier**, and **Stop Automatically**.

If a language is selected under **Translation**, the results also show the translated title and description where available. The search itself still looks only at the English talk information, but it changes slightly: the search string is also matched as it is in the description, and talks whose title contains it come first, then those whose description contains it. See [Translation and talk information search](search-in-talk-information-in-translated-language.md).

The KWIC view is not available for talk information search.
