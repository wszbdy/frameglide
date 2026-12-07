import React from "react";
import { useVideoConfig } from "remotion";
import { resolveLightTheme } from "../themes/lightThemes";
import { TimedCaption } from "../types";
import { OneTakeBeatConfig, OneTakeStage } from "./OneTakeStage";
import { barGrow, countUp, slideInStyle } from "./moves";
import { TransitionStyle } from "./camera";

export interface QuickstartSceneData {
  id: string;
  type: "demo_hook" | "demo_compare" | "demo_proof";
  theme: "light" | "dark";
  narration: string;
  startFrame: number;
  durationInFrames: number;
  audioDelayFrames: number;
  audioFile: string;
  audioDurationSec: number;
  timedCaptions: TimedCaption[];
  /** Transition style used when arriving AT this scene (e.g. "zoom_blur"). */
  transition?: TransitionStyle;
  /** Optional custom transition duration in frames for this scene's arrival. */
  transitionFrames?: number;
  /** Peak radial zoom-blur strength in px when transition is zoom_blur. */
  zoomBlurAmount?: number;
}

export interface OneTakeQuickstartProps {
  episodeId: string;
  compositionId?: string;
  lightThemeId?: string;
  seriesName: string;
  episodeNumber: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  totalDurationInFrames: number;
  totalDurationSec: number;
  scenes: QuickstartSceneData[];
  [key: string]: unknown;
}

