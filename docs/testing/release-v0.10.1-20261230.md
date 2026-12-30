# v0.10.1 发布验证记录（GitHub 推送 / Release / npm）

- 日期：2026-12-30（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`
- 包名：`@txc2768651338/dsh-effort-slider`；版本：`0.10.1`
- 发布分支：`main`；发布提交：`4a8de406c5b02d51ee75459f6e4673f10e345a04`；附注标签 `v0.10.1`（标签对象 `1374e7578600b4ff537d66cde487c3334e5e98af`，解引用到发布提交）
- 发布链接：<https://github.com/2768651338/dsh-effort-slider/releases/tag/v0.10.1>；npm：<https://www.npmjs.com/package/@txc2768651338/dsh-effort-slider/v/0.10.1>

## 1. 发布范围

将 DSH `0.4.0-rc.2` 开发基线适配作为 `0.10.1` 发布：

- 开发依赖升至 0.4.0-rc.2 配套版本：`@deepseek-ai/dsh-api-session-controller`、`dsh-client-ui-model-selection`、`dsh-llm`、`dsh-settings` 升至 `0.4.0-rc.2`，`cordis` 4.3.0，`cordis-plugin-*` 1.3.0，`schemastery` ^3.21.0；新增仅用于类型校验的 `@deepseek-ai/dsh-client-shortcuts@0.4.0-rc.2`；`pnpm-lock.yaml` 同步。
- `test/compat-types.ts` 新增官方快捷键服务 / 命令契约校验；`src/client/effort/shortcuts.ts` 收紧 region 类型（纯类型修改）。
- `.github/workflows/ci.yml` 验证矩阵新增 `0.4.0-rc.2`（保留 `0.3.0-rc.1`、`0.3.0-rc.3`）；`test/live-profile.spec.mjs` 默认真实宿主改为 `0.4.0-rc.2`。
- 中文 `README.md`、英文 `docs/lang/README_EN.md` 与 DE/ES/JA/KO/PT/RU README 的兼容性、开发命令、CI 说明、版本徽章与安装命令同步为 `0.10.1`；新增 `docs/testing/adaptation-dsh-0.4.0-rc.2-20261230.md`。
- `package.json.version` 由 `0.10.0` 升至 `0.10.1`；`engines.dsh` 保持 `>=0.3.0-rc.1 <0.4.1-0`。运行时行为与 `0.10.0` 一致，仅设置页版本号注入更新为 `0.10.1`（`lib/index.js` 逐字节不变，`lib/client.js` 仅版本字符串变化）。

## 2. 发布前本地验证

执行环境：Windows；Node `v24.16.0`；pnpm `10.34.5`；`TEMP`/`TMP`、npm 缓存、pnpm store、Node 编译缓存均指向本任务 E 盘目录 `E:\dsh\Workspace\dsh-effort-slider-release-0.10.1`。

| 命令 | 结果 |
| --- | --- |
| `pnpm typecheck` | 通过（0.4.0-rc.2 官方类型，含 `ModelDirectory` / `ISessions` / `Shortcuts` 三组结构契约） |
| `pnpm build` | 通过；`lib/index.js` 21.02 kB、`lib/client.js` 343.32 kB、`lib/client.js.map` 112.95 kB |
| `pnpm test` | 通过：`PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`（714 条 `ok:`） |
| `npm pack --ignore-scripts --dry-run --json` | 通过；16 个文件、包大小 206,835 bytes、unpacked 743,374 bytes；清单含 `LICENSE`、`README.md`、`THIRD_PARTY_NOTICES.md`、`cordis.patch.yml`、8 份 `docs/lang/README_*.md`、`lib/client.js`、`lib/client.js.map`、`lib/index.js`、`package.json` |
| 实际 tarball 解包检查 | 16 个文件；`node --check` 对 `lib/index.js` 与 `lib/client.js` 均通过；包名、版本 0.10.1、`main: lib/index.js`、`engines.dsh` 核对一致；`lib/client.js` 含 `0.10.1` |

产物哈希：

- `lib/index.js`：`a9502a11d2bf366c6f19394ea491e1e4c04cd611a96d9fa576c6c8be52da166d`
- `lib/client.js`：`90c55e0fc876320624bff86203b21a50e116f65a92ae330dc98aad1a46ead1d2`
- `lib/client.js.map`：`3a04c935200459b0e10e4c67e5b18054088ed0b82065b6fd33a2ddbebe6338cc`
- 实际 tarball `txc2768651338-dsh-effort-slider-0.10.1.tgz`：206,835 bytes，SHA-256 `f074959b980187b02ca114db1b14853b82430fb4424b0d6ed9c804c1f297883b`，npm shasum `070389473d3f1efe2faf155f42f559bb172e3df8`，integrity `sha512-dyVLiVEGHch+Nmg1PRHClwtC6TdvQwvPl25eUqd2VpKvNtTm1VZ6uIfyC9yASzilNBjV5C5mlSB3BB5kgguPWQ==`

真实宿主说明：本地 Windows 的 0.10.1 隔离 `dsh web 0.4.0-rc.2` E2E 未在发布前完成——官方隔离运行时 `npm install` 因网络下载缓慢在清理时被终止，未产出 0.10.1 本地 E2E 结果；由 GitHub Actions 的真实宿主矩阵完成 0.10.1 验证（见第 4 节）。此前 `0.10.0` 适配轮已在 Windows 隔离 `dsh web 0.4.0-rc.2` 通过 57 条 E2E 检查（见 [adaptation-dsh-0.4.0-rc.2-20261230.md](adaptation-dsh-0.4.0-rc.2-20261230.md)）。

## 3. Git 提交、推送与标签

- 公开项目审计脚本 `audit_public_project.sh` 退出码 0：`Issues: 0`。3 条警告已逐项复核：绝对用户路径仅出现在历史验证记录的已有文字中（非凭据/机密）；`node_modules` 符号链接全部为依赖目录且不进入提交；嵌套仓库提示来自脚本检测，不影响本仓库远端与工作树。
- 暂存文件（17 个）：`.github/workflows/ci.yml`、`README.md`、`docs/lang/README_DE.md`、`README_EN.md`、`README_ES.md`、`README_JA.md`、`README_KO.md`、`README_PT.md`、`README_RU.md`、`docs/testing/adaptation-dsh-0.4.0-rc.2-20261230.md`、`lib/client.js`、`lib/client.js.map`、`package.json`、`pnpm-lock.yaml`、`src/client/effort/shortcuts.ts`、`test/compat-types.ts`、`test/live-profile.spec.mjs`；`git diff --cached --check` 退出码 0。
- 提交：`4a8de406c5b02d51ee75459f6e4673f10e345a04`，信息 `chore: adapt to DSH 0.4.0-rc.2 baseline and release v0.10.1`。
- `git push origin main` 退出码 0，输出 `f6b9ec9..4a8de40  main -> main`；`gh api repos/2768651338/dsh-effort-slider/branches/main` 读回 `commit.sha = 4a8de406c5b02d51ee75459f6e4673f10e345a04`，与本地 HEAD 一致。
- 附注标签：`git tag -a v0.10.1 -m "Release v0.10.1: DSH 0.4.0-rc.2 adaptation baseline" 4a8de40...`，标签对象 `1374e7578600b4ff537d66cde487c3334e5e98af`，`v0.10.1^{}` 为 `4a8de406c5b02d51ee75459f6e4673f10e345a04`。
- `git push origin v0.10.1` 退出码 0，输出 `* [new tag] v0.10.1 -> v0.10.1`；`git ls-remote --tags origin v0.10.1 v0.10.1^{}` 与 `gh api repos/.../git/ref/tags/v0.10.1` 读回标签对象与解引用提交一致。

## 4. GitHub Actions CI

- 工作流 `CI`，run `52771016835`（push `main`，head `4a8de406c5b02d51ee75459f6e4673f10e345a04`，URL <https://github.com/2768651338/dsh-effort-slider/actions/runs/52771016835>）。
- `status=completed`、`conclusion=success`；矩阵任务 `verify (0.4.0-rc.2, 0)`（databaseId `163335505058`）、`verify (0.3.0-rc.3, 0)`（`163335505103`）、`verify (0.3.0-rc.1, 0)`（`163335505333`）均为 `success`。
- `verify (0.4.0-rc.2, 0)` 日志确认 `pnpm test` 输出 `ALL SMOKE CHECKS PASSED`、`Validate the installed plugin in real DSH` 输出 `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`；其余两个矩阵任务同样完成 typecheck、`pnpm test`、构建新鲜度检查与真实宿主验证。

## 5. npm 发布与读回

- 认证：系统 npm `11.13.0` 读取 `C:\Users\Administrator\.npmrc` 旧 token 时 `npm whoami` 返回 401。于 E 盘临时目录安装官方 `npm@12.2.3`，以其网页登录（`login --userconfig E:\...\npm12.npmrc --auth-type web`）完成授权，`npm@12.2.3 whoami` 读回 `txc2768651338`。未修改 C 盘用户 `.npmrc`，未打印或写入任何 token/密码。
- 发布：`npm@12.2.3 publish --userconfig E:\...\npm12.npmrc --registry https://registry.npmjs.org --ignore-scripts --access public` 在 TTY 中触发 WebAuthn 安全密钥 2FA（Edge 显示 `npm | Security Key`，要求账号持有人点击 Use security key）；前两次网页授权会话在等待期间超时返回 404，未产生发布。用户完成安全密钥 2FA 后，发布日志 `2026-12-30T14_51_58_448Z-debug-0.log` 记录 `web auth done-check finished`、`PUT 202`、`Your package is being processed and may take a few minutes to become available`、`exit 0`。
- Registry 读回：
  - `dist-tags.latest = 0.10.1`，`versions["0.10.1"]` 存在；registry `time["0.10.1"] = 2026-12-30T14:55:46.571Z`（北京时间 22:55:46）；
  - `npm view @txc2768651338/dsh-effort-slider version dist.integrity dist.tarball dist.shasum dist.fileCount maintainers` 读回 `version=0.10.1`、`dist.integrity=sha512-dyVLiVEGHch+Nmg1PRHClwtC6TdvQwvPl25eUqd2VpKvNtTm1VZ6uIfyC9yASzilNBjV5C5mlSB3BB5kgguPWQ==`、`dist.tarball=https://registry.npmjs.org/@txc2768651338/dsh-effort-slider/-/dsh-effort-slider-0.10.1.tgz`、`dist.shasum=070389473d3f1efe2faf155f42f559bb172e3df8`、`dist.fileCount=16`、`maintainers=["txc2768651338 <2768651338@qq.com>"]`；
  - 元数据于 22:55:46 可见后，官方 tarball URL 在 22:56:51–22:58:48 期间仍返回 HTTP 404（发布处理传播延迟）；23:00:32 重试返回 HTTP 200，随后完成制品核验；
  - 官方 tarball 下载字节数 206,835，SHA-256 `f074959b980187b02ca114db1b14853b82430fb4424b0d6ed9c804c1f297883b`，本地计算的 sha512 integrity 与 registry `dist.integrity` 完全一致；
  - 解包 16 个文件；`node --check` 对 `lib/index.js`、`lib/client.js` 均通过；`package.json` 为 `@txc2768651338/dsh-effort-slider` `0.10.1`、`main: lib/index.js`、`engines.dsh: >=0.3.0-rc.1 <0.4.1-0`；`lib/client.js` 含 `0.10.1`；`README.md` 含 `v0.10.1 安装说明`。
