# OneTake Video Engine

**Code-driven, One-Take continuous-camera motion video engine** powered by **Remotion + Edge-TTS (`WordBoundary`) + Procedural Foley SFX + FFmpeg + Automated Continuity QA Oracle**.

**一镜到底的程序化代码视频引擎** —— 告别“淡入淡出翻 PPT”，用单一连续空间摄影机、视觉承接光轨、8 套浅色杂志主题、程序化转场拟音与自动化连贯质检，一条命令将 JSON 脚本渲染为 `-14 LUFS` 广电级成片。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

---

## Core Architecture / 核心能力

1. **Continuous One-Take Virtual Camera (`src/onetake/`)**
   - Unified spatial world canvas where all beats coexist instead of cutting/fading to blank frames.
   - Deterministic camera curves (`whip_pan`, `zoom_push`, `arc_glide`) with half-beat anticipation, mid-flight zoom-out dip, and physical **Carry Conduit** rails + orbs linking Beat $N \to N+1$.
   - Velocity-coupled directional motion blur during fast sweeps, locking to **`0px` dead-still** inside reading windows so typography stays razor-sharp.
2. **8 Light-Mode Editorial Palettes (`src/themes/lightThemes.ts`)**
   - Built-in daily-rotatable light-mode theme system: `L1_claude`, `L2_editorial`, `L3_clay`, `L4_stripe`, `L5_mintlify`, `L6_miro`, `L7_apple`, `L8_blueprint`.
3. **WordBoundary Millisecond Subtitle Sync (`scripts/generate_audio.py`)**
   - Uses `edge-tts` `WordBoundary` events + character-level `SequenceMatcher` alignment (`-45ms` visual anticipation) — zero drift across numbers, percentages, and bilingual terms.
4. **3-Bus Studio Audio & Procedural Foley SFX (`scripts/postprocess_ffmpeg.py`)**
   - Procedurally synthesizes copyright-free **opening impact**, **whip-pan airy whooshes** synced to beat boundaries, and **tactile card reveal pops** (`numpy` + `scipy`), mixed with EQ/compressed voice and sidechain-ducked 120 BPM electronic BGM → `-14 LUFS` H.264 `faststart` MP4 + automatic `cover.png`.
5. **Automated Continuity, Readability & Audio QA Oracle (`scripts/qa_verify.py`)**
   - Audits every rendered video automatically after build:
     - **Boundary Carry Score (`0.00–1.00`)**: optical-flow continuity & zero blank-frame dip guard.
     - **Reading-Window Stillness (`0.00–1.00`)**: verifies text stays dead-still while read.
     - **Audio Peak Headroom**: verifies zero clipping (`max_volume <= -0.4 dB`).
     - **Visual Contact Sheet (`qa_contact_sheet.jpg`)**: stitches all reading holds (Row 1) + mid-sweep camera frames (Row 2) for instant visual review.

---

## Project Structure

```text
onetake-video-engine/
├── src/
│   ├── onetake/
│   │   ├── camera.ts            # Deterministic continuous camera math & layouts
│   │   ├── moves.ts             # Measured motion primitives (snapPop, slideInStyle, countUp, barGrow)
│   │   ├── OneTakeStage.tsx     # Unified world canvas + CarryRailsLayer + screen-space HUD
│   │   └── OneTakeQuickstart.tsx# Clean 3-beat 16:9 quickstart composition
│   ├── themes/
│   │   └── lightThemes.ts       # 8 rotatable light-mode design palettes (L1–L8)
│   ├── components/
│   │   ├── BrandCorner.tsx      # Screen-space corner badge
│   │   └── SubtitleBar.tsx      # WordBoundary-synced rich subtitle pill
│   ├── Root.tsx
│   └── index.ts
├── scripts/
│   ├── build_episode.py         # 4-stage master pipeline (TTS -> Render -> FFmpeg -> QA)
│   ├── generate_audio.py        # Edge-TTS WordBoundary timeline builder
│   ├── postprocess_ffmpeg.py    # 3-bus audio master + procedural Foley SFX + cover extractor
│   └── qa_verify.py             # Continuity / stillness / audio QA oracle + contact sheet
├── episodes/
│   └── demo-quickstart/
│       └── script.json          # Ready-to-render 16:9 example script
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

Outputs generated under `episodes/demo-quickstart/output/`:
- `final_video.mp4` — `1920×1080`, 30fps, H.264 + AAC `-14 LUFS` (Voice + Procedural SFX + Ducked BGM)
- `cover.png` — Extracted opening cover frame
- `qa_contact_sheet.jpg` & `qa_report.json` — Automated visual & numeric continuity QA report

### Preview Interactively in Remotion Studio
```bash
npm run studio
```

---

## Creating a New Video
1. Copy `episodes/demo-quickstart/script.json` to `episodes/<your-episode>/script.json`.
2. Pick a light theme via `"lightThemeId"` (`L1_claude` through `L8_blueprint`) and customize `"narration"` & `"captions"`.
3. Compose your beats inside `<OneTakeStage>` (see `src/onetake/OneTakeQuickstart.tsx`).
4. Run `python scripts/build_episode.py episodes/<your-episode>`.

## License
[MIT](LICENSE)
