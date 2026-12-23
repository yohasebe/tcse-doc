# 言語アノテーション リファレンス

すべての英語トランスクリプトは [spaCy](https://spacy.io/) 3.8（`en_core_web_lg`）で解析しています。このページは、TCSE のアドバンスト・サーチで使う言語アノテーションの一覧です。

!!! tip "クイックリンク"
    - [Universal POS タグ](#universal-pos)
    - [詳細タグ（Penn Treebank）](#fine-grained-penn-treebank)
    - [依存関係ラベル](#dep-labels)
    - [形態素情報](#morph-features)
    - [固有表現の型](#ner-types)
    - [検索構文サマリー](#search-syntax-summary)

---

## Universal POS タグ

[Universal Dependencies](https://universaldependencies.org/u/pos/) に基づく粗粒度の品詞カテゴリです。アドバンスト・サーチでは `{pos}` 記法で使用します（例：`help{verb}`、`[be]{aux}`）。

よく使うタグには**略記**が用意されています。たとえば `{verb}` の代わりに `{v}` が使えます。ただし略記 `{a}` は文脈によって扱いが変わるため避けてください。単独では `{adv}` として扱われますが、複合条件（`|`・`&`）の中では `{adj}` として扱われます。`{adj}`・`{adv}`（または `{j}`・`{r}`）を使ってください。

| タグ | 品詞 | 検索記法 | エイリアス | 種別 | 例 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `ADJ` | 形容詞 | `{adj}` | `{j}`, `{jj}` | 開放類 | *big, old, green, first* |
| `ADV` | 副詞 | `{adv}` | `{r}`, `{rb}` | 開放類 | *very, now, here, exactly* |
| `INTJ` | 間投詞 | `{intj}` | | 開放類 | *yes, oh, hello* |
| `NOUN` | 名詞 | `{noun}` | `{n}`, `{nn}` | 開放類 | *people, time, world, way* |
| `PROPN` | 固有名詞 | `{propn}` | | 開放類 | *Mary, John, London, NATO* |
| `VERB` | 動詞 | `{verb}` | `{v}`, `{vb}` | 開放類 | *run, eat, go, think, help* |
| `ADP` | 前置詞 | `{adp}` | `{p}` | 閉鎖類 | *in, to, during, of, with* |
| `AUX` | 助動詞 | `{aux}` | | 閉鎖類 | *has, is, will, should, must* |
| `CCONJ` | 等位接続詞 | `{cconj}` | `{c}` | 閉鎖類 | *and, or, but* |
| `DET` | 限定詞 | `{det}` | `{dt}` | 閉鎖類 | *the, a, every, another* |
| `NUM` | 数詞 | `{num}` | | 閉鎖類 | *one, two, three* |
| `PART` | 小辞 | `{part}` | | 閉鎖類 | *'s, not, to* |
| `PRON` | 代名詞 | `{pron}` | `{pr}` | 閉鎖類 | *I, it, my, what* |
| `SCONJ` | 従位接続詞 | `{sconj}` | | 閉鎖類 | *because, if, when, whether* |
| `PUNCT` | 句読点 | `{punct}` | | その他 | *. , ; : ! ?* |
| `SYM` | 記号 | `{sym}` | | その他 | *$, £, /* |
| `X` | その他 | `{x}` | | その他 | *etc, vitro, facto* |
| `SPACE` | 空白 | `{space}` | | その他 | *（空白）* |

---

## 詳細タグ（Penn Treebank） { #fine-grained-penn-treebank }

[Penn Treebank タグセット](https://www.ling.upenn.edu/courses/Fall_2003/ling001/penn_treebank_pos.html)に準拠した詳細品詞タグです。`{@tag}` 記法で検索できます（例：`{@VBG}` で動名詞・現在分詞）。

### 名詞

| タグ | 説明 | 例 |
| :--- | :--- | :--- |
| `NN` | 名詞（単数・不可算） | *dog, music, education* |
| `NNS` | 名詞（複数） | *dogs, children, ideas* |
| `NNP` | 固有名詞（単数） | *London, Obama, Google* |
| `NNPS` | 固有名詞（複数） | *Americans, Republicans, Olympics* |

### 動詞

| タグ | 説明 | 例 |
| :--- | :--- | :--- |
| `VB` | 動詞の原形。不定詞、命令文、助動詞の後の形 | *go, eat, run* |
| `VBD` | 動詞の過去形 | *went, ate, ran* |
| `VBG` | 動詞の -ing 形。動名詞と現在分詞。両者は区別されない | *going, eating, running* |
| `VBN` | 動詞の過去分詞。完了形や受動態などで使う形 | *gone, eaten, taken* |
| `VBP` | 動詞の現在形（三人称単数以外） | *go, eat, run* |
| `VBZ` | 動詞の現在形（三人称単数） | *goes, eats, runs* |
| `MD` | 法助動詞 | *can, could, may, might, will, would, shall, should, must* |

### 形容詞

| タグ | 説明 | 例 |
| :--- | :--- | :--- |
| `JJ` | 形容詞。原級の形容詞 | *big, green, incomprehensible* |
| `JJR` | 形容詞の比較級 | *bigger, better, larger* |
| `JJS` | 形容詞の最上級 | *biggest, best, fastest* |
| `AFX` | 接辞。語の前に付く要素。このコーパスではごくまれ | *non, quasi* |

### 副詞

| タグ | 説明 | 例 |
| :--- | :--- | :--- |
| `RB` | 副詞。not も含む | *very, now, never, not* |
| `RBR` | 副詞の比較級 | *faster, earlier, more* |
| `RBS` | 副詞の最上級 | *most* |
| `WRB` | wh 副詞 | *where, when, why, how* |

### 代名詞・限定詞

| タグ | 説明 | 例 |
| :--- | :--- | :--- |
| `PRP` | 人称代名詞。再帰代名詞も含む | *I, you, he, she, it, we, they* |
| `PRP$` | 所有を表す代名詞 | *my, your, his, her, its, our, their* |
| `WP` | wh 代名詞 | *who, what, whom* |
| `WP$` | 所有を表す wh 代名詞 | *whose* |
| `WDT` | wh 限定詞。関係代名詞の which、that も含む | *which, whichever, that* |
| `DT` | 限定詞 | *the, a, an, this, that, these* |
| `PDT` | 前限定詞。限定詞の前に置く語 | *all, such, half, quite* |
| `EX` | 存在の there。there is / are の there | *there (is/are)* |

### その他

| タグ | 説明 | 例 |
| :--- | :--- | :--- |
| `IN` | 前置詞・従位接続詞。両者は区別されない。区別は POS で見る | *in, of, by, that, if, because* |
| `CC` | 等位接続詞 | *and, or, but, nor, plus* |
| `CD` | 基数 | *one, 2, 1,000* |
| `TO` | to。不定詞の to。前置詞の to のタグはふつう IN | *to (go)* |
| `POS` | 所有格の標識 | *'s, '* |
| `RP` | 小辞（句動詞）。動詞と結びついて句動詞を作る語 | *up, off, out, in（句動詞）* |
| `UH` | 間投詞 | *oh, well, um, uh* |
| `FW` | 外国語。英語以外の語。etc も含む | *etc, vitro, facto* |
| `LS` | 箇条書きの番号。項目の番号や記号。このコーパスでは少なく、ほかの語に誤って付くこともある | — |
| `SYM` | 記号。スラッシュなど。$、£、# のタグは $ | */* |
| `HYPH` | ハイフン | *-* |
| `NFP` | 余分な句読点。文の構造に関わらない記号 | So <strong>...</strong> I left. |
| `XX` | 分類できないもの。話者を示すイニシャルや角括弧など | *[, JH* |
| `ADD` | URL・メールアドレス | *ted.com/membership* |
| `_SP` | 空白 | *（空白）* |

### 句読点と記号

| タグ | 説明 | 例 |
| :--- | :--- | :--- |
| `$` | 通貨などの記号。# も含む | $, £, # |
| `.` | 文末の句読点 | . ? ! |
| `,` | コンマ | , |
| `:` | コロン・ダッシュなど。セミコロンも含む | : ; -- |
| `` `` `` | 開きの引用符 | " |
| `''` | 閉じの引用符 | " |
| `-LRB-` | 開き括弧 | ( |
| `-RRB-` | 閉じ括弧 | ) |

---

## 依存関係ラベル { #dep-labels }

文中の語と語の統語的な依存関係を示すラベルです。`{@label}` 記法で検索できます（例：`{@nsubj}` で主語を検索）。例では、そのラベルが付く語を太字で示します。

!!! note
    `{@...}` 記法は、詳細タグと依存関係ラベルの両方を同時に検索します。たとえば `{@VBG}` は *-ing* 形（タグ）に、`{@nsubj}` は主語（依存関係）に一致します。

### 中核項

| ラベル | 説明 | 例 |
| :--- | :--- | :--- |
| `nsubj` | 名詞主語。能動文などの主語になる名詞や代名詞 | <strong>She</strong> runs. |
| `nsubjpass` | 受動文の名詞主語。受動文の主語になる名詞や代名詞 | <strong>It</strong> was built. |
| `dobj` | 直接目的語 | I see <strong>you</strong>. |
| `dative` | 間接目的語。受け手を表す語。to や for にも付く | Give <strong>me</strong> a book. |
| `attr` | 名詞句の補語。be 動詞などの補語になる名詞句など | She is a <strong>teacher</strong>. |
| `agent` | 動作主の by。受動文で動作主を導く by | built <strong>by</strong> engineers |
| `expl` | 虚辞。there is / are の there。形だけの主語で、このコーパスでは there に付く | <strong>There</strong> is a problem. |

### 節項

| ラベル | 説明 | 例 |
| :--- | :--- | :--- |
| `csubj` | 節主語。主語になる節の中心の動詞 | What she <strong>said</strong> is true. |
| `csubjpass` | 受動文の節主語。受動文の主語になる節の中心の動詞 | That he <strong>came</strong> was not expected. |
| `ccomp` | 補文（主語あり）。動詞の目的語などになる、主語のある節の動詞 | I think he <strong>left</strong>. |
| `xcomp` | 補文（主語なし）。主語が文の主語や目的語と共通の、動詞などの補部 | I want to <strong>go</strong>. |
| `acomp` | 形容詞の補語。be、look などの補語になる形容詞 | She looks <strong>happy</strong>. |
| `oprd` | 目的格補語など。目的語や主語の状態、呼び名を表す語 | It keeps me <strong>alive</strong>. |

### 修飾語

| ラベル | 説明 | 例 |
| :--- | :--- | :--- |
| `amod` | 形容詞による修飾。名詞を修飾する形容詞 | a <strong>big</strong> house |
| `advmod` | 副詞による修飾。動詞、形容詞などを修飾する副詞 | run <strong>quickly</strong> |
| `nummod` | 数による修飾。名詞を修飾する数 | <strong>three</strong> cats |
| `nmod` | 名詞による修飾。名詞を修飾する名詞など | the "<strong>File</strong>" menu |
| `npadvmod` | 副詞的な名詞句。時、量などを表し、副詞のように働く名詞 | He left <strong>yesterday</strong>. |
| `quantmod` | 数量の修飾。数を修飾する語。more than 200 の than、a hundred の a など | more <strong>than</strong> 200 people |
| `appos` | 同格。直前の名詞を言い換える名詞 | Sam, my <strong>brother</strong> |
| `acl` | 名詞を修飾する節。名詞を修飾する分詞や不定詞の句 | people <strong>living</strong> there |
| `relcl` | 関係詞節。名詞を修飾する関係詞節の動詞 | the book I <strong>read</strong> |
| `advcl` | 副詞節。動詞などを修飾する節の動詞 | If it <strong>rains</strong>, I stay. |
| `neg` | 否定。not、never など | I do <strong>not</strong> agree. |
| `det` | 限定詞。名詞に付く the、a、this など | <strong>the</strong> book |
| `predet` | 前限定詞。限定詞の前に置く語 | <strong>all</strong> the people |
| `poss` | 所有。持ち主や関係を表す語 | <strong>my</strong> book |

### 前置詞・格

| ラベル | 説明 | 例 |
| :--- | :--- | :--- |
| `prep` | 前置詞。動詞、名詞などを修飾する前置詞句の前置詞 | go <strong>to</strong> school |
| `pobj` | 前置詞の目的語 | in the <strong>house</strong> |
| `pcomp` | 前置詞の補部。前置詞の後に続く動詞の句や節など | instead of <strong>going</strong> |
| `case` | 所有格の標識。所有を表す 's や ' | John<strong>'s</strong> book |

### 等位接続・接続

| ラベル | 説明 | 例 |
| :--- | :--- | :--- |
| `conj` | 等位接続された要素。並べられた 2 つ目以降の要素 | cats and <strong>dogs</strong> |
| `cc` | 等位接続詞 | cats <strong>and</strong> dogs |
| `preconj` | 相関接続詞の前半。either A or B の either、not only A but B の not など | <strong>either</strong> A or B |
| `mark` | 従属節の標識。従属節を導く語 | <strong>because</strong> it rained |

### 動詞関連

| ラベル | 説明 | 例 |
| :--- | :--- | :--- |
| `aux` | 助動詞。不定詞の to にも付く | I <strong>have</strong> eaten. |
| `auxpass` | 受動態の助動詞。受動態を作る be や get | It <strong>was</strong> built. |
| `compound` | 複合語。後の名詞と一つの語をなす名詞など | <strong>ice</strong> cream |
| `prt` | 小辞（句動詞）。動詞と結びついて句動詞を作る語 | give <strong>up</strong> |

### その他

| ラベル | 説明 | 例 |
| :--- | :--- | :--- |
| `ROOT` | 文の中心。文全体の中心になる語。多くは主節の動詞 | She <strong>runs</strong> fast. |
| `punct` | 句読点 | Hello<strong>,</strong> world. |
| `parataxis` | 挿入節・並置。接続詞なしで添えられた節。you know、I mean など | It was, you <strong>know</strong>, hard. |
| `intj` | 間投詞 | <strong>Well</strong>, I think... |
| `dep` | 分類できない依存関係。ほかのラベルに当てはまらないもの | — |
| `meta` | 音の表示など。拍手など、字幕中の注記の一部に付く。多くは別のラベルになる | (<strong>Applause</strong>) Thank you. |

---

## 形態素情報 { #morph-features }

形態素情報は、個々のトークンの文法的な素性です。`{#feature=value}` 記法で検索できます（例：`{#tense=past}`）。`{#past}` のように値だけを書くと、その値を含むすべての注釈に一致します。

| 素性 | 値 | 検索例 | 説明 |
| :--- | :--- | :--- | :--- |
| `VerbForm` | Fin, Ger, Inf, Part | `{#ger}`, `{#inf}` | 定形、動名詞、不定詞、分詞。Fin は法助動詞にも付く。このコーパスで Ger が付くのは *being* だけ |
| `Tense` | Past, Pres | `{#past}`, `{#pres}` | 過去時制、現在時制。Past は過去分詞にも、Pres は *-ing* 形にも付く |
| `Aspect` | Perf, Prog | `{#perf}`, `{#prog}` | 完了相、進行相。Perf は過去分詞に、Prog は *-ing* 形に付く |
| `Mood` | Ind | `{#mood=ind}` | 直説法。このコーパスでは *be*、*have*、*do* の定形にだけ付き、*had* と *did* には付かない |
| `VerbType` | Mod | `{#mod}` | おもに短縮形の法助動詞（*'ll*、*ca*、*wo*）と *ought*、*shall* に付く。法助動詞全体には `{@MD}` を使う |
| `Number` | Sing, Plur | `{#sing}`, `{#plur}` | 単数、複数。Sing は *goes*、*was* などの動詞の形にも付く |
| `Person` | 1, 2, 3 | `{#person=3}` | 一人称、二人称、三人称 |
| `Case` | Acc, Nom | `{#nom}`, `{#acc}` | 主格、目的格 |
| `Gender` | Fem, Masc, Neut | `{#fem}`, `{#masc}` | 文法的性（代名詞） |
| `Degree` | Pos, Cmp, Sup | `{#degree=cmp}` | 原級、比較級、最上級 |
| `Definite` | Def, Ind | `{#definite=ind}` | 定冠詞、不定冠詞 |
| `PronType` | Art, Dem, Ind, Prs, Rel | `{#dem}`, `{#rel}` | 冠詞、指示、不定、人称、関係 |
| `Poss` | Yes | `{#poss=yes}` | 所有 |
| `Reflex` | Yes | `{#reflex=yes}` | 再帰代名詞 |
| `Polarity` | Neg | `{#polarity=neg}` | 否定極性（*not*、*n't*） |
| `NumType` | Card, Mult, Ord | `{#numtype=card}` | 基数、回数、序数。このコーパスでは Mult は *once* だけに付く。Ord は箇条書きの番号（`LS`）とされた語に付き、*first* などにはほとんど付かない |
| `Foreign` | Yes | `{#foreign=yes}` | 外国語 |
| `ConjType` | Cmp | `{#conjtype=cmp}` | 等位接続詞（*and*、*but*、*or*）。値はどれも Cmp |
| `PunctType` | Brck, Comm, Dash, Peri, Quot | `{#puncttype=quot}` | 括弧、コンマ、ダッシュ、文末の記号、引用符 |
| `PunctSide` | Fin, Ini | `{#punctside=ini}` | 閉じる記号、開く記号 |
| `Hyph` | Yes | `{#hyph=yes}` | `AFX` とされた接頭辞。このコーパスではごくまれ |

!!! note "受動態について"
    spaCy の `en_core_web_lg` モデルは、英語の形態素情報として受動態をアノテーションしません。受動態を検索するには、依存関係ラベルの `{@auxpass}`（受動態助動詞）や `{@nsubjpass}`（受動態の主語）を使用してください。

---

## 固有表現の型 { #ner-types }

spaCy の NER モデルが認識する固有表現です。`%TYPE` 記法で検索できます（例：`%PERSON`、`say %ORG`）。[固有表現を検索する](named-entity-search.md)を参照してください。

| 型 | 説明 | 例 |
| :--- | :--- | :--- |
| `PERSON` | 人物（架空含む） | *Obama, Einstein, Shakespeare* |
| `ORG` | 組織、企業、機関 | *Google, the UN, NASA* |
| `GPE` | 国、都市、州 | *France, New York, California* |
| `LOC` | GPE 以外の場所：山、水域 | *the Pacific, Africa, Antarctica* |
| `FAC` | 施設：建物、空港、高速道路 | *the Eiffel Tower, the White House* |
| `NORP` | 国籍、宗教・政治グループ | *American, Buddhist, Republican* |
| `DATE` | 絶対・相対的な日付や期間 | *tomorrow, last year, 2024* |
| `TIME` | 1日より短い時間 | *3 o'clock, this morning* |
| `MONEY` | 金額 | *$5, 2 million euros* |
| `PERCENT` | パーセンテージ | *50 percent, 10%* |
| `QUANTITY` | 測定値：重量、距離など | *5 kg, 2 miles, 100 degrees* |
| `CARDINAL` | 他の型に該当しない数詞 | *one, two, thousands* |
| `ORDINAL` | 序数 | *first, second, third* |
| `EVENT` | イベント名 | *World War II, the Olympics* |
| `WORK_OF_ART` | 作品名 | *the Bible, Star Trek* |
| `PRODUCT` | 製品、車両、食品 | *PowerPoint, Voyager* |
| `LAW` | 法律名 | *the Constitution, the Paris Agreement* |
| `LANGUAGE` | 言語名 | *English, Mandarin, Arabic* |

---

## 検索構文サマリー { #search-syntax-summary }

アドバンスト・サーチで使用可能なすべての検索記法のクイックリファレンスです。詳しい使い方と例については[アドバンスト・サーチのクエリ構文](advanced-search-query-syntax.md)を参照してください。

| 構文 | 説明 | 例 |
| :--- | :--- | :--- |
| `word` | 表層形検索 | `help` |
| `[lemma]` | レンマ（基本形）検索 | `[be]` → am, is, are, was, were, been, being |
| `['s]` | レンマ *'s*。主に所有格 | `{propn} ['s]` |
| `word{pos}` | 表層形＋品詞フィルタ | `help{verb}`, `help{noun}` |
| `[lemma]{pos}` | レンマ＋品詞フィルタ | `[help]{noun}` |
| `{pos}` | 品詞のみ検索 | `{propn}`（任意の固有名詞） |
| `{@tag_or_dep}` | 詳細タグまたは依存関係 | `{@VBG}`（*-ing* 形）, `{@nsubj}`（主語） |
| `{#morph}` | 形態素情報 | `{#tense=past}`（過去形と過去分詞）, `{#plur}`（複数形） |
| `{-pos}` | 否定品詞フィルタ | `{-verb}`（動詞でない） |
| `-word` | 否定語一致 | `-the` |
| <code>a&#124;b</code> | OR（選択肢） | <code>help&#124;assist</code> |
| `prefix+` | 前方一致 | `un+` → un..., under..., until... |
| `+suffix` | 後方一致 | `+ness` → happiness, business |
| `{}` または `-_` | ワイルドカード（ちょうど1語） | `[make] {} {noun}` |
| `*` | ワイルドカード（0語以上） | `to * surprise` |
| `_` | 名詞チャンクプレースホルダー | `[give] _ _` |
| `_{COND}` | 型付き名詞チャンク（root トークンへの条件：品詞・`%TYPE`・`[lemma]`・<code>[a&#124;b]</code>・`=N`） | `_{pron}`, `_{%PERSON}`, <code>_{[part&#124;role]}</code> |
| `^` | 文の先頭 | `^ however` |
| `%TYPE` | 固有表現検索 | `%PERSON`, `say %ORG` |
