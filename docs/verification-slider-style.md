# Effort 滑块样式设置验证记录

- 日期：2026-12-18
- 项目：`<project-root>`
- 历史验收基线：`@txc2768651338/dsh-effort-slider@0.6.0`；本记录 §1–§14 为此前版本和修订的历史证据。v0.7.0 的隔离真实 DSH Web profile E2E、GitHub Release 与 npm 发布读回见 §15，以 §15.7 为该版本的历史发布结论；v0.8.0 的验证、归档、GitHub Release 与 npm 状态见 §18，最终发布状态以 §18.7 为准。
- 真实宿主历史记录：DeepSeek Harness `0.3.0-rc.1` 与 `0.3.0-rc.3`（各自隔离的 `dsh web` profile）；2026-12-18 的 r3/r4/r5/r6 安装与验收详见 §9–§13。2026-12-19 按用户参考修正 Ripple 配色为 r7，隔离 rc.1 真实浏览器验收及活动 desktop profile 安装见 §14；活动 desktop 窗口未做视觉点击复核。
- 隔离工作区：rc.1 默认 `<isolated-workspace>`；历史初版 r5 的 rc.3 使用 `<legacy-isolated-workspace>`；最终 r6 reviewed 的 rc.1/rc.3 证据均由 `test/workspace.mjs` 解析到 `<isolated-workspace>`，见 §13.3。

> **当前状态（v0.9.0 已推送并发布 GitHub Release，npm 尚待账号验证）**：当前源码与包版本为 `0.9.0`，包含十五种可选 `sliderStyle`（在 `0.8.0` 的五种之外增加 `aurora`、`pixel`、`coral`、`inset`、`orbit`、`glass`、`vinyl`、`ink`、`tide`、`origami`），默认仍为 `fire`，运行宿主范围仍为 `>=0.3.0-rc.1 <0.4.0-0`。§16–§19 保留此前运行与 `0.8.0` 候选阶段的真实宿主证据，不代替 `0.9.0` 的回执。本次发布的本地验证、包清单、推送、Release 与 npm 被 EOTP 阻断的读回见 §20；npm 上线前只使用 GitHub 安装命令。

## 1. 结论

| 项目 | 结果 |
| --- | --- |
| 持久化设置与 Host→Client 同步 | 通过。Host Config 是唯一 schema；顶层 volatile 字段经 Client 配置引用实时同步。 |
| `fire`（原样式、默认） | 通过。仍渲染原有 WebGL 火焰面板。 |
| `native` | 通过。不再拦截 Effort 行，交给 DSH 原生菜单；真实菜单选择并写入成功。 |
| `claude`（界面名「矩阵滑块」） | 通过。参考实现的紧凑卡片、逐帧动画顶档矩阵、细轨道、刻度填充和竖向胶囊旋钮；不挂载火焰 canvas。 |
| 主题与动效偏好 | 通过。真实 DSH 浅色、深色均跟随宿主令牌；减少动态效果时矩阵仍会随宿主主题属性更新，火焰 canvas 按偏好卸载/恢复。 |
| 键盘、焦点与窄视口 | 通过。关闭和 Escape 后焦点回到原菜单行；250 px 宽不溢出，面板与菜单仍可用。 |
| 既有同模型刷新修复 | 保留并通过回归。拖动、键盘、fire 模式帮助按钮焦点切换与重载期间不再闪烁禁用/加载态。 |
| 构建、静态与自动化测试 | `pnpm build`、`pnpm typecheck`、`pnpm test` 通过。 |
| 真实浏览器 E2E | rc.1 与 rc.3 均退出码 0，分别输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED` 与 `ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`，两次 `browserErrors: []`；两次均覆盖 236×26 矩阵、主题、键盘、拖拽、native/fire 切换和 250px 超窄视口。 |
| 本机活动 desktop profile（r3 安装） | 通过。插件管理器回执 `application=applied`、`packageResult.exitCode=0`；运行清单 `include:ui-effort-slider` 为 `enabled=true`、`fiberPhase=active`。真实窗口完成 fire→`claude`（界面矩阵滑块）→fire 设置切换、面板动效和恢复检查，详见 §9–§10。 |
| 用户可见名称修订（r4） | 通过。界面选项名改为「矩阵滑块」/「Matrix slider」，配置内部值仍为 `claude`；重新构建、静态检查、自动化测试、打包和插件管理器安装均通过，活动窗口实际显示新版名称，详见 §11。 |
| 独立复核修订（r6 reviewed） | 通过。修复取消手势后未回写实际生效档位、同模型目录/模型切换仍可残留旧预览的问题；最终类型检查、完整自动化和 rc.1/rc.3 真实浏览器 E2E 全部退出码 0。21:16 重新安装到活动 desktop profile，回执 `application=applied`，安装文件哈希与工作区一致，详见 §13。 |

本次验收范围止于插件配置、模型目录与 Session 选择、面板交互和真实呈现；没有发送模型生成请求。未在 Firefox/Safari 复测。隔离 E2E 覆盖全部交互矩阵；活动 desktop Electron profile 本轮以真实桌面窗口复核安装、设置入口、两种自绘样式切换与恢复，不把隔离浏览器结果冒充桌面自动化的逐项断言。

## 2. 实现摘要

- 新增 `src/slider-style.ts`：可选值固定为 `fire`、`native`、`claude`，缺省和非法值归一为 `fire`。
- `src/index.ts`：`sliderStyle` 加入现有持久化 Config，并作为 volatile 字段热同步。
- `src/client/index.ts`：接收同步后的第二个 `config` 参数；订阅 `sliderStyle` 引用；`native` 时放行原生点击并恢复此前由插件绘制的行内样式，其他模式按新设置渲染。
- `src/client/effort/EffortPanel.tsx`：`data-slider-style` 驱动外观；`claude`（界面名「矩阵滑块」）使用逐帧合并输入、测量定位的轨道、参考矩阵 canvas 与 Default 复位入口，`fire` 保留火焰 canvas；两者共用同一 effort 写入路径和同模型刷新保护。
- `src/client/effort/effort.module.css`：卡片、文字、轨道和填充使用已注册的 `--dsw-alias-*` 宿主令牌；旋钮底色、顶档紫色和部分投影保留参考样式固定值；焦点环限定在矩阵控件，并尊重 `prefers-reduced-motion`。
- `README.md`、`docs/lang/README_ZH.md`：说明默认值、三个可选值、持久化位置、原样式保留以及参考来源（MIT `dsh-claude-style`）；`THIRD_PARTY_NOTICES.md` 随包携带适配代码的许可声明。

## 3. 自动化验证

执行目录为项目根目录；本轮隔离测试产物变量为：

```text
# 默认 rc.1
DSH_TEST_VERSION=0.3.0-rc.1
DSH_TEST_WORKSPACE=<isolated-workspace>
DSH_TEST_TEMP=<temporary-directory>

# 交叉验证 rc.3
DSH_TEST_VERSION=0.3.0-rc.3
DSH_TEST_WORKSPACE=<legacy-isolated-workspace>
DSH_TEST_TEMP=<legacy-isolated-workspace>\process-temp
```

| 命令 | 结果 | 覆盖 |
| --- | --- | --- |
| `pnpm build` | 通过 | 重新生成 `lib/index.js`、`lib/client.js` 与 source map；仅有额外证书警告。 |
| `pnpm typecheck` | 通过 | 新增类型、同步配置结构、客户端渲染分支。 |
| `pnpm test` | 通过 | 包配置、构建确定性、Host apply/Config、Client jsdom 冒烟，含 provider default 复位与销毁后的 queued repaint 回归。 |
| `pnpm test:live`（默认 rc.1） | 通过 | 最新构建打包并安装到隔离真实 DSH profile，再用真实浏览器验证矩阵像素、真实 Appearance 深色设置、重载持久化、320px 面板定位、250px 面板边界和完整交互。 |
| `DSH_TEST_VERSION=0.3.0-rc.3 ... pnpm test:live` | 通过 | 与 rc.1 相同的真实浏览器矩阵，交叉覆盖较新 Host 的 profile HMR 与主题实现。 |

2026-12-18 本机安装轮没有修改源代码。本轮 `pnpm pack` 的 `prepack` 再次执行 `pnpm build` 与 `package-config.spec.mjs`，均通过（输出见 §6，产物哈希与上一轮相同）；上表 `typecheck`、`test` 与 rc.1/rc.3 隔离 E2E 是同一构建的已通过结果，在没有新代码变更时未无依据重复。本轮新增的活动 desktop profile 安装和界面检查见 §9–§10。

回归覆盖包括：

- Host 配置默认值为 `fire`，schema 接受且只声明三个样式值，字段为 volatile。
- Client 收到同步引用后挂载矩阵卡片（自定义填充、旋钮和矩阵 canvas）；真实浏览器断言顶档矩阵产生可见像素。
- 实时切换矩阵 → native → fire：native 关闭自绘面板、恢复行样式、不拦截菜单点击；切回 fire 恢复 canvas、可访问滑块与写入。
- provider default chip 仅在模型没有声明 `defaultEffort` 时显示；jsdom 回归确认点击后以相同 provider/model 写入，并省略 `reasoningEffort`。
- 释放订阅/销毁时移除监听器和 host；系统减少动态效果切换时正确卸载/恢复火焰 canvas。
- 指针按下未超过移动阈值不算拖动，不锁住 200 ms 滑行过渡；真正拖动才进入持续跟手状态。另验证轨道外释放后能提交 Off 并恢复 Max。
- 关闭按钮与 Escape 保留键盘焦点在原菜单行；同模型目录刷新期间持续可用，不出现 loading/disabled 闪烁。
- 真实 profile：SettingsForms 写入、拖拽、键盘、fire 帮助按钮焦点交接、外部点击、Model 不变、窄屏、重载持久化、宿主浅/深主题、减少动态效果下宿主主题属性即时变化、320px 面板定位与 250px 超窄视口，以及真实 native DSH 子菜单与级别选择。

## 4. 真实运行与视觉审查

真实命令为项目内 `pnpm test:live`（变量见第 3 节）。本轮最后一次运行目录（截图审查后清理）：

`<isolated-workspace>\live-dsh\0.3.0-rc.1\run-lYY3YD`

`<legacy-isolated-workspace>\live-dsh\0.3.0-rc.3\run-XSR0PL`

本次通过输出确认 SettingsForms 保存与重载、矩阵像素绘制、减少动态效果下主题即时更新、320px 宽度定位、键盘与拖拽（含轨道外释放/恢复 Max）、native DSH 子菜单、fire 恢复、浅/深主题、窄视口和 Escape 均通过；两次 `browserErrors` 均为空数组。两次运行均生成 `desktop.png`、`dark-theme.png`、`mobile.png`、`ultra-narrow.png`、`settings-default.png`、`settings-after-changing.png`、`pointer-trace.json` 和 `server.log`；最后一轮的深色与 250px 截图已抽查，隔离目录随后清理。

人工查看最终运行截图，结论为：

- `desktop.png`（1280×900）：浅色宿主下是紧凑的 264px 中性卡片，行内显示“思考强度 Ultracode”，下方独立显示“更快/更强”；顶档可见 5 行动画矩阵点阵和竖向胶囊旋钮，面板与菜单对齐，无旧火焰面板的大壳。
- `dark-theme.png`（1280×900）：深色宿主下卡片、文字、轨道和填充跟随宿主令牌，顶档矩阵颜色跟随宿主主题；旋钮底色、顶档紫色与部分投影保留参考样式固定值，整体亮度对比保持清晰。
- `mobile.png`（390×844）：面板在窄屏正常收放，未被裁切。
- `ultra-narrow.png`（250×844）：气泡在剩余宽度内定位，右侧不越界；紧凑卡片和原生 range 仍可操作。

这些是视觉与可用性审查记录，不是对第三方参考的像素级一致性或专业美术评分。

## 5. 本轮发现、修正与复测

1. **首次配置断言写法错误**：Schemastery 的 `Config({})` 返回的是 volatile 字段引用，不是普通字符串。改为核对 `.dict.sliderStyle.meta.default === 'fire'`、`.meta.volatile === true` 及 `.list[].value` 的三个枚举值后通过，并把 Host apply 测试纳入 `pnpm test`。
2. **未使用已注册主题令牌**：候选 CSS 中曾出现不在宿主已核对令牌清单的 `--dsw-static-neutral-bluish-00`。改为已注册的 `--dsw-alias-bg-layer-1` 等别名，并保留 fallback。
3. **独立只读复核发现键盘焦点丢失风险**：关闭/Escape 原先在卸载前清空锚点。改为缓存原菜单行，面板内部关闭时也用 `preventScroll` 恢复焦点；新增冒烟和真实 E2E 断言后通过。
4. **独立只读复核发现面板宽度与定位不一致**：面板支持 264–320px 时原先定位仍按固定宽度。改为使用实测宽度重新定位并按视口边界收敛；真实浏览器确认 320px 卡片对齐菜单且不越界，250px 视口也通过。
5. **native 真实验证一度超时**：测试在模型菜单已经显示时又点了一次触发器，把它关掉，导致找不到 Effort 项。改为只在菜单不可见时点开，再进入“推理等级”选择真实单选项并确认持久化。重跑通过；这一失败证明 native 渲染本身并未冒充通过。
6. **刷新旧构建会影响真实测试**：新增断言在重建 bundle 前曾命中旧代码；重新 `pnpm build` 后在没有改测试期望的情况下通过，并核对隔离 profile 中安装产物与项目产物 SHA-256 完全一致。
7. **矩阵颜色使用 OKLCH**：首轮 canvas 像素断言发现宿主计算色 `oklch(... none)` 未被解析，画布透明；扩展 hue=`none` 解析后可见像素通过。另补减少动态效果下对 DSH `data-ds-dark-theme` 的监听，并在真实浏览器确认无需重载即可更新颜色。
8. **面板扩宽后需等 React commit 才能测量**：首次 320px 定位回归读到旧尺寸；将 ResizeObserver 注册推迟到下一帧并忽略 jsdom 的零几何结果后，真实 320px 定位与本地回归通过。
9. **发布许可声明补齐**：恢复随包携带的 dsh-ui-web Apache-2.0、Aurora BSD-3-Clause 与 Claude matrix MIT attribution/full text，并在中英文 README 标明对应上游来源。
10. **Default 无障碍语义修正**：矩阵 provider default 的 `aria-label` 与 range `aria-valuetext` 改为本地化“默认”，不再把 Default 状态播报为 `OFF`；Client smoke 新增断言。
11. **销毁后的重绘竞态修正**：将 `src/client/index.ts` 的 repaint queue 改为 activation 局部状态，disposer 设置 `disposed`、取消 rAF/timeout 并清空队列；新增 DOM mutation → dispose → queued repaint 回归，确认不会把行内颜色写回已清理 DOM。
12. **跨版本主题与超窄视口复测**：主题测试改为点击真实 DSH Appearance 的“深色”按钮并等待 profile 写入；250px 断言在 resize 后等待最终 `getBoundingClientRect()`，rc.1 与 rc.3 均通过。

日志中的额外证书忽略警告、Node `DEP0190` 弃用提示和关闭实例时的 `ECONNRESET` 属于宿主脚手架环境/退出噪声；浏览器错误列表为空，没有发现未捕获的插件运行错误。

## 6. 构建产物核对

| 文件 | SHA-256（2026-12-18 17:29 pack 后：项目产物 = 隔离安装产物 = 17:30 更新后的 desktop profile 安装产物） |
| --- | --- |
| `lib/client.js`（114,398 bytes） | `6689D8296C5499F4355D01ED696DC889432ADA19BFE15B80D71B246B3677F616` |
| `lib/index.js`（20,147 bytes） | `B9B878336CF1E66B12C7B406EC509D7B2C4257F734A3988DB6713DDD63EF00B6` |
| `lib/client.js.map`（47,553 bytes） | `7D1F9E59563FAA6337F0C5C50BFF9F6DFF52FB12722E8FF936FB0C9CF5D6ABFC` |

构建对应源文件与测试代码；`lib/client.js.map`、`lib/index.js` 同为构建输出。未手工修改 bundle。17:30 本机更新后再逐一核对活动 profile 的 `node_modules/@txc2768651338/dsh-effort-slider/lib/` 三个文件，字节数与 SHA-256 均与项目及上表一致；旧的 r2 哈希见 §9.1，不再是当前安装。

## 7. 未验证范围（隔离验证时）

- 隔离功能与视觉验收使用 DSH `0.3.0-rc.1`、`0.3.0-rc.3` web profile 与 Edge 自动化，未在 Firefox/Safari 验证。活动 desktop Electron profile 的安装和真实窗口证据另见 §9–§10，与隔离 E2E 分开陈述。
- 活动 desktop profile 在本轮之前安装的是 r2；2026-12-18 17:30 插件管理器已把活动 profile 更新为 r3 tarball，17:31 的 runtime 清单确认其 active；17:34–17:46 用真实桌面窗口复核了设置入口、fire→claude→fire、动效与最终恢复。桌面窗口验收未逐项重复隔离 E2E 的拖拽、键盘、主题、250px 和重载断言。
- 未发送真实模型生成请求；native/自定义设置只影响推理等级呈现与模型选择持久化，生成行为不在本轮范围。
- 减少动态效果下切换主题的 E2E 断言计算后的主题色发生变化；矩阵 canvas 的可见像素/多色在切换前采样，没有在切换后再读 ImageData。代码观察器会触发静态重绘，但此细节尚未有像素级的前后对照断言。
- Claude 样式直接适配了上游 MIT effort picker 的矩阵场求解/动画和滑块样式机制；宿主 DOM、生命周期、主题令牌与选择写入仍为本插件实现。未打包上游字体、图标或专有引擎资产，也不声称逐像素复刻。前一轮 r2 安装源 `<active-DSH-profile>\local-packages\txc2768651338-dsh-effort-slider-0.6.0-claude-matrix-r2-20261218.tgz`（64,052 bytes，SHA-256 `1E5C97E06E66D65695E3AA68EF6E157096E5C4B483BE93F0E21907561BAE2ED8`）仅作历史保留，不再是 profile 依赖；当前 r3 安装源见 §9.2。

## 8. 临时产物清理

### 8.1 前一轮隔离 E2E 清理（历史记录）

- 清理时间：2026-12-18 14:47（Asia/Shanghai），在 rc.1/rc.3 最后一轮 E2E、截图抽查与哈希采集之后执行。
- 清理对象：`<isolated-workspace>\build-determinism`、`live-dsh`、`runtimes`，以及 `<legacy-isolated-workspace>\live-dsh`、`runtimes`、`process-temp`；这些目录只包含本轮测试生成的构建缓存、隔离运行时和截图/日志。
- 删除前核实：逐个确认上述绝对路径存在；`desktop-before-css-tag-fix`（2026-12-14 的旧目录）未删除，避免触碰本轮以外的历史产物。
- 清理结果：六个目标路径删除后 `Test-Path` 均为 `False`；两个父目录与项目源码、测试脚本、本次构建出的 `lib/`、文档均保留。
- 保留范围：活动 profile 及其安装源、历史桌面 profile 目录和非本轮历史测试目录均未清理。

### 8.2 本轮 r3 安装与窗口验收清理

- 清理时间：2026-12-18 17:53（Asia/Shanghai），在本轮打包、安装、哈希采集和真实窗口验收完成并写入本记录之后执行。
- 清理对象仅两项：`<temporary-install-workspace>`（本轮备份、pnpm/npm 隔离缓存、pack 输出与日志，清理前核实 4 个顶层条目、53 个文件）和 `<acceptance-workspace>`（本轮窗口验收的 28 张临时截图）。
- 删除前用 `Resolve-Path` 确认两项绝对路径与本记录一致，随后逐项递归删除；清理后两项 `Test-Path` 均为 `False`，再次检查 `<local-path-redacted>` 无剩余 `*effort-slider*` 路径。
- 保留范围：项目源码、测试、生成的 `lib/`、本记录、所有历史与当前 tarball、`<active-DSH-profile>` 中实际启用的插件和配置均保留。清理后重新计算项目与活动 profile 的三个 `lib/` 文件哈希，六项两两一致；持久 r3 安装源仍存在且 SHA-256 为 `2E07DC6C92B7F4BAF9933B5850FDF1B3394BBA0BA7EC798F61047AC4DE9E85C3`。

## 9. 本机日常 desktop profile 安装记录

### 9.1 前一轮 r2 历史记录（已被刷新）

- 目标 profile：`<active-DSH-profile>`（DSH `0.3.0-rc.3`）。以下是前一轮 r2 安装记录；本轮只重建并验证项目产物，没有再次替换活动 desktop profile。
- 前一轮构建包放在 profile 自有的持久位置：`<active-DSH-profile>\local-packages\txc2768651338-dsh-effort-slider-0.6.0-claude-matrix-r2-20261218.tgz`（64,052 bytes，SHA-256 `1E5C97E06E66D65695E3AA68EF6E157096E5C4B483BE93F0E21907561BAE2ED8`）。前一轮 `pnpm pack` 的 `prepack` 重新构建并通过包配置检查；较早的 tarball 也保留。
- 前一轮安装回执：`target=@txc2768651338/dsh-effort-slider`、`version=0.6.0`、`stage=enable`、`enabled=true`、`changed=true`、`application=applied`、插件管理器 `warnings=[]`、pnpm 退出码 0；registry 为 `https://registry.npmjs.org`。pnpm 有两项已弃用子依赖和 peer dependency 提示，但安装成功；当时文件哈希与当时项目产物复核。
- 安装后 profile 依赖指向 `file:<local-path-redacted>`；旧 tarball 保留，`dsh.profile.bundles` 仍含 `@txc2768651338/dsh-effort-slider`，无 scope 包 `1.3.4` 保留原禁用状态。锁文件记录新 tarball 及 integrity。
- 安装后的 profile 内 `lib/client.js`（113,882 bytes）、`lib/index.js`（20,147 bytes）和 `lib/client.js.map`（47,276 bytes）的 SHA-256 分别为 `6335A07B3A9867D227623B9DCE4A10AB08122EBEBA5B11315402F8F091F031A9`、`B9B878336CF1E66B12C7B406EC509D7B2C4257F734A3988DB6713DDD63EF00B6`、`D8F6EB721CDAA166AF9454ED8DA61C7FFA3E53EA10D6EA213C03A5D5FF529B4E`，与项目产物一致；安装包版本为 `0.6.0`。
- 安装后的 `lib/client.js` 含 settings、`sliderStyle` 和 Claude 矩阵 canvas 代码标记；当前会话的通用 `cordis_inspect` 不连接该 desktop profile，因而不把本会话返回的 `unknown entry id` 当作活动 profile 的 schema 结果。插件管理器的 `application=applied` 回执、安装目录哈希和包清单是前一轮 desktop 安装证据。
- 本节只记录前一轮日常 profile 的安装、启用、文件一致性和已打包的设置入口标记；本轮最新产物以第 6 节哈希为准，逐项样式切换、持久化与 reload 的浏览器验收证据来自第 3–5 节的 rc.1/rc.3 隔离 profile。没有把后者改写为活动桌面窗口的自动化截图记录。
- `local-packages/*.tgz` 是仍被 profile 依赖引用的安装源，必须保留，不能当作临时文件清理。前一轮清理的是第 8.1 节列出的 rc.1/rc.3 临时目录；当前 r3 安装与窗口验收的清理见 §8.2。

