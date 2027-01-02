# 小鲸鱼滑块（whale）：实施与验证记录

日期：2026-12-31

需求：按用户提供的 1188×314 参考图新增一个滑块样式——左侧小鲸鱼与气泡、右侧蝴蝶结尾鳍与水滴，中间是带浪花与四角星光的亮蓝胶囊轨道。

## 1. 交付范围

| 范围 | 变更 |
| --- | --- |
| 样式注册 | `src/slider-style.ts` 在 `SLIDER_STYLES`、`SLIDER_STYLE_CYCLE_ORDER`、`SLIDER_STYLE_NAMES` 末尾追加 `whale`（中文名「小鲸鱼」、英文名 "Little Whale"），快捷键循环为 `… → origami → fish → whale → fire`，共 17 种。`src/index.ts` 的 Host `Config.sliderStyle` 增加 `z.const('whale')` 描述「小鲸鱼 / Little Whale」。 |
| 独立组件 | 新增 `src/client/effort/whale-slider.tsx` 与 `whale.module.css`：320px 宽、实测 172.28px 高、18px 圆角的无装饰边框海面卡片；不挂 WebGL、不依赖原生 range，使用完整 `role="slider"` 语义与自定义指针/键盘交互。 |
| 素材 | 新增 `assets/whale/whale-head.webp`（326×252，13,288 bytes）、`whale-tail.webp`（233×240，6,860 bytes，内槽透明以允许填充通到右端盖）、`whale-fill.webp`（769×71，3,412 bytes，裁到圆角端盖之前并镜像补足全轨道内宽）；构建时全部内联进 `lib/client.js`，运行期无额外请求。 |
| 几何与填充 | 舞台 `aspect-ratio: 1188 / 314`；填充位于轨道内槽，`left: 2.023%`、`top: 16.667%`、`height: 66.667%`、`width: calc(var(--whale-ratio, 0) * 97.218%)`；`--whale-ratio` 由 JS 直接写 DOM，拖动阶段关闭过渡、松手 200ms 回弹吸附；`background-size: cover` 让短填充从左侧揭示底图而不是横向拉伸；尾鳍素材内槽透明后，MAX 时填充可到达右端内缘。 |
| 交互 | 在轨道任意位置按下即跳到该进度并连续预览，拖动中只更新取整后的标题/标签/`aria-valuenow`，松手调用一次 `directory.select`；方向键、PageUp/PageDown、Home/End 按档位提交；重置、模型切换、档位记忆、写入失败回退与手势保持复用 `EffortPanel` 共享逻辑；拖动期间忽略键盘切档，指针取消、丢失捕获、窗口失焦、页面隐藏、禁用或目录切换都会清理拖动并回到实际生效档位。 |
| 动效与主题 | 鲸鱼静置 `whale-float` 4.2s（MAX 3s、悬停 2.7s），拖动时轻抬并放大 1.035；非 OFF 档 `whale-sheen` 4.8s 单向扫光（MAX 3.3s 并增强蓝色辉光）。浅色卡片为海蓝白渐变与 `#17324e` 深蓝文字，深色为 `#162b3e → #0a1828` 渐变与 `#e9f4ff` 海沫文字，标题字重 `600 → 560`；卡片无装饰性边框。`prefers-reduced-motion: reduce` 关闭浮动、扫光、全部过渡，保留静态浪花、星光、鲸鱼、尾鳍和状态反馈。 |
| 日志 | 成功提交 `console.info('[effort-slider] whale level committed', { level, index })`，重置成功 `console.info('[effort-slider] whale reset to default', { level })`，写入/重置异常 `console.warn`。 |
| 面板与设置 | `EffortPanel.tsx` 增加 `whale` 分支与双语提示；`metrics.ts` 新增 `WHALE_PANEL_W = 320`、`WHALE_PANEL_H = 172`，`client/index.ts` 的面板定位按该尺寸选择；设置页在 `fish` 后增加卡片与中英文说明，16→17 种文案更新，`settings.module.css` 增加 `.previewWhale` 迷你预览并复用内联鲸鱼/尾鳍素材。 |
| 文档与声明 | `README.md`、`docs/lang/README_EN.md` 同步总览、截图、功能表、配置/YAML、快捷键循环、17 种记忆、鲸鱼交互/主题/减少动效段落、权限、常见问题、结构、开发测试与许可；`README_{DE,ES,JA,KO,PT,RU}.md` 顶部追加 17 种与 `whale` 待翻译说明并指向中英文主版本；`THIRD_PARTY_NOTICES.md` 新增小鲸鱼三张素材来源与改动记录。 |
| 测试 | `test/host-apply.spec.mjs` 校验 `whale` schema 顺序与描述；`test/client.smoke.mjs` 更新 17 种循环/设置 radio/名称/保存与构建 CSS 断言，并新增小鲸鱼 jsdom 用例；`test/live-profile.spec.mjs` 增加真实宿主鲸鱼用例与 17 种 radio 检查；`test/build-determinism.mjs` 复制清单增加 `assets/whale`。 |

