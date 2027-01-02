# 大肥鱼专属滑块（fish）：实施与验证记录

- 日期：2026-12-31（Asia/Shanghai）
- 项目：`D:\PersonalFile\TXC\Project\dsh-effort-slider`（`@txc2768651338/dsh-effort-slider@0.10.1`，本轮未升版本号、未提交 Git、未发布）
- 需求：在设置页新增「大肥鱼」专属滑块样式（`fish`）：把原来的圆形滑块换成大肥鱼角色圆钮；长按这个圆钮时播放“被抓住”的动画；除用户给的角色图外，其余素材上网找现成的。
- 当前有效版本：见 **§9（2026-12-31 参考图贴纸改版）**；§1–§8 保留为初版、抓取动画、轨道扫光与水珠刻度的历史阶段记录，其中 48px 圆钮、256×256 头像、三级水珠刻度与两张 WebP 素材等描述已被 §9 替代。

## 1. 实现摘要

| 区域 | 改动 |
| --- | --- |
| 样式注册 | `src/slider-style.ts` 的 `SLIDER_STYLES`、`SLIDER_STYLE_CYCLE_ORDER` 在 `origami` 之后追加 `fish`，`SLIDER_STYLE_NAMES` 增加 `{ zh: '大肥鱼', en: 'Big Fat Fish' }`；文字循环顺序为 `… → origami → fish → fire`，共 16 种。`src/index.ts` 的 `Config.sliderStyle` union 增加 `z.const('fish')`（`大肥鱼 / Big Fat Fish`）。`package.json` 描述补充 Big Fat Fish（版本/包名/engines 未变）。 |
| 设置页 | `src/client/settings/EffortStyleSettings.tsx` 的 `OPTIONS` 在 `origami` 后增加 `fish` 卡片（中文详情「深海碧波轨道 · 大肥鱼圆钮跟手拖动，长按把它拎起来」/ 英文同义）；快捷键区 15→16 种文案；成功保存样式时增加 `console.info('[effort-slider] slider style selected: <style>')` 便于回溯。`settings.module.css` 增加 `.previewFish` 迷你海面 + 蓝发角色头像预览。 |
| 滑块组件 | 新增 `src/client/effort/fish-slider.tsx`（独立自定义 `role="slider"`，不复用原生 range）：48px 大肥鱼透明圆钮坐在 30px 海槽轨道上；`--fish-ratio` 单一连续值同时驱动圆钮位移与填充宽度，直接写 DOM、拖拽阶段禁用过渡（跟手无滞后）；仅在取整档位变化时更新标题/刻度，松手提交一次 `directory.select`；点击轨道空白 Jumps 到该位置并开始拖动；点按鱼钮不提交。 |
| 长按“被抓住” | 按住鱼钮 420ms（`FISH_HOLD_MS`，圆钮外 `pathLength=100` 线性进度环、鱼身轻压下压、底部提示变为「被拎起来啦 · 松手放回原位」），或聚焦滑块按住空格 / Enter。进入 `grabbed` 状态后鱼钮气泡与静立鱼淡出，原位弹出 80px 圆角贴纸，播放 16 帧、1.6s 循环的真实大肥鱼被手捧并戳肚皮动画（`steps(16)` 逐帧播放，每次重新长按从头开始）。按住时贴纸钟摆轻摆，指针左右移动 1:1 带动贴纸平移 ±12px 与倾斜 ±16°（直接写 `--grab-x` / `--grab-tilt`）；松手仅播放 520ms 回弹落地动画（`fish-land`），**不提交、不写入 `reasoningEffort`**。 |
| 键盘 / 无障碍 | 方向键、Home、End、PageUp/PageDown 按档位提交；空格 / Enter 按住进入 grabbed（忽略 keydown repeat），keyup 放下；Escape 放下大肥鱼；第一次 Esc 只放下、第二次才收起面板（见 §4 修复记录）。`role="slider"`、`aria-valuemin/max/now/valuetext`、`aria-describedby` 指向提示；隐藏 `role="status"` 实时播报「大肥鱼被拎起来了 / 大肥鱼回到原位」。仅键盘交互显示 2px 焦点描边（`data-keyboard-focus`），鼠标点按不显示。 |
| 兜底与日志 | `pointercancel`、丢失指针捕获、窗口 `blur`、`visibilitychange` 隐藏、`disabled` 变 true、`contextKey`/模型目录切换都会清空长按计时与拎起状态并回到实际生效档位；写入失败标题显示「写入失败」并回退乐观预览；重置与「上次：<档位>」沿用共享逻辑；每次拎起/放下输出 `console.info('[effort-slider] fish knob grabbed via pointer|keyboard', { level, holdMs })` 与 `console.info('[effort-slider] fish knob released', { level, heldMs })`。 |
| 主题与减少动效 | `src/client/effort/fish.module.css`：288px 宽、约 173px 高、18px 圆角卡片；浅色海面蓝白渐变 + `#16324d` 深蓝文字，深色深海渐变 + `#e9f4ff` 浅海沫文字；标题字重 `600 → 560`（暗色减 40）；水面柔光 + 单向流光扫过（`fish-sheen`）、圆润水珠刻度、进度环、指针摆动、贴纸逐帧、回弹落地；`prefers-reduced-motion: reduce` 下全部装饰动画/过渡关闭，贴纸停在首帧并保留 grabbed 姿态、提示与读屏反馈，长按进度环保留静态分段。§8 追改后轨道不再使用重复扇形浪花/气泡点，改为玻璃渐变 + 斜向柔光扫过 + 空心/半透/高亮三级水珠刻度。 |
| 面板集成 | `EffortPanel.tsx` 与 Codex 共用 `compactLevels / compactAppliedIndex / compactResetIndex / compactContext / compactEmpty / compactCommit / compactReset / compactGestureStart/End` 计算，`fish` 分支传 `FishSlider` 与双语 `holdHint/holdActive/grabbed/released`。`metrics.ts` 新增 `FISH_PANEL_W = 288`、`FISH_PANEL_H = 176`；`src/client/index.ts` 的 `placePanelAt` 对 fish 使用该宽高。 |
| 构建内联 | `tsdown.config.ts` 的 CSS 插件扩展为同时处理 `*.webp?inline` / `*.png?inline` 图片：构建时读文件为 base64 data URL 虚拟模块并 `addWatchFile`；`src/client/css-modules.d.ts` 增加声明。两张 WebP 均内联进 `lib/client.js`，`package.json.files` 无需增加 `assets/`，运行期无网络请求。`test/build-determinism.mjs` 复制清单加入 `assets/fish`。 |
| 文档 | `README.md`、`docs/lang/README_EN.md` 同步模式列表（16 种）、功能表、截图（新增 `assets/screenshots/slider-fish*.png`，来自真实宿主）、配置说明/YAML 示例、快捷键循环、诊断摘要/记忆 16 种、大肥鱼三段落说明、权限、结构、开发测试、FAQ、许可素材声明；`docs/lang/README_{DE,ES,JA,KO,PT,RU}.md` 追加 2026-12-31 待同步说明并指向中英文主版本；`THIRD_PARTY_NOTICES.md` 新增「Big Fat Fish slider artwork / 大肥鱼滑块素材」章节记录来源、改动与权利归属。 |

