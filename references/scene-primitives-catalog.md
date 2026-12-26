# AaronEditorialMotion 场景原语与 `plan.json` 目录

所有场景均定义在 `plan.json` 的 `scenes[]` 数组中，每段场景声明 `startSec`、`endSec`、`themeMode`（`light | dark | interstitial | live_full`）、`portraitMode`（`none | popout_card | live_depth | live_clean`）、`hudActiveStep`、`hudCompletedSteps` 与 `payload`。

## 38 种核心场景原语 + 5 种场景转场 + 3 种常驻 HUD 模式（含实时秒表）

> **HUD 模式（`hud.mode`）**：`top_steps`（顶部 3–4 步胶囊进度条，建议省略冗余英文 `eyebrow`，支持 `stopwatchTotalSec` 挂接 `#14` 实时倒计/正计秒表）｜`left_rail`（左侧 `01–0N` 流光珠竖轨）｜`right_tabs`（杂志特刊右侧边栏书签页签 + 顶部 `P.01` 期刊眉标，源自 `#12`）｜`none`。
>
> **入场转场（`scene.transitionIn`）**：`cut`（硬切，默认）｜`slide_left`（左滑推入）｜`zoom_in`（弹簧推进）｜`fade`（柔和淡入）｜**`sunburst_wipe`**（10 瓣几何放射快门，12 帧内以当前色板 `palette.darkBg` / `palette.accent` 交替扇叶高速旋开，适合重磅章节翻转、反转金句或高潮切换，**全片建议 1–2 次**避免视觉疲劳）。

1. **`dual_sphere_flow`（双球流光隐喻）**
   - **适用**：开场 Hook 抛矛盾、划除旧门槛引出新方法（如 `零基础 → AI 做推文`）。
   - **关键字段**：`leftTitle`/`leftSub`（建议置空做减法）、`rightTitle`/`rightSub`（建议置空）、`topPill`、`strikeAtSec`（触发强调色斜线划除旧命题，中心徽章自动切换为清晰矢量 `<ArrowRight />`，绝不使用易错位的斜体 `≠` 字符）、`verdictPill`/`verdictAtSec`（弹出反转深底定论）。
2. **`roadmap_grid`（编号路线总览卡）**
   - **适用**：给出全片 `01 / 02 / 03` 框架总纲或工具组合，建立留存预期。
   - **关键字段**：`titlePrefix`、`titleItalic`、`cards[]`（含 `num`、`title`、`sub`、`badge`、`highlight`、`revealAtSec`——**当全部卡片省略 `sub`/`badge` 做文字减法时，自动切换为居中紧凑自适应宽度，序号放大至 `80px`、主标题放大至 `60px`，深色画布高亮卡改用 `palette.accentBright` 发光描边**；首张卡片 `revealAtSec` 应紧贴场景起点 `+0.25s`，杜绝开场空屏等待）。
3. **`checkpoint_gates`（透视安检门与斜纹拦杆）**
   - **适用**：现实门槛校验、避坑筛查、多条件把关（支持 `gateState: "locked"` 震动拒行 或 `"lift"` 82° 抬杆放行）。
   - **关键字段**：`gateNumber`、`gateLabel`、`gateState`、`actionAtSec`、`items[]`（`reject`/`pass`）、`verdictBadge`、`taskCardTitle`。
4. **`inequality_split`（巨型矢量 `≠` 双机制管道流光对比）**
   - **适用**：拆解正反做法或两种底层逻辑反差（中心徽章内置自绘几何矢量 `<NotEqualIcon />` SVG，彻底杜绝字体错乱；标题建议用 `VS` 替代易变形的斜体 `≠` 文本）。
   - **关键字段**：`symbol`（`≠ | = | VS`）、`leftCard`、`rightCard`（`tag`/`sub`/`rewardPill` 均支持留空隐藏做文字减法）、`bottomBanner`（可选）。
5. **`dark_polarity_bars`（深梅黑双极性进度对比条）**
   - **适用**：痛点放大、两种文化/机制底层反差可视化。
   - **关键字段**：`rows[]`（`label`/`tag`/`fillPct`/`accentFill`/`note`/`revealAtSec`）、`verdictPill`。
6. **`magenta_interstitial`（全屏亮洋红高潮插卡）**
   - **适用**：全片最高潮定语或重磅章节切换前的 `0.8–2.3s` 情绪核爆点；支持 `irisWipeOut: true`（末尾 9 帧白色圆形虹膜扩散）、`toggleSwitch: true`（`#08` 巨型交互拨动开关）与 `glowPillLabel`（`#09` 霓虹发光状态大胶囊）。
   - **关键字段**：`eyebrow`、`circleLabel`、`headline`、`subItalic`、`orbitOrbs`、`irisWipeOut`、`toggleSwitch`、`glowPillLabel`。
