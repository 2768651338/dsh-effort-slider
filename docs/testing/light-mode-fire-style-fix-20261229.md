# 浅色模式滑块样式异常修复与验证记录

- 日期：2026-12-29（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`（`@txc2768651338/dsh-effort-slider@0.9.0`）
- 范围：定位并修复浅色宿主下默认 `fire`（火焰滑块）的样式异常；确认其余 14 种样式（含 10 种紧凑变体）不受影响；在真实浏览器与隔离真实 DSH 宿主中完成回归验证。
- 未发布说明：本次只修改仓库源码、构建产物、测试与文档，未执行 npm / GitHub Release 发布，版本号保持 `0.9.0`。

## 1. 结论

| 项目 | 结果 |
| --- | --- |
| 根因定位 | 完成。`v0.9.0` 新增的紧凑变体共享 `--v-*` 规则以裸属性 `[data-slider-style]` 匹配，误命中同样带该属性的默认 `fire`；`fire` 没有 `--v-*` 变量，导致大量样式声明在计算值阶段变为 `unset`/初始值，面板透明、文字退回宿主深色、按钮退回浏览器默认外观、轨道背景与圆钮丢失。 |
| 代码修复 | 完成。`effort.module.css` 中 36 处共享变体选择器改为只匹配 `data-effort-visual-variant`（该属性仅 10 种紧凑变体渲染）；各变体自己的 `[data-slider-style="…"]` 规则保持不变。`fire` 恢复自带的深色紫光卡片（浅色宿主下也维持原设计），其余样式仍按各自主题渲染。 |
| 修复前复现 | 完成。用未修改构建注入的编译 CSS 在 Edge 中读取 `fire` 计算样式，得到透明面板、无圆角/阴影、宿主深色文字、透明轨道、`?` 按钮为浏览器默认灰底黑框，与用户截图一致。 |
| 修复后静态浏览器校验 | 完成。同一夹具重新读取：面板渐变/13px 圆角/阴影、紫色斜体标题、`#08050e` 轨道与渐变底、发光刻度、淡紫圆角 `?`/`×` 全部恢复；滑块 thumb 规则为底轨渐变而非 `var(--v-knob-bg)`。 |
| `pnpm build` | 通过。仅 `lib/client.js` 随 CSS 变化，`lib/index.js` 不变。 |
| `pnpm typecheck` | 通过。 |
| `pnpm test` | 通过。`PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`；新增 3 条 smoke 断言命中并通过。 |
| 真实 DSH 宿主 E2E | 见 §4.4。 |
| README / 多语言同步 | 完成。中文、英文及其他 6 个语言 README 补充了同一事实的故障排查条目。 |
| 测试产物清理 | 见 §6。 |

## 2. 根因分析

`v0.9.0`（`eea3b72`）为 10 种紧凑变体新增了一层通用的 `--v-*` 变量样式，选择器为：

```css
.panel:not(.claude)[data-slider-style] .inner { background: var(--v-surface); ... }
```

`data-slider-style` 是所有自绘面板都会渲染的属性，默认的 `fire` 面板同样是 `data-slider-style="fire"`，但它属于旧版自带完整配色的样式，并未定义任何 `--v-*` 变量。`v0.8.0` 及更早版本没有这条共享规则，因此这是 `v0.9.0` 引入的回归。

CSS 自定义属性缺失会让声明在**计算值阶段**失效，效果等同于 `unset`，覆盖掉先前同来源的合法声明：

- `.inner`：`background`、`border`、`border-radius`、`box-shadow` 失效 → 面板透明、无圆角、无阴影；只剩 WebGL 黑色 canvas 可见。
- `.glow`：`background`、`opacity` 失效 → 紫色外发光消失。
- `.labelText` / `.status` / `.levelLabel` / `.levelLabelActive`：颜色回退为宿主继承的 `color`（浅色宿主即深色文字）；`.status` 的斜体 Georgia 字体与紫色光晕消失。
- `.close` / `.help`：`background`、`border-color` 失效 → 露出浏览器原生 `button` 的灰底黑框外观。
- `.trackWrapper` / `.trackBg` / `.dot`：轨道底色、边框、圆角、阴影、渐变、刻度全部失效。
- `.range::-webkit-slider-thumb` / `::-moz-range-thumb`：`background: var(--v-knob-bg)`、`box-shadow: var(--v-knob-shadow)` 失效 → 圆钮失去渐变与阴影。

