# dsh-effort-slider 产品宣传片

**片名：把思考，调到刚刚好。**  
一部为 `dsh-effort-slider v0.9.0` 制作的 62.5 秒横屏产品宣传片。影片以「一次拖动，从 OFF 到 MAX」为主线，从手感、四种标志性交互、第三方模型的通用思考强度，一路讲到 15 种外观与 GitHub 直装。

## 交付文件

| 文件 | 说明 |
| --- | --- |
| [dsh-effort-slider-promo-1080p.mp4](dsh-effort-slider-promo-1080p.mp4) | **最终正片**：1920×1080、30 fps、62.5 秒，采用项目方提供的 MP3 配乐（节拍对齐剪辑、淡入淡出与响度归一化），无旁白、无字幕文件（文案已内嵌画面）。 |
| [dsh-effort-slider-promo-poster.png](dsh-effort-slider-promo-poster.png) | 1920×1080 片尾主视觉海报，直接取自最终正片 59.8 秒帧。 |
| [dsh-effort-slider-promo-storyboard.jpg](dsh-effort-slider-promo-storyboard.jpg) | 2400×1350、6×6 分镜总览，从最终正片按 36 个时间点抽帧生成。 |
| [dsh-effort-slider-promo-source.zip](dsh-effort-slider-promo-source.zip) | 可复现的 HyperFrames 工程归档（含 HTML/CSS/JS、本地字体、实机截图素材、项目方提供的脱敏 BGM 源、处理母带和重建脚本；不含 `node_modules` 与 QA 临时文件）。 |

