# dsh-effort-slider 适配 DSH 0.4.0-rc.1 验证记录

- 日期：2026-12-29
- 插件版本：`@txc2768651338/dsh-effort-slider` 0.10.0（0.9.0 → 0.10.0）
- 目标宿主：DeepSeek Harness `0.4.0-rc.1`
- 隔离运行目录：`output/`（测试运行时、独立 profile、截图与报告；未触碰桌面 profile）

## 1. 结论

| 层面 | 结果 |
|---|---|
| 安装准入（engines.dsh） | 已适配：`>=0.4.0-rc.1 <0.5.0-0` |
| 编译期契约（typecheck） | 通过（0.4.0-rc.1 官方类型，含 `test/compat-types.ts` 的 `ModelDirectory` / `ISessions` 契约检查） |
| 构建 / 产物一致性 | 通过：`lib/` 由 `pnpm build` 重新生成，`build-determinism.mjs` 逐字节对比通过 |
| 单元 + jsdom 回归 | `ALL SMOKE CHECKS PASSED` |
| 真实 0.4.0-rc.1 profile + 真实浏览器 E2E | 通过：`ALL LIVE DSH 0.4.0-rc.1 PROFILE CHECKS PASSED` |
| 控制台错误 | 无（仅测试收尾时宿主连接关闭产生的 `ECONNRESET` 警告） |

## 2. 0.4.0-rc.1 上的破坏点与处理

### 2.1 模型触发按钮 DOM 变化导致档位名不再着色（功能退化）

插件在模型触发按钮上按当前 effort 档位给档位名上色（`paintTriggerEffort`）。旧实现假定触发按钮的直接子 `SPAN` 依次是 `[模型名, 档位名]`，取 `spans[1]` 上色。

0.4.0-rc.1 的触发按钮直接子 `SPAN` 变为三个：

```html
<button type="button" aria-label="选择模型，当前 DeepSeek Chat，推理等级 Max" aria-haspopup="menu">
  <span class="…triggerIcon"><svg …/></span>       <!-- 无文本 -->
  <span class="…triggerLabel"><span data-slot="conversation.input.model.label">DeepSeek Chat</span></span>
  <span class="…triggerCaption">Max</span>
</button>
```

旧逻辑命中的是 `triggerLabel`（文本 `DeepSeek Chat`），不识别为档位，于是清掉色调，`triggerCaption` 没有颜色。真实 0.4.0-rc.1 profile 测试在 `effort caption is colored` 断言处失败并暴露了这一点。

- 处理：`src/client/index.ts` 新增 `effortTriggerValueSpan()`，在所有非空文本的直接子 `SPAN` 中取**最后一个**作为档位名——0.2/0.3 为 `[模型名, 档位名]`，0.4 为 `[图标, 模型名槽, 档位名]`，最后一个始终是档位名；只有一个非空 `SPAN` 时视为尚未渲染出档位，不上色。`paintTriggerEffort()` 改用该函数，找不到时 `continue`。
- 回归：`test/client.smoke.mjs` 的 JSDOM fixture 改为 0.4 结构，并断言嵌套的模型标签槽位保持自身样式、不被插件染色；`test/live-profile.spec.mjs` 改为分别断言模型名标签无内联颜色、档位 `Max` 有颜色。
- `lib/client.js` 由 `pnpm build` 重新生成，不是手改。

### 2.2 依赖树

`devDependencies` 从 0.3.0-rc.1 升到 0.4.0-rc.1：`@deepseek-ai/cordis` 4.3.0、`cordis-plugin-group` / `-include` / `-loader` 1.3.0、`dsh-api-session-controller` / `dsh-client-ui-model-selection` / `dsh-llm` / `dsh-settings` 0.4.0-rc.1、`schemastery` ^3.21.0。`pnpm-lock.yaml` 同步更新。

### 2.3 Cordis 4.3.0 与 0.4 宿主契约

对照 `docs/upgrade-guide/` 中 0.3.0-rc.1 → 0.4.0-rc.1 的各节逐项检查：插件只使用 `ctx.on(event, handler)` 两参形式（无布尔 `prepend` 简写）、`ctx.get('llm')` / `ctx.get('settings')`、`ctx.effect`、`ctx.logger` 与 `ctx.emit`；未使用 `ctx.timer`、`agentLoop`、`agentCarrier`、`@deepseek-ai/dsh-llm/types` 的模型映射扩展等 0.4 改动项。typecheck 与真实 profile 运行均未发现需要改动的宿主契约。

### 2.4 CI 矩阵

`.github/workflows/ci.yml` 的真实宿主矩阵从 `0.3.0-rc.1` / `0.3.0-rc.3` 收敛为 `0.4.0-rc.1`（本版本不再声明支持 0.3.x）。

## 3. 验证证据

### 3.1 构建与产物

```text
pnpm build
[ESM] lib/index.js    20.87 kB │ gzip:  7.27 kB
[CJS] lib/client.js  239.59 kB │ gzip: 59.85 kB
[CJS] lib/client.js.map 72.94 kB │ gzip: 17.42 kB
```

### 3.2 单元 / jsdom

```text
pnpm typecheck → 通过
pnpm test      → ALL SMOKE CHECKS PASSED（含 build-determinism 逐字节对比）
```

### 3.3 真实 0.4.0-rc.1 profile + 真实浏览器

```text
DSH_TEST_WORKSPACE=<repo>/output DSH_TEST_TEMP=<repo>/output/process-temp \
DSH_TEST_VERSION=0.4.0-rc.1 node test/live-profile.spec.mjs
```

覆盖并通过：CLI 安装实际 npm 打包产物并通过 `engines.dsh` 准入、带 scope 的客户端启动、真实 SettingsForms 写入 effort 档位与方言、鼠标拖拽到 OFF（显示 0）与 MAX（显示 100）、触发按钮档位着色且模型名标签不被染色、面板内拖动不被外部点击误关、焦点交接、外部点击 / Escape 关闭、刷新恢复、浅色与深色主题、窄屏（390 / 250 px）、多种滑块样式与即时方言更新。输出 `ALL LIVE DSH 0.4.0-rc.1 PROFILE CHECKS PASSED`。

环境：Node 24.18.0、pnpm 10.34.5、playwright 1.64.1 + msedge channel（Windows）。

## 4. 版本

- `package.json.version` = `0.10.0`
- `engines.dsh` = `>=0.4.0-rc.1 <0.5.0-0`

## 5. 仍未验证

- 非 Edge 内核（Safari / Firefox）上的行为：本机只实测了 Edge；着色选择器只依赖直接子 `SPAN` 的文本，标准 DOM 行为一致。
- 0.4.0 桌面应用（非 `dsh web`）：隔离实例只有 web 入口；触发按钮与滑块共用同一客户端代码。
- 0.4.0 正式版及 0.4.x 后续版本：仅在 `0.4.0-rc.1` 上验证。
