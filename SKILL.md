---
name: aaron-editorial-motion
description: >-
  Use this skill to package talking-head videos in Aaron's (Aaron | AI Made Simple)
  editorial tech motion-graphics style: ~28% 3D pop-out cutout portrait cards &
  behind-the-head depth anchors alternating with ~72% full-screen interactive
  motion diagrams across a tri-polarity color engine (warm rose-cream #F1E9E5,
  deep obsidian plum #160919, hot magenta #D8259B, with full palette-swap
  support), single-line auto-inverting keyword pill subtitles, persistent HUD
  navigation, and crisp UI micro-SFX.
---

# AaronEditorialMotion — 杂志感交互动效口播包装 Skill

独立、自包含的「3:7 人机协同演播」口播视觉包装流水线，完整复刻 Aaron（`Aaron | AI Made Simple`）的杂志排版 × 拟物交互 UI × 程序化动态信息图风格，并原生保留**一键换肤 / 局部色板覆盖接口**。

> **按需加载的参考文档**：
> - 视觉设计系统、多色板库、3:4/9:16 双比例与文字减法规范：[references/visual-system.md](./references/visual-system.md)
> - 38 种交互动效与实操装裱原语（含 B-roll 浏览器/手机样机框、手绘批注 Prompt、漏斗汇聚、动态排行、审计开关、雷达扫描、LED 记分板等）、5 种转场（含 `sunburst_wipe`）、3 种 HUD 模式与 `plan.json` Schema 手册：[references/scene-primitives-catalog.md](./references/scene-primitives-catalog.md)

---

## 环境与目录入口

- **Python 环境**：工作区 `.venv\Scripts\python.exe`（需 `torch`、`transformers`、`modelscope`、`opencv-python`、`pillow`、`numpy`、`qwen-asr`）。
- **独立工具链根目录**：`aaron-editorial-motion/`
  - `styles/registry.json`：**多色板主题注册表**，内置 8 套验收色板：`aaron-rose-magenta`（原版）、`apple-modern`（苹果浅灰白 × 深空黑 × 银灰 × 系统蓝）、`emerald-volt`（深祖母绿 × 电光柠 × 纯净白 × 曜石黑）、`crimson-navy-editorial`（猩红 × 象牙白 × 牛津深蓝）、`amazon-commerce`（亚马逊橙 × 深海墨蓝 × 石板蓝 × 云灰白）、`cobalt-executive`、`emerald-clarity`、`amber-editorial`；支持直接从用户上传色卡图抽色新增预设或在 `plan.json` 用 `paletteOverride` 覆写任意 Token。
  - `scripts/prep_media.py`：头尾空段精剪、30fps CFR H.264（`-g 30`）归一化、Qwen3-ASR / ForcedAligner 毫秒级字词对齐。
  - `scripts/extract_portrait_matte.py`：仅针对真人出镜片段（约占全片 25%–30%）执行 RMBG-1.4 选择性人像抠像，支持 `--person-gate`（SegFormer-B0 纯人像语义门控 + 最大连通域过滤，剔除发顶墙贴/杂物）与 `--crop-bottom-ratio`；输出 VP9-Alpha `.webm`。
  - `scripts/verify_aaron_render.py`：自动按画幅比例（`9:16` 或 `3:4`）绘制安全线，生成渲染前 Preflight 关键帧拼图与渲染后全片 QA 巡检网格图。
  - `studio/`：独立 Remotion 4 渲染工程（Composition ID：`AaronEditorialVideo`，**原生自适应 `1080×1920`（9:16）与 `1080×1440`（3:4）双比例** @ 30fps）。
  - `projects/<proj>/`：单项目目录（`source/`、`storyboard.md`、`plan.json`、`preflight/`、`out/`、`qa/`）。

### 替换色板与自定义主题接口（Palette Swap）
无需修改组件逻辑，在项目的 `plan.json` 中任选以下方式即可换肤：
1. **整套切换预设色板**：设置 `"paletteId": "apple-modern"`（可选 8 套内置色板）；
2. **局部精细覆写 Token**：保留基准 `paletteId` 并增加 `"paletteOverride": { ... }`；
3. **深底文字高对比铁律**：定制暗色调高饱和色板（如深蓝底配猩红）时，必须单独设置高明度 `accentBright` 供深色画布上的高亮文字与序号使用，且所有组件表面/珠光/边框必须 100% 绑定 `palette` Token，严禁硬编码洋红/紫梅色值。

### 原生 3:4 (`1080×1440`) 与 9:16 (`1080×1920`) 双比例输出
- 只需在 `plan.json` 中设置 `"width": 1080, "height": 1440`（小红书信息流高点击 3:4）或 `"width": 1080, "height": 1920`（9:16 全屏），`HudNavigation`、`PopoutPortraitDock`、`AaronSubtitleTrack`、`StageBox`、`MediaStageBox`、`LiveDepthScene` 与 `verify_aaron_render.py` 均会根据画幅自动重排，绝非暴力裁切。

---

## 标准 6 步生产流水线

