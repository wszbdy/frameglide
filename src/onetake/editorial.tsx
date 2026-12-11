import React from "react";
import { Img, OffthreadVideo, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { easeInOutQuint } from "./camera";
import { snapPop } from "./moves";

/**
 * FrameGlide v3.0 — Editorial Screenshot Placement, Cursor-Driven Text Highlighting & Dual-Mode Briefing UI
 * (100% original implementation, MIT License).
 *
 * Components:
 * 1. <ViewfinderCropMarks>       — Corner registration marks (┌ ┐ └ ┘) for editorial cards & canvases
 * 2. <EyebrowHeader>             — Monospace uppercase section eyebrow + headline + optional status pill
 * 3. <MaskingTapeBadge>          — Translucent tilted masking-tape corner label
 * 4. <AnimatedCursor>            — High-contrast oversized macOS-style vector cursor (arrow / ibeam / hand)
 * 5. <VerdictStampBadge>         — Slammed crimson takeaway stamp triggered right after text selection
 * 6. <FloatingAuditCard>         — Obsidian cyber-terminal callout card triggered by arrow pointer
 * 7. <PaperDocumentStage>        — 2.5D tilted physical document with camera dive-in, I-beam yellow marker
 *                                  sweeps, emerald anchor underlines, and dual pop-out callouts
 * 8. <ScreenshotAnnotator>       — Coordinate-driven cursor & yellow marker overlay for ANY real PNG/MP4 screenshot
 * 9. <StackedScreenshotCollage>  — Origin card -> dashed curve -> red-bounded Z-stacked browser collage + gate stamp
 * 10. <SocialQuoteCutout>        — Tilted quote card with dark audio-waveform alert header & yellow translation strip
 * 11. <DualConsoleSplitBoard>    — Matte obsidian split console (left repo screenshot + right node topology graph)
 */

export type CursorMode = "arrow" | "ibeam" | "hand";

export interface CursorKeyframe {
  /** Beat-local frame timestamp. */
  frame: number;
  /** X position in percentage (0..100) of the host container. */
  xPct: number;
  /** Y position in percentage (0..100) of the host container. */
  yPct: number;
  /** Visual cursor state starting at this keyframe. */
  mode?: CursorMode;
  /** Trigger a subtle click pulse ring at this keyframe. */
  click?: boolean;
}

/** Corner registration crop marks (`┌ ┐ └ ┘`) giving cards a tactile editorial briefing feel. */
export const ViewfinderCropMarks: React.FC<{
  color?: string;
  size?: number;
  inset?: number;
  thickness?: number;
}> = ({ color = "rgba(20, 23, 26, 0.28)", size = 16, inset = 18, thickness = 2 }) => {
  const base: React.CSSProperties = {
    position: "absolute",
    width: size,
    height: size,
    pointerEvents: "none",
    zIndex: 12,
  };
  return (
    <>
      <div
        style={{
          ...base,
          top: inset,
          left: inset,
          borderTop: `${thickness}px solid ${color}`,
          borderLeft: `${thickness}px solid ${color}`,
        }}
      />
      <div
        style={{
          ...base,
          top: inset,
          right: inset,
          borderTop: `${thickness}px solid ${color}`,
          borderRight: `${thickness}px solid ${color}`,
        }}
      />
      <div
        style={{
          ...base,
          bottom: inset,
          left: inset,
          borderBottom: `${thickness}px solid ${color}`,
          borderLeft: `${thickness}px solid ${color}`,
        }}
      />
      <div
        style={{
          ...base,
          bottom: inset,
          right: inset,
          borderBottom: `${thickness}px solid ${color}`,
          borderRight: `${thickness}px solid ${color}`,
        }}
      />
    </>
  );
};

/** Translucent tilted masking-tape label pinned to a card or stage corner. */
export const MaskingTapeBadge: React.FC<{
  label: string;
  tiltDeg?: number;
  dark?: boolean;
  style?: React.CSSProperties;
}> = ({ label, tiltDeg = -8, dark = false, style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "7px 20px",
      background: dark ? "rgba(255, 255, 255, 0.14)" : "rgba(226, 220, 205, 0.76)",
      borderLeft: "2px dashed rgba(0, 0, 0, 0.14)",
      borderRight: "2px dashed rgba(0, 0, 0, 0.14)",
      color: dark ? "#F8FAFC" : "#27272A",
      fontSize: 18,
      fontWeight: 900,
      letterSpacing: "0.06em",
      transform: `rotate(${tiltDeg}deg)`,
      boxShadow: "0 6px 16px rgba(0, 0, 0, 0.10)",
      backdropFilter: "blur(6px)",
      ...style,
    }}
  >
    {label}
  </div>
);

/** Engineering/editorial micro-metadata header bar (`01 / CORE MECHANISM · 底层机制`). */
export const EyebrowHeader: React.FC<{
  eyebrow: string;
  headline: React.ReactNode;
  accentColor?: string;
  inkColor?: string;
  statusPill?: { text: string; color: string; bg?: string };
  rightPadding?: number;
}> = ({
  eyebrow,
  headline,
  accentColor = "#108A68",
  inkColor = "#14171A",
  statusPill,
  rightPadding = 0,
}) => (
  <div
    style={{
      width: "100%",
      paddingRight: rightPadding,
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-end",
      gap: 24,
    }}
  >
    <div>
      <div
        style={{
          fontFamily: "Consolas, 'JetBrains Mono', monospace",
          fontSize: 18,
          fontWeight: 900,
          letterSpacing: "0.08em",
          color: accentColor,
          textTransform: "uppercase",
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          fontSize: 46,
          fontWeight: 900,
          color: inkColor,
          lineHeight: 1.16,
          marginTop: 6,
          letterSpacing: "-0.02em",
        }}
      >
        {headline}
      </div>
    </div>

    {statusPill && (
      <div
        style={{
          fontFamily: "Consolas, monospace",
          fontSize: 17,
          fontWeight: 900,
          color: statusPill.color,
          background: statusPill.bg ?? `${statusPill.color}16`,
          border: `1.5px solid ${statusPill.color}55`,
          borderRadius: 999,
          padding: "7px 18px",
          whiteSpace: "nowrap",
          flexShrink: 0,
        }}
      >
        {statusPill.text}
      </div>
    )}
  </div>
);