## 2. 交互与可访问性验收点

- 整条胶囊轨道为交互区域：按下即预览、拖动连续跟手无延迟、松手只提交一次；鼠标与触摸都走 Pointer Events + 指针捕获。
- 键盘：方向键 / PageUp / PageDown 逐档提交，Home/End 到两端；仅键盘操作显示 2px 焦点描边，真实指针点击不显示焦点环；拖动期间键盘切档被忽略以防串扰。
- 写入被拒：标题显示「写入失败」并带 `data-error`，乐观预览回到实际生效档位，后续成功交互清除该瞬时错误。
- 可访问语义：`role="slider"`、`aria-valuemin/max/now/valuetext`、`aria-label`、`aria-describedby` 指向拖动提示；空态（加载/失败/不支持）带重试按钮与 `role="alert"` / `role="status"`。
- 三张素材在组件与设置页预览中复用，构建产物内联；`client.smoke` 断言内联 WebP 总数不少于 7（4 张大肥鱼 + 3 张小鲸鱼）。

## 3. 验证环境

- 平台：Windows，工作目录 `D:\PersonalFile\TXC\Project\dsh-effort-slider`；未写入 C 盘临时文件（pnpm 仅输出既有证书路径警告）。
- 测试工作区、运行时、npm/Node 缓存、浏览器 profile、日志和截图全部位于 `E:\dsh\Workspace\whale-slider`，`TEMP/TMP/TMPDIR` 指向其 `tmp`。
- 真实宿主：`@deepseek-ai/dsh@0.4.0-rc.2` 安装到隔离目录 `E:\dsh\Workspace\whale-slider\live-work\runtimes\0.4.0-rc.2`，通过 `npm pack` 的真实 tarball 与 `dsh plugin --profile web add file:<tgz>` 安装到隔离 `DSH_HOME` 的 `web` profile；无模型生成请求；最终运行目录 `E:\dsh\Workspace\whale-slider\live-work\live-dsh\0.4.0-rc.2\run-tPSkap`（临时目录已清理，仅记录路径）。
- 浏览器：Playwright 使用本机 Edge headless，界面语言 `zh-CN`，视口 1280×900；最终 `browserErrors: []`。

## 4. 本地验证（最终代码）

| 检查 | 命令 | 结果 |
| --- | --- | --- |
| 类型检查 | `pnpm typecheck` | 退出码 0，0 diagnostics |
| 构建 | `pnpm build` | 成功；`lib/index.js` 21,134 bytes，`lib/client.js` 627,675 bytes，`lib/client.js.map` 142,525 bytes |
| 完整本地测试 | `pnpm test` | `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`；累计 775 条 `ok:`，0 条 `FAIL:` |

小鲸鱼 jsdom 用例通过项包括：独立卡片不挂 canvas/原生 range；鲸鱼、尾鳍、填充三张图均为 `data:image/webp;base64,` 内联；Medium 初始比例 0.5000 与 5 个 OFF→MAX 标签；指针按下/拖动连续预览且不写入，松手只提交 MAX 一次；`pointercancel` 回到已生效 MAX 不写入；`ArrowLeft` 提交 High；重置写 OFF 且填充宽度归零；写入抛错显示「写入失败」并回退、恢复后 `ArrowRight` 提交 Low 清除错误；窗口 `blur` 取消拖动回退且不写；构建 CSS 含 `whale-float` / `whale-sheen` / `whale-card-in` / 减少动效规则与暗色字重 560。

## 5. 真实 DSH 0.4.0-rc.2 宿主 E2E（最终）

最终日志 `E:\dsh\Workspace\whale-slider\live-final.log`（临时目录已清理）：`LIVE_FINAL_EXIT=0`，末尾 `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`；真实宿主共输出 65 条阶段 `ok:`，无断言失败，`browserErrors` 为空。