export const OneTakeQuickstart: React.FC<OneTakeQuickstartProps> = (props) => {
  const { fps } = useVideoConfig();
  const palette = resolveLightTheme(props.lightThemeId || "L4_stripe");

  const beats: OneTakeBeatConfig[] = props.scenes.map((scene) => {
    if (scene.type === "demo_hook") {
      return {
        id: scene.id,
        startFrame: scene.startFrame,
        durationInFrames: scene.durationInFrames,
        audioDelayFrames: scene.audioDelayFrames,
        audioFile: scene.audioFile,
        timedCaptions: scene.timedCaptions,
        transition: scene.transition,
        transitionFrames: scene.transitionFrames,
        zoomBlurAmount: scene.zoomBlurAmount,
        render: (f) => {
          const head = slideInStyle(fps, f, 0, 0, 26);
          const c1 = slideInStyle(fps, f, 10, -28, 0);
          const c2 = slideInStyle(fps, f, 20, 28, 0);
          return (
            <div
              style={{
                width: "100%",
                height: "100%",
                padding: "86px 96px 158px 96px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
                textAlign: "center",
                fontFamily: palette.bodyFont,
              }}
            >
              <div
                style={{
                  ...head,
                  background: `linear-gradient(90deg, ${palette.primary}, ${palette.secondary})`,
                  color: "#FFFFFF",
                  fontFamily: "Consolas, monospace",
                  fontSize: 22,
                  fontWeight: 900,
                  padding: "10px 30px",
                  borderRadius: 999,
                  letterSpacing: "0.08em",
                  boxShadow: "0 14px 32px rgba(83, 58, 253, 0.24)",
                }}
              >
                FRAMEGLIDE ENGINE · CONTINUOUS CAMERA
              </div>

              <div style={head}>
                <div
                  style={{
                    fontSize: 88,
                    fontWeight: 900,
                    lineHeight: 1.12,
                    whiteSpace: "nowrap",
                    color: palette.ink,
                    letterSpacing: "-0.02em",
                  }}
                >
                  <span style={{ color: palette.primary }}>告别翻 PPT</span>
                  <span style={{ margin: "0 18px", color: "#CBD5E1" }}>·</span>
                  <span>全片一镜到底！</span>
                </div>
                <div style={{ fontSize: 38, fontWeight: 800, color: palette.inkMuted, marginTop: 20 }}>
                  连续空间运镜 + 视觉轨道承接 + 动态模糊 + 事件拟音
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 36, width: "100%" }}>
                <div
                  style={{
                    ...c1,
                    background: palette.cardBg,
                    border: `2px solid ${palette.cardBorder}`,
                    borderLeft: `10px solid ${palette.primary}`,
                    borderRadius: 24,
                    padding: "30px 36px",
                    textAlign: "left",
                    boxShadow: "0 20px 50px rgba(6, 27, 49, 0.07)",
                  }}
                >
                  <div style={{ fontFamily: "Consolas, monospace", fontSize: 20, fontWeight: 900, color: palette.primary }}>
                    01 · CONTINUOUS CAMERA
                  </div>
                  <div style={{ fontSize: 36, fontWeight: 900, color: palette.ink, marginTop: 8 }}>
                    甩镜推拉零硬切 · 阅读死停防抖
                  </div>
                </div>

                <div
                  style={{
                    ...c2,
                    background: palette.cardBg,
                    border: `2px solid ${palette.cardBorder}`,
                    borderLeft: `10px solid ${palette.secondary}`,
                    borderRadius: 24,
                    padding: "30px 36px",
                    textAlign: "left",
                    boxShadow: "0 20px 50px rgba(6, 27, 49, 0.07)",
                  }}
                >
                  <div style={{ fontFamily: "Consolas, monospace", fontSize: 20, fontWeight: 900, color: palette.secondary }}>
                    02 · EVENT FOLEY SFX
                  </div>
                  <div style={{ fontSize: 36, fontWeight: 900, color: palette.ink, marginTop: 8 }}>
                    程序化呼啸拟音 + 自动化连贯质检
                  </div>
                </div>
              </div>
            </div>
          );
        },
      };
    }

    if (scene.type === "demo_compare") {
      return {
        id: scene.id,
        startFrame: scene.startFrame,
        durationInFrames: scene.durationInFrames,
        audioDelayFrames: scene.audioDelayFrames,
        audioFile: scene.audioFile,
        timedCaptions: scene.timedCaptions,
        transition: scene.transition,
        transitionFrames: scene.transitionFrames,
        zoomBlurAmount: scene.zoomBlurAmount,
        render: (f) => {
          const head = slideInStyle(fps, f, 2, 0, 20);
          const b1 = barGrow(f, 94, 14, 38);
          const b2 = barGrow(f, 99, 22, 38);
          return (
            <div
              style={{
                width: "100%",
                height: "100%",
                padding: "76px 96px 158px 96px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                fontFamily: palette.bodyFont,
              }}
            >
              <div style={{ ...head, borderBottom: `2px solid ${palette.cardBorder}`, paddingBottom: 18 }}>
                <div style={{ fontFamily: "Consolas, monospace", fontSize: 21, fontWeight: 900, color: palette.primary }}>
                  SPATIAL TRANSITION // WHIP-PAN ARRIVAL
                </div>
                <div style={{ fontSize: 52, fontWeight: 900, color: palette.ink, marginTop: 6 }}>
                  镜头甩过走廊后，画面瞬间锁死确保文字锐利
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 38, flex: 1, marginTop: 32, alignItems: "center" }}>
                <div
                  style={{
                    background: palette.cardBg,
                    border: `2px solid ${palette.cardBorder}`,
                    borderTop: `10px solid ${palette.primary}`,
                    borderRadius: 26,
                    padding: "36px 40px",
                    height: 430,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 20px 54px rgba(6, 27, 49, 0.07)",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: palette.primary }}>转场连贯度 · VISUAL CARRY</div>
                    <div style={{ fontSize: 40, fontWeight: 900, color: palette.ink, marginTop: 12 }}>
                      能量轨道贯穿两镜，零黑屏零硬切
                    </div>
                  </div>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 900, marginBottom: 10 }}>
                      <span style={{ color: palette.ink }}>镜头空间连贯指数</span>
                      <span style={{ fontFamily: "Consolas, monospace", color: palette.primary }}>{Math.round(b1)}%</span>
                    </div>
                    <div style={{ height: 16, borderRadius: 99, background: "#E2E8F0", overflow: "hidden" }}>
                      <div style={{ width: `${b1}%`, height: "100%", borderRadius: 99, background: palette.primary }} />
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    background: palette.cardBg,
                    border: `2px solid ${palette.cardBorder}`,
                    borderTop: `10px solid ${palette.secondary}`,
                    borderRadius: 26,
                    padding: "36px 40px",
                    height: 430,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 20px 54px rgba(6, 27, 49, 0.07)",
                  }}
                >
                  <div>
                    <div style={{ fontSize: 22, fontWeight: 900, color: palette.secondary }}>阅读静止锁 · PLATE SHARP</div>
                    <div style={{ fontSize: 40, fontWeight: 900, color: palette.ink, marginTop: 12 }}>
                      快动自动模糊，阅读瞬间零像素抖动
                    </div>
                  </div>
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, fontWeight: 900, marginBottom: 10 }}>
                      <span style={{ color: palette.ink }}>阅读窗口清晰稳定度</span>
                      <span style={{ fontFamily: "Consolas, monospace", color: palette.secondary }}>{Math.round(b2)}%</span>
                    </div>
                    <div style={{ height: 16, borderRadius: 99, background: "#E2E8F0", overflow: "hidden" }}>
                      <div style={{ width: `${b2}%`, height: "100%", borderRadius: 99, background: palette.secondary }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        },
      };
    }

    return {
      id: scene.id,
      startFrame: scene.startFrame,
      durationInFrames: scene.durationInFrames,
      audioDelayFrames: scene.audioDelayFrames,
      audioFile: scene.audioFile,
      timedCaptions: scene.timedCaptions,
      transition: scene.transition,
      transitionFrames: scene.transitionFrames,
      zoomBlurAmount: scene.zoomBlurAmount,
      render: (f) => {
        const head = slideInStyle(fps, f, 2, 0, 22);
        const pct = Math.round(countUp(f, 0, 100, 8, 36));
        return (
          <div
            style={{
              width: "100%",
              height: "100%",
              padding: "92px 110px 160px 110px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              gap: 32,
              fontFamily: palette.bodyFont,
            }}
          >
            <div
              style={{
                ...head,
                background: palette.softTint,
                color: palette.primary,
                fontFamily: "Consolas, monospace",
                fontSize: 22,
                fontWeight: 900,
                padding: "10px 26px",
                borderRadius: 999,
              }}
            >
              MIT OPEN SOURCE · PRODUCTION READY
            </div>
            <div style={{ ...head, fontSize: 78, fontWeight: 900, color: palette.ink, lineHeight: 1.15 }}>
              FrameGlide Engine · <span style={{ color: palette.primary }}>{pct}%</span>
            </div>
            <div style={{ fontSize: 34, fontWeight: 700, color: palette.inkMuted }}>
              一镜到底连续摄影机 + 8 套浅色主题 + 拟音混音 + 自动质检官
            </div>
          </div>
        );
      },
    };
  });

  return (
    <OneTakeStage
      palette={palette}
      seriesName={props.seriesName}
      episodeNumber={props.episodeNumber}
      beats={beats}
      worldTexture="grid"
    />
  );
};
