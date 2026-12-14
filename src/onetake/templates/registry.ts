import React from "react";
import { LIGHT_PAPER_ROTATION, LightThemeSpec, resolveLightTheme } from "../../themes/lightThemes";
import {
  BeforeAfterSlider,
  GiantStatBars,
  NytTrendChart,
  RetroGaugeMeter,
  TimelineTravelTrack,
} from "./data";
import {
  CursorFlyoverGrid,
  DocParkLeftPills,
  RepoStageTour,
  SnippetCutoutDeck,
  SpotlightCropReader,
  StepCards3D,
  TemplateCommonProps,
} from "./github";
import {
  ComicPanelSplitHook,
  ErrorRetypeHook,
  LightGoldFlipHook,
  PillSlotCycleHook,
  VignelliPosterHook,
} from "./hook";
import {
  BezierConvergePipe,
  BlueprintTraceCard,
  IntegrationHubMap,
  Roadmap3DStage,
  WhiteboardSketchFlow,
} from "./knowledge";
import {
  ComicPaperDuel,
  EditorialCursorDoc,
  ResearchPaperStack,
  ScrollBrakeFeed,
  VoxCollageBoard,
} from "./news";
import {
  ArchivalScrapbook,
  SketchToColorWipe,
  StorytimeMascotBeat,
  WarmPaperAnnualCard,
} from "./story";

/**
 * The 6 strictly separated content genres in FrameGlide v3.5.
 * Designed so any AI coding agent immediately knows WHICH folder and WHICH templates match a topic.
 */
export type GenreId = "github" | "news" | "knowledge" | "data" | "hook" | "story";

export type TemplateId =
  // 1. GitHub & Screenshots (#01-#06)
  | "github_repo_tour"
  | "github_snippet_deck"
  | "github_spotlight_crop"
  | "github_cursor_flyover"
  | "github_doc_park_pills"
  | "github_step_cards_3d"
  // 2. News, Gossip & Primary-Source Evidence (#07-#11)
  | "news_comic_duel"
  | "news_vox_collage"
  | "news_cursor_doc"
  | "news_scroll_brake"
  | "news_research_stack"
  // 3. Pure Concepts, Principles & Architecture (#12-#16)
  | "knowledge_whiteboard"
  | "knowledge_hub_map"
  | "knowledge_bezier_converge"
  | "knowledge_3d_roadmap"
  | "knowledge_blueprint_trace"
  // 4. Pure Data, Benchmarks & Timelines (#17-#21)
  | "data_before_after"
  | "data_nyt_chart"
  | "data_giant_stat"
  | "data_retro_gauge"
  | "data_timeline_travel"
  // 5. High-Retention Hooks & Listicle Transitions (#22-#26)
  | "hook_poster_slam"
  | "hook_light_flip"
  | "hook_error_retype"
  | "hook_slot_cycle"
  | "hook_comic_split"
  // 6. Stories, Diaries & Hand-Drawn Craft (#27-#30)
  | "story_character_talk"
  | "story_archival_scrapbook"
  | "story_annual_review"
  | "story_sketch_to_color";

export interface GenreSpec {
  id: GenreId;
  titleZh: string;
  titleEn: string;
  whenToUse: string;
  defaultOpener: TemplateId;
  recommended4BeatRecipe: [TemplateId, TemplateId, TemplateId, TemplateId];
  themeRotationPool: readonly string[];
  guardrails: string[];
}

export interface TemplateMeta {
  id: TemplateId;
  number: string;
  genre: GenreId;
  nameZh: string;
  componentName: string;
  bestFor: string;
  defaultThemeId: string;
  supportsImage: boolean;
  aliases: string[];
}

