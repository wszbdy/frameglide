import React from "react";
import { interpolate, spring } from "remotion";
import { LightThemeSpec } from "../../themes/lightThemes";

/**
 * Shared light-paper craft primitives for FrameGlide v3.5 (100% original MIT code).
 *
 * Design discipline:
 * 1. Every animation finishes cleanly within the opening ~45 frames so the reading
 *    window (55%..85% of each beat) stays dead-still for maximum viewer readability
 *    and QA Reading Stillness >= 0.90.
 * 2. Every template uses SafeStageFrame to reserve a slim top header (~10%) and a
 *    12.5% bottom subtitle safe zone so captions NEVER overlap screenshots or cards.
 */

export interface PaperCraftTokens {
  ink: string;
  inkMuted: string;
  bg: string;
  cardBg: string;
  chromeBg: string;
  hardShadow: string;
  primary: string;
  secondary: string;
  stickerBg: string;
  alertRed: string;
  paperTexture: "dots" | "grid" | "bluegrid" | "sunburst" | "none";
  headlineFont: string;
  bodyFont: string;
  monoFont: string;
}

export function getPaperCraftTokens(palette: LightThemeSpec): PaperCraftTokens {
  return {
    ink: palette.ink || "#1C1917",
    inkMuted: palette.inkMuted || "#57534E",
    bg: palette.bgBody || "#F9F0D4",
    cardBg: palette.cardBg || "#FFFFFF",
    chromeBg: palette.chromeBg || "#FAF7EE",
    hardShadow: palette.hardShadow || palette.ink || "#1C1917",
    primary: palette.primary || "#DC2626",
    secondary: palette.secondary || "#2563EB",
    stickerBg: palette.stickerBg || "#FEF08A",
    alertRed: palette.alertRed || "#DC2626",
    paperTexture: palette.paperTexture ?? "dots",
    headlineFont: palette.headlineFont,
    bodyFont: palette.bodyFont,
    monoFont: '"JetBrains Mono", "Cascadia Code", Consolas, monospace',
  };
}

/**
 * Deterministic stepped frame quantizer (e.g. 12fps editorial/collage cadence
 * inside a smooth 30fps/60fps camera canvas).
 */
export function steppedFrame(localFrame: number, fps = 30, stepFps = 12): number {
  const stepSize = Math.max(1, Math.round(fps / stepFps));
  return Math.floor(localFrame / stepSize) * stepSize;
}

