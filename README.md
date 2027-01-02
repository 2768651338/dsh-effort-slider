<!-- 中文主版本。其他语言翻译位于 docs/lang/（README_EN / README_JA / README_ES / README_DE / README_RU / README_PT / README_KO）。 -->
<div align="center">

**中文** · [English](docs/lang/README_EN.md) · [Español](docs/lang/README_ES.md) · [日本語](docs/lang/README_JA.md) · [Deutsch](docs/lang/README_DE.md) · [Русский](docs/lang/README_RU.md) · [Português](docs/lang/README_PT.md) · [한국어](docs/lang/README_KO.md)

</div>

> ※ 本文档为中文主版本；其他语言版本均由本文档翻译，如有出入以中文版为准。欢迎通过 Issue / PR 修正翻译。

<div align="center">

# dsh-effort-slider

> **面向 DeepSeek Harness 的可配置推理强度控制插件** —— 提供 `fire`（火焰）、`claude`（矩阵）、`ripple`（涟漪矩阵）、`codex`（Codex 流光）、`aurora`、`pixel`、`coral`、`inset`、`orbit`、`glass`、`vinyl`（黑胶）、`ink`（水墨）、`tide`（潮汐）、`origami`（折纸）、`fish`（大肥鱼）、`whale`（小鲸鱼）和 `native` 十七种滑块样式，样式可持久化，第三方模型也能获得真实的协议级推理强度控制。

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.11.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

点击模型菜单（官方 root 菜单第二行）的 **「推理等级」**即可打开插件面板。样式可在 DSH 设置中选择，拖动 OFF 到 MAX，松手后吸附到支持的档位。`fire` 提供 WebGL 火焰效果，`claude` 提供矩阵滑块，`ripple` 提供分档确认特效和最高档能量矩阵，`codex` 提供蓝紫渐变轨道、白色圆钮与最高档星点绽光，`aurora` 是青蓝至紫色渐变轨道与最高档扫光，`pixel` 是像素网格与扫描光，`coral` 是珊瑚暖色表盘与确认波纹，`inset` 是机加工内嵌凹槽，`orbit` 是环绕节点的轨道环，`glass` 是磨砂玻璃胶囊，`vinyl` 是琥珀色沟槽与迷你黑胶旋钮，`ink` 是宣纸墨迹与朱砂印章方钮，`tide` 是深海青碧轨道与随浪气泡，`origami` 是彩纸折面与风筝切面旋钮，`fish` 是蓝描边浅槽胶囊轨道、以大肥鱼头像贴纸为滑钮的样式（轨道内嵌鲸尾水浪与上浮气泡，贴纸带白边外晕和双感叹标记呼吸弹跳；长按会被“拎起来”播放真实大肥鱼被手捧戳肚皮的动画），`whale` 是参考图同款鲸鱼胶囊进度条：左侧停靠小鲸鱼、右侧蝴蝶结尾鳍与水滴，中间是带浪花星光的亮蓝填充，整条轨道可直接连续拖动并松手吸附，`native` 则交回 DSH 原生选择器。宿主侧还能为自定义第三方模型补齐推理元数据和 wire 方言，并可通过 `debugReport` 查看诊断信息。

