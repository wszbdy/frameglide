import React from "react";
import { Img, OffthreadVideo, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { LightThemeSpec } from "../../themes/lightThemes";
import { slideInStyle } from "../moves";
import {
  HandDrawnCircle,
  HardShadowCard,
  HighlighterSweep,
  PaperCraftTokens,
  SafeStageFrame,
  SlamStamp,
  StickyNoteBadge,
  easeOutProgress,
  getPaperCraftTokens,
} from "./primitives";

export interface TemplateCommonProps {
  palette: LightThemeSpec;
  localFrame: number;
  durationInFrames: number;
  imageAsset?: string;
  clipAsset?: string;
}

/* ============================================================================
 * #01 · RepoStageTour — 80% 全幅仓库巡检舞台（GitHub 题材默认开场！）
 * 开头直接 82%-86% 占屏展示真实 GitHub 仓库页面，绝不裁剪头尾：
 * - 支持真实高分截图 (1280x720 @2x) 或录屏，自动顶对齐无裁切 + 框内丝滑下滚
 * - 原地画手绘红圈 + 贴便签标出 Star 数，画面不缩小
 * - 无图时自动渲染清晰逼真的浅色 GitHub 仓库界面
 * ========================================================================== */
export interface RepoStageTourProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  repoFullName?: string;
  stars?: string;
  forks?: string;
  license?: string;
  language?: string;
  stickyBadge?: string;
  stickySubtext?: string;
  readmeTitle?: string;
  readmeSummary?: string;
  command?: string;
  commandLabel?: string;
  /** Optional smooth vertical scroll offset in px for tall real screenshots (0 = no scroll). */
  scrollEndPx?: number;
  /** Optional normalized callout circle position over real screenshot (%). */
  circlePos?: { leftPct: number; topPct: number; widthPct: number; heightPct: number };
}

