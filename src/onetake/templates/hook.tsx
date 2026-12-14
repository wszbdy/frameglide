import React from "react";
import { spring, useVideoConfig } from "remotion";
import { slideInStyle } from "../moves";
import { TemplateCommonProps } from "./github";
import {
  HardShadowCard,
  HighlighterSweep,
  SafeStageFrame,
  SlamStamp,
  easeOutProgress,
  getPaperCraftTokens,
} from "./primitives";

/* ============================================================================
 * #22 · VignelliPosterHook — 报刊红白海报砸字 (y5 / frame-vignelli)
 * 经典暖白报刊底 + 左侧朱砂红巨数色块 + 右侧粗黑大字配亮黄荧光底条，高对比全浅色！
 * ========================================================================== */
export interface VignelliPosterHookProps extends TemplateCommonProps {
  tag?: string;
  giantMetric?: string;
  metricSublabel?: string;
  line1?: string;
  highlightLine?: string;
  subline?: string;
}

export const VignelliPosterHook: React.FC<VignelliPosterHookProps> = ({
  palette,
  localFrame,
  tag = "BREAKING HOOK",
  giantMetric = "99%",
  metricSublabel = "实测直降 Token",
  line1 = "别再让 AI",
  highlightLine = "盲读你的代码库。",
  subline = "这个开源 MCP 直接把整座仓库变成持久化知识图谱",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const leftAnim = slideInStyle(fps, localFrame, 0, -60, 0);
  const rightAnim = slideInStyle(fps, localFrame, 8, 50, 0);

  return (
    <SafeStageFrame
      tokens={tokens}
      bgOverride="#FAF6EC"
      textureOverride="dots"
      paddingHorizontal={64}
    >
      <div style={{ flex: 1, display: "flex", alignItems: "center" }}>
        <HardShadowCard
          tokens={tokens}
          bg="#FAF6EC"
          borderWidth={4.5}
          shadowOffset={10}
          radius={22}
          padding={0}
          style={{
            width: "100%",
            height: "92%",
            display: "grid",
            gridTemplateColumns: "0.42fr 0.58fr",
            overflow: "hidden",
          }}
        >
          {/* Left crimson editorial giant-stat pillar */}
          <div
            style={{
              ...leftAnim,
              background: tokens.alertRed,
              color: "#FFFFFF",
              borderRight: `4.5px solid ${tokens.ink}`,
              padding: "48px 44px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: tokens.monoFont,
                fontSize: 22,
                fontWeight: 900,
                letterSpacing: 1.5,
                background: tokens.ink,
                color: tokens.stickerBg,
                padding: "8px 18px",
                borderRadius: 8,
                alignSelf: "flex-start",
              }}
            >
              {tag}
            </span>
            <div>
              <div style={{ fontFamily: tokens.monoFont, fontSize: 168, fontWeight: 900, lineHeight: 0.95 }}>
                {giantMetric}
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, marginTop: 16, color: "#FEF08A" }}>
                {metricSublabel}
              </div>
            </div>
          </div>

          {/* Right warm-ivory giant slam headline */}
          <div
            style={{
              ...rightAnim,
              padding: "56px 64px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 28,
            }}
          >
            <div style={{ fontSize: 78, fontWeight: 900, lineHeight: 1.2, color: tokens.ink }}>
              <div>{line1}</div>
              <div style={{ marginTop: 10 }}>
                <HighlighterSweep
                  localFrame={localFrame}
                  startFrame={16}
                  durationFrames={18}
                  color={tokens.stickerBg}
                >
                  {highlightLine}
                </HighlighterSweep>
              </div>
            </div>
            {subline && (
              <div style={{ fontSize: 30, fontWeight: 700, color: tokens.inkMuted, lineHeight: 1.45 }}>
                {subline}
              </div>
            )}
          </div>
        </HardShadowCard>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #23 · LightGoldFlipHook — 浅纸瞬金反转钩子 (aurora-bloom-bg-flip 全浅色版)
 * 浅象牙纸底在 0.36s 内瞬间翻转成亮琥珀暖金底 + 粗黑硬影白卡，情绪炸场且全程明亮！
 * ========================================================================== */
export interface LightGoldFlipHookProps extends TemplateCommonProps {
  beforeBadge?: string;
  beforeStatement?: string;
  afterBadge?: string;
  afterStatement?: string;
  subline?: string;
}

export const LightGoldFlipHook: React.FC<LightGoldFlipHookProps> = ({
  palette,
  localFrame,
  beforeBadge = "过去大家一直以为...",
  beforeStatement = "AI 写代码只能硬塞几十万 Token",
  afterBadge = "直到今天，规则彻底改写！",
  afterStatement = "开源图谱 MCP 让消耗直接打 0.1 折",
  subline = "全自动本地索引，零配置即插即用",
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  // Flip happens cleanly between frames 18..28, locking dead-still in warm gold for reading hold!
  const isFlipped = localFrame >= 22;
  const flipP = spring({
    fps,
    frame: Math.max(0, localFrame - 22),
    config: { damping: 14, stiffness: 210, mass: 0.75 },
  });

  return (
    <SafeStageFrame
      tokens={tokens}
      bgOverride={isFlipped ? "#FCD34D" : "#FAF7EE"}
      textureOverride="dots"
    >
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 32,
          padding: "0 80px",
        }}
      >
        <div
          style={{
            background: isFlipped ? tokens.alertRed : "#FFFFFF",
            color: isFlipped ? "#FFFFFF" : tokens.ink,
            border: `3.5px solid ${tokens.ink}`,
            boxShadow: `6px 6px 0 ${tokens.hardShadow}`,
            borderRadius: 14,
            padding: "12px 30px",
            fontFamily: tokens.monoFont,
            fontSize: 28,
            fontWeight: 900,
            transform: isFlipped ? `scale(${(0.9 + flipP * 0.1).toFixed(4)})` : "scale(1)",
          }}
        >
          {isFlipped ? afterBadge : beforeBadge}
        </div>

        <HardShadowCard
          tokens={tokens}
          bg="#FFFFFF"
          borderWidth={4.5}
          shadowOffset={10}
          radius={24}
          padding="54px 68px"
          style={{
            width: "100%",
            maxWidth: 1480,
            transform: isFlipped ? `scale(${(0.94 + flipP * 0.06).toFixed(4)})` : "scale(1)",
          }}
        >
          <div style={{ fontSize: 66, fontWeight: 900, lineHeight: 1.25, color: tokens.ink }}>
            {isFlipped ? afterStatement : beforeStatement}
          </div>
          {isFlipped && subline && (
            <div style={{ fontSize: 30, fontWeight: 800, color: tokens.alertRed, marginTop: 22 }}>
              {subline}
            </div>
          )}
        </HardShadowCard>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #24 · ErrorRetypeHook — 打字改口 + 马克笔下划线 (error-retype)
 * 先打出旧词 → 划掉改口 → 打出犀利新暴论，底部扫出粗琥珀马克笔下划线。
 * ========================================================================== */
export interface ErrorRetypeHookProps extends TemplateCommonProps {
  tag?: string;
  prefixText?: string;
  wrongPhrase?: string;
  rightPhrase?: string;
  subline?: string;
}

export const ErrorRetypeHook: React.FC<ErrorRetypeHookProps> = ({
  palette,
  localFrame,
  tag = "别被误导",
  prefixText = "好的开源视频工具不是",
  wrongPhrase = "写死两个格子",
  rightPhrase = "全幅真动态镜头",
  subline = "开头直接 80% 展示真实项目，观众三秒就能看懂",
}) => {
  const tokens = getPaperCraftTokens(palette);
  const strikeP = easeOutProgress(localFrame, 10, 10);
  const rightTypeP = easeOutProgress(localFrame, 18, 18);
  const shownRight = rightPhrase.slice(0, Math.round(rightPhrase.length * rightTypeP));
  const underlineP = easeOutProgress(localFrame, 30, 14);

  return (
    <SafeStageFrame tokens={tokens} tag={tag} compactHeader>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
        }}
      >
        <HardShadowCard
          tokens={tokens}
          bg="#FFFFFF"
          borderWidth={4.5}
          shadowOffset={10}
          radius={24}
          padding="64px 72px"
          style={{ width: "100%", maxWidth: 1520, textAlign: "center" }}
        >
          <div style={{ fontSize: 42, fontWeight: 800, color: tokens.inkMuted, marginBottom: 24 }}>
            {prefixText}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: 28,
              fontSize: 66,
              fontWeight: 900,
              lineHeight: 1.3,
            }}
          >
            {/* Crossed-out old cliché */}
            <span style={{ position: "relative", color: "#9CA3AF" }}>
              {wrongPhrase}
              <span
                style={{
                  position: "absolute",
                  left: -8,
                  top: "52%",
                  height: 8,
                  width: `${(strikeP * 106).toFixed(1)}%`,
                  background: tokens.alertRed,
                  borderRadius: 4,
                  transform: "rotate(-2deg)",
                }}
              />
            </span>

            <span style={{ color: tokens.alertRed }}>→</span>

            {/* Retyped sharp punchline + thick marker underline */}
            <span style={{ position: "relative", color: tokens.ink }}>
              {shownRight}
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  bottom: -6,
                  height: 14,
                  width: `${(underlineP * 100).toFixed(1)}%`,
                  background: "#F59E0B",
                  borderRadius: 6,
                  zIndex: -1,
                }}
              />
            </span>
          </div>

          {subline && (
            <div style={{ fontSize: 30, fontWeight: 700, color: tokens.inkMuted, marginTop: 38 }}>
              {subline}
            </div>
          )}
        </HardShadowCard>
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #25 · PillSlotCycleHook — 老虎机词槽轮换 (pill-slot-cycle)
 * 浅薄荷/浅纸底上句干钉死不动，句尾粗黑硬影亮黄胶囊像老虎机连滚出核心卖点后定格！
 * ========================================================================== */
