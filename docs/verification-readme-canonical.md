# 中文 README 主版本调整验证记录

- 日期：2026-12-20（Asia/Shanghai）
- 项目版本：`@txc2768651338/dsh-effort-slider@0.7.0`
- 变更范围：仅文档结构与项目规范；未改动源码、配置或构建产物。

## 文档调整

- 根目录 `README.md` 改为中文主版本，内容来自原 `docs/lang/README_ZH.md`，并修正根目录相对链接与截图路径。
- 英文版迁移至 `docs/lang/README_EN.md`，语言导航指向中文主版本、英文版及各翻译。
- `docs/lang/README_DE.md`、`README_ES.md`、`README_JA.md`、`README_KO.md`、`README_PT.md`、`README_RU.md` 的语言导航与分歧声明改为以中文主版本为准。
- `docs/lang/README_ZH.md` 保留为指向根目录中文主版本的兼容跳转页。
- `AGENTS.md` 更新为：中文 `README.md` 为主版本，英文 `docs/lang/README_EN.md` 同步更新，Release 同时包含 `## 中文` 和 `## English` 说明。
- 为保持 README 精简，8 个完整语言 README 同步移除版本更新日志长段；历史版本详情统一通过版本徽章与 GitHub Releases 查看。

## 验证结果

- 本地 README 链接与截图路径检查：9 个 README 文件、123 个本地引用全部解析到现有文件。
- README 版本日志块检查：8 个完整 README 中旧的 `v0.6.0` / `v0.7.0` 版本日志段均已移除。
- `git diff --check`：通过。
- `pnpm test`：通过（package-config、build-determinism、host、host-apply、client smoke 五项均 PASSED；jsdom 的 WebGL 不可用告警为预期输出）。
- `pnpm typecheck`：通过。

## 未验证范围

- 未改动插件代码，未重新执行真实宿主或浏览器界面验证；本次不涉及功能、依赖或兼容性变化。
