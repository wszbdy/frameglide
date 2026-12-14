import React from "react";
import { useVideoConfig } from "remotion";
import { resolveLightTheme } from "../themes/lightThemes";
import { TimedCaption } from "../types";
import { TransitionStyle } from "./camera";
import { OneTakeBeatConfig, OneTakeStage } from "./OneTakeStage";
import {
  GenreId,
  TemplateId,
  renderTemplate,
  resolveTemplateId,
  resolveThemeForGenre,
} from "./templates/registry";

export interface UniversalSceneData {
  id: string;
  /** Any of the 30 FrameGlide v3.5 template IDs (e.g. "github_repo_tour", "news_comic_duel"). */
  template?: TemplateId | string;
  /** Legacy alias supported if an agent writes "type" instead of "template". */
  type?: string;
  /** Optional per-scene light theme override (defaults to episode lightThemeId / genre pool). */
  lightThemeId?: string;
  narration: string;
  image?: string;
  imageAsset?: string;
  clip?: string;
  clipAsset?: string;
  /** Template-specific fields (headline, repoFullName, stars, pills, points, etc.). */
  props?: Record<string, unknown>;
  startFrame: number;
  durationInFrames: number;
  audioDelayFrames: number;
  audioFile: string;
  audioDurationSec: number;
  timedCaptions: TimedCaption[];
  transition?: TransitionStyle;
  transitionFrames?: number;
  zoomBlurAmount?: number;
}

export interface UniversalTemplateVideoProps {
  episodeId: string;
  compositionId?: string;
  /** Content genre driving default opener, theme rotation & validation ("github" | "news" | "knowledge" | "data" | "hook" | "story"). */
  genre?: GenreId;
  lightThemeId?: string;
  rotationIndex?: number;
  seriesName: string;
  episodeNumber: string;
  title: string;
  fps: number;
  width: number;
  height: number;
  totalDurationInFrames: number;
  totalDurationSec: number;
  scenes: UniversalSceneData[];
  [key: string]: unknown;
}

/**
 * FrameGlideUniversal — Pure JSON-Driven 6-Genre × 30-Template One-Take Composition.
 *
 * Any agent or creator can produce a full light-paper motion video simply by writing
 * `script.json` with `"compositionId": "FrameGlideUniversal"`, `"genre": "..."`,
 * and choosing from the 30 genre-organized templates—zero manual TSX layout wiring needed.
 */
export const UniversalTemplateVideo: React.FC<UniversalTemplateVideoProps> = (props) => {
  useVideoConfig();
  const genre: GenreId = props.genre ?? "github";
  const episodePalette = resolveThemeForGenre(genre, props.lightThemeId, props.rotationIndex ?? 0);

  const beats: OneTakeBeatConfig[] = props.scenes.map((scene) => {
    const resolvedId = resolveTemplateId(scene.template ?? scene.type, genre);
    const scenePalette = scene.lightThemeId
      ? resolveLightTheme(scene.lightThemeId)
      : episodePalette;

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
      render: (localFrame) =>
        renderTemplate(
          resolvedId,
          {
            palette: scenePalette,
            localFrame,
            durationInFrames: scene.durationInFrames,
            imageAsset: scene.imageAsset,
            clipAsset: scene.clipAsset,
          },
          scene.props ?? {}
        ),
    };
  });

  const texture =
    episodePalette.paperTexture === "grid" || episodePalette.paperTexture === "bluegrid"
      ? "grid"
      : episodePalette.paperTexture === "dots"
      ? "dots"
      : "none";

  return (
    <OneTakeStage
      palette={episodePalette}
      seriesName={props.seriesName}
      episodeNumber={props.episodeNumber}
      beats={beats}
      worldTexture={texture}
    />
  );
};