/**
 * Oversized high-contrast vector cursor (1.6x mobile-readable scale) that smoothly glides
 * between waypoints and morphs cleanly between Arrow pointer, I-Beam text selector, and Hand pointer.
 */
export const AnimatedCursor: React.FC<{
  localFrame: number;
  keyframes: CursorKeyframe[];
  scale?: number;
}> = ({ localFrame, keyframes, scale = 1.45 }) => {
  if (keyframes.length === 0) return null;

  let xPct = keyframes[0].xPct;
  let yPct = keyframes[0].yPct;
  let mode: CursorMode = keyframes[0].mode ?? "arrow";
  let activeClickFrame = -999;

  for (const kf of keyframes) {
    if (kf.click && localFrame >= kf.frame && localFrame <= kf.frame + 16) {
      activeClickFrame = kf.frame;
    }
  }

  if (localFrame <= keyframes[0].frame) {
    xPct = keyframes[0].xPct;
    yPct = keyframes[0].yPct;
    mode = keyframes[0].mode ?? "arrow";
  } else if (localFrame >= keyframes[keyframes.length - 1].frame) {
    const last = keyframes[keyframes.length - 1];
    xPct = last.xPct;
    yPct = last.yPct;
    mode = last.mode ?? "arrow";
  } else {
    for (let i = 0; i < keyframes.length - 1; i++) {
      const a = keyframes[i];
      const b = keyframes[i + 1];
      if (localFrame >= a.frame && localFrame <= b.frame) {
        const rawT = (localFrame - a.frame) / Math.max(1, b.frame - a.frame);
        // Linear during continuous I-beam text drag, quintic ease during pointer flights
        const isDraggingText = a.mode === "ibeam" && b.mode === "ibeam";
        const e = isDraggingText ? rawT : easeInOutQuint(rawT);
        xPct = a.xPct + (b.xPct - a.xPct) * e;
        yPct = a.yPct + (b.yPct - a.yPct) * e;
        mode = rawT < 0.88 ? (a.mode ?? "arrow") : (b.mode ?? a.mode ?? "arrow");
        break;
      }
    }
  }

  const fadeIn = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const rippleProgress =
    activeClickFrame > -900
      ? interpolate(localFrame - activeClickFrame, [0, 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : -1;

  return (
    <div
      style={{
        position: "absolute",
        left: `${xPct.toFixed(2)}%`,
        top: `${yPct.toFixed(2)}%`,
        zIndex: 60,
        pointerEvents: "none",
        opacity: fadeIn,
        transform:
          mode === "ibeam"
            ? `translate(-50%, -52%) scale(${scale})`
            : `translate(-14%, -10%) scale(${scale})`,
        filter: "drop-shadow(0 6px 12px rgba(0, 0, 0, 0.30))",
      }}
    >
      {rippleProgress >= 0 && (
        <div
          style={{
            position: "absolute",
            left: mode === "ibeam" ? 12 : 6,
            top: mode === "ibeam" ? 18 : 4,
            width: 38,
            height: 38,
            borderRadius: "50%",
            border: "2.5px solid #D93829",
            transform: `translate(-50%, -50%) scale(${(0.35 + rippleProgress * 1.25).toFixed(3)})`,
            opacity: (1 - rippleProgress) * 0.85,
          }}
        />
      )}

      {mode === "ibeam" ? (
        <svg width="24" height="38" viewBox="0 0 24 38">
          <path
            d="M6 4 H18 M12 4 V34 M6 34 H18"
            stroke="#FFFFFF"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M6 4 H18 M12 4 V34 M6 34 H18"
            stroke="#111111"
            strokeWidth="2.4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>
      ) : mode === "hand" ? (
        <svg width="32" height="36" viewBox="0 0 32 36">
          <path
            d="M12 3 C12 1.5 15 1.5 15 3 V15 H17 C18.5 15 19.5 16 19.5 17.5 H22 C23.5 17.5 24.5 18.5 24.5 20 H26 C27.5 20 28.5 21.5 28 23.5 L26 31 C25.5 33 23.5 34 21 34 H13 C10 34 8 32 6.5 28.5 L3.5 21.5 C2.8 20 4.5 18.5 6 19.2 L10.5 21.8 V3 Z"
            fill="#111111"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <svg width="30" height="36" viewBox="0 0 30 36">
          <path
            d="M4 3 L4 27.5 L10.4 21.6 L15.2 32.2 L19.8 30.1 L15.0 19.6 L23.8 19.6 Z"
            fill="#111111"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
};

/** Crimson Chinese takeaway stamp (`核心条款 = 强制实名认证`) that slams onto a document after highlight. */
export const VerdictStampBadge: React.FC<{
  localFrame: number;
  triggerFrame: number;
  text: string;
  accentColor?: string;
  style?: React.CSSProperties;
}> = ({ localFrame, triggerFrame, text, accentColor = "#D93829", style }) => {
  const { fps } = useVideoConfig();
  if (localFrame < triggerFrame) return null;
  const p = spring({
    fps,
    frame: Math.max(0, localFrame - triggerFrame),
    config: { damping: 14, stiffness: 240, mass: 0.7 },
  });
  const slamScale = 1.28 - 0.28 * Math.min(1, p);

  return (
    <div
      style={{
        opacity: Math.min(1, p * 1.5),
        transform: `scale(${slamScale.toFixed(4)}) rotate(-1.2deg)`,
        background: accentColor,
        color: "#FFFFFF",
        padding: "10px 22px",
        borderRadius: 10,
        fontSize: 21,
        fontWeight: 900,
        letterSpacing: "0.03em",
        whiteSpace: "nowrap",
        boxShadow: `0 14px 30px ${accentColor}4D, 0 2px 6px rgba(0,0,0,0.18)`,
        border: "1.5px solid rgba(255,255,255,0.28)",
        zIndex: 35,
        ...style,
      }}
    >
      {text}
    </div>
  );
};

export interface AuditFieldRow {
  key: string;
  value: string;
  highlight?: boolean;
}

/**
 * Floating dark cyber-terminal card (`• LIVE AUDIT LOG · 平台强制留痕`) that translates dense prose
 * or code screenshots into concrete system behavior right beside the cursor pointer.
 */
export const FloatingAuditCard: React.FC<{
  localFrame: number;
  triggerFrame: number;
  headerTitle: string;
  rightTag?: string;
  accentColor?: string;
  rows: AuditFieldRow[];
  style?: React.CSSProperties;
}> = ({
  localFrame,
  triggerFrame,
  headerTitle,
  rightTag = "ACTIVE",
  accentColor = "#00E59B",
  rows,
  style,
}) => {
  const { fps } = useVideoConfig();
  if (localFrame < triggerFrame) return null;
  const p = snapPop(fps, localFrame, triggerFrame);

  return (
    <div
      style={{
        opacity: p,
        transform: `translateY(${((1 - p) * 18).toFixed(1)}px) scale(${(0.92 + p * 0.08).toFixed(4)}) rotate(-1deg)`,
        background: "#0D1114",
        color: "#F8FAFC",
        borderRadius: 14,
        border: `1.5px solid ${accentColor}88`,
        boxShadow: `0 24px 54px rgba(0, 0, 0, 0.38), 0 0 28px ${accentColor}2E`,
        padding: "16px 22px",
        minWidth: 436,
        zIndex: 40,
        ...style,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 24,
          borderBottom: "1px solid rgba(255,255,255,0.10)",
          paddingBottom: 10,
          marginBottom: 10,
          fontFamily: "Consolas, monospace",
          fontSize: 15,
          fontWeight: 900,
          whiteSpace: "nowrap",
        }}
      >
        <span style={{ color: accentColor, display: "inline-flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: accentColor,
              boxShadow: `0 0 8px ${accentColor}`,
            }}
          />
          {headerTitle}
        </span>
        <span style={{ color: "#94A3B8", fontSize: 13 }}>{rightTag}</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 7, fontFamily: "Consolas, monospace" }}>
        {rows.map((r, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 18,
              fontSize: 16,
            }}
          >
            <span style={{ color: "#64748B", fontWeight: 700 }}>{r.key}</span>
            <span style={{ color: r.highlight ? "#FFFFFF" : "#94A3B8", fontWeight: r.highlight ? 900 : 700 }}>
              {r.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export interface DocumentClauseSpec {
  /** Prefix before highlighted lines (e.g. "(1) With regard to a "). */
  leadText?: string;
  /** Key noun underlined in emerald (e.g. "downloader"). */
  anchorTerm?: string;
  /** Trailing text on the anchor line (e.g. " of a covered model,"). */
  afterAnchorText?: string;
  /** 1 or 2 lines swept sequentially by the I-beam yellow highlighter marker. */
  highlightLines: string[];
}

/**
 * 2.5D Physical Paper Document Stage:
 * - Dives into 2.5D close-up while the I-beam cursor sweeps warm-yellow highlighter strips across clauses
 * - Pulls back smoothly to full-sheet framing
 * - Slams a crimson Chinese takeaway stamp + glides arrow pointer to a secondary clause to pop out an Audit Card
 */
export const PaperDocumentStage: React.FC<{
  localFrame: number;
  docHeaderLeft: string;
  docHeaderRight: string;
  sectionTitle: string;
  preambleText: string;
  primaryClause: DocumentClauseSpec;
  secondarySectionTag: string;
  secondaryClauseText: string;
  secondaryBoldSpan?: string;
  verdictStampText: string;
  auditCard: {
    headerTitle: string;
    rightTag?: string;
    rows: AuditFieldRow[];
  };
}> = ({
  localFrame,
  docHeaderLeft,
  docHeaderRight,
  sectionTitle,
  preambleText,
  primaryClause,
  secondarySectionTag,
  secondaryClauseText,
  secondaryBoldSpan,
  verdictStampText,
  auditCard,
}) => {
  // 2.5D Camera Push-In during reading (f=4..42), smooth Pull-Back settle by f=60 (locked still for reading hold)
  const pushIn = interpolate(localFrame, [3, 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const pullBack = interpolate(localFrame, [42, 60], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const closeUpAmt = Math.max(0, easeInOutQuint(pushIn) - easeInOutQuint(pullBack));

  const docScale = 1 + 0.19 * closeUpAmt;
  const rotX = 2 + 5 * closeUpAmt;
  const rotY = -1.5 - 6.5 * closeUpAmt;
  const rotZ = -1.3 - 0.9 * closeUpAmt;
  const shiftY = 18 * closeUpAmt;

  const anchorUnderline = interpolate(localFrame, [10, 20], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line1Sweep = interpolate(localFrame, [16, 30], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const line2Sweep = interpolate(localFrame, [30, 44], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cursorKeyframes: CursorKeyframe[] = [
    { frame: 4, xPct: 18, yPct: 45, mode: "arrow" },
    { frame: 14, xPct: 34, yPct: 44, mode: "ibeam" },
    { frame: 16, xPct: 14, yPct: 52, mode: "ibeam" },
    { frame: 30, xPct: 72, yPct: 52, mode: "ibeam" },
    { frame: 31, xPct: 14, yPct: 59, mode: "ibeam" },
    { frame: 44, xPct: 68, yPct: 59, mode: "ibeam" },
    { frame: 56, xPct: 54, yPct: 75, mode: "arrow", click: true },
  ];

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "relative",
          width: 1180,
          background: "#FFFFFF",
          borderRadius: 10,
          padding: "42px 58px 48px 58px",
          border: "1px solid rgba(20, 23, 26, 0.10)",
          boxShadow: "0 34px 75px rgba(20, 23, 26, 0.16), 0 8px 22px rgba(20, 23, 26, 0.07)",
          transform: `perspective(1300px) translateY(${shiftY.toFixed(1)}px) scale(${docScale.toFixed(
            4
          )}) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateZ(${rotZ.toFixed(2)}deg)`,
          transformOrigin: "45% 48%",
        }}
      >
        {/* Document Top Meta Rule */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1.5px solid #E2E8F0",
            paddingBottom: 14,
            marginBottom: 22,
            fontFamily: "Consolas, monospace",
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.08em",
          }}
        >
          <span style={{ color: "#64748B" }}>{docHeaderLeft}</span>
          <span style={{ color: "#108A68" }}>{docHeaderRight}</span>
        </div>

        {/* Section Heading & Muted Preamble */}
        <div
          style={{
            fontFamily: "Georgia, 'Noto Serif SC', serif",
            fontSize: 25,
            fontWeight: 900,
            color: "#1E293B",
            letterSpacing: "0.01em",
          }}
        >
          {sectionTitle}
        </div>
        <div
          style={{
            fontFamily: "Georgia, serif",
            fontSize: 19,
            color: "#94A3B8",
            lineHeight: 1.5,
            marginTop: 10,
            maxWidth: 880,
          }}
        >
          {preambleText}
        </div>

        {/* Crimson Slammed Verdict Stamp */}
        <VerdictStampBadge
          localFrame={localFrame}
          triggerFrame={45}
          text={verdictStampText}
          style={{ position: "absolute", top: 146, right: 54 }}
        />

        {/* Primary Highlighted Legal/Spec Clause */}
        <div
          style={{
            marginTop: 22,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: 28,
            lineHeight: 1.58,
            color: "#14171A",
            fontWeight: 700,
          }}
        >
          <div>
            <span style={{ color: "#108A68", fontFamily: "Consolas, monospace", fontSize: 23, marginRight: 8 }}>
              (1)
            </span>
            <span>{primaryClause.leadText}</span>
            {primaryClause.anchorTerm && (
              <span style={{ position: "relative", display: "inline-block", fontWeight: 900 }}>
                {primaryClause.anchorTerm}
                <span
                  style={{
                    position: "absolute",
                    left: 0,
                    bottom: 1,
                    height: 4,
                    width: `${anchorUnderline}%`,
                    background: "#108A68",
                    borderRadius: 2,
                  }}
                />
              </span>
            )}
            <span>{primaryClause.afterAnchorText}</span>
          </div>

          {primaryClause.highlightLines.map((line, idx) => {
            const wPct = idx === 0 ? line1Sweep : line2Sweep;
            return (
              <div key={idx} style={{ position: "relative", display: "table", marginTop: 4 }}>
                <span
                  style={{
                    position: "absolute",
                    left: -6,
                    top: 3,
                    bottom: 2,
                    width: `calc(${wPct.toFixed(1)}% + ${wPct > 1 ? 12 : 0}px)`,
                    background: "linear-gradient(90deg, #FCE883 0%, #F7D74C 100%)",
                    borderRadius: 5,
                    zIndex: 0,
                  }}
                />
                <span style={{ position: "relative", zIndex: 1 }}>{line}</span>
              </div>
            );
          })}
        </div>

        {/* Secondary Clause Pointed at by Arrow Cursor */}
        <div
          style={{
            marginTop: 26,
            paddingTop: 18,
            borderTop: "1px dashed #CBD5E1",
            fontFamily: "Georgia, serif",
            fontSize: 21,
            lineHeight: 1.55,
            color: "#475569",
            maxWidth: 740,
          }}
        >
          <span
            style={{
              fontFamily: "Consolas, monospace",
              fontSize: 18,
              fontWeight: 900,
              color: "#108A68",
              marginRight: 10,
            }}
          >
            {secondarySectionTag}
          </span>
          <span>{secondaryClauseText}</span>
          {secondaryBoldSpan && (
            <span style={{ color: "#0F172A", fontWeight: 900 }}> {secondaryBoldSpan}</span>
          )}
        </div>

        {/* Popped-Out Dark Cyber-Terminal Audit Card */}
        <FloatingAuditCard
          localFrame={localFrame}
          triggerFrame={56}
          headerTitle={auditCard.headerTitle}
          rightTag={auditCard.rightTag}
          rows={auditCard.rows}
          style={{ position: "absolute", right: -18, bottom: -22 }}
        />

        {/* Animated Cursor (Arrow -> I-Beam Sweep -> Arrow Click) */}
        <AnimatedCursor localFrame={localFrame} keyframes={cursorKeyframes} />
      </div>
    </div>
  );
};

export interface ScreenshotHighlightRegion {
  /** Left position in % (0..100) of screenshot width. */
  xPct: number;
  /** Top position in % (0..100) of screenshot height. */
  yPct: number;
  /** Width in % (0..100) of screenshot width. */
  wPct: number;
  /** Height in % (0..100) of screenshot height. */
  hPct: number;
  /** Visual markup style applied as cursor drags across this region. */
  style?: "yellow_marker" | "red_box" | "green_underline";
  /** Beat-local start frame of the cursor sweep (default auto-staggered). */
  startFrame?: number;
  /** Duration in frames of the sweep (default 12). */
  durationFrames?: number;
  /** Optional crimson Chinese takeaway stamp popping out right after this region is highlighted. */
  verdictText?: string;
}

/**
 * Universal Real-Screenshot Annotator:
 * Pass ANY real PNG/JPG (`imageSrc`) or video (`videoSrc`) plus normalized highlight boxes (`regions`).
 * Automatically computes the complete Arrow -> I-Beam drag -> Arrow point cursor choreography,
 * paints multiply-blended warm-yellow marker bars directly onto the screenshot, and pops out Chinese callouts!
 */
export const ScreenshotAnnotator: React.FC<{
  localFrame: number;
  imageSrc?: string;
  videoSrc?: string;
  windowTitle?: string;
  regions: ScreenshotHighlightRegion[];
  pointTarget?: {
    xPct: number;
    yPct: number;
    frame?: number;
    auditCard?: {
      headerTitle: string;
      rightTag?: string;
      rows: AuditFieldRow[];
    };
  };
  width?: number | string;
  height?: number;
  tiltDeg?: number;
  children?: React.ReactNode;
}> = ({
  localFrame,
  imageSrc,
  videoSrc,
  windowTitle,
  regions,
  pointTarget,
  width = "100%",
  height = 510,
  tiltDeg = -1.2,
  children,
}) => {
  const { fps } = useVideoConfig();
  const enter = snapPop(fps, localFrame, 4);

  // Auto-build cursor trajectory from regions + optional pointTarget
  const kfs: CursorKeyframe[] = [];
  let cursorClock = 10;
  if (regions.length > 0) {
    const first = regions[0];
    kfs.push({
      frame: Math.max(2, (first.startFrame ?? cursorClock) - 6),
      xPct: Math.max(4, first.xPct - 6),
      yPct: first.yPct + first.hPct / 2,
      mode: "arrow",
    });
  }

  const resolvedRegions = regions.map((r, idx) => {
    const sFrame = r.startFrame ?? 10 + idx * 13;
    const dur = r.durationFrames ?? 11;
    const midY = r.yPct + r.hPct * 0.55;
    const isTextDrag = (r.style ?? "yellow_marker") !== "red_box";
    kfs.push({
      frame: sFrame,
      xPct: r.xPct,
      yPct: midY,
      mode: isTextDrag ? "ibeam" : "arrow",
    });
    kfs.push({
      frame: sFrame + dur,
      xPct: r.xPct + r.wPct,
      yPct: midY,
      mode: isTextDrag ? "ibeam" : "arrow",
    });
    cursorClock = sFrame + dur;
    return { ...r, sFrame, dur };
  });

  const ptFrame = pointTarget?.frame ?? cursorClock + 8;
  if (pointTarget) {
    kfs.push({
      frame: ptFrame,
      xPct: pointTarget.xPct,
      yPct: pointTarget.yPct,
      mode: "arrow",
      click: true,
    });
  }

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        opacity: enter,
        transform: `rotate(${tiltDeg}deg) scale(${(0.94 + enter * 0.06).toFixed(4)})`,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FFFFFF",
          borderRadius: 18,
          overflow: "hidden",
          border: "1.5px solid rgba(20, 23, 26, 0.14)",
          boxShadow: "0 30px 68px rgba(20, 23, 26, 0.16)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {windowTitle && (
          <div
            style={{
              height: 42,
              padding: "0 18px",
              background: "#F8FAFC",
              borderBottom: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexShrink: 0,
            }}
          >
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#EF4444" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#F59E0B" }} />
            <span style={{ width: 11, height: 11, borderRadius: "50%", background: "#10B981" }} />
            <span
              style={{
                marginLeft: 10,
                fontFamily: "Consolas, monospace",
                fontSize: 15,
                fontWeight: 800,
                color: "#475569",
              }}
            >
              {windowTitle}
            </span>
          </div>
        )}

        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          {videoSrc ? (
            <OffthreadVideo
              src={staticFile(videoSrc)}
              muted
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : imageSrc ? (
            <Img
              src={staticFile(imageSrc)}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          ) : (
            children
          )}

          {/* Synchronized Highlight Overlays */}
          {resolvedRegions.map((r, idx) => {
            const prog = interpolate(localFrame, [r.sFrame, r.sFrame + r.dur], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            if (prog <= 0) return null;
            const kind = r.style ?? "yellow_marker";

            return (
              <React.Fragment key={idx}>
                {kind === "yellow_marker" && (
                  <div
                    style={{
                      position: "absolute",
                      left: `${r.xPct}%`,
                      top: `${r.yPct}%`,
                      width: `${(r.wPct * prog).toFixed(2)}%`,
                      height: `${r.hPct}%`,
                      background: "rgba(250, 224, 92, 0.52)",
                      mixBlendMode: "multiply",
                      borderRadius: 4,
                      pointerEvents: "none",
                    }}
                  />
                )}
                {kind === "green_underline" && (
                  <div
                    style={{
                      position: "absolute",
                      left: `${r.xPct}%`,
                      top: `${r.yPct + r.hPct}%`,
                      width: `${(r.wPct * prog).toFixed(2)}%`,
                      height: 4,
                      background: "#108A68",
                      borderRadius: 2,
                      pointerEvents: "none",
                    }}
                  />
                )}
                {kind === "red_box" && (
                  <div
                    style={{
                      position: "absolute",
                      left: `${r.xPct}%`,
                      top: `${r.yPct}%`,
                      width: `${r.wPct}%`,
                      height: `${r.hPct}%`,
                      border: "3px solid #D93829",
                      background: "rgba(217, 56, 41, 0.08)",
                      borderRadius: 8,
                      opacity: prog,
                      pointerEvents: "none",
                    }}
                  />
                )}
                {r.verdictText && (
                  <VerdictStampBadge
                    localFrame={localFrame}
                    triggerFrame={r.sFrame + r.dur}
                    text={r.verdictText}
                    style={{
                      position: "absolute",
                      right: 22,
                      top: `${Math.max(6, r.yPct - 9)}%`,
                    }}
                  />
                )}
              </React.Fragment>
            );
          })}

          <AnimatedCursor localFrame={localFrame} keyframes={kfs} />
        </div>
      </div>

      {pointTarget?.auditCard && (
        <FloatingAuditCard
          localFrame={localFrame}
          triggerFrame={ptFrame}
          headerTitle={pointTarget.auditCard.headerTitle}
          rightTag={pointTarget.auditCard.rightTag}
          rows={pointTarget.auditCard.rows}
          style={{ position: "absolute", right: -22, bottom: -24 }}
        />
      )}
    </div>
  );
};

export interface StackedWindowItem {
  title: string;
  tag?: string;
  dark?: boolean;
  imageSrc?: string;
  videoSrc?: string;
  content?: React.ReactNode;
}

/**
 * Editorial Stacked-Browser Collage (`Origin Card -> Dashed Curve -> Red-Bounded Z-Stack + Slammed Gate Stamp`).
 */
export const StackedScreenshotCollage: React.FC<{
  localFrame: number;
  originCard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    icon?: React.ReactNode;
  };
  zoneLabel: string;
  gateStamp: {
    eyebrow: string;
    label: string;
  };
  backWindow: StackedWindowItem;
  frontWindow: StackedWindowItem;
}> = ({ localFrame, originCard, zoneLabel, gateStamp, backWindow, frontWindow }) => {
  const { fps } = useVideoConfig();
  const leftPop = snapPop(fps, localFrame, 4);
  const backPop = snapPop(fps, localFrame, 10);
  const frontPop = snapPop(fps, localFrame, 16);
  const lineDraw = interpolate(localFrame, [10, 28], [140, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const renderMiniBrowser = (item: StackedWindowItem, height: number) => (
    <div
      style={{
        width: "100%",
        height,
        borderRadius: 16,
        overflow: "hidden",
        background: item.dark ? "#13171F" : "#FFFFFF",
        border: item.dark ? "1.5px solid #2D3748" : "1.5px solid #CBD5E1",
        boxShadow: "0 20px 44px rgba(15, 23, 42, 0.16)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          height: 36,
          padding: "0 14px",
          background: item.dark ? "#1A202C" : "#F8FAFC",
          borderBottom: item.dark ? "1px solid #2D3748" : "1px solid #E2E8F0",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: "Consolas, monospace",
          fontSize: 13,
          fontWeight: 800,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#EF4444" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#F59E0B" }} />
          <span style={{ width: 9, height: 9, borderRadius: "50%", background: "#10B981" }} />
          <span style={{ marginLeft: 8, color: item.dark ? "#CBD5E1" : "#334155" }}>{item.title}</span>
        </div>
        {item.tag && <span style={{ color: "#108A68" }}>{item.tag}</span>}
      </div>
      <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
        {item.videoSrc ? (
          <OffthreadVideo
            src={staticFile(item.videoSrc)}
            muted
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : item.imageSrc ? (
          <Img
            src={staticFile(item.imageSrc)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          item.content
        )}
      </div>
    </div>
  );

  return (
    <div
      style={{
        width: "100%",
        display: "grid",
        gridTemplateColumns: "0.78fr 0.22fr 1.2fr",
        alignItems: "center",
        position: "relative",
      }}
    >
      {/* Left Origin Card */}
      <div
        style={{
          opacity: leftPop,
          transform: `translateX(${((1 - leftPop) * -24).toFixed(1)}px)`,
          background: "#FFFFFF",
          borderRadius: 20,
          border: "1.5px solid rgba(20, 23, 26, 0.12)",
          padding: "36px 34px",
          height: 460,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          alignItems: "center",
          textAlign: "center",
          boxShadow: "0 22px 50px rgba(20, 23, 26, 0.08)",
        }}
      >
        <div
          style={{
            fontFamily: "Consolas, monospace",
            fontSize: 16,
            fontWeight: 900,
            letterSpacing: "0.10em",
            background: "#14171A",
            color: "#FFFFFF",
            padding: "6px 18px",
            borderRadius: 6,
          }}
        >
          {originCard.eyebrow}
        </div>
        {originCard.icon}
        <div>
          <div style={{ fontSize: 30, fontWeight: 900, color: "#14171A" }}>{originCard.title}</div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "#64748B", marginTop: 8 }}>
            {originCard.subtitle}
          </div>
        </div>
      </div>

      {/* Center Curved Dashed Connector */}
      <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
        <svg width="150" height="90" viewBox="0 0 150 90" style={{ overflow: "visible" }}>
          <path
            d="M 6 58 Q 75 8 144 46"
            fill="none"
            stroke="#D93829"
            strokeWidth="3.5"
            strokeDasharray="9 8"
            strokeDashoffset={lineDraw}
            strokeLinecap="round"
          />
          <circle cx="144" cy="46" r="6" fill="#D93829" />
        </svg>
      </div>

      {/* Right Red-Bounded Overlapping Browser Stack */}
      <div
        style={{
          position: "relative",
          height: 486,
          border: "2px solid #D93829",
          borderRadius: 20,
          background: "rgba(217, 56, 41, 0.03)",
          padding: 22,
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 14,
            left: 16,
            background: "#D93829",
            color: "#FFFFFF",
            fontFamily: "Consolas, monospace",
            fontSize: 13,
            fontWeight: 900,
            padding: "4px 12px",
            borderRadius: 6,
            zIndex: 30,
          }}
        >
          {zoneLabel}
        </div>

        {/* Back Browser Window */}
        <div
          style={{
            position: "absolute",
            top: 26,
            right: 22,
            width: "84%",
            opacity: backPop,
            transform: `translateY(${((1 - backPop) * 18).toFixed(1)}px)`,
            zIndex: 10,
          }}
        >
          {renderMiniBrowser(backWindow, 230)}
        </div>

        {/* Front Overlapping Browser Window */}
        <div
          style={{
            position: "absolute",
            bottom: 20,
            left: 22,
            width: "88%",
            opacity: frontPop,
            transform: `translateY(${((1 - frontPop) * 24).toFixed(1)}px)`,
            zIndex: 20,
          }}
        >
          {renderMiniBrowser(frontWindow, 236)}
        </div>

        {/* Slammed Angled Gate Stamp across Overlap Seam */}
        <div style={{ position: "absolute", left: "18%", top: "39%", zIndex: 35 }}>
          <VerdictStampBadge
            localFrame={localFrame}
            triggerFrame={24}
            text={`${gateStamp.eyebrow} · ${gateStamp.label}`}
          />
        </div>
      </div>
    </div>
  );
};

/**
 * Tilted Social / Official Quote Cutout Card with Dark Audio-Waveform Alert Header
 * and Full-Width Warm-Yellow Highlighted Chinese Takeaway Strip.
 */
export const SocialQuoteCutout: React.FC<{
  localFrame: number;
  alertHeader: string;
  speakerBadge: string;
  authorName: string;
  authorHandle: string;
  avatarText?: string;
  translatedQuote: string;
  footnote?: string;
}> = ({
  localFrame,
  alertHeader,
  speakerBadge,
  authorName,
  authorHandle,
  avatarText = "OS",
  translatedQuote,
  footnote,
}) => {
  const { fps } = useVideoConfig();
  const pop = snapPop(fps, localFrame, 4);
  const hlWidth = interpolate(localFrame, [16, 36], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Deterministic static/settled waveform envelope (animates during entrance f=0..38, locks cleanly after)
  const settle = interpolate(localFrame, [6, 36], [0.35, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const bars = [14, 24, 34, 20, 40, 28, 18, 36, 44, 26, 16, 32, 38, 22, 15, 29, 42, 24, 18, 30];

  return (
    <div
      style={{
        opacity: pop,
        transform: `rotate(-1.3deg) scale(${(0.94 + pop * 0.06).toFixed(4)})`,
        width: 1080,
        borderRadius: 22,
        overflow: "hidden",
        background: "#FFFFFF",
        border: "1.5px solid rgba(20, 23, 26, 0.14)",
        boxShadow: "0 30px 70px rgba(20, 23, 26, 0.14)",
      }}
    >
      {/* Top Dark Waveform Alert Strip */}
      <div
        style={{
          background: "#0F1317",
          padding: "18px 32px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <span
            style={{
              fontFamily: "Consolas, monospace",
              fontSize: 16,
              fontWeight: 900,
              color: "#EF4444",
              letterSpacing: "0.08em",
            }}
          >
            ● {alertHeader}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 4, height: 40 }}>
            {bars.map((h, i) => (
              <span
                key={i}
                style={{
                  width: 4,
                  height: Math.round(h * settle),
                  borderRadius: 2,
                  background: i % 4 === 0 ? "#EF4444" : "#E2E8F0",
                }}
              />
            ))}
          </div>
        </div>

        <span
          style={{
            background: "#F7D74C",
            color: "#14171A",
            fontSize: 16,
            fontWeight: 900,
            padding: "6px 16px",
            borderRadius: 999,
          }}
        >
          {speakerBadge}
        </span>
      </div>

      {/* Quote Body */}
      <div style={{ padding: "34px 44px 38px 44px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: "50%",
              background: "linear-gradient(135deg, #108A68, #0D1114)",
              color: "#FFFFFF",
              fontSize: 22,
              fontWeight: 900,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {avatarText}
          </div>
          <div>
            <div style={{ fontSize: 24, fontWeight: 900, color: "#14171A" }}>{authorName}</div>
            <div style={{ fontFamily: "Consolas, monospace", fontSize: 17, color: "#64748B", fontWeight: 700 }}>
              {authorHandle}
            </div>
          </div>
        </div>

        {/* Highlighted Chinese Core Takeaway */}
        <div style={{ position: "relative", display: "inline-block" }}>
          <div
            style={{
              position: "absolute",
              left: -8,
              top: 4,
              bottom: 2,
              width: `calc(${hlWidth.toFixed(1)}% + 16px)`,
              background: "linear-gradient(90deg, #FCE883 0%, #F7D74C 100%)",
              borderRadius: 8,
              zIndex: 0,
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 1,
              fontSize: 38,
              fontWeight: 900,
              color: "#14171A",
              lineHeight: 1.35,
            }}
          >
            “{translatedQuote}”
          </div>
        </div>

        {footnote && (
          <div style={{ fontSize: 20, fontWeight: 700, color: "#64748B", marginTop: 20 }}>{footnote}</div>
        )}
      </div>
    </div>
  );
};

/**
 * Matte Obsidian Cyber-Editorial Dual-Pane Console (`#0D1113`):
 * Pairs a framed dark repository/code screenshot on the left with a vector octagonal
 * P2P/Architecture node-topology graph + cursor-hovered action button on the right.
 */
export const DualConsoleSplitBoard: React.FC<{
  localFrame: number;
  eyebrow: string;
  headline: string;
  rightBadge: string;
  repoUrl: string;
  repoVersion?: string;
  repoCaption: string;
  imageSrc?: string;
  videoSrc?: string;
  repoFallback?: React.ReactNode;
  topologyTitle?: string;
  actionButtonLabel: string;
  telemetryLeft: string;
  telemetryRight: string;
}> = ({
  localFrame,
  eyebrow,
  headline,
  rightBadge,
  repoUrl,
  repoVersion = "v1.0.0",
  repoCaption,
  imageSrc,
  videoSrc,
  repoFallback,
  topologyTitle = "TOPOLOGY MODE",
  actionButtonLabel,
  telemetryLeft,
  telemetryRight,
}) => {
  const { fps } = useVideoConfig();
  const enter = snapPop(fps, localFrame, 2);
  const netProgress = interpolate(localFrame, [10, 38], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // 8 octagonal nodes around center (230, 170)
  const cx = 230;
  const cy = 170;
  const r = 122;
  const nodes = Array.from({ length: 8 }, (_, i) => {
    const ang = (i * Math.PI * 2) / 8 - Math.PI / 2;
    return {
      id: `N${i + 1}`,
      x: cx + Math.cos(ang) * r,
      y: cy + Math.sin(ang) * r,
    };
  });

  const cursorKfs: CursorKeyframe[] = [
    { frame: 8, xPct: 64, yPct: 48, mode: "arrow" },
    { frame: 30, xPct: 91, yPct: 6.5, mode: "hand", click: true },
  ];

  return (
    <div
      style={{
        opacity: enter,
        width: "100%",
        height: "100%",
        background: "#0D1113",
        borderRadius: 24,
        border: "1.5px solid #232D33",
        padding: "30px 38px",
        color: "#F8FAFC",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "0 28px 68px rgba(0, 0, 0, 0.32)",
        position: "relative",
      }}
    >
      {/* Top Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div
            style={{
              fontFamily: "Consolas, monospace",
              fontSize: 16,
              fontWeight: 900,
              color: "#00E59B",
              letterSpacing: "0.08em",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ fontSize: 38, fontWeight: 900, color: "#FFFFFF", marginTop: 4 }}>{headline}</div>
        </div>

        <div
          style={{
            fontFamily: "Consolas, monospace",
            fontSize: 15,
            fontWeight: 900,
            color: "#00E59B",
            border: "1.5px solid rgba(0, 229, 155, 0.45)",
            background: "rgba(0, 229, 155, 0.10)",
            padding: "6px 16px",
            borderRadius: 8,
          }}
        >
          {rightBadge}
        </div>
      </div>

      {/* Dual Pane Body */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.12fr 0.88fr",
          gap: 24,
          flex: 1,
          marginTop: 20,
          position: "relative",
        }}
      >
        {/* Left Pane: Framed Repo / Console Screenshot */}
        <div
          style={{
            background: "#12171B",
            border: "1px solid #263138",
            borderRadius: 16,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              height: 40,
              padding: "0 16px",
              background: "#161D22",
              borderBottom: "1px solid #263138",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: "Consolas, monospace",
              fontSize: 14,
              fontWeight: 800,
            }}
          >
            <span style={{ color: "#CBD5E1" }}>● {repoUrl}</span>
            <span style={{ color: "#00E59B" }}>{repoVersion}</span>
          </div>

          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            {videoSrc ? (
              <OffthreadVideo
                src={staticFile(videoSrc)}
                muted
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : imageSrc ? (
              <Img
                src={staticFile(imageSrc)}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            ) : (
              repoFallback
            )}
          </div>

          <div
            style={{
              height: 42,
              padding: "0 18px",
              background: "#141A1F",
              borderTop: "1px solid #263138",
              display: "flex",
              alignItems: "center",
              fontSize: 18,
              fontWeight: 900,
              color: "#E2E8F0",
            }}
          >
            {repoCaption}
          </div>
        </div>

        {/* Right Pane: Interactive Node Topology Widget */}
        <div
          style={{
            background: "#12171B",
            border: "1px solid #263138",
            borderRadius: 16,
            padding: "16px 20px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            position: "relative",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span
              style={{
                fontFamily: "Consolas, monospace",
                fontSize: 14,
                fontWeight: 800,
                color: "#94A3B8",
              }}
            >
              {topologyTitle}
            </span>
            <span
              style={{
                background: "#00E59B",
                color: "#091310",
                fontFamily: "Consolas, monospace",
                fontSize: 14,
                fontWeight: 900,
                padding: "6px 14px",
                borderRadius: 8,
                boxShadow: "0 0 18px rgba(0, 229, 155, 0.35)",
              }}
            >
              {actionButtonLabel}
            </span>
          </div>

          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="460" height="340" viewBox="0 0 460 340">
              {/* Outer ring & cross-chord mesh */}
              {nodes.map((n, i) => {
                const next = nodes[(i + 1) % nodes.length];
                const across = nodes[(i + 3) % nodes.length];
                return (
                  <g key={n.id} opacity={netProgress}>
                    <line
                      x1={n.x}
                      y1={n.y}
                      x2={next.x}
                      y2={next.y}
                      stroke="#00E59B"
                      strokeOpacity="0.45"
                      strokeWidth="2"
                    />
                    <line
                      x1={n.x}
                      y1={n.y}
                      x2={across.x}
                      y2={across.y}
                      stroke="#00E59B"
                      strokeOpacity="0.18"
                      strokeWidth="1.5"
                      strokeDasharray="4 4"
                    />
                  </g>
                );
              })}

              {/* Center core */}
              <rect
                x={cx - 46}
                y={cy - 22}
                width="92"
                height="44"
                rx="8"
                fill="#162126"
                stroke="#EF4444"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y={cy + 5}
                textAnchor="middle"
                fill="#94A3B8"
                fontFamily="Consolas, monospace"
                fontSize="12"
                fontWeight="800"
              >
                MESH CORE
              </text>

              {nodes.map((n, i) => {
                const p = snapPop(fps, localFrame, 8 + i * 2);
                return (
                  <g key={`dot_${n.id}`} opacity={p}>
                    <circle cx={n.x} cy={n.y} r="16" fill="#0D1715" stroke="#00E59B" strokeWidth="2.2" />
                    <text
                      x={n.x}
                      y={n.y + 4}
                      textAnchor="middle"
                      fill="#00E59B"
                      fontFamily="Consolas, monospace"
                      fontSize="11"
                      fontWeight="900"
                    >
                      {n.id}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              borderTop: "1px solid #1E282E",
              paddingTop: 10,
              fontFamily: "Consolas, monospace",
              fontSize: 13,
              fontWeight: 800,
            }}
          >
            <span style={{ color: "#94A3B8" }}>{telemetryLeft}</span>
            <span style={{ color: "#00E59B" }}>{telemetryRight}</span>
          </div>
        </div>

        <AnimatedCursor localFrame={localFrame} keyframes={cursorKfs} scale={1.3} />
      </div>
    </div>
  );
};
