import React from "react";
import { Img, interpolate, staticFile, useVideoConfig } from "remotion";
import { PaperDocumentStage, ScreenshotAnnotator, ScreenshotHighlightRegion } from "../editorial";
import { slideInStyle } from "../moves";
import { TemplateCommonProps } from "./github";
import {
  HandDrawnCircle,
  HardShadowCard,
  SafeStageFrame,
  SlamStamp,
  WavyUnderline,
  easeOutProgress,
  getPaperCraftTokens,
  steppedFrame,
} from "./primitives";

/* ============================================================================
 * #07 · ComicPaperDuel — 暖纸粗黑硬阴影漫画报 (图 1 同款！)
 * 暖点阵纸底 + 左右 3px 粗黑硬阴影 VS 对决卡（左暖金、右象牙）+ 红白 VS 圆章
 * + 下方一手英文/公告原文实锤框配手绘红波浪下划线。
 * ========================================================================== */
export interface ComicPaperDuelProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  leftName?: string;
  leftBadge?: string;
  leftLine1?: string;
  leftLine2?: string;
  rightName?: string;
  rightBadge?: string;
  rightLine1?: string;
  rightLine2?: string;
  sourceTitle?: string;
  sourceQuote?: string;
  sourceHighlightPhrase?: string;
}

