# FrameGlide

**Code-driven continuous-camera & hybrid live-footage motion video engine** powered by **Remotion + Keynote Device Mockups + Edge-TTS (`WordBoundary`) + Procedural Foley SFX + FFmpeg + Automated Continuity QA Oracle**.

**FrameGlide** 是一套面向开发者的**一镜到底 + 实拍/录屏混排代码视频引擎** —— 告别“淡入淡出翻 PPT”与“全屏生硬录屏”，通过单一连续空间摄影机、发布会级设备容器（Mac 悬浮窗 / 手机挖孔壳 / 自动局部推镜 / 斜切反色双屏对比）、8 套浅色杂志主题、程序化转场拟音与自动化连贯质检，一条命令将 JSON 脚本与原始视频素材合成为 `-14 LUFS` 广电级成片。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## What's New in v2.5 — Hybrid Live Footage & Keynote Mockup Suite

Drop raw screen recordings (`.mp4` / `.webm`) or camera hands-on clips into `episodes/<your-episode>/clips/` and reference `"clip"` or `"clips"` in `script.json` — FrameGlide automatically stages, decodes (`<OffthreadVideo>`), and frames them inside launch-film containers (`src/onetake/footage.tsx`):

- **`<MacWindowMockup>`**: Floating 2.5D window bezel with traffic-light chrome, live status pill, diffused elevation shadow, and edge-anchored **`<FloatingCalloutPills>`**.
- **`<ZoomSpotlight>`**: Timed smooth zoom-in pan magnifier (`xPct`, `yPct`, `scale`) that focuses onto small terminal or UI regions so mobile viewers can read every line effortlessly.
- **`<PhoneMockupFrame>` & `<DeviceCarouselTrack>`**: Punch-hole mobile bezel frames and 3-up / 5-up horizontal conveyor tracks with automatic center hero scale-up and bilingual captions.
- **`<DiagonalSplitStage>`**: Sharp diagonal daylight/AMOLED split-screen with pixel-accurate cross-boundary black/white inverted typography for side-by-side `Before vs. After` or `Light vs. Dark` comparisons.
- **`slotWipeStyle` (`src/onetake/moves.ts`)**: Crisp vertical slot-machine text reveal that locks solidly for reading stillness.
- **Live-Footage-Aware QA & TTS Resilience**: Automatic Edge-TTS stream truncation detection/retry, zero-gap opening subtitle anchoring, and outer-margin camera-lock verification when live video clips are playing inside a beat.

---

## Core Architecture / 核心能力

1. **Continuous Virtual Camera (`src/onetake/camera.ts`, `OneTakeStage.tsx`)**
   - Unified spatial world canvas where all beats coexist instead of cutting/fading to blank frames.
   - Deterministic camera curves (`whip_pan`, `zoom_push`, `arc_glide`) with half-beat anticipation, pre-warmed incoming beats, mid-flight zoom-out dip, and physical **Carry Conduit** rails + orbs linking Beat $N \to N+1$.
   - Velocity-coupled directional motion blur during fast sweeps, locking to **`0px` dead-still** inside reading windows so typography stays razor-sharp.
2. **Keynote Footage & Device Containers (`src/onetake/footage.tsx`)**
   - Seamlessly blends real `.mp4`/`.webm` screen recordings, camera hands-on shots, static screenshots, and interactive React graphics on the same continuous canvas.
3. **8 Light-Mode Editorial Palettes (`src/themes/lightThemes.ts`)**
   - Built-in rotatable light-mode theme system: `L1_claude`, `L2_editorial`, `L3_clay`, `L4_stripe`, `L5_mintlify`, `L6_miro`, `L7_apple`, `L8_blueprint`.
4. **WordBoundary Millisecond Subtitle Sync (`scripts/generate_audio.py`)**
   - Uses `edge-tts` `WordBoundary` events + character-level `SequenceMatcher` alignment (`-45ms` visual anticipation) + automatic stream integrity retry — zero drift across numbers, percentages, and bilingual terms.
5. **3-Bus Studio Audio & Procedural Foley SFX (`scripts/postprocess_ffmpeg.py`)**
   - Procedurally synthesizes copyright-free **opening impact**, **whip-pan airy whooshes** synced to beat boundaries, and **tactile card reveal pops** (`numpy` + `scipy`), mixed with EQ/compressed voice and sidechain-ducked 120 BPM electronic BGM → `-14 LUFS` H.264 `faststart` MP4 + automatic `cover.png`.
