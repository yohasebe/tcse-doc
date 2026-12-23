# Search for named entities

TCSE can search for named entities found by spaCy's named entity recognizer. In advanced search, `%PERSON`, `%GPE`, and the other `%` types stand for an entity of that type. An entity of several words, such as *New York* or *United Nations*, is highlighted as one unit. To put a word after an entity, use `_{%PERSON}` instead of `%PERSON`: `%PERSON said` finds only names of one word before *said*, while `_{%PERSON} said` also finds longer names.

## How to use

1. Type a query with an entity type, such as `_{%PERSON} said`
2. Check **Advanced Search**
3. Click **SEARCH**

![A named entity query](images/11.svg)

![Results of a named entity query](images/12.png)

*Example data for illustration, not taken from the corpus.*

## Entity types in the Collocation mode

Entity types also work in the **Collocation** mode. Choose **N-gram**, then **1 word**: a search for `%PERSON` shows how often person names occur in the corpus. With **2 words** or more selected, you can see frequent patterns with entities, such as `%PERSON said` or `in %GPE`. Clicking a word in an n-gram opens the matching advanced search.

## Entity types

TCSE recognizes 18 named entity types:

| Entity type | Description |
| :--- | :--- |
| `%CARDINAL` | Numerals that do not fall under another type |
| `%DATE` | Absolute or relative dates or periods |
| `%PERSON` | People, including fictional |
| `%GPE` | Countries, cities, states |
| `%ORG` | Companies, agencies, institutions, etc. |
| `%ORDINAL` | "first", "second", etc. |
| `%NORP` | Nationalities or religious or political groups |
| `%LOC` | Non-GPE locations, mountain ranges, bodies of water |
| `%TIME` | Times smaller than a day |
| `%PERCENT` | Percentage, including "%" |
| `%QUANTITY` | Measurements, as of weight or distance |
| `%WORK_OF_ART` | Titles of books, songs, etc. |
| `%MONEY` | Monetary values, including unit |
| `%PRODUCT` | Objects, vehicles, foods, etc. (not services) |
| `%FAC` | Buildings, airports, highways, bridges, etc. |
| `%EVENT` | Named hurricanes, battles, wars, sports events, etc. |
| `%LANGUAGE` | Any named language |
| `%LAW` | Named documents made into laws |

## Examples

| Query | What it finds |
| :--- | :--- |
| `%PERSON` | All person names |
| `_{%PERSON} said` | Person names followed by "said" |
| `in %GPE` | "in" followed by a country/city name |
| `%MONEY` | All monetary expressions |
| `%DATE` | All date expressions |
| `_{%ORG} [be]` | Organization names followed by forms of "be" |

## Entity types inside chunk conditions

An entity type can also be a condition on a **noun chunk**. `_{%PERSON}` matches a chunk whose head belongs to a PERSON entity. Types can be combined with each other and with other conditions:

| Query | What it finds |
| :--- | :--- |
| `_{%PERSON}` | Noun chunks headed by a person name |
| <code>_{%PERSON&#124;%ORG}</code> | Chunks headed by a person or an organization |
| <code>_{pron&#124;%PERSON}</code> | Chunks with a human referent (pronoun or person name) |
| `_{-%PERSON}` | The complement: every chunk not headed by a person name |

See [Advanced search query syntax](advanced-search-query-syntax.md#typed-noun-chunks-_cond) for the full chunk-condition language.