工作区副本位于 `E:\dsh\Workspace\dsh-effort-promo\deliverables\`；可编辑工程与渲染日志位于同级 `project\dsh-effort-slider-promo\`。仓库内以 `docs/promo/` 为准。

![dsh-effort-slider 宣传片海报](dsh-effort-slider-promo-poster.png)

## 成片规格与校验结果

| 项目 | 最终实测值 |
| --- | --- |
| 文件大小 / 总码率 | 16,920,647 字节（16.1 MiB） / 2,165,842 bit/s |
| 画幅 / 帧率 / 时长 | 1920×1080（16:9） / 30 fps / 62.5 s，共 1,875 帧 |
| 视频编码 | H.264 High，`yuv420p`，BT.709，视频码率 1,965,805 bit/s |
| 音频编码 | AAC-LC，48 kHz 双声道，192,842 bit/s；配乐母带自 60.25 秒起做 2.25 秒线性淡出，至片尾归零 |
| 响度（EBU R128） | Integrated **−14.4 LUFS**，Loudness Range **0.6 LU**，True Peak **−9.3 dBFS** |
| 静音帧检测 | 仅片尾有意淡黑：`62.133333–62.466667 s`，约 0.3333 s；此前未检出全黑段 |
| 渲染 | HyperFrames 0.10.58，`--resolution 1080p --quality high --fps 30 --workers 1 --low-memory-mode --debug`，渲染管线回报 `artifact validated` |
| 正片 SHA-256 | `65D88428FBFD879B3877641C3BE0AFB46ACED09B36DB1CB771B65CBB74059576` |
| 工程归档 | 43 个文件、43,443,885 字节（41.4 MiB），解压后 43 个文件逐一 SHA-256 与源工程一致；归档 SHA-256 `6B27F8C14BD457B65747AEDAF8AA4A277343F9441D68619B596220BAEF2FC55D` |

复验命令（在仓库根目录执行）：

```powershell
ffprobe -v error -show_entries format=duration,size,bit_rate:stream=index,codec_name,profile,width,height,pix_fmt,r_frame_rate,nb_frames,bit_rate,sample_rate,channels,color_space,color_transfer,color_primaries -of default=noprint_wrappers=1 docs/promo/dsh-effort-slider-promo-1080p.mp4
ffmpeg -hide_banner -nostats -i docs/promo/dsh-effort-slider-promo-1080p.mp4 -vn -af ebur128=peak=true -f null -
ffmpeg -hide_banner -nostats -i docs/promo/dsh-effort-slider-promo-1080p.mp4 -an -vf "blackdetect=d=0.12:pix_th=0.08:pic_th=0.97" -f null -
Get-FileHash -Algorithm SHA256 docs/promo/dsh-effort-slider-promo-1080p.mp4
```

## 分镜与信息设计

| 时间 | 章节 | 画面与叙事 |
| --- | --- | --- |
| 00:00.0–00:07.5 | 01 · PROLOGUE | 环形星轨中的玻璃滑杆从 OFF 亮到 MAX，品牌字标与主张「把思考，调到刚刚好。」入场；点明「十五种外观 · 一个动作 · 为每一个模型」。主视觉明确标注为动效演绎，实机画面在后文。 |
| 00:07.5–00:15.0 | 02 · THE GESTURE | 「一拖，从 OFF 到 MAX。」大滑杆连续推进，强度读数经过 0、45、75、99 到 100，五个刻度与阶段响应逐一点亮，表现一次拖动的手感。 |
| 00:15.0–00:22.5 | 03 · SIGNATURE — FIRE | 「让灵感，先燃起来。」暖橙火光主题。介绍默认外观 **WebGL 火焰跟随**：点火 → 模糊 → 合成的三通道着色器，火焰前沿以弹簧阻尼追随滑块；配 DSH 深色主题 MAX 档实机截图。 |
| 00:22.5–00:30.0 | 04 · THE ENSEMBLE | 「不止一种个性。同一个动作，三种截然不同的回应。」三张实机截图局部依次入场：**Claude 矩阵**（点阵刻度）、**Ripple 涟漪**（确认新档的环形回应）、**Codex 流光**（最高档的蓝紫星点与绽光）；末尾补充「把选择交还给原生」。 |
| 00:30.0–00:40.0 | 05 · UNIVERSAL REASONING | 「不止好看。更有真本事。」演示 Thinking Router 把同一档强度翻译成不同线路语言：通用 5 档、线级供给热生效、尊重已有声明；终端示例轮换 OpenAI 风格 `reasoning_effort`、DeepSeek `thinking` 开关、OpenRouter `reasoning.effort`、Qwen `enable_thinking`。这是解释性动效面板，不是宿主录屏。 |
| 00:40.0–00:47.5 | 06 · SIX NEW MOODS | 「把工具，变成你的审美。」六款新增外观的浅色主题实机截图以 3×2 卡片入场：极光流线 Aurora、像素刻度 Pixel、珊瑚暖光 Coral、嵌入凹槽 Inset、轨道环 Orbit、玻璃透镜 Glass。 |
| 00:47.5–00:52.5 | 07 · FOUR COLLECTIBLES | 「再把四种灵感，收进面板。」四张竖版收藏卡：黑胶唱片 Vinyl（迷你唱片旋转）、水墨朱印 Ink（朱印落下）、潮汐波光 Tide（潮线流动与气泡上升）、折纸棱光 Origami（纸面折光轻摆）；画面上方注明「十款新增外观 · 合计十五款」。 |
| 00:52.5–00:57.5 | 08A · TAKE CONTROL | 「现在，轮到你调了。」终端逐字敲出 GitHub 直装命令，光标闪烁后引导退场：`dsh plugin --profile web add github:2768651338/dsh-effort-slider#main`；提示安装后重启 DSH 并按 `Ctrl+F5`，标注适配 DSH `0.3.0-rc.1`、`v0.9.0`、GITHUB 直装。 |
| 00:57.5–01:02.5 | 08B · ENDCARD | 品牌标与玻璃滑杆归位，片名、主张和三色价值点重现；视频末尾整体淡出至墨色底，配乐母带自 60.25 秒起做 2.25 秒淡出至片尾。 |

## 事实边界与素材来源

> 注：本节描述的是 `v0.9.0` 宣传片的制作时点事实；当前最新版本、宿主兼容范围与安装方式以仓库主 [README.md](../../README.md) 为准。