[功能](#功能) · [兼容性](#兼容性) · [安装 / 卸载](#安装--卸载) · [快速开始](#快速开始) · [配置](#配置) · [权限与数据](#权限与数据) · [工作原理](#工作原理) · [常见问题](#常见问题) · [开发](#开发)<br>

**演示截图**——（均取最高档）：

| `fire` — WebGL 火焰 | `claude` — 矩阵滑块 |
| --- | --- |
| <img src="assets/screenshots/slider-fire.png" alt="fire 样式：最高档的 WebGL 火焰效果" width="360"> | <img src="assets/screenshots/slider-claude.png" alt="claude 样式：最高档的矩阵滑块" width="360"> |

| `ripple` — 珊瑚色能量矩阵 | `native` — DSH 原生档位菜单 |
| --- | --- |
| <img src="assets/screenshots/slider-ripple.png" alt="ripple 样式：最高档的珊瑚色能量矩阵" width="360"> | <img src="assets/screenshots/slider-native.png" alt="native 样式：DSH 原生推理等级菜单" width="360"> |

| `codex` — Codex 流光 |
| --- |
| <img src="assets/screenshots/slider-codex.png" alt="codex 样式：最高档的蓝紫流光轨道、星点与紫色绽光" width="360"> |

| `aurora` — 极光流线 | `pixel` — 像素刻度 | `coral` — 珊瑚暖光 |
| --- | --- | --- |
| <img src="assets/screenshots/slider-aurora.png" alt="极光流线：青蓝至紫色渐变轨道与浅色圆钮" width="281"> | <img src="assets/screenshots/slider-pixel.png" alt="像素刻度：像素网格、蓝色分段轨道与方形白色旋钮" width="281"> | <img src="assets/screenshots/slider-coral.png" alt="珊瑚暖光：桃色表面、珊瑚渐变轨道与暖色圆钮" width="281"> |
| `inset` — 嵌入凹槽 | `orbit` — 轨道环 | `glass` — 玻璃透镜 |
| <img src="assets/screenshots/slider-inset.png" alt="嵌入凹槽：银灰内嵌轨道与凸起金属旋钮" width="281"> | <img src="assets/screenshots/slider-orbit.png" alt="轨道环：深蓝底卡片、蓝紫节点与环绕光环" width="281"> | <img src="assets/screenshots/slider-glass.png" alt="玻璃透镜：乳白半透明表面、蓝紫粉光管与半透明圆钮" width="281"> |

| `vinyl` — 黑胶唱片 | `ink` — 水墨朱印 | `tide` — 潮汐波光 |
| --- | --- | --- |
| <img src="assets/screenshots/slider-vinyl.png" alt="黑胶唱片：暖色唱片封套、琥珀金沟槽轨道与黑胶旋钮" width="281"> | <img src="assets/screenshots/slider-ink.png" alt="水墨朱印：浅暖宣纸底、墨色轨道与朱砂红印章方钮" width="281"> | <img src="assets/screenshots/slider-tide.png" alt="潮汐波光：深海青碧轨道、流动浪花高光与海玻璃卵石旋钮" width="281"> |
| `origami` — 折纸棱光 | | |
| <img src="assets/screenshots/slider-origami.png" alt="折纸棱光：柔和纸面、彩纸渐变轨道与风筝形切面旋钮" width="281"> | | |

**大肥鱼专属滑块（`fish`）**——普通状态与长按被拎起：

| 轻点/拖动：大肥鱼头像贴纸就是滑钮 | 长按：被手捧戳肚皮的真实动画贴纸 |
| --- | --- |
| <img src="assets/screenshots/slider-fish.png" alt="大肥鱼滑块：蓝描边浅槽胶囊轨道内嵌鲸尾水浪与气泡，大肥鱼头像贴纸作为滑钮，右上角有两枚蓝色感叹标记" width="288"> | <img src="assets/screenshots/slider-fish-grabbed.png" alt="大肥鱼滑块长按状态：弹出 大肥鱼被手捧戳肚皮 的动画贴纸" width="288"> |

**小鲸鱼滑块（`whale`）**——亮色与深色主题：

| 亮色主题（MAX）：鲸鱼 + 浪花星光胶囊轨道 | 深色主题（Medium）：海面卡片与高对比亮蓝填充 |
| --- | --- |
| <img src="assets/screenshots/slider-whale.png" alt="小鲸鱼滑块：左侧的小鲸鱼与气泡、右侧的蝴蝶结尾鳍和两枚水滴，中间胶囊轨道填充亮蓝浪花与四角星光" width="320"> | <img src="assets/screenshots/slider-whale-dark.png" alt="深色主题下的小鲸鱼滑块：深海底色卡片，鲸鱼、尾鳍与亮蓝浪花填充保持参考图配色" width="320"> |

同组深色主题的真实截图以 `-dark.png` 为后缀保存在 [`assets/screenshots`](assets/screenshots)。



</div>

---

## 功能

| 功能 | 说明 |
| --- | --- |
| 🎚️ 无极拖动 | 0–100 连续拖动，实时写入 `reasoningEffort`（16ms 节流，拖动中不堆积请求） |
| 🎯 松手吸附 | 松开/失焦/键盘结束时吸附到最近档位，并补发一次确认写入 |
| 🔥 WebGL 火焰跟随 | 三通道着色器（点火 → 模糊 → 合成），火焰前沿以弹簧阻尼跟随滑块 |
| 🌊 涟漪矩阵 | 独立外观（`ripple`）：确认新档（点击、拖动松手或键盘切档）时按档位强弱释放光环、扫光、火花与光波；最高档展开能量矩阵。既有 `fire`、`claude`、`native` 的外观与行为保持不变 |
| ✨ Codex 流光 | 第五种外观（`codex`）：紧凑圆角卡片，浅色白底配中性文字、深色炭灰底配近白文字，普通档为蓝色进度轨；仅当前档位 `id === 'max'` 时渐变为蓝紫流光并点亮 18 颗漂移星点与紫色流动辉光，进入最高档瞬间白色圆钮周围绽出 12 枚粒子。指针拖动仅预览，松手或键盘确认才写入；减少动态效果时保留静态最高档轨道 |
| 🐟 大肥鱼专属 | 第十六种外观（`fish`）：蓝色描边浅槽胶囊轨道 + 亮蓝渐变填充，填充内嵌鲸尾水浪水印与三枚上浮气泡，一道柔和斜向流光缓慢扫过；**84×64px 大肥鱼头像贴纸直接充当滑钮**，白边、蓝色外晕、上下溢出轨道，右上两枚蓝色感叹标记错峰弹跳，静置时贴纸轻微呼吸浮动、拖动时轻抬微倾；拖动时贴纸与填充按同一进度连续跟手（不滞后、不突变），松手才吸附并写入。按住贴纸约 0.42 秒（或聚焦滑块后按住空格 / Enter）进入「被拎起来」状态：贴纸换成 16 帧真实大肥鱼被手捧戳肚皮的动画贴纸，手部微动、贴纸轻摆，按住左右移动指针可带着贴纸倾斜晃动；松手只播放回弹落地动画，**不改变档位、不写入**。第一次 Escape 把它放回原位，第二次才关闭面板；减少动态效果下所有装饰动画停止、贴纸停在首帧并保留清晰的状态提示 |
| 🐋 小鲸鱼进度条 | 第十七种外观（`whale`）：严格沿用参考图布局，左侧小鲸鱼与气泡、右侧蝴蝶结尾鳍与水滴、中间蓝紫描边胶囊轨道；亮蓝填充内嵌从参考图提取的浪花与四角星光，随进度揭示而不拉伸，最高档增强辉光。整条轨道就是滑块：按下即连续跟手预览，松手吸附并只写一次，键盘/重置/记忆/写入失败回退齐全；鲸鱼静置时轻微呼吸浮动、拖动时轻抬微倾，非 OFF 档一道柔光单向扫过，最高档浮动与扫光提速。卡片无装饰性边框，随亮暗主题切换表面与文字，减少动态效果时停止浮动、扫光与过渡并保留静态浪花 |
| 🎨 六种紧凑外观 | `aurora`：青蓝→紫色轨道、玻璃高光与最高档一次扫光；`pixel`：像素网格、方形刻度与旋钮、随档位加速的扫描光；`coral`：珊瑚桃色暖调、带刻度圆钮与确认非默认档位时的双圈波纹；`inset`：随主题切换的内嵌凹槽与凸起金属质感旋钮；`orbit`：固定深空底色的旋转轨道环，最高档提速并展开第二轨道与蓝紫辉光；`glass`：支持背景模糊的磨砂胶囊、蓝紫粉渐变光管与半透明圆钮。六种样式共用原生 range 输入、键盘操作和无障碍语义 |
| 🎨 四种新外观 | `vinyl`：暖色封套内的琥珀沟槽与迷你黑胶旋钮，扫光随档位加快；`ink`：宣纸细纹、墨迹轨道与朱砂方钮，墨晕柔和呼吸；`tide`：深海青碧轨道、流动浪花高光与海玻璃卵石旋钮，气泡从旋钮旁上浮；`origami`：彩纸折面轨道、风筝切面旋钮与随档位加速的棱光。四款共用原生 range 输入、键盘操作和无障碍语义 |
| ⚙️ 供给配置与诊断 | 设置页集中配置 `enabled`、`defaultDialect`、`routes`、`debugReport`，并生成可复制的诊断摘要；`fire`、`ripple` 与 10 款紧凑变体的 `?` 排查提示实时显示当前路由、生效方言（含来源）与开关状态 |
| ⌨️ 官方快捷键与模型档位记忆 | 通过 DSH 官方 `ctx.shortcuts` 注册五个可改绑命令（打开/收起面板、升一档、降一档、下一种滑块样式、上一种滑块样式），并在插件设置页「快捷键」区展示当前键位、支持录制新组合键、恢复默认与解绑（快捷键操作成功后页面底部有轻量 Toast 反馈）；每个模型成功提交的显式档位记入 `rememberedEfforts`，会话未显式设档时面板头部提供「上次：<档位>」一键沿用建议（不自动写入），设置页可查看、删除或清空记忆 |
| ⭐ 页脚项目支持栏 | 设置页最底部提供「点个 Star · 提 issue」GitHub 新标签页快捷入口（仅在用户点击时跳转，无后台请求）与自动同步 `package.json` 的版本号，随亮暗主题与中英文界面适配 |
| 🏁 OFF/MAX 刻度 | 首尾档位固定显示 `OFF` / `MAX`，中间档位显示 API 返回名 |
| 🎨 档位状态 | 档位名实时显示在面板头部并随档位切换颜色/辉光；关闭面板后菜单行与模型座位入口按钮（「模型 · 档位」）同色保持（v0.2.3） |
| 🌐 通用思考强度 | 未声明 `reasoning` 元数据的第三方模型自动获得通用 5 档刻度；pi-ai 模型自动补写线级字典，**热生效**（v0.2.0） |

只写 `reasoningEffort`，不动模型选择；无多档推理等级的模型显示「当前模型不提供多档推理等级」。

### 通用思考强度

**任何自定义的第三方模型/提供商都支持思考强度调节，且有实际作用**：

- **线级供给（宿主，pi-ai）**：自动为 `llm-pi-ai` 设置里缺少 `reasoningEfforts` 的自定义模型
  补写 `reasoningEfforts` 字典与 `compat` 线方言（**热生效，无需重启**），由 pi-ai 按方言把档位
  翻译成真实的线上字段（`reasoning_effort` / `thinking` / OpenRouter `reasoning.effort` 等），
  **同时把同一份声明作为该模型的 `reasoning` 目录元数据暴露出去** —— 手工声明的模型能出现官方
  「推理等级」行，靠的就是这一点；
- **客户端兜底刻度**：目录未返回 reasoning 元数据时，面板仍以通用 5 档刻度打开；
- 用户已有的声明（`reasoningEfforts: false` 或自定义字典）一律尊重、不会被覆盖。

> **为什么不再有适配器包装。** v0.2.5 及以前，宿主半区还会包装各适配器的 `resolveModel`，为未声明
> `reasoning` 元数据的模型注入 `universalReasoning`。DSH 0.1.5 把 `llm.adapters` 变成了没有公开
> 访问器的私有字段，这条路已不可行 —— 也不再必要：`reasoningEfforts` 是唯一同时喂给「请求线路」和
> 「模型目录」的声明。模型级 `compat` 只在路由声明了 `api: openai-completions` 时写入，因为 pi-ai
> 会拒绝「该模型协议读不到的开关」。

支持的自定义端点线方言（设置 `effort-slider.defaultDialect` 或 `routes.<路由>`）。方言只在 `api: openai-completions`
的路由上翻译档位 —— 原生协议由 pi-ai 内建映射，方言配置在该类路由的线上不产生效果：

| 方言 | 线上效果 |
| --- | --- |
| `effort`（默认） | OpenAI 风格 `reasoning_effort: low/medium/high/max` |
| `deepseek` | `thinking:{type}` 开关 + `reasoning_effort` |
| `openrouter` | `reasoning: { effort }`（OpenRouter 归一） |
| `together` / `zai` | `reasoning.enabled` / `thinking:{type}` + 可选 effort |
| `qwen` | `enable_thinking` 开关 |
| `string-thinking` / `ant-ling` | `thinking` / `reasoning.effort` 字符串 |

## 兼容性

| 项目 | 值 |
| --- | --- |
| DSH 版本 | **`>=0.3.0-rc.1 <0.4.1-0`**（`engines.dsh` 一致）：覆盖 DSH `0.3.x` 与 `0.4.0-rc.x`；已在 `0.3.0-rc.1`、`0.3.0-rc.3`、`0.4.0-rc.2` 三个真实宿主上跑通全量 E2E。范围内其余版本（含正式 `0.4.0`）按同一代码路径理论兼容但未逐一实测；开发类型固定 0.4.0-rc.2（含官方 `ctx.shortcuts` 服务契约校验），Windows 上以隔离的真实 `dsh web` profile 验收 |
| 不支持范围 | DSH ≤ `0.2.x`（DSH 0.2.x 请停留在 `v0.5.2`）、未验证的 `0.4.1-alpha.x` 及 `>=0.5.0` 预发布版本；DSH 用 `includePrerelease: true` 评估 `engines.dsh`，`<0.4.1-0` 的上界会排除 `0.4.1-alpha.x` |
| 安装机制 | `dsh plugin --profile web add`（bundle patch + 双半区） |
| 依赖 | `ctx.sessions`（`@deepseek-ai/dsh-api-session-controller`）与 `ctx.modelDirectories`（`@deepseek-ai/dsh-client-ui-model-selection`）；宿主：`ctx.llm`、`ctx.settings`（`SettingsForms`） |
| 客户端模块请求 | 除平台基座（`react` / `react-dom/client` / `react/jsx-runtime`）外无任何请求 —— 所有 DSH import 都是纯类型、打包时被擦除 |

## 安装 / 卸载

> **v0.11.0 发布状态：** 源码已推送到 GitHub `main`（tag `v0.11.0`，发布提交 `2303e0a`），GitHub Release `v0.11.0`（Latest）与 npm `@txc2768651338/dsh-effort-slider@0.11.0`（`latest`）均已发布。本版本新增 `fish`（大肥鱼）与 `whale`（小鲸鱼）两种专属滑块样式（共 17 种，默认仍为 `fire`）。兼容 DSH `0.3.x` 与 `0.4.0-rc.x`（`engines.dsh` = `>=0.3.0-rc.1 <0.4.1-0`）；GitHub Actions CI 三矩阵（`0.3.0-rc.1`、`0.3.0-rc.3`、`0.4.0-rc.2`）真实宿主验证与本地 typecheck / build / test、Windows 隔离宿主 `0.4.0-rc.2` E2E 全部通过；Electron 桌面端、Windows 原生宿主窗口与正式 `0.4.0` 未单独实测。npm 包、GitHub 安装与本地构建产物共用同一版本号与 `lib/` 构建产物；安装后需重启 DSH 并刷新一次页面。验证范围、证据与已知限制见 [v0.11.0 发布验证记录](docs/testing/release-v0.11.0-20270102.md)。

```sh
# npm（推荐，固定版本）
dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.11.0

# 或直接从 GitHub 安装（lib/ 构建产物已提交，无需本地构建）
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# 或本地构建后从检出目录安装
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> 安装后**重启 DeepSeek Harness**，并在 Web 页面按一次 **Ctrl+F5**。
> `lib/` 构建产物已提交，GitHub 安装无需本地构建。
> npm 归档同时附带 `docs/lang/` 下的全部语言 README。

**从「固定在旧 DSH 上的版本」升级过来？** 请删掉 `~/.dsh/profiles/web/cordis.patch.yml` 里的
`- id: ui-effort-slider` / `disabled: true` 行，否则新构建仍处于关闭状态。

| 操作 | 命令 |
| --- | --- |
| 升级 | `dsh plugin --profile web update @txc2768651338/dsh-effort-slider`（或重跑 add），然后重启 DSH |
| 卸载 | `dsh plugin --profile web remove @txc2768651338/dsh-effort-slider`，并从 `cordis.patch.yml` 移除其行（如有） |

## 快速开始

1. 安装插件并重启 DSH，页面按 `Ctrl+F5`。
2. 点击输入框上方的模型菜单（root 菜单第二行）→ 点 **「推理等级」** → 弹出 Effort 滑块面板。
3. 拖动滑块选择档位，松手自动吸附；面板关闭后模型菜单上的档位值保持对应颜色。
4. 自定义模型无思考强度时，面板自动以通用 5 档打开；pi-ai 模型在宿主侧自动补写线级字典（热生效）。

DevTools Console 出现 `[effort-slider] intercept row: ...` 表示拦截成功。

## 配置

| 项目 | 详情 |
| --- | --- |
| 插件级选项 | 插件的 profile entry 配置（`enabled` / `sliderStyle` / `defaultDialect` / `routes` / `debugReport` / `rememberedEfforts`）；插件设置页可视化配置前五项（滑块样式、推理强度供给开关、默认线方言、路由覆盖表与诊断报告），`rememberedEfforts` 由面板成功提交与设置页「模型档位记忆」区自动维护；DSH 经 SettingsForms 展示 volatile 字段，保存后无需重挂载即生效 |
| 滑块样式 | `fire`：现有火焰面板（默认）；`native`：DSH 原生等级菜单；`claude`（持久化键名）：现有的主题感知矩阵滑块，保持不变；`ripple`：涟漪矩阵，确认新档时释放切档光环、火花与扫光，最高档展开能量矩阵；`codex`：Codex 流光，按亮/暗主题使用白色或炭灰卡片，普通档蓝色填充，只有明确处于最高档时才点亮蓝紫流光、漂移星点与紫色辉光；`aurora`：青紫渐变光晕；`pixel`：像素网格与方形旋钮；`coral`：珊瑚暖色与圆润旋钮；`inset`：内嵌凹槽与凸起旋钮；`orbit`：轨道环与蓝紫节点；`glass`：磨砂玻璃与半透明高光；`vinyl`：黑胶唱片与琥珀沟槽；`ink`：水墨朱印与宣纸墨晕；`tide`：深海潮汐与上浮气泡；`origami`：纸艺切面与棱光彩带；`fish`：大肥鱼专属滑块，蓝描边胶囊轨道内嵌鲸尾水浪与上浮气泡，大肥鱼头像贴纸作为带呼吸/感叹弹跳/柔光扫过的滑钮，长按会被“拎起来”播放真实动画贴纸，松手回弹不改档位；`whale`：小鲸鱼专属滑块，左侧鲸鱼、右侧蝴蝶结尾鳍与水滴，胶囊轨道内以参考图浪花星光作亮蓝填充，整条轨道连续拖动、松手吸附，支持键盘/重置/记忆与减少动态效果。设置会持久保存，并实时同步到当前页面 |
| 默认值 | `enabled: true`，`sliderStyle: fire`，`defaultDialect: effort`，`routes: {}`，`debugReport: false`，`rememberedEfforts: {}` |
| 环境变量 | 无自有变量，遵循 DSH 的 `DSH_HOME` 解析 |
| 敏感项 | 无 — 不读取、不存储任何密钥/令牌/凭据 |

```yaml
effort-slider:
  enabled: true          # 供给总开关
  sliderStyle: fire      # fire（现有火焰）、native（DSH 原生）、claude（既有矩阵滑块）、ripple（涟漪矩阵）、codex（Codex 流光）、aurora、pixel、coral、inset、orbit、glass、vinyl、ink、tide、origami、fish（大肥鱼）、whale（小鲸鱼）
  defaultDialect: effort # 全局默认线方言
  routes:
    my-gateway: deepseek # 按路由覆盖
  debugReport: false     # 每轮供给输出明细报告（路由/模型/方言/写入或跳过原因），并以 llm/stream 逐请求追踪档位，均输出到宿主日志
  rememberedEfforts: {}  # 模型档位记忆（provider → model → 档位 id），由插件自动维护并持久化，默认空
```

插件设置页除滑块样式外，还提供「推理供给」与「诊断摘要」两块（「推理供给」区顶部会醒目提示：如果不了解这些设置，请保持默认不要动）：

- `enabled`：推理强度供给开关。关闭后只停止为缺少 reasoning 声明的自定义模型补写档位字典，**不会回滚已写入的档位**（热生效）。
- `defaultDialect`：默认线方言下拉框，8 种方言均附一句线级效果说明（例如 `qwen` → `enable_thinking`）。线方言只在声明 `api: openai-completions` 的路由上翻译档位。
- `routes`：路由覆盖表。为个别路由指定不同方言；路由名会去首尾空白、必须非空且不可重复，空表即清空全部覆盖。编辑后需点「保存覆盖」整体写入；保存失败会保留草稿并提示，可点「还原」放弃未保存修改。
- `debugReport`：诊断报告开关；开启后在宿主日志输出逐模型供给明细与逐请求档位追踪（搜索 `effort-slider: [debug]`）。
- **诊断摘要**：按当前保存的配置实时生成，展示五项配置当前值，并可用「复制排查信息」复制到问题反馈中（不包含会话内容或凭据）。客户端拿不到宿主侧逐模型供给结果与逐请求日志，因此摘要只陈述当前配置与客户端可见事实，不宣称方言已生效；`fire`、`ripple` 与 10 款紧凑变体的 `?` 排查提示也会显示当前路由、生效方言（含来源）与开关状态，Claude、Codex、大肥鱼与小鲸鱼样式请以设置页诊断摘要为准。
- **底部项目支持栏**：设置页最底部的无边框微明度横条，左侧为「点个 Star ⭐ · 遇到问题？提 issue ↗」两个 GitHub 链接（点击后在新标签页分别打开本仓库与 Issues，支持键盘 Tab 聚焦与可见焦点环），右侧为当前版本号（构建时由 `tsdown` 从 `package.json` 注入，无需手改前端常量）；文案随中英文界面切换，字重与颜色随亮暗主题适配。链接点击会在浏览器控制台留下 `[effort-slider] support link opened` 记录，无后台预取。

**快捷键与模型档位记忆（使用侧效率）**：插件通过 DSH 官方 `ctx.shortcuts` 注册五个可改绑命令：打开 / 收起推理强度面板（`dsh-effort-slider.open`，默认 `Primary+Alt+E`）、升一档（`dsh-effort-slider.effort-up`，默认 `Primary+Alt+]`）、降一档（`dsh-effort-slider.effort-down`，默认 `Primary+Alt+[`）、下一种滑块样式（`dsh-effort-slider.style-next`，默认 `Primary+Alt+.`）、上一种滑块样式（`dsh-effort-slider.style-prev`，默认 `Primary+Alt+-`）。`Primary` 在 Windows / Linux 为 Ctrl、macOS 为 Command。命令在页面区域与插件面板自身控件（包括聚焦后的滑块）内生效，其它输入框、编辑器、终端与模态层不触发；打开/收起与升/降档命令在 `native` 样式下不接管，但切换滑块样式两个命令在 `native` 下依然生效，方便不打开设置页就切回定制滑块。插件设置页的「快捷键」区列出全部五个命令，展示 DSH 快捷键目录中的当前键位，并可直接「录制快捷键」「恢复默认」或「解绑」——录制时按下新的组合键（Esc 取消），经官方 `shortcuts.edit` 持久化到本机，不依赖 DSH 是否提供快捷键设置页；与其它命令冲突、缺少修饰键或平台不允许的组合会在保存前被拦下并提示冲突命令名称（Web Linux 默认未绑定，受宿主允许的 Web 组合限制）。使用快捷键成功打开/收起面板、升降档或切换样式后，页面底部会弹出一枚不拦截点击的轻量成功 Toast（打开/收起提示、升降档后的新档位名称，或「已切换滑块样式：<样式名>」），约 1.8 秒后自动消失并尊重减少动态效果偏好；鼠标打开面板不弹 Toast。升 / 降档沿当前模型声明档位顺序前进或后退（无显式档位但有模型默认档时从默认档起步；处于「默认」占位时升档选首个非 OFF 档、降档落到 OFF），到边界、目录未就绪、不可路由或写入被拒时不写，写入复用 `directory.select` 且不改变 provider / model。**切换滑块样式**按设置页卡片顺序在 17 种样式间循环（`fire → claude → native → ripple → codex → aurora → pixel → coral → inset → orbit → glass → vinyl → ink → tide → origami → fish → whale → fire`，`style-prev` 反向），首尾相接；写入走与设置页同一个 `configForms` 表单，立即热生效并持久化到 profile：面板打开时会实时换肤，切到 `native` 会自动收起定制面板。快速连按进入串行写入队列（游标先行推进，不丢步也不乱序）；配置表单未就绪、不可写或未注入 `configForms` 时快捷键直接放行不拦截按键；写入被拒或抛错时不弹成功 Toast、只记控制台 `warn` 并保持当前生效样式，后续按键从真实样式重新计算，成功切换同时记录 `console.info` 便于回溯。

**模型档位记忆**（Host Config `rememberedEfforts`，结构 `provider → model → 档位 id`，默认 `{}`，最多 200 个模型）：面板成功提交显式档位后经现有 ConfigForm 写入该模型记忆（拖动中的节流预览不计入，只记松手 / 失焦 / 键盘 / 点击确认与快捷键切档）；选择或重置为「默认」时清除该模型记忆。打开面板时若当前会话没有显式 `reasoningEffort`、记忆档位仍在当前模型可选档位中且不同于模型声明的默认档，头部会显示一枚紧凑的「上次：<档位>」按钮，点击后才写入；**不会自动应用**，避免与用户主动选择的「默认」互相拉扯或静默拉到高成本档。设置页「模型档位记忆」区列出所有条目（provider / model / 档位），可逐条删除或两步确认清空，全部 17 种样式通用；记忆只保存上述三个 id，不保存会话内容或凭据。

在 DSH 的本插件设置表单中选择 **滑块样式**，保存后刷新页面仍保留。原生模式由 DSH 自己展示等级选择；各定制外观共用原有的模型目录与档位写入逻辑。**矩阵滑块**（`claude`）保留既有实现，参考 [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)（MIT）中的紧凑等级控件，以点阵刻度、竖向胶囊旋钮和填充轨道呈现，跟随 DSH 亮暗主题与减少动态效果设置。

**涟漪矩阵**（`ripple`）是独立外观，不改变其他样式。确认新档时——点击档位、拖动松手落到新档，或使用键盘切档——按档位强弱释放切档特效：最低档收束为安静的内收环；更高档依次加入一道或两道扫光、光波、错峰光环与 4–8 枚火花；最高档以双光环和 8 枚放射火花呈现。按住拖动途经档位会立即更新档位表现（包括最高档矩阵），但不重播该特效；松手落到不同档位才确认并触发。点击当前档、恢复默认档或收到宿主回声均不重播。到达最高档时在轨道内展开既有主题感知 `ClaudeMatrix` 的 canvas 点阵能量场：拖动到达最高档即显示，并保持到离开最高档。其 effort 级别特效与强度辅助函数改编自同一上游项目的 MIT 许可 effort picker；涟漪外观通过本地 tokens 继承 DSH 亮暗主题配色，在减少动态效果时清理切档动画、最高档点阵保留为静态画面并随主题重绘，隐藏页面时暂停动画调度，恢复后不补播。

**Codex 流光**（`codex`）是第五种外观，参考 [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style)（MIT）的推理强度卡片视觉语言并独立接入本插件的模型目录与无障碍滑块。面板使用 16px 圆角紧凑卡片、12px 内边距、1px 描边与柔和投影：浅色主题为白色表面、近黑正文与中性灰次要文字，深色主题为 `#2d2d2d` 炭灰表面与 `#fcfcfc` 正文；普通档标题和填充为 `#2b68cb` 蓝色，最高档标题转为 `#7744c4` 紫色，深色主题则使用提亮的 `#4c9bfe` 填充与 `#b98cff` 最高档标题。白色圆钮不加蓝色描边，以分层阴影表现压感和悬停；卡片右上角的重置按钮为 22px 见方、6px 圆角，轨道位置与圆钮使用分段缓动跟随操作。键盘聚焦时保留清晰的可见描边，这是本插件为无障碍操作增加的反馈。

新增的六种紧凑样式共用原生 range 输入、同一套档位写入逻辑、焦点描边和无障碍语义。`aurora` 用青蓝到紫色的渐变填充配合柔和辉光，仅在最高档播放一次短扫光。`pixel` 采用点阵轨道、蓝色条纹填充、上下错落的像素刻度和方形旋钮，扫描光在高档与最高档加快。`coral` 是暖色表盘：圆钮带放射刻度，松手确认一个非默认档位时以两圈渐隐波纹回应，默认档不显示波纹，拖动预览时隐藏波纹。`inset` 是有明暗主题变量的机械凹槽与凸起旋钮，浅色下为柔和中性的金属质感，深色下为深色凹槽与银色旋钮。`orbit` 固定在深空色卡片上，细环围绕当前节点匀速旋转，高档提速，最高档追加反向虚线外环和更强的青紫辉光。`glass` 使用半透明底板、`backdrop-filter` 背景模糊和彩色光管，支持明暗两套配色。除 `orbit` 固定深色外，其余五款随宿主主题切换；`prefers-reduced-motion` 下关闭装饰动画并保留静态轨道、光效与刻度。

随后新增的四款继续使用同一原生 range、档位写入和无障碍结构，只增加装饰层，不改变指针、键盘或吸附行为。`vinyl` 把轨道做成暖色唱片封套里的烟熏黑胶：琥珀金沟槽围绕迷你唱片形旋钮，一道斜向高光按档位从悠闲到快速扫过，静止档不播放；`ink` 以宣纸纹理为底，墨色渐变沿轨道铺开，方形旋钮像朱砂印章，身后的墨晕持续柔和呼吸。`tide` 是深海青碧底上的流动潮线，浪花高光持续平移并在高档与最高档加快，海玻璃卵石旋钮旁有三枚错峰上浮的气泡；`origami` 用多层彩纸折面填充轨道，风筝形切面旋钮带棱线高光，斜向扫描从普通档的缓行提速到最高档，静止档关闭。四款均随 DSH 亮暗主题改变表面、文字与轨道配色；在 `prefers-reduced-motion` 下停用扫光、墨晕呼吸、浪线和气泡动画，保留静态折面、纹理与轨道。

蓝色填充只有在当前档位 `id === 'max'` 时才渐变为蓝紫流光并点亮轨道内 18 颗漂移星点，即使模型目录重排或最后停在非最高档也不会误亮紫光；进入最高档的瞬间，白色圆钮周围绽出 12 枚紫色放射粒子。回到普通档时最高档叠层淡出，蓝色填充继续跟随当前档位。指针拖动只实时预览，松手后才写入 `reasoningEffort`；键盘移动和重置在提交时写入，外部取消、模型切换或写入失败会回到实际生效档位。重置按钮回到模型实际默认档，在 `prefers-reduced-motion` 下禁用位移动画、流光与粒子，并保留静态最高档渐变与星点。默认仍是 `fire`，原四种样式、设置键与写入协议不变。

**大肥鱼专属滑块**（`fish`，设置页卡片位于 `origami` 之后）是独立的自定义滑块组件，不依赖原生 range 输入。卡片宽 288px、高约 185px、18px 圆角，浅色为海面蓝白渐变与深蓝文字（`#16324d`），深色为深海蓝黑渐变与浅海沫文字（`#e9f4ff`）；标题字重随暗色主题从 600 降到 560。轨道按参考图做成**蓝色描边 + 白色外环 + 柔和蓝晕的胶囊海槽**，未填充处为浅蓝紫槽面；填充为亮蓝渐变，左端内嵌从参考图提取的鲸尾与水浪水印（`assets/fish/fish-tail.webp`，非 OFF 档显现并轻摆），三枚小气泡从水印处错峰上浮，`data-active` 时一道宽而模糊的斜向流光缓慢单向扫过（最高档让水印轻摆与扫光提速）；已移除重复扇形浪花、水珠刻度与实心白点，档位由轨道上方的 OFF / Low / Medium / High / MAX 标签直接标示。**84×64px 的大肥鱼头像贴纸**直接替代普通滑块：素材从用户参考图提取（大蓝眼、张口笑、女仆头饰、鲸耳与鲸尾），带厚白描边与浅蓝外晕，压成 297×227 WebP 并在构建时内联（`assets/fish/fish-idle.webp`），贴纸上下溢出轨道 16px；右上角两枚蓝色感叹标记（`assets/fish/fish-sparks.webp`）随贴纸错峰弹跳，静置时贴纸轻微呼吸浮动、悬停时感叹跳动加快，拖动时轻抬并微倾。拖动时贴纸位移与填充宽度由同一个连续 CSS 变量 `--fish-ratio` 驱动，直接写 DOM、不叠加过渡，因此贴纸紧跟指针、不滞后（填充宽度 = 进度 ×（轨道内宽 − 42px）；258px 轨道减去两侧 2px 蓝描边后内宽 254px，OFF 时恰为 0 不留蓝边，最高档为 212px 到贴纸中心）；拖动中只按取整结果更新标题与档位，松手才调用 `directory.select` 提交一次，吸附过程使用短促回弹缓动；点击轨道空白处会把贴纸跳到该位置并开始拖动；快速点按贴纸不改变档位。

按住鱼贴纸约 **0.42 秒**（贴纸外出现圆角线性进度环，同时贴纸轻微下压、底部提示切换为「被拎起来啦 · 松手放回原位」），或聚焦滑块后按住空格 / Enter，会进入「被拎起来」状态：静立贴纸与感叹标记淡出，原位弹出一张 80px 圆角贴纸，播放 16 帧、1.6 秒循环的真实大肥鱼被手捧并戳肚皮的动画（来自网络流传的大肥鱼表情动画，画面自带「用户坏~!/不要啦~!」手写字；切成 2560×160 的 16 帧横条 WebP 并以 `steps(16)` 逐帧播放，重复长按会从头开始播放；素材来源与署名见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)）。被拎起时贴纸会像钟摆一样轻摆，按住并左右移动指针时贴纸以 1:1 方式跟随指针平移（±12px）与倾斜（±16°）；松手只播放回弹落地动画并恢复静立贴纸，**不会提交新档位、也不会写入 `reasoningEffort`**。第一次按 Esc 只把大肥鱼放回原位（由滑块阻止事件传播），再按一次 Esc 才收起面板。指针取消、丢失捕获、窗口失焦、页面隐藏、控件禁用或模型目录切换都会立即清理长按计时与拎起状态并回到已生效档位，快速重复长按不会堆积动画。