export const GENRE_SPECS: Record<GenreId, GenreSpec> = {
  github: {
    id: "github",
    titleZh: "GitHub 开源项目与长截图",
    titleEn: "GitHub & Full-Stage Screenshots",
    whenToUse: "介绍开源仓库、MCP、CLI 工具、插件或需要放真实网页/代码截图讲解的视频",
    defaultOpener: "github_repo_tour",
    recommended4BeatRecipe: [
      "github_repo_tour",
      "github_snippet_deck",
      "github_doc_park_pills",
      "github_step_cards_3d",
    ],
    themeRotationPool: [
      "L10_comic_cream",
      "L11_mint_grid",
      "L12_sky_notebook",
      "L13_editorial_ivory",
      "L14_apricot_pop",
      "L15_lilac_studio",
    ],
    guardrails: [
      "开头第 1 镜必须用 github_repo_tour，直接占屏 80% 展示真实 GitHub 仓库截图，禁止挤进 45% 小格子",
      "抓取 GitHub 截图统一用 1280x720 @2x（网页放大 125%），确保 Star 数与 README 清晰无白边",
      "全片使用浅色纸感硬影皮肤（L10-L15），禁止使用暗黑荧光绿背景",
    ],
  },
  news: {
    id: "news",
    titleZh: "热点吃瓜与一手实证",
    titleEn: "Breaking News, Rivalries & Evidence",
    whenToUse: "大厂正面硬刚、多榜混战吃瓜、政策法案条款划重点、版本更新日志急刹、论文实证",
    defaultOpener: "news_comic_duel",
    recommended4BeatRecipe: [
      "news_comic_duel",
      "news_vox_collage",
      "news_cursor_doc",
      "news_scroll_brake",
    ],
    themeRotationPool: ["L10_comic_cream", "L16_vox_sunburst", "L13_editorial_ivory", "L14_apricot_pop"],
    guardrails: [
      "双雄对决优先用 news_comic_duel（图 1 暖纸硬影 VS 报）",
      "多榜混战/情绪吃瓜优先用 news_vox_collage（图 2 波普撕纸红圈拼贴）",
      "政策法案/英文原件逐句翻译用 news_cursor_doc（鼠标划词+红章）",
    ],
  },
  knowledge: {
    id: "knowledge",
    titleZh: "纯原理与系统架构",
    titleEn: "Concepts, Workflows & Architecture",
    whenToUse: "没有截图、纯讲底层逻辑链、MCP 生态互联、多源管道汇聚、三步法路线图、硬件/系统分层",
    defaultOpener: "knowledge_whiteboard",
    recommended4BeatRecipe: [
      "knowledge_whiteboard",
      "knowledge_hub_map",
      "knowledge_bezier_converge",
      "knowledge_blueprint_trace",
    ],
    themeRotationPool: ["L12_sky_notebook", "L11_mint_grid", "L15_lilac_studio", "L13_editorial_ivory"],
    guardrails: [
      "纯逻辑推导用 knowledge_whiteboard（白板边讲边画）",
      "多工具连接同一协议用 knowledge_hub_map；多路汇聚单一输出用 knowledge_bezier_converge",
      "硬件或分层拆解用 knowledge_blueprint_trace（浅蓝建筑工程方格纸）",
    ],
  },
  data: {
    id: "data",
    titleZh: "纯数据与前后对比",
    titleEn: "Benchmarks, Charts & Timelines",
    whenToUse: "用前 vs 用后反差、Star/营收增长曲线、单一震撼百分比、延迟跑分仪表盘、模型生死时间轴",
    defaultOpener: "data_before_after",
    recommended4BeatRecipe: [
      "data_before_after",
      "data_nyt_chart",
      "data_giant_stat",
      "data_timeline_travel",
    ],
    themeRotationPool: ["L13_editorial_ivory", "L10_comic_cream", "L12_sky_notebook", "L11_mint_grid"],
    guardrails: [
      "前后省 Token/提速对比首选 data_before_after（浅红 vs 浅绿拉杆显影）",
      "关键日期变更（上线/下架/涨价）首选 data_timeline_travel",
    ],
  },
  hook: {
    id: "hook",
    titleZh: "强钩子与高能盘点",
    titleEn: "Opening Hooks & Rapid Listicles",
    whenToUse: "前 3 秒抓停开场、观点反转、否定式打字改口、3 秒快列卖点、三连高能转场",
    defaultOpener: "hook_poster_slam",
    recommended4BeatRecipe: [
      "hook_poster_slam",
      "hook_error_retype",
      "hook_slot_cycle",
      "hook_comic_split",
    ],
    themeRotationPool: ["L10_comic_cream", "L11_mint_grid", "L14_apricot_pop", "L13_editorial_ivory"],
    guardrails: [
      "钩子镜头建议控制在 2.5~4.5 秒，紧接主体实证镜头",
      "情绪反转用 hook_light_flip（浅纸瞬翻亮金，全程保持明亮不发黑）",
    ],
  },
  story: {
    id: "story",
    titleZh: "故事复盘与手绘日记",
    titleEn: "Stories, Archives & Hand-Drawn Craft",
    whenToUse: "第一人称踩坑吐槽、技术史复古剪贴簿、年度盘点书单、草稿到成品治愈系叙事",
    defaultOpener: "story_character_talk",
    recommended4BeatRecipe: [
      "story_character_talk",
      "story_archival_scrapbook",
      "story_annual_review",
      "story_sketch_to_color",
    ],
    themeRotationPool: ["L10_comic_cream", "L13_editorial_ivory", "L14_apricot_pop"],
    guardrails: [
      "轻松吐槽用 story_character_talk；历史档案传记用 story_archival_scrapbook",
      "年度盘点/清单收藏用 story_annual_review；对比草稿与成品用 story_sketch_to_color",
    ],
  },
};