### 9.2 本轮 r3 安装与运行核验（2026-12-18 17:29–17:31）

- 活动 profile 为 `<active-DSH-profile>`，对应本机运行的 DSH NEXT `2.0.29-next` / DSH `0.3.0-rc.3`；界面监听 `127.0.0.1:55353`。其 `pnpm-workspace.yaml` 明确 `storeDir: <pnpm-store>\v11`，E 盘安装前可用约 67.46 GB。
- 安装前把 profile 的 `package.json`、`pnpm-lock.yaml`、`cordis.patch.yml` 与旧安装包目录备份到本轮临时目录 `<temporary-install-workspace>\backup\before-install`。临时目录、pnpm/npm 缓存与打包输出均定向在 E 盘本轮任务目录；未以手改 `package.json` 或手工 `pnpm add` 代替安装。
- 17:29 在项目根目录执行 `pnpm pack`：`prepack` 重新运行 `pnpm build`（`lib/index.js` 20,147 bytes、`lib/client.js` 114,398 bytes、`lib/client.js.map` 47,553 bytes）与 `test/package-config.spec.mjs`，全部通过并输出 `PACKAGE CONFIG SPEC PASSED`。包名 `@txc2768651338/dsh-effort-slider@0.6.0`，打包清单含 `cordis.patch.yml`、`lib/*`、`package.json`、`README.md`、`LICENSE`、`THIRD_PARTY_NOTICES.md`。
- 新安装源保存在 profile 自有的持久目录 `<active-DSH-profile>\local-packages\txc2768651338-dsh-effort-slider-0.6.0-local-r3-20261218.tgz`：68,724 bytes，SHA-256 `2E07DC6C92B7F4BAF9933B5850FDF1B3394BBA0BA7EC798F61047AC4DE9E85C3`。旧 r2 及其他历史 tarball 未覆盖也未删除。
- 17:30 通过宿主 `plugin_manager(action="install_bundle", target="file:<local-path-redacted>", registry="https://registry.npmmirror.com")` 安装。回执：`stage=enable`、`target=@txc2768651338/dsh-effort-slider`、`version=0.6.0`、`enabled=true`、`changed=true`、`application=applied`、`warnings=[]`、`packageResult.exitCode=0`、`truncated=false`；操作日志 `<active-DSH-profile>\.plugin-manager\logs\operation-kfzufv\pnpm.log`。pnpm 输出 `Packages: +1 -16`、`Done in 4.4s using pnpm v11.28.5`；证书忽略、两项弃用子依赖与 peer dependency 提示未造成失败，插件管理器没有返回 warning。返回 `applied`，实际无需重启宿主。
- 安装后 profile `package.json`：`dependencies["@txc2768651338/dsh-effort-slider"]` 已指向 `file:<local-path-redacted>`；`dsh.profile.bundles` 仍含该 scoped 包；无 scope 的旧 `dsh-effort-slider` 仍保持历史禁用状态，未改动。
- 安装后 `<active-DSH-profile>\node_modules\@txc2768651338\dsh-effort-slider\` 实有 8 个发布文件，其中 `lib/client.js` 114,398 bytes（SHA-256 `6689…F616`）、`lib/client.js.map` 47,553 bytes（`7D1F…ABFC`）、`lib/index.js` 20,147 bytes（`B9B8…F00B6`），与 §6 的项目最新产物逐字节一致；旧的已装 r2 `client.js` 哈希 `6335…31F031A9` 已替换。
- 运行核验：`plugin_manager(action="list_plugins", offset=238, limit=80)` 返回的列表包含 `entryId=include:ui-effort-slider`、`moduleName=@txc2768651338/dsh-effort-slider`、`enabled=true`、`fiberPhase=active`、`patchId=ui-effort-slider`；`cordis.patch.yml` 的启用条目仍为 `name: "@txc2768651338/dsh-effort-slider"`。
- 17:34–17:46 在同一活动 desktop 窗口完成界面验收，最终 `cordis.patch.yml` 的 `ui-effort-slider.config.sliderStyle` 回到 `fire`，模型与推理等级未改动，见 §10。

## 10. r3 活动 desktop profile 真实窗口验收（历史记录）

- 方法：通过专用桌面操作用电子化截屏、点击和按键操作本机已运行的 DSH NEXT Electron 窗口（1920×1080，Windows），不是隔离 `dsh web`，没有注入登录态、mock、改测试数据或发模型请求。截图和操作由同一真实窗口产生；本代理抽查了设置、Claude 面板和恢复 Fire 的主截图。
- 打开实际界面：从左侧栏底部账号菜单进入“设置”，点击左侧“滑块样式 / EFFORT SLIDER”。页面实际显示三张单选项：“火焰滑块”（原版样式 · 紫色辉光、WebGL 火焰与无级拖动）、“Claude 风格”（参考 dsh-claude-style · 简洁轨道、填充与胶囊形滑块）、“DSH 原生”（不接管菜单，使用 DSH 自带的推理等级选项）。初始“火焰滑块”为蓝色描边/实心单选，其他两个空心；与 profile 初始 `fire` 一致。截屏名 `settings-fire.png`。
- 临时点选“Claude 风格”：蓝色选中态移动，等待 2 秒后无保存失败提示；关闭设置。模型按钮仍显示 `DeepSeek V4.1 Flash (latest) Max`。打开模型菜单，可见 native 行 `推理等级 Max`；只点击该行展开，没有选择任何等级。行内出现约 258×80 px 的紧凑灰色圆角卡片，文字“思考强度 Ultracode”，下方为从暗到亮的细方格矩阵轨道，右端是高亮白色竖向胶囊状 knob；顶部仍是 Max/最右端，未出现旧的紫色大火焰面板。隔约 20 秒两次截取同一区域，其中 1526 个像素在 `x=1271..1455, y=975..999` 发生变化（最大通道和差 5），可见矩阵亮度在持续动画。证据截屏 `claude-panel.png` / `claude-panel-crop-t2.png`。
- 按 Esc 关闭浮层，再进入设置，“Claude 风格”仍为选中态，说明保存状态跨设置关闭保持（并未声称跨应用重启）。点回“火焰滑块”，蓝色选中态回到第一项，无 alert；关闭设置。再次展开 `推理等级 Max`，出现约 290×112 px 的紫色圆角火焰面板，标题 `Effort ULTRACODE`，右上帮助 `?` 与关闭 `×`，刻度 `OFF LOW MEDIUM HIGH MAX`，MAX 紫色高亮，下方紫色点阵/拖尾刻度及右端淡紫色圆角 knob。隔约 21 秒两次截取面板，10810 个内部像素中有 3473 个变化超过 10（最大通道差 150），确认火焰动效在运行。证据截屏 `fire-restored.png` / `fire-restored-crop.png`。
- 最后只用 Esc 和对话框关闭按钮收起测试中打开的菜单；再次只读进入设置核对“火焰滑块”仍选中后关闭。最终窗口无测试弹层，无保存失败 alert、加载异常、白屏或缺失面板；再次读 profile 得 `sliderStyle: fire`，依赖仍指向 r3，模型/推理保持测试前状态。测试期间曾出现系统工具 Mem Reduct“内存已释放：2.11 GB”的 Windows 通知，已自行消失；它是外部通知，不属于 DSH 或插件错误。
- 证据截屏在验收过程临时保存在 `<acceptance-workspace>`；按清理规则写入本记录后删除，仅本报告保留可复核的文字证据。未在活动 desktop 窗口用自动化重跑隔离 E2E 的全部拖拽、键盘、主题与窄屏断言；这些断言来自相同构建的 rc.1/rc.3 隔离运行。

## 11. 用户可见名称修订（r4，2026-12-18 18:09–18:23）

- 修订范围：按本轮反馈，只改用户看到的名称和说明，不改变样式行为、配置值或历史验收事实。第二项中文名称现为「矩阵滑块」，英文名称为「Matrix slider」，说明为「点阵刻度 · 简洁轨道、填充与胶囊形滑块」；第一项「火焰滑块」和第三项「DSH 原生」保留。§10 是在 r3 安装时留下的事实记录，其中原名属于当时界面的实际状态，不代表 r4 的显示名。
- 兼容与来源：持久化配置值、DOM 属性和内部样式标识仍为 `claude`，以免已有配置失效；上游 MIT 来源、随包许可声明及参考矩阵实现保留。`README.md` 与 `docs/lang/README_ZH.md` 的现行名称已改为 Matrix slider／矩阵滑块，`THIRD_PARTY_NOTICES.md` 不作删改。
- 回归调整：`test/client.smoke.mjs` 的设置页断言改为验证三个现行中文名称、矩阵说明及设置弹层文本不含旧风格名；`test/host-apply.spec.mjs` 验证 Host schema 的新名称。18:09 本轮重新运行 `pnpm build`、`pnpm typecheck`、`pnpm test`，均通过；smoke 输出 `ALL SMOKE CHECKS PASSED`。仅见宿主环境的 WebGL/jsdom、预期错误日志与额外证书提示，无失败或未处理异常。
- 构建结果（r4）：

  | 文件 | 字节数 | SHA-256 |
  | --- | ---: | --- |
  | `lib/client.js` | 114,374 | `F9783861005847B4E67DC1239FBA2D1A6E86A68F396CAAC4DC5CDB2F56F4D0D9` |
  | `lib/client.js.map` | 47,553 | `DE044AB2C15CD493456161714800A9B9EBE4AFE18A24BB74EFFB589E8A7460E7` |
  | `lib/index.js` | 20,131 | `4EAFA2F773960277C314A735926F89152DD4EA288DBE151287F9B993A38A74D1` |

- 打包与安装：18:10 在项目根目录 `pnpm pack`，`prepack` 的构建与包配置检查均通过。r4 tarball 持久保存于 `<active-DSH-profile>\local-packages\txc2768651338-dsh-effort-slider-0.6.0-matrix-name-r4-20261218.tgz`（68,736 bytes，SHA-256 `CD62A7C3969037A332FE68B4B79F87FF7C567631385665DEBF7E1AD44D751931`）；旧包保留。随后通过插件管理器安装该本地文件，回执为 `stage=enable`、`version=0.6.0`、`changed=true`、`application=applied`、`warnings=[]`、`packageResult.exitCode=0`，操作日志为 `<active-DSH-profile>\.plugin-manager\logs\operation-0uF0oE\pnpm.log`。无重启即可使用。profile 的 scoped 依赖现指向 r4；已安装的三个 `lib/` 文件与上表逐项 SHA-256 一致；运行清单 `include:ui-effort-slider` 为 `enabled=true`、`fiberPhase=active`。安装后的 ESM 模块 `Config` 中该选项说明为 `矩阵滑块 / Matrix slider`，版本为 `0.6.0`。
- 真实窗口只读复核：18:17 通过桌面操作从账号菜单进入“设置”→“滑块样式”，首次打开即看到 r4，无需重开设置或重启。截屏显示页眉 `EFFORT SLIDER / 滑块样式`、三张卡片「火焰滑块」「矩阵滑块」「DSH 原生」；「火焰滑块」保持蓝色实心单选与蓝色描边，第二项说明为「点阵刻度 · 简洁轨道、填充与胶囊形滑块」，设置弹层可见文本不含旧风格名。未点击任何选项、模型、推理等级或输入框；关闭设置后窗口恢复无测试弹层，底部仍为 `DeepSeek V4.1 Flash (latest) Max`。两张临时证据图（`settings-matrix-r4.png` 828×805、`settings-matrix-r4-crop.png` 590×427）经主代理读图确认后，临时目录 `<matrix-acceptance-workspace>` 已删除；仅保留本记录。
- 验收范围：r4 是显示文案、说明、测试与打包哈希的定向变更。本轮真实窗口确认安装生效与设置页显示；未在桌面窗口重跑全部拖拽、主题、焦点、键盘和窄视口矩阵，也未再次运行 rc.1/rc.3 隔离浏览器 E2E。这些交互结果属于 §3–§10 的既有构建记录，不冒充 r4 新执行结果。
- 清理：本轮打包备份、临时缓存、pnpm store 和安装状态目录集中于 `<temporary-workspace>`；安装及哈希核验后删除该临时目录。保留项目源码、生成物、本记录、活动 profile 的安装包与全部历史/当前 tarball。

## 12. 第四样式「涟漪矩阵」（初版 r5，2026-12-18 19:18–20:17；历史记录）

### 12.1 实现与行为

- 设置选项现为四项：`fire`「火焰滑块」、`claude`「矩阵滑块」、`native`「DSH 原生」、`ripple`「涟漪矩阵 / Ripple matrix」。保留既有值和 `fire` 默认值，没有把旧配置迁移或改名。Host 的枚举、ConfigForms、持久化回读与 Client 的受控样式引用一同扩展；设置页仍由 DSH 的 `settings.section` 与共享 `ConfigForms` 承载。
- 新增 `src/client/effort/RippleRange.tsx` 与 `src/client/effort/ripple-fx.ts`。`ripple` 不挂载原 WebGL fire canvas；轨道、填充、刻度胶囊旋钮与旋钮周围的光环/扫光/星屑由该外观的 DOM、CSS 与 Shadow DOM WAAPI 绘制。到达最高档时复用既有 `ClaudeMatrix` 的 Canvas2D 点阵渲染器（`EffortPanel.tsx:605`；非最高档不挂载），并非另写第二套 Canvas2D 渲染器。现有 `fire` 的 WebGL、`claude` 的逐帧矩阵和 `native` 不拦截菜单的路径保留。
- 交互复用既有目录提交语义：点击在落定档位触发短脉冲；按住拖动时只更新面板预览，跨档位可看到网格密度渐变，不逐档重播提交反馈；释放才提交一次并确认新档位。键盘提交复用选中档位的短脉冲，目录回显、同模型刷新、provider 默认恢复与关闭后的焦点交接不因此改变。减少动态效果时取消切档光环/波光/星屑动画，最高档点阵保留为静态画面并随主题重绘；隐藏页面时不调度动画，恢复后不补播。样式切换或卸载时释放动画与观察器。
- 上游 `dsh-claude-style` 的 MIT 来源与适用范围已记入 `THIRD_PARTY_NOTICES.md`；实现的配置、样式和测试均已纳入 TypeScript、tsdown、Host/Client 测试。中文、英文 README 已补第四项说明。该实现是参考其交互与观感的适配，不是把上游截图作为成片交付，也不声称逐像素一致。

### 12.2 初版 r5 复核前的静态、自动化与构建证据

- 20:14 在项目根目录执行最终 `pnpm typecheck`，退出码 `0`。最终 `pnpm test` 退出码 `0`，依次覆盖包配置、构建确定性、Host、Host Apply、Client smoke；输出 `ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`，日志共 290 行以 `ok` 开头的单项/套件通过记录。仅见外部证书读取提示等宿主环境噪声，没有测试失败。日志位于临时目录，写入本记录后已清理。
- Client smoke 覆盖四选项的名称/说明/值域、选择保存与拒绝保存的错误态、Host→Client 的 volatile 引用同步、样式切换时 canvas 与事件清理、降低动态效果时的卸载/恢复、键盘与焦点、窄视口定位、provider 默认恢复不携带 effort，以及设置页 slot 的注册/释放。静态测试中的 Canvas 替身只用于断言接口调用，不能替代下方真实浏览器像素证据。

- 最终构建产物在最终测试后再次核对：

  | 文件 | 字节数 | SHA-256 |
  | --- | ---: | --- |
  | `lib/client.js` | 143,025 | `86DE7A0AD547BF4F492101AEE005863FD6A527BFEFB1B89F51CA90AB4AA173F9` |
  | `lib/client.js.map` | 58,781 | `007C191BCC960CB72116E8DEDA399E408A472E3A1AC839306150B62F1FAE23A0` |
  | `lib/index.js` | 20,196 | `3EDE493B6A4C9657637C20F2F55ED71066723E4CC823EEB3E9BCCE6FC968D039` |

- 初版 r5 发布包 `txc2768651338-dsh-effort-slider-0.6.0.tgz` 当次为 78,085 bytes，SHA-256 `C4B29D4C1A0C001C5023F645E39C9706C81B89938691C484527DB79DE183A19C`。持久副本为 `<active-DSH-profile>\local-packages\txc2768651338-dsh-effort-slider-0.6.0-ripple-matrix-r5-20261218.tgz`，未覆盖 r3/r4 等历史包；该初版已被复核后的 r6 取代，最终产物见 §13.2。

### 12.3 真实 DSH 浏览器 E2E

- 最终 `pnpm test:live` 分别对隔离安装的 DSH `0.3.0-rc.1`、`0.3.0-rc.3` 成功完成，两个后台任务均为退出码 `0`，输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED` 与 `ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`。两份 `latest.json` 均记录 `hostProvisioning`、`scopedClientBoot`、`sliderStylePersistence`、`rippleStyleReload`、`ripplePointerClick`、`rippleDragApex`、`rippleReducedMotion`、`modelPreserved` 为真，`browserErrors: []`。测试使用独立 profile、独立工作区，不注入用户桌面会话、不发送模型生成请求。
- rc.1 最终证据目录：`<isolated-workspace>\live-dsh\0.3.0-rc.1\run-wH46MT`。rc.3 最终证据目录：`<legacy-isolated-workspace>\live-dsh\0.3.0-rc.3\run-4bbJT4`。两处保留真实页面截图、打包的 tgz 与运行日志；其 `ripple-click.png`、`ripple-drag-apex.png`、`ripple-apex.png` 等为本次最终运行产生的证据，不再是早期只看到淡入首帧的截图。
- 真实指针点击 `ripple` 的低档轨道后，Shadow DOM 中观测到 10 个 WAAPI 动画与 8 个星屑；读取动画中真实生效的 opacity：rc.1 `wash=0.631227`、`beam=0.798135`、`halo=0.586685`；rc.3 `wash=0.352393`、`beam=0.524928`、`halo=0.769876`。这是快照时实际计算值，不是理论 CSS 常数，也不是把所有动画一律要求为正 opacity。
- 真实按住拖到高档后，未释放前右侧矩阵已点亮、旋钮位于 Max、轨道内标签为 Ultracode；此时顶部值仍是已提交的 Medium，属于松开前的预览，而不是提交失败。读取 236×26 canvas 的像素要求 `lit > 100` 且多于一种颜色，最终两次运行均通过；释放后 `apex.png` 显示右端高档点亮后的整条密度矩阵与旋钮回弹，重新加载仍保留所选样式和 Max。
- 失败迭代如实记录：rc.1 首跑 `run-jvvrzW` 曾因新 canvas 挂载后立即采样，只捕获密度还在增长的入场帧（`lit=32, colours=3`），退出码 1。这次不是产品断言已达标；修订测试为在短超时内等待绘制达到同一 `lit > 100`、多色与前后帧哈希变化条件，再观察真实已密集的矩阵。保留下来的阈值测试了实际像素和动画，没有用截图替代、跳过或发送模型请求。被取代的失败/中间运行目录、隔离运行时与 pnpm 缓存已清理，仅在本文保留失败原因与结论。

