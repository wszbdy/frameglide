# FrameGlide

**Code-driven continuous-camera, WebGL radial zoom-blur, Keynote device mockups & cursor-annotated editorial video engine** powered by **Remotion + `@remotion/effects` + Edge-TTS (`WordBoundary`) + Procedural Foley SFX + FFmpeg + Automated Continuity QA Oracle**.

**FrameGlide** 是一套面向技术解说与产品发布会的**代码驱动动态视频引擎** —— 融合单一连续空间摄影机、WebGL 真径向缩放模糊硬切（`zoom_blur`）、发布会级实拍/录屏设备容器（`v2.5`）、以及高信息密度**截图叠层拼贴与鼠标划词点读简报系统（`v3.0`）**，一条命令将 JSON 脚本与截图/录屏素材渲染为 `-14 LUFS` 广电级成片。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## What's New in v3.0 — Editorial Screenshot Placement, Cursor-Driven Text Highlighting & Dual-Mode Briefing UI

Tech explainers frequently need to show dense primary sources (specifications, bills, research papers, GitHub repos, social announcements) without forcing viewers to squint at tiny English screenshots. `src/onetake/editorial.tsx` introduces an end-to-end editorial briefing toolkit:

- **`<AnimatedCursor>` (Arrow ⇄ I-Beam ⇄ Hand Choreography)**: Oversized (`1.45x` mobile-readable) high-contrast vector cursor with crisp white outer halo, elevation shadow, click pulse ring, linear drag velocity during text selection, and quintic easing between targets.
- **`<PaperDocumentStage>` & `<ScreenshotAnnotator>` (Cursor-Driven Clause Pointing & Callouts)**:
  - **2.5D Dive-In & Pull-Back**: Smoothly pushes into a tilted physical document sheet during clause reading, then settles back to full-sheet framing.
  - **Multi-Layer Text Markup**: Draws emerald anchor underlines on key nouns, sweeps warm-yellow highlighter strips (`#FCE883 → #F7D74C`) left-to-right in exact sync with the `ibeam` cursor, slams a **crimson Chinese takeaway stamp (`<VerdictStampBadge>`)**, and glides the `arrow` cursor to a secondary clause to pop out a **floating dark cyber-terminal telemetry card (`<FloatingAuditCard>`)**.
  - **Universal Real-Screenshot Mode**: Pass any real `.png`/`.jpg`/`.mp4` into `<ScreenshotAnnotator>` with normalized `{ xPct, yPct, wPct, hPct, verdictText }` regions — cursor waypoints and multiply-blended yellow marker sweeps are generated automatically.
- **`<StackedScreenshotCollage>`**: Pairs an origin mechanism card via an animated dashed Bezier connector with a red-bounded target zone holding staggered Z-index dark & light browser windows and an angled gate stamp across their seam.
- **`<SocialQuoteCutout>`**: Frames social/official statements inside a tilted card topped by a `#0F1317` dark audio-waveform alert header + yellow speaker badge, replacing tiny body text with a full-width warm-yellow highlighted takeaway.
- **`<DualConsoleSplitBoard>`**: Matte obsidian (`#0D1113`) dual-pane console pairing a framed dark repository screenshot on the left with a live octagonal node-topology graph and cursor-hovered action button on the right.
- **Editorial Chrome, Palette & Tactile Foley**: Added `L9_editorial_paper` (`#F4F1EA` warm cream paper + `#108A68` emerald + `#D93829` alert crimson), `<ViewfinderCropMarks>` (`┌ ┐ └ ┘`), `<EyebrowHeader>`, `<MaskingTapeBadge>`, plus procedural **felt-marker brush swipes & trackpad micro-clicks** in `scripts/postprocess_ffmpeg.py`.

---

## Camera Transitions (`whip_pan` · `arc_glide` · `zoom_push` · `zoom_blur`)