- **版本与兼容性**：正片对应仓库 `package.json` 的版本 `0.9.0`，`engines.dsh` 为 `>=0.3.0-rc.1 <0.4.0-0`；片尾「适配 DSH 0.3.0-rc.1」与主 [README.md](../../README.md) 的宿主兼容性记录一致。
- **安装渠道**：片中展示的是仓库 README 当前可用的 **GitHub 直装**命令。仓库 README 同时记录 npm `0.9.0` 尚未上线；本片没有展示 npm 安装命令，也不表示 npm 已发布。
- **外观数量**：15 种由 1 个默认火焰外观、3 个核心风格响应（Claude 矩阵、Ripple 涟漪、Codex 流光）、1 个原生档位选择、6 款浅色新增外观、4 款收藏级外观构成；与当前 README 的实机截图及功能说明一致。
- **实机与演绎分界**：S1 滑杆与 S2 大读数是为叙事重构的动效；S5 是解释路由逻辑的图形化控制台；S3、S4、S6、S7 使用的是项目现有真实宿主机截图或其局部，画面标注 `REAL HOST CAPTURE(S)`。动效中的额外光点、投影和入场属于包装，不宣称是插件逐帧录屏。
- **配乐**：采用项目方提供的 MP3（44.1 kHz / 双声道 / 128 kbit/s，76.835 秒），无旁白。工程保存的是流复制剥离容器标签并保留 Xing 无缝解码头后的脱敏副本 `assets/audio/bgm-source.mp3`，解码 PCM 与原始文件逐样本一致，不将原始微信路径或设备元数据带入成片、归档或文档。`scripts/master_bgm.py` 以 FFmpeg 截取源曲 `13.37–75.87 s`，起点位于谱通量检测到的强鼓点（约 100 BPM）；入点做 0.08 秒淡入，母带 `60.25 s` 起做 2.25 秒淡出对齐 62.5 秒片尾，重采样到 48 kHz，并以 −9.2 dB 线性增益把原曲约 −5.1 LUFS 降到安全音乐电平。处理不做动态压缩或均衡染色。母带为 24-bit / 48 kHz / 双声道，实测 −14.4 LUFS / LRA 0.6 LU / 真峰 −9.3 dBFS。配乐版权与使用范围由项目方提供者负责，本片未做版权识别。
- **字体与动效库**：本地打包 Noto Sans SC / Noto Serif SC 可变字体（SIL Open Font License 1.1）与 GSAP 3.14.2。宣传片是 `dsh-effort-slider` 的项目宣发物料，不改变插件许可证；DSH 与相关第三方项目名称归各自权利人所有。

完整分镜缩略图：

![最终成片 36 格分镜总览](dsh-effort-slider-promo-storyboard.jpg)

## 复现与二次编辑

工程采用 **HyperFrames 0.10.58 + GSAP 3.14.2**：一个 1920×1080 的确定性时间线，八个场景共用 `.film-chrome` 品牌页眉与底部进度条，全部字体、截图和声音均为本地资产，离线可重渲。

```powershell
# 在解压后的工程根目录执行；需要 Node.js、npm、FFmpeg/ffprobe
npm install
npx --yes hyperframes@0.10.58 check --json
npx --yes hyperframes@0.10.58 render . --output deliverables/dsh-effort-slider-promo-1080p.mp4 --resolution 1080p --fps 30 --quality high --workers 1 --low-memory-mode --debug
```

配乐可单独重建（需要 Python 3 与 PATH 上的 FFmpeg；确定性重写 `assets/audio/bgm.wav`，无需 NumPy）：

```powershell
python scripts/master_bgm.py
```

工程要点：

