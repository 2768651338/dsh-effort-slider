# dsh-effort-slider 适配 DSH 0.3.0-rc.1 验证记录

- 日期：2026-12-14
- 插件版本：`@txc2768651338/dsh-effort-slider` 0.6.0（0.5.2 → 0.6.0）
- 目标宿主：DeepSeek Harness `0.3.0-rc.1`
- 隔离运行目录：`E:\dsh\Workspace\插件适配030\live`（未触碰桌面 profile）

## 1. 结论

| 层面 | 结果 |
|---|---|
| 安装准入（engines.dsh） | 已适配：`>=0.3.0-rc.1 <0.4.0-0` |
| 编译期契约（typecheck） | 通过（0.3.0-rc.1 官方类型，含 `test/compat-types.ts` 的 `ModelDirectory` / `ISessions` 契约检查） |
| 构建 / 产物一致性 | 通过：`lib/client.js` 就是构建产物（构建前后哈希一致） |
| 单元 + jsdom 回归 | `ALL SMOKE CHECKS PASSED` |
| 真实 0.3.0-rc.1 profile + 真实浏览器 E2E | 通过：`ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED` |
| 控制台错误 | 无 |

## 2. 0.3.0-rc.1 上的破坏点与处理

### 2.1 官方模型菜单把「面板内 pointerdown」当成关闭手势（功能被直接打断）

0.3.0 起，模型/思考级别菜单在 `pointerdown` 时判断事件目标是否在菜单内容之内，之外即关闭。插件的调节面板挂在 `body` 下的固定锚点 `host`（`[data-effort-slider-host]`，`position: fixed`），不在菜单子树里 —— 结果是滑块一按下，菜单关闭、面板被卸载，拖拽彻底不可用。

- 处理：`src/client/index.ts:196` 把 `host` 追加到 `body` 之后，新增 `src/client/index.ts:197-203`：对 `pointerdown` / `pointerup` / `mousedown` / `mouseup` / `click` 在 `host` 上注册 `stopPropagation`，让面板内的按下不再冒泡到 `document` 上菜单的关闭判定。
- `lib/client.js` 由 `pnpm build` 重新生成，不是手改：重建前后哈希均为 `CDDF54574B9018F671532B6B1C171E180C4BF888F5E9BACD2FFCEC3E119721C7`。

### 2.2 0.3.0 的启动输出与首启登录门（测试脚手架）

- 0.3.0 的 `dsh web` 把 `dsh web: <url>` 打到 **stdout**（0.2.x 在 stderr），`test/live-profile.spec.mjs` 改为 stdout 优先、stderr 兜底解析。
- 0.3.0 首次启动会弹「开始使用」登录门：脚手架先找「继续」，不存在则点「关闭」，再等弹层 detach。

### 2.3 依赖树

`devDependencies` 从 0.2.3-alpha.4 升到 0.3.0-rc.1：`@deepseek-ai/cordis` 4.2.0、`cordis-plugin-group` / `-include` / `-loader` 1.2.0、`dsh-api-session-controller` / `dsh-client-ui-model-selection` / `dsh-llm` / `dsh-settings` 0.3.0-rc.1、`schemastery` ^3.20.0；移除 0.3.0 已不存在的 `dsh-client-store`。`pnpm-lock.yaml` 同步更新。

## 3. 验证证据

### 3.1 构建与产物

```text
pnpm build
[ESM] lib/index.js   19.51 kB │ gzip: 6.72 kB
[CJS] lib/client.js  60.27 kB │ gzip: 18.78 kB
lib/client.js sha256 (构建前) = CDDF54574B9018F671532B6B1C171E180C4BF888F5E9BACD2FFCEC3E119721C7
lib/client.js sha256 (构建后) = CDDF54574B9018F671532B6B1C171E180C4BF888F5E9BACD2FFCEC3E119721C7
```

### 3.2 单元 / jsdom

```text
node test/client.smoke.mjs → ALL SMOKE CHECKS PASSED
```

新增回归（`test/client.smoke.mjs` 中「外部点击关闭」用例之后）：在面板内 dispatch `pointerdown`，断言 `document` 上的监听器**未被调用**；在 `body` 上 dispatch，断言仍会冒泡（不能把全局点击一起吃掉）。

### 3.3 真实 0.3.0-rc.1 profile + 真实浏览器

```text
DSH_TEST_WORKSPACE=E:\dsh\Workspace\插件适配030\live DSH_TEST_VERSION=0.3.0-rc.1 \
node test/live-profile.spec.mjs
```

覆盖并通过：真实 SettingsForms 写入模型 effort 字典与 dialect、真实鼠标拖拽到 off（显示 0）与 max（显示 100）、面板外点击关闭、拖拽结果重载后保持、窄屏布局、Escape、键盘选择不改变模型、真实 DSH UI 加载 scope 内插件。输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。

环境：Node 24.22.3（桌面自带）、pnpm 10.34.5、playwright 1.64.1 + msedge channel。

## 4. 版本

- `package.json.version` = `0.6.0`
- `engines.dsh` = `>=0.3.0-rc.1 <0.4.0-0`

## 5. 仍未验证

- 非 Edge 内核（Safari / Firefox）上的指针事件行为：`stopPropagation` 只影响冒泡判定，标准行为一致，但本机只实测了 Edge。
- 0.3.0 桌面应用（非 `dsh web`）里同一菜单的关闭手势：隔离实例只有 web 入口；菜单实现两者共用同一客户端代码。