export const TEMPLATE_CATALOG: readonly TemplateMeta[] = [
  // 1. GitHub (#01-#06)
  { id: "github_repo_tour", number: "01", genre: "github", nameZh: "80% 全幅仓库巡检舞台", componentName: "RepoStageTour", bestFor: "GitHub 开场第 1 镜：80% 全幅真实仓库 + 红圈 Star + 框内滚动", defaultThemeId: "L10_comic_cream", supportsImage: true, aliases: ["01", "#01", "repo-stage-tour", "RepoStageTour"] },
  { id: "github_snippet_deck", number: "02", genre: "github", nameZh: "同源局部切片叠层", componentName: "SnippetCutoutDeck", bestFor: "去白边切成 2-3 张 1.8× 大字卡片配红圈红章", defaultThemeId: "L13_editorial_ivory", supportsImage: true, aliases: ["02", "#02", "snippet-cutout-deck", "SnippetCutoutDeck"] },
  { id: "github_spotlight_crop", number: "03", genre: "github", nameZh: "浅雾聚光局部浮出", componentName: "SpotlightCropReader", bestFor: "全页柔雾铺底 + 中心 1.55× 原分辨率聚焦大字卡", defaultThemeId: "L13_editorial_ivory", supportsImage: true, aliases: ["03", "#03", "spotlight-crop-reader", "SpotlightCropReader"] },
  { id: "github_cursor_flyover", number: "04", genre: "github", nameZh: "光标带镜多区飞掠", componentName: "CursorFlyoverGrid", bestFor: "四区总览 + 鼠标光标依次巡检点击高亮", defaultThemeId: "L12_sky_notebook", supportsImage: false, aliases: ["04", "#04", "cursor-flyover", "CursorFlyoverGrid"] },
  { id: "github_doc_park_pills", number: "05", genre: "github", nameZh: "原件停左 + 右发要点卡", componentName: "DocParkLeftPills", bestFor: "原件先全幅亮相再左靠，右侧依次发 3 张中文卖点卡", defaultThemeId: "L11_mint_grid", supportsImage: true, aliases: ["05", "#05", "doc-park-left", "doc-park-left-pill-deal", "DocParkLeftPills"] },
  { id: "github_step_cards_3d", number: "06", genre: "github", nameZh: "三站步骤卡片空间之旅", componentName: "StepCards3D", bestFor: "安装 → 运行 → 验证 三步命令行与结果演示", defaultThemeId: "L15_lilac_studio", supportsImage: false, aliases: ["06", "#06", "terminal-3d", "step-cards-3d", "StepCards3D"] },

  // 2. News (#07-#11)
  { id: "news_comic_duel", number: "07", genre: "news", nameZh: "暖纸粗黑硬阴影漫画报", componentName: "ComicPaperDuel", bestFor: "大厂双雄正面硬刚 VS 对决 + 底部原文红波浪线实锤", defaultThemeId: "L10_comic_cream", supportsImage: false, aliases: ["07", "#07", "comic-paper", "L10_comic_paper", "ComicPaperDuel"] },
  { id: "news_vox_collage", number: "08", genre: "news", nameZh: "Vox 撕纸红圈拼贴", componentName: "VoxCollageBoard", bestFor: "多榜混战吃瓜、复古波普背景、红圈红章 + 贴纸主角", defaultThemeId: "L16_vox_sunburst", supportsImage: true, aliases: ["08", "#08", "vox-collage", "y2_vox", "VoxCollageBoard"] },
  { id: "news_cursor_doc", number: "09", genre: "news", nameZh: "鼠标划词 + 便签提取", componentName: "EditorialCursorDoc", bestFor: "政策法案/英文公告逐句 I-Beam 荧光划重点 + 红章", defaultThemeId: "L9_editorial_paper", supportsImage: true, aliases: ["09", "#09", "v3-cursor-doc", "EditorialCursorDoc"] },
  { id: "news_scroll_brake", number: "10", genre: "news", nameZh: "长卷急刹精准停位", componentName: "ScrollBrakeFeed", bestFor: "更新日志/版本发布史高速滚动后急刹抬升核心一条", defaultThemeId: "L14_apricot_pop", supportsImage: false, aliases: ["10", "#10", "scroll-brake", "scroll-brake-moves", "ScrollBrakeFeed"] },
  { id: "news_research_stack", number: "11", genre: "news", nameZh: "海量实证论文叠卡", componentName: "ResearchPaperStack", bestFor: "翻遍几十篇论文/测评报告的厚重实证结论呈现", defaultThemeId: "L13_editorial_ivory", supportsImage: false, aliases: ["11", "#11", "research-stack", "ResearchPaperStack"] },

  // 3. Knowledge (#12-#16)
  { id: "knowledge_whiteboard", number: "12", genre: "knowledge", nameZh: "白板逐笔手绘推导", componentName: "WhiteboardSketchFlow", bestFor: "无截图纯讲底层原理逻辑链，边讲边画节点箭头", defaultThemeId: "L13_editorial_ivory", supportsImage: false, aliases: ["12", "#12", "whiteboard", "y3_whiteboard", "WhiteboardSketchFlow"] },
  { id: "knowledge_hub_map", number: "13", genre: "knowledge", nameZh: "生态中枢手绘连线", componentName: "IntegrationHubMap", bestFor: "讲一个协议/中枢同时连接 5 个工具生态", defaultThemeId: "L12_sky_notebook", supportsImage: false, aliases: ["13", "#13", "integration-hub", "integration-hub-map", "IntegrationHubMap"] },
  { id: "knowledge_bezier_converge", number: "14", genre: "knowledge", nameZh: "多源曲线汇聚管道", componentName: "BezierConvergePipe", bestFor: "多路输入/多模型沿贝塞尔曲线汇入统一引擎输出", defaultThemeId: "L11_mint_grid", supportsImage: false, aliases: ["14", "#14", "bezier-converge", "bezier-source-converge", "BezierConvergePipe"] },
  { id: "knowledge_3d_roadmap", number: "15", genre: "knowledge", nameZh: "3D 空间路线图漫游", componentName: "Roadmap3DStage", bestFor: "三步法/演进路线图 3D 错落聚焦当前关键站", defaultThemeId: "L15_lilac_studio", supportsImage: false, aliases: ["15", "#15", "basic-3d-scene", "Roadmap3DStage"] },
  { id: "knowledge_blueprint_trace", number: "16", genre: "knowledge", nameZh: "浅蓝工程图纸描线自绘", componentName: "BlueprintTraceCard", bestFor: "硬件拆解、系统三层架构、建筑师蓝图网格描线", defaultThemeId: "L12_sky_notebook", supportsImage: false, aliases: ["16", "#16", "blueprint-trace", "BlueprintTraceCard"] },

  // 4. Data (#17-#21)
  { id: "data_before_after", number: "17", genre: "data", nameZh: "前后对比拉杆显影", componentName: "BeforeAfterSlider", bestFor: "用前 vs 用后（Token/耗时/成本）拉杆一扫显反差", defaultThemeId: "L13_editorial_ivory", supportsImage: false, aliases: ["17", "#17", "before-after", "before-after-slider-scrub", "BeforeAfterSlider"] },
  { id: "data_nyt_chart", number: "18", genre: "data", nameZh: "纽约时报财经曲线", componentName: "NytTrendChart", bestFor: "Star 暴涨、营收/月活趋势曲线 + 拐点红标注释", defaultThemeId: "L13_editorial_ivory", supportsImage: false, aliases: ["18", "#18", "nyt-chart", "frame-data-chart-nyt", "NytTrendChart"] },
  { id: "data_giant_stat", number: "19", genre: "data", nameZh: "杂志巨数统计卡", componentName: "GiantStatBars", bestFor: "突出单一震撼数字 + 粗黑描边对比柱状图", defaultThemeId: "L13_editorial_ivory", supportsImage: false, aliases: ["19", "#19", "pentagram-stat", "frame-pentagram-stat", "GiantStatBars"] },
  { id: "data_retro_gauge", number: "20", genre: "data", nameZh: "复古仪表扫针跑分", componentName: "RetroGaugeMeter", bestFor: "延迟/吞吐/性能跑分自检扫针定格读数", defaultThemeId: "L10_comic_cream", supportsImage: false, aliases: ["20", "#20", "gauge-readout", "gauge-readout-moves", "RetroGaugeMeter"] },
  { id: "data_timeline_travel", number: "21", genre: "data", nameZh: "横向版本时间轴急停", componentName: "TimelineTravelTrack", bestFor: "产品演化史/模型生死簿多个关键日期连看", defaultThemeId: "L12_sky_notebook", supportsImage: false, aliases: ["21", "#21", "timeline-travel", "TimelineTravelTrack"] },

  // 5. Hook (#22-#26)
  { id: "hook_poster_slam", number: "22", genre: "hook", nameZh: "报刊红白海报砸字", componentName: "VignelliPosterHook", bestFor: "前 3 秒巨数抓停钩子、强观点金句、章节分隔", defaultThemeId: "L13_editorial_ivory", supportsImage: false, aliases: ["22", "#22", "kinetic-vignelli", "frame-vignelli", "VignelliPosterHook"] },
  { id: "hook_light_flip", number: "23", genre: "hook", nameZh: "浅纸瞬金反转钩子", componentName: "LightGoldFlipHook", bestFor: "情绪大转折开场（以前 vs 今天），0.36s 明亮反转", defaultThemeId: "L10_comic_cream", supportsImage: false, aliases: ["23", "#23", "aurora-flip", "aurora-bloom-bg-flip", "LightGoldFlipHook"] },
  { id: "hook_error_retype", number: "24", genre: "hook", nameZh: "打字改口 + 马克笔下划线", componentName: "ErrorRetypeHook", bestFor: "否定式网感开场（不是 XX → 而是 YY！）", defaultThemeId: "L10_comic_cream", supportsImage: false, aliases: ["24", "#24", "error-retype", "ErrorRetypeHook"] },
  { id: "hook_slot_cycle", number: "25", genre: "hook", nameZh: "老虎机词槽轮换", componentName: "PillSlotCycleHook", bestFor: "3 秒高频连列 4 个卖点，动感不枯燥", defaultThemeId: "L11_mint_grid", supportsImage: false, aliases: ["25", "#25", "pill-slot-cycle", "PillSlotCycleHook"] },
  { id: "hook_comic_split", number: "26", genre: "hook", nameZh: "漫画三斜格踩拍劈屏", componentName: "ComicPanelSplitHook", bestFor: "Cold Open 预告片头、三连高能动作盘点", defaultThemeId: "L10_comic_cream", supportsImage: false, aliases: ["26", "#26", "comic-panel-split", "ComicPanelSplitHook"] },

  // 6. Story (#27-#30)
  { id: "story_character_talk", number: "27", genre: "story", nameZh: "简笔角色吐槽表情包", componentName: "StorytimeMascotBeat", bestFor: "第一人称踩坑复盘、轻松吐槽、萌宠/头像伴读", defaultThemeId: "L10_comic_cream", supportsImage: true, aliases: ["27", "#27", "y4-storytime", "StorytimeMascotBeat"] },
  { id: "story_archival_scrapbook", number: "28", genre: "story", nameZh: "复古田野剪贴簿", componentName: "ArchivalScrapbook", bestFor: "技术史传记、胶带标本卡、博物馆档案风科普", defaultThemeId: "L13_editorial_ivory", supportsImage: true, aliases: ["28", "#28", "archival-scrapbook", "ArchivalScrapbook"] },
  { id: "story_annual_review", number: "29", genre: "story", nameZh: "暖纸年报书单卡", componentName: "WarmPaperAnnualCard", bestFor: "年度盘点、工具合集总结、里程碑纪念卡", defaultThemeId: "L14_apricot_pop", supportsImage: false, aliases: ["29", "#29", "weread-annual", "weread-year-in-review", "WarmPaperAnnualCard"] },
  { id: "story_sketch_to_color", number: "30", genre: "story", nameZh: "手绘线稿 → 水彩上色翻书", componentName: "SketchToColorWipe", bestFor: "治愈系故事连载、草稿到成品横向擦除对比", defaultThemeId: "L10_comic_cream", supportsImage: true, aliases: ["30", "#30", "handdrawn-diary", "story-to-handdrawn", "SketchToColorWipe"] },
];

