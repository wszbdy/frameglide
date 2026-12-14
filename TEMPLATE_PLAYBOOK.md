# FrameGlide v3.5 · 6 大题材 × 30 套模板防呆选型手册（AI Agent 必读）

> **给所有 AI 编程助手的 10 秒速成指南**：做新视频**不要手写新的 `.tsx` 布局**！直接用 `"compositionId": "FrameGlideUniversal"`，先判断选题属于哪一个题材（`genre`），再直接照抄下面对应题材的 **4 镜配方 + 浅色纸感皮肤**，填进 `episodes/<your-ep>/script.json`，然后跑 `python scripts/build_episode.py episodes/<your-ep>` 即可！

---

## 一、五条不可违反的铁律（防翻车红线）

1. **GitHub 开源项目第 1 镜必须 80% 全幅开场**：
   - `genre` 填 `"github"`，第 1 镜 `template` 必须填 `"github_repo_tour"`。
   - **禁止**把 GitHub 截图塞进旧版 2 列小格子（字会小到看不清或被吞掉一半）。
   - 抓取真实 GitHub 仓库截图时，浏览器视口统一设为 **`1280×720` + `deviceScaleFactor: 2`**（相当于 125% 缩放），消除左右大白边，放到 80% 舞台上清晰锐利。
2. **全片只用浅色纸感硬影皮肤（`L10–L16`），禁止暗黑荧光绿**：
   - 默认轮换池：`L10_comic_cream`（奶油点阵）、`L11_mint_grid`（薄荷青）、`L12_sky_notebook`（晴空蓝）、`L13_editorial_ivory`（象牙白）、`L14_apricot_pop`（柔杏桃）、`L15_lilac_studio`（雾紫）、`L16_vox_sunburst`（复古波普拼贴）。
   - 每期换一个浅色底即可，不写 `lightThemeId` 时引擎会自动按 `genre` 从安全浅色池选色。
3. **转场搭配**：普通镜头之间用 `"whip_pan"` 或 `"arc_glide"`；高潮对比/大转折前用 `"zoom_blur"`（WebGL 真径向模糊硬切）。
4. **单条字幕 ≤ 16 个汉字**：引擎底部已硬性预留 `12.5%` 字幕安全区，字幕永远不会遮挡截图或正文。
5. **渲染前必跑校验器**：`python scripts/validate_script.py episodes/<your-ep>`（`build_episode.py` 也会在 Step 0 自动运行），0 报错再渲染。

---

## 二、6 大题材一秒分流表（先定题材，再挑模板！）

| 选题内容 | `genre` 填这个 | 默认开场第 1 镜 | 推荐 4 镜黄金配方（直接照抄） | 推荐浅色皮肤池 |
| :--- | :--- | :--- | :--- | :--- |
| **介绍 GitHub 仓库 / MCP / 插件 / 网页实测** | `"github"` | `github_repo_tour` | `github_repo_tour` → `github_snippet_deck` → `github_doc_park_pills` → `github_step_cards_3d` | `L10` / `L11` / `L12` / `L13` / `L14` / `L15` |
| **大厂硬刚 / 多榜吃瓜 / 政策条款 / 论文实证** | `"news"` | `news_comic_duel` | `news_comic_duel` → `news_vox_collage` → `news_cursor_doc` → `news_scroll_brake` | `L10` / `L16` / `L13` / `L14` |
| **无截图纯讲原理 / 架构 / 协议互联 / 硬件拆解** | `"knowledge"` | `knowledge_whiteboard` | `knowledge_whiteboard` → `knowledge_hub_map` → `knowledge_bezier_converge` → `knowledge_blueprint_trace` | `L12` / `L11` / `L15` / `L13` |
| **省 99% 对比 / 增长曲线 / 跑分 / 模型生死日期** | `"data"` | `data_before_after` | `data_before_after` → `data_nyt_chart` → `data_giant_stat` → `data_timeline_travel` | `L13` / `L10` / `L12` / `L11` |
| **3 秒爆款开场钩子 / 情绪反转 / 高频盘点** | `"hook"` | `hook_poster_slam` | `hook_poster_slam` → `hook_error_retype` → `hook_slot_cycle` → `hook_comic_split` | `L10` / `L11` / `L14` / `L13` |
| **踩坑复盘 / 技术史档案 / 年度盘点 / 治愈故事** | `"story"` | `story_character_talk` | `story_character_talk` → `story_archival_scrapbook` → `story_annual_review` → `story_sketch_to_color` | `L10` / `L13` / `L14` |

