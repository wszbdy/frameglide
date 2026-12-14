import React from "react";
import { Img, staticFile, useVideoConfig } from "remotion";
import { slideInStyle } from "../moves";
import { TemplateCommonProps } from "./github";
import {
  HardShadowCard,
  HighlighterSweep,
  SafeStageFrame,
  SlamStamp,
  WavyUnderline,
  easeOutProgress,
  getPaperCraftTokens,
  steppedFrame,
} from "./primitives";

/* ============================================================================
 * #27 · StorytimeMascotBeat — 简笔角色吐槽表情包 (y4_storytime)
 * 暖奶油纸底 + 12fps 步进简笔角色/头像 + 粗黑硬影漫画吐槽气泡，适合踩坑复盘与轻松科普。
 * ========================================================================== */
export interface StorytimeMascotBeatProps extends TemplateCommonProps {
  tag?: string;
  speakerName?: string;
  quoteLine1?: string;
  quoteHighlight?: string;
  sideNote?: string;
  mood?: "shocked" | "happy" | "thinking";
}

export const StorytimeMascotBeat: React.FC<StorytimeMascotBeatProps> = ({
  palette,
  localFrame,
  imageAsset,
  tag = "27 / 踩坑吐槽",
  speakerName = "开发者吐槽现场",
  quoteLine1 = "旧版模板居然直接把我的",
  quoteHighlight = "GitHub 截图吞掉了一半！",
  sideNote = "现在 80% 全幅铺开，Star 数和命令一行都不少。",
  mood = "shocked",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const stepF = localFrame < 38 ? steppedFrame(localFrame, fps, 12) : 38;
  const tilt = localFrame < 38 ? (Math.floor(stepF / 6) % 2 === 0 ? -3 : 3) : -1.5;
  const bubbleAnim = slideInStyle(fps, localFrame, 8, 44, 0);

  return (
    <SafeStageFrame
      tokens={tokens}
      bgOverride="#FFFBF0"
      textureOverride="dots"
      tag={tag}
      compactHeader
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 56,
          padding: "0 80px",
        }}
      >
        {/* Character portrait / mascot */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 18,
            transform: `rotate(${tilt}deg)`,
          }}
        >
          <HardShadowCard
            tokens={tokens}
            bg="#FDE68A"
            borderWidth={4.5}
            shadowOffset={9}
            radius={36}
            padding={imageAsset ? 12 : 28}
            style={{ width: 280, height: 280, display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            {imageAsset ? (
              <Img
                src={staticFile(imageAsset)}
                style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 24 }}
              />
            ) : (
              <svg width="200" height="200" viewBox="0 0 140 140">
                <circle cx="70" cy="72" r="52" fill="#FFFFFF" stroke="#1C1917" strokeWidth="6" />
                <circle cx="52" cy="62" r={mood === "shocked" ? 9 : 6} fill="#1C1917" />
                <circle cx="88" cy="62" r={mood === "shocked" ? 9 : 6} fill="#1C1917" />
                {mood === "shocked" ? (
                  <ellipse cx="70" cy="94" rx="14" ry="16" fill="#DC2626" stroke="#1C1917" strokeWidth="5" />
                ) : mood === "happy" ? (
                  <path d="M 48 86 Q 70 108 92 86" fill="none" stroke="#1C1917" strokeWidth="6" strokeLinecap="round" />
                ) : (
                  <line x1="52" y1="92" x2="88" y2="88" stroke="#1C1917" strokeWidth="6" strokeLinecap="round" />
                )}
              </svg>
            )}
          </HardShadowCard>
          <span
            style={{
              background: tokens.ink,
              color: "#FEF08A",
              padding: "6px 18px",
              borderRadius: 999,
              fontSize: 22,
              fontWeight: 900,
            }}
          >
            {speakerName}
          </span>
        </div>

        {/* Comic speech bubble */}
        <div style={{ ...bubbleAnim, flex: 1 }}>
          <HardShadowCard
            tokens={tokens}
            bg="#FFFFFF"
            borderWidth={4.5}
            shadowOffset={10}
            radius={28}
            padding="48px 54px"
          >
            <div style={{ fontSize: 54, fontWeight: 900, lineHeight: 1.35, color: tokens.ink }}>
              “{quoteLine1}
              <br />
              <HighlighterSweep
                localFrame={localFrame}
                startFrame={18}
                durationFrames={18}
                color="#FEF08A"
              >
                {quoteHighlight}
              </HighlighterSweep>
              ”
            </div>
            {sideNote && (
              <div style={{ fontSize: 28, fontWeight: 700, color: tokens.inkMuted, marginTop: 28 }}>
                {sideNote}
              </div>
            )}
          </HardShadowCard>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #28 · ArchivalScrapbook — 复古田野剪贴簿 (anidoodle quiet-scrapbook)
 * 微黄羊皮纸 #EFE7D3 + 胶带固定实证标本卡 + 红蓝双色手绘批注与打字机档案签。
 * ========================================================================== */