/** Smooth 0..1 progress helper clamped tightly so animations lock dead-still. */
export function easeOutProgress(
  localFrame: number,
  startFrame: number,
  durationFrames: number
): number {
  const t = interpolate(localFrame, [startFrame, startFrame + Math.max(1, durationFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return 1 - Math.pow(1 - t, 3);
}

/** Paper texture background CSS for any beat canvas. */
export function paperTextureStyle(
  texture: PaperCraftTokens["paperTexture"],
  bgColor: string,
  inkColor = "#1C1917"
): React.CSSProperties {
  if (texture === "dots") {
    return {
      backgroundColor: bgColor,
      backgroundImage: `radial-gradient(${inkColor}22 1.6px, transparent 1.6px)`,
      backgroundSize: "26px 26px",
    };
  }
  if (texture === "grid") {
    return {
      backgroundColor: bgColor,
      backgroundImage: `linear-gradient(${inkColor}12 1px, transparent 1px), linear-gradient(90deg, ${inkColor}12 1px, transparent 1px)`,
      backgroundSize: "40px 40px",
    };
  }
  if (texture === "bluegrid") {
    return {
      backgroundColor: "#E8F1FC",
      backgroundImage:
        "linear-gradient(rgba(37,99,235,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,0.14) 1px, transparent 1px)",
      backgroundSize: "34px 34px",
    };
  }
  if (texture === "sunburst") {
    return {
      backgroundColor: bgColor,
      backgroundImage:
        "repeating-conic-gradient(from -10deg at 50% 54%, #F6EFE2 0deg 14deg, #C83E2B 14deg 24deg, #F6EFE2 24deg 38deg, #1E3A5F 38deg 48deg)",
    };
  }
  return { backgroundColor: bgColor };
}

/**
 * Unified 1920x1080 safe stage container:
 * - Slim top hook header bar (optional)
 * - Dedicated main content area
 * - Guaranteed 132px bottom safe zone so SubtitleBar never overlaps content
 */
export const SafeStageFrame: React.FC<{
  tokens: PaperCraftTokens;
  textureOverride?: PaperCraftTokens["paperTexture"];
  bgOverride?: string;
  tag?: string;
  headline?: string;
  metricBadge?: string;
  compactHeader?: boolean;
  paddingHorizontal?: number;
  children: React.ReactNode;
}> = ({
  tokens,
  textureOverride,
  bgOverride,
  tag,
  headline,
  metricBadge,
  compactHeader = false,
  paddingHorizontal = 72,
  children,
}) => {
  const tex = textureOverride ?? tokens.paperTexture;
  const bg = bgOverride ?? tokens.bg;
  const topPad = compactHeader ? 34 : 44;
  const bottomSafePad = 164;

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        ...paperTextureStyle(tex, bg, tokens.ink),
        color: tokens.ink,
        fontFamily: tokens.bodyFont,
        padding: `${topPad}px ${paddingHorizontal}px ${bottomSafePad}px ${paddingHorizontal}px`,
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        gap: compactHeader ? 16 : 22,
        overflow: "hidden",
      }}
    >
      {(tag || headline || metricBadge) && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 20,
            paddingRight: 230, // Keep clear of top-right BrandCorner badge
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, minWidth: 0 }}>
            {tag && (
              <span
                style={{
                  background: tokens.ink,
                  color: tokens.stickerBg,
                  padding: "6px 14px",
                  borderRadius: 8,
                  fontFamily: tokens.monoFont,
                  fontSize: 18,
                  fontWeight: 900,
                  letterSpacing: 0.8,
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                {tag}
              </span>
            )}
            {headline && (
              <div
                style={{
                  fontFamily: tokens.headlineFont,
                  fontSize: compactHeader ? 34 : 40,
                  fontWeight: 900,
                  lineHeight: 1.15,
                  color: tokens.ink,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {headline}
              </div>
            )}
          </div>
          {metricBadge && (
            <span
              style={{
                background: tokens.stickerBg,
                color: tokens.ink,
                border: `2.5px solid ${tokens.ink}`,
                boxShadow: `4px 4px 0 ${tokens.hardShadow}`,
                padding: "6px 16px",
                borderRadius: 10,
                fontFamily: tokens.monoFont,
                fontSize: 21,
                fontWeight: 900,
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {metricBadge}
            </span>
          )}
        </div>
      )}

      <div
        style={{
          flex: 1,
          minHeight: 0,
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {children}
      </div>
    </div>
  );
};

/** Crisp neo-editorial card with thick ink border and solid hard offset shadow. */
export const HardShadowCard: React.FC<{
  tokens: PaperCraftTokens;
  bg?: string;
  borderWidth?: number;
  shadowOffset?: number;
  radius?: number;
  rotateDeg?: number;
  padding?: number | string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}> = ({
  tokens,
  bg,
  borderWidth = 3,
  shadowOffset = 6,
  radius = 16,
  rotateDeg = 0,
  padding = 24,
  style,
  children,
}) => (
  <div
    style={{
      background: bg ?? tokens.cardBg,
      border: `${borderWidth}px solid ${tokens.ink}`,
      boxShadow: `${shadowOffset}px ${shadowOffset}px 0 ${tokens.hardShadow}`,
      borderRadius: radius,
      padding,
      transform: rotateDeg !== 0 ? `rotate(${rotateDeg}deg)` : undefined,
      boxSizing: "border-box",
      ...style,
    }}
  >
    {children}
  </div>
);

/** Animated hand-drawn red/accent ink circle wrapping any metric or Star button. */
export const HandDrawnCircle: React.FC<{
  localFrame: number;
  startFrame?: number;
  durationFrames?: number;
  color?: string;
  strokeWidth?: number;
  insetX?: number;
  insetY?: number;
}> = ({
  localFrame,
  startFrame = 18,
  durationFrames = 20,
  color = "#DC2626",
  strokeWidth = 4.2,
  insetX = -18,
  insetY = -12,
}) => {
  const p = easeOutProgress(localFrame, startFrame, durationFrames);
  const pathLen = 360;
  return (
    <svg
      viewBox="0 0 160 64"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        left: insetX,
        right: insetX,
        top: insetY,
        bottom: insetY,
        width: `calc(100% + ${Math.abs(insetX) * 2}px)`,
        height: `calc(100% + ${Math.abs(insetY) * 2}px)`,
        pointerEvents: "none",
        overflow: "visible",
        opacity: p > 0.01 ? 1 : 0,
      }}
    >
      <path
        d="M 18,34 C 12,11 64,4 118,8 C 152,11 156,46 122,55 C 78,64 16,56 14,32 C 13,20 34,12 58,10"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={pathLen}
        strokeDashoffset={pathLen * (1 - p)}
      />
    </svg>
  );
};

/** Animated hand-drawn wavy red underline for primary-source quotes & excerpts. */
export const WavyUnderline: React.FC<{
  localFrame: number;
  startFrame?: number;
  durationFrames?: number;
  color?: string;
  height?: number;
}> = ({
  localFrame,
  startFrame = 22,
  durationFrames = 22,
  color = "#C83E2B",
  height = 10,
}) => {
  const p = easeOutProgress(localFrame, startFrame, durationFrames);
  const len = 320;
  return (
    <svg
      viewBox="0 0 280 12"
      preserveAspectRatio="none"
      style={{
        display: "block",
        width: "100%",
        height,
        marginTop: 2,
        overflow: "visible",
      }}
    >
      <path
        d="M 2 7 Q 25 2, 48 7 T 94 7 T 140 7 T 186 7 T 232 7 T 278 7"
        fill="none"
        stroke={color}
        strokeWidth={3.2}
        strokeLinecap="round"
        strokeDasharray={len}
        strokeDashoffset={len * (1 - p)}
      />
    </svg>
  );
};

/** Left-to-right marker highlighter strip synced to beat timing. */
export const HighlighterSweep: React.FC<{
  localFrame: number;
  startFrame?: number;
  durationFrames?: number;
  color?: string;
  children: React.ReactNode;
}> = ({
  localFrame,
  startFrame = 16,
  durationFrames = 18,
  color = "#FEF08A",
  children,
}) => {
  const p = easeOutProgress(localFrame, startFrame, durationFrames);
  return (
    <span style={{ position: "relative", display: "inline-block", padding: "0 6px" }}>
      <span
        style={{
          position: "absolute",
          left: 0,
          bottom: 2,
          height: "82%",
          width: `${(p * 100).toFixed(1)}%`,
          background: color,
          borderRadius: 4,
          zIndex: 0,
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>{children}</span>
    </span>
  );
};

/** Slammed red/accent stamp badge with crisp spring settle. */
export const SlamStamp: React.FC<{
  localFrame: number;
  fps?: number;
  delayFrames?: number;
  text: string;
  bg?: string;
  fg?: string;
  borderColor?: string;
  rotateDeg?: number;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({
  localFrame,
  fps = 30,
  delayFrames = 24,
  text,
  bg = "#DC2626",
  fg = "#FFFFFF",
  borderColor = "#1C1917",
  rotateDeg = -5,
  fontSize = 24,
  style,
}) => {
  const p = spring({
    fps,
    frame: Math.max(0, localFrame - delayFrames),
    config: { damping: 14, stiffness: 220, mass: 0.7 },
  });
  const scale = interpolate(p, [0, 1], [1.65, 1]);
  const opacity = Math.min(1, p * 2.2);
  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        background: bg,
        color: fg,
        border: `3px solid ${borderColor}`,
        boxShadow: `4px 4px 0 ${borderColor}`,
        borderRadius: 10,
        padding: "8px 18px",
        fontSize,
        fontWeight: 900,
        letterSpacing: 1,
        opacity,
        transform: `rotate(${rotateDeg}deg) scale(${scale.toFixed(4)})`,
        whiteSpace: "nowrap",
        ...style,
      }}
    >
      {text}
    </div>
  );
};

/** Floating tilted comic sticky note badge (e.g. "月涨 +1,391 ★"). */
export const StickyNoteBadge: React.FC<{
  tokens: PaperCraftTokens;
  localFrame: number;
  fps?: number;
  delayFrames?: number;
  text: string;
  subtext?: string;
  rotateDeg?: number;
  style?: React.CSSProperties;
}> = ({
  tokens,
  localFrame,
  fps = 30,
  delayFrames = 22,
  text,
  subtext,
  rotateDeg = -2.5,
  style,
}) => {
  const p = spring({
    fps,
    frame: Math.max(0, localFrame - delayFrames),
    config: { damping: 15, stiffness: 190, mass: 0.8 },
  });
  const dy = (1 - p) * 24;
  return (
    <div
      style={{
        background: tokens.stickerBg,
        color: tokens.ink,
        border: `3px solid ${tokens.ink}`,
        boxShadow: `5px 5px 0 ${tokens.hardShadow}`,
        borderRadius: 12,
        padding: "12px 20px",
        opacity: Math.min(1, p * 1.6),
        transform: `translate3d(0, ${dy.toFixed(1)}px, 0) rotate(${rotateDeg}deg) scale(${(0.92 + p * 0.08).toFixed(4)})`,
        ...style,
      }}
    >
      <div style={{ fontSize: 24, fontWeight: 900, lineHeight: 1.15 }}>{text}</div>
      {subtext && (
        <div style={{ fontSize: 16, fontWeight: 700, color: tokens.inkMuted, marginTop: 4 }}>
          {subtext}
        </div>
      )}
    </div>
  );
};