### 12.4 视觉审查与限制

- 主代理直接查看最终 rc.1 的四项设置页和涟漪峰值，以及 rc.3 的拖动高点与释放后 apex 截图。1280×900 深色桌面中，设置四张单选项完整可辨，未出现旧三卡的空白或溢出；紧凑面板可读到「思考强度」、已提交值和轨道内档位标签。拖动中右端由亮点逐步形成密网格，释放后全轨高密点阵，旋钮、刻度和状态项仍清晰。短脉冲峰值可见旋钮周围的同心光环、亮点星屑与轨道高光，不再是被采样为几乎静止的首帧。颜色受实际 DSH 深色令牌控制，峰值在截图里呈中性白/灰高光，不能把它描述成固定橙色或上游逐像素复刻。
- 视觉证据用于确认构图、可读性、密度和可见反馈；没有取得逐帧观感中的所有峰值，没有做主观数值评分，也没有在 Firefox、Safari、真实手机或所有缩放/主题组合上重验。原生 `fire`/`native`/`claude` 和减少动态效果的回归由同一测试运行中的断言与现有截图支撑。

### 12.5 活动 desktop profile 安装与验收边界

- 20:12 通过宿主 `plugin_manager(action="install_bundle")` 安装上述持久 r5 tgz。回执：`stage=enable`、`target=@txc2768651338/dsh-effort-slider`、`version=0.6.0`、`enabled=true`、`changed=true`、`application=applied`、`warnings=[]`、`packageResult.exitCode=0`、`truncated=false`；操作日志 `<active-DSH-profile>\.plugin-manager\logs\operation-k6ltBL\pnpm.log`。pnpm 记录 `Packages: +1 -16`、`Done in 6.1s using pnpm v11.28.5`，无重启步骤。
- profile `package.json` 的 scoped 依赖现指向 `file:<local-path-redacted>`；20:15 只读 `plugin_manager(list_plugins, offset=298, limit=20)` 返回 `include:ui-effort-slider`、`moduleName=@txc2768651338/dsh-effort-slider`、`enabled=true`、`fiberPhase=active`、`patchId=ui-effort-slider`。`cordis.patch.yml` 中生效条目仍为 scoped 包及 `sliderStyle: claude`；这是安装前已有的用户选择，本轮没有替用户改档或重置它，无 scoped 旧包条目保持历史禁用。
- `<active-DSH-profile>\node_modules\@txc2768651338\dsh-effort-slider\lib\` 中实际安装的三个文件与 §12.2 哈希逐字节一致，确认替换为 r5。回执是安装及应用层的证据；本代理未能对 r5 活动 desktop 窗口做真实点击复核：本次 CUA 选择 DSH NEXT 时返回 `APP_ACCESS_TIMED_OUT`（等待用户授权超时），按规则停止，没有重试或绕过。因此 §9–§10 的旧桌面窗口验收只对应 r3，§12.3 的 r5 交互证据来自隔离真实 DSH Web；若正在使用的桌面窗口仍显示旧设置，请先重载或重启应用，再按需要的档位检查。此限制不冒充 r5 已在活动桌面人工验收。

### 12.6 清理与保留

- 20:17 仅删除本轮确认创建的临时项：两份隔离 `runtimes`、rc.3 `process-temp`、被取代的 rc.1 `run-jvvrzW` / `run-f4TT9o`、rc.3 `run-V4LSpM`，以及 `<temporary-directory>` 中本轮五张裁剪图和最终测试日志。保留了最终两个 run 目录的截图/日志/发布包用于复核，保留项目源码、`lib`、README/许可/本记录、活动 profile 的 r5 与历史 tarballs。未清理测试前已存在的其他目录，未提交 Git。

## 13. 独立复核后的最终修订（r6 reviewed，2026-12-18 20:23–21:20）

### 13.1 复核发现与修订

- 只读子代理审查了样式切换、配置引用、RippleRange 生命周期、无障碍、测试和产物。发现两项真实的取消同步边界：按住拖动预览另一档时，如果所在模型被切换或目录暂时不可用导致控件禁用，内部手势虽取消，旋钮的可见值可能停在未提交预览；若新模型或恢复后的目录仍沿用同一个 effort ID，原来的“同 effort 即同步”判断也可能不再回写可见值。原回归提前断言取消，未等待反馈层清除后再确认；还缺少“同 effort ID 的另一模型”和“目录丢失再恢复”的覆盖。
- `src/client/effort/RippleRange.tsx` 的取消通知与手势清理现在通知父层恢复实际生效值；`src/client/effort/EffortPanel.tsx` 的投影同步键纳入 provider、model、effort ID 和目录列表，并排除正在拖拽的手势覆盖。取消时清空已同步标记并恢复 applied raw，使换模型、目录禁用和恢复都不会展示未写入的档位。
- `test/client.smoke.mjs` 先真实等待旧的高档脉冲清除后，再确认重选同一已提交档既不重复写入也不重播；新增拖拽到低档预览后切到同高 effort ID 的另一模型、恢复原模型、目录暂时为空而禁用及恢复目录的断言，检查可见值、ARIA 和无禁用加载闪烁。`test/live-profile.spec.mjs` 的减少动态效果段在保持期间留出反馈层清除时间，确认真实环境不残留脉冲。
- 最终真实验证还发现并修正两处测试自身的竞态，不把它们记成产品通过：320 px 面板定位断言只等宽度改变、未等 ResizeObserver 下一帧重新对齐；更新为先等“宽度足够且右缘对齐菜单锚点”再测量。rc.3 的配置断言直接在并发原地写入的 YAML 数组上访问 `.config`，短暂缺少 section 时抛出 TypeError；更新为可选链，并让 `waitProfile` 对瞬时截断/不完整读取重试至超时。最终持久化的 `cordis.patch.yml` 确实含 `sliderStyle: claude`，四轮实际结果见下。

### 13.2 最终静态检查、自动化与构建

- 21:15 在本轮最终源码和测试上依次运行 `node --check`（Client smoke、live spec）、`pnpm typecheck`、`pnpm test`：全部退出码 `0`。最终完整套件输出包含 `ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`；验证了上述取消恢复、同模型目录禁用/恢复、同 ID 模型切换、键盘与减少动态效果，以及原有设置页、样式隔离、焦点/窄视口等回归。jsdom 中的 Canvas 替身只用于接口/状态断言，不代替真实浏览器证据。

- 最终构建产物（21:19 核对，均为 r6 reviewed）：

  | 文件 | 字节数 | SHA-256 |
  | --- | ---: | --- |
  | `lib/client.js` | 143,477 | `2DBACAD416793D9D2DDE078A24643B06B680BF345055868C538A07B83F2D438E` |
  | `lib/client.js.map` | 58,940 | `B3DED53823704F54491786AA3BC325C311220BED0DA41E2B4E19691FB447B769` |
  | `lib/index.js` | 20,196 | `3EDE493B6A4C9657637C20F2F55ED71066723E4CC823EEB3E9BCCE6FC968D039` |

- 最终归档 `txc2768651338-dsh-effort-slider-0.6.0.tgz` 为 **78,316 bytes**，SHA-256 **`D425933029B4168A95BDBB676D7D7AEE09370D33BAD295E5B294B1369FC52BD1`**。两份最终成功运行各自由实际 `prepack`/`npm pack` 生成此归档，SHA-256 相同。持久副本为 `<active-DSH-profile>\local-packages\txc2768651338-dsh-effort-slider-0.6.0-ripple-matrix-r6-reviewed-20261218.tgz`；r2–r5 等历史归档均保留未覆盖。

### 13.3 最终真实 DSH 浏览器 E2E

- 21:10 rc.3 与 21:14 rc.1 分别最终通过，退出码均为 `0`：`ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`、`ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。最终证据目录分别为 `<isolated-workspace>\live-dsh\0.3.0-rc.3\run-Vf0iYD` 与 `<isolated-workspace>\live-dsh\0.3.0-rc.1\run-qIkjJC`，各保存 `latest.json`、真实截图、运行日志与打包 tgz。两份回执中 `hostProvisioning`、`scopedClientBoot`、`sliderStylePersistence`、`liveSliderStyleSwitch`、`nativeEffortPicker`、`claudeStyleReload`、`lightTheme`、`darkTheme`、`ultraNarrowViewport`、`rippleStyleReload`、`ripplePointerClick`、`rippleDragApex`、`rippleReducedMotion`、`modelPreserved`、`mouseSelection`、`outsideClick` 均为真，`browserErrors: []`。真实操作覆盖四项设置、实际保存与回读、样式热切换、fire/native/claude/ripple 的挂载/清理、键盘/真实指针拖拽与焦点、浅深主题、窄视口、减少动态效果和重载后的选择持久化；未发送模型生成请求。
- 最终 `ripple` 真实点击的 Shadow DOM 快照，两种版本均有 10 个运行中的 WAAPI 动画与 8 个星屑：rc.1 `washOpacity=0.764535`、`beamOpacity=0.883254`、`haloOpacity=0.483898`；rc.3 `washOpacity=0.547899`、`beamOpacity=0.732033`、`haloOpacity=0.643866`。rc.1 拖动 MAX 预览与释放后的 apex 通过；rc.3 的拖动预览、释放 apex 和持久化亦通过。数值取自实际计算样式，仅证明该快照时刻这些反馈层确实可见，不声称每个动画全程保持正 opacity。
- 最终通过的截图经主代理直接查看：rc.1 浅色设置页四项名称和说明完整清晰可辨；深色低档点击可见旋钮周围同心光环与高光；拖动到右端时点阵右侧亮起而顶部仍显示松开前已提交的 Medium；rc.3 释放后 `ripple-apex.png` 显示完整高密点阵与顶部 Max。没有把峰值瞬间的中性高光误写成固定橙色，也没有声称上游逐像素复刻。

### 13.4 活动 desktop profile 最终安装与限制