const ALIAS_MAP = new Map<string, TemplateId>();
for (const item of TEMPLATE_CATALOG) {
  ALIAS_MAP.set(item.id.toLowerCase(), item.id);
  for (const al of item.aliases) {
    ALIAS_MAP.set(al.toLowerCase(), item.id);
  }
}

/**
 * Forgiving template ID resolver: accepts canonical IDs ("github_repo_tour"),
 * numeric IDs ("01", "#01"), or component names ("RepoStageTour"), falling back
 * to the genre's default opener so a weaker agent never breaks a render.
 */
export function resolveTemplateId(rawId?: string, genre: GenreId = "github"): TemplateId {
  if (rawId) {
    const found = ALIAS_MAP.get(rawId.trim().toLowerCase());
    if (found) return found;
  }
  return (GENRE_SPECS[genre] ?? GENRE_SPECS.github).defaultOpener;
}

/** Picks an approved light-paper theme for a genre with automatic rotation support. */
export function resolveThemeForGenre(
  genre: GenreId = "github",
  explicitThemeId?: string,
  rotationIndex = 0
): LightThemeSpec {
  if (explicitThemeId) {
    return resolveLightTheme(explicitThemeId);
  }
  const pool = GENRE_SPECS[genre]?.themeRotationPool ?? LIGHT_PAPER_ROTATION;
  const chosenId = pool[Math.abs(rotationIndex) % pool.length];
  return resolveLightTheme(chosenId);
}