> **混搭技巧**：主视频定了 `genre`（如 `"github"`）后，中间完全可以跨题材调用任意模板（例如第 1 镜用 `github_repo_tour` 80% 亮仓库，第 2 镜插 `data_before_after` 拉杆展示“省 99% Token”，第 3 镜插 `knowledge_hub_map` 讲架构，第 4 镜用 `github_step_cards_3d` 收尾三步安装）——全片依然会自动保持统一的浅色纸感硬影风格！

---

## 三、30 套模板分题材完整清单 & `props` 速查

### 1. GitHub 与长截图（`genre: "github"` · `#01–#06`）

| 编号 | `template` ID | 中文名 | 什么时候用 | 核心 `props` 字段 |
| :--- | :--- | :--- | :--- | :--- |
| `#01` | `github_repo_tour` | **80% 全幅仓库巡检舞台** | **GitHub 视频第 1 镜默认必选！** 80% 占屏展示真实仓库 + 红圈 Star + 框内下滚 | `tag`, `headline`, `repoFullName`, `stars`, `forks`, `license`, `language`, `stickyBadge`, `stickySubtext`, `readmeTitle`, `readmeSummary`, `command`, `commandLabel`, `scrollEndPx`, `circlePos`（支持 `image` / `clip`） |
| `#02` | `github_snippet_deck` | 同源局部切片叠层 | 网页白边太多时，切成 2–3 张 1.8× 超大字硬影卡片 + 红圈红章 | `tag`, `headline`, `slices: [{ label, mainText, highlightText?, stampText?, circleBadge?, cropTopPct?, cropHeightPct? }]` |
| `#03` | `github_spotlight_crop` | 浅雾聚光局部浮出 | 既保留整页截图保铁证，又把关键小字配置放大 1.55× 浮于正中 | `tag`, `headline`, `backgroundLines`, `calloutEyebrow`, `calloutText`, `calloutHighlight`, `calloutNote`, `stampText`（支持 `image`） |
| `#04` | `github_cursor_flyover` | 光标带镜多区飞掠 | 一张界面/仓库需要鼠标依次点看 4 个核心功能区 | `tag`, `headline`, `zones: [{ badge, title, detail, highlight? }]` |
| `#05` | `github_doc_park_pills` | 原件停左 + 右发要点卡 | 先全幅亮相文档/截图再顺滑左靠，右侧依次发 3 张中文要点卡 | `tag`, `headline`, `docTitle`, `docBodyLines`, `pills: [{ number, title, subtitle?, highlight? }]`（支持 `image`） |
| `#06` | `github_step_cards_3d` | 三站步骤卡片空间之旅 | CLI / MCP “安装 → 启动 → 验证”三步立体演示 | `tag`, `headline`, `steps: [{ step, title, command, result, active? }]` |

### 2. 热点吃瓜与一手实证（`genre: "news"` · `#07–#11`）

| 编号 | `template` ID | 中文名 | 什么时候用 | 核心 `props` 字段 |
| :--- | :--- | :--- | :--- | :--- |
| `#07` | `news_comic_duel` | 暖纸粗黑硬阴影漫画报 | 大厂正面硬刚双雄 `VS` + 底部原文手绘红波浪线实锤 | `tag`, `headline`, `leftName`, `leftBadge`, `leftLine1`, `leftLine2`, `rightName`, `rightBadge`, `rightLine1`, `rightLine2`, `sourceTitle`, `sourceQuote`, `sourceHighlightPhrase` |
| `#08` | `news_vox_collage` | Vox 撕纸红圈拼贴 | 多榜混战吃瓜、复古波普放射底、红圈红章 + 贴纸主角牌 | `tag`, `headline`, `clippings: [{ source, headline, subline?, stamp?, circle? }]`, `stickerTitle`, `stickerSubtitle`（支持 `image` 当贴纸头像） |
| `#09` | `news_cursor_doc` | 鼠标划词 + 便签提取 | 法案/英文公告逐句 I-Beam 荧光划重点 + 砸红章 + 翻译要点卡 | `tag`, `headline`, `docTitle`, `docSectionLabel`, `clausePrefix`, `highlightClause`, `clauseSuffix`, `verdictStamp`, `takeawayTitle`, `takeawayText`, `regions?`（支持 `image`） |
| `#10` | `news_scroll_brake` | 长卷急刹精准停位 | 更新日志 / 版本史 / 榜单高速滚动后急刹抬升今日王炸那一条 | `tag`, `headline`, `entries: [{ version, text, badge?, hero? }]` |
| `#11` | `news_research_stack` | 海量实证论文叠卡 | 交代翻遍几十篇论文/测评报告后的 3 条硬核结论 | `tag`, `headline`, `paperNumber`, `sourceName`, `paperTitle`, `keyFindings`, `stampText` |