- 21:16 通过宿主 `plugin_manager(action="install_bundle")` 安装上面的 r6 持久 tgz，实际回执 `stage=enable`、`target=@txc2768651338/dsh-effort-slider`、`version=0.6.0`、`enabled=true`、`changed=true`、`application=applied`、`warnings=[]`、`packageResult.exitCode=0`、`truncated=false`。日志为 `<active-DSH-profile>\.plugin-manager\logs\operation-ibNnyn\pnpm.log`；无需重启。活动 profile 的 `<active-DSH-profile>\package.json` 依赖已指向 `file:<local-path-redacted>`。
- 21:17 核对 `<active-DSH-profile>\node_modules\@txc2768651338\dsh-effort-slider` 实际安装的文件：`lib/client.js` SHA-256 `2DBACAD416793D9D2DDE078A24643B06B680BF345055868C538A07B83F2D438E`、`lib/index.js` `3EDE493B6A4C9657637C20F2F55ED71066723E4CC823EEB3E9BCCE6FC968D039`，均与工作区 r6 一致；版本为 `0.6.0`。安装回执与文件核对证明当前 scoped 包已更新，未来新开/重载的会话会由该 profile 加载此版本。
- 仍未完成 r6 在活动 desktop 窗口的人工点击复核：本次作业没有获得可用桌面授权（此前返回 `APP_ACCESS_TIMED_OUT`，按时限停止）。因此不把隔离真实 DSH Web 的完整交互证据冒充活动桌面 Electron 逐项验收，也不声称当前已打开的旧会话一定已热重载；如需在活动应用验证，先重载/重启后从「设置 → 滑块样式」选择「涟漪矩阵」并用模型菜单的「推理等级」检查。未复测 Firefox、Safari、真实手机或全部 GPU/缩放组合，未做主观数值评分。

### 13.5 清理与保留

- 最终只删除经绝对路径校验、本轮创建的临时/被取代项：`runtimes` 下重新安装的两份隔离运行时；rc.1 `run-BIZFoa`（定位竞态修正后的中间成功）、失败迭代 `run-j38Sdo` 与 rc.3 `run-srxrFK`；以及 `%TEMP%` 下本代理命名 `dsh-effort-r5-final-*.log` 的测试日志。保留最终 rc.1 `run-qIkjJC`、rc.3 `run-Vf0iYD` 的截图/回执/归档，也保留 §12 的初版 r5 证据 `run-wH46MT` 与 `<legacy-isolated-workspace>\live-dsh\0.3.0-rc.3\run-4bbJT4`。
- 保留本项目全部源码、测试、`lib`、README/许可/验证记录、活动 profile 的最终 r6 归档及历史 tarballs。没有删除不属于本轮确认创建的目录，没有重写历史归档，也没有提交 Git；当前变更仍为工作区改动。

## 14. Ripple 配色按用户参考修正（r7，2026-12-19）

### 14.1 样式范围与颜色

- 根据用户反馈“颜色不对啊，参考的颜色是如图这样的”（m02085）及其浅、深主题截图（m02123、m02119），仅调整第四种 `ripple` 外观。`src/client/effort/EffortPanel.tsx:510-514` 仅当 `sliderStyle === 'ripple'` 时附加 `.ripple` 类；`src/client/effort/effort.module.css:98-100` 把新调色令牌限定于 `.claude.ripple`，深色覆盖还要求 `body[data-ds-dark-theme]`，原 `claude`/矩阵滑块、`fire` 与 `native` 样式没有套用这些重映射。
- 亮色实时计算值：卡片 `#fff`，边框/凹槽 `#e9e9e9` / `#ebebeb`，字色 `#70696b`，矩阵主色 `#b2644b`，闪光 `#ebb8a8`，旋钮 `#f9e7e1`。暗色：卡片/凹槽 `#232323` / `#343434`，说明文字 `#beb6b8`，矩阵主色 `#e29075`，闪光 `#ebb8a8`，旋钮 `#f9e7e1`。两种主题都保留珊瑚至暖浅色渐变，矩阵主色覆盖宿主主题色，避免浅色模式出现灰色矩阵。

### 14.2 静态、构建与真实隔离浏览器验证

- 在最后一轮源码修改后于 2026-12-19 15:16 重新运行 `pnpm typecheck`、`pnpm test`，两者均退出码 `0`；测试覆盖包配置/确定性构建、Host、Host apply 与 Client smoke。生成交付包时 `prepack` 也实际执行 `pnpm build` 与 `test/package-config.spec.mjs` 并通过；Client 产物为 `146.12 kB`，source map `58.96 kB`。更早的一次静态尝试因 PowerShell 重定向参数 `-Append` 传入 `tsdown` 而报 `CACError: option -d, --out-dir <dir> value is missing`，exit 1；这是命令调用错误，不是源码构建结果，已由上述正确调用与通过结果取代。
- 真实隔离 DSH `0.3.0-rc.1` 的 `test/live-profile.spec.mjs` 退出码 `0`，输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`，`browserErrors: []`。覆盖 SettingsForms 实际保存、样式持久化与重载、OFF/中档/MAX 真鼠标点击/拖动、键盘、减少动态效果、超窄视口与实际浅/深主题切换。没有发送模型生成请求。
- 当时的隔离机器回执记录真实计算样式与矩阵像素检查通过：暗色 236×26 画布 `lit=3100, coral=2160, ramp=2152`；亮色 `lit=472, coral=212, ramp=212`。断言同时要求不透明像素处于红>绿>蓝的珊瑚色域，并接近从 accent 到 flash 的实测 RGB 渐变，避免只凭画布存在或有像素就判色彩正确。亮色点阵密度明显低于暗色；目前无密度相等/逐像素参考图断言。该机器回执随临时测试目录一并清理，文字证据保留于本节。
- 人工读取隔离浏览器截图，浅色与深色顶档均可见暖白旋钮、珊瑚矩阵；测试时截图分别为 `ripple-light-apex.png` 与 `ripple-apex.png`，机器回执和测试日志当时保存在专用隔离任务目录，现按 §14.4 清理。主题验证通过设置切换和重新加载；本轮没有独立断言 Ripple 在不重载页面时响应实时主题切换。

### 14.3 打包与活动 desktop profile 应用

- 活动 profile 安装的归档 `<active-DSH-profile>\local-packages\txc2768651338-dsh-effort-slider-0.6.0-ripple-colors-r7-20261219.tgz` 为 `79,091` bytes，SHA-256 `CEECEE0155E39E42892AE4529556047E631AE9F962A1B08B055C031710D8CB1C`；安装时与任务目录交付副本哈希相同。使用 `plugin_manager(action="install_bundle")` 安装，实际回执 `application=applied`、`packageResult.exitCode=0`、`version=0.6.0`、`enabled=true`、`changed=true`；依赖与 lockfile 指向这个新归档。任务目录副本现已按 §14.4 清理，活动 profile 安装仍保留。
- 当时的隔离 rc.1 E2E 使用归档 `run-smoOg7\txc2768651338-dsh-effort-slider-0.6.0.tgz`，大小 `78,813` bytes、SHA-256 `F4B09B5DD97D4BE9DA6B17740D5546EE105D505B7D9C7CBD2B191C38AF5D246E`，与最终归档字节不同：两包内 `package/lib/client.js`（146,124 bytes）及 `package/lib/index.js`（20,196 bytes）哈希相同；`package/package.json` 仅有 `packageManager` 与 `scripts.prepack` 两处不同（最终归档 hash `52DE189E97DE2F124589E23009258F9E9658F3896D39E153EFF70B6FBEAEF99F`；E2E 归档 hash `BE52152CBE0D42187500325A11F8A1E4F1846C243832FF02798228B545CD25F8`），归档差异来自打包元数据，不是运行时包代码。故 E2E 证明同一运行时代码通过真实宿主流程，但没有验证字节完全相同的最终归档；最终归档另经独立安装 receipt 成功应用到活动 profile。隔离归档已随测试目录清理。
- 安装后核对 `<active-DSH-profile>\node_modules\@txc2768651338\dsh-effort-slider\lib\client.js` SHA-256 为 `26D4578189C0DEE376D1A7B0872972DA143670253C3BB8675B172CBBB7E4F5FE`，与工作区一致；`lib\index.js` 哈希也与工作区一致。运行时清单 `include:ui-effort-slider` 为 `enabled=true`、`fiberPhase=active`，无需重启以注册插件。
- 安装回执同时带有一条不相关的 `envoy-mcp` 初始连接/工具同步超时警告；`plugin_manager` 的安装与应用仍为成功，不能把该警告解读成滑块包失败。插件已装入活动 profile，但本轮没有在现有 Electron 窗口做视觉点击验收（之前桌面访问超时后未绕过）；隔离 rc.1 浏览器画面和运行时清单不能冒充活动窗口截图。独立复核未发现明确的样式隔离或交互回归；仍未覆盖 Firefox/Safari/手机、矩阵明暗密度一致性、逐像素参考图相似度、无重载实时切换主题，且当前测试的 computed color 解析对 `color(srgb ...)` 格式未验证。测试-owned 隔离 DSH server 已停止，任务产物在 §14.4 清理；未提交 Git。

### 14.4 隔离测试产物清理

- 清理范围仅为 `<color-test-workspace>` 这一专用隔离/恢复目录；该目录只包含本任务的隔离运行时、浏览器 profile/缓存、隔离测试副本、截图、机器回执、日志、临时包和恢复检查记录。活动安装的最终归档与模块位于 `<active-DSH-profile>\local-packages\`、`<active-DSH-profile>\node_modules\`，不在清理范围；项目源码和本验证文档也不在清理范围。
- 清理前确认目录解析路径与指定绝对路径完全一致；递归检查发现 7 个 reparse-point junction：6 个 pnpm store 项目链接指向同一任务目录中的隔离 `live-dsh\0.3.0-rc.1\run-*\home\profiles\web`，1 个 Windows INetCache 链接指向该任务目录中的 cache；没有链接目标落到任务目录之外。测试 server/测试进程已结束。
- 已逐一解除上述 7 个已核实的目录 junction（不遍历链接目标），确认各目标仍存在于任务目录内，然后删除专用任务目录。删除后复核：`<color-test-workspace>` 不存在，活动 profile 最终归档仍为 79,091 bytes、SHA-256 `CEECEE0155E39E42892AE4529556047E631AE9F962A1B08B055C031710D8CB1C`；已安装 `lib\client.js` 仍为 146,124 bytes、SHA-256 `26D4578189C0DEE376D1A7B0872972DA143670253C3BB8675B172CBBB7E4F5FE`。隔离测试产物清理完成，保留活动 profile 与项目源码；本验证文档是唯一保留的任务测试记录。

### 14.5 后续活动桌面只读复核

- 2026-12-19 16:56–16:59 对活动桌面进行只读观察，没有点击、输入、切换窗口、刷新、重启或改文件。DSH NEXT 窗口在后台且 UI 树只暴露窗口级按钮；前台「红果免费短剧」窗口遮挡 DSH 主内容，当前画面没有可读的设置页、滑块样式选择器或 Ripple 面板。因此这次**无法验收活动桌面窗口中的当前配色**，也不能从遮挡状态推断插件未安装/未生效；没有绕过遮挡或抢占前台。
- 本次仅复核交付状态：活动 profile 归档仍为 79,091 bytes，SHA-256 `CEECEE0155E39E42892AE4529556047E631AE9F962A1B08B055C031710D8CB1C`；安装目录 `lib/client.js`（146,124 bytes）与工作区产物 SHA-256 都为 `26D4578189C0DEE376D1A7B0872972DA143670253C3BB8675B172CBBB7E4F5FE`，`lib/index.js`（20,196 bytes）两处 SHA-256 都为 `3EDE493B6A4C9657637C20F2F55ED71066723E4CC823EEB3E9BCCE6FC968D039`；归档可正常读取。隔离测试目录仍不存在。
- 主题的真实操作与像素证据仍来自 §14.2 的隔离 DSH 浏览器 E2E；本节只记活动桌面未能独立复核，不把两种验收表面混为一谈。若要求核对当前 Electron 画面，需先让 DSH 内容可见并授权继续观察；本轮未执行该步骤。

### 14.6 后续短暂可见的活动桌面状态

- 2026-12-19 17:09:39 的一次只读截图中，活动 DSH 设置里的“滑块样式”页面短暂清晰可见，第四项“涟漪矩阵”显示为选中；深色主题下该项的缩略图呈暖色点阵。此证据可确认当时设置页显示该样式被选中，但没有打开 Effort 面板，也没有验证实际旋钮/矩阵渲染色值，不能替代 §14.2 的真实亮暗主题 E2E。
- 17:10:10 后，截图显示界面已由外部操作切换至“聊天背景”，不再能观察滑块样式；本代理没有点击、输入、切换或尝试恢复原页面，并停止后续桌面操作。因此浅色桌面主题、展开后的行内色彩以及当前实时 Effort 面板仍未独立验收。

## 15. v0.7.0 Ripple 发布候选回归与归档核验（2026-12-19）

### 15.1 源码回归

- 修正 Ripple 拒绝写入后的同档重试：同步的 `appliedIndex` 现在只代表模型目录实际已应用档位；用户拖动/键盘时的 `displayIndex` 不再冒充已提交状态。测试先拒绝第一次写入，再对同一档位重试并断言提交值实际变为 `ultra`，随后还原到原档位。
- 在工作区 `<project-root>` 上于 2026-12-19 18:56 再次执行 `pnpm test` 与 `pnpm typecheck`，两者均退出码 `0`。测试涵盖包配置、双检出构建确定性、Host、Host apply 与 Client smoke；回归输出包含 `ALL SMOKE CHECKS PASSED` 和同档重试成功断言。命令输出中的 Node 附加证书告警指向本机缺失的 `sc302-ca.pem`；当前本地类型检查与测试仍通过，告警不是源代码故障证据。
- 本轮再次运行第一层静态模式搜索：`src/` 未发现 `child_process.exec/execSync`、`new Function`、`eval`、`dangerouslySetInnerHTML`、动态 `innerHTML` 或 `fetch` 汇聚点。第二层轻量语义扫描与第三层跨文件深度扫描按用户选择未执行；未将此表述为完整安全审计。

### 15.2 npm 归档预检

- `npm pack --ignore-scripts --dry-run` 列出 8 个文件：`LICENSE`、`README.md`、`THIRD_PARTY_NOTICES.md`、`cordis.patch.yml`、`package.json`、`lib/index.js`、`lib/client.js` 与 `lib/client.js.map`。归档入口 `lib/index.js`、`lib/client.js` 通过 `node --check`；归档 `package.json` 名称和版本核对为 `@txc2768651338/dsh-effort-slider@0.7.0`。
- 初次打包记录为 79,198 bytes，SHA-256 `86EB61779FCB74BDBF6C724B3BE9BB3600360CE631D9009C6C9A07DAA86570F1`；最终发布归档经重打包后为 79,245 bytes，SHA-256 `A70210F15AB484A6E54740AB0BD90A0587182DCC9A8764C0213C2946D2858AF7`，以 §15.4 记录的当前归档为准。打包输入改变后须重新打包并重新计算。
- 当前 `package.json` `files` 包含 `lib`、`cordis.patch.yml`、`README.md`、`LICENSE` 与 `THIRD_PARTY_NOTICES.md`。`docs/lang/` 翻译未纳入 npm 归档；GitHub 源码提交包含这些翻译文件。

### 15.3 远端发布门禁状态

- 已确认 origin 为 `https://github.com/2768651338/dsh-effort-slider.git`，仓库公开，当前分支 `main`，本地 HEAD 为 `b00eb170e7e355fc19a89ac5ba6ac5b103498fb5`，本地与 `origin/main` 当时没有 ahead/behind；GitHub CLI 登录为仓库 owner。远端 main 读回 SHA 与该 HEAD 一致，v0.7.0 tag 与 Release 尚不存在。
- npm registry 对 `@txc2768651338/dsh-effort-slider@0.7.0` 的读回为 E404；`npm whoami --registry=https://registry.npmjs.org` 为 E401 Unauthorized。故本次不能声称 0.7.0 已发布，需由账号持有人恢复 npm 登录/凭据后再发布，并从 registry 读回 `version`、`dist.integrity`、tarball 与归档内容。
- 当时公开内容审计脚本因 `rg` 不可用未运行；该状态已由 §15.4 的审计重跑更新。提交、推送及创建/读回 GitHub Release 的新证据也以后续追加的 §15.4 为准。

### 15.4 发布审计与真实宿主回归（2026-12-19）

- `pnpm test` 与 `pnpm typecheck` 均退出码 `0`；SMOKE 输出包含 `ALL SMOKE CHECKS PASSED`。Smoke 回归覆盖拒绝写入后预览回滚、反向方向键和同档重试。
- `pnpm test:live` 在隔离 DSH `0.3.0-rc.1` Web profile 的真实 Chromium 会话退出码 `0`，输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。真实宿主设置持久化、键盘/鼠标档位选择、light/dark 配色、窄视口、Ripple 点击/拖动与重载持久化均通过；测试-owned DSH server 已停止。
- 官方 `audit_public_project.sh .` 经本机 ripgrep 与 Git Bash 重新运行，结果为 `Issues: 0`、`Warnings: 2`（`RESULT: review warnings, then continue`）。一项是仓库内 `node_modules` 的 1,025 个 pnpm symlink；逐项解析后 `OUTSIDE_OR_UNRESOLVED=0`，且它们被 `.gitignore` 排除。另一项是 Bash `/d/...` 与 Git `D:/...` 路径规范化不同导致的“nested repository”误报：原始 Windows 项目路径与 `git rev-parse --show-toplevel` 解析到同一目录。敏感文件名、常见 token/private-key 模式扫描未报 issue。该工具只做模式筛查，不代表完整秘密或安全审计。
- Release tarball `txc2768651338-dsh-effort-slider-0.7.0.tgz`：79,245 bytes，SHA-256 `A70210F15AB484A6E54740AB0BD90A0587182DCC9A8764C0213C2946D2858AF7`。包内含预期 8 个文件；manifest 为 `@txc2768651338/dsh-effort-slider@0.7.0`，入口脚本 `node --check` 通过。tarball 与校验文件保存在隔离任务目录，不进入 Git 源码提交。
- 审计与真实宿主 E2E 的原始日志保留在隔离任务目录，结论及退出码记于此；本记录不会把 Node `DEP0190` 与本机缺失附加 CA 文件的警告误报为测试失败。