键盘仍使用完整的 `role="slider"` 语义：方向键 / Home / End / PageUp / PageDown 按档位提交，空格 / Enter 按住进入被拎起状态（自动重复的 keydown 被忽略），松开即放下，Escape 放下；仅键盘操作时显示 2px 焦点描边，鼠标点按不显示焦点框。读屏通过隐藏的 `role="status"` 实时播报「大肥鱼被拎起来了 / 大肥鱼回到原位」，被拎起时滑块 `aria-describedby` 指向提示文案。每次拎起与放下都会输出 `console.info('[effort-slider] fish knob grabbed/released', { level, holdMs/heldMs })` 便于回溯；写入失败时标题短暂显示「写入失败」并把贴纸回退到实际生效档位，重置按钮复用与 Codex 相同的默认档写入逻辑，「上次：<档位>」建议按钮同样可用。`prefers-reduced-motion: reduce` 下关闭贴纸呼吸、感叹弹跳、鲸尾轻摆、气泡上浮、柔光扫过、钟摆、逐帧播放与所有过渡，被拎起状态停在贴纸首帧并保留状态与提示文案，仍可清楚感知操作反馈。四张 WebP 素材（静立贴纸、双感叹标记、鲸尾水浪、被拎起 16 帧条带）均在构建时以 data URL 内联进 `lib/client.js`，运行期不发起任何网络请求，发布包无需额外携带 `assets/`。

