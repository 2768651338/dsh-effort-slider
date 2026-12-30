# 设置页供给配置与诊断能力实施及验证记录

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`（`@txc2768651338/dsh-effort-slider@0.9.0`，本轮未发布、未升版本号）
- 范围：设置页补齐 `enabled` / `defaultDialect` / `routes` / `debugReport` 四个配置控件，新增诊断摘要与复制排查信息，并将 12 种带 `?` 的滑块样式排查提示升级为实时配置事实；同步测试与中英文 README。
- 不在本轮范围：Host Config schema、线方言注入算法与 `reasoningEffort` 写入协议未变；Claude 与 Codex 样式头部未改；未做发布、npm 上传或 GitHub Release。

## 1. 实现摘要

| 区域 | 改动 |
| --- | --- |
| 运行时配置 | 新增 `src/client/effort/runtime-config.ts`：归一化 `enabled` / `defaultDialect` / `routes` / `debugReport`，`effectiveDialect()` 按 `routes[route] ?? defaultDialect` 给出方言与来源；`Object.fromEntries` 构造路由表，避免 `__proto__` 等键触发原型写入 |
| 客户端入口 | `src/client/index.ts` 的 `ClientConfig` 扩展四个 volatile 配置引用；订阅变化后重读配置并重渲染打开中的面板；卸载时回收全部监听 |
| 设置页 | `src/client/settings/EffortStyleSettings.tsx`：保留原 15 种滑块样式选择；新增推理供给总开关、默认线方言下拉（8 种，附效果说明）、路由覆盖编辑（新增 / 删除 / 校验 / 保存 / 还原）、诊断报告开关、诊断摘要与「复制排查信息」。简单字段保存期间使用乐观预览，保存成功或失败后以 ConfigForm 快照相值为准 |
| 路由覆盖防呆 | 路由名去首尾空白后必须非空且不可重复；空表合法并清空全部覆盖；整体写入 `routes` 字段；保存失败保留草稿并显示错误；外部改动仅在本地无未保存草稿时同步到编辑器 |
| 面板排查提示 | `src/client/effort/EffortPanel.tsx` 在 `fire`、`ripple` 与 10 款紧凑变体的 `?` 提示中追加当前路由、生效方言及来源、推理供给与诊断报告开关状态；保留纯文本 `role="tooltip"` 语义与原有布局；中文与英文文案同步 |
| 样式 | `src/client/settings/settings.module.css` 新增设置页控件样式，全部使用宿主主题别名；补齐 `:focus-visible`、只读/禁用状态与 `prefers-reduced-motion` |
| 文档 | 中文 `README.md` 与英文 `docs/lang/README_EN.md` 同步功能表、配置说明、常见问题与验证记录链接；`docs/lang/README_{DE,ES,JA,KO,PT,RU}.md` 增加对应语言的「未翻译 / 待同步」记录并指向中英文版本 |

## 2. 自动化验证

执行目录为项目根目录，最终结果均为通过：

| 命令 | 结果 | 覆盖 |
| --- | --- | --- |
| `pnpm typecheck` | 通过 | `tsc --noEmit -p tsconfig.json` 无错误 |
| `pnpm build` | 通过 | 重新生成 `lib/client.js` 与 `lib/client.js.map`；`lib/index.js` 未变化 |
| `pnpm test` | 通过 | `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED` |

`test/client.smoke.mjs` 新增断言覆盖：

- 面板默认实时事实：中文提示显示「生效方言 effort（来源：默认方言）· 推理供给已开启 · 诊断报告已关闭」，英文提示同样显示 `effective dialect effort (default) · provisioning on · debugReport off`。
- 供给配置引用热更新：独立运行时目录中，路由覆盖 `my-gateway=deepseek` + 默认 `qwen` 时提示切到「生效方言 deepseek（来源：路由覆盖）」；随后清空覆盖、关闭供给、开启诊断报告，提示更新为「生效方言 qwen（来源：默认方言）· 推理供给已关闭 · 诊断报告已开启」；卸载后四个引用监听全部释放。
- 设置页默认态与控件：ConfigForm 快照缺少四个字段时显示 Host 默认值；默认线方言下拉按 Host 顺序提供 8 种方言；诊断摘要显示 `sliderStyle: claude`、`enabled: 已开启`、`defaultDialect: effort`、`routes: （无）`、`debugReport: 已关闭`。
- 简单字段保存：`debugReport → true`、`enabled → false`、`defaultDialect → qwen` 均通过 `form.set` 写入；方言效果说明与诊断摘要随之更新。
- 路由覆盖：新增行、空路由名本地拒绝且不写入、草稿未保存提示、`  my-gateway  ` 去空白后保存为 `{ 'my-gateway': 'deepseek' }`、重复路由名 ` my-gateway ` 本地拒绝、删除单行、还原草稿、保存被拒后保留草稿并提示、重试成功、删除最后一行后保存 `{}`、诊断摘要同步为 `路由覆盖 (routes): （无）`。
- 失败与只读：开关保存被拒时显示错误并回到原值；`writable=false` 时供给配置 fieldset 与新增按钮禁用，恢复可写后重新启用。
- 剪贴板：成功时复制内容包含 `[dsh-effort-slider] 诊断摘要`、`defaultDialect: qwen`、`debugReport: 已开启` 并显示「已复制到剪贴板」；写入被拒时显示手动复制兜底提示。

说明：`test/client.smoke.mjs` 的 `react-dom/client` 为文件顶部静态导入，早于 jsdom 全局对象建立，因此文本输入在该冒烟环境中走 React 旧式事件回退；测试辅助函数 `setNativeValue()` 通过 `focusin → 原生值 setter → keyup/change` 模拟真实输入路径，未改动生产代码以迁就测试。该文件只用于 jsdom 冒烟，不替代真实浏览器 E2E。

## 3. 隔离真实 DSH 宿主 E2E

- 环境：Windows，隔离 `DSH_HOME`、隔离浏览器 profile 与工作区，`DSH_TEST_VERSION=0.3.0-rc.1`，DSH `0.3.0-rc.1`，Playwright 驱动的 Edge/Chromium headless（`zh-CN`，1280×900）。测试经 `npm pack` 产出真实 tarball 并由 DSH CLI 安装到隔离 web profile；未使用活动用户 profile，未发送模型生成请求。
- 执行命令：

```sh
DSH_TEST_WORKSPACE='E:\dsh\Workspace\dsh-effort-slider-live-e2e' \
DSH_TEST_TEMP='E:\dsh\Workspace\dsh-effort-slider-live-e2e\process-temp' \
pnpm test:live
```

- 首次接入新增断言时失败 1 次：`AssertionError: the diagnostics summary follows the real debugReport save`。原因：测试在写盘已到达（`waitProfile` 返回）后立即读取诊断摘要，此时 ConfigForm 回包与界面状态更新尚未完成，属于测试等待条件不足；生产页面的开关乐观预览已即时显示目标状态。随后在 `test/live-profile.spec.mjs` 增加 `waitDiagnostics()` 等待诊断摘要文本更新；未改动产品逻辑来绕过断言。
- 最终结果：退出码 0，日志输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`，无未捕获浏览器错误。新增真实宿主覆盖：
  - 打开真实设置对话框的「滑块样式」页，默认线方言下拉有 8 项，初始诊断摘要显示 `sliderStyle: fire`；
  - 诊断报告开关默认关，切换后隔离 profile 的 `cordis.patch.yml` 持久化 `debugReport: true`，诊断摘要显示「诊断报告 (debugReport): 已开启」；
  - `defaultDialect` 选 `qwen` 后 profile 持久化，界面说明更新为包含 `enable_thinking`，诊断摘要显示 `qwen`；
  - 新增路由覆盖后点保存，空路由名在页面显示「路由名不能为空」且不写盘；填入 `live-gateway` 并选 `deepseek` 保存后 profile 持久化 `routes.live-gateway = deepseek`，诊断摘要同步；删除该行再保存，profile 中 `routes` 清空，诊断摘要恢复「（无）」；
  - 推理供给开关关闭/恢复、诊断报告关闭、默认方言恢复 `effort` 均真实写回隔离 profile，诊断摘要同步；
  - 既有回归全部通过：15 种滑块样式、Claude 矩阵、Ripple、Codex、10 种紧凑变体、浅/深主题、窄屏、聚焦/键盘、刷新持久化；
  - `fire` 面板打开 `?` 排查提示时，真实宿主同步的配置引用显示「生效方言 effort（来源：默认方言）」与「推理供给已开启」。