深层原因不是配色本身，而是共享规则的匹配范围过大：它应只作用于真正声明了 `--v-*` 的紧凑变体。

## 3. 修复内容

1. `src/client/effort/effort.module.css`
   - 将 36 处不带具体样式值的通用选择器 `.panel:not(.claude)[data-slider-style]` 全部改为 `.panel:not(.claude)[data-effort-visual-variant]`（包含 `.inner`、`.glow`、文字/刻度、按钮、`.trackWrapper`、`.trackBg`、`.dot`、`.variantFill`、thumb、`:focus-visible` 与 `@media(max-width:420px)` 内的覆盖）。
   - 保留所有具体样式规则 `[data-slider-style="aurora|pixel|coral|inset|orbit|glass|vinyl|ink|tide|origami"]` 原样不动。
   - 在共享层入口补充注释，说明 `fire` 也带 `data-slider-style`，共享层必须用 `data-effort-visual-variant` 隔离。
2. `src/client/effort/EffortPanel.tsx` **无需改动**：`visualCompact` 在 `v0.9.0` 中已输出 `data-effort-visual-variant={visualCompact ? sliderStyle : undefined}`；`claude` / `ripple` / `codex` 与 `fire` 均不渲染该属性，10 种紧凑变体均渲染。
3. `lib/client.js`：由 `pnpm build` 重新生成，编译后的选择器已改为 `[data-effort-visual-variant]`，不再出现裸 `[data-slider-style]`；`lib/index.js`、`lib/client.js.map` 无变化。
4. `test/client.smoke.mjs`：新增 3 条断言——编译 CSS 不含裸 `[data-slider-style]` 且含 `[data-effort-visual-variant]`；各新增外观仍保留自己的 `data-slider-style=<style>` 规则；`fire` 面板不带 `data-effort-visual-variant`、`data-effort-stage` 与变体填充。
5. `test/live-profile.spec.mjs`：在真实宿主流程末尾补充 `fire` 回归——切回 `fire` 后通过真实键盘 `End` 写入 `max`，读取浅色主题下 `fire` 的面板渐变、圆角、阴影、外发光、标题颜色/字体/光晕、刻度、轨道底色/边框/渐变、活动刻度与 `?` 按钮的计算样式；完整刷新后复验浅色；通过真实 Appearance 设置切换为深色后复验并对比浅/深计算样式一致；再切回浅色。另保存 `live-style-fire-light-max.png` 与 `live-style-fire-dark-max.png` 截图供人工检查。

## 4. 验证记录

### 4.1 修复前真实浏览器复现（静态夹具，Edge / Chromium）

- 方法：从修复前的 `lib/client.js` 中取出编译后的 CSS，加载只复刻 `EffortPanel` 真实 DOM 结构的本地夹具（`fire`、浅色背景、无 `body[data-ds-dark-theme]`），用 Playwright 驱动系统 Edge（Chromium 内核）读取 `getComputedStyle` 并截图。夹具仅用于快速定位与对照，不替代 §4.4 的真实宿主验证。
- 关键结果：
  - `.inner`：`backgroundImage: none`、`backgroundColor: rgba(0, 0, 0, 0)`、`boxShadow: none`、`borderRadius: 0px`。
  - `.glow`：`backgroundImage: none`、`opacity: 1`。
  - 标签/状态文字：`rgb(17, 24, 39)`（继承宿主浅色文字）；状态 `fontStyle: normal`、`textShadow: none`。
  - 轨道：`background: rgba(0, 0, 0, 0)`、`borderRadius: 0px`、`boxShadow: none`；激活刻度 `backgroundColor: rgba(0, 0, 0, 0)`。
  - `?` 按钮：`backgroundColor: rgb(240, 240, 240)`、`borderColor: rgb(0, 0, 0)`、`borderRadius: 0px`（浏览器默认按钮）。
  - 与用户截图现象逐项吻合：无卡片底板、标题无原配色、按钮变原生方框、仅黑色 WebGL 轨道可见。

