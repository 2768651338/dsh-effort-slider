# 设置页底部项目支持栏：实施与验证记录

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`（`@txc2768651338/dsh-effort-slider@0.9.0`，本轮未升版本号、未发布）
- 背景：用户提供参考截图（同作者 `dsh-api-limit` 设置页底部的支持页脚，内容为左侧「点个 Star ⭐ · 遇到问题？提 issue ↗」、右侧 `v1.7.0` 的圆角微明度横条），要求在本插件中加上同样的页脚。

## 1. 实现摘要

| 区域 | 改动 |
| --- | --- |
| 页脚组件 | `src/client/settings/EffortStyleSettings.tsx` 在设置页最底部（诊断摘要区之后、`.page` 最后一个子元素）新增 `<footer data-effort-support-footer="true">`：左侧 `<nav aria-label="项目支持 / Project support">` 内含两个 `<a target="_blank" rel="noopener noreferrer">`，分别指向 `https://github.com/2768651338/dsh-effort-slider` 与 `.../issues`；中间分隔符 `·` 设 `aria-hidden="true"`；右侧 `<span>` 显示 `v0.9.0`（等宽数字 `tabular-nums`） |
| 版本号防漂移 | 不手写前端版本常量；`tsdown.config.ts` 读取 `package.json` 的 `version` 并通过 `define` 注入 `__EFFORT_SLIDER_VERSION__`，升版本后重新构建即自动同步 |
| 双语与可访问性 | 中文：「点个 Star ⭐」「遇到问题？提 issue ↗」，aria-label 标明在新标签页打开；英文：`Star on GitHub ⭐` / `Report an issue ↗`；链接支持键盘 Tab 聚焦与 `:focus-visible` 焦点环；`prefers-reduced-motion` 下关闭颜色过渡 |
| 主题与视觉 | `settings.module.css` 新增 `.supportFooter` / `.supportLinks` / `.supportLink` / `.supportVersion`：去边框，背景为前景色 3% 微明度差（`color-mix`），文字使用宿主 `--dsw-alias-label-secondary` 保证对比度，悬停转 `--dsw-alias-label-primary` 并加下划线；暗色主题字重补偿 `360`（亮色 `400`）；`flex-wrap: wrap` 兼容窄屏 |
| 日志与权限 | 点击链接时 `console.info('[effort-slider] support link opened: github-repo' / 'github-issues')`；无预取或后台网络请求，仅用户主动点击时新标签页打开 GitHub |
| 文档 | `README.md` 与 `docs/lang/README_EN.md` 同步功能表、设置页说明、网络权限说明与验证记录链接；其余 7 种语言 README 在 2026-12-30 待同步提示中补充该页脚项并继续指向中英文主版本 |

## 2. 自动化验证

