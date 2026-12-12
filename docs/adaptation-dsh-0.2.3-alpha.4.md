# dsh-effort-slider 适配 DSH 0.2.3-alpha.4 验证记录

- 日期：2026-12-12 / 2026-12-13
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`
- 目标：把插件从 DSH `0.2.1-rc.x` 适配到 `0.2.3-alpha.4`，并给出可复核的验证证据。

## 1. 结论

| 层面 | 结果 |
|---|---|
| 安装准入（engines.dsh） | 已适配：0.2.1-rc.2 ~ <0.2.2 与 0.2.3-alpha.4 ~ <0.3.0 均可安装 |
| 编译期契约（typecheck） | 通过（0.2.3-alpha.4 官方类型） |
| 单元/集成/构建/产物一致性 | 全部通过 |
| 宿主侧真实供给（隔离 0.2.3 运行时） | 通过：settings 写入 + debug 报告 + 干净启动 |
| 真实浏览器 UI E2E | **未完成**：Playwright 启动 Edge 被工作区沙箱拒绝（`spawn EPERM`），审批通道不可用 |
| 浏览器无 console 错误 | 未验证（同上） |

因此“能否在 0.2.3-alpha.4 上装并跑起来”已证实；“真实 WebView 中面板是否出现、键鼠/窄屏是否正常”仍待无沙箱终端复测。

## 2. 环境

| 项 | 值 |
|---|---|
| OS | Windows（宿主） |
| DSH 运行时 | `@deepseek-ai/dsh@0.2.3-alpha.4`（隔离 `DSH_HOME`） |
| Node（DSH 运行） | 24.22.3（桌面自带；0.2.3 的 engines 要求 ^24.22.3） |
| pnpm | 10.34.5 |
| Playwright / 浏览器 | playwright 1.64.1 + msedge channel |
| 隔离运行目录 | `.dsh-tmp/test-workspace/runtimes/0.2.3-alpha.4`（临时，验证后清理） |

## 3. 执行方法与关键结果

### 3.1 engines 与 semver 矩阵

`package.json`：

```text
engines.dsh = ">=0.2.1-rc.2 <0.2.2 || >=0.2.3-alpha.4 <0.3.0"
```

用 0.2.3 自带 semver 实测：

| 版本 | 命中 |
|---|---|
| 0.2.1-rc.2 / rc.4 / rc.5 | true |
| 0.2.2 | false（未适配，保持拒绝） |
| 0.2.3-alpha.4 | true |
| 0.2.9 | true |
| 0.3.0-alpha.1 | false（未实测 0.3，上界不放开） |

### 3.2 类型基线与不兼容修复

- devDependencies 全量升到 `0.2.3-alpha.4`；`cordis@4.2.0-alpha.3`、`schemastery@3.20.0-alpha.3`。
- `test/compat-types.ts` 直接 import 官方类型并做结构可赋值校验：
  - `Compatible<ModelDirectoryLike, ModelDirectory>`
  - `Compatible<SessionsLike, ISessions>`
- 0.2.3 实测发现并修复：`ModelDirectory.select()` 的失败分支 `RemoteFailure` 部分错误码不带 `message`，0.2.1 类型下不报错、0.2.3 报 `TS2344`。修复为 `error: { code: string; message?: string }`，提示回退 `unknown error`；`lib/client.js` 已重建，产物 diff 仅该行。

### 3.3 单元 / 集成 / 构建

命令：

```bat
set DSH_TEST_WORKSPACE=D:\PersonalFile\TXC\Project\dsh-effort-slider\.dsh-tmp\test-workspace
set DSH_TEST_TEMP=D:\PersonalFile\TXC\Project\dsh-effort-slider\.dsh-tmp\test-temp
pnpm typecheck
pnpm test
pnpm build
```

结果：

```text
tsc --noEmit                exit 0
PACKAGE CONFIG SPEC PASSED
BUILD DETERMINISM SPEC PASSED
ALL HOST SPECS PASSED
ALL SMOKE CHECKS PASSED
```

`pnpm test` 现包含 `test/client.smoke.mjs`（jsdom + 真实 `lib/client.js` 产物），覆盖：面板挂载、OFF/MAX 刻度、拖动节流写入 + 松手吸附、写入失败态、双语文案、ARIA、Esc/关闭/卸载回收、双写去重。

### 3.4 隔离 profile 真实 0.2.3 验证

- 打包：`npm pack` 成功（`prepack` 触发 build + package-config 校验）。
- 安装：`dsh plugin add file:<tgz>` → `Done in 962ms`。
- 宿主供给：E2E 日志

```text
ok: real SettingsForms provisioning persists the model effort dictionary and dialect
[DSH info] effort-slider: [debug] provisioning report — 1 decision(s), 1 field op(s)
```

- 服务启动干净（最终一次 run）：

```text
dsh web: http://127.0.0.1:60563/?token=<redacted>
```

无 `profile reload requires the root Include entry`、无 `failed to import`。

### 3.5 浏览器 E2E（阻塞）

Playwright 启动 Edge 失败：

```text
browserType.launch: spawn EPERM
  - <launching> C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe ...