**小鲸鱼滑块**（`whale`，设置页卡片位于 `fish` 之后）是独立的自定义滑块组件，不依赖原生 range 输入。卡片宽 320px、高约 172px、18px 圆角，按全局界面规范不设装饰性边框，只用海面渐变、1px 内高光与柔和投影分层；浅色为海蓝白渐变与深蓝文字（`#17324e`），深色为 `#162b3e → #0a1828` 深海渐变与浅海沫文字（`#e9f4ff`），标题字重在暗色主题从 600 降到 560。轨道严格按用户参考图布局：**左侧小鲸鱼、气泡与喷水，右侧蝴蝶结尾鳍与两枚水滴，中间为蓝紫描边与双层高光的胶囊海槽**；小鲸鱼与右侧尾鳍素材从参考图抠出并在构建时内联（`assets/whale/whale-head.webp` 326×252、`whale-tail.webp` 233×240，尾鳍素材中的内槽透明，让填充可以一直延伸到右端盖内），鲸鱼补绘白色贴纸边缘，静置时播放 4.2 秒轻微呼吸浮动（最高档 3 秒、悬停 2.7 秒），拖动时轻抬、微倾并放大 3.5%。填充底图 `assets/whale/whale-fill.webp`（769×71）裁取参考图填充段的底色、浪花与四角星光，在圆角端盖之前截断后镜像延展到满档宽度；CSS 以 `aspect-ratio: 1188 / 314` 保持参考图比例，填充位于胶囊内槽（宽为轨道宽度的 97.218%），由唯一连续变量 `--whale-ratio` 直接驱动宽度（OFF 恰为 0、MAX 到达右端内缘），拖拽阶段禁用宽度过渡以紧跟指针，松手用 200ms 轻回弹吸附；`background-size: cover` 让短填充只揭示图案左侧而不横向压扁。非 OFF 档一道宽 36% 的柔光带 4.8 秒单向扫过（最高档 3.3 秒并增强蓝色辉光），减少动态效果时全部停止，仍保留静态浪花、星光与档位提示。