### 15.5 发布前门禁快照（历史）

- 当前远端 `main` 与发布前本地 `b00eb170e7e355fc19a89ac5ba6ac5b103498fb5` 一致；尚未提交本候选。GitHub 已读回的 Latest Release 为 `v0.6.0`，远端 tags 列表中没有 `v0.7.0`。
- npm 仍读回最新版本 `0.6.0`；`npm whoami --registry=https://registry.npmjs.org` 返回 E401，`@txc2768651338/dsh-effort-slider@0.7.0` 读回 E404。须由包账号持有人恢复登录后，单独执行 `npm publish --ignore-scripts --access public` 并回传回执；此步骤成功前不得宣称 npm 已发布。
- 提交 SHA、GitHub `main` 远端读回、`v0.7.0` Release/tag 状态与附件 ID/字节数/摘要，以及 npm 最终 registry 读回将在发布后继续追加。若无法获得 npm 凭据，需保留已完成的 GitHub 阶段，并将 registry 发布标为未完成。

### 15.6 发布执行、追补 CI 与登录前状态（历史，2026-12-19）

本节取代并补齐 §15.5 的发布前待追加快照；§15.5 保留为创建远端 Release 前的事实记录。本节的 npm 阻塞状态是恢复登录前的记录，用户随后完成发布验证，最终发布读回见 §15.7。

- **GitHub 已发布**：提交 `58560bdbe92bf8c505694ed4aa6d9089b89bba27` 已推送到 `main` 并打为 `v0.7.0`。远端读回该 tag 指向同一提交；GitHub Release `v0.7.0` 为已发布、非草稿、非预发布（`https://github.com/2768651338/dsh-effort-slider/releases/tag/v0.7.0`），发布时间为 `2026-12-19T12:03:08Z`。Release 附件为包 `txc2768651338-dsh-effort-slider-0.7.0.tgz`（资产 ID `RA_kwDOT54uWM41_X13`，79,245 bytes，SHA-256 `a70210f15ab484a6e54740ab0bd90a0587182dcc9a8764c0213c2946d2858af7`）与 `SHA256SUMS.txt`（资产 ID `RA_kwDOT54uWM41_X14`，108 bytes，摘要 `d2c8893a0d52c8dc65873f8e6a00bfc580e8d9b437c54a1136fe4b43698dba25`）。这两个附件保留创建时内容，没有覆盖已发布资产或移动 tag。
- **Gating 追补**：首发提交的 CI run `50484905477` 未全绿；失败位于 rc.3 的 legacy 共装矩阵，两个插件共用 Host entry id `ui-effort-slider`，同时启用会令 ConfigForms 写入归属有歧义。产品源码未因该失败改写；后续提交 `579ec3c2b1299a7b47c4d13144ab8377fc01055b` 将 CI 矩阵统一为受支持的 scoped 单插件安装（`coinstall=0`），并更正 README 中对共装和宿主支持范围的描述。该提交后远端 `main` 读回为上述 SHA。已发布 tag 仍指向初始发布提交；后续只改 CI、文档说明与验证记录，不改变运行时源码或包版本。
- **追补 CI 已通过**：`579ec3c` 对应的 GitHub Actions run `50501679252`（`https://github.com/2768651338/dsh-effort-slider/actions/runs/50501679252`）终态 `completed / success`。Linux 宿主矩阵 `verify (0.3.0-rc.1, 0)` 与 `verify (0.3.0-rc.3, 0)` 均通过 typecheck、自动测试、构建、真实 DSH Web 插件安装及验证步骤。原始日志分别包含 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED` 与 `ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`；两个证据 artifact 为 `live-dsh-evidence-0.3.0-rc.1`（ID `17315312044`，609,063 bytes）和 `live-dsh-evidence-0.3.0-rc.3`（ID `17315495821`，610,948 bytes），均未过期。日志的 Node 20 弃用提示来自 action runtime，不是验证失败。
- **本机追补复核与限制**：2026-12-19 22:56 在工作区再次运行 `pnpm test`、`pnpm typecheck` 均退出码 `0`，SMOKE 日志含 `ALL SMOKE CHECKS PASSED`。§15.4 的本机 Windows rc.1 真实浏览器回归仍有效。为独立重跑本机 rc.3，先尝试 `pnpm test:live`，测试安装子进程在 600,000 ms 超时（`spawnSync cmd.exe ETIMEDOUT`，未进入宿主 UI）；随后两次任务自有的 rc.3 预安装都在落盘 42,571 个文件、477,453,059 bytes 后停滞。已终止身份核对为本任务的进程，没有把这两次安装停滞记成产品失败或本机 rc.3 通过；rc.3 真实浏览器通过的证据来自上述官方 CI。Windows 局部安装停滞的日志保留于发布任务目录，不混入公共源码提交。
- **npm 发布仍被凭据阻塞**：`npm whoami --registry=https://registry.npmjs.org` 返回 `E401 Unauthorized`，目标版本 `0.7.0` 在公共 registry 仍为 `E404`，当前可见 latest 为 `0.6.0`。因此不能声称 npm 已发布。最终修订候选归档已用 `--ignore-scripts` 重新打包并保存到隔离任务目录 `E:\dsh\Workspace\dsh-effort-slider-release-retest-20261219\release-candidate`：79,347 bytes，SHA-256 `39330334ff9e392ced9c8e57d6a5f1fe916e82eaeaf14879926f11713e392da2`，8 个预期文件，解包入口脚本语法检查通过；包含更正后的 README，GitHub/docs-only 追补不会改变其内容。恢复 npm 登录后可从包账号持有人环境发布该修订归档（`npm publish --ignore-scripts --access public <归档路径> --registry=https://registry.npmjs.org`），再读回 `0.7.0` 的 `version`、`dist.integrity`、`dist.tarball` 并核对归档字节与内容。

### 15.7 npm 发布成功与公共 registry 读回（2026-12-19）

- 用户恢复 npm 登录后，`npm whoami --registry=https://registry.npmjs.org` 返回 `txc2768651338`。直接发布候选归档时 npm 返回 `EOTP`，要求账号持有人在本机终端完成一次性验证；该验证码没有写入仓库、日志或回复。用户在终端完成验证并确认已发布后，以下结果由公共 registry 独立读回确认。
- `npm view '@txc2768651338/dsh-effort-slider@0.7.0' version dist.integrity dist.tarball dist.shasum --json --registry=https://registry.npmjs.org` 退出码 `0`：`version` 为 `0.7.0`，`dist.integrity` 为 `sha512-BJZ+9dZ62I9gwsFlmfb/F9zyyimyiFzuLJ47s1SsbVdey9cIyihlb2RtXxmeCgjsAFqCHt3Vmy+k7EZUThZZCg==`，`dist.shasum` 为 `21a548b0d1af395773f367ebfa3692c2d6ae9528`，`dist.tarball` 为 `https://registry.npmjs.org/@txc2768651338/dsh-effort-slider/-/dsh-effort-slider-0.7.0.tgz`。
- `npm view '@txc2768651338/dsh-effort-slider' version dist-tags time --json --registry=https://registry.npmjs.org` 退出码 `0`：包 `version` 与 `dist-tags.latest` 均为 `0.7.0`，`time['0.7.0']` 为 `2026-12-19T15:26:40.247Z`，`time.modified` 为 `2026-12-19T15:26:40.422Z`。
- 从公共 registry 用 `npm pack '@txc2768651338/dsh-effort-slider@0.7.0' --registry=https://registry.npmjs.org --ignore-scripts` 重新下载归档，退出码 `0`。下载文件 79,347 bytes，SHA-256 `39330334ff9e392ced9c8e57d6a5f1fe916e82baeaf14879926f11713e392da2`，SHA-512 与上述 `dist.integrity` 一致，且与 §15.6 保留的最终候选归档逐字节相同。下载读回文件保存在任务目录 `published-readback-f433adabd3a6453c894b4685611db0a2`；随源码公开的 GitHub Release 附件仍是创建 Release 时的原归档，二者区别仅为后者包含更正后的 README，运行时源码和版本不变。

### 15.8 本机 Windows 真实宿主复核：受支持的 scoped 单装（2026-12-20）

- **问题与范围**：针对首发 CI `50484905477` 的 `Settings save failed for sliderStyle=claude`，在 `main` 提交 `d1fdd5bca91cff43ea9e3bd1f54d17714db32fcc`、包 `@txc2768651338/dsh-effort-slider@0.7.0` 上复测当前支持的单插件 Windows 安装路径，宿主为公共 npm 新安装的 `DSH 0.3.0-rc.3`。本次没有重新核对 GitHub Actions 远端状态，也没有验证不受支持的旧包共装或重新运行本机 rc.1。
- **隔离与操作**：在工作区外任务目录 `E:\dsh\Workspace\dsh-effort-slider-save-retest-20261220` 创建独立 `DSH_HOME`、浏览器 profile、临时目录和打包归档，使用已有任务专属 npm 缓存，执行 `$env:DSH_TEST_VERSION='0.3.0-rc.3'; pnpm test:live`。测试通过真实宿主 Settings 表单切换样式；`fire → claude` 保存与回读、实时客户端同步、后续切回 `fire` 及重载均成功。`coinstalled: false`，无浏览器运行时错误；没有发送模型生成请求，没有触碰桌面 profile。
- **结果**：命令退出码 `0`，真实宿主日志含 `ok: a visible Settings section opens and saves the Claude slider style` 及 `ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`。隔离运行回执 `live-dsh\0.3.0-rc.3\latest.json` 记录 `dsh: 0.3.0-rc.3`、`package: 0.7.0`、`sliderStylePersistence: true`、`liveSliderStyleSwitch: true`、`claudeStyleReload: true`，并确认模型保持不变、键盘/鼠标档位选择及重载持久化通过。测试末尾主动恢复 `sliderStyle: fire`，因此落盘配置最终显示 `fire`，不是保存回滚。
- **判定**：在本次当前 scoped 单装范围内不能复现 `claude` 样式保存失败；首发失败的 rc.3 矩阵使用了 `coinstall=1`，同时启用共享同一 Host entry id 的旧无 scope 包，而后继 CI 已改为受支持的 `coinstall=0`（见 §15.6）。服务已停止，测试后工作树与 `lib/` 无变更，临时归档、截图和日志按隔离目录清理；本记录只覆盖上述宿主、平台与安装组合。

## 16. v0.7.0 Codex 辉光滑块与真实宿主验证（2026-12-20）

### 16.1 实现范围

- 第五种滑块样式 `codex`（设置页名称“Codex 辉光”）进入 Host 配置枚举、实时同步样式、桌面/窄屏面板与 DSH Settings。它复用原本的模型目录与档位写入协议，不新增模型请求路由，也不改变推理强度档位名称。
- 紧凑卡片使用宿主主题 token 与 DSH 菜单气泡定位：浅色为淡紫灰表面，深色为深灰表面；最高档显示蓝紫渐变轨道、主旋钮和 18 个漂移星点，非最高档只保留蓝灰进度填充与空轨道。可拖动或键盘调档，松开/提交才写入；拖动预览、越界或取消回弹、提交失败回滚、Home 恢复供应商默认值、End 直达最高档、重置按钮幂等以及“拖动中刷新目录不闪加载”均沿用共享写入器的语义。
- 布局、旋钮外观与星点灵感参考了公开仓库 `xinxing1708/DSH-Codex-Style` 0.3.0 的 MIT 实现；只在本插件中适配滑块与设置预览，没有安装该第三方主题包。许可与署名追加在 `THIRD_PARTY_NOTICES.md`，本插件仍为 BSD-3-Clause。动画遵守 `prefers-reduced-motion`：最高档静态保留紫光、星点与标题，关闭漂移、流动和粒子循环；切回普通档或卸载时清理动画与节点。

### 16.2 源码回归与构建

- 最终工作区执行 `pnpm test`、`pnpm typecheck`、`pnpm build`，三项退出码均为 `0`。`pnpm test` 依次通过 package-config、双路径确定性构建、Host、Host apply、Client smoke，输出包含 `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED` 和 `ALL SMOKE CHECKS PASSED`；`tsc --noEmit -p tsconfig.json` 与 tsdown 构建无错误。
- Smoke 新增 Codex 挂载、无障碍范围、默认值/重置、拖动预览与松手提交、取消回弹、Home/End/方向键、拒绝写入回滚、目录刷新保护、近距显示和 Settings 保存用例；Host 断言第五个枚举值与实时同步。测试 stderr 中 jsdom 缺少 canvas 的 WebGL 提示及刻意拒绝写入的日志属于负向夹具输出，不是失败。没有执行外部安全审计或新的人机审美评分。
- 最终构建产物 SHA-256：`lib/client.js` 为 `712D6EC59A99E5D5ADEFD58E99064914D769C5433F6AE2957C91BD86CA3C123B`（177,120 bytes），`lib/client.js.map` 为 `1B40F90EC49798C4C75939DC7B8AF5CF2C0C511CBE7F210C24A68C04651855DB`（70,016 bytes），`lib/index.js` 为 `EA35879646473CC72991EAA80F25C88F582ED936B6D7FB794EBC5849134AA542`（20,257 bytes）；与真实宿主测试装包的隔离 profile 内三份文件逐字节哈希相同。
- 包名与版本仍为 `@txc2768651338/dsh-effort-slider@0.7.0`，`engines.dsh` 未改变（`>=0.3.0-rc.1 <0.4.0-0`）；中英文主 README、其余语言 README 的同步记录和第三方声明随源码更新。本轮没有改版本号、发布 npm 或创建新的 GitHub Release。

### 16.3 隔离 DSH 0.3.0-rc.3 真实 Chromium 回归

- 在仓库外独立任务目录 `E:\Codex\Workspace\dsh-effort-slider-codex-20261220` 创建独立 `DSH_HOME`、浏览器 profile、临时目录与任务缓存，使用 `DSH_TEST_VERSION=0.3.0-rc.3 pnpm test:live`。最终任务成功退出，输出 `ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`；回执 `live-dsh\0.3.0-rc.3\latest.json` 指向 `run-QhaIdm`，记录 `dsh: "0.3.0-rc.3"`、`package: "0.7.0"`、隔离工作区、受支持的 scoped 单装 `coinstalled: false`、模型保持与既有样式回归通过、`browserErrors: []`。没有向真实模型发送生成请求，也没有操作活动桌面 profile 或 Electron 窗口。
- 真实 Settings 表单选择并保存 Codex 后，当前打开的滑块即时切换；指针拖到 Medium 时仅预览、不写目录，松手后才提交。真实键盘方向键、End、重置与 Escape 均工作，重载后设置与最高档保持。最终回执中 `codexStyleReload`、`codexPointerPreview`、`codexKeyboardReset`、`codexReducedMotion` 均为 `true`。
- 真实 computed style 摘要（`latest.json -> codexPalette`）：浅色 Max 卡片表面 `rgb(233, 236, 242)`、标题 `Max`、星点数 18、最高层与星点透明度 1；浅色 Medium 拖动预览为 `scaleX(0.5305)`，最高层与星点透明度 0，轨道留空。深色 Max 表面 `rgb(97, 102, 107)`、轨道 `rgb(62, 62, 62)`、填充 `rgb(76, 155, 254)`、标题 `Max`。减少动态效果时最高档仍保持静态星点与紫光，但流动、光晕和星点动画名均为 `none`，填充动画时长 `0s`。
- 调试初期一条断言假设浅色卡片必须是纯白，实际为宿主主题令牌 `rgb(233, 236, 242)`；最终仅把测试期望改为真实宿主主题表面，没有为迎合测试硬编码颜色。最终失败数为 0，全部旧样式与 Codex 断言均在该次运行通过。

### 16.4 截图留存与视觉复核

- 真实 Chromium 截图保存在任务运行目录：浅色 `codex-light-max.png` 与深色 `codex-dark-max.png` 为 256×112 面板裁图；`codex-light-drag-medium.png` 与 `codex-light-medium.png` 为拖动与空轨道对照；`codex-light-max-page.png` 与 `codex-dark-max-page.png` 为 1280×900 整页。人工查看截图后确认：浅色面板为真实淡紫灰卡片，紫色 Max 标题、蓝色旋钮、蓝到淡紫的轨道与星点可见；Medium 为灰蓝标题/旋钮与未填充的灰轨道；深色面板在暗灰表面正确着色，下拉层位于 Effort 行下方且无裁切。键盘 End 后的蓝色描边是焦点可达性的可见反馈，不是样式错位。
- README 新增 `assets/screenshots/slider-codex.png`，由真实 `codex-light-max-page.png` 居中裁切后等比缩至 820×360（与既有四张截图同规格），保留 DSH 标志、输入区和展开的模型菜单/Codex 卡片。文件 51,916 bytes，SHA-256 `E57A9C1E84D405E427D2F9DC211807CE1815328ACE8F2A62E2A5B45DA10B543A`；这是真实界面截图，不是生成的效果图。原始任务运行截图、日志、临时归档在记录后清理，不进入 Git 历史；仓库只保留此 README 截图与本节验证结论。

### 16.5 实际覆盖与限制

- 真实宿主证据只覆盖 Windows 上隔离的 DSH `0.3.0-rc.3`、默认 Chromium 与受支持的 scoped 单插件安装。未重新运行真实 rc.1，未验证旧包共装、Firefox/Safari 或其他平台，也未在现有 Electron 活动桌面窗口里点击该样式；类型检查和源码回归通过不替代这些未验证组合。
- 视觉复核确认布局、文字、亮暗主题观感与交互反馈符合实现预期，但没有逐像素对照参考仓库或给出电影级/设计奖项评分。后续变更样式、动画、主题令牌或档位写入后，应重新执行对应 smoke 与真实宿主回归，不能沿用本节旧回执。