### 4.2 修复后真实浏览器计算样式（同一夹具，重新构建后的编译 CSS）

- `.inner`：`backgroundImage: linear-gradient(160deg, rgb(14, 10, 22) 0%, rgb(20, 14, 32) 50%, rgb(12, 8, 24) 100%)`、`borderRadius: 13px`、`boxShadow: rgba(0, 0, 0, 0.5) 0px 8px 32px 0px, rgba(255, 255, 255, 0.04) 0px 1px 0px 0px inset`。
- `.glow`：`backgroundImage: linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(59, 130, 246, 0.15), rgba(168, 85, 247, 0.2))`、`opacity: 0.6`。
- 标签 `rgb(136, 128, 160)`；顶档状态 `rgb(216, 180, 254)`、`fontFamily: Georgia, "Palatino Linotype", serif`、`fontStyle: italic`、`textShadow: rgb(168, 85, 247) 0px 0px 12px`；激活刻度标签 `rgb(192, 132, 252)`。
- 轨道：`backgroundColor: rgb(8, 5, 14)`、`borderTopColor: rgba(168, 85, 247, 0.08)`、`borderRadius: 8px`；`trackBg` 子层 `backgroundImage: linear-gradient(135deg, rgb(12, 5, 24), rgb(6, 3, 12))`。
- 激活刻度：`backgroundColor: rgb(192, 132, 252)`、`boxShadow: rgba(168, 85, 247, 0.9) 0px 0px 8px 0px`。
- `?` 按钮：`color: rgb(136, 128, 160)`、`backgroundColor: rgba(168, 85, 247, 0.08)`、`borderColor: rgba(168, 85, 247, 0.18)`、`borderRadius: 50%`。
- 匹配到 `fire` 的 thumb 规则为原 `.range::-webkit-slider-thumb`（浅紫渐变 + 阴影），共享变体 thumb 规则只带 `[data-effort-visual-variant]`，不再命中 `fire`。
- 人工查看修复前后截图：修复后为完整的深色紫光面板（标题 `Effort ULTRACODE`、`?`/`×` 圆形/圆角按钮、`OFF/HIGH/MAX` 刻度、深色轨道与淡紫圆钮），无透明穿透或浏览器默认控件。

### 4.3 自动化检查（项目根目录）

| 命令 | 结果 | 证据 |
| --- | --- | --- |
| `pnpm build` | 通过（退出码 0） | `lib/client.js` 239.36 kB（gzip 59.65 kB）；`lib/client.js.map` 72.78 kB；`lib/index.js` 未变化 |
| `pnpm typecheck` | 通过（退出码 0） | `tsc --noEmit -p tsconfig.json` 无报错 |
| `pnpm test` | 通过（退出码 0） | 包配置、构建确定性、Host、Host Apply、客户端 jsdom 冒烟全部通过；新增断言输出 `ok: shared compact-variant --v-* rules are scoped by data-effort-visual-variant, never by bare data-slider-style`、`ok: each added appearance keeps its own data-slider-style rules`、`ok: fire does not opt into the shared --v-* compact-variant layer` |

### 4.4 真实 DSH 宿主 E2E