**小鲸鱼交互**：在轨道任意位置按下即跳到该进度并开始连续拖动，拖动中只按取整结果更新标题、刻度与 `aria-valuenow`，**松手才调用 `directory.select` 提交一次**；方向键 / Home / End / PageUp / PageDown 按档位提交，仅键盘操作时显示 2px 焦点描边，指针点按不显示。指针取消、丢失捕获、窗口失焦、页面隐藏、控件禁用或模型目录切换都会立即清理拖动并回到实际生效档位，不产生误写。重置按钮、模型切换按钮、「上次：<档位>」建议按钮沿用共享逻辑；写入被拒时标题短暂显示「写入失败」并回退，成功提交与重置分别记录 `console.info('[effort-slider] whale level committed', { level, index })` 与 `console.info('[effort-slider] whale reset to default', { level })`，失败记录 `console.warn`。`role="slider"`、`aria-valuemin/max/now/valuetext` 与指向提示文案的 `aria-describedby` 完整保留；`prefers-reduced-motion: reduce` 下停止鲸鱼浮动、扫光与全部过渡，填充保持静态可读。`?` 排查提示不适用于该独立卡片，诊断请以设置页「诊断摘要」为准。

## 权限与数据

| 范围 | 内容 |
| --- | --- |
| 文件（读） | 无 — 不读写任何用户文件（设置经 DSH settings 服务） |
| 网络 | 无自有后台网络请求 — 面板读写浏览器内的 Model Controller 共享目录，最终 `session.selectModel` 调用复用 DSH 既有连接；设置页底部 Star / issue 链接仅在用户主动点击时于新标签页打开 GitHub；大肥鱼滑块的静立贴纸、感叹标记、鲸尾水浪与长按动画贴纸，以及小鲸鱼滑块的鲸鱼头、蝴蝶结尾鳍与浪花填充底图均在构建时内联为 data URL，运行时不下载网络素材 |
| 凭据 | 永不读取 |
| 用户数据 | 不读取（不接触会话内容/消息/提示词；仅经共享模型目录读写当前会话的 provider/model/`reasoningEffort`） |
| 档位记忆 | 仅在插件 DSH 设置项 `rememberedEfforts` 中保存 provider id、模型 id 与档位 id（最多 200 个模型）；不保存会话内容、提示词或凭据 |

