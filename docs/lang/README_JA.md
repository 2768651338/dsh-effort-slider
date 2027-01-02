<!-- 日本語版。中国語（原本）: [README](../../README.md) -->
<div align="center">

[中文](../../README.md) · [**English**](README_EN.md) · [Español](README_ES.md) · **日本語** · [Deutsch](README_DE.md) · [Русский](README_RU.md) · [Português](README_PT.md) · [한국어](README_KO.md)

</div>

> ※ このドキュメントは[中国語版](../../README.md)の翻訳です。内容に差異がある場合は中国語版が正となります。誤訳・古い記述の修正は Issue / PR で歓迎します。

> **同期状況（2026-12-20）:** 本翻訳は現在更新中です。最新の内容は[中国語の主版](../../README.md)および[英語版](README_EN.md)を正としてください。現在のスタイルは、従来の `fire`（既定）、`claude`、`ripple`、`codex`、`native` と、新しい `aurora`、`pixel`、`coral`、`inset`、`orbit`、`glass`、`vinyl`、`ink`、`tide`、`origami` の計15種類です。新しい10種類の説明はまだこのページに翻訳されていません。`sliderStyle` はプロファイルに保存され、再マウントなしで反映されます。`codex` はテーマ対応のコンパクトなカードに青いバーと白い丸いつまみを備え、MAX に達すると青から紫のグラデーション、漂う星、紫のグローが現れます。ドラッグはプレビューのみで、離すかキーボードで確定すると保存されます。視差効果を減らす設定では静的な MAX グラデーションを維持します。他の節も順次同期します。

> **未翻訳（2026-12-30）:** 設定ページの新しいプロビジョニング設定（enabled / defaultDialect / routes / debugReport）、診断サマリー、公式ショートカット、モデルごとの推論強度メモリー（rememberedEfforts）、およびページ下部の GitHub Star / issue リンクとバージョン番号を載せたサポートフッターはまだこのページでは翻訳されていません。[中国語の主版](../../README.md)と[英語版](README_EN.md)を参照してください。
>
> **未翻訳（2026-12-31）:** 16 種類目のスタイル `fish`（大肥鱼 / Big Fat Fish）——青い縁取りのカプセル型レールにクジラの尾と波の模様、立ち上る泡、柔らかな光沢を備え、つまみは白い縁取りと青いオーラ、跳ねる感嘆マーク付きの切り抜きポートレートステッカーになった大肥鱼のスライダー。約 0.42 秒の長押し（または Space / Enter 長押し）で、実在する大肥鱼の「つかまれる」アニメーションが再生され、離してもレベルは変わらない——の説明はまだこのページにありません。16 種類目は `fish` で、現在は 17 種類、ショートカットの巡回は `… → origami → fish → whale → fire` の順です。埋め込み素材（ステッカー、捕獲ストリップ、感嘆マーク、クジラの尾）の出典と権利は [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) に記載しています。[中国語の主版](../../README.md)と[英語版](README_EN.md)を参照してください。
>
> **未翻訳（2026-12-31）:** 17 種類目のスタイル `whale`（小鲸鱼 / Little Whale）——左に停泊するクジラと泡、右にリボン付きの尾びれと水滴、中央にユーザー参考画像由来の波と四芒星を満たすカプセルレールを備えた、装飾枠なしの 320px 深海カード。レール全体がスライダーで、連続ドラッグ中はプレビューのみ、離すとスナップして 1 回だけ書き込み、キーボード／リセット／記憶／書き込み失敗時の復帰にも対応——の説明はまだこのページにありません。詳細は[中国語の主版](../../README.md)と[英語版](README_EN.md)、内蔵した 3 枚の WebP 素材は [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) を参照してください。

<div align="center">

# dsh-effort-slider

