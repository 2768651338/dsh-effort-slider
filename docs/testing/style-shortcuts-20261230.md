# 快捷键切换滑块样式：实施与验证记录

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`（`@txc2768651338/dsh-effort-slider@0.9.0`，本轮未升版本号、未发布）
- 需求：用户提出「新增支持快捷键切换滑块样式」。在既有 DSH 官方 `ctx.shortcuts` 快捷键（打开/收起、升一档、降一档）基础上新增「下一种 / 上一种滑块样式」两个可改绑命令。

## 1. 实现摘要

| 区域 | 实现 |
| --- | --- |
| 命令与默认键位 | `src/client/effort/shortcuts.ts` 的 `EFFORT_SHORTCUT_IDS` 新增 `styleNext: 'dsh-effort-slider.style-next'` 与 `stylePrev: 'dsh-effort-slider.style-prev'`；`buildEffortShortcutCommands` 声明「切换到下一种滑块样式 / Switch to next slider style」和「切换到上一种滑块样式 / Switch to previous slider style」，默认 `Primary+Alt+.`（`Period`）与 `Primary+Alt+-`（`Minus`）。`desktop:macos/windows/linux`、`web:macos/windows` 提供默认键位，`web:linux` 与其它命令一致留空由用户绑定 |
| 默认键防冲突依据 | 先查 DSH `dsh-client-shortcuts` 的 `bindingIssue` / `isWebBindingAllowed` 与全部内建默认键：`primary+alt` 在 web macOS/Windows 合法；`Comma` + `primary+alt` 在 web macOS/Windows 已被官方 `settings.open` 占用（首轮 E2E 捕获到 `Conflicting shortcut defaults: settings.open and dsh-effort-slider.style-prev (web:macos)`），因此改为无冲突的 `Minus`；同时避开 `KeyB/KeyE/KeyO/KeyP/KeyT/KeyU/Slash/Backquote` 及 sidechat 的 `KeyS` 默认键 |
| 循环顺序与样式名 | `src/slider-style.ts` 新增 `SLIDER_STYLE_CYCLE_ORDER`（与设置页 15 张卡片顺序完全一致：`fire → claude → native → ripple → codex → aurora → pixel → coral → inset → orbit → glass → vinyl → ink → tide → origami`，首尾相接）、`SLIDER_STYLE_NAMES`（单一来源的 15 个双语样式名，设置页 `OPTIONS` 改为引用它）与纯函数 `stepSliderStyle(style, direction)` |
| 持久化与热生效 | `src/client/index.ts` 将原记忆写入共用的 `memoryForm` 改名为 `settingsForm`；`resolveShortcutStyleStep` 复用 `allowShortcutContext`（仅 `page` 区域或插件面板内控件、无模态层），检查 `configForms` 表单 `status === 'ready' && writable === true`，写入 `form.set('sliderStyle', nextTarget)`，由既有 `styleRef.subscribe` 统一驱动 `uiState.sliderStyle`、面板实时换肤、切到 `native` 自动收起定制面板及菜单行着色刷新。**在 `native` 样式下切换命令仍可解析执行**，保证用户能用快捷键从 `native` 切回定制样式（打开/收起与升/降档在 `native` 下仍不接管） |
| 连按与失败兜底 | `run` 内用 `pendingStyleTarget` 游标 + 串行 `styleWriteChain` 队列：快速连按按顺序逐次推进目标、按顺序调用 `form.set`，不丢按键也不乱序；`getSnapshot()` 异常、`form.set` 返回 `false` 或抛错时捕获并 `console.warn`，不弹成功 Toast、保留当前真实样式，队列清空游标后下次按键从 `styleRef` 真实值计算。`settingsForm !== form` 或插件 `disposed` 时不再触发新写入 |
| Toast 与日志 | `shortcutToastText` 新增 `style` 分支：成功写入返回 `true` 后显示「已切换滑块样式：<样式中文名>」（英文 `Slider style: <en>`），沿用 1.8 秒自动消失、`role="status"` 与 `prefers-reduced-motion`；成功同时 `console.info('[effort-slider] shortcut switched sliderStyle to ...')` 便于线上回溯 |
| 设置页快捷键区 | `SHORTCUT_ROWS` 扩为 5 行，新增两行名称与详情文案（说明按上方卡片顺序循环 15 种、立即生效并保存），`shortcutDefaultHint` 补全五个默认键并说明「切换样式在 DSH 原生下同样可用」；录制、冲突检测、恢复默认、解绑全部复用既有 `shortcuts.edit` 适配器，冲突提示通过 `rowLabel` 正确显示新命令中文/英文名称 |
| 文档 | `README.md` 与 `docs/lang/README_EN.md` 同步功能表、五命令详情（id、默认键、循环顺序、native 切回、队列/只读/拒绝兜底、日志与 Toast）与 FAQ；其余 7 种语言 README 已有的 2026-12-30 待同步提示已覆盖「官方快捷键」项并指向中英文主版本 |

## 2. 自动化验证

- 环境：Windows；`TEMP`、`TMP`、`npm_config_cache`、`NODE_COMPILE_CACHE` 均指向 E 盘任务临时目录 `E:\dsh\Workspace\dsh-effort-slider-style-sc`。
- 结果：
  - `pnpm typecheck`：通过。
  - `pnpm build`：通过（`lib/client.js` 342.77 kB，`lib/client.js.map` 112.79 kB）。
  - `pnpm test`：全部通过（`PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`）。
- `test/client.smoke.mjs` 新增/更新覆盖：
  - 注册命令 id 精确为 5 个且顺序正确；`style-next` 默认 `Period` + `primary+alt`，`style-prev` 默认 `Minus` + `primary+alt`，两者 `web:linux` 均未绑定；模态层、`terminal` 区域返回 `pass`。
  - `fire → claude → native` 顺序正确；打开面板后快捷键切到 `native` 自动隐藏定制面板并弹出「已切换滑块样式：DSH 原生」Toast；`native` 下打开面板命令 `pass` 但 `style-next` 仍能切到 `ripple`。
  - 连续 15 次 `style-next` 恰好遍历全部 15 种样式各一次并回到起点（覆盖首尾回绕）。
  - 同一 tick 内不等待连续触发 `prev` + `next`：串行队列依次写入 `native`、`ripple`，最终落在 `ripple` 且 Toast 为涟漪矩阵（不丢步）。
  - 写入被拒（`form.set` 返回 `false`）：真实样式不变、不出现新的成功 Toast；恢复可写后再按 `prev` 从真实当前样式计算而非错误游标。
  - 表单只读（`writable: false`）时快捷键返回 `pass`。
  - 设置页快捷键列表为 5 行并显示 `Ctrl + Alt + .` 与 `Ctrl + Alt + -`；在 `style-next` 行录制 `Ctrl+Alt+Minus` 被本地冲突拦截并准确提示「与其它命令冲突：切换到上一种滑块样式」，Esc 正常取消；既有快捷键录制/恢复/解绑及 `Equal` 紧凑显示回归继续通过。

## 3. 隔离真实 DSH 宿主 E2E

- 环境：Windows，隔离 `DSH_HOME` / profile / 工作区于 `E:\dsh\Workspace\dsh-effort-slider-style-sc`，`DSH_TEST_VERSION=0.3.0-rc.1`（DSH `0.3.0-rc.1` + Playwright 驱动本机 Edge headless），真实 `npm pack`（触发 `prepack` 重新构建与产物校验）装入隔离 web profile；未发送模型生成请求。
- 过程中定位并解决的两个外部/真实问题（非代码绕过）：
  1. **npm 上游刚发布的坏包导致运行时安装 404**：`@aws-sdk/nested-clients@3.998.12` 于 `2026-12-29T19:56:47Z`（北京时间 2026-12-30 03:56:47）刚发布，metadata 已上线但 tarball 在 `registry.npmjs.org` 返回 HTTP 404，`npmmirror` 亦返回 `NoSuchKey`（435 字节 XML 错误体），前一版本 `3.998.11` tarball 为 200。仅在隔离测试运行时目录的 `package.json`（非仓库文件）写入 `"overrides": { "@aws-sdk/nested-clients": "3.998.11" }` 完成宿主运行时安装；不影响被测插件源码与打包产物。
  2. **默认键与 DSH 内建快捷键真实冲突**：第一次真实宿主启动报 `Uncaught browser errors: ['Conflicting shortcut defaults: settings.open and dsh-effort-slider.style-prev (web:macos)']`，`style-prev`（当时默认 `Primary+Alt+Comma`）被 DSH 拒绝注册。改为 `Primary+Alt+Minus`（`style-next` 保持 `Period`）后重新打包验证通过。
- 最终结果：退出码 `0`，输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`，并通过 `assert.deepEqual(pageErrors, [], 'real app has no uncaught browser errors')`（无任何未捕获浏览器异常/默认键冲突）。
- 本轮真实宿主新增验证点全部通过：
  - 真实设置页「快捷键」区显示 5 行；`style-next` 键位含 `Ctrl`/`Alt`/`.` 且无重复 `+` 分隔符，`style-prev` 含 `Ctrl`/`Alt`/`-`。
  - 在真实页面按 `Control+Alt+.`：`sliderStyle` 经真实 `configForms` 持久化到隔离 profile（`fire → claude`），客户端 `[data-effort-slider-host]` 的 `data-slider-style` 同步变为 `claude`，出现「已切换滑块样式：矩阵滑块」Toast。
  - 再按 `Control+Alt+.`：`sliderStyle` 持久化为 `native` 并热生效。
  - 处于 `native` 时按 `Control+Alt+-`：`sliderStyle` 切回并持久化为 `claude`（验证从原生样式用快捷键切回定制样式）。
  - 再按 `Control+Alt+-`：回到 `fire` 并持久化，Toast 显示「已切换滑块样式：火焰滑块」。
  - 既有供给配置、快捷键录制与恢复默认、`Control+Alt+E/]/[` 实际触发、档位记忆、15 种样式亮暗主题、减少动态效果、窄屏与刷新持久化全部继续通过。