## 工作原理

| 半区 | 文件 | 职责 |
| --- | --- | --- |
| 宿主 | `lib/index.js` | 通用思考强度供给：定位 pi-ai profile entry（`llm-pi-ai`），经 `settings.describe()` 读取，经 `settings.mutate` 补写线方言（`buildProvisionOps`，幂等、尊重用户声明）；监听 `llm/adapters-updated` / `settings/document-updated`。`debugReport: true` 时每轮供给输出逐路由/逐模型明细（写入字段或跳过原因，方言不生效处注明）替代单行计数，并以只读 `llm/stream` 透传逐请求记录 `[debug] request route=… model=… effort=…` |
| 浏览器 | `lib/client.js` | 捕获阶段拦截模型菜单「推理等级」行 → 弹出 Effort 面板；经 `ctx.modelDirectories.directoryFor(sessionId)` 读目录、经 `directory.select({ reasoningEffort })` 写入；面板关闭后经 MutationObserver 守护菜单行档位色 |

> 浏览器半区遵循官方外部插件约定：经典脚本 + `window.__ModuleLoader__.load` 工厂；
> `react` / `react-dom/client` / `react/jsx-runtime` 走平台 externals；
> `effort.module.css` 由 lightningcss 哈希类名并内联，在工厂执行时注入 `<style data-plugin>`。