7. **`router_branch`（分流拨片路由决策图）**
   - **适用**：帮观众对号入座的二选一决策树（中央粉色分流拨片随口播左右摆动，点亮对应路径与结果槽）。
   - **关键字段**：`sourcePrompt`、`leftBranch`、`rightBranch`（各含 `condition`/`outcome`/`activeAtSec`）、`bottomVerdict`。
8. **`timeline_tube`（串联玻璃管道路径图）**
   - **适用**：多步行动路径、先后顺序建议（支持将误区项标为 `status: "crossed"` 划除）。
   - **关键字段**：`steps[]`（`num`/`title`/`sub`/`status`/`badge`/`revealAtSec`）、`crossNote`。
9. **`summary_cta`（可截图总结清单 + 点亮书签收藏卡）**
   - **适用**：结尾 3–5 秒放在破框真人上方，右上角书签在 `bookmarkAtSec` 弹跳点亮为实心强调色。
   - **关键字段**：`cardTitle`、`items[]`、`bookmarkAtSec`、`footerLabel`。
10. **`live_depth`（全屏实拍景深 / 前景磨砂高亮卡）**
    - **适用**：章节强调、核心收益定调或直击灵魂反问句。
    - **双模式自适应**：
      - 省略 `video.matteSrc` 时（**推荐，100% 零遮挡**）：自动在人物头顶正上方渲染**深色磨砂玻璃前景高亮卡**（`topCapsule` + `giantBackdropText`，如 `[AI 变现案例] +¥300`），彻底杜绝后置大字被头发遮死看不清的问题；
      - 提供 `video.matteSrc` 时：将 `giantBackdropText`、`showPinkArch`、`floatingTags` 夹在原始实拍与抠像前景人物之间（注意避免把两侧浮字放得离头发过近）。
11. **`clean_live`（零包装真诚收尾）**
    - **适用**：片尾最后 `1.0–1.8s`，撤除所有 UI 包装回归真诚人设收束。
12. **`dual_gauges`（双半圆仪表盘指针表，源自 `#10`）**
    - **适用**：双维度“值不值得”评估（如金钱 vs 时间、风险 vs 收益），双指针弹簧扫过渐变弧段。
    - **关键字段**：`titlePrefix`、`titleItalic`、`gauges[]`（`title`/`leftLabel`/`rightLabel`/`targetPct`/`animateAtSec`）。
13. **`caution_bar_chart`（斜跨警戒带对比柱状图，源自 `#10`）**
    - **适用**：避坑提醒、揭穿虚高数据/认知盲区，双柱动态升起后砸入黑底粉边斜跨警戒封条 `⚠ ... ⚠`。
    - **关键字段**：`quoteLine`、`quoteHighlight`、`bars[]`、`cautionTapeText`、`cautionTapeAtSec`。
14. **`verdict_scorecard`（暗黑核验判决卡，源自 `#10`）**
    - **适用**：结尾综合打分与二选一最终判决（如 `会赚钱` vs `先不要做`），清单逐行打勾 + 底部双大钮交替高亮。
    - **关键字段**：`checks[]`、`leftOption`、`rightOption`（含 `activeAtSec`）。
15. **`essay_redline_diff`（划除改写对照卡，源自 `#12`）**
    - **适用**：文案改写、话术升级、认知纠偏，粉色竖条配对「灰划除旧表达 → 纯白高亮新表达」+ 底部等式落款（如 `= my style`）。
    - **关键字段**：`pairs[]`（`before`/`after`/`revealAtSec`）、`formulaLeft`、`formulaRight`。
16. **`parallel_progress_board`（多线程并发进度面板，源自 `#12`）**
    - **适用**：多线任务拆解、团队分工、系统自动化后台运转，`A1..A5` 进度条同步从 `0%` 飙至 `100% ✓` 并弹出浮动白条提示。
    - **关键字段**：`quoteHeader`、`tasks[]`（`code`/`label`/`targetPct`/`finishAtSec`）、`floatingTip`。
17. **`status_timeline_bars`（系统健康度竖条监控窗，源自 `#03`）**
    - **适用**：事件复盘、宕机/故障分析、周期波动与习惯打卡，多行历史状态竖条配洋红扫描线逐格点亮异常柱。
    - **关键字段**：`dateHeader`、`rows[]`（`name`/`sub`/`outageIndices`）、`summaryPill`。
18. **`power_ladder_rank`（阶梯等级排行榜，源自 `#07`）**
    - **适用**：Top N 工具/方法实力梯度排行，左侧能量柱 + 右侧 `LV 1 → LV MAX` 阶梯条，支持高阶项高斯模糊待解锁。
    - **关键字段**：`unlockedCount`、`items[]`（`level`/`label`/`fillPct`/`badge`）。