### Step 1：原片预处理与零错字对齐
1. 运行预处理脚本（若用户已有逐字稿或字幕，务必传 `--text-file` / `--srt`）：
   ```powershell
   .venv\Scripts\python.exe aaron-editorial-motion\scripts\prep_media.py `
     --video "<原片路径>" `
     --project "<proj>" `
     [--srt "<字幕.srt>" | --text-file "<逐字稿.txt>"]
   ```
2. 用 `read_file` 复核 `source_inspect.jpg` 确认人物头顶位置、服装颜色以及原片是否自带底部硬字幕；复核 `alignment.json` 修正所有专业词/同音错字。
- **完成标准**：`studio/public/media/<proj>.mp4` 为 30fps CFR H.264（`-g 30`），且文案时间轴零错字。

### Step 2：导演分镜拆解（3:7 人机比例 × 三极性情绪弧）
查阅 [references/visual-system.md](./references/visual-system.md) 与 [references/scene-primitives-catalog.md](./references/scene-primitives-catalog.md)，输出 `projects/<proj>/storyboard.md`：
1. **3:7 人机节奏锁死**：真人出镜总时长控制在 `25%–32%`（底部破框人像卡 `popout_card` 占 `18%–25%` + 全屏景深/真诚收尾 `live_depth`/`live_clean` 占 `3%–8%`）；纯全屏动态图解占 `68%–75%`。
2. **注意力重启法则**：任意连续浅色纯图解不超过 `12–16s`，到限前必触发「浅↔深极性翻转」「真人回归 2–4s」或「1.2–2.0s 全屏强调色高潮插卡」。
3. **语义到视觉映射**：开场用 `dual_sphere_flow` + 破框真人；总纲用 `roadmap_grid`；现实门槛/避坑用深色 `checkpoint_gates` 或 `audit_switch_matrix`；Prompt 拆解用 `annotated_prompt_card`；多源汇总用 `funnel_tube_convergence`；排名/测评分动态揭晓用 `live_sorting_leaderboard`；双机制对比用 `inequality_split` 与深色 `dark_polarity_bars`；数据增长/占比用 `metric_sparkline_hero` / `stacked_jar_meter`；多方案挑优用 `fanned_card_deck`；需求雷达扫描用 `radar_scan_targets`；比分翻牌/关键词大牌用 `led_scoreboard_banner`；长文档字段抽取用 `document_strip_extract`；高潮定论用 `magenta_interstitial` + `live_depth`（章节重磅切换可配 `transitionIn: "sunburst_wipe"`）；分支选择用 `router_branch`；路径总结用 `timeline_tube` + `summary_cta`；评论区引流资料包用 `keyword_comment_drawer`；最后 `1.0–1.8s` 用 `live_clean` 零包装真诚收尾。

### Step 3：人像呈现模式决策（极简圆角矩形蒙版 vs 3D 破框抠像）
根据原片背景复杂度二选一（由 `plan.json` 是否提供 `video.matteSrc` 自动切换）：
1. **方案 A · 极简圆角矩形蒙版（复杂室内背景 / 追求极致干净零毛边首选！）**：
   - 当原片人物身后有**墙贴、电脑屏幕、杂物、网布椅背紧贴发际线**，或用户偏好干净稳重的苹果发布会质感时，**直接省略 `video.matteSrc`（跳过抠像耗时）**。
   - `PopoutPortraitDock` 会自动切换为**四边大圆角（`42px`）悬浮人像画框**，完整露出头顶、双肩、胸部与持麦手势，零毛边、零闪烁，且全量渲染速度提升 35%+。
   - 同时 `LiveDepthScene` 会自动切换为**头顶正上方前景磨砂玻璃高亮卡**（如 `[AI 变现案例] +¥300`），彻底避免后置大字被浓密头发挡住看不清的问题。
2. **方案 B · 3D 破框人像抠像（纯色/干净背景适用）**：
   - 仅将 `popout_card` 与 `live_depth` 区间传给 `extract_portrait_matte.py`，**务必开启 `--person-gate`**（SegFormer-B0 纯人像语义门控 + 最大连通域过滤，避免 RMBG-1.4 把背景物体一起抠进来）：
   ```powershell
   .venv\Scripts\python.exe aaron-editorial-motion\scripts\extract_portrait_matte.py `
     --video "aaron-editorial-motion\studio\public\media\<proj>.mp4" `
     --segments "0:9.3,32.8:36.4,55.6:62.5" `
     --crop-bottom-ratio 1.0 `
     --step 4 --infer-size 384 --person-gate `
     --out-webm "aaron-editorial-motion\studio\public\media\<proj>-matte.webm" `
     --preview-jpg "aaron-editorial-motion\projects\<proj>\source\matte_preview.jpg"
   ```
   - 生成后务必 `read_file` 审查 `matte_preview.jpg`；若发际线附近仍有杂物残边，果断切换为**方案 A（圆角矩形蒙版）**，绝不带着脏抠像出正片。

### Step 4：生成 `plan.json`、文字减法与实操素材预处理
1. **实操录屏 / B-roll 接入规范**：若用户提供操作录屏或图片素材（如 `M1–M6`），先全部静音转码为 30fps CFR H.264（`-g 30 -pix_fmt yuv420p`）放入 `studio/public/media/<proj>-assets/`，再通过 `media_showcase`（浏览器/手机样机框）与 `media_collage`（三卡拼贴）装裱进 Aaron 三极性画布。
   - **硬约束**：所有场景内嵌套的 B-roll `<OffthreadVideo>` 必须包在 `<Sequence from={sceneStartFrame} durationInFrames={sceneDurationFrames} layout="none">` 内（已在 `EditorialMediaScenes.tsx` 固化），确保从场景局部 `0s + startFromSec` 起播，绝不卡在视频末帧。
   - **替换素材同步提醒**：若用户中途更新了某段 B-roll 原文件，务必重新转码并重新 `npx remotion bundle`（或同步覆盖 `build/public/media/`）后再渲染。
2. **手机端大字极简减法与字号硬底线（Mobile-First Declutter）**：
   - **默认去掉看不清的冗余小字**：删除英文小眉标（`eyebrow`）、卡片补充小副文案（`sub`/`leftSub`/`rightSub`）、冗余小角标与浏览器假 URL，只留大标题、核心短词与高反差数字；**全库 38 原语强制执行大字下限（正文 `≥ 34–40px`、标签 `≥ 24–30px`、零 `< 24px` 蚊子字），极简卡片自动居中收紧宽度不留空条**。
   - **人物露出高度**：无论圆角矩形蒙版还是 3D 破框，人物构图必须**至少完整露出双肩与胸部（含持麦/手势区）**，避免只露半张脸显得局促。
   - **禁止斜体衬线渲染数学符号**：严禁把 `≠` 等数学符号交给斜体衬线字体渲染（易斜向错位变形）；`InequalitySplit` 中心已固化自绘几何矢量 `<NotEqualIcon />`，开场 `DualSphereFlow` 改用清晰矢量 `<ArrowRight />`，大标题优先写 `VS` 而非生硬字符 `≠`。
   - **零空档入场节奏**：多卡片列表首卡 `revealAtSec` 应紧贴场景起点（`+0.2s~0.3s`），手机样机右侧首张状态卡应与样机同步入场，杜绝屏幕半边长时间空白等待。
   - **无烧录硬字幕原片配置**：若原片本身无底部硬字幕，务必在 `video.crop` 设置 `"concealSourceSubtitles": false, "liveFullScale": 1.0, "liveFullShiftY": 0`，防止底部出现多余黑块或过度放大裁脸。
3. **字幕与音效**：
   - 字幕严格**单行 6–13 字**，每句高亮 1 个核心关键词并指定精准 `highlightAtSec`；
   - 音效只用现代 UI 交互音（`pop.wav`、`click.wav`、`ding.wav`、`correct_ding.wav`、`quick_whoosh.wav`、`ui_slide.wav`、`boom_hit.wav`、`text_thud.wav`、`dagger_slash.wav`、`shutter.wav`、`finger_snap.wav`、`shimmer_flash.wav`、`triple_ding.wav`、`sparkle.wav`），**相邻两条音效严禁重复同一文件**，音量控制在 `0.22–0.30`。
4. 在 `aaron-editorial-motion/studio/` 运行 `npm run typecheck` 确保零报错。

### Step 5：Preflight 分镜效果图预检与用户审核（硬门禁）
1. 在 `aaron-editorial-motion/studio/` 执行单次打包：
   ```powershell
   npx remotion bundle src/index.ts --out-dir=build
   ```
2. 渲染 8 张覆盖全部视觉状态的静帧并合成安全线网格图：
   ```powershell
   .venv\Scripts\python.exe aaron-editorial-motion\scripts\verify_aaron_render.py preflight `
     --plan "aaron-editorial-motion\projects\<proj>\plan.json" `
     --out-dir "aaron-editorial-motion\projects\<proj>\preflight"
   ```
3. 用 `read_file` 逐张审查 `preflight_grid.jpg` 与重点单帧：确认破框人像顶缘清晰、零双字幕重叠、所有元素落在绿色 `96px` 与黄色 `25%` 线内、三极性字幕可读性极佳。交付用户确认分镜与效果图后进入 Step 6。

### Step 6：全量渲染成片与全片自动视觉 QA 终检
1. 渲染 `1080×1920` 30fps 成片：
   ```powershell
   Set-Location aaron-editorial-motion\studio
   npx remotion render build AaronEditorialVideo "../projects/<proj>/out/<proj>-aaron.mp4" --props="../projects/<proj>/plan.json" --codec=h264 --crf=18 --pixel-format=yuv420p
   ```
2. 运行渲染后自动 QA 巡检并逐张 `read_file` 复核 `qa_sheet_*.jpg`：
   ```powershell
   .venv\Scripts\python.exe aaron-editorial-motion\scripts\verify_aaron_render.py qa `
     --video "aaron-editorial-motion\projects\<proj>\out\<proj>-aaron.mp4" `
     --plan "aaron-editorial-motion\projects\<proj>\plan.json" `
     --out-dir "aaron-editorial-motion\projects\<proj>\qa"
   ```
3. 全部无遮挡、无越界、音画同步达标后向用户交付成片路径与 QA 预览图。
