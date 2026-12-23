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
| `VB` | Verb, base form. Used in infinitives, imperatives and after modals | *go, eat, run* |
| `VBD` | Verb, past tense | *went, ate, ran* |
| `VBG` | Verb, -ing form. Gerunds and present participles, which are not distinguished | *going, eating, running* |
| `VBN` | Verb, past participle. The form used in perfects, passives and so on | *gone, eaten, taken* |
| `VBP` | Verb, present, not third person singular | *go, eat, run* |
| `VBZ` | Verb, present, third person singular | *goes, eats, runs* |
| `MD` | Modal auxiliary | *can, could, may, might, will, would, shall, should, must* |

### Adjectives

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `JJ` | Adjective. An adjective in the positive degree | *big, green, incomprehensible* |
| `JJR` | Adjective, comparative | *bigger, better, faster* |
| `JJS` | Adjective, superlative | *biggest, best, fastest* |
| `AFX` | Affix. An element placed before a word | *e.g., "anti" in "anti-war"* |

### Adverbs

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `RB` | Adverb. Includes not | *very, well, quickly, never* |
| `RBR` | Adverb, comparative | *faster, better, more* |
| `RBS` | Adverb, superlative | *fastest, best, most* |
| `WRB` | Wh-adverb | *where, when, why, how* |

### Pronouns and determiners

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `PRP` | Personal pronoun. Includes reflexive pronouns | *I, you, he, she, it, we, they* |
| `PRP$` | Possessive pronoun | *my, your, his, her, its, our, their* |
| `WP` | Wh-pronoun | *who, what, whom* |
| `WP$` | Possessive wh-pronoun | *whose* |
| `WDT` | Wh-determiner. Includes the relative pronouns which and that | *which, that, what* |
| `DT` | Determiner | *the, a, an, this, that, these* |
| `PDT` | Predeterminer. A word placed before a determiner | *all, both, half* |
| `EX` | Existential there. The there of there is / are | *there (is/are)* |

### Other

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `IN` | Preposition or subordinating conjunction. The two are not distinguished here. The POS column tells them apart | *in, of, by, that, if, because* |
| `CC` | Coordinating conjunction | *and, or, but, nor, yet* |
| `CD` | Cardinal number | *one, 2, 1,000* |
| `TO` | to. Such as the infinitive to | *to (go), to (the store)* |
| `POS` | Possessive ending | *'s, '* |
| `RP` | Particle of a phrasal verb. A word that forms a phrasal verb with a verb | *up, off, out, in (phrasal verbs)* |
| `UH` | Interjection | *oh, well, um, uh* |
| `FW` | Foreign word. A word from a language other than English | *de, la, von* |
| `LS` | List item marker. The number or sign of an item in a list | *1., 2., a., b.* |
| `SYM` | Symbol | *$, %, +, =* |
| `HYPH` | Hyphen | *-* |
| `NFP` | Superfluous punctuation. A mark that plays no part in the structure of the sentence | *..., --* |
| `XX` | Unclassified. Speaker initials, square brackets and so on | *unanalyzable tokens* |
| `ADD` | Web or email address | *user@example.com* |
| `_SP` | White space | *whitespace* |

### Punctuation and signs

| Tag | Description | Examples |
| :--- | :--- | :--- |
| `$` | Currency and similar signs. Includes # | $, £, # |
| `.` | Sentence-final punctuation | . ? ! |
| `,` | Comma | , |
| `:` | Colon, dash and similar marks. Includes semicolons | : ; -- |
| `` `` `` | Opening quotation mark | " |
| `''` | Closing quotation mark | " |
| `-LRB-` | Opening bracket | ( |
| `-RRB-` | Closing bracket | ) |

---

## Dependency labels

Dependency labels show how the words of a sentence relate to each other. Search for them with `{@label}` (e.g., `{@nsubj}` for nominal subjects). A label belongs to the central word of a phrase or clause, shown in bold in the examples.