- 设置页真实 radio 数为 **17**；`whale` 单选可访问名匹配 `/小鲸鱼\|Little Whale/`，点击保存后隔离 profile 的 `ui-effort-slider.config.sliderStyle === 'whale'`，运行中客户端 `data-slider-style` 热生效。
- 初始面板（延续大鱼用例后的 Medium）：`style=whale`、`data-whale-panel`、独立卡片，无 canvas/range；标题 Medium、`--whale-ratio=0.5000`；三张素材均已内联；`fillSheen` 以 `whale-sheen` 结尾，`headAnimation` 以 `whale-float` 结尾；5 个标签；提示含「拖动小鲸鱼，让它向更高档位游动」；卡片 320×172.28125、18px 圆角、边框 0px；浅色渐变为 `linear-gradient(155deg, rgb(251, 253, 255)…)`，文字 `rgb(23, 50, 78)`，普通档标题 `rgb(44, 114, 196)`、字重 600。
- 真实指针点击轨道右端：profile 持久化 `max`，标题 `Ultracode`、`--whale-ratio=1.0000`、`data-max`、`active=true`、无键盘焦点环（`keyboardFocus=false`、`outlineStyle=none`）；最高档标题 `rgb(12, 125, 182)`；截图 `whale-light-max.png`（321×173，37,391 bytes，无焦点环）。随后 `End` 聚焦滑块，断言焦点环 `solid / 2px` 且 `aria-valuenow` 不变。
- 真实指针拖动：从轨道右端向 High 拖动，拖动中 `data-whale-state=dragging`、标题 High、比例 0.7500、提示激活，profile 仍为 max（未提前写入）；松手后 profile 变为 high，回 idle 并吸附 0.7500。
- 键盘 `ArrowLeft×2` 依次持久化 medium → low，随后 `Home` 持久化 off；`ratio=0.0000`、`data-active` 缺省、填充宽度 `<0.5px`。`End` 到 max 后点击重置按钮，profile 回到 `off`、填充再次归零。
- 减少动态效果：`emulateMedia({ reducedMotion: 'reduce' })` + `End` 到 max 后，`fillSheen=none`、`headAnimation=none`、`fillTransition=0s`、标题仍为 Ultracode、静态内联填充仍在且 `active=true`。
- 深色主题：背景渐变含 `rgb(22, 43, 62)`，文字 `rgb(233, 244, 255)`，Medium 标题 `rgb(126, 203, 255)`、字重 560；为准备无焦点截图，切到深色后 `ArrowLeft×2` 到 Medium，再用真实指针点击 Medium 清除焦点环（`keyboardFocus=false`），截图 `whale-dark-medium.png`（321×173，37,822 bytes，无焦点环）。
- 完整 `page.reload` 后重新打开：`style=whale`、深色主题、Medium、`--whale-ratio=0.5000`、idle 全部保持（`reloaded` 实测 `style=whale, isDark=true, title=Medium, ratio=0.5000`）。
- 既有全部回归继续通过：其余 16 种样式（Fire/Claude/ripple/Codex/大肥鱼/10 款紧凑样式/native）、设置页、五个快捷键、记忆、诊断、窄屏与亮暗主题检查；`latest.json` 已写入 `whalePalette` 与 `whaleStyleReload/whalePointerDrag/whaleReducedMotion` 摘要。

### 交付截图

- `assets/screenshots/slider-whale.png`：真实宿主浅色主题 MAX，无焦点环，321×173，37,391 bytes。
- `assets/screenshots/slider-whale-dark.png`：真实宿主深色主题 Medium，无焦点环，321×173，37,822 bytes。
- 其余过程截图（medium、dragging、keyboard-focus、reduced-max）仅保留在临时运行目录用于验收，已随任务目录一并清理。

## 6. 实施中发现并修复的问题

1. **填充定位基准错误**：首版按舞台百分比给 `.fill` 设 `top/left/width/height`，但 `.fill` 是 `.track` 的子元素，浏览器按轨道尺寸计算导致 OFF 时仍出现 6px 高的残片、比例错位。改为按轨道内槽换算的百分比（`left: 2.023%`、`top: 16.667%`、`height: 66.667%`、宽度系数 `97.218%`），并用独立 Edge 预览与真实宿主尺寸复核（300×79.28 舞台、填充高度 18.17px，卡片 320×172.28）。
2. **满档时镜像底图出现深色端盖缝**：初版填充素材裁到参考图 x=735（包含原图填充胶囊的圆角端盖与暗底），镜像后在最右档出现两段胶囊与深色竖缝，且 `background-size: 100% 100%` 会把图案随宽度压扁。改为只裁无端盖的 x=336–700 区域再镜像补足 769px，并改 `background-size: cover` 从左侧揭示；满档填充恢复为连续浪花与星光。
3. **尾鳍素材遮挡动态填充**：初版尾鳍素材包含原图右端盖的深色内槽，MAX 时填充会被末端 94px 原生像素的暗槽挡住。通过颜色键把内槽（`x≤1048,y163–241` 的深藏青像素）设为透明，保留蝴蝶结、尾鳍、水滴和蓝色外环；CSS 胶囊壳与外环按 `y=148–256` 的原图比例对齐，接缝不可见，MAX 填充可直达内缘。
4. **拖动期键盘串扰与截图焦点环**：补充拖动状态下忽略键盘切档的保护；真实 E2E 改用轨道右端指针点击产生 MAX 主截图、用指针点击 Medium 清除深色截图焦点环，同时单独保留键盘焦点环断言，避免 README 主图出现仅键盘才有的蓝色描边。