export interface ArchivalScrapbookProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  specimenCode?: string;
  specimenTitle?: string;
  specimenCaption?: string;
  blueNote?: string;
  redNote?: string;
  archivalSummary?: string;
}

export const ArchivalScrapbook: React.FC<ArchivalScrapbookProps> = ({
  palette,
  localFrame,
  imageAsset,
  tag = "28 / 复古档案簿",
  headline = "像翻开博物馆田野笔记一样拆解技术史",
  specimenCode = "SPECIMEN NO. 04 · ARCHIVE",
  specimenTitle = "第一代开源协议诞生手稿",
  specimenCaption = "保存完整原始上下文与批注痕迹",
  blueNote = "历史坐标 · 关键转折点",
  redNote = "红笔批注 · 彻底改变行业走向",
  archivalSummary = "纯确定性手绘纸艺排版，自带胶带质感与复古打字机注释，适合深度人物传记与技术演进史。",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const leftAnim = slideInStyle(fps, localFrame, 4, -36, 16);
  const rightAnim = slideInStyle(fps, localFrame, 12, 36, 16);

  return (
    <SafeStageFrame
      tokens={tokens}
      bgOverride="#EFE7D3"
      textureOverride="none"
      tag={tag}
      headline={headline}
      compactHeader
    >
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
        {/* Left taped archival specimen card */}
        <div style={{ ...leftAnim, position: "relative" }}>
          {/* Semi-translucent masking tape */}
          <div
            style={{
              position: "absolute",
              top: -18,
              left: "36%",
              width: 190,
              height: 44,
              background: "#DFD7BE",
              border: "1.5px solid rgba(53,48,45,0.28)",
              transform: "rotate(-3deg)",
              zIndex: 10,
            }}
          />
          <HardShadowCard
            tokens={tokens}
            bg="#F4EFE3"
            borderWidth={3}
            shadowOffset={7}
            radius={8}
            rotateDeg={-1.8}
            padding="36px 36px"
            style={{ minHeight: 520, display: "flex", flexDirection: "column", justifyContent: "space-between" }}
          >
            <div style={{ fontFamily: tokens.monoFont, fontSize: 20, fontWeight: 900, color: "#B83227" }}>
              {specimenCode}
            </div>

            {imageAsset ? (
              <div
                style={{
                  flex: 1,
                  margin: "18px 0",
                  borderRadius: 6,
                  overflow: "hidden",
                  border: "2px solid rgba(53,48,45,0.35)",
                }}
              >
                <Img src={staticFile(imageAsset)} style={{ width: "100%", height: "100%", objectFit: "contain" }} />
              </div>
            ) : (
              <div
                style={{
                  flex: 1,
                  margin: "18px 0",
                  borderRadius: 8,
                  border: "3px dashed rgba(53,48,45,0.4)",
                  background: "#FAF6EC",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: 28,
                  textAlign: "center",
                }}
              >
                <div style={{ fontFamily: "Georgia, serif", fontSize: 40, fontWeight: 900, color: "#35302D" }}>
                  {specimenTitle}
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#6E655D", marginTop: 14 }}>
                  {specimenCaption}
                </div>
              </div>
            )}

            <div style={{ fontFamily: tokens.monoFont, fontSize: 18, color: "#6E655D" }}>
              CATALOGUED · ARCHIVAL EDITION
            </div>
          </HardShadowCard>
        </div>

        {/* Right typed field notes with blue/red archival highlighters */}
        <div style={{ ...rightAnim, display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              background: "#BCD3D6",
              border: "2.5px solid #35302D",
              boxShadow: "5px 5px 0 #35302D",
              borderRadius: 10,
              padding: "18px 26px",
              fontFamily: tokens.monoFont,
              fontSize: 28,
              fontWeight: 900,
              color: "#1C1917",
            }}
          >
            {blueNote}
          </div>

          <div
            style={{
              background: "#E3A3A6",
              border: "2.5px solid #35302D",
              boxShadow: "5px 5px 0 #35302D",
              borderRadius: 10,
              padding: "18px 26px",
              fontFamily: tokens.monoFont,
              fontSize: 28,
              fontWeight: 900,
              color: "#1C1917",
            }}
          >
            {redNote}
          </div>

          <HardShadowCard tokens={tokens} bg="#FAF7EF" borderWidth={3} shadowOffset={6} radius={12} padding="30px 34px">
            <div style={{ fontFamily: "Georgia, serif", fontSize: 30, fontWeight: 700, lineHeight: 1.6, color: "#35302D" }}>
              {archivalSummary}
              <WavyUnderline localFrame={localFrame} startFrame={22} durationFrames={20} color="#B83227" />
            </div>
          </HardShadowCard>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #29 · WarmPaperAnnualCard — 暖纸年报书单卡 (weread-year-in-review)
 * 暖纸纹理 + 优雅中文衬线排版 + 哑金数据大数徽章，适合年度盘点、书单工具清单与粉丝里程碑。
 * ========================================================================== */
export interface WarmPaperAnnualCardProps extends TemplateCommonProps {
  eyebrow?: string;
  leadText?: string;
  milestoneNumber?: string;
  milestoneUnit?: string;
  closingLine?: string;
  tags?: string[];
}

export const WarmPaperAnnualCard: React.FC<WarmPaperAnnualCardProps> = ({
  palette,
  localFrame,
  eyebrow = "2026 ANNUAL REVIEW · 年度盘点",
  leadText = "这一年，我们一起拆解了",
  milestoneNumber = "36",
  milestoneUnit = "个爆款开源神器",
  closingLine = "每一行代码背后，都是真正省时间的好工具。",
  tags = ["开源 MCP", "AI 编程提效", "视觉自动化"],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const cardAnim = slideInStyle(fps, localFrame, 6, 0, 30);

  return (
    <SafeStageFrame tokens={tokens} bgOverride="#F5EFE6" textureOverride="none">
      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div style={{ ...cardAnim, width: "76%", maxWidth: 1280 }}>
          <HardShadowCard
            tokens={tokens}
            bg="#FAF7F2"
            borderWidth={3.5}
            shadowOffset={8}
            radius={22}
            padding="56px 72px"
            style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 26 }}
          >
            <div
              style={{
                fontFamily: tokens.monoFont,
                fontSize: 22,
                fontWeight: 800,
                letterSpacing: 2,
                color: "#92400E",
              }}
            >
              {eyebrow}
            </div>

            <div style={{ width: 96, height: 3, background: "#B45309", opacity: 0.55 }} />

            <div style={{ fontFamily: '"Noto Serif SC", Georgia, serif', fontSize: 44, fontWeight: 800, color: "#1C1917" }}>
              {leadText}
            </div>

            <div style={{ display: "flex", alignItems: "baseline", gap: 20 }}>
              <span style={{ fontFamily: tokens.monoFont, fontSize: 148, fontWeight: 900, lineHeight: 1, color: "#B45309" }}>
                {milestoneNumber}
              </span>
              <span style={{ fontFamily: '"Noto Serif SC", Georgia, serif', fontSize: 48, fontWeight: 900, color: "#1C1917" }}>
                {milestoneUnit}
              </span>
            </div>

            <div style={{ fontSize: 30, fontWeight: 600, color: "#57534E", maxWidth: 880, lineHeight: 1.5 }}>
              {closingLine}
            </div>

            <div style={{ display: "flex", gap: 18, marginTop: 8, flexWrap: "wrap", justifyContent: "center" }}>
              {tags.slice(0, 4).map((t, i) => (
                <span
                  key={i}
                  style={{
                    background: "#FEF3C7",
                    border: "2px solid #92400E",
                    borderRadius: 999,
                    padding: "8px 22px",
                    fontSize: 22,
                    fontWeight: 800,
                    color: "#78350F",
                  }}
                >
                  # {t}
                </span>
              ))}
            </div>
          </HardShadowCard>
        </div>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #30 · SketchToColorWipe — 手绘线稿 → 水彩上色翻书 (story-to-handdrawn)
 * 同一画面横向擦除，实现「黑白手绘草稿 → 温暖水彩上色成形」的治愈系揭示效果！
 * ========================================================================== */
export interface SketchToColorWipeProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  draftTitle?: string;
  draftSubtitle?: string;
  finalTitle?: string;
  finalSubtitle?: string;
  stampText?: string;
}

export const SketchToColorWipe: React.FC<SketchToColorWipeProps> = ({
  palette,
  localFrame,
  imageAsset,
  tag = "30 / 草稿到成形",
  headline = "一个想法如何从草稿线稿变成完整作品",
  draftTitle = "STEP 1 · 黑白手绘草稿",
  draftSubtitle = "先搭骨架与逻辑分镜",
  finalTitle = "STEP 2 · 温暖水彩上色成形！",
  finalSubtitle = "细节、配色与镜头一气呵成",
  stampText = "成品出炉",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  // Horizontal wipe sweeps 0% -> 100% smoothly across frames 8..40, then locks cleanly!
  const wipeP = easeOutProgress(localFrame, 8, 32);

  return (
    <SafeStageFrame tokens={tokens} bgOverride="#FAF5E8" textureOverride="none" tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          position: "relative",
          borderRadius: 22,
          border: `4px solid ${tokens.ink}`,
          boxShadow: `9px 9px 0 ${tokens.hardShadow}`,
          overflow: "hidden",
        }}
      >
        {/* Base Layer: Grayscale Dashed Hand-Drawn Draft */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "#FAF5E8",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 54,
            padding: "0 90px",
          }}
        >
          <div
            style={{
              width: 300,
              height: 300,
              borderRadius: "50%",
              border: "4px dashed #57534E",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              filter: "grayscale(1)",
            }}
          >
            {imageAsset ? (
              <Img src={staticFile(imageAsset)} style={{ width: 250, height: 250, objectFit: "cover", borderRadius: "50%" }} />
            ) : (
              <svg width="170" height="170" viewBox="0 0 120 120">
                <polygon points="60,16 104,96 16,96" fill="none" stroke="#57534E" strokeWidth="5" strokeDasharray="8 6" />
                <circle cx="60" cy="68" r="18" fill="none" stroke="#57534E" strokeWidth="4" />
              </svg>
            )}
          </div>
          <div>
            <div style={{ fontFamily: '"Noto Serif SC", Georgia, serif', fontSize: 52, fontWeight: 800, color: "#57534E" }}>
              {draftTitle}
            </div>
            <div style={{ fontSize: 30, fontWeight: 600, color: "#78716C", marginTop: 14 }}>
              {draftSubtitle}
            </div>
          </div>
        </div>

        {/* Revealed Layer: Warm Watercolor Finished Painting */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)",
            clipPath: `inset(0 ${((1 - wipeP) * 100).toFixed(2)}% 0 0)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 54,
            padding: "0 90px",
          }}
        >
          <div
            style={{
              width: 300,
              height: 300,
              borderRadius: "50%",
              background: "#FDBA74",
              border: "5px solid #9A3412",
              boxShadow: "8px 8px 0 #7C2D12",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {imageAsset ? (
              <Img src={staticFile(imageAsset)} style={{ width: 260, height: 260, objectFit: "cover", borderRadius: "50%" }} />
            ) : (
              <svg width="170" height="170" viewBox="0 0 120 120">
                <polygon points="60,16 104,96 16,96" fill="#FEF08A" stroke="#7C2D12" strokeWidth="5" strokeLinejoin="round" />
                <circle cx="60" cy="68" r="18" fill="#DC2626" stroke="#7C2D12" strokeWidth="4" />
              </svg>
            )}
          </div>
          <div>
            <div style={{ fontFamily: '"Noto Serif SC", Georgia, serif', fontSize: 54, fontWeight: 900, color: "#7C2D12" }}>
              {finalTitle}
            </div>
            <div style={{ fontSize: 32, fontWeight: 800, color: "#9A3412", marginTop: 14 }}>
              {finalSubtitle}
            </div>
          </div>
        </div>

        {stampText && (
          <SlamStamp
            localFrame={localFrame}
            fps={fps}
            delayFrames={36}
            text={stampText}
            bg="#DC2626"
            borderColor={tokens.ink}
            rotateDeg={-5}
            fontSize={28}
            style={{ position: "absolute", right: 44, top: 32, zIndex: 20 }}
          />
        )}
      </div>
    </SafeStageFrame>
  );
};
