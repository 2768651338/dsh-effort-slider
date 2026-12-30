# 使用侧效率：官方快捷键与模型档位记忆实施及验证记录

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`（`@txc2768651338/dsh-effort-slider@0.9.0`，本轮未发布、未升版本号）
- 范围：接入 DSH 官方 `ctx.shortcuts` 的三个快捷键命令（打开/收起面板、升一档、降一档）；新增 Host Config `rememberedEfforts` 模型档位记忆、面板「上次：<档位>」一键沿用建议（通用 / Claude / Codex 三套头部）与设置页「模型档位记忆」管理区。
- 不在本轮范围：未做「记忆自动写入新会话」（与用户主动选择的「默认」无法在目录快照中区分，避免静默拉到高成本档）；未改变模型选择、推理写入协议与线方言供给逻辑；未做发布、npm 上传或 GitHub Release。

## 1. 实现摘要

| 区域 | 改动 |
| --- | --- |
| 快捷键模块 | 新增 `src/client/effort/shortcuts.ts`：声明三个命令 `dsh-effort-slider.open`、`dsh-effort-slider.effort-up`、`dsh-effort-slider.effort-down`，通过 `ctx.shortcuts.register()` 注册；默认键位 `Primary+Alt+E`、`Primary+Alt+]`、`Primary+Alt+[`（desktop macOS/Windows/Linux 与 web macOS/Windows；`web:linux` 受宿主 Web 组合限制保持未绑定）；`regions: ['page','editable']`，由解析器进一步限定「仅页面或插件自身面板控件」；单个命令注册失败只 warn，不影响其它命令与插件本体；返回幂等清理器 |
| 客户端入口 | `src/client/index.ts`：`ClientConfig` 增加 `rememberedEfforts`；通过 `ctx.inject(['configForms'])` 取得与设置页共享的 ConfigForm；通过 `ctx.inject(['shortcuts'])` 在 `scope.effect` 中注册命令；打开/收起解析模型座位按钮与当前会话，打开后聚焦滑块并支持再次按键收起（包括焦点在滑块上、DSH 判定为 `editable` 时）；升/降档按当前模型档位顺序经 `selectEffort(directory, …)` 写入，不改 provider/model，失败仅 `console.warn`；写入成功后同步 `uiState.lastEffortId`、重涂菜单行并记录记忆 |
| 档位记忆纯逻辑 | `src/client/effort/runtime-config.ts`：新增 `RememberedEfforts` 类型、`normalizeRememberedEfforts()`、`withRememberedEffort()`、`effortIdsForModel()`、`stepEffortId()`；记忆表使用 `Object.fromEntries` 防原型键写入，上限 200 个模型、档位 id 最长 128；无显式档位且无模型默认时，升档从首个非 OFF 档起步、降档落到 OFF；边界返回 null |
| 面板建议 | `src/client/effort/EffortPanel.tsx`：新增 `rememberedEfforts` / `onEffortMemory` props；仅在会话无显式 `reasoningEffort`、记忆档位仍在当前模型档位中且不同于模型声明默认档时显示「上次：<档位>」按钮；点击走同一 `writeEffort` 写入路径。拖动中的节流预览（`commit:false`）不写记忆；松手/失焦/键盘/点击确认与快捷键成功提交才记忆；选择或重置为「默认」清除该模型记忆（含 Claude/Ripple 默认 chip、Codex 重置与无显式档位时再次点默认）。通用面板、Claude/Ripple、Codex 卡片三套头部均适配，按钮带 `data-effort-memory-suggestion="true"` |
| Codex 组件 | `src/client/effort/codex-slider.tsx` 新增 `memorySuggestion` 可选 prop 并在头部渲染建议按钮；`codex.module.css` 增加使用 Codex 主题令牌的胶囊样式与 `:focus-visible` |
| 面板样式 | `src/client/effort/effort.module.css` 增加 `.memoryChip`、`.claudeMemoryChip`、紧凑变体主题覆盖与焦点样式；既有 `prefers-reduced-motion` 规则关闭过渡 |
| 设置页 | `src/client/settings/EffortStyleSettings.tsx` 与 `settings.module.css` 新增「模型档位记忆」区：列出 provider / model / 档位，逐条删除、两步确认清空全部、空态、只读禁用、失败保留原条目并显示错误；`EffortSettingsValues` 增加 `rememberedEfforts`，诊断摘要仍只汇总原五项配置 |
| 宿主 Config | `src/index.ts` Config 新增 volatile 字段 `rememberedEfforts: z.dict(z.dict(z.string())).default({})`，Host 不消费，仅由客户端经 ConfigForm 写入并随 DSH 设置持久化/同步 |
| 文档 | 中文 `README.md` 与英文 `docs/lang/README_EN.md` 同步功能表、配置项/默认值/YAML 示例、快捷键键位与记忆语义、权限数据、常见问题与验证记录链接；`README_{DE,ES,JA,KO,PT,RU}.md` 的待同步说明补充本轮未翻译项并指向中英文主版本 |

## 2. 自动化验证

执行目录为项目根目录，最终结果均为通过：

| 命令 | 结果 | 覆盖 |
| --- | --- | --- |
| `pnpm typecheck` | 通过 | `tsc --noEmit -p tsconfig.json` 无错误 |
| `pnpm build` | 通过 | 生成 `lib/index.js`（21.02 kB，含新 Config 字段）、`lib/client.js` 与 sourcemap |
| `pnpm test` | 通过 | `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED` |

`test/client.smoke.mjs` 新增断言覆盖：

- 客户端经 `ctx.inject` 动态请求 `['slots','configForms']`、`['configForms']`、`['shortcuts']`；记忆表单使用 `ui-effort-slider` Host entry。
- `ctx.shortcuts.register` 恰好注册三个命令且 id 顺序正确；`web:windows` 打开键为 `KeyE`+`primary+alt`，`desktop:windows` 升/降档为 `BracketRight`/`BracketLeft`+`primary+alt`；`web:linux` 默认未绑定；命令 `regions` 为 `page,editable`、`modals` 为空；`editable`（外部无 target）、`terminal`、带 `modal` 上下文均返回 `pass`。
- 打开命令在模型触发按钮存在时解析成功；执行后真实挂载 `fire` 面板、滑块获得焦点；再次解析并执行后收起面板。
- 升档：`low → medium → high`（通过 `directory.select` 且 provider/model 不变），到达 high 再升返回 `pass` 且不新增写入；降档 `high → medium → low`，到达 low 再降返回 `pass`；每次成功提交都经 ConfigForm 写入 `rememberedEfforts`（`{ 'p-shortcut': { 'm-shortcut': 'medium' } }` 等）。
- 无显式档位且无声明默认档的模型处于 provider 默认占位时：升档选 `low`，降档选 `off`；写入被拒（模拟 `ok:false`）时异常被捕获、当前档位保持 low、写入次数不增；清理器移除全部三个命令。
- 模型档位建议：通用 fire 面板显示「上次：High」及 title；点击后经 `directory.select` 应用 High 并隐藏建议；将滑块拖到 low 并 `pointerup` 提交后，ConfigForm 收到 `rememberedEfforts: { 'p-mem': { 'm-mem': 'low' } }`；Claude 面板显示建议，点击应用 High；再点「默认」清除显式档位并经 ConfigForm 写入 `{}`；Codex 卡片显示「上次：Medium」并点击应用 Medium。
- 设置页：ConfigForm 快照注入两条记忆时显示两行（provider/model/effort）；点击删除一行后写入剩余对象；模拟 ConfigForm 拒绝时记忆区显示错误并保留条目；首次清空只进入「确认清空全部记忆」态且不写，第二次点击写入 `{}` 并显示空态；只读/恢复可写仍禁用或启用相应按钮。

说明：冒烟测试中 `react-dom/client` 静态导入早于 jsdom 全局对象，文本输入沿用既有 `setNativeValue()` 的 `focusin → setter → keyup/change` 兼容路径；本轮未为测试改动生产输入逻辑。

## 3. 隔离真实 DSH 宿主 E2E

- 环境：Windows，隔离 `DSH_HOME`、隔离浏览器 profile 与工作区，`DSH_TEST_VERSION=0.3.0-rc.1`，DSH `0.3.0-rc.1`，Playwright Edge/Chromium headless（`zh-CN`，1280×900）；真实 `npm pack` 产物经 DSH CLI 装入隔离 web profile；未使用活动用户 profile，未发送模型生成请求，`browserErrors: []`。
- 执行命令：

```sh
DSH_TEST_WORKSPACE='E:\dsh\Workspace\dsh-effort-slider-live-e2e' \
DSH_TEST_TEMP='E:\dsh\Workspace\dsh-effort-slider-live-e2e\process-temp' \
pnpm test:live
```

- 过程失败与修复（如实记录）：
  1. 首次真实宿主运行：快捷键首次打开面板并聚焦滑块成功，但再次按键未收起。定位为 DSH 将聚焦的滑块 `<input type="range">` 分类为 `editable` 区域，原命令 `regions: ['page']` 被宿主跳过。修复：命令声明 `regions: ['page','editable']`，并在插件 `allowShortcutContext()` 中只在 `page` 或 `context.target` 位于插件自身 host 内时放行；其它输入框、编辑器、终端、模态仍返回 `pass`。未通过放宽为全局 editable 绕过。
  2. 第二次运行：打开/收起与升/降档均通过，测试在点开设置页后立即断言记忆行文本为 `off` 时短暂读到上一条 `low`（ConfigForm 第二次写入的界面回执尚未刷新）。修复：测试改用 `page.waitForFunction` 等待记忆行包含 `off`；未改动产品逻辑。
  3. 第三次运行：全部通过，退出码 0，输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。最新成功运行目录为 `E:\dsh\Workspace\dsh-effort-slider-live-e2e\live-dsh\0.3.0-rc.1\run-TyZMls`，其 `server.log` 中无 `shortcut registration failed` / `shortcuts service unavailable` / `remembered effort` 告警。
- 真实宿主新增覆盖：
  - 在无面板时按 `Control+Alt+E`（Windows Web 的 `Primary+Alt+KeyE`）真实打开 `fire` 面板且焦点落在滑块，截图保存为 `shortcut-open-panel.png`；再按一次快捷键（焦点仍在滑块）面板真实收起；
  - 按 `Control+Alt+]` 升档后隔离 profile 的 `agent-default-model` 持久化 `reasoningEffort: low`，`ui-effort-slider.config.rememberedEfforts['release-deepseek']['deepseek-chat'] === 'low'`；按 `Control+Alt+[` 降档后持久化 `reasoningEffort: off` 且记忆为 `off`；
  - 打开真实设置对话框（`滑块样式` 页），「模型档位记忆」区列出 `release-deepseek / deepseek-chat / off`（已等到 ConfigForm 回执刷新后再断言）；点击该行删除按钮后隔离 profile 中 `rememberedEfforts` 被清空，页面记忆行归零；
  - 既有真实宿主回归全部通过：15 种滑块样式、Claude 矩阵、Ripple、Codex、10 款紧凑变体、浅/深主题、窄屏、键盘/指针、刷新持久化、设置页供给配置/诊断摘要、`?` 实时配置事实。
- 运行产物：成功目录 `run-TyZMls` 含截图、tarball、server.log、浏览器 profile 等；两次失败运行目录 `run-mmHk4v`（记忆行 `off` 断言时机）与 `run-ofErMc`（快捷键第二次未收起）各留有 `failure.png` / `failure.aria.yml`；全部随临时目录整体清理。

## 4. 未验证范围与限制

- 仅验证了 Windows 上隔离 `dsh web` 的 DSH `0.3.0-rc.1`（Edge/Chromium headless）；未重跑 `0.3.0-rc.3`、Firefox、Safari、手机/触摸视口、活动 Electron 桌面窗口、macOS/Linux 原生键盘桥或用户改绑流程；`web:linux` 默认未绑定属于宿主 Web 绑定限制，需要用户在 DSH 快捷键设置中按允许组合绑定。
- 真实宿主 E2E 覆盖了快捷键打开/收起与升/降档、记忆写入/读取/删除；面板内三套头部「上次：<档位>」建议按钮及「默认清除记忆」交互由 jsdom 冒烟覆盖（通用 / Claude / Codex 三套均有断言），未在真实宿主额外构造「会话无显式档位」状态点击该建议。
- 未发送模型生成请求；未验证真实第三方端点收到改写后的思考字段或快捷键在输入法组合输入期间的行为（DSH 服务本身负责组合输入保护）。
- 除英文外的 6 个语言 README 未翻译本轮新增说明，已各自标注待同步日期、本轮未翻译项与中英文主版本链接；`docs/lang/README_ZH.md` 为中文主版本指针，无需变更。
- 版本号保持 `0.9.0`；未执行提交、推送、npm 发布或 GitHub Release。

## 5. 测试产物清理

清理前确认以下路径均属于本轮临时产物，且不在项目仓库或用户交付目录内：

- `E:\dsh\Workspace\dsh-effort-slider-live-e2e`（隔离 DSH 运行时、npm 缓存、浏览器 profile、运行目录、tarball、日志与失败截图）
- `E:\dsh\Workspace\dsh-effort-slider-smoke.log`（本地冒烟输出日志）
- `E:\dsh\Workspace\dsh-effort-slider-test-run.log`（本地 `pnpm test` 输出日志）

清理结果：已删除以上临时路径；复核 `E:\dsh\Workspace` 下不再存在 `dsh-effort-slider-live-e2e`、`dsh-effort-slider-smoke.log`、`dsh-effort-slider-test-run.log` 或本轮早先的临时探测/研究目录。项目内交付文件为源码、构建产物、测试与文档变更，未清理。