Set `"transition"` per scene in `script.json`:
- **`"whip_pan"` / `"arc_glide"` / `"zoom_push"`**: Continuous spatial world-canvas camera moves with mid-flight zoom dip, velocity blur, and glowing **Carry Conduit** rails.
- **`"zoom_blur"`**: True WebGL radial zoom-blur hard cut (`@remotion/effects` `zoomBlur` via `HtmlInCanvas`), peaking right on the beat boundary while keeping screen-space HUD (`BrandCorner`, `SubtitleBar`, progress bar) razor-sharp. Configure with `"transitionFrames"` (default `20`) and `"zoomBlurAmount"` (default `80`).

---

## Keynote Live-Footage & Device Containers (v2.5 · `src/onetake/footage.tsx`)

Drop raw `.mp4` / `.webm` clips into `episodes/<your-episode>/clips/` and reference `"clip"` or `"clips"` in `script.json`:
- **`<MacWindowMockup>` + `<ZoomSpotlight>` + `<FloatingCalloutPills>`**: 2.5D window bezel with timed auto-zoom pan onto small CLI/UI regions.
- **`<PhoneMockupFrame>` & `<DeviceCarouselTrack>`**: Punch-hole mobile bezels and 3-up horizontal conveyor lineups.
- **`<DiagonalSplitStage>`**: Sharp diagonal daylight/AMOLED split-screen with pixel-accurate cross-boundary inverted typography.

---

## Project Structure

```text
frameglide/
├── src/
│   ├── onetake/
│   │   ├── camera.ts                       # Continuous camera math + zoom_blur radial transition state
│   │   ├── moves.ts                        # Motion primitives (snapPop, slideInStyle, slotWipeStyle, countUp, barGrow)
│   │   ├── footage.tsx                     # v2.5 Keynote mockups, ZoomSpotlight, Carousel & DiagonalSplitStage
│   │   ├── editorial.tsx                   # v3.0 AnimatedCursor, PaperDocumentStage, ScreenshotAnnotator, Collage & Console
│   │   ├── OneTakeStage.tsx                # Unified world canvas + HtmlInCanvas zoomBlur + screen-space HUD
│   │   ├── OneTakeQuickstart.tsx           # Clean 3-beat 16:9 typography quickstart composition
│   │   ├── HybridFootageQuickstart.tsx     # v2.5 3-beat hybrid live-clip & mockup showcase composition
│   │   └── EditorialBriefingQuickstart.tsx # v3.0 4-beat cursor-highlight & screenshot collage composition
│   ├── themes/
│   │   └── lightThemes.ts                  # 9 rotatable editorial & light-mode palettes (L1–L9)
│   ├── components/
│   │   ├── BrandCorner.tsx                 # Screen-space corner badge
│   │   └── SubtitleBar.tsx                 # WordBoundary-synced rich subtitle pill
│   ├── Root.tsx
│   └── index.ts
├── scripts/
│   ├── build_episode.py                    # 4-stage master pipeline (TTS -> Stage images/clips -> Render -> FFmpeg -> QA)
│   ├── generate_audio.py                   # Edge-TTS WordBoundary timeline builder + clip/image asset resolver
│   ├── postprocess_ffmpeg.py               # 3-bus audio master + whoosh/pop/marker/click Foley SFX + cover extractor
│   └── qa_verify.py                        # Continuity / stillness / audio QA oracle + contact sheet
├── episodes/
│   ├── demo-quickstart/script.json
│   └── demo-editorial-briefing/script.json # v3.0 4-beat showcase (including cursor highlight + zoom_blur)
├── brand.example.json
├── package.json
└── requirements.txt
```

---

## Quick Start / 快速上手

```bash
npm install
pip install -r requirements.txt

# Typecheck
npm run typecheck

# Render the v3.0 Editorial Cursor-Highlight & Screenshot Collage showcase
npm run build:editorial

# Or render the classic quickstart demo
npm run build:demo

# Preview interactively in Remotion Studio
npm run studio
```

Outputs generated under `episodes/<your-episode>/output/`:
- `final_video.mp4` — `1920×1080`, 30fps, H.264 + AAC `-14 LUFS` (Voice + Procedural SFX + Ducked BGM)
- `cover.png` — Extracted opening cover frame
- `qa_contact_sheet.jpg` & `qa_report.json` — Automated visual & numeric continuity QA report

## License
[MIT](LICENSE)