6. **Automated Continuity, Readability & Audio QA Oracle (`scripts/qa_verify.py`)**
   - Audits every rendered video automatically after build:
     - **Boundary Carry Score (`0.00–1.00`)**: optical-flow continuity & zero blank-frame dip guard.
     - **Reading-Window Stillness (`0.00–1.00`)**: verifies camera & typography stay dead-still while read (even when live video clips play inside device containers).
     - **Audio Peak Headroom**: verifies zero clipping (`max_volume <= -0.4 dB`).
     - **Visual Contact Sheet (`qa_contact_sheet.jpg`)**: stitches all reading holds (Row 1) + mid-sweep camera frames (Row 2) for instant visual review.

---

## Project Structure

```text
frameglide/
├── src/
│   ├── onetake/
│   │   ├── camera.ts                    # Deterministic continuous camera math & layouts
│   │   ├── moves.ts                     # Motion primitives (snapPop, slideInStyle, slotWipeStyle, countUp, barGrow)
│   │   ├── footage.tsx                  # v2.5 Keynote mockups, ZoomSpotlight, Carousel & DiagonalSplitStage
│   │   ├── OneTakeStage.tsx             # Unified world canvas + CarryRailsLayer + screen-space HUD
│   │   ├── OneTakeQuickstart.tsx        # Clean 3-beat 16:9 typography quickstart composition
│   │   └── HybridFootageQuickstart.tsx  # v2.5 3-beat hybrid live-clip & mockup showcase composition
│   ├── themes/
│   │   └── lightThemes.ts               # 8 rotatable light-mode design palettes (L1–L8)
│   ├── components/
│   │   ├── BrandCorner.tsx              # Screen-space corner badge
│   │   └── SubtitleBar.tsx              # WordBoundary-synced rich subtitle pill
│   ├── Root.tsx
│   └── index.ts
├── scripts/
│   ├── build_episode.py                 # 4-stage master pipeline (TTS -> Stage images/clips -> Render -> FFmpeg -> QA)
│   ├── generate_audio.py                # Edge-TTS WordBoundary timeline builder + clip asset resolver
│   ├── postprocess_ffmpeg.py            # 3-bus audio master + procedural Foley SFX + cover extractor
│   └── qa_verify.py                     # Continuity / stillness / audio QA oracle + contact sheet
├── episodes/
│   └── demo-quickstart/
│       └── script.json                  # Ready-to-render 16:9 example script
├── brand.example.json
├── package.json
└── requirements.txt
```

---

## Quick Start / 快速上手

### Prerequisites
- **Node.js** `>= 18` & **npm**
- **Python** `>= 3.10`
- **FFmpeg** & **FFprobe** on `PATH`

### Install
```bash
npm install
pip install -r requirements.txt
```

### Build the Quickstart Demo (Full 4-Stage Pipeline)
```bash
npm run build:demo
# Equivalent to:
# python scripts/build_episode.py episodes/demo-quickstart
```

### Embedding Real Screen Recordings or Camera Clips (v2.5)
1. Place raw `.mp4` / `.webm` clips inside `episodes/<your-episode>/clips/` (e.g. `terminal.mp4`, `phone_light.mp4`, `phone_dark.mp4`).
2. Reference `"clip": "terminal.mp4"` or `"clips": ["phone_light.mp4", "phone_dark.mp4"]` in your scene entries inside `script.json` (`"compositionId": "HybridFootageQuickstart"` or your custom composition).
3. Render with `python scripts/build_episode.py episodes/<your-episode>` — `stage_public_assets` automatically wires `scene.clipAsset` / `scene.clipAssets` into `<MacWindowMockup>`, `<PhoneMockupFrame>`, `<DeviceCarouselTrack>`, and `<DiagonalSplitStage>`.

Outputs generated under `episodes/<your-episode>/output/`:
- `final_video.mp4` — `1920×1080`, 30fps, H.264 + AAC `-14 LUFS` (Voice + Procedural SFX + Ducked BGM)
- `cover.png` — Extracted opening cover frame
- `qa_contact_sheet.jpg` & `qa_report.json` — Automated visual & numeric continuity QA report

### Preview Interactively in Remotion Studio
```bash
npm run studio
```

## License
[MIT](LICENSE)
