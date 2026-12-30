# 快捷键设置页内展示与自定义：实施及验证记录

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`（`@txc2768651338/dsh-effort-slider@0.9.0`，本轮未发布、未升版本号）
- 背景：用户反馈 DSH 设置里没有快捷键设置项，导致插件注册的三个快捷键既不直观也无法在界面上自定义。本轮把快捷键列表、录制改绑、恢复默认与解绑直接做进插件的「滑块样式」设置页。

## 1. 实现摘要

| 区域 | 改动 |
| --- | --- |
| 快捷键服务适配器 | `src/client/effort/shortcuts.ts` 扩展 `ShortcutsServiceLike` 结构并新增 `createShortcutsSettingsAdapter()`：订阅 DSH 官方 `ctx.shortcuts.catalog` / `config` 快照，映射本插件三个命令的当前键位、`modified`、`issue`、`conflicts`；提供 `describeBinding()`、`setBinding()`、`resetBinding()`、`setRecording()`；写入统一走 `shortcuts.edit({type:'set'|'reset', id, binding}, config.revision)` 并返回状态，失败/拒绝只记录并回报，不本地私造存储 |
| 客户端入口 | `src/client/index.ts` 创建适配器并注入设置页（`settings.section.inject` 返回 `{ form, shortcuts }`）；`ctx.inject(['shortcuts'])` 回调设置服务并 `refresh`，命令注册的 `scope.effect` 清理时同时回收适配器订阅 |
| 设置页快捷键区 | `src/client/settings/EffortStyleSettings.tsx` 新增 `ShortcutSettingsSection`，位于滑块样式卡之后：展示三个命令名称、说明、当前键位胶囊与「已自定义」标记；每行提供「录制快捷键」「恢复默认」「解绑」；不可用/加载中/偏好只读（`config.status !== 'ready'`）时降级展示对应文案并禁用编辑 |
| 键盘录制 | 点击「录制快捷键」后在 `window` 捕获阶段监听 `keydown`：阻止事件继续触发原快捷键，忽略输入法组合/`repeat`/纯修饰键与 `AltGraph`；`Esc` 取消；由 `event.code` 与 `ctrl/meta/alt/shift` 组装物理绑定，先经 DSH `describeBinding()` 校验；存在 `issue` 或与其它命令冲突时本地拒绝并显示原因，不调用 `edit`；通过后立即退出录制并保存。桌面运行时调用 `shortcuts.recording(true/false)` 抑制原生快捷键竞争（失败只 warn）；卸载/结束时恢复录制状态 |
| 恢复默认 / 解绑 | 「恢复默认」调用 `edit({type:'reset', id})` 清除覆盖；未自定义时禁用。「解绑」调用 `edit({type:'set', id, binding:null})`；已未绑定禁用。保存后依赖 DSH `edit` 更新 catalog 并刷新按钮/键位/徽标，失败显示错误 |
| 样式 | `settings.module.css` 新增 `.shortcutList`、`.shortcutItem`、`.shortcutKeys`（等宽数字、主题表面色，录制态用强调色）、`.shortcutBadge`、`.shortcutActions`、`.shortcutButton` / `.shortcutButtonPrimary` 与 `:focus-visible`、禁用态、`prefers-reduced-motion` 处理；仅用宿主主题令牌与现有 accent |
| 文档 | 中英文 `README.md` / `docs/lang/README_EN.md` 更新快捷键区展示与录制/恢复/解绑说明、常见问题与功能表；其他语言 README 维持待同步提示并仍指向中英文主版本 |

## 2. 自动化验证

执行目录为项目根目录，最终结果均通过：

| 命令 | 结果 | 覆盖 |
| --- | --- | --- |
| `pnpm typecheck` | 通过 | 适配器与设置页类型无错误 |
| `pnpm build` | 通过 | `lib/client.js` 329.34 kB（含快捷键设置区与适配器）、`lib/client.js.map` 已重建；`lib/index.js` 未改动 |
| `pnpm test` | 通过 | `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED` |

`test/client.smoke.mjs` 新增断言覆盖（设置页以真实适配器连接 `ctx.shortcuts` stub）：

- 设置页列出三个快捷键行并显示 catalog 当前键位（`Ctrl + Alt + E`、`Ctrl + Alt + ]`、`Ctrl + Alt + [`）。
- 点击「录制快捷键」进入捕获态并调用桌面 `recording(true)`；派发 `Ctrl+Shift+KeyK` 后事件被 `preventDefault`，`shortcuts.edit` 收到 `{type:'set', id:'dsh-effort-slider.open', binding:{code:'KeyK', modifiers:['control','shift']}}` 与当前 revision，行内更新为 `Ctrl + Shift + K` 与「已自定义」，录制态释放（`recording(false)`）。
- 录制中按与升档命令冲突的 `Ctrl+Alt+BracketRight`：本地拦截且不调用 `edit`，`role="alert"` 提示「与其它命令冲突：推理强度升一档」；随后按无修饰键的 `KeyB` 被 `describeBinding` 的 `modifier-required` 拒绝并提示组合键不可用；按 `Esc` 取消录制并清除错误提示。
- 点击「恢复默认」调用 `edit({type:'reset', id:'dsh-effort-slider.open'})`，键位回到默认且「已自定义」消失；点击降档行「解绑」调用 `edit({type:'set', id:'dsh-effort-slider.effort-down', binding:null})`，键位显示「未绑定」并保留自定义标记。
- 既有配置页测试（样式 15 项、供给四控件、路由覆盖、只读/失败、记忆管理、诊断摘要与剪贴板）继续全部通过。

## 3. 隔离真实 DSH 宿主 E2E

- 环境：Windows，隔离 `DSH_HOME`/浏览器 profile/工作区，`DSH_TEST_VERSION=0.3.0-rc.1`，DSH `0.3.0-rc.1` + Playwright Edge/Chromium headless；真实 `npm pack` tarball 装入隔离 web profile；未发送模型生成请求，`browserErrors: []`。
- 执行命令：

```sh
DSH_TEST_WORKSPACE='E:\dsh\Workspace\dsh-effort-slider-live-e2e' \
DSH_TEST_TEMP='E:\dsh\Workspace\dsh-effort-slider-live-e2e\process-temp' \
pnpm test:live
```

- 结果：退出码 0，`ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。本轮新增真实宿主步骤全部通过：
  - 打开真实设置 →「滑块样式」页，`[data-effort-settings-section="shortcuts"]` 列出 3 行，打开命令当前键位来自真实 `ctx.shortcuts.catalog`（含 `Ctrl` 与 `E`）；
  - 在真实界面点击打开命令的「录制快捷键」，按 `Control+Alt+Shift+K`，经真实 `shortcuts.edit` 保存后行内显示「已自定义」且无错误提示；
  - 关闭设置，按 `Control+Alt+Shift+K` 真实打开 Effort 面板（说明录制的快捷键已进入 DSH 调度目录），`Esc` 关闭；
  - 重新打开设置，点击打开命令的「恢复默认」，行内键位恢复默认且「已自定义」消失；
  - 恢复默认后，原有 `Control+Alt+E` 打开/收起、`Control+Alt+]`/`[` 升降档、模型档位记忆写入/列表/删除等全部真实宿主回归继续通过；既有 15 种样式、主题、窄屏与持久化回归全部通过。
- 本轮 `pnpm test:live` 一次通过，未出现失败运行目录；运行产物位于 `E:\dsh\Workspace\dsh-effort-slider-live-e2e`，随临时目录整体清理。

## 4. 本机安装

- 已将含本改动的最新构建覆盖安装到本机活动桌面 profile：`E:\dsh\profiles\desktop\node_modules\@txc2768651338\dsh-effort-slider`（`lib/client.js`、`lib/client.js.map`、`lib/index.js`、README 与 `docs/lang` 同步；`package.json` 与 `cordis.patch.yml` 未改）。
- 本机运行 DSH NEXT 桌面版 `0.3.0-rc.3`，需完全退出并重新打开 DSH NEXT，再按 `Ctrl+F5` 加载新客户端；本记录的真实宿主 E2E 在 DSH `0.3.0-rc.1` web 上运行。

## 5. 未验证范围与限制

- 快捷键自定义 UI 的真实宿主验收在 Windows `dsh web`（DSH `0.3.0-rc.1`、Edge/Chromium headless）完成；未在活动桌面版 `0.3.0-rc.3` 的 Electron 原生键盘桥中实机录制，也未覆盖 macOS/Linux 或 `web:linux` 默认无绑定场景。桌面原生桥相关路径（`shortcuts.recording(true/false)` 调用）已用冒烟 stub 覆盖，实际桌面录制手感以用户本机测试为准。
- 界面录制器只生成「修饰键 + 单个物理键」组合，不能录入 DSH 桌面端支持的双普通键同时按组合；已存在的双键绑定在列表中仍按 catalog 键位展示，并可恢复默认/解绑。
- 冲突提示能本地化本插件三个命令名称；若未来与其它插件命令冲突，提示中其它命令以 DSH 命令 id 显示（适配器只订阅本插件命令视图；真实 `edit` 的 `conflict` 结果仍会被拦截并提示保存失败）。
- 未发送模型生成请求；版本保持 `0.9.0`，未提交、推送或发布 npm/GitHub Release。

## 6. 测试产物清理

清理前确认以下临时路径属于本轮测试且不在项目或用户交付目录内：

- `E:\dsh\Workspace\dsh-effort-slider-live-e2e`
- `E:\dsh\Workspace\dsh-effort-slider-smoke.log`
- `E:\dsh\Workspace\dsh-effort-slider-test-run.log`

清理结果：已删除上述路径并复核无残留；项目源码、构建产物、测试、文档及 `E:\dsh\profiles\desktop` 的已安装插件文件保留。

## 7. 补充修复：Windows 键位显示重复加号（2026-12-30）

- 用户反馈：自定义快捷键 `Ctrl + Alt + +` 实际生效，但设置页显示为 `Ctrl + + + Alt + + + =`（默认键位也存在重复加号）。
- 根因：DSH `presentBinding().keys` 在 Windows 上已经把 `'+'` 分隔符作为独立元素放进数组（例如 `Ctrl+Alt+Equal` 返回 `['Ctrl', '+', 'Alt', '+', '=']`；`Equal` 的展示名为 `'='`），而设置页此前对 `keys` 再次执行 `join(' + ')`，形成二次分隔符。
- 修复：`EffortStyleSettings.tsx` 新增 `formatShortcutKeys()`：数组已含 `'+'` 分隔符时使用 `join(' ')`（Windows 输出 `Ctrl + Alt + =`），不含分隔符时（macOS 符号数组）使用 `join(' + ')`；不改录制到的物理绑定与 DSH 存储值，用户无需重新录制。
- 测试：`test/client.smoke.mjs` 的快捷键 stub 改为与真实 DSH Windows `presentBinding().keys` 相同的数组格式（含字面 `'+'` 分隔符与 `Equal → '='` 映射），新增断言：默认与自定义键位均不得出现 `+ +`，录制 `Ctrl+Alt+Equal` 行内文本显示 `Ctrl + Alt + =` 且包含「已自定义」。`pnpm typecheck`、`pnpm build`、`pnpm test` 全部通过。
- 安装：已更新本机桌面 profile 的 `lib/client.js` 与 sourcemap；真实宿主 E2E 已在本节修复前跑通快捷键展示/录制/实际触发/恢复默认完整链路，本次仅调整展示格式化并完成自动化回归。

## 8. 新增：快捷键操作成功 Toast（2026-12-30）

- 需求：快捷键操作成功后给出轻量 Toast 反馈。
- 实现：新增 `src/client/effort/ShortcutToast.tsx`（`role="status"`、`aria-live="polite"`、`aria-atomic="true"`，带 `data-effort-slider-toast="true"`）；`client/index.ts` 用独立固定 Toast host/React root 渲染，不拦截指针事件，约 1.8 秒后自动收起，新 Toast 会重置计时并替换上一条，插件 dispose 时清理计时器、root 与 host；`effort.module.css` 增加 `.shortcutToast` / `.shortcutToastIcon` 与入场动画（使用宿主 `--dsw-alias-*` 主题令牌，`prefers-reduced-motion` 下仅关动画、保留静态反馈）。
- 触发规则：仅由快捷键触发且操作成功时显示——打开面板：中文「已打开推理强度面板」/ 英文 `Reasoning effort panel opened`；收起面板：「已收起推理强度面板」/ `Reasoning effort panel closed`；升档成功：`已升一档：<新档位显示名>` / `Effort increased: <name>`；降档成功：`已降一档：<新档位显示名>` / `Effort decreased: <name>`。档位显示名按面板同源规则（`off → OFF`、`max → Ultracode`，其余用模型声明名称或通用名称）。鼠标打开/点击、边界不动、目录未就绪或写入失败的快捷键不显示成功 Toast。
- 自动化验证：`pnpm typecheck`、`pnpm build`、`pnpm test` 全部通过（`lib/client.js` 333.64 kB）。`test/client.smoke.mjs` 新增断言：快捷键打开 Toast 显示打开文案、收起替换为收起文案、升到 Medium 显示「已升一档：Medium」、插件 dispose 后 `[data-effort-slider-toast-host]` 一并移除；既有快捷键/记忆/设置页/15 样式断言继续通过。
- 真实宿主验证：`pnpm test:live` 在隔离 DSH `0.3.0-rc.1`（Windows、Edge/Chromium headless）再次通过并输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`；新增真实宿主断言验证自定义快捷键打开时显示「已打开推理强度面板」、默认打开/收起分别显示打开/收起 Toast、`Control+Alt+]` 升档显示「已升一档：Low」、`Control+Alt+[` 降档显示「已降一档：OFF」；快捷键录制/恢复默认、模型档位记忆与 15 种样式既有回归全部通过。
- 安装：已同步更新本机桌面 profile 的构建产物与文档；需重新打开 DSH NEXT 或 `Ctrl+F5` 加载。