## 2. 素材来源（非自绘）

用户在本轮明确指出“你自己绘制的太丑陋了，要去网上找”。最初自绘的手掌 SVG、漫画气泡、汗滴、落地烟尘已全部删除，只保留 CSS 功能/动效（进度环、轨道水面流光、按压/摆动/回弹变换）与以下两张现成位图：

| 素材 | 来源 | 处理 | 用途 |
| --- | --- | --- | --- |
| `assets/fish/fish-idle.webp`（22,080 bytes，256×256） | 用户提供的透明底角色图副本 `assets/fish/char-source.webp`（910×941 RGBA WebP，59,074 bytes；alpha bbox 21,13–891,917） | 按 alpha 裁切、补 3.5% 正方形留白、Lanczos 缩到 256×256、WebP q92 | 48px 圆钮静立大肥鱼（合并到 48px 气泡内） |
| `assets/fish/fish-grabbed-strip.webp`（99,204 bytes，2560×160） | 网络流传的大肥鱼 GIF 表情：320×320、33 帧、白色背景；经 MFuns 文章《蓝色大肥鱼～》`https://www.mfuns.net/article/123088`（2026-12-31 访问）页面内 CDN `https://cdn2.mfuns.net/static/3c773cef364a7b9f3f0ea39740662a97e160b25ac65714fbccf1cef12cc936c7.gif` 下载；文章鸣谢 `@薄暮暝HakuboME` / `@薄暮絵儚HakuboEMO` 提供其 80% 图片，该单图具体画师未标明；同一表情包亦被求表情网（`qiubiaoqing.com`）多个「大肥鱼」专辑收录 | 每 2 帧取 1 帧（索引 0,2,…,30 共 16 帧）、白底展平、缩到 160×160、横向拼接为 16 帧横条 WebP q84（内联后 CSS 以 `background-size:1280px 80px` 在 80px 贴纸上以 2x 精度显示） | 长按 grabbed 状态贴纸动画（画面自带手捧、戳肚皮与「用户坏~!/不要啦~!」手写字） |

两张图均无独立开源许可证文本，按用户明确要求作为个人滑块样式素材内联使用，**不改变原权利人归属**，已在 `THIRD_PARTY_NOTICES.md`、中英文 README 许可段记录来源与“权利人异议即替换”说明。求表情网静态表情（850×850 JPEG，如“摸摸大肥鱼的脑袋”等）只作检索与风格确认，未打包进仓库。

## 3. 验证环境与命令

| 项 | 值 |
| --- | --- |
| 系统 / Node / pnpm | Windows；Node v24.16.0；pnpm 10.34.5 |
| Python / Pillow（仅素材处理） | `E:\dsh\dsh-runtimes\dsh-primary-runtime\dependencies\python\python.exe`；Pillow 12.3.0 |
| 浏览器（独立预览 & 真实宿主 E2E） | 本机 Microsoft Edge（Playwright `channel: 'msedge'`，headless）；预览脚本另开 Chromium DevTools 协议同款 Edge |
| 临时目录 | `TEMP/TMP/TMPDIR = E:\dsh\Workspace\dsh-effort-slider-fish\tmp`；`npm_config_cache`、`NODE_COMPILE_CACHE` 在任务目录 `cache/`；`DSH_TEST_WORKSPACE` 分别指向任务目录的 `test-work`（本地）与 `live-work`（E2E） |
| 无 C 盘写入 | 全部临时产物、npm 缓存、浏览器 profile、下载物与测试运行时都在 E 盘任务目录；未向 C 盘写入新文件（仅进程读取系统已有字体/证书告警） |

### 3.1 本地自动化（最终一次，仓库当前产物）