```

已排除的路径：`--no-sandbox`、`--single-process`、`--remote-debugging-port`、系统临时 profile、`Start-Process`、`connectOverCDP` 预启动。沙箱内 Edge 均无法存活；`danger-full-access` 审批请求被拒绝，未绕过。

### 3.6 为 0.2.3 修的测试基础设施（非产品代码）

- `test/live-profile.spec.mjs`：profile patch 由“整体覆盖”改为“读取现有 YAML 后 append”，保留 0.2.3 boot 注入的 include 结构（否则 HMR 报 root Include 缺失）。
- shell 模式服务日志改名 `server-shell.log`，避免 finally 回写 `server.log` 与 cmd 重定向争锁（EBUSY）。
- 受限沙箱禁止子进程 pipe stdio，保留 cmd 文件重定向 + 轮询 URL 的启动方式。
- 运行时安装：npm 生命周期脚本在沙箱内被拒，使用 `--ignore-scripts`；网络中断后残缺 runtime 必须整体重装，不能增量修复。

## 4. 未验证项与原因

| 未验证项 | 原因 |
|---|---|
| 面板在真实 web shell 中出现 | 浏览器无法启动（spawn EPERM） |
| 键盘方向键选择档位 | 同上；jsdom 只覆盖 `input` 事件路径 |
| 窄屏媒体查询布局 | 同上 |
| 浏览器 console 错误 | 同上 |
| `retainedBy.mainView` 运行时判定当前会话 | 仅静态核对（0.2.3 asar 中 ui-agent-preset 使用该字段） |
| DOM 菜单“推理等级”拦截 | 仅静态核对（0.2.3 asar 存在该菜单文案与模型触发 aria） |

## 5. 复测步骤（需在无沙箱终端执行）

运行时已装好时可跳过重装；否则首次运行会自动安装。

```bat
cd /d D:\PersonalFile\TXC\Project\dsh-effort-slider
set DSH_TEST_VERSION=0.2.3-alpha.4
set DSH_TEST_WORKSPACE=D:\PersonalFile\TXC\Project\dsh-effort-slider\.dsh-tmp\test-workspace
set DSH_TEST_TEMP=D:\PersonalFile\TXC\Project\dsh-effort-slider\.dsh-tmp\test-temp
node test\live-profile.spec.mjs
```

失败证据位于 `live-dsh\0.2.3-alpha.4\run-*\`：`server.log`、`failure.png`、`failure.aria.yml`、`pointer-trace.json`。

## 6. 代码变更清单

- `package.json`：engines 放宽；devDeps 升级到 0.2.3-alpha.4；`test` 纳入 client smoke。
- `pnpm-lock.yaml`：依赖树更新。
- `src/client/effort/directory.ts`、`lib/client.js(.map)`：`RemoteFailure.message` 可选 + 回退文案。
- `test/compat-types.ts`：直接对官方类型做可赋值校验（内容未变，依赖版本已变）。
- `test/live-profile.spec.mjs`、`test/workspace.mjs`、`test/build-determinism.mjs`、`test/client.smoke.mjs`：E2E 基础设施、workspace 环境变量、沙箱兼容与 jsdom 冒烟修复。
- `.github/workflows/ci.yml`：新增 0.2.3-alpha.4 矩阵项。
- `README.md`、`docs/lang/README_ZH.md`：支持版本与命令更新。

## 7. 清理记录

- 已删除：`.dsh-tmp/`（约 3.05 GB，含隔离 runtime 2.98 GB、pnpm store 与日志）、`.pnpm-store/`、`pnpm-v.txt`、`.dsh-code-index/`。
- 删除失败：`node_modules.stale-154328/`（55.5 MB）—— 沙箱 ACL 拒绝删除，`rd /s /q` 也因禁止子进程 `cmd.exe` 而无法执行；已加入 `.gitignore`，可手工删除。
- `.gitignore` 已追加 `/.dsh-tmp/`、`/.dsh-code-index/`、`/.pnpm-store/`、`/pnpm-v.txt`、`/node_modules.stale-*/`，避免本机验证产物被提交。