- 官方 tarball 与本地 Release 资产逐字节一致（同 SHA-256 `f074959b...`）；临时 `npm12.npmrc` 凭据文件随 E 盘任务目录删除，未残留。

## 6. GitHub Release 发布与资产核验

- 以 `v0.10.1` 创建 draft；标题 `v0.10.1 — DSH 0.4.0-rc.2 适配 / adaptation`。上传资产并读回（draft 阶段）：
  - `SHA256SUMS.txt`：id `RA_kwDOT54uWM458t25`，109 bytes，`state=uploaded`，digest `sha256:8455b56f2a306c3fd911c049f2e4e930f333ee2f2b5b448238aadc4aab3f4842`；
  - `txc2768651338-dsh-effort-slider-0.10.1.tgz`：id `RA_kwDOT54uWM458t21`，206,835 bytes，`state=uploaded`，digest `sha256:f074959b980187b02ca114db1b14853b82430fb4424b0d6ed9c804c1f297883b`。
- 公开前将两个资产重新下载到新的临时目录并执行 `sha256sum -c SHA256SUMS.txt`，输出 `txc2768651338-dsh-effort-slider-0.10.1.tgz: OK`。
- 发布说明同时包含 `## 中文` 与 `## English`（共 8,195 字符），覆盖版本摘要、兼容范围、安装/升级命令、本地与 CI 验证、npm 发布读回、资产校验、未验证范围与验证记录链接。
- 使用 `gh release edit v0.10.1 --repo 2768651338/dsh-effort-slider --draft=false --latest` 公开（退出码 0）。
- 发布后读回：`tagName=v0.10.1`、`isDraft=false`、`isPrerelease=false`、`publishedAt=2026-12-30T15:01:12Z`；`gh release list` 中 `v0.10.1` 标记为 `Latest`；正文含 `## 中文` 与 `## English`；资产 URL 与 digest 同上。
- 公开资产再次从 `https://github.com/2768651338/dsh-effort-slider/releases/download/v0.10.1/...` 下载：两个 URL 均 HTTP 200（206,835 / 109 bytes），`sha256sum -c SHA256SUMS.txt` 输出 `OK`。
- 远端标签 `gh api repos/.../git/ref/tags/v0.10.1` 与 `git ls-remote --tags origin` 读回标签对象 `1374e7578600b4ff537d66cde487c3334e5e98af`，解引用 `v0.10.1^{}` = `4a8de406c5b02d51ee75459f6e4673f10e345a04`。

