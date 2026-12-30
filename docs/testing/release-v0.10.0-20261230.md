# v0.10.0 发布验证记录（GitHub 推送 / Release / npm）

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`
- 包名：`@txc2768651338/dsh-effort-slider`；版本：`0.10.0`
- 发布分支：`main`；发布提交：`8b7ebbec4b3171d7a73da01f125fa21912908804`；附注标签 `v0.10.0`（标签对象 `58b08933b8d895aafef961347d17c7fcf3c1a799`，解引用到发布提交）

## 1. 发布范围

将此前未发布的改动合并并作为 `0.10.0` 发布：

- 设置页推理供给配置（`enabled` / `defaultDialect` / `routes` / `debugReport`）、诊断摘要与复制排查信息；
- 设置页「快捷键」区（5 个官方命令的展示、录制改绑、恢复默认与解绑）；
- 官方快捷键扩展开/收起、升/降档与新增切换滑块样式（`style-next` / `style-prev`）；
- 模型档位记忆 `rememberedEfforts` 与「上次：<档位>」建议；
- 快捷键操作成功 Toast；
- 设置页底部项目支持栏（Star / issue 链接与自动注入版本号）；
- 浅色模式默认 `fire` 滑块样式修复；
- DSH 0.4 触发按钮 DOM 兼容（整合 PR #5 的触发按钮修复思路，并适配本项目当前代码与测试）；
- 宣传片等既有文件、验证记录与 `.gitattributes` 文本行尾归一化配置一并提交。

版本从 `0.9.0` 升至 `0.10.0`；`package.json` 的 `engines.dsh` 由 `>=0.3.0-rc.1 <0.4.0-0` 调整为 `>=0.3.0-rc.1 <0.4.1-0`。DSH 的 `dsh-app-boot` 以 `semver.satisfies(runtimeVersion, range, { includePrerelease: true })` 评估 `engines.dsh`；该范围在 DSH 评估下覆盖 `0.3.x` 与 `0.4.0-rc.x`，上界 `<0.4.1-0` 排除 `0.4.1-alpha.x` 及之后版本。

## 2. 发布前本地验证

执行环境：Windows，Node `v24.16.0`；`TEMP`、`TMP`、`npm_config_cache`、`NODE_COMPILE_CACHE` 均指向本任务 E 盘临时目录（`E:\dsh\Workspace\dsh-effort-slider-release`），不将任务临时文件写入 C 盘。

| 命令 | 结果 |
| --- | --- |
| `pnpm typecheck` | 通过 |
| `pnpm build` | 通过；`lib/index.js` 21.02 kB、`lib/client.js` 343.32 kB、`lib/client.js.map` 112.95 kB |
| `pnpm test` | 全部通过：`PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED` |
| `npm pack --ignore-scripts --dry-run --json` | 通过；归档 `@txc2768651338/dsh-effort-slider@0.10.0` 共 16 个文件：`LICENSE`、`README.md`、`THIRD_PARTY_NOTICES.md`、`cordis.patch.yml`、`docs/lang/README_{DE,EN,ES,JA,KO,PT,RU,ZH}.md`、`lib/client.js`、`lib/client.js.map`、`lib/index.js`、`package.json` |

真实隔离宿主 E2E（`pnpm test:live`，真实 `npm pack` 生成 tarball 后装入隔离 DSH web profile，不发送模型生成请求）：

- `DSH_TEST_VERSION=0.3.0-rc.1`（Windows + Edge/Chromium headless）：`ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`；
- `DSH_TEST_VERSION=0.4.0-rc.2`（Windows + Edge/Chromium headless）：`ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`，覆盖 DSH 0.4 触发按钮着色（模型名槽保持自身样式、档位 caption 着色）、设置页 5 行快捷键、样式切换快捷键、设置页支持页脚、滑块打开与切换、15 种样式亮暗主题与窄屏；
- `DSH_TEST_VERSION=0.3.0-rc.3`（发布准备阶段在 Windows 隔离环境运行）：`ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`；最终提交另行由 GitHub Actions 在 Ubuntu 上对 `0.3.0-rc.3` 全量通过（见下一节）。

## 3. Git 提交、推送与 CI

- 本地提交链：`7b4676c`（feat: shortcuts, settings and DSH 0.4 support for v0.10.0）→ `5672bef`（合并远端 `cf876b8 Update README.md`，无冲突）→ `8b7ebbe`（docs: bump README version badge to v0.10.0）。
- 暂存与归一化：新增 `.gitattributes`（`* text=auto eol=lf`，媒体文件标为 binary），对全部待提交文件执行 `add --renormalize`，确认暂存区 blob 中 CR 计数为 0；`git diff --cached --check` 只剩 `docs/promo/README.md` 中合法的 Markdown 行尾双空格换行。
- `git push origin main` 退出码 `0`，输出 `cf876b8..8b7ebbe main -> main`；随后通过 `gh api repos/2768651338/dsh-effort-slider/branches/main` 读回远端 `main` SHA = `8b7ebbec4b3171d7a73da01f125fa21912908804`，与本地 HEAD 一致。
- `git push origin v0.10.0` 退出码 `0`，输出 `* [new tag] v0.10.0 -> v0.10.0`；`git ls-remote --tags origin v0.10.0 v0.10.0^{}` 读回 `v0.10.0` 标签对象 `58b08933b8d895aafef961347d17c7fcf3c1a799`，解引用 `v0.10.0^{}` = `8b7ebbec4b3171d7a73da01f125fa21912908804`。
- GitHub Actions CI（工作流 `CI`，run `52707086066`，push `main`，head `8b7ebbec4b3171d7a73da01f125fa21912908804`）：`status=completed`、`conclusion=success`。矩阵任务 `verify (0.3.0-rc.1, 0)`（databaseId `163120019779`）与 `verify (0.3.0-rc.3, 0)`（databaseId `163120019418`）均为 `success`。日志确认 Ubuntu `web:linux` 分支执行并通过：默认快捷键未绑定、非白名单录制被拒、白名单组合录制后真实打开面板并升档写入模型记忆、恢复默认回到未绑定；两矩阵最终均输出 `ALL LIVE DSH <版本> PROFILE CHECKS PASSED`。

## 4. npm 发布与读回

- 认证：重启后系统默认 `npm@11.13.0` 的 `npm whoami` 返回 401（`C:\Users\Administrator\.npmrc` 内旧 token 失效）。在 E 盘临时安装官方 `npm@12.2.3`，通过其网页登录把会话 token 写入 E 盘临时 `npm12.npmrc`（未写回或改动 C 盘用户 npmrc）；`npm 12.2.3 whoami` 读回 `txc2768651338`。随后在 TTY 终端运行 `npm@12.2.3 publish --ignore-scripts --access public`，按 npm 的网页授权提示完成网页端授权（本次为交互式终端内等待授权，没有把任何 token/密码打印到日志或提交进仓库）。
- 发布回执：终端输出 `+ @txc2768651338/dsh-effort-slider@0.10.0`，npm 提示正在处理；随后读回 registry 确认完成，发布时间 `2026-12-30T10:05:44.043Z`。
- Registry 读回（`https://registry.npmjs.org/@txc2768651338%2fdsh-effort-slider` 与 `npm view`）：
  - `dist-tags.latest = 0.10.0`；
  - `versions["0.10.0"].engines.dsh = >=0.3.0-rc.1 <0.4.1-0`；
  - `dist.integrity = sha512-ywFLJhkeWREZFCbI7e6U5uSMduzkP4Suxb5i6hZEdAz6hifY62fOxL9wa5y7RNJ6Xf6nOePB/hGITzso8PjkMQ==`；
  - `dist.shasum = 99f9b773f214d3135b6b9d3df153411d9e625fdb`；
  - `dist.fileCount = 16`，`dist.unpackedSize = 740546`；
  - `dist.tarball = https://registry.npmjs.org/@txc2768651338/dsh-effort-slider/-/dsh-effort-slider-0.10.0.tgz`。
