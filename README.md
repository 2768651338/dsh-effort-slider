<!-- 中文主版本。其他语言翻译位于 docs/lang/（README_EN / README_JA / README_ES / README_DE / README_RU / README_PT / README_KO）。 -->
<div align="center">

**中文** · [English](docs/lang/README_EN.md) · [Español](docs/lang/README_ES.md) · [日本語](docs/lang/README_JA.md) · [Deutsch](docs/lang/README_DE.md) · [Русский](docs/lang/README_RU.md) · [Português](docs/lang/README_PT.md) · [한국어](docs/lang/README_KO.md)

</div>

> ※ 本文档为中文主版本；其他语言版本均由本文档翻译，如有出入以中文版为准。欢迎通过 Issue / PR 修正翻译。

<div align="center">

# dsh-effort-slider

> **面向 DeepSeek Harness 的可配置推理强度控制插件** —— 提供 `fire`（火焰）、`claude`（矩阵）、`ripple` 和 `native` 四种滑块样式，样式可持久化，第三方模型也能获得真实的协议级推理强度控制。

[![License: BSD-3-Clause](https://img.shields.io/badge/License-BSD--3--Clause-yellow.svg)](LICENSE)
[![DeepSeek Harness](https://img.shields.io/badge/DeepSeek%20Harness-Plugin-4C9AFF.svg)](https://github.com/deepseek-ai/deepseek-harness)
[![version](https://img.shields.io/badge/version-v0.7.0-success.svg)](https://github.com/2768651338/dsh-effort-slider/releases)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6.svg)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB.svg)](https://react.dev)
[![topic: dsh-plugin](https://img.shields.io/badge/topic-dsh--plugin-7B68EE.svg)](https://github.com/topics/dsh-plugin)

<br>

点击模型菜单（官方 root 菜单第二行）的 **「推理等级」**即可打开插件面板。样式可在 DSH 设置中选择，拖动 OFF 到 MAX，松手后吸附到支持的档位。`fire` 提供 WebGL 火焰效果，`claude` 提供矩阵滑块，`ripple` 提供分档确认特效和最高档能量矩阵，`native` 则交回 DSH 原生选择器。宿主侧还能为自定义第三方模型补齐推理元数据和 wire 方言，并可通过 `debugReport` 查看诊断信息。

[功能](#功能) · [兼容性](#兼容性) · [安装 / 卸载](#安装--卸载) · [快速开始](#快速开始) · [配置](#配置) · [权限与数据](#权限与数据) · [工作原理](#工作原理) · [常见问题](#常见问题) · [开发](#开发) · [项目文档](#项目文档)<br>

**演示截图**——四种滑块样式（均取最高档）：

| `fire` — WebGL 火焰 | `claude` — 矩阵滑块 |
| --- | --- |
| <img src="assets/screenshots/slider-fire.png" alt="fire 样式：最高档的 WebGL 火焰效果" width="360"> | <img src="assets/screenshots/slider-claude.png" alt="claude 样式：最高档的矩阵滑块" width="360"> |

| `ripple` — 珊瑚色能量矩阵 | `native` — DSH 原生档位菜单 |
| --- | --- |
| <img src="assets/screenshots/slider-ripple.png" alt="ripple 样式：最高档的珊瑚色能量矩阵" width="360"> | <img src="assets/screenshots/slider-native.png" alt="native 样式：DSH 原生推理等级菜单" width="360"> |



</div>

---

> 🆕 **v0.6.0** — 适配 DSH **0.3.0-rc.1**（`engines.dsh` 收紧为 `>=0.3.0-rc.1 <0.4.0-0`）。DSH 0.3.0 的模型菜单开始把面板内的 `pointerdown` 判定为外部点击，导致拖动途中面板被卸载；宿主现隔离面板的 `pointerdown` / `pointerup` / `mousedown` / `mouseup` / `click`，外部点击与 Esc 关闭行为不变。已在 Windows Edge、隔离的真实 `dsh web` 0.3.0-rc.1 环境实测。DSH 0.2.x 停留在 v0.5.2。
>
> 🌊 **v0.7.0** — 新增独立的**涟漪矩阵**滑块样式：确认档位时按档位触发反馈，最高档展开能量矩阵；既有 `fire`、`claude`、`native` 三种样式保持不变。涟漪矩阵针对亮暗主题调整为珊瑚色点阵与暖白旋钮；新增可持久保存的样式设置，并将上游许可证声明纳入 npm 包。
>
> 🔧 **v0.5.2** — 开发依赖升级至 DSH **0.2.1-rc.5**，发布包在 **rc.4 / rc.5** 上验收。修复 npm 0.5.1 携带旧客户端产物、仍以 `dsh-effort-slider` 注册，导致重复工厂注册和桌面启动重载循环的问题。打包时强制重新构建，并解析实际 JavaScript 核对工厂 ID 与带 scope 的包名，阻止旧产物再次发布。修复实时档位写入触发目录刷新、中途禁用滑块而打断鼠标拖动的问题；写入串行执行，仅保留最新待写档位，并在提交前再次核对当前模型。
>
> 🔧 **v0.5.1** — 适配 DSH **0.2.1-rc.2**：配置改为 volatile 字段；供给写入携带修订号；正确处理 `RemoteResult` 失败；修复档位着色、菜单焦点和旧会话面板。源码构建配置已使用带 scope 的包名，npm 旧产物在 v0.5.2 修正；热更新时通过 DSH 设置队列在当前 HMR 事务之后写入。保留跨目录构建一致性修复，并新增完整 DSH 程序的真实浏览器验收。
>
> 🆕 **v0.5.0** — 评估修复批次。可靠性：面板将「加载中 / 加载失败 / 不支持」拆分为三分支状态并附重试按钮；滑杆写入失败时 header 状态短暂变红而非静默；供给途中检测用户并发编辑（`mutate` 前重读条目，冲突轮让路）；宿主供给全部失败路径均落告警，Effort 行从未被识别时输出一次性诊断。面板交互：跟随滚动/窗口变化重新定位，Esc / 点击外部 / 锚点卸载时关闭，再次点击 Effort 行可收起；刻度点与标签对齐真实吸附位置；滑杆带 `aria-label` / `aria-valuetext`；UI 文案双语（zh/en，跟随 `<html lang>`）。新增 `debugReport` 选项：逐路由逐模型供给明细，并可选只读 `llm/stream` 追踪逐请求记录 route/model/effort；面板 header 的「?」提示指向 `enabled` / 方言 / `debugReport` 排查链路。另外：新增 GitHub Actions CI（typecheck + 测试 + 构建 + 产物新鲜度门禁）；面板开着但不可见时 WebGL 火焰不再 60fps 空烧；npm 包更名为 `@txc2768651338/dsh-effort-slider`（旧无 scope 名 `dsh-effort-slider` 弃用）。
>
> 🆕 **v0.4.0** — 适配 DSH **0.2.0**：DSH 用 `SettingsForms` 取代了原有 settings 服务（设置现以 profile entry 配置形式存在；`installSection` / `settings.get` / `settings/updated` 均已移除）。宿主半区现定位 pi-ai profile entry（`llm-pi-ai`），经 `settings.describe()` 读取、经 `settings.mutate()` 写入，并监听 `settings/document-updated`。客户端半区改由 `retainedBy.mainView` 推导当前会话（`SessionListState.current` 已移除）。插件选项（`enabled` / `defaultDialect` / `routes`）存于插件的 entry 配置，可在 DSH 设置页编辑。不再支持 DSH ≤ 0.1.5（该版本请使用 v0.3.0）。
>
> 🆕 **v0.3.0** — 适配 DSH 0.1.5：客户端 `Context` 改取自 `@deepseek-ai/cordis`，会话状态经 `ctx.modelDirectories` 读写，设置段经 `settings.installSection()` 安装；删除已不可行的适配器元数据包装（见下方「通用思考强度」一节）。不再支持 DSH ≤ 0.1.1。
>
> 🔧 **v0.2.5** — 修复通用供给在显式 `models` 数组上静默失败（dsh-settings 的 path 补丁不能穿过数组节点，现改为整数组替换）。
>
> 🔧 **v0.2.4** — 修复 pi-ai 设置段晚注册时通用供给永不落地（现改为就绪重试）。
>
> 🆕 **v0.2.3** — 模型座位入口按钮的档位名也按档位着色，菜单关闭后常驻可见。
>
> 🔧 **v0.2.2** — 修复菜单整树重挂载时菜单行着色失效（全量节流重涂；档位色可由档位文本反推）。
>
> 🆕 **v0.2.1** — 面板关闭后，模型菜单「推理等级」行上的档位值保留档位色。
>
> ✨ **v0.2.0** — 任何自定义第三方模型/提供商的思考强度调节真实生效（热生效）。
>
> 🎛️ **v0.1.0** — 初始版本：拦截官方「推理等级」菜单，弹出仿 Claude Code 的 Effort 滑块面板。
>
> 各版本完整说明见 [Releases](https://github.com/2768651338/dsh-effort-slider/releases)。

---

## 功能

| 功能 | 说明 |
| --- | --- |
| 🎚️ 无极拖动 | 0–100 连续拖动，实时写入 `reasoningEffort`（16ms 节流，拖动中不堆积请求） |
| 🎯 松手吸附 | 松开/失焦/键盘结束时吸附到最近档位，并补发一次确认写入 |
| 🔥 WebGL 火焰跟随 | 三通道着色器（点火 → 模糊 → 合成），火焰前沿以弹簧阻尼跟随滑块 |
| 🌊 涟漪矩阵 | 第四种外观（`ripple`）：确认新档（点击、拖动松手或键盘切档）时按档位强弱释放光环、扫光、火花与光波；最高档展开能量矩阵。既有 `fire`、`claude`、`native` 的外观与行为保持不变 |
| 🏁 OFF/MAX 刻度 | 首尾档位固定显示 `OFF` / `MAX`，中间档位显示 API 返回名 |
| 🎨 档位状态 | 档位名实时显示在面板头部并随档位切换颜色/辉光；关闭面板后菜单行与模型座位入口按钮（「模型 · 档位」）同色保持（v0.2.3） |
| 🌐 通用思考强度 | 未声明 `reasoning` 元数据的第三方模型自动获得通用 5 档刻度；pi-ai 模型自动补写线级字典，**热生效**（v0.2.0） |

只写 `reasoningEffort`，不动模型选择；无多档推理等级的模型显示「当前模型不提供多档推理等级」。

### 通用思考强度（v0.2.0，v0.3.0 简化）

**任何自定义的第三方模型/提供商都支持思考强度调节，且产生线上实际作用**：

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
| DSH 版本 | **0.3.0-rc.1**（`engines.dsh` = `>=0.3.0-rc.1 <0.4.0-0`）；开发类型固定 0.3.0-rc.1，Windows 上以隔离的真实 `dsh web` profile 验收 |
| 不再支持 | DSH ≤ 0.1.5 —— v0.4.0 面向 0.2.0 引入的 `SettingsForms` settings 服务（DSH 0.1.5 请使用 v0.3.0；v0.2.5 及更早还导入了 `@deepseek-ai/dsh-client-runtime`，该包在 0.1.1-rc.2 之后已被移除）。**v0.7.0 不支持 DSH 0.2.x，请停留在 v0.5.2。** |
| 安装机制 | `dsh plugin --profile web add`（bundle patch + 双半区） |
| 依赖 | `ctx.sessions`（`@deepseek-ai/dsh-api-session-controller`）与 `ctx.modelDirectories`（`@deepseek-ai/dsh-client-ui-model-selection`）；宿主：`ctx.llm`、`ctx.settings`（`SettingsForms`） |
| 客户端模块请求 | 除平台基座（`react` / `react-dom/client` / `react/jsx-runtime`）外无任何请求 —— 所有 DSH import 都是纯类型、打包时被擦除 |

## 安装 / 卸载

```sh
# npm 安装（deepseek1024.com 目录收录的包）
dsh plugin --profile web add @txc2768651338/dsh-effort-slider@0.7.0

# 或从 GitHub 安装（lib/ 构建产物已提交，无需本地构建）
dsh plugin --profile web add github:2768651338/dsh-effort-slider#main

# 或本地构建后从检出目录安装
pnpm install && pnpm build
dsh plugin --profile web add file:./dsh-effort-slider
```

> 安装后**重启 DeepSeek Harness**，并在 Web 页面按一次 **Ctrl+F5**。
> `lib/` 构建产物已提交，GitHub 安装无需本地构建。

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
| 插件级选项 | 插件的 profile entry 配置（`enabled` / `sliderStyle` / `defaultDialect` / `routes` / `debugReport`）；DSH 经 SettingsForms 展示 volatile 字段，保存后无需重挂载即生效 |
| 滑块样式 | `fire`：现有火焰面板（默认）；`native`：DSH 原生等级菜单；`claude`（持久化键名）：现有的主题感知矩阵滑块，保持不变；`ripple`：新的涟漪矩阵，确认新档时释放切档光环、火花与扫光，最高档展开能量矩阵。设置会持久保存，并实时同步到当前页面 |
| 默认值 | `enabled: true`，`sliderStyle: fire`，`defaultDialect: effort`，`debugReport: false` |
| 环境变量 | 无自有变量，遵循 DSH 的 `DSH_HOME` 解析 |
| 敏感项 | 无 — 不读取、不存储任何密钥/令牌/凭据 |

```yaml
effort-slider:
  enabled: true          # 供给总开关
  sliderStyle: fire      # fire（现有火焰）、native（DSH 原生）、claude（既有矩阵滑块）、ripple（涟漪矩阵）
  defaultDialect: effort # 全局默认线方言
  routes:
    my-gateway: deepseek # 按路由覆盖
  debugReport: false     # 每轮供给输出明细报告（路由/模型/方言/写入或跳过原因），并以 llm/stream 逐请求追踪档位，均输出到宿主日志
```

在 DSH 的本插件设置表单中选择 **滑块样式**，保存后刷新页面仍保留。原生模式由 DSH 自己展示等级选择；各定制外观共用原有的模型目录与档位写入逻辑。**矩阵滑块**（`claude`）保留既有实现，参考 [dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)（MIT）中的紧凑等级控件，以点阵刻度、竖向胶囊旋钮和填充轨道呈现，跟随 DSH 亮暗主题与减少动态效果设置。

**涟漪矩阵**（`ripple`）是独立的第四种外观，不改变上述三种样式。确认新档时——点击档位、拖动松手落到新档，或使用键盘切档——按档位强弱释放切档特效：最低档收束为安静的内收环；更高档依次加入一道或两道扫光、光波、错峰光环与 4–8 枚火花；最高档以双光环和 8 枚放射火花呈现。按住拖动途经档位会立即更新档位表现（包括最高档矩阵），但不重播该特效；松手落到不同档位才确认并触发。点击当前档、恢复默认档或收到宿主回声均不重播。到达最高档时在轨道内展开既有主题感知 `ClaudeMatrix` 的 canvas 点阵能量场：拖动到达最高档即显示，并保持到离开最高档。其 effort 级别特效与强度辅助函数改编自同一上游项目的 MIT 许可 effort picker；涟漪外观通过本地 tokens 继承 DSH 亮暗主题配色，在减少动态效果时清理切档动画、最高档点阵保留为静态画面并随主题重绘，隐藏页面时暂停动画调度，恢复后不补播。

## 权限与数据

| 范围 | 内容 |
| --- | --- |
| 文件（读） | 无 — 不读写任何用户文件（设置经 DSH settings 服务） |
| 网络 | 无自有网络请求 — 面板读写浏览器内的 Model Controller 共享目录，最终 `session.selectModel` 调用复用 DSH 既有连接 |
| 凭据 | 永不读取 |
| 用户数据 | 不读取（不接触会话内容/消息/提示词；仅经共享模型目录读写当前会话的 provider/model/`reasoningEffort`） |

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
| 拖动后档位不生效 | 检查目标端点的线方言是否匹配（见上方方言表 —— 方言只在 `api: openai-completions` 路由上翻译），或为该路由显式设置 `defaultDialect`。将 `debugReport` 设为 `true` 后，宿主日志覆盖整条可验证链路：逐模型明细精确写出写了什么（或因何跳过）并标注方言不生效的路由；`[debug] request route=… model=… effort=…` 行证明每次调用携带的档位。剩下只有 pi-ai 内部的线上翻译是插件观测不到的。面板的 `?` 按钮复述了这份排查清单 |
| 安装后仍出现另一个滑块 | 由其他维护者维护的无 scope 包 `dsh-effort-slider` 也使用 `ui-effort-slider` 条目和同一 CSS 标签。请在 DSH 插件管理中停用该竞争 bundle，保留 `@txc2768651338/dsh-effort-slider` 启用，然后完整重启 DSH；其安装文件可以保留。同机安装不代表两套滑块可以同时控制同一菜单 |
| 与其它皮肤插件冲突 | 若同时安装了会拦截「推理等级」行的皮肤（如 dsh-ui-web 系列的 aurora），需将其拦截段禁用，避免双面板 |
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
cordis.patch.yml           bundle 补丁（insert ui-effort-slider 行）
lib/                       构建产物（client.js 附带 sourcemap）
test/                      host.spec.mjs 宿主单测 + host-apply.spec.mjs + client.smoke.mjs 冒烟测试
```

## 开发

```sh
pnpm install
pnpm build       # tsdown → lib/index.js（宿主半区）+ lib/client.js（浏览器半区）
pnpm typecheck   # tsc --noEmit，对 @deepseek-ai/* 0.3.0-rc.1 校验
pnpm test        # 包名一致性、跨目录构建一致性、供给纯逻辑
pnpm exec playwright install chromium # 未安装 Chromium 时执行一次；Windows 默认使用 Edge
pnpm test:live   # 在真实 DSH 0.3.0-rc.1 安装 npm 打包产物并操作界面
# 通过 DSH_TEST_VERSION 指定宿主版本；v0.5.2 是 0.2.x 的最后一个版本。
```

`test/` 验证层次：

| 文件 | 覆盖范围 |
| --- | --- |
| `package-config.spec.mjs` | 使用 YAML / TypeScript 解析 bundle 和实际 JavaScript，核对唯一工厂、带 scope 的分发包名与 prepack 构建校验 |
| `build-determinism.mjs` | 在两个测试工作目录构建原样源码，逐字节对比三份产物 |
| `host.spec.mjs` | 纯逻辑：方言 → 线级映射、供给补丁生成、幂等 |
| `live-profile.spec.mjs` | 启动由 `DSH_TEST_VERSION` 指定的官方 DSH 0.3.0-rc.1、通过 CLI 安装实际 npm 打包产物，在 Edge/Chromium 中验证带 scope 的客户端启动、鼠标/键盘 OFF/MAX 落盘、拖动期间面板不被外部点击误关、外部点击/Esc 关闭、刷新恢复、窄屏布局和即时方言更新；设置 `DSH_TEST_COINSTALL=1` 可同时安装另一个无 scope 的滑块包 |

CI 运行 typecheck、单元测试、构建新鲜度门禁和真实 DSH 验收任务。Windows 测试运行时、独立 profile、截图和报告保存在 `E:\Codex\Workspace\dsh-effort-slider-20261101`，进程临时目录为 `E:\Codex\Temp`；其它平台使用被忽略的 `output/`。可通过 `DSH_TEST_WORKSPACE` 指定测试工作目录。真实验收覆盖配置、模型目录和会话选择，不发送模型生成请求；历史替身测试不纳入发布验证。`npm pack` 和发布都会执行 `prepack`，重新构建并校验实际产物。

热更新桥接会检测 DSH 0.2.1 内部的 HMR 事务上下文，在排队前退出该异步上下文；实际写入仍使用带修订号校验的公开设置 API 及其独占队列。真实测试通过 `DSH_TEST_VERSION` 读取宿主版本；v0.6.0 在 0.3.0-rc.1 上验证了拖动隔离与外部点击关闭，0.2.x 宿主保持 v0.5.2 的实现。

**贡献.** Fork → 修改 → `pnpm build` → 跑 `pnpm test` → 向 `main` 开 PR。小修复（文档、测试）无需事先讨论；报告问题时附 DSH 版本与具体报错。

## 项目文档

项目文档规范见仓库根目录的 [`AGENTS.md`](AGENTS.md)。中文 `README.md` 是主版本；每次新增用户可见功能、修改配置、调整兼容范围或修复用户可见问题，都必须在同一批变更中同步本 README 及各语言翻译（尤其是英文版 [README_EN.md](docs/lang/README_EN.md)）。每个 GitHub Release 必须同时包含对应的 `## 中文` 和 `## English` 说明，并根据仓库证据核对版本、命令、验证结果与已知限制。

## 许可证与安全

**许可证**：BSD-3-Clause — 见 [LICENSE](LICENSE)。
火焰滑块与推理等级菜单接入参考了社区 dsh-ui-web 的 aurora 皮肤（上游仓库
Apache-2.0，aurora 包 BSD-3-Clause）；既有的 Claude 矩阵与紧凑滑块参考
[dsh-claude-style](https://github.com/Nwflower/dsh-claude-style)（MIT）。独立的涟漪矩阵外观也改编了该项目的 MIT 许可 effort 级选择特效（光环、火花与扫光）、强度辅助函数与最高档能量矩阵表现。完整上游声明与许可证原文见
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
