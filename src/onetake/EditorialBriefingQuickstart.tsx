import React from "react";
import { useVideoConfig } from "remotion";
import { resolveLightTheme } from "../themes/lightThemes";
import { TimedCaption } from "../types";
import { TransitionStyle } from "./camera";
import {
  DualConsoleSplitBoard,
  EyebrowHeader,
  PaperDocumentStage,
  ScreenshotAnnotator,
  ScreenshotHighlightRegion,
  SocialQuoteCutout,
  StackedScreenshotCollage,
  ViewfinderCropMarks,
} from "./editorial";
import { OneTakeBeatConfig, OneTakeStage } from "./OneTakeStage";

export interface EditorialBriefingSceneData {
  id: string;
  type: "ed_collage" | "ed_cursor_doc" | "ed_screenshot_annotator" | "ed_quote" | "ed_dual_console";
  theme: "light" | "dark";
  narration: string;
  image?: string;
  imageAsset?: string;
  clip?: string;
  clipAsset?: string;
  regions?: ScreenshotHighlightRegion[];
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

export interface EditorialBriefingQuickstartProps {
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
  scenes: EditorialBriefingSceneData[];
  [key: string]: unknown;
}

export const EditorialBriefingQuickstart: React.FC<EditorialBriefingQuickstartProps> = (props) => {
  useVideoConfig();
  const palette = resolveLightTheme(props.lightThemeId || "L9_editorial_paper");

  const beats: OneTakeBeatConfig[] = props.scenes.map((scene) => {
    // =========================================================================
    // BEAT 1: Editorial Stacked Browser Collage + Bounding Gate Stamp
    // =========================================================================
    if (scene.type === "ed_collage") {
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
        render: (f) => (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              padding: "64px 96px 154px 96px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              fontFamily: palette.bodyFont,
            }}
          >
            <ViewfinderCropMarks inset={28} />

            <EyebrowHeader
              eyebrow="01 / CORE MECHANISM · 底层机制拆解"
              headline={
                <>
                  把传统高门槛审查，<span style={{ color: palette.primary }}>强行搬进开源代码平台</span>
                </>
              }
              accentColor={palette.primary}
              inkColor={palette.ink}
              rightPadding={260}
            />

            <StackedScreenshotCollage
              localFrame={f}
              originCard={{
                eyebrow: "GATEWAY · VERIFY",
                title: "准入实名校验",
                subtitle: "双向身份登记 + 链路留痕",
                icon: (
                  <svg width="118" height="118" viewBox="0 0 120 120">
                    <polygon points="60,12 108,38 12,38" fill="none" stroke="#14171A" strokeWidth="4" />
                    <rect x="22" y="44" width="14" height="44" fill="#E2E8F0" stroke="#14171A" strokeWidth="3" />
                    <rect x="53" y="44" width="14" height="44" fill="#E2E8F0" stroke="#14171A" strokeWidth="3" />
                    <rect x="84" y="44" width="14" height="44" fill="#E2E8F0" stroke="#14171A" strokeWidth="3" />
                    <rect x="14" y="92" width="92" height="12" rx="3" fill="#14171A" />
                    <circle cx="60" cy="66" r="14" fill="#FFFFFF" stroke="#108A68" strokeWidth="3.5" />
                  </svg>
                ),
              }}
              zoneLabel="LOCKED · COVERED PLATFORMS"
              gateStamp={{ eyebrow: "MANDATORY GATE", label: "强制准入关卡" }}
              backWindow={{
                title: "model-hub.org — Models",
                tag: "2.5M+ WEIGHTS",
                dark: true,
                content: (
                  <div
                    style={{
                      padding: 24,
                      color: "#F8FAFC",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      height: "100%",
                      background: "radial-gradient(circle at 50% 20%, #1E293B 0%, #0F172A 100%)",
                    }}
                  >
                    <div style={{ fontSize: 22, fontWeight: 900 }}>Open Model Weights Hub</div>
                    <div style={{ fontSize: 15, color: "#94A3B8", marginTop: 6 }}>
                      Public checkpoints · Fine-tunes · Adapters
                    </div>
                  </div>
                ),
              }}
              frontWindow={{
                title: "code-forge.dev — Open Source",
                tag: "PUBLIC REPOS",
                dark: false,
                imageSrc: scene.imageAsset,
                videoSrc: scene.clipAsset,
                content: (
                  <div
                    style={{
                      padding: 24,
                      height: "100%",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      background: "linear-gradient(180deg, #FFFFFF 0%, #F8FAFC 100%)",
                    }}
                  >
                    <div style={{ fontSize: 25, fontWeight: 900, color: "#0F172A" }}>
                      Open collaboration starts here
                    </div>
                    <div style={{ display: "flex", gap: 12, marginTop: 14 }}>
                      <span
                        style={{
                          background: "#F1F5F9",
                          border: "1px solid #CBD5E1",
                          padding: "7px 18px",
                          borderRadius: 8,
                          fontSize: 14,
                          fontWeight: 700,
                          color: "#475569",
                        }}
                      >
                        git clone repo.git
                      </span>
                      <span
                        style={{
                          background: "#108A68",
                          color: "#FFFFFF",
                          padding: "7px 18px",
                          borderRadius: 8,
                          fontSize: 14,
                          fontWeight: 800,
                        }}
                      >
                        Verify Identity
                      </span>
                    </div>
                  </div>
                ),
              }}
            />
          </div>
        ),
      };
    }