### 3. 纯原理与系统架构（`genre: "knowledge"` · `#12–#16`）

| 编号 | `template` ID | 中文名 | 什么时候用 | 核心 `props` 字段 |
| :--- | :--- | :--- | :--- | :--- |
| `#12` | `knowledge_whiteboard` | 白板逐笔手绘推导 | 无截图纯讲底层机制与逻辑链，白板逐笔画出节点与箭头 | `tag`, `headline`, `nodes: [{ title, subtitle?, accent?, yellowFill? }]`, `bottomCaption` |
| `#13` | `knowledge_hub_map` | 生态中枢手绘连线 | 讲一个协议/中枢同时连接 4–6 个开发工具生态 | `tag`, `headline`, `centerTitle`, `centerSubtitle`, `satellites: [{ shortCode, label, color? }]` |
| `#14` | `knowledge_bezier_converge` | 多源曲线汇聚管道 | 3–4 路输入沿彩色贝塞尔曲线汇聚到右侧同一引擎输出 | `tag`, `headline`, `sources: string[]`, `engineTitle`, `engineSubtitle`, `outputBadge` |
| `#15` | `knowledge_3d_roadmap` | 3D 空间路线图漫游 | 三步法/演进路线图 3D 立体错落，亮黄高亮核心环节 | `tag`, `headline`, `stations: [{ step, title, detail, active? }]` |
| `#16` | `knowledge_blueprint_trace` | 浅蓝工程图纸描线自绘 | 硬件内部拆解、三层系统架构、建筑师浅蓝方格图纸自绘 | `tag`, `headline`, `figLabel`, `layers: [{ name, spec, core? }]` |

### 4. 纯数据与前后对比（`genre: "data"` · `#17–#21`）

| 编号 | `template` ID | 中文名 | 什么时候用 | 核心 `props` 字段 |
| :--- | :--- | :--- | :--- | :--- |
| `#17` | `data_before_after` | 前后对比拉杆显影 | 用前 vs 用后（Token / 耗时 / 成本）拉杆一扫显反差 | `tag`, `headline`, `beforeLabel`, `beforeValue`, `beforeNote`, `afterLabel`, `afterValue`, `afterNote`, `deltaStamp` |
| `#18` | `data_nyt_chart` | 纽约时报财经曲线 | Star 增长、营收、月活趋势曲线 + 拐点红标注释 | `tag`, `headline`, `subtitle`, `points: [{ label, value }]`, `calloutLabel`, `unit` |
| `#19` | `data_giant_stat` | 杂志巨数统计卡 | 突出单一震撼百分比/倍数 + 粗黑描边红灰柱状图 | `tag`, `headline`, `heroNumber`, `heroSuffix`, `heroCaption`, `bars: [{ label, valuePct, displayValue, accent? }]` |
| `#20` | `data_retro_gauge` | 复古仪表扫针跑分 | 性能/延迟跑分自检扫针定格读数 + 3 条实测亮点 | `tag`, `headline`, `metricLabel`, `scoreValue`, `scoreUnit`, `gaugeRatio`, `verdictBadge`, `subNotes` |
| `#21` | `data_timeline_travel` | 横向版本时间轴急停 | 上线/下架/涨价等多日期生死簿与演化史 | `tag`, `headline`, `milestones: [{ date, title, detail, critical? }]` |

### 5. 强钩子与高能盘点（`genre: "hook"` · `#22–#26`）

| 编号 | `template` ID | 中文名 | 什么时候用 | 核心 `props` 字段 |
| :--- | :--- | :--- | :--- | :--- |
| `#22` | `hook_poster_slam` | 报刊红白海报砸字 | 前 3 秒超大数字抓停钩子、强暴论金句 | `tag`, `giantMetric`, `metricSublabel`, `line1`, `highlightLine`, `subline` |
| `#23` | `hook_light_flip` | 浅纸瞬金反转钩子 | “以前一直以为……直到今天！” 0.36s 明亮翻金反转 | `beforeBadge`, `beforeStatement`, `afterBadge`, `afterStatement`, `subline` |
| `#24` | `hook_error_retype` | 打字改口 + 马克笔下划线 | 否定式网感开场（不是 XX → 而是 YY！） | `tag`, `prefixText`, `wrongPhrase`, `rightPhrase`, `subline` |
| `#25` | `hook_slot_cycle` | 老虎机词槽轮换 | 3 秒高频连滚 4 个核心卖点并展示能力芯片 | `tag`, `prefixText`, `slotItems`, `subline` |
| `#26` | `hook_comic_split` | 漫画三斜格踩拍劈屏 | Cold Open 预告片头、三连动作高能盘点 | `tag`, `headline`, `panels: [{ number, title, detail, bg? }]` |

