# dsh-effort-slider 适配 DSH 0.4.0-rc.2 验证记录

> **发布说明：** 本适配已随 `v0.10.1` 发布（发布提交 `4a8de40`，tag `v0.10.1`）；`v0.10.1` 额外将 `package.json` 版本号与设置页版本注入更新为 `0.10.1`，其余运行时文件与本记录一致；发布验证见 [release-v0.10.1-20261230.md](release-v0.10.1-20261230.md)。

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`
- 包：`@txc2768651338/dsh-effort-slider`；适配阶段源码版本：`0.10.0`（本适配随后作为 `0.10.1` 发布，发布验证记录见 [release-v0.10.1-20261230.md](release-v0.10.1-20261230.md)）
- 目标宿主：DeepSeek Harness `0.4.0-rc.2`
- 适配范围：开发依赖基线、官方类型契约、CI 矩阵、默认真实宿主测试版本与多语言兼容性文档

## 1. 结论

| 层面 | 结果 |
| --- | --- |
| 运行宿主识别 | 当前桌面宿主 `Runtime.getVersion` 返回 `0.4.0-rc.2`；隔离真实验证使用 `dsh web` `0.4.0-rc.2` |
| 安装准入（`engines.dsh`） | 保持 `>=0.3.0-rc.1 <0.4.1-0`，覆盖 DSH `0.3.x` 与 `0.4.0-rc.x`，`0.4.0-rc.2` 命中 |
| 编译期契约 | 通过：`devDependencies` 已升至 0.4.0-rc.2 配套版本，`pnpm typecheck`（`tsc --noEmit`）退出码 0，含 `ModelDirectory` / `ISessions` / `Shortcuts` 契约校验 |
| 单元 / 冒烟 / 构建确定性 | 通过：`PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`（共 714 条 `ok:`） |
| 真实 0.4.0-rc.2 宿主 E2E | 通过：退出码 0，输出 `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`（57 条 `ok:`，`latest.json` 中 `browserErrors: []`） |
| CI 与文档 | `.github/workflows/ci.yml` 矩阵新增 `0.4.0-rc.2`；中英文及 DE/ES/JA/KO/PT/RU README 的兼容性、开发命令与 CI 说明已同步 |

## 2. 本轮适配内容

### 2.1 开发依赖与类型基线

`devDependencies` 由 0.3.0-rc.1 时代升至与 DSH `0.4.0-rc.2` 配套的版本：

| 包 | 旧版本 | 新版本 |
| --- | --- | --- |
| `@deepseek-ai/cordis` | `4.2.0` | `4.3.0` |
| `@deepseek-ai/cordis-plugin-group` | `1.2.0` | `1.3.0` |
| `@deepseek-ai/cordis-plugin-include` | `1.2.0` | `1.3.0` |
| `@deepseek-ai/cordis-plugin-loader` | `1.2.0` | `1.3.0` |
| `@deepseek-ai/dsh-api-session-controller` | `0.3.0-rc.1` | `0.4.0-rc.2` |
| `@deepseek-ai/dsh-client-ui-model-selection` | `0.3.0-rc.1` | `0.4.0-rc.2` |
| `@deepseek-ai/dsh-llm` | `0.3.0-rc.1` | `0.4.0-rc.2` |
| `@deepseek-ai/dsh-settings` | `0.3.0-rc.1` | `0.4.0-rc.2` |
| `@deepseek-ai/schemastery` | `^3.20.0` | `^3.21.0` |
| `@deepseek-ai/dsh-client-shortcuts` | 未引入 | `0.4.0-rc.2`（仅用于类型契约校验的 devDependency） |

`pnpm-lock.yaml` 随 `pnpm install` 同步更新；`engines.dsh`、包名、运行时依赖与 `version`（`0.10.0`）保持不变。

### 2.2 类型契约与类型-only 修正

- 0.4.0-rc.2 官方类型下 `pnpm typecheck` 直接通过；`ModelDirectory`、`ISessions`、`SettingsForms`、`LlmRuntime` 与宿主/客户端结构适配层未发现破坏性 API 变化。
- 新增官方快捷键服务契约校验（`test/compat-types.ts`）：
  - `ShortcutCommandCompatibility`：将插件命令 id 按官方品牌类型 `ShortcutCommandId` 品牌化后，其余字段必须满足官方 `Shortcuts['register']` 的 `ShortcutCommand` 参数契约；
  - `ShortcutsServiceCompatibility`：官方 `Shortcuts` 服务的 `catalog`、`config`、`describeBinding`、`edit`、`recording` 等成员必须满足插件 `ShortcutsServiceLike` 的结构要求（`register` 因品牌化 id 单独按上一条校验）。
- `src/client/effort/shortcuts.ts` 的 `regions` 类型由宽泛的 `readonly string[]` 收紧为 `readonly EffortShortcutRegion[]`（`'page' | 'editable' | 'terminal'`，纯类型修改，运行时行为不变）。
- 重新构建后 `lib/client.js` 逐字节不变（SHA-256 `df42c5fb22c71a28251ec7f3740dbe5f3282e6c832572fdb4c16a889c7c6d6e8`）；`lib/client.js.map` 因源码类型文本更新而变化；`lib/index.js` 不变（SHA-256 `a9502a11d2bf366c6f19394ea491e1e4c04cd611a96d9fa576c6c8be52da166d`）。
- DSH 0.4 触发按钮 DOM 兼容已包含在 v0.10.0 运行时中；本轮聚焦开发基线、类型契约与 CI/文档补齐，不改变运行时功能。

### 2.3 测试与 CI 配置

- `test/live-profile.spec.mjs` 的默认 `DSH_TEST_VERSION` 由 `0.3.0-rc.1` 改为 `0.4.0-rc.2`；`DSH_TEST_VERSION` 仍可指定任意受支持宿主。
- `.github/workflows/ci.yml` 验证矩阵新增 `0.4.0-rc.2`（`coinstall: '0'`），保留 `0.3.0-rc.1` 与 `0.3.0-rc.3` 回归条目；YAML 已解析核对为 3 个矩阵条目。

## 3. 验证证据

### 3.1 本地命令

环境：Windows；Node `v24.16.0`；pnpm `10.34.5`；构建与测试临时目录、npm 缓存、pnpm store 全部指向本任务 E 盘目录 `E:\dsh\Workspace\dsh-effort-slider-040-adapt`。

| 命令 | 结果 |
| --- | --- |
| `pnpm typecheck` | 退出码 0（0.4.0-rc.2 官方类型，含 `test/compat-types.ts` 的三组结构契约） |
| `pnpm build` | 退出码 0；`lib/index.js` 21.02 kB、`lib/client.js` 343.32 kB、`lib/client.js.map` 112.95 kB；构建前后三份产物 SHA-256 一致 |
| `pnpm test` | 退出码 0；5 个测试段全部 PASSED，714 条 `ok:`；含构建确定性与 jsdom 真实产物冒烟测试 |
| `DSH_TEST_VERSION=0.4.0-rc.2 node test/live-profile.spec.mjs` | 退出码 0；57 条 `ok:`；末行 `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED` |

### 3.2 真实 0.4.0-rc.2 宿主 E2E

- 环境：Windows 隔离 `DSH_HOME` / 浏览器 profile / 工作区；以官方 `@deepseek-ai/dsh@0.4.0-rc.2` 与 `@deepseek-ai/dsh-llm-pi-ai@0.4.0-rc.2` 安装隔离运行时，再经 `npm pack` 生成实际 tarball（触发 `prepack` 重建与包校验）并通过 `dsh plugin --profile web add file:<tgz>` 安装；Playwright 1.64.1 + Edge/Chromium headless。
- 运行摘要 `latest.json`：`dsh: "0.4.0-rc.2"`、`package: "0.10.0"`、`browserErrors: []`；26 个布尔检查字段中 25 个为 `true`，唯一为 `false` 的是 `coinstalled`（本轮未请求共装旧包，属预期）。
- 覆盖并通过：
  - 真实 `SettingsForms` 写入模型推理档位字典与线方言（含 debug provisioning 日志）；
  - 真实设置页保存 `enabled` / `defaultDialect` / `routes` / `debugReport` 并更新诊断摘要；
  - 真实设置页经官方 `shortcuts.edit` 录制自定义快捷键、恢复默认，快捷键打开/收起面板、升/降档持久化模型记忆、前后切换滑块样式并写回 profile、`native` 下切回定制样式；
  - 设置页支持页脚（链接、版本号、键盘焦点、窄屏布局）与模型档位记忆列表/删除；
  - `fire`、`claude`、`ripple`、`codex`、`native` 与 `aurora`/`pixel`/`coral`/`inset`/`orbit`/`glass`/`vinyl`/`ink`/`tide`/`origami` 在真实浅色/深色主题与减少动态效果下的视觉、交互与刷新持久化；`newStyleVisuals` 含 20 个样式/主题组合；
  - 真实鼠标拖拽 OFF/MAX 落盘、拖动期间面板不被外部点击误关、外部点击/Esc 关闭、320px 窄屏、刷新后恢复、键盘选择不改变模型；
  - 未发送任何模型生成请求。
- 当前运行中的桌面宿主仅做只读核对：`Runtime.getVersion` 返回 `0.4.0-rc.2`，`Config.listConfigs` 可列出 `@txc2768651338/dsh-effort-slider` 的 `ui-effort-slider` 配置 schema；未改动桌面 profile 或重启桌面应用。

### 3.3 执行过程备注

- 首次 E2E 在 `npm install` 安装官方 0.4.0-rc.2 隔离运行时阶段因 600 秒 `spawnSync` 超时而中止（网络较慢，非插件失败）；超时后该 npm 子进程仍在后台完成安装。运行时落盘后重跑 E2E，跳过安装阶段并全部通过；清理阶段按命令行确认并终止了残留的该 npm 进程（PID 35616），复核无残留进程。测试脚本的 600 秒超时仍保留，网络较慢的本地环境建议先预装运行时或延长超时。

## 4. 未验证范围与限制

- 仅在 Windows 上以隔离真实 `dsh web` profile + Edge/Chromium headless 完成 E2E；未在 Electron 桌面应用界面、macOS、Linux、Firefox、Safari、移动设备或触摸视口执行实测。
- 未实测正式 `0.4.0`、`0.4.1-alpha.x` 与 `0.5.x`；`engines.dsh` 上界保持 `<0.4.1-0`。
- 新增的 CI 0.4.0-rc.2 矩阵条目在适配记录阶段仅完成本地 YAML 校验与同命令本地执行；随 `v0.10.1` 推送后，GitHub Actions run `52771016835` 三个矩阵全部通过（含 `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`）。推送、Actions CI、GitHub Release 与 npm 状态见 [release-v0.10.1-20261230.md](release-v0.10.1-20261230.md)。
- 未执行模型生成请求；未验证 Electron 桌面端插件安装/加载的完整 UI 流程（仅有当前桌面宿主版本与配置 schema 的只读证据）。

## 5. 测试产物清理

- 清理前确认 `E:\dsh\Workspace\dsh-effort-slider-040-adapt` 全部为本轮任务产物：npm 缓存与日志、pnpm store、隔离 workspace、`pnpm test` 临时 checkout、隔离 DSH 运行时（`runtimes\0.4.0-rc.2`）、隔离 `DSH_HOME`/profile、tarball、E2E 日志、截图与运行摘要；未触碰其他任务目录（如 `E:\dsh\Workspace\dsh-api-limit-040rc2`、`E:\dsh\Workspace\dsh-effort-slider-shots-20261230` 等）。
- 清理结果：`rm -rf "E:\dsh\Workspace\dsh-effort-slider-040-adapt"` 后以 `test ! -e` 复核输出 `CLEANUP_OK`；任务相关后台进程（首次运行遗留的 npm PID 35616，经 PowerShell `Stop-Process` 终止并复核 `PROCESS_GONE`）与临时 tarball/运行时/截图/日志均已清理，本文件及项目源码、测试、构建产物、README 与文档保留。
- C 盘：本轮命令的 `TEMP`/`TMP`/`TMPDIR`、npm 缓存、Node 编译缓存、pnpm store 均指向上述 E 盘任务目录；抽查 `C:\Users\Administrator\AppData\Local\npm-cache\_logs` 中本轮时段日志均为其它任务（`dsh-api-limit`、`dsh-plugin-manager`）产生，未发现本轮写入。
