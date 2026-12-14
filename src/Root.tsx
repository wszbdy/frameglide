import React from "react";
import { Composition } from "remotion";
import {
  EditorialBriefingQuickstart,
  EditorialBriefingQuickstartProps,
} from "./onetake/EditorialBriefingQuickstart";
import {
  HybridFootageQuickstart,
  HybridFootageQuickstartProps,
} from "./onetake/HybridFootageQuickstart";
import { OneTakeQuickstart, OneTakeQuickstartProps } from "./onetake/OneTakeQuickstart";
import {
  UniversalTemplateVideo,
  UniversalTemplateVideoProps,
} from "./onetake/UniversalTemplateVideo";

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

      <Composition
        id="EditorialBriefingQuickstart"
        component={EditorialBriefingQuickstart}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          episodeId: "demo-editorial-briefing",
          compositionId: "EditorialBriefingQuickstart",
          lightThemeId: "L9_editorial_paper",
          seriesName: "FrameGlide",
          episodeNumber: "V3.0",
          title: "FrameGlide v3.0 Editorial Cursor-Highlight & Screenshot Collage",
          fps: 30,
          width: 1920,
          height: 1080,
          totalDurationInFrames: 180,
          totalDurationSec: 6,
          scenes: [
            {
              id: "ed_01_doc",
              type: "ed_cursor_doc",
              theme: "light",
              narration: "Preview mode",
              startFrame: 0,
              durationInFrames: 180,
              audioDelayFrames: 0,
              audioFile: "",
              audioDurationSec: 6,
              timedCaptions: [
                { text: "FrameGlide v3.0 Cursor-Driven Document Highlighting", startMs: 0, endMs: 6000 },
              ],
            },
          ],
        } satisfies EditorialBriefingQuickstartProps}
        calculateMetadata={({ props }) => ({
          durationInFrames: Math.max(30, props.totalDurationInFrames || 180),
          fps: props.fps || 30,
          width: props.width || 1920,
          height: props.height || 1080,
        })}
      />

      <Composition
        id="FrameGlideUniversal"
        component={UniversalTemplateVideo}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          episodeId: "demo-v35-all-genres",
          compositionId: "FrameGlideUniversal",
          genre: "github",
          lightThemeId: "L10_comic_cream",
          seriesName: "FrameGlide",
          episodeNumber: "V3.5",
          title: "FrameGlide v3.5 · 6 Genres × 30 Light-Paper Templates",
          fps: 30,
          width: 1920,
          height: 1080,
          totalDurationInFrames: 180,
          totalDurationSec: 6,
          scenes: [
            {
              id: "u_01_github",
              template: "github_repo_tour",
              narration: "Preview mode",
              startFrame: 0,
              durationInFrames: 180,
              audioDelayFrames: 0,
              audioFile: "",
              audioDurationSec: 6,
              timedCaptions: [
                { text: "FrameGlide v3.5 · 80% 全幅 GitHub 仓库开场", startMs: 0, endMs: 6000 },
              ],
            },
          ],
        } satisfies UniversalTemplateVideoProps}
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