!!! note
    The `{@...}` notation searches both fine-grained tags and dependency labels simultaneously. For example, `{@VBG}` matches gerunds (tag) while `{@nsubj}` matches nominal subjects (dependency).

### Core arguments

| Label | Description | Example |
| :--- | :--- | :--- |
| `nsubj` | Nominal subject. The noun or pronoun that is the subject of an active clause | <strong>She</strong> runs. |
| `nsubjpass` | Nominal subject of a passive. The noun or pronoun that is the subject of a passive clause | <strong>It</strong> was built. |
| `dobj` | Direct object | I see <strong>you</strong>. |
| `dative` | Indirect object. The word for the recipient. Also given to to and for | Give <strong>me</strong> a book. |
| `attr` | Nominal complement. A noun that is the complement of be and similar verbs | She is a <strong>teacher</strong>. |
| `agent` | Agentive by. The by that introduces the agent of a passive | built <strong>by</strong> engineers |
| `expl` | Expletive. The there of there is / are. A subject in form only, always there in this corpus | <strong>There</strong> is a problem. |

### Clausal arguments

| Label | Description | Example |
| :--- | :--- | :--- |
| `csubj` | Clausal subject. The main verb of a clause that serves as a subject | What she <strong>said</strong> is true. |
| `csubjpass` | Clausal subject of a passive. The main verb of a clause that is the subject of a passive clause | That he <strong>came</strong> was not expected. |
| `ccomp` | Complement clause with its own subject. The verb of a clause that serves as the object of a verb and so on | I think he <strong>left</strong>. |
| `xcomp` | Complement without its own subject. A complement whose subject is the subject or object of the main verb | I want to <strong>go</strong>. |
| `acomp` | Adjectival complement. An adjective that is the complement of be, look and similar verbs | She looks <strong>happy</strong>. |
| `oprd` | Object predicate. A word for the state or name of the object or subject | I consider him <strong>smart</strong>. |

### Modifiers

| Label | Description | Example |
| :--- | :--- | :--- |
| `amod` | Adjectival modifier. An adjective that modifies a noun | a <strong>big</strong> house |
| `advmod` | Adverbial modifier. An adverb that modifies a verb, adjective and so on | run <strong>quickly</strong> |
| `nummod` | Numeric modifier. A number that modifies a noun | <strong>three</strong> cats |
| `nmod` | Nominal modifier. A noun or similar word that modifies a noun | the <strong>"File"</strong> menu |
| `npadvmod` | Noun phrase used as an adverb. A noun for time, amount and so on that works like an adverb | He left <strong>yesterday</strong>. |
| `quantmod` | Quantifier modifier. A word that modifies a number | <strong>about</strong> 200 |
| `appos` | Appositional modifier. A noun that restates the noun before it | Sam, my <strong>brother</strong> |
| `acl` | Clause modifying a noun. A participle or infinitive phrase that modifies a noun | people <strong>living</strong> there |
| `relcl` | Relative clause. The verb of a relative clause that modifies a noun | the book I <strong>read</strong> |
| `advcl` | Adverbial clause. The verb of a clause that modifies a verb and so on | If it <strong>rains</strong>, I stay. |
| `neg` | Negation. Such as not and never | I do <strong>not</strong> agree. |
| `det` | Determiner. A word such as the, a or this attached to a noun | <strong>the</strong> book |
| `predet` | Predeterminer. A word placed before a determiner | <strong>all</strong> the people |
| `poss` | Possessor. A word for the owner of the noun | <strong>my</strong> book |

### Prepositions and case

| Label | Description | Example |
| :--- | :--- | :--- |
| `prep` | Preposition. The preposition of a phrase that modifies a verb, noun and so on | go <strong>to</strong> school |
| `pobj` | Object of a preposition | in the <strong>house</strong> |
| `pcomp` | Complement of a preposition. A verb phrase or clause that follows a preposition | instead of <strong>going</strong> |
| `case` | Possessive marker. The 's that shows possession | John<strong>'s</strong> book |

### Coordination and connectors

