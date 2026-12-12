# 構文情報を確認する

結果の行のテキストをクリックすると、そのセグメントの詳細が開きます。

![結果の行のテキスト](images/12.svg)

![セグメントの詳細](images/13.png)

*トークのタイトルは説明用の架空のものです。文とその解析はコーパスのデータです。*

表にはトークンごとに1列があります。すべてのトランスクリプトは [spaCy](https://spacy.io/) 3.8（`en_core_web_lg`）で解析しています。

| 行 | 内容 |
| :--- | :--- |
| **Surface** | トランスクリプトに現れる語形 |
| **Lemma** | 基本形 |
| **POS** | Universal の品詞（noun、verb、adj など） |
| **Tag** | Penn Treebank の詳細なタグ（NN、VBZ、JJ など） |
| **Dependency** | 依存関係（nsubj、dobj、prep など） |
| **Morph** | 形態素情報（Number、Tense、VerbForm など） |
| **Entity** / **Entity Type** | トークンが固有表現の一部であるときの、その情報 |
| **Noun Chunk** | 矢印は名詞チャンクの最初のトークンを示し、網掛けがチャンクの範囲を示します |
| **Freq** | 同じ語形・レンマ・品詞の組み合わせがコーパスに現れる回数 |
| **PerMil** | 同じ頻度を100万トークンあたりで示した値 |

表の下には、そのセグメントの各言語の翻訳が並びます。

タグ、依存関係、形態素情報の一覧は[言語アノテーション リファレンス](../searching-for-words/linguistic-reference.md)を参照してください。