## 4. 本机安装

- 已同步到 `E:\dsh\profiles\desktop\node_modules\@txc2768651338\dsh-effort-slider`：`lib/client.js`、`lib/client.js.map`、`lib/index.js`、`README.md`、`docs/lang/README_*.md` 及本验证记录（拷入其 `docs/testing/`），并用 `cmp` 核对 `lib/client.js` 与 `README.md` 与项目构建产物字节一致。
- 本机桌面 profile 另装有 sidechat（默认 `Ctrl+Alt+S`），与新增的 `Ctrl+Alt+.`、`Ctrl+Alt+-` 不冲突。
- 生效方式：完全退出并重新打开 DSH NEXT（或按 `Ctrl+F5` 刷新）后，在页面区域按 `Ctrl+Alt+.` / `Ctrl+Alt+-` 即可下/上切换滑块样式；macOS 对应 `Cmd+Alt+.` / `Cmd+Alt+-`；也可在「设置 → 滑块样式 → 快捷键」里改绑。

## 5. 未验证范围与限制

- 真实宿主 E2E 在 Windows 隔离的 DSH `0.3.0-rc.1` Web 宿主（Edge headless）完成；本机正在运行的 DSH NEXT `0.3.0-rc.3` 桌面进程本轮未重启实测按键手感（使用同一构建产物）。
- `web:linux` 默认未绑定（遵循宿主 Web 快捷键白名单限制），用户可在设置页自行录制允许的绑定；macOS/Linux 实体键盘未实机测试（默认键结构与既有命令一致）。
- 版本保持 `0.9.0`，未提交 Git、未推送或发布 npm / GitHub Release。上游 `@aws-sdk/nested-clients@3.998.12` 若后续补传 tarball 或修复版本，隔离测试目录的临时 overrides 随临时目录删除即可，不影响仓库。

## 6. 测试产物清理

- 清理前确认 `E:\dsh\Workspace\dsh-effort-slider-style-sc` 内全部属于本轮任务（`live-e2e`、`live-e2e-temp`、`tmp`、`node-cache`、`npm-cache`、`tgz`、`pnpm-test.log`、`smoke2.log`、`live-e2e.log`）。
- 已整体删除该目录并用 `test ! -e` 复核不存在（输出 `CLEANUP_OK`）。隔离运行时里的临时 `overrides`、测试 tarball、截图与浏览器 profile 一并清除。
- 项目源码、测试、构建产物、README、验证文档以及桌面 profile 已安装文件均保留；未写入 C 盘临时产物，未触碰其它任务目录。