| Label | Description | Example |
| :--- | :--- | :--- |
| `conj` | Conjunct. The second and later items of a coordination | cats and <strong>dogs</strong> |
| `cc` | Coordinating conjunction | cats <strong>and</strong> dogs |
| `preconj` | First part of a paired conjunction. Such as either in either A or B | <strong>either</strong> A or B |
| `mark` | Subordinate clause marker. A word that introduces a subordinate clause | <strong>because</strong> it rained |

### Verbal

| Label | Description | Example |
| :--- | :--- | :--- |
| `aux` | Auxiliary. Also given to the infinitive to | I <strong>have</strong> eaten. |
| `auxpass` | Passive auxiliary. The be or get that forms a passive | It <strong>was</strong> built. |
| `compound` | Compound. A noun or similar word that forms one word with the noun after it | <strong>ice</strong> cream |
| `prt` | Particle of a phrasal verb. A word that forms a phrasal verb with a verb | give <strong>up</strong> |

### Other

| Label | Description | Example |
| :--- | :--- | :--- |
| `ROOT` | Center of the sentence. The central word of the sentence, usually the verb of the main clause | She <strong>runs</strong> fast. |
| `punct` | Punctuation | Hello<strong>,</strong> world. |
| `parataxis` | Inserted or juxtaposed clause. A clause added without a conjunction, such as you know and I mean | It was, you <strong>know</strong>, hard. |
| `intj` | Interjection | <strong>Well</strong>, I think... |
| `dep` | Unclassified dependency. A relation that fits no other label | — |
| `meta` | Sound label. Applause, laughter and so on written in the captions | (<strong>Applause</strong>) |

---

## Morphological features

Morphological features are grammatical properties of individual tokens. Search for them with `{#feature=value}` (e.g., `{#tense=past}`). A value alone, as in `{#past}`, matches any annotation that contains it.

| Feature | Values | Search example | Description |
| :--- | :--- | :--- | :--- |
| `VerbForm` | Fin, Ger, Inf, Part | `{#ger}`, `{#inf}` | Finite, gerund, infinitive, participle. In this corpus, Ger marks only *being* |
| `Tense` | Past, Pres | `{#past}`, `{#pres}` | Past or present tense |
| `Aspect` | Perf, Prog | `{#perf}`, `{#prog}` | Perfect or progressive aspect |
| `Mood` | Ind | `{#mood=ind}` | Indicative mood |
| `VerbType` | Mod | `{#mod}` | Marked mostly on contracted modals (*'ll*, *ca*, *wo*) and *ought*, *shall*; use `{@MD}` for all modal verbs |
| `Number` | Sing, Plur | `{#sing}`, `{#plur}` | Singular or plural |
| `Person` | 1, 2, 3 | `{#person=3}` | 1st, 2nd, or 3rd person |
| `Case` | Acc, Nom | `{#nom}`, `{#acc}` | Nominative or accusative case |
| `Gender` | Fem, Masc, Neut | `{#fem}`, `{#masc}` | Grammatical gender (pronouns) |
| `Degree` | Pos, Cmp, Sup | `{#degree=cmp}` | Positive, comparative, superlative |
| `Definite` | Def, Ind | `{#definite=ind}` | Definite or indefinite article |
| `PronType` | Art, Dem, Ind, Prs, Rel | `{#dem}`, `{#rel}` | Article, demonstrative, indefinite, personal, relative |
| `Poss` | Yes | `{#poss=yes}` | Possessive |
| `Reflex` | Yes | `{#reflex=yes}` | Reflexive pronoun |
| `Polarity` | Neg | `{#polarity=neg}` | Negative polarity (*not*) |
| `NumType` | Card, Mult, Ord | `{#numtype=card}` | Cardinal, multiplicative, ordinal. In this corpus Mult marks only *once*, and Ord marks list item markers, not words such as *first* |
| `Foreign` | Yes | `{#foreign=yes}` | Foreign word |
| `ConjType` | Cmp | `{#conjtype=cmp}` | Coordinating conjunction (*and*, *but*, *or*); the value is Cmp for all of them |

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