19. **`growth_curve_chart`（带事件气泡的增长折线图，源自 `#07`）**
    - **适用**：商业增长复盘、流量/收益爬坡，折线实时绘制并弹出关键节点黑标与洋红 `值得看` 强调气泡。
    - **关键字段**：`chartTitle`、`metricStart`/`metricEnd`、`points[]`、`milestones[]`。
20. **`spotlight_tree`（审讯室聚光灯追问树，源自 `#07`）**
    - **适用**：深度灵魂拷问、第一性原理剥洋葱，深梅黑顶部晃动吊灯洒下锥形光束，内部逐层展开追问树。
    - **关键字段**：`rootQuestion`、`branches[]`（`label`/`children`/`revealAtSec`）、`footerCaption`。
21. **`interactive_poll_cta`（互动二选一投票 + 评论打字卡，源自 `#03`）**
    - **适用**：强互动争议话题结尾，置于破框真人上方，用双选项按钮 + 闪烁光标打字评论框引导观众评论。
    - **关键字段**：`question`、`optionA`、`optionB`、`typingDraft`、`typingStartSec`。
22. **`isometric_layer_stack`（等距 3D 菱形叠层建筑，源自 `#13`）**
    - **适用**：从底层到顶层的 4–6 步系统搭建/能力金字塔，自底向上逐层堆叠亮粉 3D 菱形并联动左侧耗时进度轨。
    - **关键字段**：`topBadge`、`timeAxisLabel`、`layers[]`（`num`/`label`/`revealAtSec`）。
23. **`winning_bar_race`（多柱竞马冠军高亮，源自 `#14`）**
    - **适用**：多方案/多创意/多渠道数据竞马，唯一胜出柱飙高翻红并弹出黑底 `★ WINNING` 标。
    - **关键字段**：`winnerBadge`、`bars[]`（`label`/`heightPct`/`isWinner`）、`revealWinnerAtSec`。
24. **`advisory_roundtable`（圆桌多角色顾问团，源自 `#15`）**
    - **适用**：多视角评估复杂决策（定价/转型/策略），椭圆桌四周 4–5 个角色节点向中心抛出不同立场气泡 + 底部报告卡。
    - **关键字段**：`centerQuestion`、`advisors[]`（`role`/`sub`/`stance`/`revealAtSec`）、`reportItems`。
25. **`puzzle_what_why`（互锁拼图 WHAT ↔ WHY 清单，源自 `#04`）**
    - **适用**：带 `高/中/低` 优先级的行动整改清单，左侧“要改什么”通过拼图凸耳直接锁扣右侧“为什么重要”。
    - **关键字段**：`leftColHeader`、`rightColHeader`、`rows[]`（`num`/`priority`/`what`/`why`/`revealAtSec`）。
26. **`media_showcase`（杂志感实操录屏 / 手机样机装裱窗）**
    - **适用**：将用户的真实操作录屏（ChatGPT、网页搜索、公众号编辑器、成品推文滚屏）或截图凭证无缝融入 Aaron 三极性画布（原生支持 9:16 与 3:4）。
    - **关键字段**：
      - `mediaType`（`'video' | 'image'`）、`mediaSrc`（相对 `public/`，视频必须先静音转为 30fps CFR H.264）、`startFromSec`、`playbackRate`（组件已内置 `<Sequence from={sceneStartFrame}>` 局部时间轴隔离，绝不卡末帧）；
      - `frameStyle`（`'browser'` 极简三点浏览器窗 ｜ `'phone'` 手机样机框 ｜ `'card'` 悬浮卡片）；`windowTitle` 留空则只保留极简三圆点，杜绝小字杂乱；
      - `statsPills[]`（手机样机右侧数据战报卡，`label` 可留空只留大字数值，**首张卡 `revealAtSec` 应紧贴场景起点防止右侧空窗**）；
      - `floatingProof`（手机样机右侧实付/好评凭证图，支持 `objectPosition` 精准裁框规避敏感信息）；
      - `calloutPill` / `calloutAtSec`（底部精炼要点胶囊，按需启用）。
27. **`media_collage`（素材三件套错落拼贴汇聚卡）**
    - **适用**：展示多份输入材料（如参考排版截图 + 客户原图 + 活动文案）依次飞入并汇聚至目标工具/动作。
    - **关键字段**：`titlePrefix`、`titleItalic`、`cards[]`（`num`/`label`/`imageSrc`/`objectPosition`/`revealAtSec`）、`targetPill`、`targetAtSec`。
28. **`annotated_prompt_card`（手绘批注式 Prompt / 终端框）**
    - **适用**：讲解提示词公式、AI 指令拆解、CLI 命令拆步教学，高亮局部关键词并弹出悬浮批注胶囊，支持点击发送按钮弹跳。
    - **关键字段**：`stepNum`（可选大序号）、`title`、`variant`（`'chat' | 'terminal'`）、`lines[]`（`text`/`highlight`/`annotation`/`revealAtSec`）、`sendAtSec`、`footerHint`。
