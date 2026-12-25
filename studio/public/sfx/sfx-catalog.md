# SketchExplainer 独立微音效库（22 音色，防撞声编排指南）

所有音效位于 `sketch-explainer/studio/public/sfx/`（44.1kHz 立体声 WAV，已做 RMS 归一化，推荐音量 `0.18 ~ 0.25` 克制铺垫）。

## 硬性听感规范
- **零高频撞声**：相邻 4 条以内严禁重复同一音色；1～2 分钟视频中，任意单一音效**全片最多出现 1～2 次**（优先全部差异化选声）。
- **克制留白**：平均每 `5 ~ 8s` 配 1 处（每处间隔 ≥ `2.0s`），仅打在转场、划叉否定、清单弹出、画布横移、背景退暗定论等关键节点。

## 22 音色分类速查

| 分类 | 文件名 | 适用视觉节点 |
|---|---|---|
| **转场 / 横推 / 滑轨** | `quick_whoosh.wav`、`deep_whoosh.wav`、`flashback_whoosh.wav`、`ui_slide.wav`、`page_flip.wav`、`shimmer_flash.wav` | 纯水平横推、单次画布滑轨运镜、翻页切换章节、案例切入 |
| **元素弹出 / 确认** | `pop.wav`、`click.wav`、`dudong.wav`、`finger_snap.wav`、`ding.wav`、`triple_ding.wav` | 单元素弹出、清单逐项、点破观点打响指、轻提示 |
| **否定打叉 / 强调定音** | `dagger_slash.wav`、`text_thud.wav`、`system_chime.wav`、`boom_hit.wav`、`hollow_boom.wav` | 陶土红大叉划掉误区、`≠` 撞击、退暗叠 C 位定论大字 |
| **思考 / 升华 / 收束** | `soft_knock.wav`、`water_drop.wav`、`sparkle.wav`、`correct_ding.wav`、`shutter.wav` | 提问质疑、冷静过渡、视野/方法论升华微光、最终打勾 `✓` 收尾 |
