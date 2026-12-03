import React from "react";
import { Img, staticFile } from "remotion";

interface BrandCornerProps {
  isLight: boolean;
  seriesName: string;
  episodeNumber: string;
  accentColor?: string;
  subTag?: string;
  avatarAsset?: string;
}

export const BrandCorner: React.FC<BrandCornerProps> = ({
  isLight,
  seriesName,
  episodeNumber,
  accentColor,
  subTag,
  avatarAsset,
}) => {
  const accent = accentColor ?? (isLight ? "#533AFD" : "#38BDF8");
  const initials = (seriesName || "FG").slice(0, 2).toUpperCase();

  return (
    <div
      style={{
        position: "absolute",
        top: 34,
        right: 48,
        zIndex: 70,
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "8px 20px 8px 10px",
        borderRadius: 999,
        background: isLight ? "rgba(255,255,255,0.9)" : "rgba(8, 14, 28, 0.78)",
        border: isLight
          ? "1.5px solid rgba(20, 20, 19, 0.12)"
          : "1.5px solid rgba(56, 189, 248, 0.35)",
        boxShadow: isLight
          ? "0 8px 24px rgba(20,20,19,0.08)"
          : "0 10px 30px rgba(0,0,0,0.45)",
        backdropFilter: "blur(10px)",
        fontFamily: '"Microsoft YaHei", "PingFang SC", Inter, sans-serif',
      }}
    >
      <div
        style={{
          width: 44,
          height: 44,
          borderRadius: "50%",
          overflow: "hidden",
          border: `2px solid ${accent}`,
          background: accent,
          color: "#FFFFFF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "Consolas, Inter, sans-serif",
          fontSize: 16,
          fontWeight: 900,
        }}
      >
        {avatarAsset ? (
          <Img
            src={staticFile(avatarAsset)}
            style={{ width: "100%", height: "100%", objectFit: "cover" }}
          />
        ) : (
          initials
        )}
      </div>
      <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.15 }}>
        <span
          style={{
            fontSize: 20,
            fontWeight: 900,
            color: isLight ? "#141413" : "#F8FAFC",
            letterSpacing: "0.04em",
          }}
        >
          {seriesName}
        </span>
        <span
          style={{
            fontSize: 13,
            fontWeight: 800,
            color: accent,
            fontFamily: "Consolas, monospace",
          }}
        >
          {episodeNumber} · {subTag ?? "FRAMEGLIDE"}
        </span>
      </div>
    </div>
  );
};