| 命令 | 退出码 | 结果 |
| --- | --- | --- |
| `pnpm typecheck` | 0 | `tsc --noEmit -p tsconfig.json` 无错误 |
| `pnpm build`（§8 追改后最终产物） | 0 | `lib/index.js` 21.07 kB；`lib/client.js` 553.36 kB（gzip 217.34 kB）；`lib/client.js.map` 130.21 kB |
| `pnpm test`（§8 追改后） | 0 | `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`（两个不同绝对路径检出各构建一次，三份产物逐字节一致，`assets/fish` 已随 `src` 一同复制）、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`（日志共 752 条 ok，其中大肥鱼测试块新增 34 条断言；含刻度 `data-tick` 的 passed/current/future 判定与新 `fish-sheen` 关键帧、旧 `fish-flow`/`fish-bubbles` 已移除断言） |

`test/host-apply.spec.mjs` 更新：`Config.sliderStyle` 精确列表追加 `fish`，并校验描述为 `大肥鱼 / Big Fat Fish`。

`test/client.smoke.mjs` 更新与新增：
- 原有 15 种断言改为 16 种：快捷键 `style-next` 连续 16 次遍历全部样式回到起点且顺序含 `origami → fish → fire`、设置页 radio 列表/样式名列表/逐一点选保存增加 `fish`、「大肥鱼」。
- 新增大肥鱼 jsdom 用例块（§8 追改后 34 条）：挂载为独立卡片（无 canvas / 原生 range）；圆钮 `<img src^="data:image/webp;base64,">`、贴纸条 style 内联 data URL；`role="slider"` 值域/`aria-valuetext`/`aria-describedby`；初始 `--fish-ratio=0.5000`、刻度 `data-tick` 为 `passed,passed,current,future,future`；按鱼钮进入 pressing 且有提示 active 无写入；快速点按无提交；按 150ms 仍 pressing、约 480ms 进入 grabbed 且状态/提示/读屏/零写入；grabbed 中指针移动产生 `--grab-x=12.0px`、`--grab-tilt=16.0deg`（钳制）且不写；松手进入 dropping 且回退 tilt 为 0 且值不变；600ms 后回 idle；在鱼钮上拖动超过阈值转 dragging、连续 `--fish-ratio=1.0000`、松手提交 `max` 一次；点击轨道空白拖动并 `pointercancel` 回弹不写；方向键 `ArrowLeft` 提交 `high` 且 ratio 0.7500；空格 keydown 进入 grabbed、重复 keydown 不重启不提交、keyup 回弹不改值；Enter 进入 grabbed、Escape 取消不写、keyup 后回 idle；重置按钮写声明默认 `off` 且 ratio 0.0000；覆盖 `directory.select` 抛错后 `End` 显示「写入失败」并回退 applied Off，恢复后 `ArrowRight` 提交 low 清除错误；按住鱼钮时触发 window `blur` 清掉计时器、420ms 后仍 idle 不写；阈值前移动超过 slop 转 dragging 而非 grabbed，松手提交 high。
- 构建后 CSS 断言：`fish.module.css` 注入存在，含 `fish-grab-play`、`fish-hold-fill`、`fish-dangle`、`fish-land` 关键帧与 `prefers-reduced-motion:reduce` + `animation:none!important`；浅/深色 `--fish-surface`、`--fish-title-weight:600/560`、`background-size:1280px 80px`、`steps(16,end)`；`lib/client.js` 至少 2 处 `data:image/webp;base64,`。

### 3.2 独立预览（构建前视觉/交互迭代）

在 `.dsh-tmp/fish-preview/` 用仓库 tsdown + lightningcss 搭临时预览页（不进仓库产物，结束后清理），Playwright 在真实 Edge 中实测并截图检查：
- 亮/暗主题静立 Medium/Ultracode；按下 170ms 时进度环约 65% 弧长；长按后真实贴纸出场；指针左移 11px 后贴纸倾斜；松手 dropping；拖到最右；键盘 focus（2px 描边）与空格拎起；`prefers-reduced-motion` grabbed 静态首帧；disabled 态变灰。
- 根据预览结果修正：鼠标点按不应出现 `:focus-visible` 蓝框 → 引入 `data-keyboard-focus` 模态状态；贴纸遮挡标签/提示 → 滑块上边距 20→26px、提示上边距 1→6px，卡片实测 288×173 → `FISH_PANEL_H` 168→176；改用线上贴纸后删除自绘 `.hand/.shout/.sweat/.landPuff`。

## 4. 真实 DSH 宿主 E2E

- 环境：`DSH_TEST_VERSION` 默认 `0.4.0-rc.2`；运行时安装到 `E:\dsh\Workspace\dsh-effort-slider-fish\live-work\runtimes\0.4.0-rc.2`；`npm pack` 真实重新构建并打 tarball，经 DSH CLI `plugin add file:<tgz>` 装入隔离 web profile；Edge headless `zh-CN` 1280×900；未发送模型生成请求；无未捕获浏览器异常（`browserErrors: []`）。
- 首次运行日志（过程失败均如实保留在记录中，最终运行：`live-work/live-dsh/0.4.0-rc.2/run-ugfIQm`，`latest.json` 中 `dsh: 0.4.0-rc.2, package: 0.10.1, browserErrors: []`）：
  `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`，退出码 0。
- 真实宿主新增大肥鱼覆盖（均通过）：
  - 设置页 radio 数量 16；`fish` 单选可访问名匹配 `/大肥鱼|Big Fat Fish/`；点击保存 → 隔离 profile `ui-effort-slider.config.sliderStyle === 'fish'` → 客户端 `data-slider-style` 热生效。
  - 初始 MAX：`data-fish-panel` + 独立卡片；无 canvas / 原生 range；title `Ultracode`；`--fish-ratio=1.0000`；img src 以 `data:image/webp;base64,` 开头；贴纸条 `backgroundSize: 1280px 80px`；卡片 288×173；18px 圆角；浅色渐变背景 + 文本 `rgb(22,50,77)`；MAX 标题 `rgb(14,127,158)`；字重 600；提示含「长按大肥鱼，把它拎起来」；截图 `fish-light-max.png`。
  - 键盘 `ArrowLeft×2` → profile high → medium，标题 Medium、`isMax=false`、ratio 移动、标题蓝 `rgb(44,114,196)`、截图 `fish-light-medium.png`。
  - 鼠标长按：down → `data-fish-state="pressing"`（hint active、ratio/aria-valuenow 不变、popOpacity 0、profile 仍 medium）→ >420ms 满足 grabbed（`data-fish-state="grabbed"`、读屏「大肥鱼被拎起来了」、提示「被拎起来啦 · 松手放回原位」、标题仍 Medium、valueNow/ratio 不变、popOpacity 1、`animationName` 以 `fish-grab-play` 结尾、profile 仍 medium）；190ms 后采样 `backgroundPosition` 与首次不同 → 16 帧贴纸在真实宿主推进；指针左移 20px → `--grab-x=-12.0px`、`--grab-tilt=-16.0deg`、值不变；松手 → `dropping` → 约 520ms 后 `idle`，回 Medium、tilt 归零、profile 仍 medium，**全过程 0 次写入**；截图 `fish-light-grabbed.png` 等。
  - 从鱼钮真实拖到最右：`pressing` 超过 6px slop 转 `dragging`，`--fish-ratio=1.0000`、标题 Ultracode、`isMax=true`、`aria-valuetext=Ultracode`，拖动中 profile 仍 medium；松手后 profile max、回 idle。
  - 键盘：`ArrowLeft` → high；滑块 `data-keyboard-focus` 存在、计算 `outlineStyle='solid'`、`outlineWidth='2px'`；按住 `Space` 进入 grabbed、tilt 0px、`fish-grab-play` 动画、值仍 high；keyup 后回 idle、profile 仍 high。
  - 重置按钮 → profile off，标题 OFF，ratio 0.0000。
  - `prefers-reduced-motion: reduce` + `End`（max）→ 长按 grabbed：`animationName='none'`、`backgroundPosition='0px 0px'`（首帧）、轨道填充 `transitionDuration='0s'`、popOpacity 1、标题 Ultracode、valueNow 不变；截图 `fish-reduced-grabbed.png`；松手回 idle。
  - 深色主题：深海渐变背景含 `rgb(21,41,59)`、文本 `rgb(233,244,255)`、Medium 标题 `rgb(126,203,255)`、字重 560；鼠标长按 grabbed 正常显示贴纸且 profile 保持 medium；截图 `fish-dark-medium.png`、`fish-dark-grabbed.png`。
  - 完整 `page.reload` 后重新打开：style fish、深色主题、Medium 选中态与 ratio 一致、idle 持久化；恢复浅色后继续原有 10 款紧凑样式、native、fire 全套回归并全部通过。
- 真实宿主中的过程失败与修复（最终运行之前）：
  1. **Escape 被全局处理器抢先关面板**：首版 `FishSlider` 在 target 阶段处理 Escape 放鱼，但 `src/client/index.ts` 的 document 捕获阶段 `keydown` 先 `hidePanel(true)`，jsdom 冒烟捕获到 `data-fish-state` 仍 grabbed 且节点已脱离。修复：捕获处理器在 `host.querySelector('[data-fish-state="grabbed"]') !== null` 时直接返回（不关闭、不阻断），让 FishSlider 的首个 Escape 只放下大肥鱼并 `stopPropagation`，第二次才关面板；冒烟与真实宿主均通过。
  2. **构建确定性测试缺图片输入**：`build-determinism.mjs` 只复制 `src/package.json/tsconfig/tsdown.config.ts`，图片插件读取临时检出 `assets/fish/*.webp` ENOENT。修复：复制清单加入 `assets/fish`，两检出产物逐字节一致通过。
  3. **首次真实 E2E 的 prepack 写锁**：`npm pack` 触发 `prepack → pnpm build` 时 `lib/client.js` 写入报 Windows os error 1224（用户映射区域文件上无法执行操作），其余 ld 构建已成功；随后单独执行 `pnpm build` 立即成功，重跑 E2E 通过打包步骤。非绕过：未改 prepack 校验、未跳过构建。
  4. **E2E 断言自身 three 次修正**（产品逻辑无改动）：`imgSrcPrefix` 截取 22 字符漏掉末尾逗号 → 改 23；Chromium 下 `pop.querySelector('span span')` 命中内层 `popSwing` 导致 `backgroundSize='auto'` → 组件 `grabPop` 增加 `data-effort-fish-strip="true"`，E2E/冒烟统一精准选择；`panel.locator('[data-fish-panel="true"] [role="slider"]')` 因两属性同节点无法匹配 → 改 `panel.locator('[role="slider"]')`。
  5. **E2E 读取 opacity 过早**：`waitForFunction(data-fish-state==='grabbed')` 在 110ms 透明度过渡完成前 resolve，`popOpacity` 读到中间值；E2E 在 grabbed 后等待 240ms（键盘 180ms、减少动效 80ms）再采样，三处 grabbed 断言与贴纸帧推进全部通过。
  6. **预览阶段视觉修正**：焦点框在鼠标按下时出现 → `data-keyboard-focus` + `onPointerDown` 标记 `pointerFocusRef`；贴纸遮挡标签/提示 → 上边距 26px / hint 6px；`FISH_PANEL_H` 168→176。

## 5. 未验证范围与限制

- 未在实体手机/平板上用真实触摸测试长按（真实宿主 E2E 为 Windows Edge 桌面鼠标 + 键盘）；代码包含 `pointerType==='touch'` 9px slop、`touch-action:none`、`-webkit-touch-callout:none`、`onContextMenu` 阻止，但未做设备级验证。
- 本轮只跑了 DSH `0.4.0-rc.2` 真实宿主；未重跑 0.3.0-rc.1 / 0.3.0-rc.3 矩阵，也未测 Firefox / Safari / macOS / Linux 原生键盘桥。
- 在线抓取的大肥鱼 GIF 所在页面未声明开源许可证（详见 THIRD_PARTY_NOTICES.md）；若权利人异议需替换素材会改变 `fish-grabbed-strip.webp` 与内联大小。
- 版本保持 `0.10.1`，未升版本号、未提交 Git、未推送、未发布 npm / GitHub Release。
- 未实际在“本机正在运行的 DSH NEXT 桌面进程”里点开大肥鱼手动体验；本机桌面 profile 仅做文件同步（见 §6），运行中的桌面进程需用户完全退出并重开/刷新后加载新产物。

## 6. 本机桌面 profile 同步

- 目标：`E:\dsh\profiles\desktop\node_modules\@txc2768651338\dsh-effort-slider`。
- 同步文件：`lib/client.js`、`lib/client.js.map`、`lib/index.js`、`README.md`、`docs/lang/README_*.md`、`THIRD_PARTY_NOTICES.md`、`package.json`（仅描述字段变更，版本/包名不变）、`assets/screenshots/slider-fish*.png`、`docs/testing/big-fat-fish-slider-20261231.md`；随后以 `cmp` 核对每个文件与仓库对应文件字节一致。
- 结果：上述文件全部 `cmp` 一致（第 1 次批量 `cp` 时 `lib/client.js` / `client.js.map` / `index.js` 因旧文件仍与 pnpm store 硬链接且被占用而未更新，`cmp` 发现 `DIFF`；改为先移除 profile 内的旧文件再复制、打破硬链接后，`lib/` 三份文件与文档/截图全部 `cmp` 一致，profile 内 `lib/*` 现为独立 inode）。§8 追改后再次同步 `lib/` 三件套、`README.md`、`docs/lang/README_EN.md`、`assets/screenshots/slider-fish*.png` 与本验证记录，并逐文件 `cmp` 核对一致；同步时未改动仓库源码或版本号。
- 生效方式：完全退出并重开 DSH NEXT（或按 `Ctrl+F5` 刷新）后，在设置 → 滑块样式选择「大肥鱼」，或按默认 `Ctrl+Alt+.` 循环切换至最后一项 `fish`。

## 7. 测试产物清理

- 清理前核实：`E:\dsh\Workspace\dsh-effort-slider-fish` 下仅有本轮任务的 `cache/`（npm 缓存、Node 编译缓存）、`tmp/`（进程临时目录）、`work/`（素材处理脚本、下载的大肥鱼 GIF、抽帧预览图、截图草稿、测试日志）、`test-work/`（本地测试工作区）、`live-work/`（隔离 DSH 运行时、真实 E2E 的 profile、浏览器 profile、tarball、运行截图、latest.json、server.log）；`D:\PersonalFile\TXC\Project\dsh-effort-slider\.dsh-tmp\fish-preview/` 是临时预览页工程（tsdown 预览配置、HTML、CSS、打包产物）。
- 已删除以上两个目录并立即复核：`test ! -e` 均通过（输出 `TASK_DIR_CLEAN`、`PREVIEW_DIR_CLEAN`），`E:\dsh\Workspace` 下不再存在 `dsh-effort-slider-fish`，项目 `.dsh-tmp/` 为空。
- 清理范围仅限本轮任务临时产物；未删除仓库源码、测试、构建产物、`assets/fish`、`assets/screenshots/slider-fish*.png`、文档或本机 profile 的安装文件；未触碰 `docs/promo/` 或此前已存在的其他 `docs/testing/*.md`。C 盘未写入本轮临时文件；`E:\Codex\Workspace\dsh-effort-slider-20261101\build-determinism` 是首次测试前即存在的空目录（非本轮新建文件），未改动。

## 8. 追改（2026-12-31 下午）：鱼轨道动效重做

- **触发**：用户贴出轨道局部截图并反馈“这个动效太丑了，改一下”。原实现里填充轨道铺了重复的扇形浪花弧（两枚 `radial-gradient` 平铺 + `fish-flow` 水平滚动）并叠 4px 实心白点；在 1x 屏上 4px 点呈方块感、与深海玻璃质感冲突。
- **改动范围**：仅 `src/client/effort/fish.module.css` 与 `fish-slider.tsx` 的轨道渲染层，以及对应测试/文档；长按拎起、拖动、键盘、主题与面板定位逻辑均未改动。
  - 删除 `.wave` / `.waveB` 两枚扇贝纹、`fish-flow` / `fish-bubbles` 关键帧及 JSX 中两个浪花 span。
  - `.fill::before` 改为顶部静置玻璃柔光（上亮下暗）；`.fill::after` 改为宽 44%、`blur(2px)` 的斜向柔光带，只在 `data-active`（非 OFF 档）时播放 `fish-sheen`：5.2s 单向扫过一次（最高档 3.4s，`cubic-bezier(.37,0,.63,1)`），首尾 `opacity:0` 收束避免复位跳变；最高档外层附加 `--fish-glow` 柔光。
  - 刻度从 4px 实心点换成 6px 水珠：未到达档位 = 1.25px 内描边空心环（`--fish-tick`）；已越过档位 = 半透明白珠（`--fish-tick-pass`，`scale(.9)`）；当前档位 = 唯一高亮白珠（`--fish-tick-glow`，`scale(1.14)`）。TSX 为每个刻度加 `data-tick="passed|current|future"`，冒烟与真实 E2E 均断言 medium 的 `passed,passed,current,future,future`（或含默认档时等价的 `current,future`）与 max 的 `^(passed,)*current$`。
  - `prefers-reduced-motion: reduce` 下 `.fill::after { display:none }` 且全局动画/过渡关闭，只保留静置柔光与水珠刻度。
- **视觉复核**：重建 `.dsh-tmp/fish-preview` 独立预览页，在真实 Edge 中以 light/dark × DPR1/DPR2 × Low/Medium/Ultracode 检查，并放大 3 倍核对 1x 下水珠为圆形；截取扫光连续帧（0/350/800/1700/2900ms 间隔）确认柔光带平滑扫过、无扇贝弧或方块点；计算样式确认 `fill::after` 动画名为 `fish-sheen`、时长 5.2s、水珠半径 50%、当前珠 shadow 生效、无 console 错误。
- **自动化**：`pnpm typecheck` 0、`pnpm build` 0（`lib/client.js` 553.36 kB / gzip 217.34 kB，`lib/client.js.map` 130.21 kB，`lib/index.js` 21.07 kB）、`pnpm test` 0（752 条 ok，含大肥鱼 34 条断言；新增 `data-tick` 状态与 `fish-sheen`/旧 `fish-flow|fish-bubbles` 移除断言；曾因 lightningcss 把 `rgba` 压缩成 8 位 hex 导致测试期望串需改为 `#ffffff80`、`#e4f6ff73`，已修正并重跑通过）。
- **真实宿主 E2E**：DSH `0.4.0-rc.2` 隔离宿主（`E:\dsh\Workspace\dsh-effort-slider-fish-motion\live-work`，运行时为本次重新 `npm install` 到任务目录），在 5px 水珠版本上 `run-s0d65W` 已通过全套（含新增 `fish-sheen`/`data-tick`/减少动效 `fillSheen='none'` 断言）；随后为把 1x 显示下的水珠从 5px 增大到 6px 再跑最终一轮，结果与运行目录见下：
  - 最终运行：`live-final.log` → `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`，`LIVE_EXIT=0`，`browserErrors: []`，目录 `E:\dsh\Workspace\dsh-effort-slider-fish-motion\live-work\live-dsh\0.4.0-rc.2\run-dt5ohq`；`latest.json` 实测 `fishPalette.lightMax.fillSheen='C-U2za_fish-sheen'`、`lightMax.tickStates='passed,passed,passed,passed,current'`、`lightMedium.tickStates='passed,passed,current,future,future'`、`reducedGrabbed.fillSheen='none'`、`reducedGrabbed.popAnimation='none'`、`runDirectory` 指向该目录、`browserErrors=[]`。
  - 全套 16 种样式、设置页、快捷键、记忆、长按贴纸/指针摆动/松手零写入、拖动连续预览、空格长按、重置、主题与刷新持久化全部继续通过。
  - 未验证范围沿用 §5：未做真实触摸设备测试、本轮只复跑 DSH 0.4.0-rc.2；版本未升、未提交/发布。
- **截图与同步**：已用 `run-dt5ohq` 的真实宿主截图覆盖 `assets/screenshots/slider-fish*.png`（`slider-fish.png`=light MAX idle、`slider-fish-grabbed.png`=light grabbed、`slider-fish-dark.png`=dark medium（保留键盘焦点框）、`slider-fish-dark-grabbed.png`=dark grabbed），并同步 `lib/` 三件套、README、`README_EN.md`、截图与本验证记录到桌面 profile，逐文件 `cmp` 一致。
- **清理**：核实 `E:\dsh\Workspace\dsh-effort-slider-fish-motion` 仅含本轮任务的 `cache/`、`tmp/`、`shots/`、`shots.mjs`、`live.log`、`live-final.log`、`test-work/`、`live-work/`（隔离运行时、profile、截图、tarball、latest.json、server.log），以及 `.dsh-tmp/fish-preview/` 仅含临时预览工程；已整体删除两者并复核 `test ! -e` 通过（`MOTION_TASK_DIR_CLEAN`、`PREVIEW_DIR_CLEAN`），项目 `.dsh-tmp/` 为空，`E:\dsh\Workspace` 下不再存在 `dsh-effort-slider-fish-motion`。交付的源码、`assets/fish`、`assets/screenshots/slider-fish*.png`、文档与 profile 安装文件均保留。

## 9. 改版（2026-12-31 下午）：按用户参考图重做贴纸造型与动效

- **触发**：用户发来 1124×277 的参考图并说「改成这种，然后再加入点动效」。参考图特征：细蓝描边 + 浅紫蓝未填充槽的胶囊轨道与外发光；亮蓝渐变填充左侧有浅青鲸尾剪影、水浪与气泡；滑块不是圆形气泡，而是大蓝眼睛、张口笑、女仆头饰、鲸耳鲸尾的大肥鱼头像贴纸（厚白边 + 浅蓝外晕，上下溢出轨道），右上角两枚蓝色感叹/闪光短条。§8 的 48px 圆钮、圆形气泡、三级水珠刻度与“两张素材”描述在本轮被替代；长按 grabbed 16 帧动画、连续拖动、键盘/无障碍与零写入逻辑未改动。
- **素材（非手绘，全部由参考图提取或沿用既有资产）**：参考图复制于任务临时目录 `work/ref.png`（`E:\dsh\attachments\...` 的对象副本，不写入仓库）。

| 素材 | 大小 / 字节 | 来源与处理 | 用途 |
| --- | --- | --- | --- |
| `assets/fish/fish-idle.webp` | 297×227，22,380 bytes | 从用户提供的参考图抠出角色主体（白底与蓝轨洪水填充剥离，保留原画面）；按主体 alpha 外扩重绘白色贴纸描边与柔和蓝色外晕，裁切留白后导出 WebP q92 | 84×64px 静置贴纸滑钮（大蓝眼、张口笑、女仆头饰、鲸耳鲸尾）；上下各溢出 32px 轨道 16px |
| `assets/fish/fish-sparks.webp` | 55×54，1,436 bytes | 同一参考图右上两枚蓝色圆角感叹短条独立抠出，保留抗锯齿与透明边，导出 WebP | 贴纸右上角 21×21px 双感叹标记，随贴纸错峰弹跳 |
| `assets/fish/fish-tail.webp` | 180×69，2,842 bytes | 同一参考图填充左端的鲸尾剪影 + 底部波浪浅色带抠出为透明底 WebP | 非 OFF 档显示在填充左端（显示 46×18px），轻摆或最高档加速轻摆 |
| `assets/fish/fish-grabbed-strip.webp` | 2560×160，99,204 bytes | 来源与处理同 §2，未改动 | 长按 grabbed 80px 贴纸的 16 帧 `steps(16)` 逐帧动画 |
| `assets/fish/char-source.webp` | 910×941，59,074 bytes | 此前用户提供的透明底角色原图，**仅留档，不再被组件导入或内联** | 来源留档 |

  新素材由 `E:\dsh\Workspace\dsh-effort-slider-fish-visual\work\make_assets.py`（Pillow + numpy）处理；`THIRD_PARTY_NOTICES.md`、中英文 README 与六种语言待同步说明均已改写：静立贴纸、感叹标记、鲸尾水浪来自用户参考图；被抓取动画仍来自网络 GIF；均不改变原权利人归属、权利人异议即替换。
- **组件改造（`src/client/effort/fish-slider.tsx`）**：
  - 布局常量由 `FISH_KNOB_SIZE = 48` 改为 `FISH_KNOB_WIDTH = 84`、`FISH_KNOB_HEIGHT = 64`；指针命中由半径改为包围盒（半宽 46 / 半高 38），两端缩进 42px；档位标签与填充使用同一 84px 行程；新增 `data-effort-fish-label`、`data-effort-fish-rig` 等稳定测试锚点。
  - 移除旧 `.bubble` 与 `.scale` 水珠刻度；轨道内改为 `.fill` 内含 `.watermark`（内联 `fish-tail.webp` 背景）与三枚 `data-effort-fish-bubble` 气泡；贴纸 `.rig` 内加入 `.sparks`（内联 `fish-sparks.webp` 背景）。
  - 长按进度环由 `viewBox 0 0 56 56` 圆改为 `viewBox 0 0 96 76` 的圆角矩形（`rect 88×68 rx=34`），贴合 84×64 贴纸；进度动画与 420ms 阈值不变。
  - 导入并内联 4 张 WebP（静立 297×227、感叹 55×54、鲸尾 180×69、抓取条带 2560×160）；Rolldown 对同一 `?inline` 虚拟模块去重，设置页预览复用 `fish-idle` / `fish-sparks` 后 `lib/client.js` 仍只含 4 个 `data:image/webp;base64,` 数据 URL（体积 561.79 kB，仅比另加设置页前 +0.20 kB）。
- **样式与动效（`src/client/effort/fish.module.css`）**：
  - 轨道：`.track` 高 32px、`border: 2px solid var(--fish-track-ring)`（浅色 `#3f78e8` / 深色 `#3f7be8`）、浅紫蓝渐变槽（`#eef4ff → #e2e9f8` / `#0e2138 → #153451`），外层 `box-shadow` 为 2px 白色/深色外环 + 蓝色柔光 + 内凹高光；填充为 `#4584fd → #4489fd → #55a7ff`（深色 `#2e6ee2 → #2e79ea → #3a91f5`）。
  - 填充：宽度 `calc(var(--fish-ratio, 0) * (100% - 42px))`（百分比基数为轨道 2px 边框内的 254px 内容宽；OFF 恰为 0，无蓝色残边，MAX 为 212px 到贴纸中心）；顶部保留静置玻璃高光（`::before`），非 OFF 时 `.fill::after` 的宽柔扫光 `fish-sheen` 5.2s 单向循环（MAX 3.4s）；鲸尾水印 46×18px 位于左 7px / 下 -1px，非 OFF 档显现并播放 `fish-tail-drift` 3.6s 轻摆（MAX 2.4s）；三枚 5/3/4px 白气泡从水印处错峰上浮（`fish-bubble-rise` 2.8s / 3.1s 延迟 0.9s / 2.6s 延迟 1.7s，仅 `data-active` 时播放，OFF 静止隐藏）。
  - 贴纸：`.knob` 84×64px、左侧 42px、透明底无圆壳；`fish-idle.webp` 以 `object-fit: contain` 撑满并加轻投影；`.sparks` 21×21px 位于右上（top -6px / right 5px）。静置 `.rig` 播放 `fish-breathe` 3.6s（上浮 1.4px、轻转 -0.8°、1.02/1.035 轻缩放），`.sparks` 播放 `fish-sparks-bob` 2.5s（上弹 2px、旋转 +4°/-2°、缩放 0.97–1.06）；`@media (hover:hover)` 悬停时感叹加速到 1.3s 且鱼影加深；拖动 `.rig` 上抬 1px、旋转 1.5°、放大 1.05；按压下压 2px 并压扁；`grabbed` 时静置贴纸与感叹淡出、沿用 80px 16 帧被抓取贴纸的弹出/钟摆/逐帧，`dropping` 回弹落地恢复；减少动效下全部动画/过渡 `none`，气泡保持隐藏、鲸尾与水印静态可见、贴纸停在 grabbed 首帧、进度环静态 35%。
- **设置页预览**：`src/client/settings/EffortStyleSettings.tsx` 与 `settings.module.css` 的 `.previewFish` 改为新的蓝描边双环胶囊 + 半填充蓝色渐变 + 实际操作图大头贴纸与右上感叹（通过 CSS 变量注入内联图），并更新中英文详情为「蓝描边海槽 · 大头贴纸滑钮、鲸尾气泡与柔光，长按把它拎起来」/「Blue-outlined rail · die-cut portrait sticker knob with whale tail, bubbles and sheen; hold to pick it up」；窄屏（≤420px）预览宽度同步缩为 46×26 适配。
- **独立预览（真实 Edge，Playwright `channel: 'msedge'` headless）**：重建 `.dsh-tmp/fish-preview/`（tsdown + lightningcss CSS Modules + `?inline` 图片插件），在 light/dark × DPR1/DPR2 × OFF/Low/Medium/Ultracode 各档截图（`shots/`），并截取扫光/气泡连续帧、真实鼠标长按 grabbed 帧与 `prefers-reduced-motion` 帧；读取计算样式确认无 console 错误。
  - 布局实测：卡片 288×185px；滑块容器 258×68px；贴纸 84×64px（上下各溢出 32px 轨道 16px）；轨道 258×32px、2px 蓝边，外环与柔光生效；Medium 填充 106px 伸入贴纸下。
  - 动效实测：静置 `rig` = `fish-breathe`（3.6s）、`sparks` = `fish-sparks-bob`、`tail` = `fish-tail-drift`、三气泡均 `fish-bubble-rise`、填充 `::after` = `fish-sheen`；`prefers-reduced-motion: reduce` 下五项 animation-name 全为 `none`、`fill::after` 的 sheen 为 `none`，水印静态可读。设置页预览的静态截图仅通过 DOM/样式与本地测试检查，未在独立预览中单独截图。
  - 视觉迭代修正：① OFF 时旧公式 `ratio*(width-84)+42` 会在贴纸左侧露出一截蓝色圆头，改为 `ratio*(100%-42px)` 后 OFF 填充宽度为 0；② 80px grabbed 贴纸遮挡 LOW/MAX 标签，滑块上边距 4→20px（卡片高 169→185px），贴纸弹出后落在标签下方；③ 1x 预览核对刻度标签、贴纸边缘与按钮对齐无重叠。
- **本地自动化（最终一次）**：`pnpm typecheck` 退出 0；`pnpm build` 退出 0，`lib/index.js` 21.07 kB、`lib/client.js` 561.79 kB（gzip 222.25 kB）、`lib/client.js.map` 130.57 kB；`pnpm test` 退出 0：`PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`，日志共 **753 条 ok**。
  - 冒烟更新：大肥鱼 jsdom 几何改为 258×68 容器、`knobCenter = 10 + 42 + (index/4)*(258-84)`；新增静置贴纸 / 抓取条带 / 鲸尾水印 / 感叹标记四张内联图、3 枚气泡、无 `data-tick`、5 个标签等断言；移除旧 `data-tick` 状态断言；构建 CSS 断言新增 `fish-breathe`、`fish-sparks-bob`、`fish-tail-drift`、`fish-bubble-rise` 关键帧、`--fish-track-ring:#3f78e8/#3f7be8`、`--fish-fill-a:#4584fd/#2e6ee2`、填充与滑钮 `calc(...100%-42px / 100%-84px)` 几何，保留 `fish-sheen`、`steps(16,end)`、`1280px 80px`、浅深色 surface 与 `--fish-title-weight:600/560`；内联 webp 计数下限 2→4。
  - 真实宿主脚本同步更新：新增 `knobWidth/knobHeight/knobOverflowTop/Bottom`、`labelCenters`、`trackBorderColor`、`thumbAnimation/sparksAnimation/tailAnimation/bubbleCount/bubbleAnimations` 字段与相应断言；重置 OFF 断言填充宽度 <0.5px；减少动效新增贴纸呼吸/感叹/鲸尾/气泡全为 `none` 断言；Medium 填充断言按轨道 2px 边框内的百分比基准 `(258 - 4 - 42) × 0.5 = 106px` 计算（首次运行 `run-i8pXTg` 因断言误按 258px 基准期望 108px 而失败，实测 106px 与 CSS 一致，修正断言后重跑通过）。
- **真实 DSH 0.4.0-rc.2 宿主 E2E（最终）**：`E:\dsh\Workspace\dsh-effort-slider-fish-visual\live-work` 隔离运行时（`DSH_TEST_WORKSPACE` 指向该任务目录，Edge headless `zh-CN` 1280×900，无模型生成请求）；最终日志 `live-final.log` → `ALL LIVE DSH 0.4.0-rc.2 PROFILE CHECKS PASSED`、`LIVE_EXIT=0`、`browserErrors: []`，运行目录 `E:\dsh\Workspace\dsh-effort-slider-fish-visual\live-work\live-dsh\0.4.0-rc.2\run-Yh5nlo`。
  - `latest.json` 实测：`fishPalette.lightMax` 标题 `Ultracode`、ratio `1.0000`、`fillWidth='212px'`、`knobWidth=84 / knobHeight=64`、`knobOverflowTop=16 / knobOverflowBottom=16`、`cardWidth=288 / cardHeight=185`、`trackBorderColor='rgb(63, 120, 232)'`、`thumbAnimation='C-U2za_fish-breathe'`、`sparksAnimation='C-U2za_fish-sparks-bob'`、`tailAnimation='C-U2za_fish-tail-drift'`、`bubbleCount=3` 且三枚均为 `C-U2za_fish-bubble-rise`、`fillSheen='C-U2za_fish-sheen'`、`MAX` 标签中心 x=1007.5 与贴纸中心 x=1007.5 完全重合。
  - `fishPalette.lightMedium`：标题 `Medium`、ratio `0.5000`、`fillWidth='106px'`、Medium 标签中心与贴纸中心 x 均为 920.5；`darkMedium`：`trackBorderColor='rgb(63, 123, 232)'`、其余动效与几何一致，深色卡片渐变/文字色/标题色 `rgb(126,203,255)`/字重 560 断言继续通过。
  - `fishPalette.reducedGrabbed`：`thumbAnimation='none'`、`sparksAnimation='none'`、`tailAnimation='none'`、`bubbleAnimations` 三项均 `'none'`、`fillSheen='none'`、`popAnimation='none'`、`popPosition='0px 0px'`，`popOpacity='1'` 且标题/值保持 `Ultracode`。
  - 既有全部回归继续通过：长按 grabbed 16 帧推进与指针摆动、松手零写入、拖动预览/松手提交 max、键盘方向键/空格长按/Escape 先放下、重置 OFF、深浅主题切换与刷新持久化、设置页 16 种样式保存；其余 15 种样式（含 Claude/Codex/ripple/10 款紧凑样式/native/fire）全部通过。
- **截图与文档**：用 `run-Yh5nlo` 的真实宿主截图覆盖 `assets/screenshots/slider-fish.png`（light MAX idle，289×185，38,979 bytes）、`slider-fish-grabbed.png`（light grabbed，45,266 bytes）、`slider-fish-dark.png`（dark Medium，41,847 bytes）、`slider-fish-dark-grabbed.png`（dark grabbed，45,346 bytes）。`README.md` 与 `docs/lang/README_EN.md` 更新总览、截图说明、功能表、滑块样式配置、三段详细说明、网络/FAQ/目录树/素材许可段；`docs/lang/README_{DE,ES,JA,KO,PT,RU}.md` 的 2026-12-31 待同步说明改写为参考图新版（蓝描边胶囊、贴纸滑钮、鲸尾/气泡/感叹动效与四类内联素材）；`THIRD_PARTY_NOTICES.md` 更新为四张内联素材（三张源自用户参考图 + 既有抓取条带）并注明 `char-source.webp` 仅留档不再内联。
- **未验证范围与限制**：沿用 §5——未在实体手机/平板做真实触摸验证（真实宿主为桌面 Edge 鼠标 + 键盘）；本轮仅复跑 DSH 0.4.0-rc.2，未重跑 0.3.0-rc.1 / 0.3.0-rc.3 或 Firefox/Safari；版本保持 0.10.1，未提交 Git、未推送、未发布 npm/GitHub Release；未在用户正在运行的 DSH NEXT 桌面进程内手动点按，桌面 profile 仅文件同步，需完全退出重开或 Ctrl+F5 刷新。
- **本机桌面 profile 同步**：同步 `lib/client.js`、`lib/client.js.map`、`lib/index.js`（先 `rm -f` 打破旧 hardlink 再复制）、`README.md`、`THIRD_PARTY_NOTICES.md`、`docs/lang/README_{EN,DE,ES,JA,KO,PT,RU,ZH}.md`、`docs/testing/big-fat-fish-slider-20261231.md` 与四张 `assets/screenshots/slider-fish*.png` 到 `E:\dsh\profiles\desktop\node_modules\@txc2768651338\dsh-effort-slider`；连同未变的 `package.json` 共 19 个文件逐文件 `cmp` 核对全部 `OK`（`SYNC_OK=1`）。生效方式：完全退出并重开 DSH NEXT，或在页面按 `Ctrl+F5` 刷新。
- **清理**：本任务临时目录 `E:\dsh\Workspace\dsh-effort-slider-fish-visual`（内含 `work/` 参考图副本、下载候选与素材脚本、`shots/` 预览截图、`shots.mjs`、`cache/`、`tmp/`、`test-work/`、`live-work/` 隔离运行时与真实宿主运行目录、`live.log`、`live-final.log`、`work-*.log`）及仓库内 `.dsh-tmp/fish-preview/` 已整体删除并复核：输出 `TASK_DIR_CLEAN`、`PREVIEW_DIR_CLEAN`，项目 `.dsh-tmp/` 为空。未删除仓库源码、测试、`assets/fish`、`assets/screenshots/slider-fish*.png`、文档或 profile 安装文件；未触碰其他任务目录、`docs/promo/` 或此前已有的其他 `docs/testing/*.md`。