- 命令：`pnpm test:live`（默认 `DSH_TEST_VERSION=0.3.0-rc.1`；`DSH_TEST_WORKSPACE=E:\Codex\Workspace\dsh-effort-slider-20261101`；测试把 `DSH_HOME` 指向当次运行目录下的隔离 `home`，并让 DSH 监听隔离的随机本地端口）。
- 真实环境：Windows；Node.js `v24.16.0`；pnpm `10.34.5`；从 npm 安装到隔离运行时的官方 `@deepseek-ai/dsh@0.3.0-rc.1` 与 `@deepseek-ai/dsh-llm-pi-ai@0.3.0-rc.1`（没有使用活动 desktop profile 的运行实例）；Playwright 驱动真实 Chromium 内核点击真实 DSH Web 界面。测试模型 DeepSeek Chat 通过隔离 profile 的 `llm-pi-ai` 配置提供通用 5 档刻度；未发送模型生成请求。
- 执行方法：测试先以真实 `npm pack` 生命周期打包（`prepack` 重新运行 `pnpm build` 与包配置检查），再把精确 tarball 安装到隔离 `web` profile，启动真实 `dsh --profile web` 服务；通过模型菜单的「推理等级」行进入插件面板，通过真实设置对话框的「滑块样式」切换样式，通过真实 Appearance 设置切换主题。
- 结果：**通过**。末行输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`，进程退出码 0，`latest.json` 中 `browserErrors: []`。
- 覆盖范围：设置持久化与实时切换；`claude` 浅/深主题、`ripple` 指针/键盘/减少动效/明暗配色、`codex` 拖拽预览/提交/重置/主题/减少动效；10 种紧凑变体 `aurora`、`pixel`、`coral`、`inset`、`orbit`、`glass`、`vinyl`、`ink`、`tide`、`origami` 各自在真实宿主浅色与深色下绘制表面、填充、动效与 `prefers-reduced-motion`；`native` 回退到 DSH 原生档位菜单并写入；以及本次新增的 `fire` 主题回归。
- 本次新增 `fire` 回归的实际结果：切回 `fire` 后以真实键盘 `End` 写入 `max`，浅色宿主下 `fire` 的完整计算样式断言通过；完整页面 reload 后再次通过；通过真实 Appearance 设置切到深色并重开面板后，深浅两套 `fire` 计算样式字段完全一致，再切回浅色。成功日志：

  ```text
  ok: real host light theme keeps the fire card, type, track, ticks and controls styled
  ok: real host dark theme keeps the same self-contained fire appearance
  ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED
  ```

- 截图人工查看（临时保存于当次 run 目录，清理前已查看）：
  - `live-style-fire-light-max.png`（281×107）：浅色宿主下是完整的深色紫光面板——标题 `Effort ULTRACODE` 为浅紫色斜体衬线并带光晕，`?`/`×` 为淡紫圆形/圆角控件，5 档刻度齐全且 `MAX` 高亮，轨道为深色底与紫白点阵火焰，右端为淡紫渐变圆角旋钮。
  - `live-style-fire-dark-max.png`（281×107）：与浅色截图同为自带深色紫光面板，外观一致。
  - `live-style-aurora-light-max.png`（281×107）：浅色紧凑变体仍保持原有浅色玻璃质感、蓝色渐变轨道、圆钮与 `MAX` 状态，未受共享规则重命名影响。
- 首轮 E2E 失败及修正（仅测试时序问题，非功能回归）：新断言在 reload 后立刻读取 `levelLabelActive` 的计算色，此时它仍处于 `.levelLabel{transition:color .15s}` 的过渡中，读到中间值 `rgb(163, 120, 211)` 而非终值 `rgb(192, 132, 252)`；同轮已打印 `ok: real host light theme keeps ... styled`，失败截图里的面板已是完整深色紫光卡片。为真实写档/刷新后的断言补充 320ms 过渡等待后重跑，全部通过，未修改实现来迎合断言。
- 环境准备说明：首次 npm 安装隔离运行时因注册表下载缓慢触发测试脚本 600s 的子进程超时；随后用同一命令、同一 E: 缓存与临时目录单独完成隔离运行时安装（`added 664 packages`），再执行 `pnpm test:live` 完成上述真实宿主验证。此为测试环境准备过程，不属于产品缺陷。

## 5. 文档同步

- `README.md`（中文主版本）与 `docs/lang/README_EN.md`：在「常见问题 / Troubleshooting」表新增浅色模式 `fire` 样式透明的现象、根因、修复范围、重新构建安装方式与“已发布 v0.9.0 包尚未包含本修复”的准确说明。
- `docs/lang/README_DE.md`、`README_ES.md`、`README_JA.md`、`README_KO.md`、`README_PT.md`、`README_RU.md`：各同步一条同事实的对应语言故障排查条目，并保留中文主版本链接。
- `README_ZH.md` 为仅指向主版本的存根，无需修改。
- 本次未改变配置项、默认值、持久化行为、兼容范围（`engines.dsh` 仍为 `>=0.3.0-rc.1 <0.4.0-0`）与安装命令，因此未改这些章节；未执行 Release。

## 6. 临时产物清理

### 6.1 清理执行记录

- 清理时间：2026-12-30 00:20–00:21（Asia/Shanghai）。清理前已把全部验证结论、环境、命令、关键计算样式、失败项与原因及截图人工查看结果写入本文档 §4。
- 清理对象（均为本次任务在 E: 创建的路径，删除前已核实存在与归属）：
  - `E:\Codex\Workspace\dsh-effort-slider-20261101\cache`（361 MB，本次测试的 npm / node-compile 缓存）
  - `E:\Codex\Workspace\dsh-effort-slider-20261101\live-dsh`（79 MB，本次所有 run 目录、`latest.json`、截图与日志）
  - `E:\Codex\Workspace\dsh-effort-slider-20261101\runtimes`（759 MB，本次安装的隔离 DSH `0.3.0-rc.1` 运行时）
  - `E:\dsh\Workspace\dsh-effort-slider-light-fix`（本次静态夹具、Edge 探测脚本、编译 CSS 提取、日志等临时工作目录）
- 清理结果：删除后复核，`cache`、`live-dsh`、`runtimes` 与 `E:\dsh\Workspace\dsh-effort-slider-light-fix` 均不存在；`E:\Codex\Workspace\dsh-effort-slider-20261101` 仅保留任务前已存在的空目录 `build-determinism`（本次 `pnpm test` 运行后仍为空）。
- 保留范围与未清理原因：项目源码、测试、构建产物、README 与本文档保留；`E:\Codex\Temp` 为共享临时目录（含其他任务的旧文件，本任务 npm 临时文件已由其自行清理，未整目录删除以免误删）；`E:\dsh\Workspace\dsh-effort-promo`、`E:\dsh\Workspace\dsh-effort-slider-promo` 为任务前已有目录，未触碰；活动 `E:\dsh\profiles\desktop` 未被读写或安装修改；工作区既有未跟踪的 `AGENTS.md`、`docs/promo/` 与既有 `README*.md` 改写保留。
- 残留检查：`ls -d E:/dsh/Workspace/*effort*` 只列出任务前已存在的 promo 目录；`git status --short` 仅显示本次有意修改的源文件、编译产物、测试、README 与新增验证记录。`src/`、`lib/`、`test/`、`docs/testing/` 及 6 个单行新增的其他语言 README 的 `git diff --check` 退出码为 0；`README.md` / `README_EN.md` 的 CRLF 是任务前已有改写状态，未在本次修正。

## 7. 未验证范围与说明

- 真实宿主 E2E 在隔离的 `DSH_HOME`、隔离端口与临时 profile 中运行，不触碰用户日常 desktop profile 的模型、会话与配置。
- E2E 只覆盖 Chromium 内核（Edge/Playwright）；Firefox/Safari 的 `::-moz-range-thumb` 规则未在对应浏览器实测，但已通过源码/编译 CSS 审查确认其共享规则同样改为 `data-effort-visual-variant`。
- 本仓库工作区在本次任务前已存在未提交的 `README.md`、`docs/lang/README_EN.md` 改写，以及未跟踪的 `AGENTS.md`、`docs/promo/`；本次仅追加本次修复所需内容，未回退或改动这些既有改动的其他部分。
- 活动 desktop profile 中安装的是本次修改前打包的 `0.9.0` 产物；要在日常界面看到修复需重新构建并安装包含本修复的构建（本次不擅自改动活动 profile）。