## 常见问题

| 现象 | 解决 |
| --- | --- |
| `duplicate factory registration for "dsh-effort-slider"`，随后 `web boot: 1 entry did not activate` | npm 0.5.1 带了仍注册无 scope 名称的旧客户端产物。将重新构建的 v0.5.2 安装到出错的 profile 后重启 DSH；反复刷新无法修复磁盘上的产物。无 scope 的 npm 包 `dsh-effort-slider` 由其他维护者维护，本项目工厂 ID 必须是 `@txc2768651338/dsh-effort-slider` |
| 模型菜单没有「推理等级」行 | 该模型未声明 reasoning 元数据且宿主供给未生效 — 确认重启过 DSH，并在插件的设置页（其 profile entry 配置）检查 `enabled`；将 `debugReport` 设为 `true` 后到宿主日志查看逐模型供给明细 |
| 面板显示「当前模型不支持思考强度调节」 | 通用兜底未启用 — 升级到 v0.2.0+ 并重启 |
| 插件根本没加载（行被标了 `disabled: true`） | 旧构建曾在 `~/.dsh/profiles/web/cordis.patch.yml` 里被关掉；删掉该行再重启 |
| 拖动后档位不生效 | 先在插件设置页的「诊断摘要」或面板内的 `?` 排查提示（fire、ripple 与 10 款紧凑变体）核对当前路由、生效方言与开关状态；再检查目标端点的线方言是否匹配（见上方方言表 —— 方言只在 `api: openai-completions` 路由上翻译），或为该路由显式设置 `defaultDialect`。将 `debugReport` 设为 `true` 后，宿主日志覆盖整条可验证链路：逐模型明细精确写出写了什么（或因何跳过）并标注方言不生效的路由；`[debug] request route=… model=… effort=…` 行证明每次调用携带的档位。剩下只有 pi-ai 内部的线上翻译是插件观测不到的。面板的 `?` 按钮复述了这份排查清单 |
| 安装后仍出现另一个滑块 | 由其他维护者维护的无 scope 包 `dsh-effort-slider` 也使用 `ui-effort-slider` 条目和同一 CSS 标签。请在 DSH 插件管理中停用该竞争 bundle，保留 `@txc2768651338/dsh-effort-slider` 启用，然后完整重启 DSH；其安装文件可以保留。同机安装不代表两套滑块可以同时控制同一菜单 |
| 与其它皮肤插件冲突 | 若同时安装了会拦截「推理等级」行的皮肤（如 dsh-ui-web 系列的 aurora），需将其拦截段禁用，避免双面板 |
| 快捷键无反应或想改绑 | 在插件设置页的「快捷键」区查看并修改「打开 / 收起推理强度面板」「推理强度升一档 / 降一档」「切换到下一种 / 上一种滑块样式」五个命令：点「录制快捷键」按下新组合（Esc 取消），或点「恢复默认」「解绑」；录制结果经 DSH 官方 `shortcuts.edit` 写入本机快捷键偏好，冲突/缺少修饰键/平台不允许的组合会在保存前提示；默认键位为 `Primary+Alt+E`、`Primary+Alt+]`、`Primary+Alt+[`、`Primary+Alt+.`、`Primary+Alt+-`。输入框、编辑器、终端或模态层打开时按设计不触发；`native` 样式下打开/收起与升/降档不接管（切换样式仍可用，可直接切回定制样式）；Web Linux 默认未绑定，请按宿主允许的组合自行绑定；快捷键写入失败只记控制台 warn 且不改变当前档位或滑块样式 |
| 面板出现「上次：<档位>」 | 表示当前会话未显式设置档位且该模型有仍有效的档位记忆。点击按钮才应用；选择 / 重置「默认」会清除记忆，也可在设置页「模型档位记忆」逐条删除或两步确认清空；不会自动写入 |
| 大肥鱼滑块怎么玩 / 长按没有反应 | 在设置页「滑块样式」选择「大肥鱼」（`fish`）。按住大肥鱼头像贴纸约 0.42 秒（期间不要移动超过 4–6px，否则会按设计转为拖动）或聚焦滑块后按住空格 / Enter 即被“拎起来”播放动画贴纸，松手回弹且不改变档位；按 Esc 先放下再按一次才关面板。开启了系统「减少动态效果」时所有装饰动画停止、贴纸停在首帧；写入被拒时标题会短暂显示「写入失败」并回退到实际档位。大肥鱼素材已内联在 `lib/client.js` 中，无需联网即可显示 |
| 小鲸鱼滑块怎么拖动 / 为什么没有圆钮 | 在设置页「滑块样式」选择「小鲸鱼」（`whale`）。该样式按参考图做成整条胶囊轨道即滑块：鲸鱼固定在左端、尾鳍固定在右端，直接在轨道任意位置按下并左右拖动即可连续预览，松手吸附并写入；也可聚焦后使用方向键 / Home / End / PageUp / PageDown。鲸鱼与尾鳍素材已内联，深色主题下填充仍保留参考图亮蓝色，减少动态效果时只停止浮动与扫光，不影响拖动与键盘操作 |
| 浅色模式下默认「火焰滑块」面板变透明、标题/刻度失掉原配色、`?`/`×` 露出浏览器默认按钮外观，拖动时还可能出现黑色底轨与丢失的圆钮 | 这是 v0.9.0 发布包中的已知问题（紧凑变体共用 `--v-*` 样式误命中同样带有 `data-slider-style` 的 `fire`），已在 **v0.10.0** 正式修复：共享规则改由 `data-effort-visual-variant` 限定，`fire` 恢复其自带的深色紫光卡片（浅色宿主下也保持原设计），其余样式继续各自随主题显示。升级到 `@txc2768651338/dsh-effort-slider@0.10.0` 并刷新/重启宿主即可解决 |
| 重启后版本仍显示旧版 | `file:` 安装是快照拷贝 — 用 `github:` 安装或重跑 add 后再重启 |
| 日志在哪 | 宿主错误看 DSH 启动日志（`debugReport: true` 时供给明细与逐请求档位追踪以 `effort-slider: [debug]` 行输出）；客户端错误看浏览器 DevTools（F12）Console（`[effort-slider]` 前缀） |

## 结构