## 17. Codex 流光参考观感精修与真实宿主复验（2026-12-20）

### 17.1 参考核对与本次精修

- 本节记录 §16 初版集成之后的观感校准；§16 的构建哈希、截图和旧回执保留为历史证据，不再代表当前 `codex` 外观，涉及视觉令牌、截图和验证结果的结论以本节为准。本次没有新增样式、配置项或依赖，也没有修改版本号、模型目录/写入协议、原四种外观或它们的默认行为。
- 核对对象为用户提供的公开仓库 `xinxing1708/DSH-Codex-Style`，本地只读检出固定到提交 `8e98d6c75dd8d6fe3fc10d5cc22796ee2ea43d49`，读取了许可、`ReasoningSlider.tsx`、相关样式、`reasoning-modal.module.css` 与设置默认值。参考包未安装到 DSH profile，未整体复制其组件或其他主题界面；本插件仍由 `src/client/effort/codex-slider.tsx` 与 `codex.module.css` 独立适配共享模型目录和无障碍滑块。署名与 MIT 许可保留在 `THIRD_PARTY_NOTICES.md`。
- 卡片按参考的亮/暗观感重做：浅色为 `#fff` 白色表面、`rgba(0, 0, 0, 0.12)` 细描边、`#0d0d0d` 正文、`#898989` 次要文字、`#2b68cb` 蓝色强调和 `#7744c4` 最高档标题，外投影为 `0 8px 24px rgb(0 0 0 / 0.10)`；深色为 `#2d2d2d` 炭灰表面、`rgba(255, 255, 255, 0.08)` 描边、`#fcfcfc` 正文、`#4c9bfe` 蓝色强调、`#b98cff` 最高档标题，外投影为 `0 16px 32px -8px rgb(0 0 0 / 0.19)`。圆角为 16px、内边距 12px；旧版大面积淡紫灰/蓝灰表面和蓝描边旋钮已移除。白色圆钮使用 `0 1px 4px rgb(0 0 0 / 0.47), 0 0 0 1px rgb(0 0 0 / 0.06)` 的分层阴影，悬停增强阴影并轻微放大；重置按钮为右上角 22×22px、6px 圆角热区，距卡片外边缘 9px。
- 动效按同一参考节奏拆分：填充与圆钮位置使用 `cubic-bezier(0.22, 1, 0.36, 1)`、140ms，圆钮悬停使用 `cubic-bezier(0.2, 0.8, 0.2, 1)` 与 `ease`；最高档叠层 180ms 渐显，18 颗星点独立漂移，流光与紫色辉光分别循环。装饰节点在离开最高档或卸载时清理；`prefers-reduced-motion` 下关闭流光、辉光、星点及填充动画并保留静态最高档渐变与星点。键盘焦点保留 2px 可见描边，这是本插件对参考 `outline: none` 的有意无障碍增强。
- 最高档表现改为由实际档位标识 `level?.id === 'max'` 驱动，不再从“最后一个停靠位”推测最高档。目录重排或最后一项实际是非 `max` 档时仍保持普通蓝色轨道且不创建放射粒子；中间位置若当前档位确实是 `max` 则仍进入最高档。指针按下后仅即时预览，松手才提交；键盘方向键、Home/End 与重置继续经共享写入器保存，取消、模型切换、目录刷新或写入失败沿用既有回滚语义。

### 17.2 源码回归与最终构建

- 最终源码执行 `pnpm build`、`pnpm typecheck`、`pnpm test` 均退出码 `0`。`pnpm test` 覆盖 `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED` 和 `ALL SMOKE CHECKS PASSED`；另单独执行 `node test/build-determinism.mjs` 验证两个不同检出路径的构建逐字节一致。测试 stderr 中缺少 jsdom canvas/WebGL 环境的提示及刻意拒绝写入的日志是既有负向夹具输出，不是失败。
- 新增 smoke 断言覆盖：普通档保留蓝色填充而无最高档叠层；只有 `id === 'max'` 激活紫色外观与 12 枚放射粒子；最后一项为非 `max` 时不误亮也不创建粒子；目录重排后普通档不继承旧最高档外观；内置样式表包含参考亮暗令牌、分段缓动、重置几何和减少动态回退；原有拖动取消、键盘、重置、失败回滚与实时样式切换回归继续通过。`test/live-profile.spec.mjs` 同步增加真实浏览器下的指针预览/松手提交、键盘与重置持久化、最终计算样式和重载检查。
- 最终构建哈希与大小：`lib/index.js` 20,257 bytes，SHA-256 `EA35879646473CC72991EAA80F25C88F582ED936B6D7FB794EBC5849134AA542`；`lib/client.js` 176,802 bytes，SHA-256 `EE62D5B2B710AFA8DCF4BF6E55F52AD3794A426E860AED27CE5B4596796B3335`；`lib/client.js.map` 70,073 bytes，SHA-256 `900FE62406AC822957C2CB7B35D6675D825FB70FDAA381D13A589921729BEBC7`。三份文件均与 §17.3 真实宿主安装目录中的副本逐字节相同。
- 包名与版本仍为 `@txc2768651338/dsh-effort-slider@0.7.0`，`engines.dsh` 仍为 `>=0.3.0-rc.1 <0.4.0-0`。中文主 README 与英文 README 已按当前外观、最高档判定和无障碍差异更新；日、韩、德、西、葡、俄文 README 保留 2026-12-20 的待同步说明并指向中英文主版本，其概览仍不与本次结果冲突。本轮未执行 git 提交、npm 发布或 GitHub Release 更新。

### 17.3 隔离 DSH 0.3.0-rc.3 真实 Chromium 复验

- 最终构建完成后，在仓库外任务目录 `E:\dsh\Workspace\dsh-effort-slider-release-retest-20261219` 中使用独立 `DSH_HOME`、浏览器 profile、日志、临时目录与任务缓存，设置 `DSH_TEST_VERSION=0.3.0-rc.3` 运行真实宿主回归。`latest.json` 指向 `run-CTX9pK`，退出码 `0`；回执记录 `dsh: 0.3.0-rc.3`、`package: 0.7.0`、`coinstalled: false`、`browserErrors: []`。该回归未操作活动桌面 profile，也未向真实模型发送生成请求。
- 最终日志 `live-refinement-1.log` 输出 `ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`，其中本轮到 Codex 断言全部通过：`a real Codex pointer drag previews Medium without writing, then commits only on release`；`Codex keyboard selection and its reset control persist the expected efforts`；`Codex reference light/dark tokens, easing, geometry and reduced-motion all hold in the real host`；`Codex appearance and MAX survive a full real DSH reload`。Fire、Matrix、Ripple、Native 及真实 Settings 样式同步的既有检查也继续通过；Codex 从 Settings 切换后即时生效，重载后外观与档位保持。
- 回执 `codexPalette` 的真实 computed style 与本次设计一致：浅色 Max 卡片表面 `rgb(255, 255, 255)`、边框 `rgba(0, 0, 0, 0.12)`、标题 `rgb(119, 68, 196)`、填充 `rgb(43, 104, 203)`、轨道 `rgb(229, 228, 228)`、圆钮 `rgb(255, 255, 255)` 且无蓝色描边，最高档叠层与星点透明度均为 `1`，18 颗星点和流光运行中。浅色 Medium 标题/填充为 `rgb(43, 104, 203)`，填充变换 `scaleX(0.5305)`，不含最高档辉光且星点透明；深色 Max 表面 `rgb(45, 45, 45)`、填充 `rgb(76, 155, 254)`、轨道 `rgb(62, 62, 62)`、标题 `rgb(185, 140, 255)`，次要文字 `rgba(255, 255, 255, 0.5)`、模型按钮 `rgba(255, 255, 255, 0.62)`。
- 真实宿主读数确认卡片圆角 `16px`、重置按钮 `22×22px`、圆角 `6px`、距上/右各 `9px`，填充和位置时序为 `cubic-bezier(0.22, 1, 0.36, 1)`，圆钮为 `cubic-bezier(0.2, 0.8, 0.2, 1), ease`。减少动态效果场景 `codexReducedMotion: true`：最高档渐变的星点/叠层透明度为 `1`，但流光、紫色辉光、星点动画名均为 `none`、填充时长 `0s`、时序为 `ease`。键盘 End 聚焦时轨道保留蓝色可见描边，与指针打开并持久保存 Max 的无描边截图形成明确对照，属于预期的键盘焦点反馈。

### 17.4 真实截图更新与限制

- `assets/screenshots/slider-codex.png` 已替换为本次真实宿主浅色 Max 截图：从 `run-CTX9pK\codex-light-max-page.png`（1280×900）裁出区域 `(360, 262, 1195, 629)` 得 835×367，再用 LANCZOS 等比缩为 820×360 RGB PNG。文件 55,087 bytes，SHA-256 `A05FC3FB1BE4F7CF1712F0CD91EFC646DEB877F97EECD871A233AAE67DC41B09`。人工查看成图与原始 `codex-light-max.png`、`codex-light-medium.png`、`codex-dark-max.png` 后确认：白色卡片、紫色轴向标题/星点轨道、白色圆钮与阴影、蓝色 Medium 填充和深色炭灰卡片均清晰，文字与原生菜单没有裁切或重叠。该图是真实界面截图，不是生成效果图。
- 覆盖仍限于 Windows 上隔离的 DSH `0.3.0-rc.3`、默认 Chromium 与受支持的 scoped 单插件安装。未重跑真实 rc.1，未验证旧包共装、真实 Electron 活动桌面、Firefox、Safari 或其他平台；jsdom smoke 与类型检查不替代这些组合。观感核对基于参考源码、真实计算样式和截图人工审看，没有逐像素复刻所有参考组件，也没有正式无障碍审计或电影级/设计奖项评分。后续若再改变外观令牌、动画、档位判定或写入逻辑，应重新执行对应 smoke 与真实宿主回归，不可沿用本节回执。参考只读检出、候选裁剪图、本轮日志与隔离运行目录在记录后已清理；仓库只保留最终展示图与上述验证记录。

## 18. v0.8.0 发布验证、归档与发布状态（2026-12-20）

### 18.1 版本与本次交付范围

- 本轮把包版本从 `0.7.0` 升到 `0.8.0`，包名仍为 `@txc2768651338/dsh-effort-slider`，`engines.dsh` 保持 `>=0.3.0-rc.1 <0.4.0-0`，未修改运行协议、写入规则或默认样式 `fire`。版本号、描述、`files` 与构建输出是这次唯一改动的包元数据。
- 新增第五种可持久化外观 `codex`（Codex 流光）：设置 schema、实时样式同步、共享 Effort 面板、原型滑块及设置页加入该选项；它具有独立的 `codex-slider.tsx` 与 `codex.module.css`，并保留 `fire`、`claude`、`ripple`、`native` 的既有行为。普通档使用蓝色填充，只有当前档位 `id === 'max'` 才启用蓝紫流光、18 颗漂移星点和紫色辉光；指针只预览、松手/键盘/重置才写入，外部取消、模型切换、目录刷新和失败继续回滚。主题、键盘焦点及 `prefers-reduced-motion` 回退详见 §17.1。
- 包描述更新为包含 `Codex Glow`；`files` 增加 `docs/lang/README_*.md`，所以 npm 归档除中文主 README 外还附带 8 份翻译或语言导航文件。中文主 README 与英文 `docs/lang/README_EN.md` 已同步 v0.8.0 的样式功能、配置、安装、升级、验证和未发布说明；其他六个语言版本更新了版本号、兼容性与顶层同步状态，具体功能仍以中文主版本和英文版本为准。`THIRD_PARTY_NOTICES.md` 保留参考仓库的 MIT 署名与完整许可。

### 18.2 最终源码、构建与自动化验证

- 版本与文档最终化后，在项目根目录复跑 `pnpm build`、`pnpm typecheck`、`pnpm test`，退出码均为 `0`。`pnpm test` 输出 `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`；`git diff --check` 退出码 `0`。最终两份复跑日志位于仓库外发布暂存目录 `E:\dsh\Workspace\dsh-effort-slider-release-20261220\logs\`。
- 打包前构建产物与仓库源码一致：`lib/index.js` 20,257 bytes，SHA-256 `EA35879646473CC72991EAA80F25C88F582ED936B6D7FB794EBC5849134AA542`；`lib/client.js` 176,802 bytes，SHA-256 `EE62D5B2B710AFA8DCF4BF6E55F52AD3794A426E860AED27CE5B4596796B3335`；`lib/client.js.map` 70,073 bytes，SHA-256 `900FE62406AC822957C2CB7B35D6675D825FB70FDAA381D13A589921729BEBC7`。这些构建文件来自最终 TypeScript/CSS 源码，三份 `lib/` 产物都写入 npm 归档。
- 新增/更新的 smoke 检查覆盖：`codex` 进入真实设置枚举并持久化；普通档与最高档的令牌、流光、星点和 12 枚进入最高档粒子；最后一项非 `max` 或目录重排时不误亮；指针预览/松手提交、键盘方向键/Home/End、重置、取消、模型切换和写入失败回滚；减少动态效果下静态最高档与禁用动画；原四种样式回归。Host/Host apply 测试覆盖新样式枚举在隔离模型配置与宿主 schema 中的透传；构建确定性测试在两个隔离检出中重建并逐字节比较。测试 stderr 中缺少 jsdom canvas/WebGL 的提示与故意拒绝写入的夹具日志是预期负向输出，不是失败。
- 真实宿主历史证据与当前版本分开记录：§17.3 的 `run-CTX9pK`、`ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`、Codex 指针/键盘/主题/减少动态效果/重载断言以及安装目录逐文件哈希一致，是 `0.7.0` 当次真实 Chromium 回归。v0.8.0 的最终归档已在隔离的真实宿主运行中复验通过；其结果与限制见 §18.6，不将历史回执改写为 v0.8.0 的运行。

### 18.3 公开仓库审计

- 按发布技能先做仓库外静态审计。`scripts/audit_public_project.sh` 首跑因 PATH 中缺少 `rg` 退出 `2`，未把它当作通过；将已安装的 ripgrep 目录前置到该命令 PATH 后复跑退出 `0`，输出 `RESULT review warnings then continue`、`Issues: 0`、`Warnings: 2`。脚本只做敏感文件名、秘密正则、个人路径、符号链接和嵌套仓库检查，不替代人工审阅。
- 两个 warning 分别是：扫描到既有已跟踪的 `docs/adaptation-dsh-0.2.3-alpha.4.md` 中本机工作区路径（历史文档，不是新泄露的秘密；扫描还包含依赖目录），以及项目位于外层本机工作目录、该外层目录自身是 Git 仓库。未发现被 Git 跟踪或准备发布的访问令牌、私钥、敏感文件名；`AGENTS.md` 是工作区原有且未跟踪的用户规范，一直排除在提交之外，不进入 Git 或 npm 归档。新增文档仅使用占位路径、项目相对路径和本轮仓库外任务目录，不新增个人主目录或访问凭据。

### 18.4 npm 归档校验（本地真实包）

- 最终 README 明确“npm 未发布”后，清理并重建仓库外暂存目录，通过 `npm pack --ignore-scripts --pack-destination E:\dsh\Workspace\dsh-effort-slider-release-20261220 --json` 生成 `txc2768651338-dsh-effort-slider-0.8.0.tgz`；退出码 `0`，同目录 `SHA256SUMS.txt` 存放 SHA-256。`--ignore-scripts` 仅用于已经执行过构建与验证的最终产物归档，未跳过任何仍需验证的代码步骤。
- 最终归档：137,879 bytes（`npm pack` 报告约 137.9 kB），解包 16 个文件、481,046 bytes；SHA-256 `3e5f15b1e7fb11015bd0f8b2baf37f0f57858f751e93cba9bfe83e66af9eebb9`；npm `integrity` `sha512-R7oliUGnYO+I5XaghqWJayVaiEFRpV4GenwcJmrAme5++fHoyiCJFZ+XCZ33LdJMmFkjr4qusB/Kb1qlLORh7Q==`；`shasum` `43d943f84d1eae92985d4173e10b8670fa5dcf21`。16 个条目为 `LICENSE`、`README.md`、`THIRD_PARTY_NOTICES.md`、`cordis.patch.yml`、`package.json`、三份 `lib/` 构建文件及 `docs/lang/` 下 `README_DE.md`、`README_EN.md`、`README_ES.md`、`README_JA.md`、`README_KO.md`、`README_PT.md`、`README_RU.md`、`README_ZH.md`。
- 解包后再次核对 `package.json` 为 `@txc2768651338/dsh-effort-slider@0.8.0`，`engines.dsh` 为 `>=0.3.0-rc.1 <0.4.0-0`，`files` 六项；包内主 README 与英文 README 都含“0.8.0 尚未发布”，不会误导为可从 npm 安装。解包后的 `lib/index.js` 与 `lib/client.js` 均通过 `node --check`，退出码 `0`；临时解包目录核对后删除，不作为第二份归档保留。

### 18.5 npm 发布尝试、阻塞与注册表读回

- 已真实执行面向公开 npm registry 的发布命令 `npm publish --ignore-scripts --access public --registry=https://registry.npmjs.org`，没有使用假回执或本地 registry 代替。命令退出码 `1`；npm 报告目标 `@txc2768651338/dsh-effort-slider@0.8.0`、16 个待发布文件，提示 `repository.url` 自动规范化为 `git+https://github.com/2768651338/dsh-effort-slider.git`（未把该运行时规范化误写成已改源码），最终错误为 `npm error code E404`、`npm error 404 Not Found - PUT https://registry.npmjs.org/@txc2768651338%2fdsh-effort-slider - Not found`，并提示资源未找到或无权限。没有重试同一失败到不同 registry，也没有将包标记为已发布。
- 随后只读认证与注册表读回：`npm whoami --registry=https://registry.npmjs.org` 退出 `1`，`npm error code E401` / `401 Unauthorized - GET https://registry.npmjs.org/-/whoami`；`npm view @txc2768651338/dsh-effort-slider version dist-tags time --json` 退出 `0`，显示 `version=0.7.0`、`dist-tags.latest=0.7.0`、`0.7.0` 发布时间为 2026-12-19T15:26:40.247Z，且无 `0.8.0` 发布时间；`npm view @txc2768651338/dsh-effort-slider@0.8.0 ...` 退出 `1`、`E404`。因此公开 npm 目前仍是 `0.7.0`，`0.8.0` 未在 npm 上线；阻塞点是当前机器的 npm 发布身份/发布权限，而非源码验证或归档生成。
- 解锁动作由持有该 npm 包发布权限的账号所有者在其终端执行 `npm login --registry=https://registry.npmjs.org`（按提示输入凭据和一次性验证码，不把凭据写入仓库或对话），认证成功后从最终提交的干净工作树运行 `npm publish --access public`；如 npm 账号开启 2FA 还需完成发布级验证。发布成功后仍需用 `npm view @txc2768651338/dsh-effort-slider@0.8.0 version dist.integrity dist.tarball --json` 读回版本、完整性和归档地址，并核对 `dist.integrity` 与上面本地归档摘要一致，才可把 README 的 npm 段改回可安装命令并记录实际回执。