export interface PillSlotCycleHookProps extends TemplateCommonProps {
  tag?: string;
  prefixText?: string;
  slotItems?: string[];
  subline?: string;
}

export const PillSlotCycleHook: React.FC<PillSlotCycleHookProps> = ({
  palette,
  localFrame,
  tag = "3 秒看全能力",
  prefixText = "AI 自动替你",
  slotItems = ["开浏览器截图", "抓网络请求包", "查控制台报错", "一键修好 Bug"],
  subline = "全流程自动跑通，不用再手动来回复制粘贴",
}) => {
  const tokens = getPaperCraftTokens(palette);
  const items = slotItems.length > 0 ? slotItems : ["自动执行"];
  const rowH = 112;
  const maxOffset = (items.length - 1) * rowH;
  // Rolls rapidly through all items and locks cleanly on the final punchline by frame 42!
  const rollP = easeOutProgress(localFrame, 4, 38);
  const offsetY = rollP * maxOffset;

  return (
    <SafeStageFrame tokens={tokens} tag={tag} compactHeader>
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 28,
            flexWrap: "wrap",
          }}
        >
          <span style={{ fontSize: 74, fontWeight: 900, color: tokens.ink }}>{prefixText}</span>

          <div
            style={{
              height: rowH,
              minWidth: 520,
              overflow: "hidden",
              background: tokens.stickerBg,
              border: `4.5px solid ${tokens.ink}`,
              boxShadow: `8px 8px 0 ${tokens.hardShadow}`,
              borderRadius: 22,
              padding: "0 40px",
            }}
          >
            <div style={{ transform: `translate3d(0, ${(-offsetY).toFixed(1)}px, 0)` }}>
              {items.map((text, idx) => (
                <div
                  key={idx}
                  style={{
                    height: rowH,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 64,
                    fontWeight: 900,
                    color: idx === items.length - 1 ? tokens.alertRed : tokens.ink,
                    whiteSpace: "nowrap",
                  }}
                >
                  {text}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom mini summary chips showing all capabilities at a glance */}
        <div style={{ display: "flex", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
          {items.map((text, idx) => (
            <span
              key={idx}
              style={{
                background: "#FFFFFF",
                border: `2.5px solid ${tokens.ink}`,
                boxShadow: `4px 4px 0 ${tokens.hardShadow}`,
                borderRadius: 10,
                padding: "10px 22px",
                fontSize: 24,
                fontWeight: 800,
                color: tokens.ink,
              }}
            >
              ✓ {text}
            </span>
          ))}
        </div>

        {subline && (
          <div style={{ fontSize: 28, fontWeight: 700, color: tokens.inkMuted }}>{subline}</div>
        )}
      </div>
    </SafeStageFrame>
  );
};

/* ============================================================================
 * #26 · ComicPanelSplitHook — 漫画三斜格踩拍劈屏 (comic-panel-split)
 * 暖奶油漫画纸底上咔咔咔踩拍劈出三格粗黑硬影斜卡（黄 / 珊瑚红 / 薄荷绿），炸场盘点！
 * ========================================================================== */
export interface ComicSplitPanelItem {
  number: string;
  title: string;
  detail: string;
  bg?: string;
}

export interface ComicPanelSplitHookProps extends TemplateCommonProps {
  tag?: string;
  headline?: string;
  panels?: ComicSplitPanelItem[];
}

export const ComicPanelSplitHook: React.FC<ComicPanelSplitHookProps> = ({
  palette,
  localFrame,
  tag = "三连高能盘点",
  headline = "三个核心动作，直接把效率拉满",
  panels = [
    { number: "01", title: "自动抓包", detail: "AI 直接接管浏览器实时读请求", bg: "#FEF08A" },
    { number: "02", title: "红圈标重", detail: "关键数据与源码一眼锁定无遗漏", bg: "#FCA5A5" },
    { number: "03", title: "一键出片", detail: "自动渲染质检直出广电级成品", bg: "#A7F3D0" },
  ],
}) => {
  const { fps } = useVideoConfig();
  const tokens = getPaperCraftTokens(palette);
  const items = panels.slice(0, 3);
  const defaultBgs = ["#FEF08A", "#FCA5A5", "#A7F3D0"];

  return (
    <SafeStageFrame tokens={tokens} tag={tag} headline={headline} compactHeader>
      <div
        style={{
          flex: 1,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 34,
          padding: "14px 24px",
        }}
      >
        {items.map((panel, idx) => {
          const p = spring({
            fps,
            frame: Math.max(0, localFrame - idx * 9),
            config: { damping: 14, stiffness: 200, mass: 0.75 },
          });
          const dirY = idx % 2 === 0 ? -1 : 1;
          const dy = (1 - p) * 180 * dirY;

          return (
            <div
              key={idx}
              style={{
                opacity: Math.min(1, p * 1.8),
                transform: `translate3d(0, ${dy.toFixed(1)}px, 0) skewX(-5deg)`,
                display: "flex",
              }}
            >
              <HardShadowCard
                tokens={tokens}
                bg={panel.bg || defaultBgs[idx % defaultBgs.length]}
                borderWidth={4.5}
                shadowOffset={9}
                radius={20}
                padding="40px 36px"
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ transform: "skewX(5deg)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span
                    style={{
                      fontFamily: tokens.monoFont,
                      fontSize: 46,
                      fontWeight: 900,
                      color: tokens.ink,
                    }}
                  >
                    {panel.number}
                  </span>
                  <SlamStamp
                    localFrame={localFrame}
                    fps={fps}
                    delayFrames={16 + idx * 9}
                    text={`HIT ${idx + 1}`}
                    bg="#FFFFFF"
                    fg={tokens.ink}
                    borderColor={tokens.ink}
                    rotateDeg={-4}
                    fontSize={18}
                  />
                </div>
                <div style={{ transform: "skewX(5deg)" }}>
                  <div style={{ fontSize: 54, fontWeight: 900, color: tokens.ink, lineHeight: 1.15 }}>
                    {panel.title}
                  </div>
                  <div style={{ fontSize: 27, fontWeight: 800, color: "#292524", marginTop: 18, lineHeight: 1.45 }}>
                    {panel.detail}
                  </div>
                </div>
              </HardShadowCard>
            </div>
          );
        })}
      </div>
    </SafeStageFrame>
  );
};