## 7. 文档同步

- 发布前提交已将中文 `README.md`、英文 `docs/lang/README_EN.md` 与 DE/ES/JA/KO/PT/RU README 的版本徽章、安装命令、兼容性与开发说明同步为 `0.10.1`，并新增适配验证记录。
- 发布后补交本记录，同步 `README.md` / `README_EN.md` 的 `v0.10.1 发布状态` 与验证记录链接，并在适配记录顶部补写随 `v0.10.1` 发布的说明。

## 8. 未验证范围与限制

- 本地 Windows 的 `0.10.1` 真实宿主 E2E 因隔离运行时 `npm install` 网络缓慢未在发布前完成；`0.10.1` 真实宿主验证由 GitHub Actions Ubuntu 的 `0.4.0-rc.2` 矩阵完成（`ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`），本地完成 typecheck、构建、5 段测试、打包与解包检查。`0.10.0` 适配轮已在 Windows 隔离 `dsh web 0.4.0-rc.2` 通过 57 条 E2E（版本差异仅为设置页版本号注入）。
- 未在 Electron 桌面应用 UI、macOS、Firefox、Safari、移动设备或触摸视口实测；未实测正式 `0.4.0`、`0.4.1-alpha.x` 与 `0.5.x`（`engines.dsh` 上界保持 `<0.4.1-0`）。
- 未发送任何模型生成请求；未改动本机桌面 profile；未推送/修改 Desktop 配置文件。
- npm 官方 tarball 在元数据可见后存在传播延迟（约 4 分钟后 HTTP 200），已通过最终下载与解包核验；若短时间内重装遇到 404 属 registry 传播窗口，非包缺失。