环境：Windows；`TEMP`、`TMP`、`npm_config_cache`、`NODE_COMPILE_CACHE` 均指向 `E:\dsh\Workspace\dsh-effort-slider-footer\` 下的临时目录（避免写入 C 盘）。

| 命令 | 结果 |
| --- | --- |
| `pnpm typecheck` | 通过，无类型错误 |
| `pnpm build` | 通过，生成 `lib/client.js`（336.97 kB）、`lib/client.js.map` 与 `lib/index.js` |
| `pnpm test` | 全部通过（含 `package-config.spec.mjs`、`build-determinism.mjs`、`host.spec.mjs`、`host-apply.spec.mjs`、`client.smoke.mjs`） |

`test/client.smoke.mjs` 新增断言：

- 页脚是 `[data-effort-settings="true"]` 的最后一个子元素；
- 中文文案「点个 Star ⭐」「遇到问题？提 issue ↗」与 `v${package.json.version}` 完整显示，产物中不残留 `__EFFORT_SLIDER_VERSION__` 占位符；
- 两个链接的 `href` 精确等于本仓库与 Issues 地址，`target="_blank"` 且 `rel` 同时含 `noopener` 与 `noreferrer`，导航 `aria-label` 正确；
- 切换 `<html lang="en">` 后页脚显示英文文案且版本号不变；既有 15 种样式、供给、快捷键、记忆、诊断与剪贴板测试全部继续通过。

## 3. 真实宿主 E2E 与视觉核对

- 命令（环境变量均指向 E 盘任务临时目录）：

```sh
DSH_TEST_WORKSPACE='E:\dsh\Workspace\dsh-effort-slider-footer\live-e2e' \
DSH_TEST_TEMP='E:\dsh\Workspace\dsh-effort-slider-footer\live-e2e-temp' \
pnpm test:live
```

- 结果：退出码 `0`，输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。使用真实 `npm pack`（触发 `prepack` 重建与产物校验）安装到隔离 DSH `0.3.0-rc.1` web profile，Playwright 驱动真实浏览器验证。
- 本轮新增真实宿主断言全部通过：
  - 页脚在真实设置弹窗中可见，位于所有设置区之后，两个链接 `href` / `target` / `rel` 正确，右侧版本文本精确为 `v0.9.0`；
  - 从最后一个设置按钮按 `Tab` 真实键盘焦点落到 Star 链接，且计算样式 `outlineStyle != none`、`outlineWidth != 0px`；
  - 亮色主题页脚 `font-weight: 400`，页脚边界不超出设置页宽度；窗口缩至 `390×844` 时页脚仍完整落在视口内；
  - 真实深色主题（通过 DSH「外观 → 深色」持久化并刷新页面后）页脚计算样式 `font-weight: 360`；
  - 既有供给配置、快捷键录制与触发、模型档位记忆、15 种样式、亮暗主题、减少动态效果、窄屏与刷新持久化回归全部通过。
- 截图人工核对：在 E2E 运行目录临时截取 `settings-footer-light.png`（564×43 px）与 `settings-footer-dark.png`（564×43 px）。暗色截图与用户参考图布局、配色、字号层级一致：左侧「点个 Star ⭐ · 遇到问题？提 issue ↗」，右侧右对齐 `v0.9.0`，横条高度约 43 px（参考图 44 px，差异仅为页面宽度与内边距取整）；亮色主题下文字对比清晰（截图时 Star 链接保留 Tab 焦点环，证明键盘焦点可见）。

## 4. 本机安装

- 已同步到本机桌面 profile 的已安装包目录 `E:\dsh\profiles\desktop\node_modules\@txc2768651338\dsh-effort-slider`：`lib/client.js`、`lib/client.js.map`、`lib/index.js`、`README.md` 与 `docs/lang/README_*.md`，并用 `cmp` 确认 `lib/client.js` 与 `README.md` 与项目产物字节一致。
- 当前活动桌面宿主为 DSH NEXT（DSH `0.3.0-rc.3`）。已打开的设置页需关闭后重新打开；若客户端脚本已缓存，需完全退出并重新打开 DSH NEXT 或按 `Ctrl+F5` 刷新后查看。

## 5. 未验证范围与限制

- 为避免在离线/受限网络下点击外部链接造成测试不确定，真实宿主 E2E 验证了链接属性、键盘焦点与新标签页打开属性，未实际跳转加载外网 GitHub 页面。
- 页脚真实宿主验证在隔离的 DSH `0.3.0-rc.1` Web 宿主完成；本机 DSH NEXT `0.3.0-rc.3` 桌面客户端采用同一 `lib/client.js` 构建产物，但本轮未重启用户正在运行的桌面应用做界面实点。
- 版本保持 `0.9.0`，未提交 Git、未推送或发布 npm / GitHub Release。

## 6. 测试产物清理

- 清理前确认 `E:\dsh\Workspace\dsh-effort-slider-footer` 内全部为本轮任务创建的 `live-e2e`、`live-e2e-temp`、`tmp`、`node-cache`、`npm-cache`、`pnpm-test.log`、`live-e2e.log`。
- 已整体删除该目录并用 `test ! -e` 复核不存在（输出 `CLEANUP_OK`）；上述临时截图与隔离运行目录随之清除。
- 项目源码、构建产物、测试、文档以及本机桌面 profile 的已安装插件文件均保留；未触碰其它任务目录或用户文件。
