# TCSE Documentation

![TCSE Logo](images/tcse-logo.png){ width="360" }

This is a user guide for [TED Corpus Search Engine](https://yohasebe.com/tcse) (TCSE).

TCSE is a search engine specializing in exploring transcripts of TED Talks. It has been created for educational and scientific purposes. TCSE uses data provided by TED under the Creative Commons BY-NC-ND license, but it is **not** an official service of TED.

## Current version

- **Version**: 15.0.2
- **Talks**: 6,707 TED Talks
- **Languages**: 34 translation languages
- **NLP Engine**: spaCy 3.8 (`en_core_web_lg`)
- **Talk data compiled**: December 22, 2026

## How to cite TCSE

When you refer to TCSE in published work, cite the articles below:

> Hasebe, Yoichiro. 2015. Design and implementation of an online corpus of presentation transcripts of TED Talks. *Procedia: Social and Behavioral Sciences* 198(24). 174–182.
>
> 長谷部陽一郎 (Hasebe, Yoichiro). 2018. TED Corpus Search Engine: TED Talks を教育と研究に活用するためのプラットフォーム [TED Corpus Search Engine: A platform for using TED Talks in research and education]. 『英語コーパス研究』(*English Corpus Studies*) 25. 159–172.

!!! note "Reporting the corpus size and version"

    The figures in those articles describe the system **at the time of writing**. When you state the size or version of the corpus you used, take the values from the **Current version** section above rather than from the articles, and give the date on which you ran your searches.

    See [Advanced search query syntax](searching-for-words/advanced-search-query-syntax.md) for the current query syntax.


See the [Changelog](changelog.md) for the list of changes.

## Features

- **Full-text search** across all TED Talk transcripts
- **Advanced search** by POS tags, lemmas, dependency relations, morphological features, and named entities
- **Typed noun-chunk slots** — Constrain and cross-reference phrase-level slots (`_{pron}`, `_{%PERSON}`, `_{[life]}`, lemma echo `:N`/`=N`)
- **KWIC concordance view** with the search word centered
- **Collocation mode** — N-gram frequency (1-gram to 4-gram), collocation statistics, and network visualization
- **Construction search** for 1,167 grammatical patterns (idioms, phrasal verbs, etc.)
- **34 translation languages**, with search in translated text
- **Multilingual UI** — English, Japanese, Chinese, and Korean
- **HTML5 video player** with segment-level playback and a pause after each segment
- **Text highlighting** for keywords (TF-IDF) and discourse markers
- **Export** of search results as TSV or JSON

## Related blog posts

For articles about TCSE features, updates, and use cases, see the [TCSE tag on the developer's blog](https://yohasebe.com/tags/tcse/).

## Developer

TCSE and this documentation are developed and maintained by [Yoichiro Hasebe](https://yohasebe.com) (`yohasebe@gmail.com`)