```text
src/
  index.ts                  宿主半区：经 SettingsForms 接缝的 pi-ai 线级供给
  effort-core.ts             纯逻辑：方言 → 线级映射、供给补丁生成（单测覆盖）
  client/
    index.ts                浏览器半区：拦截模型菜单「推理等级」行 + 面板锚点挂载 + 菜单行着色
    css-modules.d.ts
    effort/
      directory.ts          ctx.modelDirectories / ctx.sessions 的结构面（纯类型，不 import DSH 运行时）
      EffortPanel.tsx       Effort 面板（档位/刻度/滑块/辉光）
      useWebglFire.ts       WebGL2 三通道火焰循环（弹簧跟随 + 空闲休眠）
      shaders.ts            顶点/点火/模糊/合成着色器
      effortColors.ts       档位 → 颜色映射（面板与菜单行共用）
      effort.module.css     面板样式（lightningcss 内联注入）
      codex-slider.tsx      Codex 流光滑块：主题感知卡片、指针/键盘预览、提交与减少动态效果
      codex.module.css     Codex 流光的外观、渐变轨道、星点与最高档绽光（lightningcss 内联注入）
      fish-slider.tsx      大肥鱼滑块：84×64 贴纸滑钮连续跟手拖动、长按拎起贴纸动画、键盘按住/放下与无障碍状态
      fish.module.css      大肥鱼参考图样式：蓝描边胶囊轨道、鲸尾水浪/气泡/柔光扫过、贴纸呼吸/感叹弹跳、进度环、逐帧动画与减少动态效果（lightningcss 内联注入）
      whale-slider.tsx     小鲸鱼滑块：320px 无边框海面卡片、整条轨道连续拖动、松手吸附、键盘/重置/失败回退与无障碍语义
      whale.module.css     小鲸鱼参考图样式：胶囊海槽、97.218% 连续填充、鲸鱼浮动/拖动轻抬、柔光扫过与减少动态效果（lightningcss 内联注入）
assets/whale/
  whale-head.webp         326×252 左侧鲸鱼、气泡与喷水（含白边，构建时内联）
  whale-tail.webp         233×240 右侧蝴蝶结尾鳍、水滴与右端盖（内槽透明，构建时内联）
  whale-fill.webp         769×71 浪花与四角星光填充底图（镜像延展到满档，构建时内联）
assets/fish/
  char-source.webp        用户提供的透明底大肥鱼角色原图（素材留档）
  fish-idle.webp          297×227 参考图提取的头像贴纸（白边+蓝晕，构建时内联）
  fish-sparks.webp        55×54 参考图提取的右上角双感叹标记（构建时内联）
  fish-tail.webp          180×69 参考图提取的鲸尾与水浪水印（构建时内联）
  fish-grabbed-strip.webp 16 帧“被手捧戳肚皮”动画横条（构建时内联）
cordis.patch.yml           bundle 补丁（insert ui-effort-slider 行）
lib/                       构建产物（client.js 附带 sourcemap）
test/                      host.spec.mjs 宿主单测 + host-apply.spec.mjs + client.smoke.mjs 冒烟测试
```

## 开发

```sh
pnpm install
pnpm build       # tsdown → lib/index.js（宿主半区）+ lib/client.js（浏览器半区）
pnpm typecheck   # tsc --noEmit，对 @deepseek-ai/* 0.4.0-rc.2 校验（含官方快捷键服务契约）
pnpm test        # 包名一致性、跨目录构建一致性、供给纯逻辑
pnpm exec playwright install chromium # 未安装 Chromium 时执行一次；Windows 默认使用 Edge
pnpm test:live   # 在真实 DSH 0.4.0-rc.2 安装 npm 打包产物并操作界面
# 通过 DSH_TEST_VERSION 指定宿主版本（CI 矩阵覆盖 0.3.0-rc.1、0.3.0-rc.3、0.4.0-rc.2）；v0.5.2 是 0.2.x 的最后一个版本。
```

`test/` 验证层次：

| 文件 | 覆盖范围 |
| --- | --- |
| `package-config.spec.mjs` | 使用 YAML / TypeScript 解析 bundle 和实际 JavaScript，核对唯一工厂、带 scope 的分发包名与 prepack 构建校验 |
| `build-determinism.mjs` | 在两个测试工作目录构建原样源码，逐字节对比三份产物 |
| `host.spec.mjs` | 纯逻辑：方言 → 线级映射、供给补丁生成、幂等 |
| `live-profile.spec.mjs` | 启动由 `DSH_TEST_VERSION` 指定的官方 DSH（默认 0.4.0-rc.2）、通过 CLI 安装实际 npm 打包产物，在 Edge/Chromium 中验证带 scope 的客户端启动、鼠标/键盘 OFF/MAX 落盘、拖动期间面板不被外部点击误关、外部点击/Esc 关闭、刷新恢复、窄屏布局和即时方言更新；覆盖全部 17 种样式（含大肥鱼的真实长按拎起贴纸、指针摆动与松手零写入、空格长按，以及小鲸鱼的轨道拖动连续预览、松手单次提交、键盘/重置、减少动态效果与亮暗主题刷新持久化）；设置 `DSH_TEST_COINSTALL=1` 可同时安装另一个无 scope 的滑块包 |

CI 运行 typecheck、单元测试、构建新鲜度门禁和真实 DSH 验收任务，矩阵覆盖 DSH `0.3.0-rc.1`、`0.3.0-rc.3`、`0.4.0-rc.2`。Windows 测试运行时、独立 profile、截图和报告保存在 `E:\Codex\Workspace\dsh-effort-slider-20261101`，进程临时目录为 `E:\Codex\Temp`；其它平台使用被忽略的 `output/`。可通过 `DSH_TEST_WORKSPACE` 指定测试工作目录。真实验收覆盖配置、模型目录和会话选择，不发送模型生成请求；历史替身测试不纳入发布验证。`npm pack` 和发布都会执行 `prepack`，重新构建并校验实际产物；`build-determinism.mjs` 会把 `assets/fish` 与 `assets/whale` 一并复制到两个不同路径的检出目录，确保内联图片后的产物仍逐字节一致。

热更新桥接会检测 DSH 0.2.1 内部的 HMR 事务上下文，在排队前退出该异步上下文；实际写入仍使用带修订号校验的公开设置 API 及其独占队列。真实测试通过 `DSH_TEST_VERSION` 读取宿主版本；v0.6.0 在 0.3.0-rc.1 上验证了拖动隔离与外部点击关闭，0.2.x 宿主保持 v0.5.2 的实现。

**贡献.** Fork → 修改 → `pnpm build` → 跑 `pnpm test` → 向 `main` 开 PR。小修复（文档、测试）无需事先讨论；报告问题时附 DSH 版本与具体报错。

## 许可证与安全

**许可证**：BSD-3-Clause — 见 [LICENSE](LICENSE)。
火焰滑块与推理等级菜单接入参考了社区 dsh-ui-web 的 aurora 皮肤（上游仓库
Apache-2.0，aurora 包 BSD-3-Clause）；既有的 Claude 矩阵与紧凑滑块参考
[dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)（MIT）。独立的涟漪矩阵外观也改编了该项目的 MIT 许可 effort 级选择特效（光环、火花与扫光）、强度辅助函数与最高档能量矩阵表现。Codex 流光外观的紧凑卡片、蓝紫轨道、白色圆钮、星点与最高档绽光参考了 [DSH-Codex-Style](https://github.com/xinxing1708/DSH-Codex-Style)（MIT）。大肥鱼滑块的静立头像贴纸、右上双感叹标记与轨道鲸尾水浪水印（`assets/fish/fish-idle.webp`、`fish-sparks.webp`、`fish-tail.webp`）由用户提供的参考图裁切、抠图并重绘白边/外晕后生成；长按被拎起的 16 帧动画仍来自网络流传的大肥鱼表情动画（经 MFuns 文章《蓝色大肥鱼～》下载的 320×320 GIF，署名信息见该文章中的 @薄暮暝HakuboME / @薄暮絵儚HakuboEMO）；用户此前提供的透明底角色原图（`assets/fish/char-source.webp`）留档保留、不再内联。小鲸鱼滑块的左侧鲸鱼、气泡与喷水、右侧蝴蝶结尾鳍与水滴、胶囊轨道造型及浪花星光填充（`assets/whale/whale-head.webp`、`whale-tail.webp`、`whale-fill.webp`）由用户本轮提供的参考图裁切、抠图、透明化内槽、镜像延展与 WebP 压缩后内联使用。以上素材仅做裁切、抽帧、描边、延展与 WebP 压缩后内联使用，**不改变原素材权利归属**，如权利人提出异议会在后续版本移除或替换。完整上游声明与许可证原文见
[THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

**安全**：本插件不读取任何凭据、不发送任何网络数据（仅与本机 DSH 通信）。安全问题的私下报告请使用
GitHub Security tab 的 **Report a vulnerability**，勿公开张贴利用细节。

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
