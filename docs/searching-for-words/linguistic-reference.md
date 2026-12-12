# Linguistic reference

All transcripts are annotated with [spaCy](https://spacy.io/) 3.8 (`en_core_web_lg`). This page lists the annotation categories used in advanced search.

!!! tip "Quick links"
    - [Universal POS tags](#universal-pos-tags)
    - [Fine-grained tags (Penn Treebank)](#fine-grained-tags-penn-treebank)
    - [Dependency labels](#dependency-labels)
    - [Morphological features](#morphological-features)
    - [Named entity types](#named-entity-types)
    - [Advanced search syntax summary](#advanced-search-syntax-summary)

---

## Universal POS tags

These are the coarse-grained part-of-speech categories of [Universal Dependencies](https://universaldependencies.org/u/pos/). Search for them with `{pos}` (e.g., `help{verb}`, `[be]{aux}`).

**Shorthand aliases** are available for frequently used tags — for example, `{v}` can be used instead of `{verb}`. The alias `{a}` resolves differently depending on context and is best avoided: on its own it resolves to `{adv}`, but inside combined conditions (`|`, `&`) it resolves to `adj`. Use `{adj}` / `{adv}` (or `{j}` / `{r}`) instead.

| Tag | Part of speech | Search | Aliases | Type | Examples |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ADJ` | Adjective | `{adj}` | `{j}`, `{jj}` | Open | *big, old, green, first* |
| `ADV` | Adverb | `{adv}` | `{r}`, `{rb}` | Open | *very, well, exactly, tomorrow* |
| `INTJ` | Interjection | `{intj}` | | Open | *hello, ouch, bravo* |
| `NOUN` | Noun | `{noun}` | `{n}`, `{nn}` | Open | *people, time, world, way* |
| `PROPN` | Proper noun | `{propn}` | | Open | *Mary, John, London, NATO* |
| `VERB` | Verb | `{verb}` | `{v}`, `{vb}` | Open | *run, eat, go, think, help* |
| `ADP` | Adposition | `{adp}` | `{p}` | Closed | *in, to, during, of, with* |
| `AUX` | Auxiliary | `{aux}` | | Closed | *has, is, will, should, must* |
| `CCONJ` | Coordinating conjunction | `{cconj}` | `{c}` | Closed | *and, or, but* |
| `DET` | Determiner | `{det}` | `{dt}` | Closed | *the, a, this, which, all* |
| `NUM` | Numeral | `{num}` | | Closed | *one, two, three* |
| `PART` | Particle | `{part}` | | Closed | *'s, not, to* |
| `PRON` | Pronoun | `{pron}` | `{pr}` | Closed | *I, it, you, we, they* |
| `SCONJ` | Subordinating conjunction | `{sconj}` | | Closed | *that, if, while, because* |
| `PUNCT` | Punctuation | `{punct}` | | Other | *. , ; : ! ?* |
| `SYM` | Symbol | `{sym}` | | Other | *$, %, &sect;* |
| `X` | Other | `{x}` | | Other | *foreign words, typos* |
| `SPACE` | Space | `{space}` | | Other | *whitespace tokens* |

---

## Fine-grained tags (Penn Treebank)

These are the fine-grained tags of the [Penn Treebank tagset](https://www.ling.upenn.edu/courses/Fall_2003/ling001/penn_treebank_pos.html). Search for them with `{@tag}` (e.g., `{@VBG}` for gerunds and present participles).

### Nouns

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `NN` | Noun, singular or mass | *dog, music, education* |
| `NNS` | Noun, plural | *dogs, children, ideas* |
| `NNP` | Proper noun, singular | *London, Obama, Google* |
| `NNPS` | Proper noun, plural | *Americans, Alps* |

### Verbs

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `VB` | Verb, base form | *go, eat, run* |
| `VBD` | Verb, past tense | *went, ate, ran* |
| `VBG` | Verb, gerund / present participle | *going, eating, running* |
| `VBN` | Verb, past participle | *gone, eaten, taken* |
| `VBP` | Verb, non-3rd person singular present | *go, eat, run* |
| `VBZ` | Verb, 3rd person singular present | *goes, eats, runs* |
| `MD` | Modal | *can, could, may, might, will, would, shall, should, must* |

### Adjectives

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `JJ` | Adjective | *big, green, incomprehensible* |
| `JJR` | Adjective, comparative | *bigger, better, faster* |
| `JJS` | Adjective, superlative | *biggest, best, fastest* |
| `AFX` | Affix (hyphenated adjective part) | *e.g., "anti" in "anti-war"* |

### Adverbs

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `RB` | Adverb | *very, well, quickly, never* |
| `RBR` | Adverb, comparative | *faster, better, more* |
| `RBS` | Adverb, superlative | *fastest, best, most* |
| `WRB` | Wh-adverb | *where, when, why, how* |

### Pronouns and determiners

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `PRP` | Personal pronoun | *I, you, he, she, it, we, they* |
| `PRP$` | Possessive pronoun | *my, your, his, her, its, our, their* |
| `WP` | Wh-pronoun | *who, what, whom* |
| `WP$` | Possessive wh-pronoun | *whose* |
| `WDT` | Wh-determiner | *which, that, what* |
| `DT` | Determiner | *the, a, an, this, that, these* |
| `PDT` | Predeterminer | *all, both, half* |
| `EX` | Existential *there* | *there (is/are)* |

### Other

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `IN` | Preposition or subordinating conjunction | *in, of, by, that, if, because* |
| `CC` | Coordinating conjunction | *and, or, but, nor, yet* |
| `CD` | Cardinal number | *one, 2, 1,000* |
| `TO` | to | *to (go), to (the store)* |
| `POS` | Possessive ending | *'s, '* |
| `RP` | Particle | *up, off, out, in (phrasal verbs)* |
| `UH` | Interjection | *oh, well, um, uh* |
| `FW` | Foreign word | *de, la, von* |
| `LS` | List item marker | *1., 2., a., b.* |
| `SYM` | Symbol | *$, %, +, =* |
| `HYPH` | Hyphen | *-* |
| `NFP` | Superfluous punctuation | *..., --* |
| `XX` | Unknown | *unanalyzable tokens* |
| `ADD` | Email or URL | *user@example.com* |
| `_SP` | Space | *whitespace* |

---

## Dependency labels

Dependency labels show how the words of a sentence relate to each other. Search for them with `{@label}` (e.g., `{@nsubj}` for nominal subjects).

!!! note
    The `{@...}` notation searches both fine-grained tags and dependency labels simultaneously. For example, `{@VBG}` matches gerunds (tag) while `{@nsubj}` matches nominal subjects (dependency).

### Core arguments

| Label | Description | Example |
| :--- | :--- | :--- |
| `nsubj` | Nominal subject | <strong>*She</strong> runs.* |
| `nsubjpass` | Nominal subject (passive) | <strong>*It</strong> was built.* |
| `dobj` | Direct object | *I see <strong>you</strong>.* |
| `dative` | Dative (indirect object) | *Give <strong>me</strong> a book.* |
| `attr` | Attribute | *She is <strong>a teacher</strong>.* |
| `agent` | Agent (passive by-phrase) | *Built <strong>by engineers</strong>.* |
| `expl` | Expletive | <strong>*There</strong> is a problem.* |

### Clausal arguments

| Label | Description | Example |
| :--- | :--- | :--- |
| `csubj` | Clausal subject | <strong>*What she said</strong> is true.* |
| `csubjpass` | Clausal subject (passive) | <strong>*That he came</strong> was unexpected.* |
| `ccomp` | Clausal complement | *I think <strong>he left</strong>.* |
| `xcomp` | Open clausal complement | *I want <strong>to go</strong>.* |
| `acomp` | Adjectival complement | *She looks <strong>happy</strong>.* |
| `oprd` | Object predicate | *I consider him <strong>smart</strong>.* |

### Modifiers

| Label | Description | Example |
| :--- | :--- | :--- |
| `amod` | Adjectival modifier | *a <strong>big</strong> house* |
| `advmod` | Adverbial modifier | *run <strong>quickly</strong>* |
| `nummod` | Numeric modifier | <strong>*three</strong> cats* |
| `nmod` | Nominal modifier | *long-<strong>term</strong> growth* |
| `npadvmod` | Noun phrase as adverbial modifier | <strong>*yesterday</strong>, <strong>this way</strong>* |
| `quantmod` | Modifier of a number | *<strong>about</strong> 200* |
| `appos` | Appositional modifier | *Sam, <strong>my brother</strong>* |
| `acl` | Clausal modifier of a noun (non-finite) | *the people <strong>living</strong> there* |
| `relcl` | Relative clause modifier | *the book <strong>I read</strong>* |
| `advcl` | Adverbial clause modifier | <strong>*If it rains</strong>, I stay.* |
| `neg` | Negation modifier | *I do <strong>not</strong> agree.* |
| `det` | Determiner | <strong>*the</strong> book* |
| `predet` | Predeterminer | <strong>*all</strong> the people* |
| `poss` | Possession modifier | <strong>*my</strong> book* |

### Prepositions and case

| Label | Description | Example |
| :--- | :--- | :--- |
| `prep` | Prepositional modifier | *go <strong>to</strong> school* |
| `pobj` | Object of preposition | *in the <strong>house</strong>* |
| `pcomp` | Complement of preposition | *instead of <strong>going</strong>* |
| `case` | Case marking | *John <strong>'s</strong> book* |

### Coordination and connectors

| Label | Description | Example |
| :--- | :--- | :--- |
| `conj` | Conjunct | *cats and <strong>dogs</strong>* |
| `cc` | Coordinating conjunction | *cats <strong>and</strong> dogs* |
| `preconj` | Pre-correlative conjunction | <strong>*either</strong> A or B* |
| `mark` | Marker (subordinating conjunction) | <strong>*because</strong> it rained* |

### Verbal

| Label | Description | Example |
| :--- | :--- | :--- |
| `aux` | Auxiliary | *I <strong>have</strong> eaten.* |
| `auxpass` | Passive auxiliary | *It <strong>was</strong> built.* |
| `compound` | Compound | <strong>*New</strong> York, <strong>ice</strong> cream* |
| `prt` | Particle (phrasal verb) | *give <strong>up</strong>, turn <strong>off</strong>* |

### Other

| Label | Description | Example |
| :--- | :--- | :--- |
| `ROOT` | Root of the sentence | *She <strong>runs</strong> fast.* |
| `punct` | Punctuation | *Hello<strong>,</strong> world<strong>.</strong>* |
| `parataxis` | Parataxis (loosely joined clause) | *He said — <strong>I agree</strong>.* |
| `intj` | Interjection | <strong>*Well</strong>, I think...* |
| `dep` | Unclassified dependent | *(catch-all)* |
| `meta` | Sound markers in the transcript | *(<strong>Applause</strong>)*, *(<strong>Video</strong>)* |

---

## Morphological features

Morphological features are grammatical properties of individual tokens. Search for them with `{#feature}`, which matches part of the annotation (e.g., `{#past}` matches any token whose morphological annotation contains "Past").

| Feature | Values | Search example | Description |
| :--- | :--- | :--- | :--- |
| `VerbForm` | Fin, Ger, Inf, Part | `{#ger}`, `{#inf}` | Finite, gerund, infinitive, participle. In this corpus, Ger marks only *being* |
| `Tense` | Past, Pres | `{#past}`, `{#pres}` | Past or present tense |
| `Aspect` | Perf, Prog | `{#perf}`, `{#prog}` | Perfect or progressive aspect |
| `Mood` | Ind | `{#ind}` | Indicative mood (`{#ind}` also matches indefinite articles and pronouns; for finite verbs use the tags `{@VBD}`, `{@VBP}`, and `{@VBZ}`) |
| `VerbType` | Mod | `{#mod}` | Marked mostly on contracted modals (*'ll*, *ca*, *wo*) and *ought*, *shall*; use `{@MD}` for all modal verbs |
| `Number` | Sing, Plur | `{#sing}`, `{#plur}` | Singular or plural |
| `Person` | 1, 2, 3 | `{#person}` | 1st, 2nd, or 3rd person |
| `Case` | Acc, Nom | `{#nom}`, `{#acc}` | Nominative or accusative case |
| `Gender` | Fem, Masc, Neut | `{#fem}`, `{#masc}` | Grammatical gender (pronouns) |
| `Degree` | Pos, Cmp, Sup | `{#sup}` | Positive, comparative, superlative. `{#cmp}` also matches every coordinating conjunction (see `ConjType`); use <code>{@JJR&#124;RBR}</code> for comparatives |
| `Definite` | Def, Ind | `{#def}` | Definite or indefinite article |
| `PronType` | Art, Dem, Ind, Prs, Rel | `{#dem}`, `{#rel}` | Article, demonstrative, indefinite, personal, relative |
| `Poss` | Yes | `{#poss}` | Possessive |
| `Reflex` | Yes | `{#reflex}` | Reflexive pronoun |
| `Polarity` | Neg | `{#neg}` | Negative polarity (*not*) |
| `NumType` | Card, Mult, Ord | `{#ord}` | Cardinal, multiplicative, ordinal |
| `Foreign` | Yes | `{#foreign}` | Foreign word |
| `ConjType` | Cmp | `{#conjtype}` | Coordinating conjunction (*and*, *but*, *or*); the value is Cmp for all of them |

!!! note "Passive voice"
    spaCy's `en_core_web_lg` model does not annotate passive voice in the morphological features for English. Use dependency labels instead: `{@auxpass}` (passive auxiliary) or `{@nsubjpass}` (passive nominal subject).

---

## Named entity types

Named entities are recognized by spaCy's named entity recognizer. Search for them with `%TYPE` (e.g., `%PERSON`, `say %ORG`). See [Search for named entities](named-entity-search.md).

| Type | Description | Examples |
| :--- | :--- | :--- |
| `PERSON` | People, including fictional | *Obama, Einstein, Hamlet* |
| `ORG` | Organizations, companies, agencies | *Google, the UN, NASA* |
| `GPE` | Countries, cities, states | *France, New York, California* |
| `LOC` | Non-GPE locations: mountains, bodies of water | *the Alps, the Pacific, Antarctica* |
| `FAC` | Facilities: buildings, airports, highways | *the Eiffel Tower, JFK Airport* |
| `NORP` | Nationalities, religious/political groups | *American, Buddhist, Republican* |
| `DATE` | Absolute or relative dates/periods | *tomorrow, last year, 2024* |
| `TIME` | Times shorter than a day | *3 o'clock, this morning* |
| `MONEY` | Monetary values | *$5, 2 million euros* |
| `PERCENT` | Percentages | *fifty percent, 10%* |
| `QUANTITY` | Measurements: weight, distance, etc. | *5 kg, 2 miles, 100 degrees* |
| `CARDINAL` | Numerals not covered by other types | *five, hundred, 42* |
| `ORDINAL` | Ordinal numbers | *first, 42nd, third* |
| `EVENT` | Named events | *World War II, the Olympics* |
| `WORK_OF_ART` | Titles of works | *Hamlet, Mona Lisa* |
| `PRODUCT` | Products, vehicles, foods | *iPhone, Boeing 747* |
| `LAW` | Named documents of law | *the Magna Carta, GDPR* |
| `LANGUAGE` | Named languages | *English, Mandarin, Arabic* |

---

## Advanced search syntax summary

This table lists the notation of advanced search. See [Advanced search query syntax](advanced-search-query-syntax.md) for details and examples.

| Syntax | Description | Example |
| :--- | :--- | :--- |
| `word` | Surface form search | `help` |
| `[lemma]` | Lemma (base form) search | `[be]` → am, is, are, was, were, been, being |
| `['s]` | Possessive *'s* (lemma 's) | `{propn} ['s]` |
| `word{pos}` | Surface + POS filter | `help{verb}`, `help{noun}` |
| `[lemma]{pos}` | Lemma + POS filter | `[help]{noun}` |
| `{pos}` | POS-only search | `{propn}` (any proper noun) |
| `{@tag_or_dep}` | Fine-grained tag or dependency | `{@VBG}` (gerund), `{@nsubj}` (subject) |
| `{#morph}` | Morphological feature | `{#past}` (past tense), `{#plur}` (plural) |
| `{-pos}` | Negative POS filter | `{-verb}` (not a verb) |
| `-word` | Negative word match | `-the` |
| <code>a&#124;b</code> | OR alternatives | <code>help&#124;assist</code> |
| `prefix+` | Prefix match | `un+` → un..., under..., until... |
| `+suffix` | Suffix match | `+ness` → happiness, business |
| `{}` or `-_` | Wildcard (exactly one word) | `[make] {} {noun}` |
| `*` | Wildcard (zero or more words) | `to * surprise` |
| `_` | Noun chunk placeholder | `[give] _ _` |
| `_{COND}` | Typed noun chunk (root-token condition: POS, `%TYPE`, `[lemma]`, <code>[a&#124;b]</code>, `=N`) | `_{pron}`, `_{%PERSON}`, <code>_{[part&#124;role]}</code> |
| `^` | Start of sentence | `^ however` |
| `%TYPE` | Named entity search | `%PERSON`, `say %ORG` |