### 18.6 v0.8.0 最终归档的隔离真实 DSH 复验

- 在上述源码、类型、smoke、审计与本地归档校验全部完成后，使用最终工作树运行真实的 `DSH_TEST_VERSION=0.3.0-rc.3 pnpm test:live`。本轮在仓库外独立任务目录 `E:\dsh\Workspace\dsh-effort-slider-release-20261220-live` 创建新的 `DSH_HOME`、浏览器 profile、进程临时目录、日志与 npm 缓存，没有操作活动桌面 profile，也没有向真实模型发送生成请求。测试先从最终包重新 `npm pack` 并在隔离 `runtimes\0.3.0-rc.3` 安装 npm 公开分发的 `@deepseek-ai/dsh@0.3.0-rc.3` 与 `@deepseek-ai/dsh-llm-pi-ai@0.3.0-rc.3`，再将本次归档装入独立 web profile。
- 首次尝试在未缓存的运行时 npm 安装阶段等待超过脚本的 10 分钟子进程预算，退出 `1` 并报 `spawnSync C:\Windows\system32\cmd.exe ETIMEDOUT`；这是依赖安装等待，不是断言失败或插件异常。当时运行时清单已落盘、npm 写进度仍在继续且安装进程源命令行可确认属于本轮任务；在确认归属后停止遗留进程，保留已下载的缓存与运行时，再用同一 `pnpm test:live` 命令重试。第二次运行退出码 `0`（2026-12-20 14:06），日志为任务目录 `live-retry.log`，原始超时日志保留为 `live.log`；首次失败不冒充通过，成功结果也不被推断为其他宿主或组合已验证。
- 成功日志含 26 条 `ok:` 断言并输出 `ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`。`live-dsh\0.3.0-rc.3\latest.json` 记录 `dsh: "0.3.0-rc.3"`、`package: "0.8.0"`、`runDirectory` 指向 `run-dN4uoW`、`isolatedWorkspace: true`、`hostProvisioning: true`、`coinstalled: false`、`modelPreserved: true`、`browserErrors: []`。本轮未发送模型生成请求；覆盖为真实插件配置、DSH 原生 Effort 写入、Fire/Matrix/Ripple/Codex 外观、亮暗主题、键盘与指针、重载和设置页实时切换。
- Codex 在实际打包安装后仍通过全部相关断言：`codexStyleReload`、`codexPointerPreview`、`codexKeyboardReset`、`codexReducedMotion` 均为 `true`。同一回执中的真实 computed style 显示：浅色 Max 卡片 `rgb(255, 255, 255)`、标题 `rgb(119, 68, 196)`、填充 `rgb(43, 104, 203)`、轨道 `rgb(229, 228, 228)`；浅色 Medium 保持蓝色标题/填充且未开启最高档；深色 Max 表面 `rgb(45, 45, 45)`、标题 `rgb(185, 140, 255)`、填充 `rgb(76, 155, 254)`、轨道 `rgb(62, 62, 62)`。亮暗圆角均为 `16px`，重置按钮 `22×22px`、圆角 `6px`、上/右间距各 `9px`；填充与圆钮位置时序为 `cubic-bezier(0.22, 1, 0.36, 1)`。`codexReduced` 中最高档静态叠层和星点透明度为 `1`，但流动、辉光与星点动画名为 `none`、填充时长 `0s`；减少动态效果时不再新增位移/粒子动画，既有粒子与其他样式回归随本轮真实宿主套件通过。
- 这次复验只增加运行宿主打包安装证据，不改变界面、协议、依赖或版本。限定仍是 Windows 隔离 DSH `0.3.0-rc.3` + 默认 Chromium、受支持的 scoped 单装；未重跑 rc.1、旧包共装、Firefox/Safari、其他平台、活动桌面真实点击或真实模型请求。实际首次安装超时说明未缓存运行时安装耗时受网络/机器影响；仓库外的缓存、运行时、截图、日志和运行目录在发布记录后清理，不混入源码或 npm 包。

### 18.7 GitHub 发布读回、npm 阻塞与最终清理

- 2026-12-20 已把包含 27 个交付文件的提交 `eab0c66d8964f9f30cf4d07ebe5500f7f6e596ac` 推送到公开仓库 `main`，先核对 `git ls-remote origin refs/heads/main` 与本地提交一致，再创建并单独推送附注标签 `v0.8.0`（标签对象 `a73c1db3194f50d49112236acc55629070718d2e`，解引用指向同一提交）。工作区原有的未跟踪 `AGENTS.md` 没有暂存或推送。
- GitHub Release 先以草稿创建，读回确认 `tagName: v0.8.0`、中英双语正文各含 `## 中文` / `## English`、无待填占位符、两件资产均为 `uploaded` 后再转为公开。发布后使用 `gh api repos/2768651338/dsh-effort-slider/releases/latest` 读回：发布 ID `489756453`，`tag_name: v0.8.0`，标题 `v0.8.0 — Codex 流光 / Codex Glow`，`draft: false`、`prerelease: false`、`target_commitish: main`，2026-12-20 06:10:30 UTC 发布，线上地址 <https://github.com/2768651338/dsh-effort-slider/releases/tag/v0.8.0>。发布正文与门禁一致说明真实 DSH rc.3 复验、首次安装超时和重试、npm 认证失败与已知限制；线上读回 `body` 同时匹配中英标题、`ALL LIVE DSH 0.3.0-rc.3 PROFILE CHECKS PASSED`、`E404` 和各自限制段。
- 两件 Release 资产的读回：`txc2768651338-dsh-effort-slider-0.8.0.tgz`，137,879 bytes，`state: uploaded`，服务端 `digest: sha256:3e5f15b1e7fb11015bd0f8b2baf37f0f57858f751e93cba9bfe83e66af9eebb9`，与本地归档和 `SHA256SUMS.txt` 一致；`SHA256SUMS.txt`，109 bytes，`state: uploaded`，服务端 `digest: sha256:4155b4fa2e416e46b55db4b219816c54d51644fdf6985980b64cc9b6469fc79b`。下载入口为 <https://github.com/2768651338/dsh-effort-slider/releases/download/v0.8.0/txc2768651338-dsh-effort-slider-0.8.0.tgz>；本文件 §18.7 是标签提交之后的 `main` 文档读回补充，不改变已上传包、标签所指向的源码或其他发布资产。
- npm 状态保持真实未发布：之前的公开 `npm publish` 退出 `1`（`E404 Not Found`），`npm whoami` 退出 `1`（`E401 Unauthorized`），只读 `npm view` 显示最新版仍为 `0.7.0` 且无 `0.8.0`；未通过更换 registry、伪造令牌或把失败称为成功来绕过阻塞。仓库 `main` 的 GitHub 安装路径、Git tag 与本 Release 资产现可用；npm 包直到拥有发布权限的所有者登录并成功发布、完成 `dist.integrity` 读回前，README 和本记录都保持“`0.8.0` 未在 npm 发布”。
- 发布读回完成后已清理仓库外的本轮发布暂存目录、隔离 live 运行目录（含未缓存运行时、缓存与日志）、上一轮 retest 目录、历史参考/截图/样式任务临时目录和对应的旧任务工作区；系统临时目录无本轮残留。仓库中只保留应为产品交付物的源码、最终构建、测试、语言 README、参考截图、署名与验证记录；`git status --short` 仅显示原有未跟踪的 `AGENTS.md`。npm 缓存、测试截图/日志、临时归档和参考只读检出均未提交或混入 npm 归档，GitHub Release 的两件资产仍在线上可用。

## 19. 新增十款滑块外观的最终增量验证（2026-12-20）

### 19.1 最终实现范围

- 在既有的 `fire`、`claude`、`ripple`、`native`、`codex` 之外，本轮最终新增十款可选 `sliderStyle`：`aurora`（极光流线）、`pixel`（像素刻度）、`coral`（珊瑚暖光）、`inset`（嵌入凹槽）、`orbit`（轨道环）、`glass`（玻璃透镜）、`vinyl`（黑胶唱片）、`ink`（水墨朱印）、`tide`（潮汐波光）、`origami`（折纸棱光）。均可随 DSH 设置即时切换并持久化，默认值仍为 `fire`，版本仍为 `0.8.0`，`engines.dsh` 与 wire 协议未变。
- 共享枚举与 Host schema 位于 `src/slider-style.ts`，配置说明位于 `src/index.ts`，设置预览位于 `src/client/settings/EffortStyleSettings.tsx` 与 `src/client/settings/settings.module.css`，实际 Effort 外观位于 `src/client/effort/EffortPanel.tsx` 与 `src/client/effort/effort.module.css`。十款紧凑外观继续复用原生 range、既有档位写入、焦点和无障碍语义，只添加不接收指针事件的装饰层或有限动画；`orbit` 有意在两个宿主主题下使用深空底色，其余随亮暗主题切换。除 `inset`、`glass` 的静态质感外，扫光、扫描、确认波纹、轨道自转、黑胶反光、墨晕呼吸、浪花与气泡均受 `prefers-reduced-motion` 约束。

### 19.2 最终源码、构建与本地自动化回归

- 最终产品源码和样式确定后运行 `pnpm build`、`pnpm run typecheck`、`pnpm test` 与 `git diff --check`，全部退出 `0`。`pnpm test` 输出 `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED` 与 `ALL SMOKE CHECKS PASSED`。Host/配置测试核对十五种枚举、说明与设置预览；客户端 smoke 核对十款新增外观的切换、装饰层、填充宽度、主题、减少动态效果与原生 setter 写入，并保留既有外观回归。stderr 中 jsdom 缺少 Canvas/WebGL 和故意写入失败的提示为预期负向夹具，外部证书警告不影响退出结果。
- 最终构建文件：`lib/index.js` 20,874 bytes，SHA-256 `4B4D561290CE2703A53DD889144F0331BF28906541EE284062F84FDB4DBB4E52`；`lib/client.js` 239,032 bytes，SHA-256 `E9B593711E2429CF27054F0104D14BEAA0245ABDD4241773A3121ECC54D1E35C`；`lib/client.js.map` 72,777 bytes，SHA-256 `CC0667CD9FB8A7DA46F7B834A6C31F187F79D53E1D085000A67EEC9CA381AD85`。构建产物保留在仓库中，文档和测试脚本不改变其哈希。

### 19.3 隔离真实 DSH 宿主验证

- 使用 Windows 独立任务目录 `E:\dsh\Workspace\dsh-effort-slider-live-4style-20261220`、隔离 `DSH_HOME`、独立浏览器 profile 与临时目录，运行 `pnpm test:live`。首次运行时缓存尚未预热，运行了真实浏览器套件，但在既有 Ripple 指针测试的 `rippleWaitForPlay` 1500ms 观察窗口超时；第二次改用预先发起观察仍因先等待宿主持久化往返、随后才读取已清除的瞬时动画状态而失败。这是测试观察时序问题，不是新样式或产品实现失败。只修改 `test/live-profile.spec.mjs`：在释放前启动观察，并让 `waitForFunction` 在观察到播放的同一帧原子快照动画状态，再等待宿主持久化返回；产品源码、样式、构建和版本均未为通过测试而改动。
- 第三次在相同隔离环境重试，退出 `0`。日志共 46 条 `ok:` 断言，末尾为 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。最终 `live-dsh\0.3.0-rc.1\latest.json` 记录 `dsh: "0.3.0-rc.1"`、`package: "0.8.0"`、`runDirectory` 指向 `run-LOFRlg`、`isolatedWorkspace: true`、`hostProvisioning: true`、`coinstalled: false`、`modelPreserved: true`、`browserErrors: []`、`newStyleVisuals` 共 20 项。套件覆盖真实 SettingsForms provisioning、原生 Effort 写入与重载持久化，以及 Fire/Claude/Ripple/Codex 既有主题、指针拖动、键盘、减少动态效果和重载检查；没有向真实模型发送生成请求。
- 十款新样式均在真实宿主中由设置页保存并切换，打开紧凑面板，以真实键盘 `Home`→宿主持久化 `off`→`End` 进入已持久化的最高档，读取计算样式与 Web Animations，再切到 `prefers-reduced-motion: reduce` 核对装饰动画为空，最后逐张截图。20 项（十款 × 浅/深）全部 `stage: "apex"`、无 Fire Canvas，填充宽度均为 `calc(100% - 28px)`，对应主题正确，"running" 读回如下：

| 外观 | 浅/深主题下真实运行的关键装饰 | 其他真实几何/样式与 reduce |
| --- | --- | --- |
| `aurora` | `effort-aurora-sweep` | 渐变填充与玻璃高光；reduce 时运行列表为空 |
| `pixel` | `effort-pixel-scan` | 圆钮 `3px` 圆角、重复渐变硬条纹；reduce 时停止扫描 |
| `coral` | 两路 `effort-coral-ripple`（深色另见既有 `box-shadow` 过渡记录） | 双圈确认波纹、暖色渐变；reduce 时运行列表为空 |
| `inset` | 无持续装饰动画 | 圆钮 `8px`、真实表面 `inset` 凹槽阴影；reduce 保持静态 |
| `orbit` | 两路 `effort-orbit-spin`（含伪元素） | 固定 `rgb(15, 23, 42)` 深空底；reduce 时运行列表为空 |
| `glass` | 静态模糊质感 | `backdrop-filter: blur(18px)`、半透明表面与渐变光管；reduce 不新增填充位移 |
| `vinyl` | `effort-vinyl-glint` | 圆钮 `14px`、径向暖光封套、线性渐变琥珀沟槽；reduce 时运行列表为空 |
| `ink` | `effort-ink-breathe` | 方印圆钮 `6px`、宣纸径向纹理、线性墨迹轨道；reduce 时运行列表为空 |
| `tide` | `effort-tide-wave` 与三路 `effort-tide-bubble` | 有机海玻璃圆钮轮廓、径向/线性渐变、三枚气泡；reduce 时运行列表为空 |
| `origami` | `effort-origami-glint` 与 `effort-aurora-sweep` | 风筝切面圆钮 `4px 15px 4px 15px`、折纸表面与彩带渐变；reduce 时运行列表为空 |

### 19.4 实际截图审查与文档资产

- 已逐张查看最终运行 `run-LOFRlg` 的真实 Chromium 截图共 20 张（每款 281×107，真实宿主最高档，浅/深主题）。截图原字节已复制到仓库 `assets/screenshots/`，命名为 `slider-{aurora,pixel,coral,inset,orbit,glass,vinyl,ink,tide,origami}.png` 与对应 `-dark.png`；主 [中文 README](../README.md) 与 [英文 README](lang/README_EN.md) 的十款展示表引用均已有实物文件，原有五款参考图保留。
- 静态画面审查：十款标题、`ULTRACODE`、`OFF/LOW/MEDIUM/HIGH/MAX` 档位文字与滑块主体均清晰可辨，未见控件重叠或文字被装饰遮挡。`aurora` 蓝紫/青紫渐变配蓝白圆钮；`pixel` 网格与蓝色硬条纹配方形浅色旋钮；`coral` 桃色与深棕表面配珊瑚渐变、圆钮及刻度；`inset` 浅灰和炭黑凹槽分别配凸起银钮；`orbit` 在明暗宿主下均保持深蓝紫太空底座、亮核心节点及环/虚线外环；`glass` 蓝紫粉光管叠在浅色磨砂或深色烟紫壳体内；`vinyl` 以奶油/深棕封套、琥珀金沟槽和黑胶圆盘作区分；`ink` 以暖纸/暗酒红纹理、墨色/暖金轨道与朱红方印区分；`tide` 以浅冰青/深青海面、通透青蓝轨道、浪形弧线与有机卵石圆钮区分；`origami` 以淡紫/靛蓝折面、蓝粉彩带与切面风筝旋钮区分。焦点环是键盘可达性状态。此审查是静态构图与计算样式核对，结合上面的 Web Animations 读回确认动态规则，不是动画逐帧录屏、性能帧率测试、眼动研究或外部艺术评分。