> **DeepSeek Harness 向けの設定可能な推論エフォート制御** — `fire`、`claude`（Matrix）、`ripple`、`codex`（Codex グロー）、`native` の 5 スタイルを選べ、リロード後も選択を保持し、サードパーティーのモデルにも wire レベルのエフォート制御を提供します。

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](../../LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.11.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

公式モデルメニューの 2 行目にある **Effort** 行をクリックしてプラグインパネルを開きます。DSH 設定でスタイルを選び、OFF から MAX までドラッグして、指を離すと対応するレベルにスナップします。`fire` は WebGL の炎、`claude` は Matrix スライダー、`ripple` はレベル別エフェクトと最高レベルのエネルギーマトリックス、`codex` はテーマ対応のコンパクトなカードに青いバーと白い丸いつまみを備え、MAX で青から紫のグラデーション、漂う星、紫のグローを表示し、`native` は DSH 標準の選択 UI を使用します。カスタムモデル向けのメタデータと wire ダイアレクトもホスト側で補完でき、`debugReport` で診断を有効にできます。

[機能](#機能) · [互換性](#互換性) · [インストール / アンインストール](#インストール--アンインストール) · [クイックスタート](#クイックスタート) · [設定](#設定) · [権限とデータ](#権限とデータ) · [動作の仕組み](#動作の仕組み) · [トラブルシューティング](#トラブルシューティング) · [開発](#開発)

**デモスクリーンショット** — 5 つの Effort スライダースタイル（すべて MAX）：

| `fire` — WebGL の炎 | `claude` — Matrix スライダー |
| --- | --- |
| <img src="../../assets/screenshots/slider-fire.png" alt="fire スタイル：MAX の WebGL の炎" width="360"> | <img src="../../assets/screenshots/slider-claude.png" alt="claude スタイル：MAX の Matrix スライダー" width="360"> |

| `ripple` — コーラルのマトリックス | `native` — DSH ネイティブメニュー |
| --- | --- |
| <img src="../../assets/screenshots/slider-ripple.png" alt="ripple スタイル：MAX のコーラルマトリックス" width="360"> | <img src="../../assets/screenshots/slider-native.png" alt="native スタイル：DSH 標準の Effort メニュー" width="360"> |

| `codex` — Codex グロー |
| --- |
| <img src="../../assets/screenshots/slider-codex.png" alt="codex スタイル：MAX の青から紫のグラデーション、漂う星、紫のグロー" width="360"> |

</div>

---

## 機能

| 機能 | 説明 |
| --- | --- |
| 🎚️ 無段階ドラッグ | 0–100 を連続ドラッグし、`reasoningEffort` をリアルタイムに書き込み（16ms スロットル、ドラッグ中にリクエストが滞積しない） |
| 🎯 指を離すとスナップ | 離す/フォーカス喪失/キーボード操作の終了で最寄りのレベルにスナップし、確認の書き込みを 1 回補送 |
| 🔥 WebGL 炎の軌跡 | 3 パスのシェーダー（着火 → ぼかし → 合成）。炎の先端はバネ減衰でつまみに追従 |
| 🏁 OFF/MAX 目盛り | 最初と最後のレベルは常に `OFF` / `MAX` を表示し、中間レベルは API が返した名前を表示 |
| 🎨 レベル表示 | レベル名はパネルヘッダーにリアルタイム表示され、レベルに応じて色/グローが変化。パネルを閉じた後もメニュー行とモデルシートのトリガーが同じ色を保持（v0.2.3） |
| 🌐 汎用エフォート | `reasoning` メタデータを宣言していないサードパーティーモデルには汎用 5 段階スケールを自動付与。pi-ai モデルにはワイヤレベルの辞書を自動補完、**ホット適用**（v0.2.0） |
| ✨ Codex グロー | 5 番目のスタイル（`codex`）：テーマ対応のコンパクトなカード、青いバー、白い丸いつまみ。MAX で青から紫のグラデーション、漂う星、紫のグローが現れます。ドラッグはプレビューのみで、離すかキーボードで確定すると書き込み。動きを減らす設定では静的な MAX グラデーションを維持します |

書き込むのは `reasoningEffort` のみで、モデル選択には触れません。複数段階の推論を持たないモデルには「当前模型不提供多档推理等级」（多段階の推論レベルなし）と表示されます。

### 汎用エフォート供給（v0.2.0、v0.3.0 で簡素化）

**カスタムのサードパーティーモデル/プロバイダーでも、思考エフォート制御がワイヤ上で実際に機能します**：

- **ワイヤレベル供給（ホスト側、pi-ai）**：`llm-pi-ai` 設定で `reasoningEfforts` を欠くカスタムモデルに対し、辞書と `compat` ワイヤ方言を自動補完（**ホット適用、再起動不要**）。pi-ai がレベルを実際のワイヤフィールド（`reasoning_effort` / `thinking` / OpenRouter の `reasoning.effort` など）へ翻訳し、**同じ宣言をモデルの `reasoning` カタログメタデータとしても公開**します — 手動宣言のモデルに公式の **Effort** 行が現れるのはこのためです；
- **クライアント側フォールバックスケール**：ディレクトリが reasoning メタデータを返さなくても、パネルは汎用 5 段階スケールで開きます；
- ユーザーが既に持つ宣言（`reasoningEfforts: false` やカスタム辞書）は常に尊重され、上書きされません。

> **なぜアダプターラッパーがなくなったのか。** v0.2.5 まで、ホスト側は各アダプターの `resolveModel` をラップし、`reasoning` メタデータを宣言しないモデルへ `universalReasoning` を注入していました。DSH 0.1.5 で `llm.adapters` が公開アクセサーのない非公開フィールドになり、この経路は不可能になりました — そして不要にもなりました。`reasoningEfforts` は「リクエストのワイヤ」と「モデルカタログ」の両方に効く唯一の宣言だからです。モデルレベルの `compat` は、ルートが `api: openai-completions` を宣言している場合にのみ書き込まれます。pi-ai は「そのモデルのプロトコルが読めないスイッチ」を拒否するためです。

カスタムエンドポイントで対応するワイヤ方言（`effort-slider.defaultDialect` または `routes.<ルート>` で設定）。方言がレベルを翻訳するのは
`api: openai-completions` のルートのみで、ネイティブプロトコルは pi-ai の内蔵マッピングを使うため、方言設定はそのワイヤ上で効果を持ちません：

| 方言 | ワイヤ上の効果 |
| --- | --- |
| `effort`（既定） | OpenAI 方式の `reasoning_effort: low/medium/high/max` |
| `deepseek` | `thinking:{type}` トグル + `reasoning_effort` |
| `openrouter` | `reasoning: { effort }`（OpenRouter 正規化） |
| `together` / `zai` | `reasoning.enabled` / `thinking:{type}` + 任意の effort |
| `qwen` | `enable_thinking` トグル |
| `string-thinking` / `ant-ling` | `thinking` / `reasoning.effort` 文字列 |

## 互換性

| 項目 | 値 |
| --- | --- |
| DSH バージョン | **`>=0.3.0-rc.1 <0.4.1-0`**（`engines.dsh` 一致）：DSH `0.3.x` と `0.4.0-rc.x` を対象。実ホスト `0.3.0-rc.1`・`0.3.0-rc.3`・`0.4.0-rc.2` で全 E2E が合格。開発用の型は `0.4.0-rc.2` に固定（公式 `ctx.shortcuts` サービスの契約検証を含む）。Windows で隔離した実 `dsh web` プロファイルにより検証 |
| 非対応 | DSH ≤ `0.2.x`（DSH 0.2.x は `v0.5.2` のままにしてください）、未検証の `0.4.1-alpha.x` および `>=0.5.0` のプレリリース版。DSH は `includePrerelease: true` で `engines.dsh` を評価するため、`<0.4.1-0` は `0.4.1-alpha.x` を除外します |
| インストール機構 | `dsh plugin --profile web add`（バンドルパッチ + ホスト/ブラウザの 2 半区） |
| 依存 | `ctx.sessions`（`@deepseek-ai/dsh-api-session-controller`）と `ctx.modelDirectories`（`@deepseek-ai/dsh-client-ui-model-selection`）。ホスト側：`ctx.llm`、`ctx.settings`（`SettingsForms`） |
| クライアントのモジュール要求 | プラットフォーム基盤（`react` / `react-dom/client` / `react/jsx-runtime`）以外なし — DSH の import はすべて型のみで、バンドル時に消去されます |

## インストール / アンインストール

> **v0.11.0 について：** DSH `>=0.3.0-rc.1 <0.4.1-0`（DSH `0.3.x` と `0.4.0-rc.x` / `0.4.0`）に対応します。npm パッケージと GitHub インストールは同じ `lib/` ビルド成果物を含みます（`dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.11.0`、新機能の詳細は[中国語主版](../../README.md)・[英語版](README_EN.md)を参照）。

```sh
# 現在利用可能：GitHub からインストール（lib/ のビルド成果物はコミット済み、ローカルビルド不要）
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# またはローカルでビルドしてチェックアウトからインストール
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> インストール後、**DeepSeek Harness を再起動**し、Web ページで一度 **Ctrl+F5** を押してください。
> `lib/` 成果物はコミット済みのため、GitHub インストールにローカルビルドは不要です。

**古い DSH に固定されたバージョンから移行する場合** `~/.dsh/profiles/web/cordis.patch.yml` にある `- id: ui-effort-slider` / `disabled: true` の行を削除してください。削除しないと新しいビルドは無効のままです。

| 操作 | コマンド |
| --- | --- |
| アップグレード | `dsh plugin --profile web update @txc2768651338/dsh-effort-slider`（または `add` を再実行）、その後 DSH を再起動 |
| アンインストール | `dsh plugin --profile web remove @txc2768651338/dsh-effort-slider`、`cordis.patch.yml` にその行があれば削除 |

## クイックスタート

1. プラグインをインストールし、DSH を再起動、`Ctrl+F5` を押します。
2. コンポーザー上のモデルメニューを開く → **Effort** をクリック → Effort スライダーパネルが表示されます。
3. ドラッグでレベルを選び、離すとスナップ。パネルを閉じた後もメニュー行のエフォート値はレベル色を保ちます。
4. 思考エフォートのないカスタムモデルでは、パネルが汎用 5 段階スケールで開きます。pi-ai モデルはホスト側でワイヤ辞書を自動補完（ホット適用）します。

DevTools Console に `[effort-slider] intercept row: ...` と出ればインターセプト成功です。

## 設定

| 項目 | 詳細 |
| --- | --- |
| プラグインオプション | profile entry の `enabled` / `defaultDialect` / `routes` / `debugReport`。DSH 0.2.1 では volatile フィールドとして SettingsForms に公開され、再マウントなしで反映。フォームがない場合は profile patch を編集 |
| 既定値 | `enabled: true`、`defaultDialect: effort`、`debugReport: false` |
| 環境変数 | 自前のものなし。DSH の `DSH_HOME` 解決に従う |
| 機密項目 | なし — キー/トークン/資格情報は読み取りも保存もしません |

```yaml
effort-slider:
  enabled: true          # プロビジョニングのマスタースイッチ
  defaultDialect: effort # グローバルの既定ワイヤ方言
  routes:
    my-gateway: deepseek # ルートごとの上書き
  debugReport: false     # 実行ごとの供給レポート（ルート/モデル/方言/書き込み-or-スキップ）+ リクエストごとのエフォート追跡（llm/stream）をホストログへ
```

## 権限とデータ

| スコープ | 内容 |
| --- | --- |
| ファイル（読み取り） | なし — ユーザーファイルの読み書きなし（設定は DSH の settings サービス経由） |
| ネットワーク | 自前のリクエストなし — パネルはブラウザ内の Model Controller 共有ディレクトリを読み書きし、最終的な `session.selectModel` 呼び出しは DSH の既存接続に乗ります |
| 資格情報 | 読み取りません |
| ユーザーデータ | 読み取りません（会話内容/メッセージ/プロンプトには接触しません。共有モデルディレクトリ経由で現在セッションの provider/model/`reasoningEffort` のみ扱います） |

## 動作の仕組み

| 半区 | ファイル | 役割 |
| --- | --- | --- |
| ホスト | `lib/index.js` | 汎用エフォート供給：pi-ai の profile entry（`llm-pi-ai`）を特定し、`settings.describe()` で読み取り、`settings.mutate` でワイヤ方言を補完（`buildProvisionOps`、冪等、ユーザー宣言を尊重）。`llm/adapters-updated` / `settings/document-updated` を監視。`debugReport: true` では実行ごとの供給がルート/モデルごとのレポート（書き込みフィールドまたはスキップ理由、方言が適用されない箇所の注記つき）を 1 行カウントの代わりに出力し、読み取り専用の `llm/stream` パススルーで各モデル呼び出しを `[debug] request route=… model=… effort=…` として追跡 |
| ブラウザ | `lib/client.js` | モデルメニューの Effort 行のクリックをキャプチャ → Effort パネルを表示。`ctx.modelDirectories.directoryFor(sessionId)` で読み取り、`directory.select({ reasoningEffort })` で書き込み。パネルを閉じた後は MutationObserver がメニュー行のレベル色を守ります |

> ブラウザ側は公式の外部プラグイン規約に従います：クラシックスクリプト + `window.__ModuleLoader__.load` ファクトリー。`react` / `react-dom/client` / `react/jsx-runtime` はプラットフォーム externals。`effort.module.css` は lightningcss がクラス名をハッシュ化してインライン化し、ファクトリー実行時に `<style data-plugin>` として注入します。

## トラブルシューティング

| 症状 | 対処 |
| --- | --- |
| モデルメニューに Effort 行がない | モデルが reasoning メタデータを宣言しておらず、ホスト供給も効いていません — DSH の再起動を確認し、プラグインの設定ページ（その profile entry 設定）で `enabled` を確認。`debugReport: true` にしてホストログでモデルごとの供給レポートを確認 |
| パネルに「当前模型不支持思考强度调节」と出る | 汎用フォールバックが有効でありません — v0.2.0+ にアップグレードして再起動 |
| プラグインがまったく読み込まれない（行が `disabled: true`） | 旧ビルドが `~/.dsh/profiles/web/cordis.patch.yml` で無効化されていました。その行を削除して再起動 |
| ドラッグしても効かない | 対象エンドポイントのワイヤ方言が一致しているか確認（方言表を参照 — 方言は `api: openai-completions` ルートでのみ翻訳）。またはそのルートに `defaultDialect` を明示設定。`debugReport: true` にするとホストログが検証可能なチェーン全体をカバーします：モデルごとのレポートが何を書き込んだ（またはスキップした理由）かを正確に示し、方言が適用されないルートに注記。`[debug] request route=… model=… effort=…` 行が各呼び出しが運ぶレベルを証明。残るは pi-ai 内部のワイヤ翻訳だけで、これはどのプラグインからも観測できません。パネルの `?` ボタンがこのチェックリストを再表示します |
| 他のスキンプラグインと競合する | Effort 行をインターセプトするスキン（dsh-ui-web 系の aurora など）が同時にインストールされている場合、そのインターセプトを無効化して二重パネルを回避 |
| ライトモードで既定の「Fire」パネルが透明になり、タイトルや目盛りの配色が失われ、`?`/`×` がブラウザ既定のボタン表示になる、またはドラッグ時に黒いトラックと消えたノブが現れる | v0.9.0 で追加したコンパクト変種共通の `--v-*` ルールが、同じく `data-slider-style` を持つ `fire` にも一致していました。本リポジトリのソースでは修正済みです：共通ルールを `data-effort-visual-variant` に限定し、`fire` は本来のダークな紫グローカードを取り戻し（ライトなホストでも元の見た目を維持）、ほかの外観は各テーマ表示を保ちます。この修正は **v0.10.0** に含まれています。`@txc2768651338/dsh-effort-slider@0.10.0` に更新してホストを更新または再起動してください。中国語の主版（[README.md](../../README.md)）も参照してください |
| 再起動後もバージョンが古いまま | `file:` インストールはスナップショットコピーです — `github:` でインストールするか `add` を再実行してから再起動 |
| ログはどこに？ | ホスト側のエラー: DSH 起動ログ（`debugReport: true` なら供給の詳細とリクエストごとのエフォート追跡が `effort-slider: [debug]` 行として出力）。クライアント側: ブラウザ DevTools（F12）Console（`[effort-slider]` プレフィックス） |

## プロジェクト構成

```text
src/
  index.ts                  ホスト半区：SettingsForms シーム経由の pi-ai ワイヤ供給
  effort-core.ts             純ロジック：方言 → ワイヤマッピング、供給パッチ生成（単体テスト済み）
  client/
    index.ts                ブラウザ半区：モデルメニューの Effort 行インターセプト + パネルアンカー + メニュー行の着色
    css-modules.d.ts
    effort/
      directory.ts          ctx.modelDirectories / ctx.sessions の構造面（型のみ、DSH ランタイムを import しない）
      EffortPanel.tsx       Effort パネル（レベル / 目盛り / スライダー / グロー）
      useWebglFire.ts       WebGL2 3 パス炎ループ（バネ追従 + アイドル休止）
      shaders.ts            頂点 / 着火 / ぼかし / 合成シェーダー
      effortColors.ts       レベル → 色マッピング（パネルとメニュー行で共用）
      effort.module.css     パネルスタイル（lightningcss でインライン注入）
      codex-slider.tsx     Codex グロー：カード、プレビュー、確定、視差効果の抑制
      codex.module.css     Codex グロー：グラデーション、漂う星、紫のグロー（lightningcss でインライン注入）
cordis.patch.yml           バンドルパッチ（ui-effort-slider 行を挿入）
lib/                       ビルド成果物（client.js はソースマップ付き）
test/                      host.spec.mjs ホスト単体 + host-apply.spec.mjs + client.smoke.mjs
```

## 開発

```sh
pnpm install
pnpm build       # tsdown → lib/index.js（ホスト半区）+ lib/client.js（ブラウザ半区）
pnpm typecheck   # tsc --noEmit（@deepseek-ai/* 0.4.0-rc.2）
pnpm test        # パッケージ名、再現可能なビルド、供給の純ロジック
pnpm test:live   # 実際の DSH とブラウザー（Chromium が必要。Windows は Edge）
```

`test/` の 4 層、安価な順に：

| ファイル | カバー範囲 |
| --- | --- |
| `host.spec.mjs` | 純ロジック：方言 → ワイヤマッピング、供給パッチ生成、冪等性 |
| `package-config.spec.mjs` | 実際の bundle YAML からパッケージ名を確認 |
| `build-determinism.mjs` | 異なるディレクトリで生成した成果物をバイト単位で比較 |
| `live-profile.spec.mjs` | `DSH_TEST_VERSION` で指定した実 DSH（既定 `0.4.0-rc.2`）に npm パッケージを導入し、実際のマウス・キー操作、保存、ライブ更新を確認 |

CI は typecheck、ユニットテスト、ビルド鮮度ゲート、実 DSH 検証ジョブを実行します（マトリクス：DSH `0.3.0-rc.1`・`0.3.0-rc.3`・`0.4.0-rc.2`）。実行環境、profile、画像は `output/` に保存し、モデル生成リクエストは送りません。過去のテストダブルはリリース検証に含めません。

**コントリビュート.** Fork → 変更 → `pnpm build` → `pnpm test` を実行 → `main` へ PR。小さな修正（ドキュメント、テスト）は事前相談なしで歓迎します。Issue には DSH バージョンと具体的なエラーを添えてください。

## ライセンスとセキュリティ

**ライセンス**: BSD-3-Clause — [LICENSE](../../LICENSE) を参照。
UI 実装はコミュニティ dsh-ui-web プロジェクトの aurora スキン（BSD-3-Clause）を参考にしました。完全な上流表示とライセンス原文は
[THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) を参照してください。

Codex グローの外観は [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style)（MIT）も参考にしています。完全な上流表示は [THIRD_PARTY_NOTICES.md](../../THIRD_PARTY_NOTICES.md) を参照してください。

**セキュリティ**: 本プラグインは資格情報を読まず、ネットワークへ何も送信しません（ローカルの DSH とだけ通信します）。セキュリティ問題の非公開報告は GitHub Security タブの **Report a vulnerability** をご利用ください。悪用の詳細を公開 Issue に書かないでください。

## Star History

<div align="center">

<a href="https://star-history.com/#2768651338/dsh-effort-slider&Date">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=2768651338/dsh-effort-slider&type=Date&theme=dark" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=2768651338/dsh-effort-slider&type=Date" />
    <img alt="Star History Chart" src="https://api.star-history.com/svg?repos=2768651338/dsh-effort-slider&type=Date" />
  </picture>
</a>

</div>

---

<div align="center">

BSD-3-Clause © [2768651338](https://github.com/2768651338)

</div>
