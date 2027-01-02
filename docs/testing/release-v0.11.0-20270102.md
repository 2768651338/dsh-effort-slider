# v0.11.0 发布验证记录（GitHub 推送 / Release / npm）

- 日期：2027-01-02（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`
- 包名：`@txc2768651338/dsh-effort-slider`；版本：`0.11.0`
- 发布分支：`main`；发布提交：`2303e0a71d7ecbae61521293ef46053ed02d6b1c`
- 附注标签 `v0.11.0`：标签对象 `2b66d0d3f110160b8745b237852e82efaebaf0e2`，`v0.11.0^{}` 解引用到发布提交 `2303e0a71d7ecbae61521293ef46053ed02d6b1c`
- GitHub Release：<https://github.com/2768651338/dsh-effort-slider/releases/tag/v0.11.0>（Latest，`isDraft=false`、`isPrerelease=false`、`publishedAt=2027-01-02T07:09:52Z`）
- npm：<https://www.npmjs.com/package/@txc2768651338/dsh-effort-slider/v/0.11.0>（`dist-tags.latest=0.11.0`）
- 本记录在发布后的文档提交中入库并更新 README 发布状态；标签 `v0.11.0` 始终指向发布提交 `2303e0a`。

## 1. 发布范围

将工作树中已完成开发与功能验证的两款专属滑块样式作为 `0.11.0` 发布：

- 新增第十六种样式 `fish`（大肥鱼）与第十七种样式 `whale`（小鲸鱼）：`src/client/effort/fish-slider.tsx`、`fish.module.css`、`whale-slider.tsx`、`whale.module.css`；`src/slider-style.ts` 的样式注册、快捷键循环顺序（`… → origami → fish → whale → fire`，共 17 种）与 `src/index.ts` 的 Host `Config.sliderStyle` 枚举（增加 `fish`、`whale`）；`EffortPanel.tsx`、`metrics.ts`、`src/client/index.ts` 的面板尺寸与定位、`EffortStyleSettings.tsx` 的设置卡片与双语说明、`settings.module.css` 预览。
- 构建与资源：`tsdown.config.ts` 增加 `*.webp?inline` / `*.png?inline` 虚拟模块插件，`src/client/css-modules.d.ts` 增加声明；新增 `assets/fish/` 五张素材（其中 `char-source.webp` 仅留档、不内联）与 `assets/whale/` 三张素材；最终 `lib/client.js` 内联 7 张 WebP；新增 `assets/screenshots/slider-fish*.png` 四张与 `slider-whale*.png` 两张真实宿主截图。
- 测试：`test/host-apply.spec.mjs` 校验 17 种枚举与描述；`test/client.smoke.mjs` 覆盖 17 种循环/设置/保存及大肥鱼、小鲸鱼 jsdom 交互与构建 CSS；`test/live-profile.spec.mjs` 增加两款样式的真实宿主用例；`test/build-determinism.mjs` 复制 `assets/fish` 与 `assets/whale`，两检出构建逐字节一致。
- 文档与声明：`README.md` 与 `docs/lang/README_EN.md` 同步 17 种样式总览、截图、功能表、配置、快捷键、结构、测试与素材许可；DE/ES/JA/KO/PT/RU README 更新待同步说明；`THIRD_PARTY_NOTICES.md` 新增两款样式的素材来源与权利归属；新增 `docs/testing/big-fat-fish-slider-20261231.md` 与 `docs/testing/whale-slider-20261231.md`。
- 版本：`package.json.version` 由 `0.10.1` 升至 `0.11.0`，`description` 补充 Big Fat Fish / Little Whale；`engines.dsh` 保持 `>=0.3.0-rc.1 <0.4.1-0`；默认样式仍为 `fire`。
- 发布提交暂存范围仅包含上述源码、构建产物、素材、截图、测试、文档与声明；未纳入工作树中本地存在的 `docs/promo/`（v0.9.0 宣传片二进制）、`docs/testing/` 下此前已从仓库移除的 8 份旧记录副本，以及误生成的 `%SystemDrive%/` 目录。

## 2. 发布前本地验证（发布提交代码）

环境：Windows；Node `v24.16.0`；pnpm `10.34.5`；系统 npm `11.13.0`；`TEMP/TMP/TMPDIR`、npm 缓存、pnpm 本地存储与 Node 编译缓存均指向 E 盘任务目录 `E:\dsh\Workspace\dsh-effort-slider-release-20270102`（已清理）。

| 检查 | 命令 | 结果 |
| --- | --- | --- |
| 类型检查 | `pnpm typecheck` | 退出码 0，无诊断 |
| 重建 | `pnpm build` | 退出码 0；`lib/index.js` 21,134 bytes、`lib/client.js` 627,675 bytes、`lib/client.js.map` 142,525 bytes |
| 完整本地测试 | `pnpm test` | 退出码 0；`PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`；共 775 条 `ok:`、0 条 `FAIL:` |
| 打包清单 | `npm pack --ignore-scripts --dry-run --json` | 16 个文件（`LICENSE`、`README.md`、`THIRD_PARTY_NOTICES.md`、`cordis.patch.yml`、8 份 `docs/lang/README_*.md`、3 份 `lib/` 产物、`package.json`），无临时文件、本地 tgz 或生成索引 |
| 实际归档 | `npm pack --ignore-scripts --pack-destination <task>/release-assets` | `txc2768651338-dsh-effort-slider-0.11.0.tgz`：16 个文件、398,801 bytes、SHA-256 `9e60d26a5bcf9101e7c133e830b3d393bd291490f8f4eb87e9ca2cd161dd8eaf`、SHA-1 `eeaedc10d5148d42ec4df700e8a86ed67d8e588e`、integrity `sha512-sRsmyjaneIDJ+xiFnCLkQqZYqOLUD2zPjPbQbFweLcZrhGH4txKzZqmZ/DRpkKIl2iGFbazYAIvahwN+KmJb7g==` |
| 解包与语法 | 解包到 E 盘任务目录后 `node --check lib/index.js`、`node --check lib/client.js` | 均退出码 0；包名/版本 `0.11.0`、`main: lib/index.js`、`engines.dsh: >=0.3.0-rc.1 <0.4.1-0` 正确；`lib/client.js` 含 `0.11.0` 与 7 处 `data:image/webp;base64,` 内联数据；中英文 README 含 `v0.11.0`、`fish-slider.tsx`、`whale-slider.tsx` |
| 校验和文件 | `sha256sum -c SHA256SUMS.txt`（LF 行结束，109 bytes） | `txc2768651338-dsh-effort-slider-0.11.0.tgz: OK` |

产物哈希（最终工作树）：

- `lib/index.js`：21,134 bytes，SHA-256 `5bf183434898c3fbf5ad0c5c170d29e3a5ddbcac4d382077961d5fb8e105366d`
- `lib/client.js`：627,675 bytes，SHA-256 `fd3ff2363e44e4d6dbeb5765c677aa824b2c56ca1bdfdcaa7754ffa1c5862cfa`
- `lib/client.js.map`：142,525 bytes，SHA-256 `2aa756baef6cd1cd5b50e7123c1dfc52c5ba0c116f54a967209a24cb15cc4bd8`
- 发布 tarball：398,801 bytes，SHA-256 `9e60d26a5bcf9101e7c133e830b3d393bd291490f8f4eb87e9ca2cd161dd8eaf`

## 3. Git 提交、推送与标签

- 暂存前审计脚本 `audit_public_project.sh` 退出码 0：`Issues: 0`、`Warnings: 3`。三条告警复核：绝对用户路径仅出现在本次未暂存的旧验证记录副本中；软链接均为 `node_modules` 依赖内部链接且不进入提交；嵌套仓库提示来自外层目录，不影响本仓库远端与工作树。
- `git diff --cached --check` 退出码 0（修正了一处 Markdown 行尾空格后通过）。
- 提交：`2303e0a71d7ecbae61521293ef46053ed02d6b1c`，信息 `feat: add Big Fat Fish and Little Whale sliders for v0.11.0`。
- `git push origin main` 退出码 0，输出 `6a8c016..2303e0a  main -> main`；`gh api repos/2768651338/dsh-effort-slider/branches/main --jq '.commit.sha'` 读回 `2303e0a71d7ecbae61521293ef46053ed02d6b1c`，与本地 HEAD 一致。
- 附注标签：`git tag -a v0.11.0 -m "Release v0.11.0: Big Fat Fish and Little Whale sliders" 2303e0a...`，标签对象 `2b66d0d3f110160b8745b237852e82efaebaf0e2`；`git push origin v0.11.0` 退出码 0，输出 `* [new tag] v0.11.0 -> v0.11.0`。
- 远端读回：`git ls-remote --tags origin v0.11.0 v0.11.0^{}` 返回 `2b66d0d3f110160b8745b237852e82efaebaf0e2 refs/tags/v0.11.0` 与 `2303e0a71d7ecbae61521293ef46053ed02d6b1c refs/tags/v0.11.0^{}`；`gh api repos/.../git/ref/tags/v0.11.0` 与 `git/tags/2b66d0d3...` 读回对象类型 `tag`、指向类型 `commit`、提交 `2303e0a...`。

## 4. GitHub Actions CI

- 工作流 `CI`，run `53262333640`（push `main`，head `2303e0a71d7ecbae61521293ef46053ed02d6b1c`，URL <https://github.com/2768651338/dsh-effort-slider/actions/runs/53262333640>）。
- `status=completed`、`conclusion=success`；三个矩阵任务均为 `success`：
  - `verify (0.3.0-rc.1, 0)`：databaseId `164943979723`
  - `verify (0.3.0-rc.3, 0)`：databaseId `164943980004`
  - `verify (0.4.0-rc.2, 0)`：databaseId `164943980012`
- `actions/jobs/164943980012` 读回各步骤：`pnpm install --frozen-lockfile`、`pnpm typecheck`、`pnpm test`、`pnpm build`、`lib/ artifacts must be fresh`、`Install browser for live DSH validation`、`Validate the installed plugin in real DSH`、`Save live DSH validation evidence` 均为 `success`。另外两个矩阵任务结论同为 `success`。

## 5. 本地 Windows 真实宿主 E2E（DSH 0.4.0-rc.2）

- 隔离运行时安装目录 `E:\dsh\Workspace\dsh-effort-slider-release-20270102\test-work\runtimes\0.4.0-rc.2`；`@deepseek-ai/dsh@0.4.0-rc.2` 与 `@deepseek-ai/dsh-llm-pi-ai@0.4.0-rc.2` 通过 npm 安装并在命令结束后退出运行。测试默认 `DSH_TEST_VERSION=0.4.0-rc.2`，使用隔离 `DSH_HOME`、`npm pack` 触发 `prepack` 重新构建的真实 tarball，经 DSH CLI `plugin --profile web add file:<tgz>` 安装到隔离 web profile；Playwright 使用 Windows Edge headless，未发送模型生成请求。
- 过程（三轮回退均如实记录，未跳过失败重跑）：
  1. 首次运行：隔离运行时 `npm install` 在 `spawnSync` 的 600 秒超时处返回 `ETIMEDOUT`，未进入插件安装或界面断言；超时后残留半安装状态。
  2. 第二次：在残留 node_modules 上直接补装后运行，`@deepseek-ai/dsh/lib/bin.js` 启动时因缺少 `which-command` 抛 `ERR_MODULE_NOT_FOUND`（退出码 1），未进入界面断言。
  3. 修复环境：核实绝对路径后整体移除该隔离运行时目录，清空后从热缓存重新执行 `npm install --prefix <runtime> --no-save --no-audit --no-fund @deepseek-ai/dsh@0.4.0-rc.2 @deepseek-ai/dsh-llm-pi-ai@0.4.0-rc.2`：退出码 0，耗时 741 秒，`added 666 packages`，复核 `which-command/index.js`、`execa/package.json`、`bin.js` 与 `dsh/package.json`（`0.4.0-rc.2`）均存在。安装日志含 `EBADENGINE` 警告：DSH 0.4.0-rc.2 声明需要 Node `^24.22.3 || >=26.13.1`，本机为 `v24.16.0`。
- 最终一次 `pnpm test:live`：退出码 0，日志 `... live3.log` 末尾 `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`；65 条 `ok:`、0 条 `FAIL:`；`latest.json` 实测 `dsh=0.4.0-rc.2`、`package=0.11.0`、`browserErrors=[]`、运行目录 `E:\dsh\Workspace\dsh-effort-slider-release-20270102\test-work\live-dsh\0.4.0-rc.2\run-Owdcf8`。
- 关键字段：`fishStyleReload=true`、`fishLongPressGrabbed=true`、`fishKeyboardHold=true`、`fishReducedMotion=true`、`whaleStyleReload=true`、`whalePointerDrag=true`、`whaleReducedMotion=true`；`fishPalette.lightMax` 标题 `Ultracode`、卡片 288×185、ratio `1.0000`；`whalePalette.lightMax` 标题 `Ultracode`、卡片 320×172.28125、ratio `1.0000`、`fillSheen` 为 `whale-sheen` 关键帧。真实宿主回归覆盖全部 17 种样式（含大肥鱼长按拎起/指针摆动/松手零写入、空格长按、减少动效首帧，小鲸鱼轨道拖动连续预览/松手单次提交/键盘/重置/深浅主题刷新持久化）、设置页、快捷键、档位记忆、供给诊断、窄屏与亮暗主题；未捕获浏览器异常为空。

## 6. npm 发布与读回

- 认证：系统默认 npm `11.13.0` 读取 `C:\Users\Administrator\.npmrc` 中旧 token 时 `npm whoami` 返回 `E401 Unauthorized`；未修改或覆盖用户 `.npmrc`。在 E 盘任务目录 `...\npm12` 安装官方 `npm@12.2.3`（npm 缓存指向任务目录），以 `--userconfig ...\npm12.npmrc --auth-type web` 发起网页登录，由账号持有人在浏览器完成授权；`npm@12.2.3 whoami` 读回 `txc2768651338`。凭据仅写入 E 盘临时 `npm12.npmrc`，未打印到日志或提交，随任务目录清理删除。
- 发布：`node ...\npm12\node_modules\npm\bin\npm-cli.js publish --userconfig ...\npm12.npmrc --registry https://registry.npmjs.org --ignore-scripts --access public`。发布时 npm 计算的 `shasum=eeaedc10d5148d42ec4df700e8a86ed67d8e588e`、`integrity=sha512-sRsmyjaneIDJ+xiFnCLkQqZYqOLUD2zPjPbQbFweLcZrhGH4txKzZqmZ/DRpkKIl2iGFbazYAIvahwN+KmJb7g==`、`package size 398.8 kB`、`total files 16` 与本地最终 tarball 一致；网页二次确认后命令输出 `Your package is being processed and may take a few minutes to become available.` 与 `+ @txc2768651338/dsh-effort-slider@0.11.0`，回到提示符。
- Registry 读回：发布后最初读回仍为旧 `latest=0.10.1`，随后 `https://registry.npmjs.org/@txc2768651338%2fdsh-effort-slider/latest` 返回 HTTP 200、`version=0.11.0`；完整 packument 的 `time["0.11.0"]=2027-01-02T06:56:49.422Z`（北京时间 14:56:49）、`dist-tags.latest=0.11.0`。`npm view` 读回 `version=0.11.0`、`dist.integrity=sha512-sRsmyjaneIDJ+xiFnCLkQqZYqOLUD2zPjPbQbFweLcZrhGH4txKzZqmZ/DRpkKIl2iGFbazYAIvahwN+KmJb7g==`、`dist.shasum=eeaedc10d5148d42ec4df700e8a86ed67d8e588e`、`dist.tarball=https://registry.npmjs.org/@txc2768651338/dsh-effort-slider/-/dsh-effort-slider-0.11.0.tgz`、`dist.fileCount=16`、`maintainers=["txc2768651338 <2768651338@qq.com>"]`。
- 官方 tarball 下载核验：HTTP 200，398,801 bytes，SHA-256 `9e60d26a5bcf9101e7c133e830b3d393bd291490f8f4eb87e9ca2cd161dd8eaf`，与本地 Release 资产逐字节一致；解包 16 个文件，`node --check lib/index.js` 与 `lib/client.js` 均退出码 0；包名/版本/入口/`engines.dsh` 正确，`lib/client.js` 含 `0.11.0` 与 7 处内联 WebP，中英文 README 含新样式与 `v0.11.0`。