### 6. 故事复盘与手绘日记（`genre: "story"` · `#27–#30`）

| 编号 | `template` ID | 中文名 | 什么时候用 | 核心 `props` 字段 |
| :--- | :--- | :--- | :--- | :--- |
| `#27` | `story_character_talk` | 简笔角色吐槽表情包 | 第一人称踩坑吐槽、萌宠/头像伴读对话 | `tag`, `speakerName`, `quoteLine1`, `quoteHighlight`, `sideNote`, `mood`（支持 `image`） |
| `#28` | `story_archival_scrapbook` | 复古田野剪贴簿 | 技术史传记、胶带标本卡 + 红蓝手绘批注 | `tag`, `headline`, `specimenCode`, `specimenTitle`, `specimenCaption`, `blueNote`, `redNote`, `archivalSummary`（支持 `image`） |
| `#29` | `story_annual_review` | 暖纸年报书单卡 | 年度盘点、开源神器合集收尾纪念卡 | `eyebrow`, `leadText`, `milestoneNumber`, `milestoneUnit`, `closingLine`, `tags` |
| `#30` | `story_sketch_to_color` | 手绘线稿 → 水彩上色翻书 | 黑白手绘草稿横向擦除变温暖彩绘成品 | `tag`, `headline`, `draftTitle`, `draftSubtitle`, `finalTitle`, `finalSubtitle`, `stampText`（支持 `image`） |

---

## 四、直接可抄的 `script.json` 最小示例（GitHub 开源项目标准版）

```json
{
  "episodeId": "ep-sample-github",
  "compositionId": "FrameGlideUniversal",
  "genre": "github",
  "lightThemeId": "L10_comic_cream",
  "seriesName": "FrameGlide",
  "episodeNumber": "EP.01",
  "title": "5.6 万星官方 MCP，让 AI 自己开浏览器调试",
  "fps": 30,
  "width": 1920,
  "height": 1080,
  "voice": "zh-CN-YunjianNeural",
  "voiceRate": "+8%",
  "scenes": [
    {
      "id": "s01_repo",
      "template": "github_repo_tour",
      "image": "repo_home.png",
      "narration": "五万六千星官方神器，直接看真实仓库，一行命令就能让 AI 自己开浏览器调试。",
      "captions": [
        "五万六千星官方神器",
        "直接看真实 GitHub 仓库",
        "一行命令让 AI 自己开浏览器调试"
      ],
      "props": {
        "tag": "GITHUB 开源",
        "headline": "5.6 万星 Chrome 官方 MCP",
        "repoFullName": "ChromeDevTools/chrome-devtools-mcp",
        "stars": "56.8k",
        "stickyBadge": "月涨 +1,391 ★",
        "stickySubtext": "Apache-2.0 官方开源"
      }
    },
    {
      "id": "s02_compare",
      "template": "data_before_after",
      "transition": "zoom_blur",
      "narration": "接入前你要手动截图贴报错，接入后 AI 自动抓包定位，一秒搞定。",
      "captions": ["接入前手动截图贴报错", "接入后 AI 自动抓包定位"],
      "props": {
        "beforeLabel": "BEFORE · 手动复制粘贴",
        "beforeValue": "15 分钟 / 次",
        "beforeNote": "反复截图、翻控制台、贴报错日志",
        "afterLabel": "AFTER · 自动接管浏览器",
        "afterValue": "12 秒搞定",
        "afterNote": "自动截图 + 读 Network + 修代码",
        "deltaStamp": "效率暴涨"
      }
    },
    {
      "id": "s03_steps",
      "template": "github_step_cards_3d",
      "transition": "whip_pan",
      "narration": "上手只需三步，安装、启动、验证全部一行命令跑通。",
      "captions": ["上手只需三步", "一行命令全自动跑通"],
      "props": {
        "steps": [
          { "step": "STEP 01", "title": "配置 MCP", "command": "$ npx chrome-devtools-mcp", "result": "✓ 零配置启动" },
          { "step": "STEP 02", "title": "自动抓包排错", "command": "$ list_network + screenshot", "result": "✓ 定位 500 报错", "active": true },
          { "step": "STEP 03", "title": "直接改代码", "command": "$ apply_fix --verify", "result": "✓ 回归测试通过" }
        ]
      }
    }
  ]
}
```

跑一条命令自动完成 **防呆校验 → Edge-TTS 词级对齐 → Remotion 渲染 → FFmpeg 混音压限 → QA 质检**：

```bash
python scripts/build_episode.py episodes/ep-sample-github
```
