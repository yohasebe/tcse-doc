# TCSE ドキュメント

![TCSE Logo](images/tcse-logo.png){ width="600" }

[TED Corpus Search Engine](https://yohasebe.com/tcse)（TCSE）のユーザーガイドです。

TCSE は TED トークのトランスクリプトの検索に特化したサーチエンジンです。教育と研究での使用を目的として開発されました。TCSE は TED のデータを Creative Commons BY-NC-ND ライセンスのもとに使用していますが、TED による公式のサービスでは**ありません**。

## 現在のバージョン { #current-version }

- **バージョン**: 13.10.0
- **トーク数**: 6,419 件の TED トーク
- **対訳言語数**: 34言語
- **NLP エンジン**: spaCy 3.8 (`en_core_web_lg`)
- **トークのデータの収集日**: 2026年4月10日

## TCSE の引用について { #how-to-cite-tcse }

研究成果などで TCSE に言及するときは、下記の文献を引用してください。

> Hasebe, Yoichiro. 2015. Design and implementation of an online corpus of presentation transcripts of TED Talks. *Procedia: Social and Behavioral Sciences* 198(24). 174–182.
>
> 長谷部陽一郎. 2018.「TED Corpus Search Engine: TED Talks を教育と研究に活用するためのプラットフォーム」『英語コーパス研究』25. 159–172.

!!! note "コーパス規模・バージョンの記載について"

    これらの論文の数値は**執筆当時のシステム**のものです。使用したコーパスの規模やバージョンは、論文中の数値ではなく上の**現在のバージョン**の値を記載し、検索を実行した日付も書いてください。

    検索式の現在の仕様は[アドバンスト・サーチのクエリ構文](searching-for-words/advanced-search-query-syntax.md)を参照してください。


更新の一覧は[更新履歴](changelog.md)を参照してください。

## 主な機能

- **全文検索** — 全 TED トークのトランスクリプトを横断検索
- **アドバンスト・サーチ** — 品詞タグ、レンマ、依存関係、形態素情報、固有表現で検索
- **型付き名詞チャンクスロット** — 句レベルのスロットに条件を付け、相互参照できます（`_{pron}`・`_{%PERSON}`・`_{[life]}`・レンマ照応 `:N`/`=N`）
- **KWIC コンコーダンス表示** — 検索語を中央にそろえた表示
- **コロケーションモード** — N グラム頻度（1-gram から4-gram）、コロケーション分析、ネットワーク可視化
- **熟語・構文の検索** — 1,167件の文法パターン（イディオム、句動詞など）の検索
- **34 の対訳言語** — 対訳テキストの検索
- **多言語 UI** — 英語・日本語・中国語・韓国語
- **HTML5 ビデオプレーヤー** — セグメント単位の再生と、セグメントごとの一時停止
- **テキストハイライト** — キーワード（TF-IDF）とディスコース・マーカーの強調表示
- **検索結果エクスポート** — 検索結果を TSV または JSON で保存

## 関連ブログ記事

TCSE の機能や更新、活用事例に関する記事は、開発者ブログの[TCSE タグページ](https://yohasebe.com/tags/tcse/)にまとめられています。

## 開発者

TCSE およびこのドキュメントは [長谷部陽一郎](https://yohasebe.com)（`yohasebe@gmail.com`）が開発・運営しています。