## 7. GitHub Release 发布与资产核验

- 草稿：`gh release create v0.11.0 <tgz> <SHA256SUMS.txt> --target 2303e0a... --draft --notes-file ...` 退出码 0；草稿 id `507342466`，`isDraft=true`，标题 `v0.11.0 — 大肥鱼与小鲸鱼滑块 / Big Fat Fish and Little Whale sliders`。从草稿按标签重新下载两件资产到新目录并执行 `sha256sum -c SHA256SUMS.txt` 输出 `OK`。
- 发布前最终说明为 14,042 字符，含 `## 中文` 与 `## English`，覆盖版本摘要、新增功能、修复项、兼容性与升级命令、验证结果、已知限制与未验证范围。首次公开时本地 E2E 清装尚在进行，说明中如实标注未完成；本地 E2E 通过后以 `gh release edit v0.11.0 --notes-file ...` 更新为最终 14,926 字符并读回确认包含本地通过事实、不再含旧未完成表述，标签、资产与 `publishedAt` 均未变化。
- 公开：`gh release edit v0.11.0 --repo 2768651338/dsh-effort-slider --draft=false --latest` 退出码 0。
- 发布后读回：`tagName=v0.11.0`、`isDraft=false`、`isPrerelease=false`、`publishedAt=2027-01-02T07:09:52Z`、URL `https://github.com/2768651338/dsh-effort-slider/releases/tag/v0.11.0`；`gh release list` 中该条目带 `Latest` 标记。
- 资产（REST 数字 id 读回 `state=uploaded`）：
  - `txc2768651338-dsh-effort-slider-0.11.0.tgz`：id `988220114`，398,801 bytes，digest `sha256:9e60d26a5bcf9101e7c133e830b3d393bd291490f8f4eb87e9ca2cd161dd8eaf`。
  - `SHA256SUMS.txt`：id `988220116`，109 bytes，digest `sha256:689f3674185cfdbcce911d00b38912280aec4e46c1d32723d1866cf8cd7f9fc8`。
