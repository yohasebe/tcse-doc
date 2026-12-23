# Advanced search query syntax

This page describes the query syntax of advanced search. All transcripts are annotated with [spaCy](https://spacy.io/) 3.8 (`en_core_web_lg`).

## Notation

| Purpose | Notation | Example |
| :--- | :--- | :--- |
| Lemma | `[LEMMA]` | `[be]`, `[help]` |
| Part-of-speech | `{POS}` | `{n}`, `{v}`, `{adj}` |
| Surface + POS | `SURFACE{POS}` (no space) | `help{v}`, `help{-v}` |
| Lemma + POS | `[LEMMA]{POS}` (no space) | `[help]{n}`, `[be]{v}` |
| Negative POS | `{-POS}` | `help{-v}` (*help* that is not a verb) |
| Dependency / Tag | `{@DEP}` | `{@nsubj}`, `{@auxpass}` |
| Morphological feature | `{#MORPH}` | `{#past}`, `{#tense=past}` |
| Named entity | `%ENTITY` | `%PERSON`, `%ORG`, `%GPE` |
| Logical OR | <code>A&#124;B</code> | <code>[news&#124;paper&#124;article]</code> |
| AND condition (negative) | `A&B` | `-word1&word2` |
| Sentence onset | `^` | `^ having {v}` |
| Negative match | `-WORD` | `-rid` |
| Prefix match | `PREFIX+` | `un+ {adj}` |
| Suffix match | `+SUFFIX` | `+ness` |
| Noun chunk placeholder | `_` | `[give] _ _` |
| Typed noun chunk | `_{COND}` | `[give] _{pron} _` |
| Wildcard (one word) | `{}` or `-_` | `to {} surprise` |
| Wildcard (zero or more words) | `*` | `to * surprise` |

### Wildcards: `_` vs `{}` vs `*`

| Notation | Matches | Use case |
| :--- | :--- | :--- |
| `_` | Exactly one **noun chunk** (may span multiple words) | `[give] _ _` matches "give the students a chance" |
| `{}` (or `-_`) | Exactly one **word**, not punctuation | `to {} surprise` matches "to my surprise", "to our surprise" |
| `*` | Any number of words, including none | `to * surprise` matches "to his great surprise" |

### Typed noun chunks: `_{COND}`

A bare `_` matches any noun chunk; `_{COND}` additionally constrains the chunk by its **head (root) token**. The condition uses the same mini-language as `{...}` on ordinary tokens:

| Query | Matches |
| :--- | :--- |
| `_{pron}` | a noun chunk headed by a pronoun (*me*, *them*, ...) |
| <code>_{noun&#124;propn}</code> | a chunk headed by a common or proper noun |
| `_{-pron}` | the complement: any noun chunk **not** headed by a pronoun |
| `_{@nsubj}` | a chunk whose head bears the `nsubj` dependency |
| `_{%PERSON}` | a chunk headed by a PERSON entity |
| `_{[life]}` | a chunk whose root lemma is *life* |
| <code>_{[part&#124;role]}</code> | a chunk whose root lemma is *part* or *role* |

- Short aliases (`_{n}`, `_{pr}`) work as elsewhere. Avoid `{a}`: on its own it resolves to *adverb*, but inside combined conditions (`|`, `&`) it resolves to *adjective*. Write `{adj}` or `{adv}` explicitly.
- Conditions can combine with `|` (or), `&` (and), and `-` (negation).
- `_{X}` and `_{-X}` divide the noun chunks that bare `_` matches into two groups with no overlap. The totals count sentences or segments, so a row that contains both kinds of chunk is counted in both.
- A chunk condition can require a specific **root lemma**: `_{[life]}` matches chunks headed by the lemma *life* (*a life*, *the lives we lead*). It composes with other conditions (`_{[life]&noun}`) and can be negated (`_{-[life]}`)—e.g., `[live]{verb} _{[life]}` retrieves cognate-object pairs directly. The lemma condition also accepts alternatives: `_{[part|role]}` matches chunks headed by either lemma, and `_{-[part|role]}` matches chunks headed by neither.
- Conditions of different kinds mix freely in a disjunction: `_{pron|%PERSON}` matches a chunk headed by a pronoun **or** belonging to a PERSON entity, that is, a human referent.
- Named-entity types are accepted: `_{%PERSON}` matches a chunk whose head token belongs to a PERSON entity; types can be combined with `|` (`_{%PERSON|%ORG}`); the complement `_{-%PERSON}` includes chunks headed by non-entity tokens. Unknown type names are rejected.

`[give|send|tell|show|offer] _ _` finds forms of any of the five lemmas followed by two noun chunks. In *gave us a second chance*, the chunks are *us* and *a second chance*. Check the context to see whether each match is a double-object construction.

![Two noun chunks after one of five verbs](images/14.png)

*Example data for illustration, not taken from the corpus.*

Example: `[give|send|tell|show|offer] _{pron} _` finds candidates for double-object (ditransitive) instances in this word order. Whether the recipient is a pronoun is judged by the root of the first noun chunk; replacing `_{pron}` with `_{-pron}` finds the candidates whose recipient is not a pronoun.

### Lemma echo: `:N` and `=N`

A slot can *bind* the lemma of whatever it matches by adding `:N` inside its condition (`{verb:1}`, `[dream]{verb:1}`); a later noun-chunk condition can then *reference* that binding with `=N`, matching a chunk whose **root lemma is the same lemma**.

| Query | Matches |
| :--- | :--- |
| `{noun:1} [after] _{=1}` | N-*after*-N reduplication: *study after study*, *year after year* |
| `[dream]{verb:1} * _{=1}` | cognate objects: *dream a dream* |
| `... _{=1&@dobj}` | the echo combines with other chunk conditions |

- `:N` can be attached to ordinary token conditions (`{verb:1}`) and to lemma slots (`[dream]{verb:1}`).
- `=N` also works inside ordinary token conditions: `{adv:1} [and] {=1&adv}` retrieves reduplicative adverb pairs (*over and over*, *again and again*).
- `=N` must refer to a slot bound **earlier in the query**. Unbound or forward references, binding the same `N` twice, and negated echoes (`-=N`) are rejected as query errors.

## POS tags

The table lists common POS tags for queries; case does not matter. See [Linguistic reference](linguistic-reference.md) for all POS tags, fine-grained tags, dependency labels, and morphological features.

| Tag | Meaning | Tag | Meaning |
| :--- | :--- | :--- | :--- |
| `{n}` | Noun | `{v}` | Verb |
| `{adj}` | Adjective | `{adv}` | Adverb |
| `{p}` | Adposition (preposition) | `{dt}` | Determiner |
| `{pron}` / `{pr}` | Pronoun | `{cconj}` / `{sconj}` | Coordinating / subordinating conjunction |
| `{num}` | Numeral | `{part}` | Particle |
| `{intj}` | Interjection | `{aux}` | Auxiliary |

Use `{pron}` or `{pr}` for the Universal POS category, and `{@PRP}` for the fine-grained Penn Treebank tag. These are different query conditions; `{prp}` is not a POS alias. Use `{cconj}` for coordinating conjunctions or `{sconj}` for subordinating conjunctions; `{conj}` is not a POS alias.

## Morphological features

Use `{#feature}` to search by morphological features. Write the value alone (`{#past}`, `{#plur}`), or join the feature and its value with `=` (`{#tense=past}`). Include the feature when other features share the value, as in `{#reflex=yes}` and `{#mood=ind}`. Matching is case-insensitive and partial.

| Feature | Matches |
| :--- | :--- |
| `{#past}` | Past forms and past participles (`Tense: Past`). For past forms alone, use `{@VBD}` |
| `{#mod}` | Tokens marked `VerbType: Mod`: mostly contracted forms such as *'ll*, *ca* (*can't*), *wo* (*won't*), and *ought*, *shall*. *would*, *could*, *should*, *can*, and *will* are not marked; use `{@MD}` for all modal verbs |
| `{#ger}` | `VerbForm: Ger`, which in this corpus marks only *being*. For *-ing* forms in general, use `{@VBG}` |
| `{#plur}` | Plural nouns, pronouns and determiners such as *these* (`Number: Plur`) |

!!! note "Passive voice"
    spaCy's `en_core_web_lg` model does not annotate passive voice in the morphological features for English. Use dependency labels instead: `{@auxpass}` (passive auxiliary) or `{@nsubjpass}` (passive nominal subject).

## Named entity search

Use `%ENTITY` notation to search for named entities. See [Search for named entities](named-entity-search.md) for the full list of 18 entity types.

| Example | Matches |
| :--- | :--- |
| `_{%PERSON} said` | Named persons followed by "said" |
| `%ORG` | Organization names |
| `in %GPE` | "in" followed by a geo-political entity |
| `%DATE` | Date expressions |

## Contractions

In advanced search, you can type a straight (`'`) or curly (`’`) apostrophe in a contraction. TCSE splits both `I'm` and `I’m` into `I 'm` and finds the same rows. The transcript keeps its original spelling.

| Input | Interpreted as | Matches |
| :--- | :--- | :--- |
| `I'm going` | `I 'm going` | *I'm going to ...* |
| `don’t` | `do n't` | *don't, don’t, Don’t* |
| `let's` | `let 's` | *let's, Let's* |
| `John's` | `John 's` | *John's* |
| `can't [be]` | `ca n't [be]` | *can't be* |

Use a lemma to find both contracted and full forms.

| Input | Matches |
| :--- | :--- |
| `I [be]` | *I am, I'm, I was, I were* |
| `[do] n't` | *don't, doesn't, didn't* |
| `I [have]` | *I have, I've, I had* |
| `I [will]` | *I will, I'll* |

Use a part-of-speech condition to distinguish auxiliary *'s* from possessive *'s*. Even when *it's* means *it has*, the lemma of *'s* can be *be*. Check the context to distinguish *is* from *has*.

| Input | Matches |
| :--- | :--- |
| `it's` | all uses of *it's* |
| `it 's{aux}` | *it's* as *it is* or *it has* |
| `'s{part}` | the possessive marker (*Tom's book*) |
| `it [be]` | *it is, it was*, and *it's* when *'s* is tagged with the lemma *be* |

!!! note "Already-split input"
    If you already type the contraction with a space (e.g., `I 'm`), TCSE will not double-split it. Both `I'm` and `I 'm` produce the same results.

## Examples

| Example | Possible matches |
| :--- | :--- |
| `[excite]` | *excite, excites, excited, exciting* |
| `{n}` | common nouns (not proper nouns or pronouns) |
| `{v}` | verbs, except auxiliaries (`{aux}`) such as *be* |
| `to * surprise` | *to our surprise, to his surprise,* etc. |
| <code>[read] {dt} [news&#124;paper&#124;article]</code> | *they read these articles, reading the paper,* etc. |
| `^ having {v}` | *Having started the process, Having said that,* etc. |
| `[help]{n}` | an aunt offered financial *help*, we called people for *help*, etc. |
| `[help]{v} {pr} {v}` | *helped us build*, *help you keep* away, etc. |
| `[get] -rid of` | *get outside of, get ahead of, got tired of,* etc. |
| `help{-v}` | *help* not tagged as a verb, mostly the noun |
| `un+ {adj}` | a word beginning with *un* (other than *un* itself) followed by an adjective |
| `+ness` | words ending in *ness* (*happiness*, *business*) |
| `[give] _ _` | "give" followed by two noun chunks, as in the ditransitive |
| `_{%PERSON} said` | a named person followed by "said" |
| `{@auxpass}` | passive auxiliary verbs (*was* built, *been* given) |
| `{@nsubj} [be]` | subjects followed by forms of "be" |
| `{#past} {#past}` | two consecutive tokens marked `Tense: Past` |