- 运行产物：成功运行目录位于 `E:\dsh\Workspace\dsh-effort-slider-live-e2e\live-dsh\0.3.0-rc.1\run-e6uWJR`（含 `server.log`、截图、tarball、浏览器 profile 等），另一失败运行目录 `run-t3voVK` 留有 `failure.png` / `failure.aria.yml`；均在清理时整体删除。

## 4. 未验证范围与限制

- 仅验证了 Windows 上隔离 `dsh web` 的 DSH `0.3.0-rc.1`（Edge/Chromium headless）；未重跑 `0.3.0-rc.3`、Firefox、Safari、手机/触摸视口、活动 Electron 桌面窗口或真实活动 profile。
- 真实宿主测试不发送模型生成请求；没有验证真实第三方端点收到改写后的空/非空思考字段。诊断摘要只汇总当前配置与客户端可见事实，宿主侧逐模型供给明细与逐请求 `effort-slider: [debug]` 日志仍需开启 `debugReport` 后在宿主日志查看。
- 除英文外的 6 个语言 README 未翻译本轮新增说明，已各自标注待同步日期与中英文主版本链接；`docs/lang/README_ZH.md` 为中文主版本指针，无需变更。
- 版本号保持 `0.9.0`；未执行提交、推送、npm 发布或 GitHub Release。

