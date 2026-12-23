# はじめの一歩

TCSE は TED トークのトランスクリプトを検索します。ヒットした箇所はトーク内の位置を保持しているので、前後の文脈を読み、翻訳を表示し、その言葉が話された瞬間から動画を再生できます。

このページは、最初の検索から動画の再生までをひととおりたどる案内です。以降のページは操作ごとに分かれているので、必要な機能があるときに戻ってきてください。

ヘッダーのタブで **検索**、**コロケーション**、**熟語・構文** を切り替えます。**UI 言語** で画面の言語を変えると、対訳言語の名前と並び順も変わります。**表示** メニューでは、外観を **明**、**暗**、**OS に従う** から、密度を **ゆったり**、**詰める** から、文字サイズを **標準**、**大きめ** から選べます。

検索前のページの左には **TCSEについて**、**コーパスの情報**、**動画再生画面の仕様** が並び、右には **アドバンスト・サーチの記法** があります。狭い画面では記法が最後に続きます。**TCSEについて** からドキュメントと関連文献を開けます。長いページを下にスクロールすると、上向きの矢印で先頭に戻れます。

## 1. 語を検索する

[トップページ](https://yohasebe.com/tcse/)上部の入力欄に語を入力し、**検索** をクリックします。まずは `technology` を試してください。

表の各行が1件のヒットです。どのトークのものか、トークのどこに出てくるか、そして検索語を目立たせた前後のテキストが表示されます。トランスクリプトは**セグメント**（字幕1画面分にほぼ相当）に分割されており、既定ではセグメントを文の切れ目まで広げて読みやすくしています。結果は200件ずつのページに分かれます。

結果は既定でランダム順に表示されます。1ページ目がいつも同じ少数のトークで埋まることを避けるためです。順序自体は固定で、同じ版で同じ条件・同じシードなら、同じ行が同じ並びで返ります。別の標本を見るには **乱数シード** のスライダーを動かしてから検索し直してください。トーク ID の順にしたい場合は **結果をシャッフル** のチェックを外します。詳しくは[トランスクリプトを検索](searching-for-words/search-for-words-in-ted-transcripts.md)を参照してください。

**詳細設定** を開くと、**動画タイプ**、**結果**、**動画**、**トーク** の項目があります。対訳言語、動画タイプ、拡張セグメント、シャッフルと乱数シード、再生の設定、リストと KWIC の選択はブラウザに保存されます。既定と異なるときは **詳細設定** の横に **保存した設定を使用中** と表示されます。**既定に戻す** でこれらの設定を消去できます。検索リンク（`/q/…`）を開くと、拡張セグメントと並び順はリンクの指定に従います。

表示中の結果を得たときの設定は、結果のツールバーの **検索条件** で確認できます。

## 2. ヒットを開く

各行のアイコンから、表の外へ進めます。

- そのセグメントから動画を再生する → [セグメントを再生](playing-video/play-a-segment-of-a-talk.md)。ブラウザの設定によっては、プレーヤーを一度クリックするまで音が出ないことがあります
- トークの[全文を読む](obtaining-information-about-talks/show-transcripts-in-full-length.md)
- [そのセグメントの URL](using-tcse-for-language-learning-and-education/get-unique-url-of-a-segment.md)をコピーする。開くとその瞬間から動画が再生されます

各行にはトーク ID と、トーク内でのセグメントの位置も表示されます。トーク ID をクリックすると[そのトークの情報](obtaining-information-about-talks/find-basic-information-about-a-talk.md)が表示され、位置の数値から[トークのどのあたりか](obtaining-information-about-talks/check-location-of-a-segment.md)が分かります。

## 3. 翻訳を表示する

**対訳言語** のセレクタで言語を選び、もう一度 **検索** をクリックしてください。翻訳は画面に出ている結果を生んだ検索に属するので、セレクタを変えただけでは現在の結果は変わりません。検索し直すと、対訳がある行と動画に翻訳が表示されます。翻訳は TED のボランティアによるものなので、収録状況はトークによって異なります。詳しくは[対訳を表示](searching-for-words/show-translation.md)を参照してください。

## 次に読むもの

### 教育・学習で使う

- [セグメントを再生](playing-video/play-a-segment-of-a-talk.md)し、[再生速度を変え](using-tcse-for-language-learning-and-education/change-play-speed.md)、[セグメントごとに一時停止](playing-video/pause-video-after-segment.md)しながら、ひとつの箇所を読み込めます。
- [N グラム](using-tcse-for-language-learning-and-education/n-grams.md)はよく使われる語の連なりを示し、[熟語・構文](using-tcse-for-language-learning-and-education/constructions.md)では、作例で使い方を確認し、**検索** ボタンから TED トークの用例を探せます。
- 動画の1セグメントを直接開くリンクを学習者に渡せます → [セグメント URL](using-tcse-for-language-learning-and-education/get-unique-url-of-a-segment.md)

### コーパス研究で使う

- **アドバンスト・サーチ**は、表層の文字列ではなくレンマ・品詞・依存関係で照合します。`[help]{verb}` は動詞として使われた *help* / *helps* / *helped* / *helping* を、`[give] _{pron} _` は *give* の後ろに代名詞と名詞句が続く形を見つけます。[アドバンスト・サーチ](searching-for-words/search-in-advanced-mode.md)から始め、[アドバンスト・サーチのクエリ構文](searching-for-words/advanced-search-query-syntax.md)を手元に開いておくとよいでしょう。
- [KWIC コンコーダンス](searching-for-words/kwic-concordance-view.md)は検索語を揃えて表示します。
- [コロケーション分析](using-tcse-for-language-learning-and-education/collocation-analysis.md)と[コロケーション・ネットワーク](using-tcse-for-language-learning-and-education/collocation-network.md)は、ある語が何と共起するかを示します。各統計値が何を数えているかは、それぞれのページに書いてあります。
- [検索結果のエクスポート](searching-for-words/export-search-results.md)は、表示中のページを TSV または JSON に書き出します。検索条件は `conditions` に、件数とその単位は `observation` に記録されます。

TCSE を引用する場合は [TCSE の引用について](index.md#how-to-cite-tcse) を参照してください。コーパスの規模とバージョンは論文中の数値ではなく[現在のバージョン](index.md#current-version)から、あわせて検索を実行した日付を記載してください。