- 官方 tarball 实际下载：HTTP 200，206,061 bytes，SHA-256 `6120934e2def685e7e268b70a663ed368b41ce89d05407a9375de41328c80e53`（与本地 `npm pack` 产物及 GitHub Release 附件字节一致）；解包 16 个文件；对解包后 `lib/index.js` 与 `lib/client.js` 执行 `node --check` 均通过；`lib/client.js` 含 `0.10.0`、`dsh-effort-slider.style-next`、`supportFooter` 等本次发布内容。

## 5. GitHub Release 发布与资产核验

- 以 `v0.10.0` 创建 draft，上传 `txc2768651338-dsh-effort-slider-0.10.0.tgz` 与 `SHA256SUMS.txt`；资产上传完成并读回 `state=uploaded` 后，再从 GitHub 资产接口将两个文件下载到全新的临时目录，执行 `sha256sum -c SHA256SUMS.txt` 通过且字节与本地一致，随后用 `gh release edit v0.10.0 --draft=false --latest` 公开发布（退出码 0，URL `https://github.com/2768651338/dsh-effort-slider/releases/tag/v0.10.0`）。
- 发布后读回：
  - `tagName = v0.10.0`、`isDraft = false`、`isPrerelease = false`、`publishedAt = 2026-12-30T10:12:07Z`；
  - `gh release list` 中 `v0.10.0` 标记为 `Latest`；
  - 正文同时包含 `## 中文` 与 `## English` 两个部分（共 11,945 字符），覆盖版本摘要、新功能、修复、兼容与升级、验证结果、已知限制/未验证范围；
  - 资产 `SHA256SUMS.txt`：id `RA_kwDOT54uWM453uWg`，109 bytes，digest `sha256:b577f3b8cb1dd198711b1d96d562c4656a57c37648aa60f15ccff91041b88033`；
  - 资产 `txc2768651338-dsh-effort-slider-0.10.0.tgz`：id `RA_kwDOT54uWM453uWf`，206,061 bytes，digest `sha256:6120934e2def685e7e268b70a663ed368b41ce89d05407a9375de41328c80e53`；
  - 公开下载 URL（`https://github.com/2768651338/dsh-effort-slider/releases/download/v0.10.0/...`）再次下载：两者 HTTP 200，字节数 206,061 / 109，`sha256sum -c SHA256SUMS.txt` 输出 `txc2768651338-dsh-effort-slider-0.10.0.tgz: OK`；
  - 发布后远端 `v0.10.0^{}` 仍解引用为 `8b7ebbec4b3171d7a73da01f125fa21912908804`。