    // =========================================================================
    // BEAT 2: 2.5D Paper Document + I-Beam Yellow Marker Sweep + Cursor Point Callouts
    // =========================================================================
    if (scene.type === "ed_cursor_doc") {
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
        render: (f) => (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              padding: "56px 90px 148px 90px",
              fontFamily: palette.bodyFont,
            }}
          >
            <ViewfinderCropMarks inset={28} />
            <PaperDocumentStage
              localFrame={f}
              docHeaderLeft="REGULATORY DRAFT · SECTION 204"
              docHeaderRight="SPECIFICATION · FULL TEXT"
              sectionTitle="SEC. 2. REGISTRATION INFORMATION REQUIRED FOR FOUNDATION MODELS."
              preambleText="(a) USER VERIFICATION.—The operator shall collect and verify prior to any model weight transfer the following records:"
              primaryClause={{
                leadText: "With regard to any ",
                anchorTerm: "downloader",
                afterAnchorText: " of a covered checkpoint,",
                highlightLines: [
                  "the legal name, jurisdiction, institutional affiliation, and verified",
                  "contact address, phone number, and billing credential.",
                ],
              }}
              secondarySectionTag="SEC. 2(f)(13)(B) —"
              secondaryClauseText="every transfer log of a covered repository by a user, including the"
              secondaryBoldSpan="timestamp, internet protocol (IP) address, and artifact hash."
              verdictStampText="下载权重 = 强制实名登记"
              auditCard={{
                headerTitle: "LIVE AUDIT LOG · 平台强制留痕",
                rightTag: "RETENTION: 2 YRS",
                rows: [
                  { key: "USER_ID", value: "VERIFIED · 姓名 + 手机 + 机构", highlight: true },
                  { key: "CLIENT_IP", value: "203.0.113.42 (LOGGED)" },
                ],
              }}
            />
          </div>
        ),
      };
    }

    // =========================================================================
    // BEAT 2B (Optional): Universal Coordinate-Driven Real-Screenshot Annotator
    // =========================================================================
    if (scene.type === "ed_screenshot_annotator") {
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
        render: (f) => (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              padding: "64px 120px 154px 120px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              fontFamily: palette.bodyFont,
            }}
          >
            <EyebrowHeader
              eyebrow="02 / PRIMARY EVIDENCE · 原图划词点读"
              headline="鼠标自动划词高亮，一眼提炼英文原图核心要点"
              accentColor={palette.primary}
              inkColor={palette.ink}
              rightPadding={260}
            />

            <ScreenshotAnnotator
              localFrame={f}
              windowTitle="primary-source-document.png"
              imageSrc={scene.imageAsset}
              videoSrc={scene.clipAsset}
              height={470}
              regions={
                scene.regions ?? [
                  {
                    xPct: 10,
                    yPct: 34,
                    wPct: 64,
                    hPct: 10,
                    style: "yellow_marker",
                    verdictText: "关键条款 = 自动弹出中文结论",
                  },
                ]
              }
            />
          </div>
        ),
      };
    }

    // =========================================================================
    // BEAT 3: Tilted Quote Cutout + Dark Waveform Alert Header + Yellow Translation Strip
    // =========================================================================
    if (scene.type === "ed_quote") {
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
        render: (f) => (
          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              padding: "64px 96px 154px 96px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: palette.bodyFont,
            }}
          >
            <ViewfinderCropMarks inset={28} />
            <EyebrowHeader
              eyebrow="03 / COMMUNITY RESPONSE · 社区紧急响应"
              headline="告别满屏英文小字：音频警报头 + 荧光黄大字直译卡片"
              accentColor={palette.secondary}
              inkColor={palette.ink}
              rightPadding={260}
            />

            <div style={{ flex: 1, width: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <SocialQuoteCutout
                localFrame={f}
                alertHeader="AI ALERT · OPEN-SOURCE EMERGENCY"
                speakerBadge="开源社区维护者 · 紧急发声"
                authorName="Open-Source Maintainers Coalition"
                authorHandle="@oss_coalition · Official Statement"
                avatarText="OS"
                translatedQuote="把金融级实名合规强加给每一个微调权重，将直接冻结全球开发者的协作创新！"
                footnote="原帖核心观点提炼 · 自动滤除冗余寒暄与碎片噪音"
              />
            </div>
          </div>
        ),
      };
    }

    // =========================================================================
    // BEAT 4: Matte Obsidian Cyber-Editorial Dual-Pane Console + P2P Topology
    // =========================================================================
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
      render: (f) => (
        <div
          style={{
            width: "100%",
            height: "100%",
            padding: "54px 86px 148px 86px",
            fontFamily: palette.bodyFont,
          }}
        >
          <DualConsoleSplitBoard
            localFrame={f}
            eyebrow="04 / DECENTRALIZED ARCHITECTURE · 分布式架构面板"
            headline="暗色技术双栏：左嵌真实仓库截图，右配动态拓扑网络"
            rightBadge="MESH · P2P SWARM"
            repoUrl="github.com/frameglide/mesh-sync-cli"
            repoVersion="v3.0.0"
            repoCaption="Mesh Sync CLI · Distributed Weight Mirror"
            imageSrc={scene.imageAsset}
            videoSrc={scene.clipAsset}
            actionButtonLabel="+ P2P SEEDING ON"
            telemetryLeft="ACTIVE PEERS: 2,418"
            telemetryRight="ZERO CENTRAL BOTTLENECK"
            repoFallback={
              <div
                style={{
                  padding: "22px 26px",
                  fontFamily: "Consolas, monospace",
                  fontSize: 15,
                  color: "#CBD5E1",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", color: "#94A3B8" }}>
                  <span>📁 src/swarm</span>
                  <span>feat: add DHT chunk verification</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", color: "#94A3B8" }}>
                  <span>📁 crates/merkle</span>
                  <span>perf: zero-copy piece streaming</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", color: "#94A3B8" }}>
                  <span>📄 Cargo.toml</span>
                  <span>release: v3.0.0</span>
                </div>
                <div
                  style={{
                    marginTop: 12,
                    padding: "14px 16px",
                    background: "#0B0F12",
                    borderRadius: 10,
                    border: "1px solid #1E293B",
                    color: "#00E59B",
                  }}
                >
                  $ mesh-sync pull llama-weights --verify-sha256
                  <br />
                  <span style={{ color: "#94A3B8" }}>✓ Connected to 64 distributed peers (1.2 GB/s)</span>
                </div>
              </div>
            }
          />
        </div>
      ),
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