```text
index.html                 8 个场景、共用进度条和片尾；时间点与字幕可在此修改
assets/promo.css           视觉系统、逐场景样式、三色渐变字幕、卡片与终端外观
assets/promo.js            GSAP 时间线、拖动读数、路由面板、终端逐字机、品牌片尾
assets/screenshots/        实机截图（浅色主题为主，保留备用深色图）
assets/crops/              Claude 矩阵、Ripple 涟漪、Codex 流光实机截图局部
assets/audio/bgm-source.mp3 项目方提供的配乐源（已剥离容器标签；流复制保留 Xing 与音频负载）
assets/audio/bgm.wav       62.5 s 配乐母带（由 scripts/master_bgm.py 裁切、重采样、淡入淡出与归一化）
assets/fonts/              Noto Sans SC / Noto Serif SC 可变字体
assets/vendor/             gsap.min.js
scripts/master_bgm.py      从项目方提供的源配乐确定性重建片中 BGM 母带
scripts/make_crops.py      实机面板局部裁切辅助
```

**维护提示**

- S2 的 `onUpdate` 不接收 `(p, s)` 参数；读数与填充由 `syncGesture()` 从 `gesture` 状态统一刷新，避免回调参数为 `undefined` 造成 NaN。
- 本机 Chromium 在「已位移的标题片段 + 彩色 `text-shadow`」组合下，会把发光渲染成可见的矩形色块。最终版已移除彩色标题发光，改由场景环境光晕提供氛围；若后续新增同类发光，请在**最终 MP4 抽帧**里检查，而不只看浏览器预览。
- 这是一条较重的单页时间线。HyperFrames 0.10.58 `check` 通过：运行时、布局、动效、音频门控均为 0 error，对比度 110/110 通过；另有 16 条 lint 提示与 9 条 craft 提示，涉及重叠 GSAP tween、复杂/密集场景层级、少数小字字号或停留时长，均为非阻断建议。单进程低内存渲染已实测成功；若更改后遇到前半段全黑或内存压力，优先排查 `opacity:0` 仍参与绘制的高成本 `filter/blur` 元素，必要时拆分场景合成。

## 验证范围与已知限制

**已验证**

- 最终成片由 HyperFrames 0.10.58 实际编码并回报产物校验通过（1,875 帧）；`ffprobe` 核验编码、分辨率、帧率、帧数、时长、色彩标签与音轨参数，FFmpeg 全流解码退出码 0。
- 从最终 MP4 实际解码抽取 4 张 1080p 关键帧（4.9、35.0、55.3、59.8 s）与 36 格分镜；人工复核分镜全图和 4 张关键帧，检查品牌页眉、主标题、S1 滑块、S5 路由面板、S8 安装演示及片尾海报。分镜全图用于核对 S2 数值、S4 三张交互卡、S6 六款外观、S7 四张收藏卡与场景衔接的整体排布。
- 复渲过程中发现并修复了 S8 彩色标题矩形底块，重渲染后抽帧确认 S3、S6、S7、S8 标题恢复干净渐变背景。
- EBU R128 / true-peak 实测与全片黑帧阈值检测；成片 AAC 实测 −14.4 LUFS / LRA 0.6 LU / 真峰 −9.3 dBFS，BGM 母带独立实测 −14.4 LUFS / LRA 0.6 LU / 真峰 −9.3 dBFS；仅片尾 `62.133333–62.466667 s` 检出有意淡黑，其余未检出全黑段。

**未验证 / 限制**

- 本次以最终编码的解码帧与客观指标验收，未进行人工逐帧播放审片、专业监听环境下的主观听感评审或跨设备色彩比对；响度不代替听感。
- 宣传片仓库侧检查在同一变更集执行：`pnpm test` 退出码 0（包配置、构建确定性、宿主供给与宿主应用规格、客户端冒烟全部通过；stderr 中的 jsdom WebGL 不可用提示为测试环境预期日志），`pnpm typecheck` 退出码 0。插件业务源码未因宣传片工作而改动。
- 仅交付 16:9 横屏 1080p 成片；没有制作 4K、竖屏 9:16、英文字幕版、真人/配音旁白版或短视频剪裁版。
- 未上传任何视频平台，未测试特定平台的二次转码、版权识别或封面抓取结果。文件采用通用 H.264 High + AAC-LC 组合，可直接本地播放或作为手动上传母版。
