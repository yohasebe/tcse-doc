# アドバンスト・サーチのクエリ構文

このページでは、TCSE のアドバンスト・サーチで使えるクエリ構文を説明します。すべてのトランスクリプトは [spaCy](https://spacy.io/) 3.8（`en_core_web_lg`）で解析しています。

## 記法

| 目的 | 記法 | 例 |
| :--- | :--- | :--- |
| レンマ（基本形） | `[LEMMA]` | `[be]`, `[help]` |
| 品詞 | `{POS}` | `{n}`, `{v}`, `{adj}` |
| 表層形 + 品詞 | `SURFACE{POS}`（スペースなし） | `help{v}`, `help{-v}` |
| レンマ + 品詞 | `[LEMMA]{POS}`（スペースなし） | `[help]{n}`, `[be]{v}` |
| 否定品詞 | `{-POS}` | `help{-v}`（動詞でない help） |
| 依存関係 / タグ | `{@DEP}` | `{@nsubj}`, `{@auxpass}` |
| 形態素情報 | `{#MORPH}` | `{#past}`, `{#tense=past}` |
| 固有表現 | `%ENTITY` | `%PERSON`, `%ORG`, `%GPE` |
| 論理和（OR） | <code>A&#124;B</code> | <code>[news&#124;paper&#124;article]</code> |
| AND 条件（否定） | `A&B` | `-word1&word2` |
| 文の先頭 | `^` | `^ having {v}` |
| 否定 | `-WORD` | `-rid` |
| 前方一致 | `PREFIX+` | `un+ {adj}` |
| 後方一致 | `+SUFFIX` | `+ness` |
| 名詞チャンク | `_` | `[give] _ _` |
| 型付き名詞チャンク | `_{COND}` | `[give] _{pron} _` |
| ワイルドカード（1語） | `{}` または `-_` | `to {} surprise` |
| ワイルドカード（0語以上） | `*` | `to * surprise` |

### ワイルドカード：`_` と `{}` と `*`

| 記法 | 一致するもの | 使用例 |
| :--- | :--- | :--- |
| `_` | 1つの**名詞チャンク**（複数語にまたがる場合あり） | `[give] _ _` は "give the students a chance" に一致 |
| `{}`（または `-_`） | 句読点以外の任意の**1語** | `to {} surprise` は "to my surprise", "to our surprise" に一致 |
| `*` | 0語以上の任意の語 | `to * surprise` は "to his great surprise" に一致 |

### 型付き名詞チャンク：`_{COND}`

`_` は任意の名詞チャンクに一致しますが、`_{COND}` はチャンクの**主要部（root トークン）**に条件を付けられます。条件部は通常のトークンに使う `{...}` と同じミニ言語です。

| 検索式 | 見つかるもの |
| :--- | :--- |
| `_{pron}` | 代名詞を主要部とする名詞チャンク（*me*, *them* など） |
| <code>_{noun&#124;propn}</code> | 普通名詞または固有名詞が主要部のチャンク |
| `_{-pron}` | 補集合：代名詞主要部**でない**すべての名詞チャンク |
| `_{@nsubj}` | 主要部が `nsubj` 依存関係を持つチャンク |
| `_{%PERSON}` | PERSON の固有表現を主要部とするチャンク |
| `_{[life]}` | root のレンマが *life* のチャンク |
| <code>_{[part&#124;role]}</code> | root のレンマが *part* または *role* のチャンク |

- 品詞の略記（`_{n}`, `_{pr}` など）も使えます。ただし `{a}` は避けてください。単独では*副詞*（adv）として扱われますが、`|` や `&` を含む複合条件の中では*形容詞*（adj）として扱われます。`{adj}`・`{adv}` を明示的に書くのが確実です
- `|`（OR）・`&`（AND）・`-`（否定）を組み合わせられます
- `_{X}` と `_{-X}` は、素の `_` が一致する名詞チャンクを、重なりのない2つに分けます。ただし件数は文かセグメントを数えるので、両方の種類のチャンクを含む行は両方に数えられます
- チャンク条件で**root のレンマ**を直接指定できます。`_{[life]}` はレンマ *life* を主要部とするチャンク（*a life*・*the lives we lead*）に一致します。他の条件との合成（`_{[life]&noun}`）や否定（`_{-[life]}`）も可能です。例えば `[live]{verb} _{[life]}` は同族目的語のペアを直接回収します。レンマ条件に選択肢も書けます。`_{[part|role]}` はどちらかのレンマを主要部とするチャンクに、`_{-[part|role]}` はどちらでもないチャンクに一致します
- 種類の異なる条件は論理和の中で自由に混ぜられます。`_{pron|%PERSON}` は主要部が代名詞**または** PERSON の固有表現であるチャンク、つまり人を指すチャンクに一致します
- 固有表現の型も使えます。`_{%PERSON}` は主要部のトークンが PERSON の固有表現に属するチャンクに一致し、`|` で型を組み合わせられます（`_{%PERSON|%ORG}`）。補集合 `_{-%PERSON}` は、主要部が固有表現でないチャンクも含みます。未知の型名はエラーになります

`[give|send|tell|show|offer] _ _` は、5つのレンマのいずれかの語形に名詞チャンクが2つ続く例を探します。*gave us a second chance* では、*us* と *a second chance* がそれぞれ1つのチャンクです。二重目的語構文かどうかは文脈で確かめます。

![5つの動詞のいずれかに名詞チャンクが2つ続く例](images/14.png)

*説明用の架空のデータです。コーパスのデータではありません。*

例：`[give|send|tell|show|offer] _{pron} _` は、この語順に合う二重目的語構文の候補を探します。受領者が代名詞かどうかは、最初の名詞チャンクの主要部で判定します。`_{pron}` を `_{-pron}` に替えると、受領者が代名詞でない候補を探します。

### レンマ照応：`:N` と `=N`

スロットの条件に `:N` を付けると、そのスロットが一致した語の**レンマを束縛**できます（`{verb:1}`・`[dream]{verb:1}`）。後続の名詞チャンク条件で `=N` と書くと、**root のレンマが同じ**チャンクに一致します。

| 検索式 | 見つかるもの |
| :--- | :--- |
| `{noun:1} [after] _{=1}` | N-*after*-N 型の畳語: *study after study*, *year after year* |
| `[dream]{verb:1} * _{=1}` | 同族目的語: *dream a dream* |
| `... _{=1&@dobj}` | 照応は他のチャンク条件と組み合わせ可能 |

- `:N` は通常のトークン条件（`{verb:1}`）にもレンマスロット（`[dream]{verb:1}`）にも付けられます
- 通常のトークン条件の中でも `=N` を使えます。`{adv:1} [and] {=1&adv}` は反復副詞のペア（*over and over*・*again and again*）を回収します
- `=N` は**検索式の中でそれより前に**束縛されたスロットを参照する必要があります。未束縛・前方参照、同じ `N` の重複束縛、否定形（`-=N`）は検索式のエラーになります

## 品詞タグ

検索式でよく使う品詞タグです（大文字・小文字は区別しません）。すべての品詞タグ、詳細タグ、依存関係ラベル、形態素情報の一覧は[言語アノテーション リファレンス](linguistic-reference.md)を参照してください。

| タグ | 意味 | タグ | 意味 |
| :--- | :--- | :--- | :--- |
| `{n}` | 名詞 | `{v}` | 動詞 |
| `{adj}` | 形容詞 | `{adv}` | 副詞 |
| `{p}` | 前置詞 | `{dt}` | 限定詞 |
| `{pron}` / `{pr}` | 代名詞 | `{cconj}` / `{sconj}` | 等位接続詞 / 従位接続詞 |
| `{num}` | 数詞 | `{part}` | 小辞 |
| `{intj}` | 間投詞 | `{aux}` | 助動詞 |

Universal POS の代名詞には `{pron}` または `{pr}`、Penn Treebank の詳細タグには `{@PRP}` を使います。これらは別の検索条件で、`{prp}` は品詞の短縮形ではありません。等位接続詞には `{cconj}`、従位接続詞には `{sconj}` を使い、`{conj}` は品詞の短縮形として使えません。

## 形態素情報

`{#feature}` で形態素情報を指定して検索します。値だけを書くか（`{#past}`・`{#plur}`）、素性の名前と値を `=` でつなぎます（`{#tense=past}`）。`{#reflex=yes}` や `{#mood=ind}` のように、同じ値がほかの素性にもある場合は名前も書きます。大文字と小文字は区別せず、部分一致で探します。

| 素性 | 一致するもの |
| :--- | :--- |
| `{#past}` | 過去形と過去分詞（`Tense: Past`）。過去形だけなら `{@VBD}` を使う |
| `{#mod}` | `VerbType: Mod` が付いた語。おもに *'ll*、*ca*（*can't*）、*wo*（*won't*）のような短縮形と *ought*、*shall*。*would*、*could*、*should*、*can*、*will* には付いていないので、法助動詞全体には `{@MD}` を使う |
| `{#ger}` | `VerbForm: Ger`。このコーパスでは *being* だけに付いている。*-ing* 形全般には `{@VBG}` を使う |
| `{#plur}` | 複数形の名詞・代名詞と、*these* などの限定詞（`Number: Plur`） |

!!! note "受動態について"
    spaCy の `en_core_web_lg` モデルは、英語の受動態を形態素情報としてアノテーションしません。受動態の検索には依存関係ラベルを使ってください。`{@auxpass}`（受動態助動詞）または `{@nsubjpass}`（受動態主語）。

## 固有表現検索

`%ENTITY` 記法で固有表現を検索できます。18種類の固有表現の型の一覧は[固有表現を検索する](named-entity-search.md)を参照してください。

| 例 | 一致するもの |
| :--- | :--- |
| `_{%PERSON} said` | 人名の後に "said" が続くもの |
| `%ORG` | 組織名 |
| `in %GPE` | "in" の後に国名・都市名が続くもの |
| `%DATE` | 日付表現 |

## 縮約形の扱い

アドバンスト・サーチでは、縮約形のアポストロフィに直線の `'` と曲線の `’` のどちらも使えます。`I'm` と `I’m` はどちらも自動的に `I 'm` の2語に分かれ、同じ行が見つかります。結果の英文には原文の字形が残ります。

| 入力 | 解釈 | 一致するもの |
| :--- | :--- | :--- |
| `I'm going` | `I 'm going` | *I'm going to ...* |
| `don’t` | `do n't` | *don't, don’t, Don’t* |
| `let's` | `let 's` | *let's, Let's* |
| `John's` | `John 's` | *John's* |
| `can't [be]` | `ca n't [be]` | *can't be* |

縮約形と省略していない形をまとめて探すには、レンマ記法を使います。

| 入力 | 一致するもの |
| :--- | :--- |
| `I [be]` | *I am, I'm, I was, I were* |
| `[do] n't` | *don't, doesn't, didn't* |
| `I [have]` | *I have, I've, I had* |
| `I [will]` | *I will, I'll* |

品詞を指定すると、助動詞の *'s* と所有格の *'s* を分けて探せます。*it has* の *it's* にもレンマ *be* が付くことがあります。*is* と *has* の区別は前後の文脈で確認してください。

| 入力 | 一致するもの |
| :--- | :--- |
| `it's` | *it's* のすべての用法 |
| `it 's{aux}` | *it is* または *it has* の *it's* |
| `'s{part}` | 所有格の *'s*（*Tom's book*） |
| `it [be]` | *it is, it was*、*'s* のレンマが *be* の *it's* |

!!! note "手動で分割済みの入力"
    すでにスペースで区切って入力した場合（例：`I 'm`）、二重に分割されることはありません。`I'm` と `I 'm` は同じ結果を返します。

## 使用例

| 例 | 一致する表現 |
| :--- | :--- |
| `[excite]` | *excite, excites, excited, exciting* |
| `{n}` | 普通名詞（固有名詞と代名詞を除く） |
| `{v}` | 動詞。*be* などの助動詞（`{aux}`）は含まない |
| `to * surprise` | *to our surprise, to his surprise* 等 |
| <code>[read] {dt} [news&#124;paper&#124;article]</code> | *they read these articles, reading the paper* 等 |
| `^ having {v}` | *Having started the process, Having said that* 等 |
| `[help]{n}` | an aunt offered financial *help*, we called people for *help* 等 |
| `[help]{v} {pr} {v}` | *helped us build*, *help you keep* away 等 |
| `[get] -rid of` | *get outside of, get ahead of, got tired of* 等 |
| `help{-v}` | 動詞でない *help*。ほとんどは名詞 |
| `un+ {adj}` | *un* で始まる語（*un* そのものを除く）の後に形容詞が続くもの |
| `+ness` | *ness* で終わる語（*happiness*、*business*） |
| `[give] _ _` | "give" の後に名詞チャンクが2つ続くもの（二重目的語など） |
| `_{%PERSON} said` | 人名の後に "said" が続くもの |
| `{@auxpass}` | 受動態助動詞（*was* built, *been* given） |
| `{@nsubj} [be]` | 主語の後に "be" の活用形が続くもの |
| `{#past} {#past}` | `Tense: Past` の付いたトークンが2つ連続するもの |
