import React from "react";
import { Img, OffthreadVideo, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { snapPop } from "./moves";

/**
 * FrameGlide v2.5 — Keynote Footage & Device Container Primitives (MIT License).
 *
 * Wraps screen recordings (.mp4/.webm), live-action camera clips, or UI screenshots inside
 * launch-film containers:
 * 1. <ZoomSpotlight>        — Smooth timed zoom-in pan magnifier onto small terminal/UI regions
 * 2. <FloatingCalloutPills> — Edge-anchored colored dot callout badges
 * 3. <MacWindowMockup>      — Desktop / IDE / Browser / Live-camera floating window with 2.5D tilt
 * 4. <PhoneMockupFrame>     — Punch-hole mobile bezel mockup for app recordings or hands-on clips
 * 5. <DeviceCarouselTrack>  — 3-up / 5-up horizontal conveyor track with center active scale-up
 * 6. <DiagonalSplitStage>   — Diagonal Light/AMOLED split-screen with cross-boundary inverted headline
 */

export type CalloutAnchor =
  | "top-left"
  | "top-right"
  | "mid-left"
  | "mid-right"
  | "bottom-left"
  | "bottom-right";

export interface CalloutPillSpec {
  label: string;
  dotColor?: string;
  anchor: CalloutAnchor;
  delayFrames?: number;
}

export interface ZoomFocusSpec {
  /** Target focal point X in percentage (0..100) of the media frame. */
  xPct: number;
  /** Target focal point Y in percentage (0..100) of the media frame. */
  yPct: number;
  /** Peak zoom multiplier (e.g. 1.85). */
  scale: number;
  /** Beat-local frame when zoom-in starts. */
  inFrame: number;
  /** Frames to stay zoomed in before pulling back (omit or 0 to stay zoomed until end of beat). */
  holdFrames?: number;
  /** Transition ramp duration in frames (default 18). */
  rampFrames?: number;
}

const ANCHOR_POS: Record<CalloutAnchor, React.CSSProperties> = {
  "top-left": { top: -20, left: -28 },
  "top-right": { top: -20, right: -28 },
  "mid-left": { top: "44%", left: -38 },
  "mid-right": { top: "44%", right: -38 },
  "bottom-left": { bottom: -20, left: -24 },
  "bottom-right": { bottom: -20, right: -24 },
};

export const FloatingCalloutPills: React.FC<{
  pills?: CalloutPillSpec[];
  localFrame: number;
  darkSurface?: boolean;
}> = ({ pills, localFrame, darkSurface = false }) => {
  const { fps } = useVideoConfig();
  if (!pills || pills.length === 0) return null;

  return (
    <>
      {pills.map((pill, idx) => {
        const p = snapPop(fps, localFrame, pill.delayFrames ?? 14 + idx * 6);
        const dot = pill.dotColor ?? "#1A73E8";
        return (
          <div
            key={`${pill.anchor}_${idx}`}
            style={{
              position: "absolute",
              ...ANCHOR_POS[pill.anchor],
              zIndex: 25,
              opacity: p,
              transform: `scale(${(0.84 + p * 0.16).toFixed(4)}) translateY(${((1 - p) * 12).toFixed(1)}px)`,
              background: darkSurface ? "rgba(15, 23, 42, 0.94)" : "rgba(255, 255, 255, 0.96)",
              color: darkSurface ? "#F8FAFC" : "#0F172A",
              border: `1.5px solid ${dot}55`,
              borderRadius: 999,
              padding: "10px 20px",
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              fontSize: 19,
              fontWeight: 900,
              whiteSpace: "nowrap",
              boxShadow: darkSurface
                ? "0 16px 36px rgba(0, 0, 0, 0.45)"
                : "0 14px 32px rgba(15, 23, 42, 0.12)",
            }}
          >
            <span
              style={{
                width: 11,
                height: 11,
                borderRadius: "50%",
                background: dot,
                boxShadow: `0 0 10px ${dot}88`,
                flexShrink: 0,
              }}
            />
            <span>{pill.label}</span>
          </div>
        );
      })}
    </>
  );
};

/**
 * Smoothly magnifies a target region of a screen recording or image so small CLI/UI text reads crisply.
 */
export const ZoomSpotlight: React.FC<{
  localFrame: number;
  focus?: ZoomFocusSpec;
  children: React.ReactNode;
}> = ({ localFrame, focus, children }) => {
  if (!focus) {
    return <div style={{ width: "100%", height: "100%", position: "relative" }}>{children}</div>;
  }

  const ramp = Math.max(6, focus.rampFrames ?? 18);
  const inProgress = interpolate(localFrame, [focus.inFrame, focus.inFrame + ramp], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  let outProgress = 0;
  if (focus.holdFrames && focus.holdFrames > 0) {
    const outStart = focus.inFrame + ramp + focus.holdFrames;
    outProgress = interpolate(localFrame, [outStart, outStart + ramp], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }

  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const activeAmt = Math.max(0, ease(inProgress) - ease(outProgress));
  const scale = 1 + (focus.scale - 1) * activeAmt;
  const txPct = (50 - focus.xPct) * activeAmt * (1 - 1 / Math.max(1, scale));
  const tyPct = (50 - focus.yPct) * activeAmt * (1 - 1 / Math.max(1, scale));

  return (
    <div style={{ width: "100%", height: "100%", overflow: "hidden", position: "relative" }}>
      <div
        style={{
          width: "100%",
          height: "100%",
          transformOrigin: `${focus.xPct}% ${focus.yPct}%`,
          transform: `translate3d(${txPct.toFixed(2)}%, ${tyPct.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

interface MediaViewportProps {
  /** Public asset path (e.g. "episode/clips/demo.mp4") resolved via staticFile(). */
  videoSrc?: string;
  /** Optional static screenshot path (e.g. "episode/clips/screen.png"). */
  imageSrc?: string;
  /** Trim start in frames for video clip (default 0). */
  trimStartFrames?: number;
  /** Mute clip audio so voiceover stays clean (default true; set false to mix live camera audio). */
  muted?: boolean;
  /** Playback rate for screen recordings (default 1.0). */
  playbackRate?: number;
  objectFit?: "cover" | "contain";
  children?: React.ReactNode;
}

const MediaSurface: React.FC<MediaViewportProps> = ({
  videoSrc,
  imageSrc,
  trimStartFrames = 0,
  muted = true,
  playbackRate = 1,
  objectFit = "cover",
  children,
}) => {
  if (videoSrc) {
    return (
      <OffthreadVideo
        src={staticFile(videoSrc)}
        startFrom={trimStartFrames}
        muted={muted}
        volume={muted ? 0 : 0.85}
        playbackRate={playbackRate}
        style={{ width: "100%", height: "100%", objectFit, display: "block" }}
      />
    );
  }
  if (imageSrc) {
    return (
      <Img
        src={staticFile(imageSrc)}
        style={{ width: "100%", height: "100%", objectFit, display: "block" }}
      />
    );
  }
  return <>{children}</>;
};

export interface MacWindowMockupProps extends MediaViewportProps {
  localFrame: number;
  title?: string;
  badgeText?: string;
  badgeColor?: string;
  width?: number | string;
  height?: number | string;
  darkChrome?: boolean;
  /** Subtle 2.5D perspective tilt in degrees, e.g. { rotateY: -6, rotateX: 3 }. */
  tilt?: { rotateX?: number; rotateY?: number };
  focus?: ZoomFocusSpec;
  callouts?: CalloutPillSpec[];
}

export const MacWindowMockup: React.FC<MacWindowMockupProps> = ({
  localFrame,
  title = "Terminal — Live Session",
  badgeText = "LIVE DEMO",
  badgeColor = "#10B981",
  width = "100%",
  height = 460,
  darkChrome = true,
  tilt,
  focus,
  callouts,
  ...mediaProps
}) => {
  const { fps } = useVideoConfig();
  const enter = snapPop(fps, localFrame, 6);
  const rx = tilt?.rotateX ?? 0;
  const ry = tilt?.rotateY ?? 0;
  const perspectiveTransform =
    rx !== 0 || ry !== 0
      ? `perspective(1400px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${(0.94 + enter * 0.06).toFixed(4)})`
      : `scale(${(0.95 + enter * 0.05).toFixed(4)})`;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        opacity: enter,
        transform: perspectiveTransform,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 24,
          overflow: "hidden",
          background: darkChrome ? "#0B1120" : "#FFFFFF",
          border: darkChrome ? "2px solid rgba(148, 163, 184, 0.24)" : "2px solid rgba(15, 23, 42, 0.12)",
          boxShadow: "0 28px 68px rgba(15, 23, 42, 0.20), 0 8px 20px rgba(15, 23, 42, 0.08)",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            height: 48,
            padding: "0 20px",
            background: darkChrome ? "#111827" : "#F8FAFC",
            borderBottom: darkChrome ? "1px solid #1E293B" : "1px solid #E2E8F0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#EF4444" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#F59E0B" }} />
            <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#10B981" }} />
            <span
              style={{
                fontFamily: "Consolas, monospace",
                fontSize: 16,
                fontWeight: 800,
                color: darkChrome ? "#94A3B8" : "#475569",
                marginLeft: 10,
              }}
            >
              {title}
            </span>
          </div>

          {badgeText && (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 7,
                background: `${badgeColor}20`,
                color: badgeColor,
                border: `1px solid ${badgeColor}55`,
                borderRadius: 999,
                padding: "3px 12px",
                fontFamily: "Consolas, monospace",
                fontSize: 13,
                fontWeight: 900,
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: badgeColor }} />
              {badgeText}
            </div>
          )}
        </div>

        <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          <ZoomSpotlight localFrame={localFrame} focus={focus}>
            <MediaSurface {...mediaProps} />
          </ZoomSpotlight>
        </div>
      </div>

      <FloatingCalloutPills pills={callouts} localFrame={localFrame} />
    </div>
  );
};

export interface PhoneMockupFrameProps extends MediaViewportProps {
  localFrame: number;
  width?: number;
  height?: number;
  darkBezel?: boolean;
  tiltDeg?: number;
  focus?: ZoomFocusSpec;
  callouts?: CalloutPillSpec[];
}

export const PhoneMockupFrame: React.FC<PhoneMockupFrameProps> = ({
  localFrame,
  width = 286,
  height = 576,
  darkBezel = true,
  tiltDeg = 0,
  focus,
  callouts,
  ...mediaProps
}) => {
  const { fps } = useVideoConfig();
  const enter = snapPop(fps, localFrame, 6);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        opacity: enter,
        transform: `rotate(${tiltDeg}deg) scale(${(0.92 + enter * 0.08).toFixed(4)})`,
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 44,
          padding: 11,
          background: darkBezel
            ? "linear-gradient(145deg, #27272A 0%, #09090B 100%)"
            : "linear-gradient(145deg, #E2E8F0 0%, #CBD5E1 100%)",
          boxShadow: "0 30px 65px rgba(15, 23, 42, 0.24), 0 6px 18px rgba(15, 23, 42, 0.10)",
          position: "relative",
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 34,
            overflow: "hidden",
            background: darkBezel ? "#09090B" : "#FFFFFF",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 12,
              left: "50%",
              transform: "translateX(-50%)",
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: "#000000",
              border: "1.5px solid rgba(255,255,255,0.16)",
              zIndex: 15,
            }}
          />
          <ZoomSpotlight localFrame={localFrame} focus={focus}>
            <MediaSurface {...mediaProps} />
          </ZoomSpotlight>
        </div>
      </div>

      <FloatingCalloutPills pills={callouts} localFrame={localFrame} />
    </div>
  );
};

export interface CarouselCardItem {
  id: string;
  titleCn: string;
  subtitleEn: string;
  accentColor?: string;
  videoSrc?: string;
  imageSrc?: string;
  content?: React.ReactNode;
}

export const DeviceCarouselTrack: React.FC<{
  localFrame: number;
  items: CarouselCardItem[];
  activeIndex?: number;
  mode?: "phone" | "card";
}> = ({ localFrame, items, activeIndex, mode = "phone" }) => {
  const { fps } = useVideoConfig();
  const centerIdx = activeIndex ?? Math.floor(items.length / 2);
  const activeItem = items[centerIdx] ?? items[0];

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 22 }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 32,
          width: "100%",
        }}
      >
        {items.map((item, idx) => {
          const isCenter = idx === centerIdx;
          const p = spring({
            fps,
            frame: Math.max(0, localFrame - 6 - idx * 4),
            config: { damping: 16, stiffness: 175, mass: 0.85 },
          });
          const targetScale = isCenter ? 1.06 : 0.88;
          const accent = item.accentColor ?? "#1A73E8";

          return (
            <div
              key={item.id}
              style={{
                opacity: p * (isCenter ? 1 : 0.78),
                transform: `translateY(${((1 - p) * 32 + (isCenter ? -6 : 10)).toFixed(1)}px) scale(${(
                  targetScale *
                  (0.9 + p * 0.1)
                ).toFixed(4)})`,
                filter: isCenter ? "none" : "saturate(0.85)",
              }}
            >
              {mode === "phone" ? (
                <PhoneMockupFrame
                  localFrame={localFrame}
                  width={250}
                  height={468}
                  videoSrc={item.videoSrc}
                  imageSrc={item.imageSrc}
                >
                  {item.content}
                </PhoneMockupFrame>
              ) : (
                <MacWindowMockup
                  localFrame={localFrame}
                  width={500}
                  height={330}
                  title={item.titleCn}
                  badgeText={isCenter ? "ACTIVE" : "CLIP"}
                  badgeColor={accent}
                  videoSrc={item.videoSrc}
                  imageSrc={item.imageSrc}
                >
                  {item.content}
                </MacWindowMockup>
              )}
            </div>
          );
        })}
      </div>

      {activeItem && (
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: "#0F172A" }}>{activeItem.titleCn}</div>
          <div
            style={{
              fontFamily: "Consolas, monospace",
              fontSize: 15,
              fontWeight: 800,
              letterSpacing: "0.14em",
              color: activeItem.accentColor ?? "#475569",
              marginTop: 4,
            }}
          >
            {activeItem.subtitleEn}
          </div>
        </div>
      )}
    </div>
  );
};

export const DiagonalSplitStage: React.FC<{
  localFrame: number;
  headlineTop: string;
  headlineBottom: string;
  subline: string;
  lightBg?: string;
  darkBg?: string;
  leftContent: React.ReactNode;
  rightContent: React.ReactNode;
}> = ({
  localFrame,
  headlineTop,
  headlineBottom,
  subline,
  lightBg = "#F8F7F2",
  darkBg = "#07090E",
  leftContent,
  rightContent,
}) => {
  const { fps } = useVideoConfig();
  const wipe = spring({
    fps,
    frame: Math.max(0, localFrame - 2),
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });
  const topCut = 56 + (1 - wipe) * 10;
  const botCut = 40 + (1 - wipe) * 10;

  const lightClip = `polygon(0% 0%, ${topCut.toFixed(2)}% 0%, ${botCut.toFixed(2)}% 100%, 0% 100%)`;
  const darkClip = `polygon(${topCut.toFixed(2)}% 0%, 100% 0%, 100% 100%, ${botCut.toFixed(2)}% 100%)`;

  const renderCenterTypography = (inkColor: string, mutedColor: string) => (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        pointerEvents: "none",
        paddingBottom: 60,
        zIndex: 20,
      }}
    >
      <div
        style={{
          fontSize: 74,
          fontWeight: 900,
          lineHeight: 1.14,
          letterSpacing: "-0.02em",
          color: inkColor,
          whiteSpace: "nowrap",
        }}
      >
        <div>{headlineTop}</div>
        <div>{headlineBottom}</div>
      </div>
      <div
        style={{
          fontSize: 25,
          fontWeight: 800,
          color: mutedColor,
          marginTop: 18,
          letterSpacing: "0.04em",
        }}
      >
        {subline}
      </div>
    </div>
  );

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: lightBg,
          clipPath: lightClip,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 110,
            top: 84,
            bottom: 156,
            width: 520,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {leftContent}
        </div>
        {renderCenterTypography("#0D0D0D", "#52525B")}
      </div>

      <div
        style={{
          position: "absolute",
          inset: 0,
          background: darkBg,
          clipPath: darkClip,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 110,
            top: 84,
            bottom: 156,
            width: 520,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {rightContent}
        </div>
        {renderCenterTypography("#FFFFFF", "#A1A1AA")}
      </div>
    </div>
  );
};
