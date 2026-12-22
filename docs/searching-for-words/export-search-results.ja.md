# 検索結果をエクスポートする

トランスクリプトの検索結果をデータファイルとして保存し、表計算ソフトやプログラムで分析できます。

## エクスポートのしかた

1. トランスクリプトを検索する（通常の検索、アドバンスト・サーチ、対訳テキストの検索）
2. 結果の上の **TSV** か **JSON** をクリックする

![結果の上の TSV と JSON のボタン](images/19.png)

ファイルに入るのは**画面に表示しているページ**（最大200件）です。ほかのページも保存するには、ページ番号または左右の矢印でそのページに移り、もう一度エクスポートします。

## エクスポート形式

### TSV（ZIP ダウンロード）

次の2つのファイルを含む ZIP アーカイブがダウンロードされます。

- **data.tsv** — タブ区切りテキストファイル（Excel 対応の BOM 付き UTF-8）。各行が1つの検索ヒットに対応し、全データ項目が列として含まれます。
- **metadata.json** — 検索式、総ヒット数、結果の順序、ライセンス情報などのメタデータ。

表計算ソフト（Excel、Google スプレッドシートなど）で開くときに使います。

### JSON（単一ファイルダウンロード）

メタデータとデータの両方を含む単一の JSON ファイルがダウンロードされます。

```json
{
  "metadata": { "export_format_version": 3, "query": "...", "total_hits": 1234, ... },
  "data": [ { "talk_id": 1, "match": "...", ... }, ... ]
}
```

Python や R などで処理するときに使います。

## メタデータ

JSON の `metadata` と ZIP 内の `metadata.json` には、`export_format_version`（現在は **3**）と、ファイルの出どころを示す4つのオブジェクトが入ります。

| オブジェクト | 内容 |
| :--- | :--- |
| `corpus` | `talks`（コーパスのトーク数）、`updated_at`（コーパスのデータが最後に変わった日時・UTC）、`updating`（データ更新中なら `true`） |
| `app_version` | サイトに表示されているアプリケーションのバージョン |
| `conditions` | 実行された検索の条件: `text`、`advanced`、`search`、`if_talk`、`target`、`translation_language`（言語コードまたは `null`）、`video_types`（コードではなく名前）、`allow_en_only`、`randomize`、`seed`（**乱数シード** の100倍。0.5 なら `50.0`）、`offset`、`uilang` |
| `observation` | `total_hits` とその単位 `count_unit`（`segment` か `sentence`）、`returned_rows` とその単位 `row_unit`、`page`、`page_size`、`evaluated_at`（UTC） |

`total_hits` は条件ではなく観測値です。エクスポートする行と同じものを数えるので、アドバンスト・サーチで1つのセグメントや文に複数回一致したときは1件と数えます。`match`・`pos`・`lemma`・`dep` の列は、その行の最初の一致を表します。

### 古いファイル

以前の版のファイルには次の違いがあります。新しいファイルと併せて使うときは、これらの項目をそろえるか、結果をもう一度エクスポートしてください。

- **`count_unit` が `match_start`**（アドバンスト・サーチの古いファイル）：`total_hits` は行ではなく一致の数です。
- **バージョン 2**：`corpus`・`app_version`・`conditions`・`observation` がありません。
- **`export_format_version` のないファイル**：2つの `context_before_*` の内容が逆で、`translation_context_before_*` も同様です。`translation_lang` は JSON ではオブジェクト、TSV では Ruby のハッシュ表現です。

## データ項目

エクスポートされる各ヒットには以下の項目が含まれます：

| 項目 | 説明 |
| :--- | :--- |
| talk_id | トーク ID |
| talk_title | TED トークのタイトル |
| speaker | スピーカー名 |
| year | トークの収録年（収録日から取得）。公開年ではありません。 |
| video_type | トークの種類（例：「TED Stage Talk」「TEDx Talk」「TED-Ed Original」） |
| talk_duration | トーク全体の長さ（秒） |
| talk_url | ted.com のトーク URL |
| segment_id | ヒットした単位の ID。検索の単位がセグメントのときはセグメント ID、文のときは文 ID（別のテーブルのもの）。どちらかはメタデータの `conditions.target` で分かる |
| match | 通常検索では検索語。英語の通常検索でアポストロフィを含む場合は、最初に一致した箇所の原文。アドバンスト・サーチでは、最初の一致に含まれる語を小文字にして空白で区切ったもの。名詞チャンクや固有表現は全語を含み、`*` で飛ばした語は含まない |
| segment_text | 一致を含むセグメントの全文 |
| segment_position | トーク内の位置（例：「42/187」） |
| start_time | セグメントの開始時間（秒） |
| duration | セグメントの持続時間（秒） |
| context_before_1 | 一致の1つ前のセグメント |
| context_before_2 | 一致の2つ前のセグメント |
| context_after_1 | 一致の1つ後のセグメント |
| context_after_2 | 一致の2つ後のセグメント |

### アドバンスト・サーチの追加項目

例えば、原文の `I’m` は `segment_text` ではそのまま、`match` では `i 'm` となります。次の項目も `match` の語順に並びます。

| 項目 | 説明 |
| :--- | :--- |
| pos | `match` の各語の品詞（空白区切り） |
| lemma | `match` の各語のレンマ（基本形、空白区切り） |
| dep | `match` の各語の依存関係ラベル（空白区切り） |

### 対訳の追加項目

対訳言語を選ぶと、次の項目が加わります。対訳のないトークも検索に含めた場合、内容が空の対訳も対訳なしとして扱い、言語コード以外の対訳欄は空になります。

| 項目 | 説明 |
| :--- | :--- |
| translation_lang | 対訳言語のコードの文字列（例：`"ja"`） |
| translation_segment | 一致したセグメントの翻訳テキスト |
| translation_context_before_1 | 1つ前のセグメントの翻訳 |
| translation_context_before_2 | 2つ前のセグメントの翻訳 |
| translation_context_after_1 | 1つ後のセグメントの翻訳 |
| translation_context_after_2 | 2つ後のセグメントの翻訳 |

## ページとファイル名

一回のエクスポートに入るのは、画面に表示しているのと同じ1ページ分です。コーパスが変わっていなければ、同じページからは同じデータが得られます。**結果をシャッフル** のチェックを外していればトークの順で、入れていれば同じ **乱数シード** で同じ順になります。ある検索の結果をすべて集めるには、ページを順にエクスポートします。

ファイル名には日付、時刻、ページ番号が入ります（例：`tcse_export_20261211_153012_p3.zip`）。

メタデータには、上の形式3のオブジェクトのほかに次の項目があります。

- `query`、`search_mode`（`regular`、`advanced`、`translation` のどれか）
- `total_hits`、`exported_count`（このファイルの件数。最大200）、`page`、`total_pages`
- `randomized`：結果がランダムな順か
- `license` と `exported_at`

同じ検索をもう一度実行するには `conditions` を使います。`app_version` と `corpus.updated_at` を見れば、その後にアプリケーションやコーパスが変わったかが分かります。変わっていれば、結果が異なることがあります。

エクスポートの後、ボタンは5秒間使えなくなります。ボタンの上でポインタを止めるか、キーボードでフォーカスを移すと、画面左下に残りの秒数が表示されます。

## ライセンス

エクスポートされるデータには TED トークのトランスクリプトが含まれており、**Creative Commons BY-NC-ND 4.0** ライセンスに基づいて使用されています。メタデータファイルにはライセンス表示が含まれます。エクスポートデータは**研究・教育目的のみ**を対象としています。