## 6. 未验证范围与限制

- 真实宿主 E2E 的 Windows 侧覆盖 DSH `0.3.0-rc.1`、`0.4.0-rc.2` 与准备阶段的 `0.3.0-rc.3`；最终提交在 Ubuntu GitHub Actions CI 上覆盖 `0.3.0-rc.1`、`0.3.0-rc.3`。未在 macOS、Firefox、Safari、移动设备或 Electron 桌面应用进程中实测；本轮未重新安装或启动本机桌面应用，本机桌面 profile 的已安装插件文件未同步到最终 `0.10.0` 构建。
- DSH 范围内的正式 `0.4.0`、`0.4.1-alpha.x`、`0.5.x` 未实测；`<0.4.1-0` 上界按 DSH 的 `includePrerelease` 规则排除 `0.4.1-alpha.x`；正式 `0.4.0` 在范围内但未单独验证。
- 未发送任何模型生成请求；npm 发布使用临时 E 盘 npmrc 中的登录 token，发布完成后随临时目录删除，后续再发版需重新授权登录。
- `docs/promo` 宣传片/海报/源码包保持 v0.9.0 制作时点版本，本版本未重录；已在 `docs/promo/README.md` 加注，使读者以主 README 为准。

## 7. 测试产物清理

- 清理前确认 `E:\dsh\Workspace\dsh-effort-slider-release` 全部属于本轮发布任务：包含 `npm12.npmrc` 临时 npm 凭据、`npm12-install`、npm/pnpm 缓存、隔离 DSH 运行时与 E2E 目录（`live-*`、`probe-042`、`pkg-04test`、`rt-042`、`otp-pack`）、Release 附件与下载回读目录、日志及临时脚本。
- 结果：`rm -rf /e/dsh/Workspace/dsh-effort-slider-release` 后 `test ! -e` 复核输出 `CLEANUP_OK`；临时 npm 凭据文件随目录删除，未残留。临时 `E:\dsh\Workspace\dsh-effort-slider-release-tmp` 亦已删除并复核。此前产生的 `C:\Users\Administrator\AppData\Local\npm-cache\_logs\2026-12-30T07_05_29_410Z-debug-0.log` 已删除并 `Test-Path` 复核为 `False`。未触碰 `E:\dsh\Workspace\dsh-effort-slider-promo`、`E:\dsh\Workspace\dsh-effort-slider-shots-20261230` 等其它任务目录，也未修改 C 盘用户级 `.npmrc`。
- 项目源码、测试、构建产物、README、验证记录保留；未改动本机桌面 profile 的已安装插件文件；没有后台测试或发布进程残留，终端会话已关闭。