- 公开 URL 再次下载：两个 `https://github.com/2768651338/dsh-effort-slider/releases/download/v0.11.0/...` 均 HTTP 200（398,801 / 109 bytes），`sha256sum -c SHA256SUMS.txt` 输出 `txc2768651338-dsh-effort-slider-0.11.0.tgz: OK`。公开 API 读回正文含 `## 中文`、`## English` 与本地 E2E 通过记录，资产名/字节/digest 与上表一致。

## 8. 文档同步

- 发布前提交已同步 `README.md`、`docs/lang/README_EN.md` 与 DE/ES/JA/KO/PT/RU README 的 `v0.11.0` 徽章、安装命令、17 种样式与 `fish`/`whale` 功能、配置、快捷键、常见问题、结构、测试与素材许可说明；`THIRD_PARTY_NOTICES.md` 已记录新增素材来源与权利归属。
- 发布后文档提交把 `README.md` 与 `docs/lang/README_EN.md` 的版本段落更新为实际发布状态（GitHub `main`、tag `v0.11.0`、发布提交 `2303e0a`、GitHub Release Latest、npm `latest`、CI 三矩阵与本地 E2E 结果、未单独实测范围），并链接本记录；新增本文件。Release 说明引用的本记录路径在 `main` 上可访问。

## 9. 未验证范围与限制

