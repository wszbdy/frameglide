import React from "react";
import { Composition } from "remotion";
import { OneTakeQuickstart, OneTakeQuickstartProps } from "./onetake/OneTakeQuickstart";
import {
  HybridFootageQuickstart,
  HybridFootageQuickstartProps,
} from "./onetake/HybridFootageQuickstart";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="OneTakeQuickstart"
        component={OneTakeQuickstart}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          episodeId: "demo-quickstart",
          compositionId: "OneTakeQuickstart",
          lightThemeId: "L4_stripe",
          seriesName: "FrameGlide",
          episodeNumber: "EP.01",
          title: "FrameGlide Quickstart",
          fps: 30,
          width: 1920,
          height: 1080,
          totalDurationInFrames: 180,
          totalDurationSec: 6,
          scenes: [
            {
              id: "demo_01_hook",
              type: "demo_hook",
              theme: "light",
              narration: "Preview mode",
              startFrame: 0,
              durationInFrames: 180,
              audioDelayFrames: 0,
              audioFile: "",
              audioDurationSec: 6,
              timedCaptions: [{ text: "FrameGlide Continuous Motion Engine", startMs: 0, endMs: 6000 }],
            },
          ],
        } satisfies OneTakeQuickstartProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(30, props.totalDurationInFrames || 180),
          fps: props.fps || 30,
          width: props.width || 1920,
          height: props.height || 1080,
        })}
      />

      <Composition
        id="HybridFootageQuickstart"
        component={HybridFootageQuickstart}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          episodeId: "demo-hybrid",
          compositionId: "HybridFootageQuickstart",
          lightThemeId: "L6_miro",
          seriesName: "FrameGlide",
          episodeNumber: "V2.5",
          title: "FrameGlide v2.5 Hybrid Live Footage Showcase",
          fps: 30,
          width: 1920,
          height: 1080,
          totalDurationInFrames: 180,
          totalDurationSec: 6,
          scenes: [
            {
              id: "hy_01_mac",
              type: "hybrid_mac_zoom",
              theme: "light",
              narration: "Preview mode",
              startFrame: 0,
              durationInFrames: 180,
              audioDelayFrames: 0,
              audioFile: "",
              audioDurationSec: 6,
              timedCaptions: [{ text: "FrameGlide v2.5 Hybrid Live Footage", startMs: 0, endMs: 6000 }],
            },
          ],
        } satisfies HybridFootageQuickstartProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(30, props.totalDurationInFrames || 180),
          fps: props.fps || 30,
          width: props.width || 1920,
          height: props.height || 1080,
        })}
      />
    </>
  );
};
