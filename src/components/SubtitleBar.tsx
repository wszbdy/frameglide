import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { TimedCaption } from "../types";

const FONT_STACK =
  '"Microsoft YaHei", "PingFang SC", "Inter", "SF Pro Display", sans-serif';

interface SubtitleBarProps {
  captions: TimedCaption[];
  theme: "dark" | "light";
  pillBg?: string;
  pillBorder?: string;
  textColor?: string;
  highlightColor?: string;
}

function renderRichText(
  text: string,
  isLight: boolean,
  customHighlight?: string
): React.ReactNode[] {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      const inner = part.slice(2, -2);
      return (
        <span
          key={idx}
          style={{
            color: customHighlight ?? (isLight ? "#0284C7" : "#38BDF8"),
            fontWeight: 900,
          }}
        >
          {inner}
        </span>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

export const SubtitleBar: React.FC<SubtitleBarProps> = ({
  captions,
  theme,
  pillBg,
  pillBorder,
  textColor,
  highlightColor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activeIndex = captions.findIndex(
    (c) => currentMs >= c.startMs && currentMs < c.endMs
  );
  if (activeIndex === -1) return null;

  const active = captions[activeIndex];
  const localFrame = Math.max(0, frame - Math.round((active.startMs / 1000) * fps));

  const pop = spring({
    fps,
    frame: localFrame,
    config: { damping: 18, stiffness: 300, mass: 0.55 },
  });

  const isLight = theme === "light";

  return (
    <div
      style={{
        position: "absolute",
        left: 120,
        right: 120,
        bottom: 62,
        display: "flex",
        justifyContent: "center",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          transform: `translateY(${(1 - pop) * 14}px) scale(${0.97 + pop * 0.03})`,
          opacity: Math.min(1, pop * 1.4),
          background:
            pillBg ??
            (isLight ? "rgba(255, 255, 255, 0.88)" : "rgba(6, 11, 24, 0.78)"),
          border:
            pillBorder ??
            (isLight
              ? "1.5px solid rgba(15, 23, 42, 0.12)"
              : "1.5px solid rgba(56, 189, 248, 0.32)"),
          borderRadius: 999,
          padding: "14px 38px",
          boxShadow: isLight
            ? "0 12px 32px rgba(15, 23, 42, 0.14)"
            : "0 14px 38px rgba(0, 0, 0, 0.55)",
          backdropFilter: "blur(12px)",
        }}
      >
        <div
          style={{
            fontFamily: FONT_STACK,
            fontSize: 38,
            fontWeight: 800,
            color: textColor ?? (isLight ? "#0F172A" : "#F8FAFC"),
            letterSpacing: "0.02em",
            lineHeight: 1.3,
            whiteSpace: "nowrap",
          }}
        >
          {renderRichText(active.text, isLight, highlightColor)}
        </div>
      </div>
    </div>
  );
};
