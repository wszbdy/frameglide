import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BrandCorner } from "../components/BrandCorner";
import { SubtitleBar } from "../components/SubtitleBar";
import { LightThemeSpec } from "../themes/lightThemes";
import { TimedCaption } from "../types";
import {
  BeatCameraPose,
  CameraBeatTiming,
  evaluateCamera,
  generateSpatialLayout,
} from "./camera";

export interface OneTakeBeatConfig {
  id: string;
  startFrame: number;
  durationInFrames: number;
  audioDelayFrames?: number;
  audioFile?: string;
  timedCaptions: TimedCaption[];
  pose?: BeatCameraPose;
  hideCornerBadge?: boolean;
  render: (beatLocalFrame: number, isActive: boolean) => React.ReactNode;
}

interface OneTakeStageProps {
  palette: LightThemeSpec;
  seriesName: string;
  episodeNumber: string;
  beats: OneTakeBeatConfig[];
  worldTexture?: "grid" | "dots" | "none";
  carryColor?: string;
  avatarAsset?: string;
}

const CarryRailsLayer: React.FC<{
  beats: CameraBeatTiming[];
  width: number;
  height: number;
  primaryColor: string;
  secondaryColor: string;
  transitionIndex: number;
  transitionProgress: number;
}> = ({
  beats,
  width,
  height,
  primaryColor,
  secondaryColor,
  transitionIndex,
  transitionProgress,
}) => {
  if (beats.length < 2) return null;

  const xs = beats.map((b) => b.pose.x);
  const ys = beats.map((b) => b.pose.y);
  const minX = Math.min(...xs) - 400;
  const minY = Math.min(...ys) - 400;
  const maxX = Math.max(...xs) + width + 400;
  const maxY = Math.max(...ys) + height + 400;
  const svgW = maxX - minX;
  const svgH = maxY - minY;

  return (
    <svg
      width={svgW}
      height={svgH}
      style={{
        position: "absolute",
        left: minX,
        top: minY,
        pointerEvents: "none",
        overflow: "visible",
      }}
    >
      {beats.slice(0, -1).map((fromBeat, i) => {
        const toBeat = beats[i + 1];
        const x1 = fromBeat.pose.x + width / 2 - minX;
        const y1 = fromBeat.pose.y + height / 2 - minY;
        const x2 = toBeat.pose.x + width / 2 - minX;
        const y2 = toBeat.pose.y + height / 2 - minY;

        const isActiveRail = transitionIndex === i;
        const u = isActiveRail ? transitionProgress : 0;
        const orbX = x1 + (x2 - x1) * u;
        const orbY = y1 + (y2 - y1) * u;
        const accent = i % 2 === 0 ? primaryColor : secondaryColor;

        return (
          <g key={i}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={accent}
              strokeOpacity={isActiveRail ? 0.30 : 0.06}
              strokeWidth={6}
              strokeDasharray="16 14"
              strokeLinecap="round"
            />
            {isActiveRail && (
              <>
                <line
                  x1={x1}
                  y1={y1}
                  x2={orbX}
                  y2={orbY}
                  stroke={accent}
                  strokeOpacity={0.85}
                  strokeWidth={10}
                  strokeLinecap="round"
                />
                <circle cx={orbX} cy={orbY} r={28} fill={accent} fillOpacity={0.22} />
                <circle cx={orbX} cy={orbY} r={14} fill={accent} />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export const OneTakeStage: React.FC<OneTakeStageProps> = ({
  palette,
  seriesName,
  episodeNumber,
  beats,
  worldTexture = "grid",
  carryColor,
  avatarAsset,
}) => {
  const frame = useCurrentFrame();
  const { width, height, durationInFrames } = useVideoConfig();

  const autoPoses = generateSpatialLayout(beats.length, width, height);
  const cameraBeats: CameraBeatTiming[] = beats.map((b, i) => ({
    startFrame: b.startFrame,
    durationInFrames: b.durationInFrames,
    pose: b.pose ?? autoPoses[i],
  }));

  const cam = evaluateCamera(frame, cameraBeats);
  const activeBeat = beats[cam.activeBeatIndex] ?? beats[0];
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));

  const worldCenterX = cam.x + width / 2;
  const worldCenterY = cam.y + height / 2;
  const worldTransform = [
    `translate3d(${(width / 2).toFixed(2)}px, ${(height / 2).toFixed(2)}px, 0)`,
    `scale(${cam.zoom.toFixed(5)})`,
    `rotate(${cam.rotateDeg.toFixed(3)}deg)`,
    `translate3d(${(-worldCenterX).toFixed(2)}px, ${(-worldCenterY).toFixed(2)}px, 0)`,
  ].join(" ");

  const textureStyle: React.CSSProperties =
    worldTexture === "grid"
      ? {
          backgroundImage:
            "linear-gradient(rgba(20,20,19,0.036) 1px, transparent 1px), linear-gradient(90deg, rgba(20,20,19,0.036) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }
      : worldTexture === "dots"
      ? {
          backgroundImage: "radial-gradient(rgba(20,20,19,0.09) 1.5px, transparent 1.5px)",
          backgroundSize: "34px 34px",
        }
      : {};

  const xs = cameraBeats.map((b) => b.pose.x);
  const ys = cameraBeats.map((b) => b.pose.y);
  const pad = 1600;
  const bgLeft = Math.min(...xs) - pad;
  const bgTop = Math.min(...ys) - pad;
  const bgWidth = Math.max(...xs) - Math.min(...xs) + width + pad * 2;
  const bgHeight = Math.max(...ys) - Math.min(...ys) + height + pad * 2;

  return (
    <AbsoluteFill style={{ background: palette.bgHook, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          filter: cam.blurPx > 0 ? `blur(${cam.blurPx}px)` : "none",
          willChange: "transform, filter",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            transformOrigin: "0 0",
            transform: worldTransform,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: bgLeft,
              top: bgTop,
              width: bgWidth,
              height: bgHeight,
              background: palette.bgHook,
              ...textureStyle,
            }}
          />

          <CarryRailsLayer
            beats={cameraBeats}
            width={width}
            height={height}
            primaryColor={carryColor ?? palette.primary}
            secondaryColor={palette.secondary}
            transitionIndex={cam.transitionIndex}
            transitionProgress={cam.transitionProgress}
          />

          {beats.map((beat, idx) => {
            const pose = cameraBeats[idx].pose;
            const isNearby = Math.abs(idx - cam.activeBeatIndex) <= 1;
            if (!isNearby) return null;

            const anticipation = idx > 0 ? 14 : 0;
            const localFrame = Math.max(0, frame - (beat.startFrame - anticipation));
            return (
              <div
                key={beat.id}
                style={{
                  position: "absolute",
                  left: pose.x,
                  top: pose.y,
                  width,
                  height,
                  overflow: "visible",
                }}
              >
                {beat.render(localFrame, idx === cam.activeBeatIndex)}
              </div>
            );
          })}
        </div>
      </div>

      {!activeBeat?.hideCornerBadge && (
        <BrandCorner
          isLight={true}
          seriesName={seriesName}
          episodeNumber={episodeNumber}
          accentColor={palette.primary}
          subTag="FRAMEGLIDE"
          avatarAsset={avatarAsset}
        />
      )}

      {beats.map((beat) => (
        <Sequence
          key={`sub_${beat.id}`}
          from={beat.startFrame}
          durationInFrames={beat.durationInFrames}
          name={`hud_${beat.id}`}
        >
          <SubtitleBar
            captions={beat.timedCaptions}
            theme="light"
            pillBg={palette.subtitleBg}
            pillBorder={`1.5px solid ${palette.primary}`}
            textColor={palette.subtitleText}
            highlightColor={palette.subtitleHighlight}
          />
          {beat.audioFile && (
            <Sequence from={beat.audioDelayFrames || 0}>
              <Audio src={staticFile(beat.audioFile)} volume={1} />
            </Sequence>
          )}
        </Sequence>
      ))}

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 6,
          background: "rgba(20, 20, 19, 0.08)",
          zIndex: 80,
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            background: palette.progressGradient,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
