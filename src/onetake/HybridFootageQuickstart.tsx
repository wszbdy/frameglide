import React from "react";
import { useVideoConfig } from "remotion";
import { resolveLightTheme } from "../themes/lightThemes";
import { TimedCaption } from "../types";
import { OneTakeBeatConfig, OneTakeStage } from "./OneTakeStage";
import {
  DeviceCarouselTrack,
  DiagonalSplitStage,
  MacWindowMockup,
  PhoneMockupFrame,
} from "./footage";
import { slideInStyle, slotWipeStyle } from "./moves";
import { TransitionStyle } from "./camera";

export interface HybridQuickstartSceneData {
  id: string;
  type: "hybrid_mac_zoom" | "hybrid_carousel" | "hybrid_diagonal";
  theme: "light" | "dark";
  narration: string;
  clip?: string;
  clipAsset?: string;
  clips?: string[];
  clipAssets?: string[];
  hasLiveVideo?: boolean;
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

export interface HybridFootageQuickstartProps {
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
  scenes: HybridQuickstartSceneData[];
  [key: string]: unknown;
}

export const HybridFootageQuickstart: React.FC<HybridFootageQuickstartProps> = (props) => {
  const { fps } = useVideoConfig();
  const palette = resolveLightTheme(props.lightThemeId || "L6_miro");

  const beats: OneTakeBeatConfig[] = props.scenes.map((scene) => {
    if (scene.type === "hybrid_mac_zoom") {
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
          const wipe = slotWipeStyle(fps, f, 2);
          const sub = slideInStyle(fps, f, 10, -24, 0);

          return (
            <div
              style={{
                width: "100%",
                height: "100%",
                padding: "78px 96px 158px 96px",
                display: "grid",
                gridTemplateColumns: "0.84fr 1.16fr",
                gap: 54,
                alignItems: "center",
                fontFamily: palette.bodyFont,
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <div
                  style={{
                    ...sub,
                    alignSelf: "flex-start",
                    background: palette.softTint,
                    color: palette.primary,
                    fontFamily: "Consolas, monospace",
                    fontSize: 19,
                    fontWeight: 900,
                    padding: "8px 20px",
                    borderRadius: 999,
                  }}
                >
                  FRAMEGLIDE V2.5 · HYBRID LIVE FOOTAGE
                </div>

                <div style={{ overflow: "hidden" }}>
                  <div
                    style={{
                      ...wipe,
                      fontSize: 64,
                      fontWeight: 900,
                      lineHeight: 1.15,
                      color: palette.ink,
                      letterSpacing: "-0.02em",
                    }}
                  >
                    不是静态截图，
                    <br />
                    <span style={{ color: palette.primary }}>是真的跑起来。</span>
                  </div>
                </div>

                <div style={{ ...sub, fontSize: 25, fontWeight: 700, color: palette.inkMuted, lineHeight: 1.5 }}>
                  实拍与录屏自动套入立体窗口容器，关键输出行自动平滑推镜放大，移动端小屏依然清晰可读。
                </div>
              </div>

              <div style={{ padding: "18px 28px" }}>
                <MacWindowMockup
                  localFrame={f}
                  title="zsh — frameglide-live-demo"
                  badgeText="LIVE RECORDING"
                  badgeColor={palette.secondary}
                  height={470}
                  tilt={{ rotateY: -5, rotateX: 2 }}
                  videoSrc={scene.clipAsset}
                  focus={{
                    xPct: 36,
                    yPct: 44,
                    scale: 1.55,
                    inFrame: 22,
                    holdFrames: 30,
                    rampFrames: 16,
                  }}
                  callouts={[
                    { label: "免剪辑直放 clips/", dotColor: palette.primary, anchor: "top-left", delayFrames: 12 },
                    { label: "关键区域自动推镜放大", dotColor: palette.secondary, anchor: "bottom-right", delayFrames: 18 },
                    { label: "原生帧级精准解码", dotColor: "#F59E0B", anchor: "top-right", delayFrames: 24 },
                  ]}
                >
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      padding: 32,
                      fontFamily: "Consolas, monospace",
                      color: "#E2E8F0",
                      fontSize: 22,
                      background: "#0B1120",
                    }}
                  >
                    <div style={{ color: "#38BDF8" }}>$ frameglide render --live-clip</div>
                    <div style={{ color: "#34D399", marginTop: 14 }}>✓ OffthreadVideo stream locked (1080p)</div>
                  </div>
                </MacWindowMockup>
              </div>
            </div>
          );
        },
      };
    }

    if (scene.type === "hybrid_carousel") {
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
          const head = slotWipeStyle(fps, f, 2);
          const clipList = scene.clipAssets ?? [];

          return (
            <div
              style={{
                width: "100%",
                height: "100%",
                padding: "62px 96px 154px 96px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                alignItems: "center",
                fontFamily: palette.bodyFont,
              }}
            >
              <div style={{ overflow: "hidden", textAlign: "center" }}>
                <div style={{ ...head, fontSize: 54, fontWeight: 900, color: palette.ink }}>
                  多段实拍滑轨轮播，<span style={{ color: palette.primary }}>每一步都看得见。</span>
                </div>
              </div>

              <DeviceCarouselTrack
                localFrame={f}
                activeIndex={1}
                mode="phone"
                items={[
                  {
                    id: "c1",
                    titleCn: "实机上手实拍",
                    subtitleEn: "HANDS-ON CAMERA FOOTAGE",
                    accentColor: palette.primary,
                    videoSrc: clipList[0] ?? scene.clipAsset,
                  },
                  {
                    id: "c2",
                    titleCn: "本机真终端直跑 · 全程留痕",
                    subtitleEn: "NATIVE EXECUTION · ZERO MOCKS",
                    accentColor: palette.secondary,
                    videoSrc: clipList[1] ?? scene.clipAsset,
                  },
                  {
                    id: "c3",
                    titleCn: "毫秒级响应验收",
                    subtitleEn: "INSTANT VISUAL VERIFICATION",
                    accentColor: "#F59E0B",
                    videoSrc: clipList[2] ?? scene.clipAsset,
                  },
                ]}
              />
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
      hideCornerBadge: true,
      render: (f) => {
        const clipList = scene.clipAssets ?? [];
        return (
          <DiagonalSplitStage
            localFrame={f}
            headlineTop="斜切双屏对比，"
            headlineBottom="高下立判。"
            subline="BEFORE & AFTER · 跨边界像素级黑白反色遮罩"
            lightBg="#F8F7F2"
            darkBg="#07090E"
            leftContent={
              <PhoneMockupFrame
                localFrame={f}
                width={266}
                height={530}
                darkBezel={false}
                tiltDeg={-3}
                videoSrc={clipList[0] ?? scene.clipAsset}
              />
            }
            rightContent={
              <PhoneMockupFrame
                localFrame={f}
                width={266}
                height={530}
                darkBezel={true}
                tiltDeg={3}
                videoSrc={clipList[1] ?? scene.clipAsset}
              />
            }
          />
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