29. **`funnel_tube_convergence`（多源信息漏斗管道汇聚）**
    - **适用**：多渠道数据、多份参考素材或多重输入经贝塞尔发光导管汇聚成单一中枢/结论。
    - **关键字段**：`titlePrefix`、`titleItalic`、`sources[]`（`label`/`badge`/`revealAtSec`，最多 6 项）、`targetTitle`、`resultPill`、`resultAtSec`。
30. **`live_sorting_leaderboard`（动态重排热力排行榜）**
    - **适用**：实测跑分、方案优劣对比或认知颠覆，卡片按 `initialOrder` 初始排列，在 `sortAtSec` 物理滑移重排至 `finalRank`，第 1 名点亮渐变热力条。
    - **关键字段**：`headerTitle`、`items[]`（`label`/`score`/`scoreText`/`initialOrder`/`finalRank`）、`sortAtSec`、`sortTags[]`。
31. **`audit_switch_matrix`（2.5D 拟物审计拨动开关矩阵）**
    - **适用**：发布前硬指标核验、系统合规巡检、避坑清查，2×2 或 2×3 网格内拟物滑动开关逐一拨动并切换 `pass`（绿勾右拨）或 `alert`（强调色预警左拨）。
    - **关键字段**：`headerTitle`、`cells[]`（`label`/`status: 'pass' | 'alert'`/`statusText`/`activateAtSec`）。
32. **`metric_sparkline_hero`（巨型滚动数字 + 实时面积折线）**
    - **适用**：核心收益、完播率、增长倍数等单一重磅数据揭晓，顶部来源徽章 + 巨型滚动数字 + 实时绘制的区域渐变折线与末端脉冲亮点。
    - **关键字段**：`sourceBadge`、`sourceValue`、`metricValue`、`metricPrefix`、`metricSuffix`、`curvePoints[]`（`0–100` 归一化数组）、`caption`。
33. **`fanned_card_deck`（扑克扇形卡组抽牌聚焦）**
    - **适用**：从 3–7 套模板、模型、渠道或策略中“抽出一张王牌”，展开扇形牌堆后在 `pickAtSec` 抽离放大 `pickedIndex` 卡片并柔化其余背景牌。
    - **关键字段**：`deckBadge`、`cards[]`（`num`/`title`/`detail`）、`pickedIndex`、`pickAtSec`。
34. **`radar_scan_targets`（同心雷达 360° 扫描锁定）**
    - **适用**：机会挖掘、需求扫描、竞品侦测与精准定位，同心圆雷达扇面 360° 持续扫描并在极坐标位置弹出锁定目标标签卡。
    - **关键字段**：`topPill`、`targets[]`（`label`/`angleDeg`/`radiusPct`/`revealAtSec`）。
35. **`stacked_jar_meter`（玻璃能量罐分层堆叠仪表）**
    - **适用**：时间/产能/成本/价值累积可视化，分层色块依次落入磨砂玻璃罐中，右侧同步累加总数值与总结胶囊。
    - **关键字段**：`topBanner`、`layers[]`（`label`/`value`/`revealAtSec`）、`unitLabel`、`summaryPill`。
36. **`led_scoreboard_banner`（LED 点阵翻牌记分板 / 高亮横幅）**
    - **适用**：`mode: "scoreboard"` 用于新旧方案/人机效率翻牌拉开比分（`scoreBefore` 在 `flipAtSec` 翻为 `scoreAfter`）；`mode: "banner"` 用于零成本、重磅口号或全屏大字横幅（长文案自动缩放不越界）。
    - **关键字段**：`mode`（`'scoreboard' | 'banner'`）、`text`、`leftLabel`、`rightLabel`、`scoreBefore`、`scoreAfter`、`flipAtSec`、`subBadge`。
37. **`keyword_comment_drawer`（关键词评论打字 + 资料包弹抽屉 CTA）**
    - **适用**：片尾高转化引流（“评论区回复 XXX 领资料”），模拟打字光标输入关键词 -> 点亮发送按钮 -> 展开打包资料清单抽屉。
    - **关键字段**：`triggerPill`、`keyword`、`typingStartSec`、`cardTitle`、`resources[]`（`num`/`label`）、`expandAtSec`。
38. **`document_strip_extract`（长文档/合同字段胶囊抽取卡）**
    - **适用**：把杂乱文档、长合同、调研报告或网页信息拆成结构化键值对胶囊，重点字段标记 `highlight: true` 以强调色反白突出。
    - **关键字段**：`cardTitle`、`rows[]`（`field`/`values[]`/`highlight`/`revealAtSec`）。