export const RepoStageTour: React.FC<RepoStageTourProps> = ({
  palette,
  localFrame,
  imageAsset,
  clipAsset,
  tag = "GITHUB 开源",
  headline = "高星开源项目实战拆解",
  repoFullName = "owner/awesome-mcp-server",
  stars = "56.8k",
  forks = "4.8k",
  license = "Apache-2.0",
  language = "TypeScript",
  stickyBadge = "月涨 +1,391 ★",
  stickySubtext = "官方开源 · 免费可商用",
  readmeTitle = "Quick Start",
  readmeSummary = "一行命令接入主流 AI 编程助手，自动截图、抓包、查报错。",
  command = "npx awesome-mcp-server@latest",
  commandLabel = "一行启动",
  scrollEndPx = 0,
  circlePos,
}) => {
  const { fps } = useVideoConfig();
  const tokens: PaperCraftTokens = getPaperCraftTokens(palette);
  const enterP = spring({
    fps,
    frame: localFrame,
    config: { damping: 16, stiffness: 175, mass: 0.85 },
  });
  // Smooth scroll happens early (frames 28..56) and locks dead-still for reading hold!
  const scrollP = easeOutProgress(localFrame, 28, 28);
  const scrollY = -scrollEndPx * scrollP;
  const repoParts = repoFullName.split("/");
  const ownerName = repoParts[0] || "open-source";
  const repoName = repoParts[1] || repoFullName;

  return (
    <SafeStageFrame
      tokens={tokens}
      tag={tag}
      headline={headline}
      metricBadge={`★ ${stars}`}
      compactHeader
      paddingHorizontal={56}
    >
      {/* ~80% full-screen width browser hero window strictly clamped inside SafeStageFrame */}
      <div
        style={{
          flex: 1,
          minHeight: 0,
          width: "86%",
          margin: "0 auto",
          position: "relative",
          transform: `translate3d(0, ${((1 - enterP) * 28).toFixed(1)}px, 0) scale(${(0.96 + enterP * 0.04).toFixed(4)})`,
          opacity: Math.min(1, enterP * 1.4),
          display: "flex",
          flexDirection: "column",
        }}
      >
        <HardShadowCard
          tokens={tokens}
          bg="#FFFFFF"
          borderWidth={3.5}
          shadowOffset={8}
          radius={18}
          padding={0}
          style={{
            flex: 1,
            minHeight: 0,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Slim macOS browser titlebar */}
          <div
            style={{
              height: 48,
              padding: "0 20px",
              background: tokens.chromeBg,
              borderBottom: `2.5px solid ${tokens.ink}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <span style={{ width: 13, height: 13, borderRadius: "50%", background: "#EF4444", border: `1.5px solid ${tokens.ink}` }} />
              <span style={{ width: 13, height: 13, borderRadius: "50%", background: "#F59E0B", border: `1.5px solid ${tokens.ink}` }} />
              <span style={{ width: 13, height: 13, borderRadius: "50%", background: "#22C55E", border: `1.5px solid ${tokens.ink}` }} />
            </div>
            <div
              style={{
                background: "#FFFFFF",
                border: `1.8px solid ${tokens.ink}33`,
                borderRadius: 8,
                padding: "4px 22px",
                fontFamily: tokens.monoFont,
                fontSize: 17,
                fontWeight: 700,
                color: tokens.inkMuted,
              }}
            >
              github.com/{repoFullName}
            </div>
            <span
              style={{
                fontFamily: tokens.monoFont,
                fontSize: 15,
                fontWeight: 800,
                color: tokens.inkMuted,
              }}
            >
              PUBLIC
            </span>
          </div>

          {/* Main viewport: REAL screenshot/clip (zero cover crop!) or crisp built-in GitHub Light UI */}
          <div style={{ flex: 1, minHeight: 0, position: "relative", overflow: "hidden", background: "#FFFFFF" }}>
            {clipAsset ? (
              <OffthreadVideo
                src={staticFile(clipAsset)}
                muted
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  background: "#FFFFFF",
                }}
              />
            ) : imageAsset ? (
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: scrollEndPx > 0 ? "auto" : "100%",
                    transform: `translate3d(0, ${scrollY.toFixed(1)}px, 0)`,
                  }}
                >
                  <Img
                    src={staticFile(imageAsset)}
                    style={{
                      width: "100%",
                      height: scrollEndPx > 0 ? "auto" : "100%",
                      objectFit: scrollEndPx > 0 ? undefined : "contain",
                      objectPosition: "top center",
                      display: "block",
                    }}
                  />
                  {circlePos && (
                    <div
                      style={{
                        position: "absolute",
                        left: `${circlePos.leftPct}%`,
                        top: `${circlePos.topPct}%`,
                        width: `${circlePos.widthPct}%`,
                        height: `${circlePos.heightPct}%`,
                        pointerEvents: "none",
                      }}
                    >
                      <HandDrawnCircle
                        localFrame={localFrame}
                        startFrame={18}
                        durationFrames={20}
                        color={tokens.alertRed}
                        strokeWidth={5}
                        insetX={-12}
                        insetY={-8}
                      />
                    </div>
                  )}
                </div>
              </div>
            ) : (
              /* High-craft built-in GitHub Light page UI when no image file is passed */
              <div
                style={{
                  padding: "30px 44px",
                  color: "#1F2328",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                  transform: `translate3d(0, ${scrollY.toFixed(1)}px, 0)`,
                }}
              >
                {/* Repo header */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    paddingBottom: 20,
                    borderBottom: "2px solid #E5E7EB",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <span style={{ fontSize: 34, fontWeight: 700, color: "#0969DA" }}>
                      {ownerName} / <b style={{ color: "#1F2328", fontWeight: 900 }}>{repoName}</b>
                    </span>
                    <span
                      style={{
                        border: "2px solid #D0D7DE",
                        borderRadius: 999,
                        padding: "3px 14px",
                        fontSize: 18,
                        fontWeight: 700,
                        color: "#57606A",
                      }}
                    >
                      Public
                    </span>
                  </div>

                  {/* Star & Fork bar with animated hand-drawn red circle */}
                  <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                    <div
                      style={{
                        position: "relative",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 10,
                        background: "#F6F8FA",
                        border: "2px solid #D0D7DE",
                        borderRadius: 10,
                        padding: "9px 18px",
                        fontSize: 23,
                        fontWeight: 800,
                      }}
                    >
                      <span style={{ color: "#D97706" }}>★</span>
                      <span>Star</span>
                      <span
                        style={{
                          background: "#EAECEF",
                          borderRadius: 999,
                          padding: "2px 12px",
                          fontFamily: tokens.monoFont,
                          fontWeight: 900,
                        }}
                      >
                        {stars}
                      </span>
                      <HandDrawnCircle
                        localFrame={localFrame}
                        startFrame={16}
                        durationFrames={20}
                        color={tokens.alertRed}
                        strokeWidth={4.6}
                      />
                    </div>
                    <div
                      style={{
                        background: "#F6F8FA",
                        border: "2px solid #D0D7DE",
                        borderRadius: 10,
                        padding: "9px 16px",
                        fontSize: 21,
                        fontWeight: 700,
                        color: "#57606A",
                      }}
                    >
                      Fork {forks}
                    </div>
                  </div>
                </div>

                {/* File explorer compact strip */}
                <div
                  style={{
                    border: "2px solid #D0D7DE",
                    borderRadius: 12,
                    overflow: "hidden",
                    fontSize: 20,
                  }}
                >
                  <div
                    style={{
                      background: "#F6F8FA",
                      padding: "12px 20px",
                      display: "flex",
                      justifyContent: "space-between",
                      fontFamily: tokens.monoFont,
                      color: "#57606A",
                      fontWeight: 700,
                    }}
                  >
                    <span>src/ · tools/ · docs/ · scripts/</span>
                    <span>
                      {language} · {license}
                    </span>
                  </div>
                  <div
                    style={{
                      padding: "14px 20px",
                      borderTop: "1.5px solid #EAECEF",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ fontWeight: 900, fontFamily: tokens.monoFont }}>README.md</span>
                    <span style={{ color: "#57606A" }}>{readmeTitle}</span>
                  </div>
                </div>

                {/* README Hero + Highlighted Summary + Command */}
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                  <div style={{ fontSize: 36, fontWeight: 900, color: "#1F2328" }}>{readmeTitle}</div>
                  <div style={{ fontSize: 26, lineHeight: 1.45, color: "#374151", fontWeight: 600 }}>
                    <HighlighterSweep
                      localFrame={localFrame}
                      startFrame={24}
                      durationFrames={20}
                      color={tokens.stickerBg}
                    >
                      {readmeSummary}
                    </HighlighterSweep>
                  </div>
                  <div
                    style={{
                      background: tokens.chromeBg,
                      border: `2.5px solid ${tokens.ink}`,
                      boxShadow: `4px 4px 0 ${tokens.hardShadow}`,
                      borderRadius: 12,
                      padding: "16px 24px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontFamily: tokens.monoFont,
                      fontSize: 26,
                      fontWeight: 900,
                      color: tokens.ink,
                    }}
                  >
                    <span>$ {command}</span>
                    <span
                      style={{
                        background: tokens.primary,
                        color: "#FFFFFF",
                        padding: "6px 16px",
                        borderRadius: 8,
                        fontSize: 20,
                      }}
                    >
                      {commandLabel}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Floating comic sticky note on top-right inside window (does NOT shrink screenshot) */}
            {stickyBadge && (
              <StickyNoteBadge
                tokens={tokens}
                localFrame={localFrame}
                fps={fps}
                delayFrames={22}
                text={stickyBadge}
                subtext={stickySubtext}
                rotateDeg={-2.5}
                style={{
                  position: "absolute",
                  right: 34,
                  bottom: 30,
                  zIndex: 20,
                }}
              />
            )}
          </div>
        </HardShadowCard>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #02 · SnippetCutoutDeck — 同源局部切片叠层
 * 当网页留白太多时，将 1 张原图按百分比切成 2-3 张超大字局部切片（或结构化卡片），
 * 配黑硬影 + 手绘红圈 + 斜红章，彻底消灭小字与废边。
 * ========================================================================== */
export interface CutoutSliceItem {
  label: string;
  mainText: string;
  highlightText?: string;
  stampText?: string;
  circleBadge?: string;
  /** Optional crop region from imageAsset (percentage of image height). */
  cropTopPct?: number;
  cropHeightPct?: number;
}

export interface SnippetCutoutDeckProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  slices?: CutoutSliceItem[];
}

export const SnippetCutoutDeck: React.FC<SnippetCutoutDeckProps> = ({
  palette,
  localFrame,
  imageAsset,
  tag = "02 / 重点局部切片",
  headline = "切掉废边，只放 1.8× 超大字核心铁证",
  slices = [
    {
      label: "仓库主页头栏",
      mainText: "codebase-memory-mcp",
      circleBadge: "★ 49.8k",
    },
    {
      label: "实测 Token 消耗对比",
      mainText: "284,000 → 2,410 Tokens",
      highlightText: "直降 99.1%",
      stampText: "实测省 99%",
    },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          width: "88%",
          margin: "0 auto",
        }}
      >
        {slices.slice(0, 3).map((sl, idx) => {
          const anim = slideInStyle(fps, localFrame, idx * 10, idx % 2 === 0 ? -36 : 36, 22);
          const rot = idx % 2 === 0 ? -1.0 : 0.9;
          return (
            <div key={idx} style={{ ...anim, position: "relative" }}>
              <HardShadowCard
                tokens={tokens}
                bg={idx === slices.length - 1 ? "#FFFDF7" : "#FFFFFF"}
                borderWidth={3.5}
                shadowOffset={7}
                radius={16}
                rotateDeg={rot}
                padding="26px 36px"
              >
                <div
                  style={{
                    fontFamily: tokens.monoFont,
                    fontSize: 18,
                    fontWeight: 900,
                    color: tokens.alertRed,
                    marginBottom: 10,
                  }}
                >
                  SLICE 0{idx + 1} · {sl.label}
                </div>

                {imageAsset && sl.cropTopPct !== undefined && sl.cropHeightPct !== undefined ? (
                  <div
                    style={{
                      width: "100%",
                      height: 170,
                      overflow: "hidden",
                      borderRadius: 10,
                      border: `2px solid ${tokens.ink}33`,
                      position: "relative",
                    }}
                  >
                    <Img
                      src={staticFile(imageAsset)}
                      style={{
                        width: "100%",
                        height: "auto",
                        transform: `translateY(-${sl.cropTopPct}%)`,
                      }}
                    />
                  </div>
                ) : (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 24,
                    }}
                  >
                    <div
                      style={{
                        fontFamily: tokens.monoFont,
                        fontSize: 40,
                        fontWeight: 900,
                        color: tokens.ink,
                        display: "flex",
                        alignItems: "center",
                        gap: 18,
                        flexWrap: "wrap",
                      }}
                    >
                      <span>{sl.mainText}</span>
                      {sl.highlightText && (
                        <HighlighterSweep
                          localFrame={localFrame}
                          startFrame={18 + idx * 8}
                          durationFrames={18}
                          color={tokens.stickerBg}
                        >
                          {sl.highlightText}
                        </HighlighterSweep>
                      )}
                    </div>

                    {sl.circleBadge && (
                      <div
                        style={{
                          position: "relative",
                          background: tokens.stickerBg,
                          border: `2.5px solid ${tokens.ink}`,
                          borderRadius: 12,
                          padding: "10px 22px",
                          fontFamily: tokens.monoFont,
                          fontSize: 32,
                          fontWeight: 900,
                          whiteSpace: "nowrap",
                        }}
                      >
                        {sl.circleBadge}
                        <HandDrawnCircle
                          localFrame={localFrame}
                          startFrame={20 + idx * 8}
                          durationFrames={18}
                          color={tokens.alertRed}
                        />
                      </div>
                    )}
                  </div>
                )}

                {sl.stampText && (
                  <SlamStamp
                    localFrame={localFrame}
                    fps={fps}
                    delayFrames={24 + idx * 8}
                    text={sl.stampText}
                    bg={tokens.alertRed}
                    borderColor={tokens.ink}
                    rotateDeg={-6}
                    fontSize={24}
                    style={{ position: "absolute", right: 26, top: -18 }}
                  />
                )}
              </HardShadowCard>
            </div>
          );
        })}
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #03 · SpotlightCropReader — 浅雾聚光局部浮出
 * 完整浅色网页铺底柔雾弱化，正在讲的关键行以 1.55× 大字黑框浮于正中。
 * ========================================================================== */
export interface SpotlightCropReaderProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  backgroundLines?: string[];
  calloutEyebrow?: string;
  calloutText?: string;
  calloutHighlight?: string;
  calloutNote?: string;
  stampText?: string;
}

export const SpotlightCropReader: React.FC<SpotlightCropReaderProps> = ({
  palette,
  localFrame,
  imageAsset,
  tag = "03 / 局部聚光放大",
  headline = "完整页面保铁证，关键配置放大 1.55× 一眼看清",
  backgroundLines = [
    "github.com/open-source/repo-showcase  ·  ★ 112,000  ·  Apache-2.0",
    "├── design-templates/    115 production HTML templates",
    "├── video-templates/     23 animated frames + 18 motion primitives",
    "├── design-systems/      152 brand tokens & palettes",
    "└── README.md            Local-first open design workspace",
  ],
  calloutEyebrow = "1.55× 原分辨率聚焦",
  calloutText = "video-templates/ → ",
  calloutHighlight = "23 套可直接复用的动效帧",
  calloutNote = "背景保留完整仓库目录作真实性背书，核心结论放大浮出零歧义。",
  stampText = "核心目录",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const pop = slideInStyle(fps, localFrame, 12, 0, 32);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          position: "relative",
          borderRadius: 20,
          border: `3px solid ${tokens.ink}`,
          boxShadow: `6px 6px 0 ${tokens.hardShadow}`,
          overflow: "hidden",
          background: "#FFFFFF",
        }}
      >
        {/* Background full page softly fogged in bright light paper tone */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            filter: "blur(2.5px)",
            opacity: 0.34,
            padding: 40,
            fontFamily: tokens.monoFont,
            fontSize: 24,
            lineHeight: 2.0,
            color: tokens.ink,
          }}
        >
          {imageAsset ? (
            <Img
              src={staticFile(imageAsset)}
              style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "top center" }}
            />
          ) : (
            backgroundLines.map((line, i) => (
              <div key={i} style={{ borderBottom: "1px solid #E5E7EB", padding: "8px 0" }}>
                {line}
              </div>
            ))
          )}
        </div>

        {/* Light warm veil */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(246, 244, 236, 0.56)" }} />

        {/* Centered 1.55x popped focus card */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 90px",
          }}
        >
          <div style={{ ...pop, width: "100%", maxWidth: 1320, position: "relative" }}>
            <HardShadowCard
              tokens={tokens}
              bg="#FFFFFF"
              borderWidth={4}
              shadowOffset={10}
              radius={20}
              padding="40px 48px"
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 18,
                }}
              >
                <span
                  style={{
                    fontFamily: tokens.monoFont,
                    fontSize: 22,
                    fontWeight: 900,
                    color: tokens.alertRed,
                  }}
                >
                  ● {calloutEyebrow}
                </span>
                {stampText && (
                  <SlamStamp
                    localFrame={localFrame}
                    fps={fps}
                    delayFrames={22}
                    text={stampText}
                    bg={tokens.stickerBg}
                    fg={tokens.ink}
                    borderColor={tokens.ink}
                    rotateDeg={-3}
                    fontSize={20}
                  />
                )}
              </div>

              <div
                style={{
                  fontFamily: tokens.monoFont,
                  fontSize: 48,
                  fontWeight: 900,
                  lineHeight: 1.3,
                  color: tokens.ink,
                }}
              >
                {calloutText}
                <HighlighterSweep
                  localFrame={localFrame}
                  startFrame={20}
                  durationFrames={18}
                  color={tokens.stickerBg}
                >
                  {calloutHighlight}
                </HighlighterSweep>
              </div>

              {calloutNote && (
                <div
                  style={{
                    marginTop: 20,
                    fontSize: 25,
                    fontWeight: 600,
                    color: tokens.inkMuted,
                    lineHeight: 1.5,
                  }}
                >
                  {calloutNote}
                </div>
              )}
            </HardShadowCard>
          </div>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #04 · CursorFlyoverGrid — 光标带镜多区飞掠
 * 晴空笔记本/浅点阵纸底 + 四大功能区卡片，放大矢量鼠标依次飞掠点击并停在核心区。
 * ========================================================================== */
export interface FlyoverZoneItem {
  badge: string;
  title: string;
  detail: string;
  highlight?: boolean;
}

export interface CursorFlyoverGridProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  zones?: FlyoverZoneItem[];
}

export const CursorFlyoverGrid: React.FC<CursorFlyoverGridProps> = ({
  palette,
  localFrame,
  tag = "04 / 四区巡检",
  headline = "一镜带看完整仓库 4 大核心功能区",
  zones = [
    { badge: "① 仓库结构", title: "零侵入挂载", detail: "原生支持现有项目目录，无需改业务代码" },
    { badge: "② Star 热度", title: "56.8k ★ 官方维护", detail: "单月新增 1,391 Star，社区文档齐全", highlight: true },
    { badge: "③ 安装命令", title: "npx 一行启动", detail: "Claude Code / Cursor / Gemini CLI 通用" },
    { badge: "④ 实测输出", title: "截图 + 抓包 + 报错", detail: "AI 自己看浏览器现场并自动修复 Bug" },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const items = zones.slice(0, 4);
  const highlightIdx = Math.max(0, items.findIndex((z) => z.highlight));

  // Cursor visits 0 -> 1 -> 2 -> 3 -> settles at highlightIdx by frame 44 (dead-still reading window!)
  const coords = [
    { x: 26, y: 28 },
    { x: 74, y: 28 },
    { x: 26, y: 74 },
    { x: 74, y: 74 },
  ];
  const target = coords[highlightIdx] ?? coords[1];
  const curX = interpolate(localFrame, [0, 12, 24, 36, 46], [20, 74, 26, 74, target.x], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const curY = interpolate(localFrame, [0, 12, 24, 36, 46], [24, 28, 74, 74, target.y], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rippleP = easeOutProgress(localFrame, 44, 14);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gridTemplateRows: "1fr 1fr",
          gap: 28,
          position: "relative",
        }}
      >
        {items.map((z, idx) => {
          const anim = slideInStyle(fps, localFrame, idx * 6, 0, 24);
          const isFocus = idx === highlightIdx && localFrame >= 36;
          return (
            <div key={idx} style={{ ...anim, display: "flex" }}>
              <HardShadowCard
                tokens={tokens}
                bg={isFocus ? tokens.stickerBg : "#FFFFFF"}
                borderWidth={isFocus ? 4 : 3}
                shadowOffset={isFocus ? 8 : 6}
                radius={18}
                padding="30px 34px"
                style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
              >
                <div
                  style={{
                    fontFamily: tokens.monoFont,
                    fontSize: 21,
                    fontWeight: 900,
                    color: isFocus ? tokens.alertRed : tokens.primary,
                  }}
                >
                  {z.badge}
                </div>
                <div style={{ fontSize: 40, fontWeight: 900, color: tokens.ink, lineHeight: 1.2 }}>
                  {z.title}
                </div>
                <div style={{ fontSize: 24, fontWeight: 600, color: tokens.inkMuted, lineHeight: 1.4 }}>
                  {z.detail}
                </div>
              </HardShadowCard>
            </div>
          );
        })}

        {/* Oversized crisp pointer cursor */}
        <div
          style={{
            position: "absolute",
            left: `${curX}%`,
            top: `${curY}%`,
            pointerEvents: "none",
            zIndex: 30,
          }}
        >
          {localFrame >= 44 && rippleP < 0.99 && (
            <div
              style={{
                position: "absolute",
                left: -26,
                top: -26,
                width: 52,
                height: 52,
                borderRadius: "50%",
                border: `4px solid ${tokens.alertRed}`,
                transform: `scale(${(0.5 + rippleP * 1.4).toFixed(2)})`,
                opacity: 1 - rippleP,
              }}
            />
          )}
          <svg width="46" height="54" viewBox="0 0 32 38" style={{ filter: "drop-shadow(3px 4px 0 rgba(0,0,0,0.35))" }}>
            <path
              d="M4 3 L4 30 L11 23 L17 35 L22 32 L16 20 L26 20 Z"
              fill={tokens.ink}
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #05 · DocParkLeftPills — 原件先大屏、再左停靠发要点卡
 * 彻底替代旧版静态俩格子：开头原件宽占 84%，随后顺滑左靠保留 58% 大视野，
 * 右侧按口播节奏依次弹出 3 张粗黑硬影要点卡。
 * ========================================================================== */
export interface DocParkLeftPillsProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  docTitle?: string;
  docBodyLines?: string[];
  pills?: Array<{ number: string; title: string; subtitle?: string; highlight?: boolean }>;
}

export const DocParkLeftPills: React.FC<DocParkLeftPillsProps> = ({
  palette,
  localFrame,
  imageAsset,
  tag = "05 / 原件背书 + 核心卖点",
  headline = "先看清真实文档，再提炼 3 条硬核要点",
  docTitle = "README.md · 实证原件",
  docBodyLines = [
    "✓ 支持主流 AI 编程代理无缝接入",
    "✓ 自动索引函数、类、调用链与路由图谱",
    "✓ 实测百万行代码库 Token 消耗直降 99%",
    "✓ 本地 SQLite / MCP 零上传隐私安全",
  ],
  pills = [
    { number: "01", title: "零侵入挂载现有项目", subtitle: "一行配置直接跑起来" },
    { number: "02", title: "自动索引整库调用链", subtitle: "不再逐文件盲读浪费上下文" },
    { number: "03", title: "实测 Token 直降 99%", subtitle: "响应速度提速近 10 倍", highlight: true },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  // Park smoothly from full-width (84% centered) -> left-parked (57% left) between frames 10..28
  const parkP = easeOutProgress(localFrame, 10, 18);
  const leftPct = interpolate(parkP, [0, 1], [8, 0]);
  const widthPct = interpolate(parkP, [0, 1], [84, 57]);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div style={{ flex: 1, position: "relative" }}>
        {/* Left-parking document/screenshot frame */}
        <div
          style={{
            position: "absolute",
            left: `${leftPct.toFixed(2)}%`,
            top: 0,
            bottom: 0,
            width: `${widthPct.toFixed(2)}%`,
            display: "flex",
          }}
        >
          <HardShadowCard
            tokens={tokens}
            bg="#FFFFFF"
            borderWidth={3.5}
            shadowOffset={7}
            radius={18}
            padding={0}
            style={{ flex: 1, overflow: "hidden", display: "flex", flexDirection: "column" }}
          >
            <div
              style={{
                padding: "14px 24px",
                background: tokens.chromeBg,
                borderBottom: `2.5px solid ${tokens.ink}`,
                fontFamily: tokens.monoFont,
                fontSize: 20,
                fontWeight: 900,
                color: tokens.primary,
              }}
            >
              {docTitle}
            </div>
            <div style={{ flex: 1, position: "relative", overflow: "hidden", padding: imageAsset ? 0 : 32 }}>
              {imageAsset ? (
                <Img
                  src={staticFile(imageAsset)}
                  style={{ width: "100%", height: "100%", objectFit: "contain", objectPosition: "top center" }}
                />
              ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                  {docBodyLines.map((line, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: 27,
                        fontWeight: 700,
                        lineHeight: 1.45,
                        padding: "14px 18px",
                        borderRadius: 10,
                        background: i === 2 ? tokens.stickerBg : "#F8FAFC",
                        border: `2px solid ${tokens.ink}22`,
                      }}
                    >
                      {line}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </HardShadowCard>
        </div>

        {/* Right-side dealt bold takeaway cards */}
        <div
          style={{
            position: "absolute",
            right: 0,
            top: 0,
            bottom: 0,
            width: "39%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 24,
          }}
        >
          {pills.slice(0, 3).map((pill, idx) => {
            const anim = slideInStyle(fps, localFrame, 20 + idx * 8, 54, 0);
            return (
              <div key={idx} style={anim}>
                <HardShadowCard
                  tokens={tokens}
                  bg={pill.highlight ? tokens.stickerBg : "#FFFFFF"}
                  borderWidth={3.5}
                  shadowOffset={6}
                  radius={16}
                  padding="24px 28px"
                >
                  <div
                    style={{
                      fontFamily: tokens.monoFont,
                      fontSize: 19,
                      fontWeight: 900,
                      color: pill.highlight ? tokens.alertRed : tokens.primary,
                    }}
                  >
                    POINT {pill.number}
                  </div>
                  <div style={{ fontSize: 33, fontWeight: 900, color: tokens.ink, marginTop: 6 }}>
                    {pill.title}
                  </div>
                  {pill.subtitle && (
                    <div style={{ fontSize: 22, fontWeight: 600, color: tokens.inkMuted, marginTop: 6 }}>
                      {pill.subtitle}
                    </div>
                  )}
                </HardShadowCard>
              </div>
            );
          })}
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #06 · StepCards3D — 三站步骤卡片空间之旅
 * 浅色手账底 + 三张白底黑框步骤卡错落立体排布（安装 → 运行 → 验证），
 * 中间激活站放大配亮黄标与打字机命令输出。
 * ========================================================================== */
export interface StepCardItem {
  step: string;
  title: string;
  command: string;
  result: string;
  active?: boolean;
}

export interface StepCards3DProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  steps?: StepCardItem[];
}

export const StepCards3D: React.FC<StepCards3DProps> = ({
  palette,
  localFrame,
  tag = "06 / 三步上手",
  headline = "30 秒跑通：安装 → 启动 → 实测出结果",
  steps = [
    { step: "STEP 01", title: "安装依赖", command: "$ npm i -g mcp-tool", result: "✓ Installed in 3.2s" },
    { step: "STEP 02", title: "一键启动服务", command: "$ mcp-tool serve --auto", result: "✓ 42 tools ready", active: true },
    { step: "STEP 03", title: "验证效果", command: "$ mcp-tool doctor", result: "✓ 12ms OK · 0 errors" },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const items = steps.slice(0, 3);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          perspective: 1400,
        }}
      >
        {items.map((st, idx) => {
          const isAct = st.active ?? idx === 1;
          const anim = slideInStyle(fps, localFrame, idx * 9, 0, 36);
          const rotY = idx === 0 ? 12 : idx === 2 ? -12 : 0;
          // Typing reveal finishes by frame 42 for dead-still reading hold
          const typeP = easeOutProgress(localFrame, 16 + idx * 6, 22);
          const shownCmd = st.command.slice(0, Math.max(2, Math.round(st.command.length * typeP)));

          return (
            <div
              key={idx}
              style={{
                ...anim,
                flex: isAct ? 1.35 : 0.92,
                transform: `${anim.transform} rotateY(${rotY}deg) scale(${isAct ? 1.04 : 0.94})`,
              }}
            >
              <HardShadowCard
                tokens={tokens}
                bg="#FFFFFF"
                borderWidth={isAct ? 4 : 3}
                shadowOffset={isAct ? 10 : 6}
                radius={20}
                padding={isAct ? "36px 38px" : "28px 28px"}
                style={{
                  minHeight: isAct ? 440 : 370,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: tokens.monoFont,
                      fontSize: 20,
                      fontWeight: 900,
                      color: isAct ? tokens.alertRed : tokens.primary,
                    }}
                  >
                    {st.step}
                  </span>
                  {isAct && (
                    <span
                      style={{
                        background: tokens.stickerBg,
                        border: `2px solid ${tokens.ink}`,
                        padding: "4px 12px",
                        borderRadius: 8,
                        fontFamily: tokens.monoFont,
                        fontSize: 16,
                        fontWeight: 900,
                      }}
                    >
                      ACTIVE
                    </span>
                  )}
                </div>

                <div style={{ fontSize: isAct ? 40 : 30, fontWeight: 900, color: tokens.ink }}>
                  {st.title}
                </div>

                <div
                  style={{
                    background: tokens.chromeBg,
                    border: `2px solid ${tokens.ink}`,
                    borderRadius: 12,
                    padding: "18px 20px",
                    fontFamily: tokens.monoFont,
                    fontSize: isAct ? 25 : 20,
                    fontWeight: 800,
                    color: tokens.ink,
                  }}
                >
                  {shownCmd}
                </div>

                <div
                  style={{
                    background: isAct ? "#DCFCE7" : "#F3F4F6",
                    border: `2px solid ${tokens.ink}`,
                    borderRadius: 10,
                    padding: "12px 18px",
                    fontFamily: tokens.monoFont,
                    fontSize: isAct ? 23 : 19,
                    fontWeight: 900,
                    color: isAct ? "#14532D" : tokens.inkMuted,
                  }}
                >
                  {st.result}
                </div>
              </HardShadowCard>
            </div>
          );
        })}
      </div>
    </SafeStageFrame>
  );
};