export const ComicPaperDuel: React.FC<ComicPaperDuelProps> = ({
  palette,
  localFrame,
  tag = "热点对决",
  headline = "正面硬刚：两大阵营同日亮底牌",
  leftName = "阵营 A",
  leftBadge = "先手放大招",
  leftLine1 = "连破三大顶级基准",
  leftLine2 = "开源社区热度瞬间登顶",
  rightName = "阵营 B",
  rightBadge = "正面反击",
  rightLine1 = "次日 12 篇连发回应",
  rightLine2 = "推出全新工具链直接对标",
  sourceTitle = "官方仓库更新日志原文点名回应",
  sourceQuote = "We observed the recent benchmark results and decided to share our own open approach directly.",
  sourceHighlightPhrase = "share our own open approach directly",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const leftAnim = slideInStyle(fps, localFrame, 4, -40, 0);
  const rightAnim = slideInStyle(fps, localFrame, 10, 40, 0);
  const quoteAnim = slideInStyle(fps, localFrame, 18, 0, 32);

  const parts = sourceHighlightPhrase && sourceQuote.includes(sourceHighlightPhrase)
    ? sourceQuote.split(sourceHighlightPhrase)
    : [sourceQuote, ""];

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", gap: 26 }}>
        {/* Top VS Duel Row */}
        <div
          style={{
            flex: 1.25,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 44,
            position: "relative",
          }}
        >
          {/* Left Amber Card */}
          <div style={{ ...leftAnim, display: "flex" }}>
            <HardShadowCard
              tokens={tokens}
              bg="#F8C136"
              borderWidth={4}
              shadowOffset={8}
              radius={18}
              padding="34px 40px"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                gap: 14,
              }}
            >
              <span
                style={{
                  background: tokens.ink,
                  color: "#FEF08A",
                  padding: "6px 18px",
                  borderRadius: 999,
                  fontSize: 20,
                  fontWeight: 900,
                }}
              >
                {leftBadge}
              </span>
              <div style={{ fontSize: 52, fontWeight: 900, color: tokens.ink }}>{leftName}</div>
              <div style={{ width: "75%", height: 2, background: `${tokens.ink}33` }} />
              <div style={{ fontSize: 32, fontWeight: 900, color: tokens.ink }}>{leftLine1}</div>
              <div style={{ fontSize: 25, fontWeight: 700, color: "#451A03" }}>{leftLine2}</div>
            </HardShadowCard>
          </div>

          {/* Right Ivory Card */}
          <div style={{ ...rightAnim, display: "flex" }}>
            <HardShadowCard
              tokens={tokens}
              bg="#FAF5E4"
              borderWidth={4}
              shadowOffset={8}
              radius={18}
              padding="34px 40px"
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                gap: 14,
              }}
            >
              <span
                style={{
                  background: tokens.alertRed,
                  color: "#FFFFFF",
                  padding: "6px 18px",
                  borderRadius: 999,
                  fontSize: 20,
                  fontWeight: 900,
                }}
              >
                {rightBadge}
              </span>
              <div style={{ fontSize: 52, fontWeight: 900, color: tokens.ink }}>{rightName}</div>
              <div style={{ width: "75%", height: 2, background: `${tokens.ink}22` }} />
              <div style={{ fontSize: 32, fontWeight: 900, color: tokens.alertRed }}>{rightLine1}</div>
              <div style={{ fontSize: 25, fontWeight: 700, color: tokens.inkMuted }}>{rightLine2}</div>
            </HardShadowCard>
          </div>

          {/* Center VS Crimson Medallion */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 20,
            }}
          >
            <SlamStamp
              localFrame={localFrame}
              fps={fps}
              delayFrames={14}
              text="VS"
              bg={tokens.alertRed}
              fg="#FFFFFF"
              borderColor={tokens.ink}
              rotateDeg={-6}
              fontSize={38}
              style={{ width: 96, height: 96, borderRadius: "50%", padding: 0 }}
            />
          </div>
        </div>

        {/* Bottom Primary Source Excerpt with Hand-Drawn Wavy Red Underline */}
        <div style={quoteAnim}>
          <HardShadowCard
            tokens={tokens}
            bg="#FAF5E4"
            borderWidth={4}
            shadowOffset={8}
            radius={18}
            padding="26px 38px"
          >
            <div style={{ fontSize: 24, fontWeight: 900, color: tokens.alertRed, marginBottom: 12 }}>
              {sourceTitle}
            </div>
            <div
              style={{
                fontFamily: "Georgia, serif",
                fontSize: 27,
                lineHeight: 1.55,
                color: tokens.ink,
                fontWeight: 600,
              }}
            >
              {parts[0]}
              {parts.length > 1 && (
                <span style={{ display: "inline-block", fontWeight: 900 }}>
                  {sourceHighlightPhrase}
                  <WavyUnderline
                    localFrame={localFrame}
                    startFrame={26}
                    durationFrames={20}
                    color={tokens.alertRed}
                  />
                </span>
              )}
              {parts[1]}
            </div>
          </HardShadowCard>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #08 · VoxCollageBoard — Vox 撕纸红圈拼贴 (图 2 同款！)
 * 复古波普放射/旧纸底 + 12fps 步进撕纸榜单切片 + 手绘红圈 + 斜红章 + 贴纸主角牌。
 * ========================================================================== */
export interface CollageClippingItem {
  source: string;
  headline: string;
  subline?: string;
  stamp?: string;
  circle?: boolean;
}

export interface VoxCollageBoardProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  clippings?: CollageClippingItem[];
  stickerTitle?: string;
  stickerSubtitle?: string;
}