- 本地真实宿主使用 Windows Edge headless（Playwright），CI 真实宿主使用 Ubuntu + headless Chromium；均未覆盖 Windows 原生宿主窗口交互、Electron 桌面应用 UI、macOS、Linux 桌面原生键盘桥、Firefox、Safari，以及实体手机/平板的真实触摸长按（代码含 `pointerType === 'touch'` 9px slop、`touch-action: none` 等处理，但未做设备级验证）。
- 本地隔离运行时安装出现 `EBADENGINE` 警告（DSH `0.4.0-rc.2` 声明 Node `^24.22.3 || >=26.13.1`，本机 `v24.16.0`）；在该环境下真实宿主 E2E 全量通过，CI 使用 Node 24 满足要求。
- 未实测正式 DSH `0.4.0`、`0.4.1-alpha.x`、`>=0.5.0` 预发布版本；`engines.dsh` 上界保持 `<0.4.1-0`。
- 测试不发送模型生成请求，只验证配置、模型目录、`reasoningEffort` 写入与界面行为，不验证真实模型推理结果。
- 素材权利：`fish` 静立贴纸、感叹与水印来自用户提供参考图，长按 16 帧动画来自网络流传的大肥鱼 GIF（无独立开源许可证）；`whale` 三张素材来自用户本轮参考图；均在 `THIRD_PARTY_NOTICES.md` 记录来源与“权利人异议即移除或替换”承诺，不改变原权利人归属。
- 本轮未改动本机正在使用的 DSH 桌面 profile 或其他已安装插件；发布以 GitHub、GitHub Release、npm registry 读回为准。