## 9. 测试产物清理

- 清理前确认 `E:\dsh\Workspace\dsh-effort-slider-release-0.10.1` 全部属于本轮发布任务：npm 缓存与调试日志、临时 `npm@12.2.3` 安装、E 盘临时 `npm12.npmrc`（登录会话凭据）、隔离运行时目录（安装被终止的不完整运行时）、`release-assets` 中的 tarball 与 `SHA256SUMS.txt`、`asset-readback` / `public-assets-readback` / `npm-registry-verify` 等回读验证目录、发布说明草稿与日志；未触碰其他任务目录。
- 残留进程：本地 E2E 运行时安装进程（PID 39864）已终止并复核 `RUNTIME_NPM_GONE`；npm 发布进程已正常退出，终端会话 `pty-1` 已退出（exit 1）；核对无命令行引用本任务目录的 `node.exe` 残留。
- 清理结果：`rm -rf "E:\dsh\Workspace\dsh-effort-slider-release-0.10.1"` 后 `test ! -e` 复核输出 `CLEANUP_OK`；`ls -d E:\dsh\Workspace\dsh-effort-slider-release*` 输出 `NONE`；临时 npm 凭据随目录删除，未残留。
- C 盘：本轮命令 `TEMP`/`TMP`/`TMPDIR`、npm 缓存、Node 编译缓存、pnpm store 全部指向上述 E 盘任务目录；未修改 `C:\Users\Administrator\.npmrc`；抽查 C 盘 npm 日志均为同机其它任务产生，未发现本轮向 C 盘写入。项目源码、测试、构建产物、README、验证记录保留。