### 19.5 局限、发布状态与清理

- 真实宿主证据限定于 Windows 上隔离的 DSH `0.3.0-rc.1`、默认 Chromium 与最终本地 `0.8.0` 包；该 runtime 在同任务隔离目录由 npm 预装并复用，不冒称 rc.3、Firefox/Safari、其他操作系统、真实移动设备、共装旧包或活动桌面验证。十款新样式逐款用真实键盘持久化切换并核对实际指针拖动未单独逐款重跑；既有 Ripple 真实鼠标点击/拖动与 Claude 等指针、持久化、主题回归通过。没有发送真实模型请求。
- 本轮工作树增量改动尚未创建 Git 提交、推送或发布 npm；此前发布的 `0.8.0` 线上状态不因本地未提交变更而改变。英文 README 已同步十款用户可见说明；德/西/日/韩/葡/俄文 README 明示处于同步中，给出准确的中英文权威链接和十款枚举，不把尚未翻译的详细说明说成已完成本地化。
- 证据汇总并复制截图到仓库后清理本轮临时目录：先确认任务自有安装器、Node、浏览器与测试进程已终态且无残留，4 个 pnpm profile 目录联接的目标均位于本轮隔离目录内部，逐个只解除链接再删除；随后删除 `E:\dsh\Workspace\dsh-effort-slider-live-4style-20261220` 与误复用的 `E:\Codex\Workspace\dsh-effort-slider-20261101`，复查两者均不存在。保留仓库最终源码、构建、测试、双语主说明与已验证截图；未操作活动 DSH 宿主、注册表、其他任务目录或真实业务数据。

## 附录 A. 六款阶段的中间验证快照（已被 §19 取代）

> 以下 §A.1–A.5（原 §19）保留第一轮六款外观的真实宿主编译与验证历史证据，其中的“最终”“本轮改动尚未提交”、构建字节/哈希、截图引用范围和“新增六款”结论仅代表该中间里程碑，不描述当前最终十款工作树。当前结论、最新真实运行与清理状态只以 §19 为准。

### 19.1 实现范围与兼容性

- 在既有的 `fire`、`claude`、`ripple`、`native`、`codex` 之外，新增六个可选 `sliderStyle`：`aurora`（极光流线）、`pixel`（像素刻度）、`coral`（珊瑚暖光）、`inset`（嵌入凹槽）、`orbit`（轨道环）、`glass`（玻璃透镜）。共享枚举及 Host schema 在 `src/slider-style.ts`，配置说明在 `src/index.ts`，设置页预览在 `src/client/settings/EffortStyleSettings.tsx` 及其样式，实际 Effort 外观在 `src/client/effort/EffortPanel.tsx` 与 `src/client/effort/effort.module.css`。未改变默认值 `fire`、版本 `0.8.0`、`engines.dsh` 或运行协议。
- 六款沿用原生 range 的键盘、指针和值写入链路，不新增 Canvas 或运行时依赖。它们使用紧凑变体布局；在原生轨道内增加装饰性填充、扫描、波纹、轨道环或玻璃壳体，装饰层为 `aria-hidden="true"` 且不接收指针事件，原生 range、档位标签、当前值和帮助控件保持可读可用。预备状态及隐藏虚拟滑块的逻辑沿用共享组件，不宣称重新验证了每一种输入设备的拖动。
- 样式遵守主题变量。`aurora` 使用蓝紫渐变和细扫光，`pixel` 使用硬边像素方块、阶梯阴影和扫描，`coral` 在非默认档位叠加细波纹与暖光，`inset` 为银灰凸起键配凹槽/刻度线，`orbit` 在明暗主题都保留深蓝紫太空底座与环绕节点，`glass` 使用带饱和度的背景模糊和蓝紫粉填充。`prefers-reduced-motion: reduce` 下扫光、像素扫描、波纹和轨道环动画停止。项目当前的自动化入口是 `pnpm test` 与 `pnpm test:live`，本轮的源码静态检查、构建和逐外观验证均纳入这两套测试及下文所列的直接截图审查。

### 19.2 最终源码、构建和本地自动化回归

- 最后修改源码/样式后执行 `pnpm build`、`pnpm typecheck` 与 `pnpm test`，退出均为 `0`。测试输出包含 `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED`、`ALL SMOKE CHECKS PASSED`；`tsc --noEmit` 与 `git diff --check` 也成功。smoke 覆盖新枚举、设置页十一项的顺序/名称/说明与预览类、客户端样式切换、原生输入更新、轨道填充宽度、主题变量与减少动态效果，并保留前五种外观回归。stderr 中 jsdom 缺少 WebGL、故意写入失败及缺失 Canvas 的提示属于预期负向夹具。
- Host/配置测试覆盖新枚举透传、设置说明和 CSS 设置预览；客户端 smoke 覆盖各新外观的变体标记、装饰数量、填充宽度、颜色及 `prefers-reduced-motion` 下动画关闭。最终构建产物：`lib/index.js` 20,627 bytes，SHA-256 `0397349442D17CD3FD68AF5C5458511BB65527985D1913D2C830E183FE1AA224`；`lib/client.js` 211,718 bytes，SHA-256 `011F3978AE469D08DDAE938573F8132607BCB10EC085A29355AE492132BF745C`；`lib/client.js.map` 71,956 bytes，SHA-256 `5BE8FE25DB5CF9B7BCDB12226DD4E09C7A6246C7133F16AADD00A7EE1F62725B`。
- 真实宿主复测中修复了一个构建差异：Lightning CSS 将同时存在的 `backdrop-filter` 与 `-webkit-backdrop-filter` 合并为一条，原先的书写顺序只留下带前缀形式，Chromium 因此报告标准 `backdrop-filter` 为 `none`。把源码顺序改为 `-webkit-backdrop-filter` 在前、`backdrop-filter` 在后，重新构建后计算样式为 `blur(18px) saturate(1.65)`。此外只修正了 live 脚本对 CSS Modules 渲染后动画名称、简化后的 `calc(100% - 28px)` 宽度及波纹子元素计数的断言；这些是验证适配，不是产品接口改动。

### 19.3 隔离真实 DSH 宿主验证

- 使用 Windows 上独立任务目录 `E:\Codex\Workspace\dsh-effort-slider-20261101`、隔离 `DSH_HOME`、专用浏览器 profile 与任务缓存，执行 `pnpm test:live`。最终运行退出 `0`，输出 `ALL LIVE DSH 0.3.0-rc.1 PROFILE CHECKS PASSED`。运行清单记录宿主 `0.3.0-rc.1`、待测包 `0.8.0`、`isolatedWorkspace: true`、`hostProvisioning: true`、`scopedClientBoot: true`、`coinstalled: false`、`modelPreserved: true`、`browserErrors: []`，覆盖范围为 scoped 单装，不涉及真实模型生成请求。
- 旧样式/设置链路回归通过：键盘选择、多目录原生 Effort 选择器、写入持久化与重载、设置页实时换肤、原生 Effort 菜单、鼠标选择/外部点击、超窄视口以及 Fire/Matrix/Ripple/Codex 各自的主题、指针、拖动、减少动态效果和重载断言。Ripple 还核对浅/深色的真实矩阵像素统计；Codex 核对明暗档位令牌、指针预览、键盘重置、星点/流光及 reduce 下 `0s` 填充和 `none` 动画。
- 六款新样式均在真实宿主中完成明暗两套实际切换与计算样式读回。以下 Chromium 结果来自同次 `run-2wkP2f` 回执：

| 外观 | 关键真实样式（浅色 / 深色） | 动态与回退 |
| --- | --- | --- |
| `aurora` | 蓝→靛蓝→紫填充；浅色 `rgb(255,255,255)` 起点、深色 `rgb(16,22,43)` 起点；`14px` 圆角 | 扫光运行；reduce 时扫光为 `none`、运行列表为空 |
| `pixel` | 蓝白硬条纹重复渐变；圆钮 `border-radius:3px`；浅灰/深蓝灰底与硬边偏移阴影 | 扫描运行；reduce 时扫描为 `none`、运行列表为空 |
| `coral` | 桃橙到珊瑚红填充；暖白/深棕底；确认非默认档位时两个波纹子节点 | 波纹动画运行；默认档位不显示波纹；reduce 时波纹为 `none` |
| `inset` | 银灰渐变填充；圆钮 `8px` 圆角；凹槽内阴影和凸起按钮 | 静态触感样式；无持续运行动画 |
| `orbit` | 明暗主题均使用深蓝紫轨道底座；一个跟随旋钮的旋转环；最高档通过 `::after` 追加第二反向轨道 | 高档位加快旋转；reduce 时旋转为 `none` |
| `glass` | 浅色表面 `rgba(255,255,255,0.56)`、深色表面 `rgba(19,23,38,0.58)`；蓝紫粉渐变 | 标准滤镜计算为 `blur(18px) saturate(1.65)`；reduce 仅保留静态模糊，不新增填充位移过渡 |

### 19.4 真实截图审查与文档资产

- 已从最终宿主运行逐张查看 12 张真实截图（六款 × 浅/深色，281×107，技能为每个颜色主题的最大档位）。原始文件由托管截图接口读取，而不是由代码或生成模型补画；审查确认标题、`ULTRACODE`、档位标签及滑块无裁切重叠，明暗主题字符与轨道对比清晰，圆钮和填充均在轨道内。键盘焦点描边保留可见，是预期可达性反馈。`orbit` 即使浅色主题也保持深色卡，是设计选择而非主题失效。
- 截图原字节复制到仓库 `assets/screenshots/`：`slider-{aurora,pixel,coral,inset,orbit,glass}.png` 为浅色，带 `-dark.png` 为深色；中文主 README 与英文 README 的六款展示表引用这些路径并经存在性核对。审查是静态构图/文字/颜色检查，结合上面的 Web Animations/计算样式确认动态规则，不是逐帧录像、眼动研究、性能帧率分析或外部艺术评分。

### 19.5 局限与清理

- 本轮新样式的真实宿主证据针对 Windows 上隔离的 DSH `0.3.0-rc.1` 和默认 Chromium，使用最终本地包与隔离 profile；未重跑 rc.3、Firefox/Safari、其他操作系统、真实移动设备、旧包共装、活动桌面真实点击或真实模型。新外观逐款核验了真实键盘 Home/End 与计算样式，smoke 覆盖程序触发的原生 setter，旧样式及共享组件覆盖真实指针拖动；没有把每款新外观的指针拖动、每款设置保存后的宿主重载或动画录像单独宣称为已验证。
- 本轮改动尚未创建 Git 提交或推送，也未执行 npm 发布；`0.8.0` 线上旧状态不因本地增量改动而改变。其他语言 README 中六款新外观仅保留待翻译记录，不把它们说成已完成翻译。
- 记录证据后清理了隔离任务目录 `E:\Codex\Workspace\dsh-effort-slider-20261101`：先确认无任务自有服务器、浏览器或 Node 子进程存活，枚举到的 7 个 pnpm store/profile 目录联接只解除链接、未递归目标；随后检查该目录不存在。保留仓库最终源码、构建、测试、README、截图和署名；活动 DSH 宿主与预先存在的其他 `E:\dsh\Workspace` 目录未操作，未在仓库留下本轮临时日志或归档。

## 20. v0.9.0 发布验证与线上读回（2026-12-20）

### 20.1 版本与发布范围

- 包名保持 `@txc2768651338/dsh-effort-slider`，版本由 `0.8.0` 升为 `0.9.0`，`engines.dsh` 保持 `>=0.3.0-rc.1 <0.4.0-0`。默认样式仍为 `fire`，Host schema、Client 消费端及本地构建产物沿用 §19 所验证的十五种外观实现。中文主 README、英文 README 和德/西/日/韩/葡/俄文 README 的版本徽章、兼容性与安装版本同步更新；其他语言对十款新增外观的详细说明仍明确标注待翻译。
- 公开前只读审计使用发布技能的 `audit_public_project.sh`，退出 `0`，未报告凭据、个人路径或其他需处理的 Issues；两条 Warnings 为本地开发依赖内的 symlink 和项目所在多项目仓库的上层目录，属于本地开发树，不进入 npm 归档。仓库原有的本机说明 `AGENTS.md` 不属于发布功能，保留为未跟踪文件，不推送到远端。

### 20.2 最终源码、构建与本地自动化回归

- 升版后运行 `pnpm build`、`pnpm run typecheck`、`pnpm test` 和 `git diff --check`，均退出 `0`。输出包含 `PACKAGE CONFIG SPEC PASSED`、`BUILD DETERMINISM SPEC PASSED`、`ALL HOST SPECS PASSED`、`ALL HOST APPLY SPECS PASSED` 与 `ALL SMOKE CHECKS PASSED`；测试覆盖十五种样式的 schema/说明/设置切换、十款新增紧凑外观、既有外观与写入/无障碍/减少动态效果回归。stderr 中的证书加载警告、jsdom 缺少 Canvas/WebGL 和负向夹具预期写入失败不影响退出结果。
- 最终构建产物：`lib/index.js` 20,874 bytes，SHA-256 `4B4D561290CE2703A53DD889144F0331BF28906541EE284062F84FDB4DBB4E52`；`lib/client.js` 239,032 bytes，SHA-256 `E9B593711E2429CF27054F0104D14BEAA0245ABDD4241773A3121ECC54D1E35C`；`lib/client.js.map` 72,777 bytes，SHA-256 `CC0667CD9FB8A7DA46F7B834A6C31F187F79D53E1D085000A67EEC9CA381AD85`。与 §19 的最终构建一致，版本升级不改变构建字节。
- `npm pack --dry-run --json --ignore-scripts` 核对实际归档名为 `txc2768651338-dsh-effort-slider-0.9.0.tgz`，版本 `0.9.0`，压缩包 158,719 bytes、解包 560,467 bytes，共 16 个文件：`LICENSE`、`README.md`、`THIRD_PARTY_NOTICES.md`、`cordis.patch.yml`、八份 `docs/lang/README_*.md`、`lib/client.js`、`lib/client.js.map`、`lib/index.js`、`package.json`。归档不含本机依赖、临时文件、发布截图、测试文件或独立验证记录；该检查不代替 npm 发布后的 registry 读回。

### 20.3 真实宿主验证的适用范围与限制

- `0.9.0` 与 §19 的十款新增样式共享同一组构建产物哈希；§19 的隔离真实宿主证据来自 Windows 上的 DSH `0.3.0-rc.1`、Chromium、隔离 profile 与真实 npm 预装 runtime，覆盖设置切换、Home/End 键盘持久化、重载、计算样式、Web Animations、减少动态效果及 20 张明暗实际截图。它不等同于在活动桌面 profile 上逐个点选十款新外观，也不代表已验证 rc.3、Firefox/Safari、其他操作系统或移动设备；未向真实模型发请求。
- 升版后的本地构建/类型检查/自动化回归见 §20.2。GitHub 推送、`v0.9.0` Release 与 npm 的 EOTP 拒绝回执见 §20.4；npm 尚未发布，不得将后续发布步骤当作已完成。

### 20.4 推送、Release 与 npm 状态读回

- `git commit` 创建发布提交 `eea3b721c1284c7d883fcc568096c36c2d5fae08`（`feat: expand slider appearances and release v0.9.0`，42 个文件）；`git push origin main` 将远端 `main` 从 `e963615` 快进到 `eea3b72`。附注标签 `v0.9.0` 指向该验证提交并已推送。GitHub Release 标题为 `v0.9.0 — 十五种滑块外观 / Fifteen slider appearances`，由 `gh release create v0.9.0 --latest` 创建；`gh release view` 读回 `https://github.com/2768651338/dsh-effort-slider/releases/tag/v0.9.0`、`isDraft:false`、`isPrerelease:false`、`publishedAt:2026-12-20T09:34:09Z`、`tagName:v0.9.0`。Release 正文同时含 `## 中文` 与 `## English`，记录功能、兼容/升级、验证、限制及 npm 尚未发布；无上传资产。发布后的文档回执提交会比标签更新，不能把标签误称为包含这些后续文字提交。
- 实际执行 `npm publish --access public --json`，触发 `prepack`（重新构建及 `PACKAGE CONFIG SPEC PASSED`），随后 npm 在客户端以 `EOTP` 拒绝上传：`This operation requires a one-time password`。命令退出 `1`；npm 同时提示 `repository.url` 可规范化，本次后续提交已改为 `git+https://github.com/2768651338/dsh-effort-slider.git`，不宣称该元数据修正已进入此前标签。错误输出中的浏览器验证地址已被 npm 自身掩码为 `***`，未在文档或日志中保留验证码、令牌或验证链接。
- 失败后立即用 `npm view '@txc2768651338/dsh-effort-slider@0.9.0' version --json` 独立读回，退出 `1` / `E404` / `No match found for version 0.9.0`。因此 npm registry **没有 0.9.0**，没有线上 tarball、provenance 或发布回执，上一次发布的 `0.8.0` 状态不变。`pnpm build` 在 `prepack` 中重新生成的文件与已提交字节一致，`git status` 没有产品源码残留改动。该失败不是代码/测试失败；重试需要账号持有人在本机 npm 的受保护交互流程中完成一次性密码验证，或由账号管理员配置合适的发布凭据，之后可用同一版本 `0.9.0` 重试，因为 registry 中不存在该版本。
- 由于 npm 尚未上线，本提交将中文、英文及其他语言 README 临时标记为“GitHub 可用，npm 0.9.0 待发布”，避免安装说明指向不存在的 npm 版本；成功发布并读回后应移除该临时警示、恢复 npm 安装状态并再次更新 Release 正文与本节。剩余发布状态未完成，不能最终宣称三处均已交付。