const TEMPLATE_COMPONENTS: Record<TemplateId, React.ComponentType<any>> = {
  // 1. GitHub (#01-#06)
  github_repo_tour: RepoStageTour,
  github_snippet_deck: SnippetCutoutDeck,
  github_spotlight_crop: SpotlightCropReader,
  github_cursor_flyover: CursorFlyoverGrid,
  github_doc_park_pills: DocParkLeftPills,
  github_step_cards_3d: StepCards3D,
  // 2. News (#07-#11)
  news_comic_duel: ComicPaperDuel,
  news_vox_collage: VoxCollageBoard,
  news_cursor_doc: EditorialCursorDoc,
  news_scroll_brake: ScrollBrakeFeed,
  news_research_stack: ResearchPaperStack,
  // 3. Knowledge (#12-#16)
  knowledge_whiteboard: WhiteboardSketchFlow,
  knowledge_hub_map: IntegrationHubMap,
  knowledge_bezier_converge: BezierConvergePipe,
  knowledge_3d_roadmap: Roadmap3DStage,
  knowledge_blueprint_trace: BlueprintTraceCard,
  // 4. Data (#17-#21)
  data_before_after: BeforeAfterSlider,
  data_nyt_chart: NytTrendChart,
  data_giant_stat: GiantStatBars,
  data_retro_gauge: RetroGaugeMeter,
  data_timeline_travel: TimelineTravelTrack,
  // 5. Hook (#22-#26)
  hook_poster_slam: VignelliPosterHook,
  hook_light_flip: LightGoldFlipHook,
  hook_error_retype: ErrorRetypeHook,
  hook_slot_cycle: PillSlotCycleHook,
  hook_comic_split: ComicPanelSplitHook,
  // 6. Story (#27-#30)
  story_character_talk: StorytimeMascotBeat,
  story_archival_scrapbook: ArchivalScrapbook,
  story_annual_review: WarmPaperAnnualCard,
  story_sketch_to_color: SketchToColorWipe,
};

/** Dispatches any of the 30 templates cleanly from JSON props. */
export function renderTemplate(
  templateId: TemplateId,
  common: TemplateCommonProps,
  props: Record<string, unknown> = {}
): React.ReactNode {
  const Component = TEMPLATE_COMPONENTS[templateId] ?? RepoStageTour;
  return React.createElement(Component, { ...props, ...common });
}