## 7. 已知限制与未验证范围

- 本轮真实宿主只实测了 Windows 上的 DSH `0.4.0-rc.2`；仓库 CI 矩阵中的 `0.3.0-rc.1`、`0.3.0-rc.3` 未在本轮重新启动实机验证，按现有兼容范围 `>=0.3.0-rc.1 <0.4.1-0` 理论兼容。
- 验收不发送模型生成请求，因此只验证配置、模型目录、`reasoningEffort` 写入与 UI 行为，不验证真实模型推理结果。
- 小鲸鱼三张素材均由用户参考图处理得到，原插画作者、发布页与许可证未随图提供；`THIRD_PARTY_NOTICES.md` 已记录来源、改动与权利人异议替换承诺。
- 版本号保持 `0.10.1`，未提交 Git、未发布 npm / GitHub Release；这是与既有未提交大鱼改动并行的工作树变更。
- 小鲸鱼样式不复用通用面板的 `?` 排查提示，诊断信息请查看设置页「诊断摘要」；其他语言 README 本轮仅追加待同步说明，完整内容以中文主版本与英文版为准。

## 8. 清理记录

- 清理前核实任务临时目录绝对路径为 `E:\dsh\Workspace\whale-slider`，其中仅包含本轮任务的 `assets-out/`、`work/`、`preview/`、`cache/`、`tmp/`、`test-work/`、`live-work/` 与日志、区域放大图；`preview/node_modules` 是唯一指向项目 `node_modules` 的目录联接。
- 先用 `cmd /c rmdir` 仅移除该目录联接，复核联接不存在且项目 `node_modules/playwright` 仍存在；确认无命令行包含 `whale-slider` 或 `dsh-effort-slider` 的残留 Node 进程后，删除整个 `E:\dsh\Workspace\whale-slider`。
- 清理后复核：`Test-Path E:\dsh\Workspace\whale-slider` 为 `False`；项目 `.dsh-tmp` 为空；未删除任何源码、测试、`assets/whale`、`assets/screenshots/slider-whale*.png`、文档、依赖、用户原有文件或既有大肥鱼产物。
- 本轮截图目录 `assets/screenshots/slider-whale.png`、`slider-whale-dark.png` 为本任务交付物，按项目要求保留；测试临时证据（预览页、运行目录、profile、tarball、日志、过程截图）均已随临时目录清理，结论与必要数字已完整记录于本文档。

## 9. 桌面 profile 同步补充（2026-12-31 22:36）

- 用户反馈「没看到」后核查：当前运行桌面 profile `E:\dsh\profiles\desktop` 中安装的 `@txc2768651338/dsh-effort-slider` 仍是 17:29 的旧构建（含 `fish`，不含 `whale`），且 profile 选中样式为 `fish`。
- 已将最终 `lib/client.js`、`lib/client.js.map`、`lib/index.js` 同步到该 profile 的插件目录，三份文件 SHA-256 均与仓库最终产物一致；随后通过 `plugin_manager set_plugin` 重载 `include:ui-effort-slider`，返回 `application: "applied"`。
- 重载后实时宿主校验：运行版本 `0.4.0-rc.2`，Host Config 的 `sliderStyle` 枚举已包含 `whale`（描述「小鲸鱼 / Little Whale」），`packageDir` 指向桌面 profile 插件目录；客户端 `settings.section` 槽位的 `effort-slider` 注册为 active。
- 桌面界面实点验收：刷新后设置 →「滑块样式」末尾出现「小鲸鱼」卡片；选择后无报错，`cordis.patch.yml` 中 `ui-effort-slider.config.sliderStyle` 已变为 `whale`；模型菜单 →「推理等级」实际显示小鲸鱼滑块（左侧鲸鱼气泡、右侧蝴蝶结尾鳍与水滴、蓝色浪花星光填充），面板保持打开。
- 同步前备份的旧 `lib` 与 profile 配置副本已完成回滚用途后删除（`E:\dsh\Workspace\whale-profile-sync-20261231` 不存在），未改动其他插件或设置。