## 5. 测试产物清理

清理前确认以下路径均属于本轮临时产物，且不在项目仓库或用户交付目录内：

- `E:\dsh\Workspace\dsh-effort-slider-live-e2e`（隔离 DSH 运行时、npm 缓存、浏览器 profile、运行目录、tarball、日志与失败截图）
- `E:\dsh\Workspace\dsh-effort-slider-smoke.log`（本地冒烟输出日志）
- `E:\dsh\Workspace\dsh-effort-slider-probe.mjs`（React/jsdom 文本输入探测脚本）

清理结果：已删除以上临时路径；复核 `E:\dsh\Workspace` 下不再存在 `dsh-effort-slider-live-e2e`、`dsh-effort-slider-smoke.log`、`dsh-effort-slider-probe.mjs` 或本轮早先的 `dsh-effort-slider-research`。项目内交付文件为源码、构建产物、测试与文档变更，未清理。

## 6. 补充：推理供给区顶部提示（2026-12-30）

- 用户要求在「推理供给」设置区新增提示：不了解该设置时保持默认不要动。
- 实现：`EffortStyleSettings.tsx` 在供给区标题与说明下新增 `role="note"` 提示（中文「请先确认你了解下面这些配置的作用再修改；如果不了解这些设置，请保持默认不要动。」，英文对应文案），使用 `settings.module.css` 的 `.cautionNotice` 轻量警示底色并沿用宿主主题令牌；README 中英文说明同步。
- 验证：`pnpm typecheck`、`pnpm build`、`pnpm test` 全部通过（client.smoke 新增提示文案断言）；已覆盖安装到本机活动桌面 profile `E:\dsh\profiles\desktop\node_modules\@txc2768651338\dsh-effort-slider` 并核对 `lib/index.js`、`lib/client.js`、`lib/client.js.map` 哈希一致，客户端构建包含中英文提示文案。本机 DSH 为桌面版 0.3.0-rc.3，需完全重启 DSH NEXT 后刷新页面加载新客户端。