## 10. 清理记录

- 清理前核实任务目录绝对路径为 `E:\dsh\Workspace\dsh-effort-slider-release-20270102`（创建于 2027-01-02 14:41:10），内容仅为本轮任务的 `cache/`（npm 缓存、Node 编译缓存）、`tmp/`、`test-work/`（build-determinism 检出、隔离 DSH 运行时、隔离 profile、E2E 运行截图、pointer-trace、latest.json 等）、`npm12/`（临时 npm 12.2.3）、`npm12.npmrc`（临时登录凭据）、`release-assets/`（发布 tarball 与校验和）、`npm-official/`、`npm-verify*/`、`draft-readback/`、`public-assets-readback/`、发布说明草稿、各测试日志与审计日志。
- 终止与退出：`pty-1` 终端会话已关闭；所有后台任务（3 次 live E2E、npm login、npm publish、清装 npm 安装）均到达终态；检查 `Win32_Process` 命令行引用任务目录的进程仅剩宿主 `DeepSeek Harness.exe`（非本任务子进程，予以保留），无 node/npm/Edge 测试进程残留。
- 清理结果：`Remove-Item -Recurse -Force -LiteralPath` 删除整个任务目录后复核 `Test-Path` 为 `False`，`E:\dsh\Workspace` 下无 `dsh-effort-slider-release-20270102*` 残留；临时 npmrc 凭据随目录删除，未写入仓库或全局配置；未删除仓库源码、测试、构建产物、新增素材/截图、文档、依赖或用户原有文件。
- 残留披露：本轮首次以系统 npm 11 直接执行 `npm whoami`（尚未切换 npm 缓存到 E 盘）时，npm 在默认缓存目录写下一份错误日志 `C:\Users\Administrator\AppData\Local\npm-cache\_logs\2027-01-02T06_40_45_000Z-debug-0.log`（401 调试日志，不含有效凭据）；未修改 C 盘其它文件，该日志未删除，特此记录。
- 项目工作树中与本次发布无关的未跟踪项（`docs/promo/`、`docs/testing/` 下 8 份旧记录副本、`%SystemDrive%/`）保持原样未纳入提交、未删除。
