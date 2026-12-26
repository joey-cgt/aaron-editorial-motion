# Aaron Editorial Motion — 杂志感交互动效口播包装 Skill

一套独立、自包含的 AI 口播视觉包装 Agent Skill 与 Remotion 渲染引擎，复刻 `Aaron | AI Made Simple` 的**杂志排版 × 拟物交互 UI × 程序化动态信息图**风格，并针对中文小红书 / 抖音竖屏实操完成了全面升级。

## 核心特性

- **原生双比例自适应**：同一套工程与组件原生支持 **`3:4`（`1080×1440`，小红书高点击信息流）** 与 **`9:16`（`1080×1920`，抖音/视频号/小红书全屏）**，非暴力裁切。
- **8 套内置三极性色板 + 一键换肤**：
  - `apple-modern`（苹果浅灰白 `#F5F5F7` × 深空黑 `#1D1D1F` × 银灰 `#AAAAAA` × 系统蓝 `#007AFF`）
  - `moss-lime-editorial`（日系青柠森系：暖米白 `#FFFEEF` × 荧光青柠 `#9FD700` × 灰松石绿 `#446158` × 深苔藓黑 `#272C1A`）
  - `aaron-rose-magenta`（Aaron 原版玫瑰纸白 × 深梅黑 × 亮洋红）
  - `crimson-navy-editorial`（猩红 × 暖象牙白 × 牛津深蓝）
  - `amazon-commerce`（亚马逊橙 × 深海墨蓝 × 石板蓝 × 云灰白）
  - `cobalt-executive` / `emerald-clarity` / `amber-editorial`
  - 支持在 `plan.json` 中通过 `paletteId` 一键切换，或用 `paletteOverride` 精准覆写单色。
- **38 种交互动效与实操装裱原语 + 5 种场景转场**：
  - 覆盖双球流光、路线蓝图、矢量 `≠` 对比管道、全屏高潮插卡、时间轴、总结收藏卡、仪表盘、竞马柱图；
  - 新增 **11 种高阶交互与数据动效原语（`#28–#38`）**：手绘批注式 Prompt 框、多源漏斗汇聚、动态重排热力排行榜、2.5D 拟物审计拨动开关矩阵、巨型滚动数字折线、扑克扇形抽牌、360° 同心雷达扫描、玻璃能量罐堆叠、LED 点阵翻牌记分板/横幅、关键词评论弹抽屉、长文档字段胶囊抽取；
  - 新增 **`sunburst_wipe` 10 瓣几何放射快门转场**（100% 绑定当前色板自动换肤）；
  - 内置 **`media_showcase`（极简浏览器框 / 手机样机框 / 实付战报卡）** 与 **`media_collage`（素材三件套拼贴）**，无缝装裱真实操作录屏与截图，并强制 `<Sequence>` 局部时间轴隔离。
- **双模式人像呈现**：
  - **极简圆角矩形蒙版（推荐）**：省略 `video.matteSrc` 自动切换为四边大圆角悬浮人像框 + 头顶前景磨砂玻璃高亮卡，零毛边、零闪烁、完整露出胸肩，渲染提速 35%+；
  - **3D 破框人像抠像**：支持 RMBG-1.4 + `--person-gate`（SegFormer-B0 纯人像门控 + 最大连通域过滤）。
- **单行三极性关键词高亮字幕 + 克制 UI 微音效**：100% 单行零外描边、词级时间戳精准弹亮，内置 25 条去重 UI 交互音效。
- **封面生成器**：内置 `EditorialCover` Composition，支持一键导出 `3:4` 与 `9:16` 同风格高清封面。

---

## 目录结构

```text
aaron-editorial-motion/
├── SKILL.md                  # Agent Skill 核心工作流与硬约束规范
├── references/
│   ├── visual-system.md      # 8 套色板、3:4/9:16 几何规范与文字减法原则
│   └── scene-primitives-catalog.md  # 38 种场景原语、5 种转场与 plan.json Schema 手册
├── styles/
│   └── registry.json         # 多色板主题注册表
├── scripts/
│   ├── prep_media.py         # 头尾精剪 + 30fps CFR H.264 归一化 + 音文对齐
│   ├── trim_bookends.py      # VAD 头尾无效录制空段安全裁剪
│   ├── align_audio.py        # Qwen3-ASR + Qwen3-ForcedAligner 毫秒级对齐
│   ├── extract_portrait_matte.py  # 选择性人像抠像（支持 --person-gate）
│   └── verify_aaron_render.py     # Preflight 分镜预览网格 & 渲染后全片 QA
└── studio/                   # Remotion 4 渲染工程（含字体与 UI 微音效）
```

---

## 快速安装与使用

### 1. 作为 Agent Skill 安装
将本仓库克隆到工作区或全局 Skill 目录即可自动发现：
```bash
git clone https://github.com/joey-cgt/aaron-editorial-motion.git .agents/skills/aaron-editorial-motion
```

### 2. 环境依赖安装
- **Python 环境**（需本机已安装 `ffmpeg` / `ffprobe`）：
  ```bash
  pip install -r requirements.txt
  ```
- **Remotion 渲染工程**（Node.js 18+）：
  ```bash
  cd studio
  npm install
  npm run typecheck
  ```

### 3. 标准 4 步出片流水线
```bash
# 1. 原片归一化与字词级对齐
python scripts/prep_media.py --video "<原片.mp4>" --project my-video

# 2. 按 references/scene-primitives-catalog.md 生成 projects/my-video/plan.json
# 3. 打包并生成分镜安全线预览图（Preflight 审核）
cd studio && npx remotion bundle src/index.ts --out-dir=build && cd ..
python scripts/verify_aaron_render.py preflight --plan projects/my-video/plan.json --out-dir projects/my-video/preflight

# 4. 全量渲染成片与全片自动 QA 巡检
cd studio && npx remotion render build AaronEditorialVideo "../projects/my-video/out/final.mp4" --props="../projects/my-video/plan.json" --codec=h264 --crf=18 --pixel-format=yuv420p && cd ..
python scripts/verify_aaron_render.py qa --video projects/my-video/out/final.mp4 --plan projects/my-video/plan.json --out-dir projects/my-video/qa
```