export const VoxCollageBoard: React.FC<VoxCollageBoardProps> = ({
  palette,
  localFrame,
  imageAsset,
  tag = "多榜实证拼贴",
  headline = "榜单混战：到底谁才是真第一？",
  clippings = [
    { source: "Arena WebDev · 实测榜", headline: "#1 模型 A", subline: "综合编程与多步推理登顶", stamp: "三榜第一", circle: true },
    { source: "Humanity's Last Exam", headline: "#1 模型 B", subline: "科学推理得分领先 4.2%", stamp: "推理榜首", circle: true },
    { source: "OpenRouter 周调用量", headline: "#1 开源旗舰", subline: "开发者真实调用量断层领先", stamp: "调用量第 1", circle: false },
  ],
  stickerTitle = "谁最强？",
  stickerSubtitle = "别只看一张榜！",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  // 12fps stepped collage motion that stops cleanly at frame 42 so reading window stays still!
  const stepF = localFrame < 42 ? steppedFrame(localFrame, fps, 12) : 42;
  const wobbleDeg = localFrame < 42 ? (Math.floor(stepF / 6) % 2 === 0 ? -2.2 : 2.2) : -1.5;

  return (
    <SafeStageFrame
      tokens={tokens}
      textureOverride="sunburst"
      bgOverride="#F6EFE2"
      tag={tag}
      headline={headline}
      compactHeader
    >
      <div style={{ flex: 1, position: "relative", display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 32, alignItems: "center" }}>
        {/* Left & Right Staggered Torn-Paper Clippings */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          {clippings.slice(0, 2).map((clip, idx) => {
            const anim = slideInStyle(fps, stepF, idx * 8, -32, 20);
            return (
              <div key={idx} style={{ ...anim, position: "relative" }}>
                <HardShadowCard
                  tokens={tokens}
                  bg="#FAF7F0"
                  borderWidth={3.5}
                  shadowOffset={8}
                  radius={6}
                  rotateDeg={idx === 0 ? -1.8 : 1.4}
                  padding="26px 32px"
                  style={{
                    clipPath: "polygon(0% 2%, 98% 0%, 100% 97%, 2% 100%)",
                  }}
                >
                  <div style={{ fontFamily: tokens.monoFont, fontSize: 19, fontWeight: 800, color: tokens.inkMuted }}>
                    {clip.source}
                  </div>
                  <div style={{ marginTop: 10, display: "flex", alignItems: "center", gap: 18 }}>
                    <span style={{ position: "relative", fontSize: 44, fontWeight: 900, color: tokens.ink }}>
                      {clip.headline}
                      {clip.circle && (
                        <HandDrawnCircle
                          localFrame={localFrame}
                          startFrame={18 + idx * 8}
                          durationFrames={18}
                          color={tokens.alertRed}
                          strokeWidth={5}
                        />
                      )}
                    </span>
                  </div>
                  {clip.subline && (
                    <div style={{ marginTop: 10, fontSize: 23, fontWeight: 700, color: tokens.inkMuted }}>
                      {clip.subline}
                    </div>
                  )}
                </HardShadowCard>
                {clip.stamp && (
                  <SlamStamp
                    localFrame={localFrame}
                    fps={fps}
                    delayFrames={22 + idx * 8}
                    text={clip.stamp}
                    bg={tokens.alertRed}
                    borderColor={tokens.ink}
                    rotateDeg={idx === 0 ? -6 : 5}
                    fontSize={22}
                    style={{ position: "absolute", right: 20, top: -16 }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Right column: 3rd clipping + white-bordered die-cut sticker sign */}
        <div style={{ display: "flex", flexDirection: "column", gap: 26, alignItems: "center" }}>
          {clippings[2] && (
            <div style={{ ...slideInStyle(fps, stepF, 14, 32, 20), width: "100%", position: "relative" }}>
              <HardShadowCard
                tokens={tokens}
                bg="#FAF7F0"
                borderWidth={3.5}
                shadowOffset={8}
                radius={6}
                rotateDeg={1.6}
                padding="24px 30px"
              >
                <div style={{ fontFamily: tokens.monoFont, fontSize: 19, fontWeight: 800, color: tokens.inkMuted }}>
                  {clippings[2].source}
                </div>
                <div style={{ fontSize: 40, fontWeight: 900, color: tokens.ink, marginTop: 8 }}>
                  {clippings[2].headline}
                </div>
                {clippings[2].subline && (
                  <div style={{ fontSize: 22, fontWeight: 700, color: tokens.inkMuted, marginTop: 6 }}>
                    {clippings[2].subline}
                  </div>
                )}
              </HardShadowCard>
              {clippings[2].stamp && (
                <SlamStamp
                  localFrame={localFrame}
                  fps={fps}
                  delayFrames={28}
                  text={clippings[2].stamp}
                  bg="#1E3A5F"
                  borderColor={tokens.ink}
                  rotateDeg={4}
                  fontSize={21}
                  style={{ position: "absolute", right: 16, top: -16 }}
                />
              )}
            </div>
          )}

          {/* White-outlined die-cut sticker centerpiece */}
          <div
            style={{
              background: "#FFFFFF",
              padding: 12,
              borderRadius: 24,
              border: `4px solid ${tokens.ink}`,
              boxShadow: `8px 8px 0 ${tokens.hardShadow}`,
              transform: `rotate(${wobbleDeg}deg)`,
              display: "flex",
              alignItems: "center",
              gap: 20,
              width: "92%",
            }}
          >
            {imageAsset ? (
              <Img
                src={staticFile(imageAsset)}
                style={{ width: 120, height: 120, objectFit: "cover", borderRadius: 16, border: `3px solid ${tokens.ink}` }}
              />
            ) : (
              <div
                style={{
                  width: 112,
                  height: 112,
                  borderRadius: 18,
                  background: "#FEF08A",
                  border: `3px solid ${tokens.ink}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="76" height="76" viewBox="0 0 80 80">
                  <circle cx="40" cy="44" r="26" fill="#F59E0B" stroke="#1C1917" strokeWidth="4" />
                  <polygon points="18,26 28,10 35,24" fill="#F59E0B" stroke="#1C1917" strokeWidth="3.5" />
                  <polygon points="62,26 52,10 45,24" fill="#F59E0B" stroke="#1C1917" strokeWidth="3.5" />
                  <circle cx="31" cy="40" r="4.5" fill="#1C1917" />
                  <circle cx="49" cy="40" r="4.5" fill="#1C1917" />
                  <path d="M 34 52 Q 40 57 46 52" fill="none" stroke="#1C1917" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </div>
            )}
            <div style={{ flex: 1 }}>
              <div
                style={{
                  background: "#F3E5C2",
                  border: `3px solid ${tokens.ink}`,
                  borderRadius: 10,
                  padding: "8px 16px",
                  fontSize: 38,
                  fontWeight: 900,
                  color: tokens.ink,
                  display: "inline-block",
                }}
              >
                {stickerTitle}
              </div>
              <div style={{ fontSize: 22, fontWeight: 800, color: tokens.alertRed, marginTop: 8 }}>
                {stickerSubtitle}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #09 · EditorialCursorDoc — 鼠标 I-Beam 划词 + 红章 + 便签提取 (v3.0 浅色统一版)
 * ========================================================================== */
export interface EditorialCursorDocProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  docTitle?: string;
  docSectionLabel?: string;
  clausePrefix?: string;
  highlightClause?: string;
  clauseSuffix?: string;
  verdictStamp?: string;
  takeawayTitle?: string;
  takeawayText?: string;
  regions?: ScreenshotHighlightRegion[];
}

export const EditorialCursorDoc: React.FC<EditorialCursorDocProps> = ({
  palette,
  localFrame,
  imageAsset,
  clipAsset,
  tag = "09 / 原文划词实锤",
  headline = "鼠标直指关键条款，一眼翻译重点结论",
  docTitle = "OFFICIAL POLICY · SECTION 2",
  docSectionLabel = "SEC. 2(A) · REQUIREMENT",
  clausePrefix = "Any covered platform shall verify and retain ",
  highlightClause = "the user's legal name, phone number, and access log",
  clauseSuffix = " prior to granting model weight downloads.",
  verdictStamp = "下载 = 实名留痕",
  takeawayTitle = "核心翻译要点",
  takeawayText = "平台必须核验真实身份与访问记录，否则不得开放下载。",
  regions,
}) => {
  const tokens = getPaperCraftTokens(palette);
  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div style={{ flex: 1, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
        {imageAsset && regions && regions.length > 0 ? (
          <ScreenshotAnnotator
            localFrame={localFrame}
            imageSrc={imageAsset}
            videoSrc={clipAsset}
            windowTitle={docTitle}
            regions={regions}
            width="100%"
            height={740}
          />
        ) : (
          <PaperDocumentStage
            localFrame={localFrame}
            docHeaderLeft={docTitle}
            docHeaderRight="PRIMARY SOURCE"
            sectionTitle={docSectionLabel}
            preambleText="Excerpt from official release specification:"
            primaryClause={{
              leadText: clausePrefix,
              anchorTerm: "verify",
              afterAnchorText: clauseSuffix,
              highlightLines: [highlightClause],
            }}
            secondarySectionTag="SUMMARY TAKEAWAY"
            secondaryClauseText={takeawayText}
            verdictStampText={verdictStamp}
            auditCard={{
              headerTitle: takeawayTitle,
              rightTag: "VERIFIED",
              rows: [
                { key: "VERDICT", value: verdictStamp, highlight: true },
                { key: "DETAIL", value: takeawayText },
              ],
            }}
          />
        )}
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #10 · ScrollBrakeFeed — 长卷急刹精准停位
 * 浅杏纸底长列表高速滚过旧条目后指数急刹，精准停在亮黄粗黑硬影核心条目上。
 * ========================================================================== */
export interface FeedBrakeEntry {
  version: string;
  text: string;
  badge?: string;
  hero?: boolean;
}

export interface ScrollBrakeFeedProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  entries?: FeedBrakeEntry[];
}

export const ScrollBrakeFeed: React.FC<ScrollBrakeFeedProps> = ({
  palette,
  localFrame,
  tag = "10 / 更新日志急刹",
  headline = "翻完整个版本史，今天这条才是王炸",
  entries = [
    { version: "v2.1", text: "常规性能优化与小幅 UI 修复" },
    { version: "v2.2", text: "新增浅色主题与快捷键配置" },
    { version: "v2.3", text: "开放社区插件市场与 CLI 工具" },
    { version: "v3.0", text: "正式支持全自动 Agent 协同，效率提升 10×！", badge: "TODAY · 必看", hero: true },
    { version: "v3.1", text: "后续路线图：跨平台同步预览" },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  // Exponential scroll brake finishes at frame 34 so reading hold is 100% locked!
  const brakeP = easeOutProgress(localFrame, 0, 34);
  const translateY = interpolate(brakeP, [0, 1], [220, -40]);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 70px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            transform: `translate3d(0, ${translateY.toFixed(1)}px, 0)`,
          }}
        >
          {entries.map((item, idx) => {
            const isHero = !!item.hero;
            return (
              <div key={idx} style={{ position: "relative" }}>
                <HardShadowCard
                  tokens={tokens}
                  bg={isHero ? tokens.stickerBg : "#FFFFFF"}
                  borderWidth={isHero ? 4 : 2}
                  shadowOffset={isHero ? 8 : 3}
                  radius={16}
                  padding={isHero ? "28px 36px" : "20px 30px"}
                  style={{
                    opacity: isHero ? 1 : 0.62,
                    transform: isHero ? "scale(1.03)" : "scale(0.98)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 24,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 22, minWidth: 0 }}>
                    <span
                      style={{
                        fontFamily: tokens.monoFont,
                        fontSize: isHero ? 30 : 23,
                        fontWeight: 900,
                        color: isHero ? tokens.alertRed : tokens.inkMuted,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.version}
                    </span>
                    <span
                      style={{
                        fontSize: isHero ? 34 : 25,
                        fontWeight: isHero ? 900 : 600,
                        color: tokens.ink,
                      }}
                    >
                      {item.text}
                    </span>
                  </div>
                  {item.badge && (
                    <SlamStamp
                      localFrame={localFrame}
                      fps={fps}
                      delayFrames={30}
                      text={item.badge}
                      bg={tokens.alertRed}
                      borderColor={tokens.ink}
                      rotateDeg={-3}
                      fontSize={21}
                    />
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
 * #11 · ResearchPaperStack — 海量实证论文/报告叠卡
 * 浅暖纸底上多张纸质研究档案卡逐张飞入叠压，顶卡粗黑硬影高清展示结论与实锤来源。
 * ========================================================================== */
export interface ResearchPaperStackProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  paperNumber?: string;
  sourceName?: string;
  paperTitle?: string;
  keyFindings?: string[];
  stampText?: string;
}

export const ResearchPaperStack: React.FC<ResearchPaperStackProps> = ({
  palette,
  localFrame,
  tag = "11 / 实证档案",
  headline = "翻遍 24 份一手测评与论文，结论就这 3 条",
  paperNumber = "REPORT #18 / 24",
  sourceName = "arXiv · Official Benchmark Report",
  paperTitle = "多 Agent 编程工作流延迟与 Token 消耗实证研究",
  keyFindings = [
    "知识图谱索引比全量 grep 搜索减少 98.6% 上下文输入",
    "首字响应延迟平均下降 64%，长链路准确率提升 21%",
    "本地轻量部署即可覆盖 90% 中大型仓库日常开发",
  ],
  stampText = "一手实测",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const back1 = slideInStyle(fps, localFrame, 0, -40, -30);
  const back2 = slideInStyle(fps, localFrame, 6, -24, -18);
  const front = slideInStyle(fps, localFrame, 12, 0, 30);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "16px 120px",
        }}
      >
        {/* Back stack card 1 */}
        <div
          style={{
            ...back1,
            position: "absolute",
            width: "76%",
            height: "78%",
            transform: `${back1.transform} translate(-46px, -34px) rotate(-2.5deg)`,
            background: "#E5DFD2",
            border: `3px solid ${tokens.ink}66`,
            borderRadius: 18,
          }}
        />
        {/* Back stack card 2 */}
        <div
          style={{
            ...back2,
            position: "absolute",
            width: "78%",
            height: "80%",
            transform: `${back2.transform} translate(-22px, -16px) rotate(-1.2deg)`,
            background: "#FAF7EE",
            border: `3px solid ${tokens.ink}AA`,
            borderRadius: 18,
          }}
        />
        {/* Front crisp hero research card */}
        <div style={{ ...front, width: "80%", position: "relative", zIndex: 10 }}>
          <HardShadowCard
            tokens={tokens}
            bg="#FFFFFF"
            borderWidth={4}
            shadowOffset={10}
            radius={20}
            padding="40px 48px"
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
              <span style={{ fontFamily: tokens.monoFont, fontSize: 22, fontWeight: 900, color: tokens.alertRed }}>
                {paperNumber} · {sourceName}
              </span>
              {stampText && (
                <SlamStamp
                  localFrame={localFrame}
                  fps={fps}
                  delayFrames={24}
                  text={stampText}
                  bg={tokens.stickerBg}
                  fg={tokens.ink}
                  borderColor={tokens.ink}
                  rotateDeg={-4}
                  fontSize={22}
                />
              )}
            </div>

            <div style={{ fontSize: 42, fontWeight: 900, color: tokens.ink, lineHeight: 1.25, marginBottom: 28 }}>
              {paperTitle}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
              {keyFindings.slice(0, 3).map((finding, idx) => (
                <div
                  key={idx}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 16,
                    fontSize: 27,
                    fontWeight: 700,
                    lineHeight: 1.45,
                    padding: "14px 20px",
                    borderRadius: 12,
                    background: idx === 0 ? tokens.stickerBg : "#F8F7F3",
                    border: `2px solid ${tokens.ink}`,
                  }}
                >
                  <span style={{ fontFamily: tokens.monoFont, fontWeight: 900, color: tokens.alertRed }}>
                    0{idx + 1}
                  </span>
                  <span>{finding}</span>
                </div>
              ))}
            </div>
          </HardShadowCard>
        </div>
      </div>
    </SafeStageFrame>
  );
};
