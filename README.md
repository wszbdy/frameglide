# FrameGlide

**6-Genre × 30 Light-Paper Template Continuous-Camera, WebGL Zoom-Blur & Cursor-Annotated Video Engine** powered by **Remotion + `@remotion/effects` + Edge-TTS (`WordBoundary`) + Procedural Foley SFX + FFmpeg + Automated Continuity QA Oracle**.

**FrameGlide** 是一套面向开源项目拆解、科技快讯、原理科普与数据对比的**代码驱动动态视频引擎** —— 内置 **6 大题材严格分流的 30 套全浅色纸感硬影模板（`v3.5`）**、**80% 全幅 GitHub 仓库开场舞台**、纯 JSON 驱动通用合成器（`FrameGlideUniversal`）、WebGL 真径向模糊转场（`zoom_blur`）、鼠标划词点读简报系统（`v3.0`）以及渲染前防呆校验器（`validate_script.py`），一条命令将 JSON 脚本与真实截图/录屏渲染为 `-14 LUFS` 广电级成片。

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Version: 3.5.0](https://img.shields.io/badge/Version-3.5.0-red.svg)](CHANGELOG.md)

> **AI 助手 / 创作者选型必读**：直接查看 [**`TEMPLATE_PLAYBOOK.md`**](TEMPLATE_PLAYBOOK.md) — 内含 6 大题材一秒分流表、30 套模板完整 `props` 速查与可直接复制的 JSON 配方！

---

## What's New in v3.5 — 6 Genres × 30 Light-Paper Templates & Foolproof JSON Mode

1. **80% Full-Stage GitHub Hero Opener (`#01 github_repo_tour`)**:
   - Solves tiny/cropped repo screenshots once and for all: opens with an **80%+ screen-dominating browser window**, zero `objectFit: cover` cropping, in-place animated hand-drawn red circle + sticky note badge on Star counts, optional smooth in-frame vertical scrolling, and a hard-reserved `12.5%` bottom subtitle safe zone.
2. **All 30 Templates Strictly Organized Into 6 Content Genres (`src/onetake/templates/`)**:
   - **`github` (`#01–#06`)**: `github_repo_tour`, `github_snippet_deck`, `github_spotlight_crop`, `github_cursor_flyover`, `github_doc_park_pills`, `github_step_cards_3d`.
   - **`news` (`#07–#11`)**: `news_comic_duel` (hard-shadow VS duel + wavy underline quote), `news_vox_collage` (12fps stepped sunburst collage + red circles + stamps), `news_cursor_doc`, `news_scroll_brake`, `news_research_stack`.
   - **`knowledge` (`#12–#16`)**: `knowledge_whiteboard`, `knowledge_hub_map`, `knowledge_bezier_converge`, `knowledge_3d_roadmap`, `knowledge_blueprint_trace`.
   - **`data` (`#17–#21`)**: `data_before_after`, `data_nyt_chart`, `data_giant_stat`, `data_retro_gauge`, `data_timeline_travel`.
   - **`hook` (`#22–#26`)**: `hook_poster_slam`, `hook_light_flip`, `hook_error_retype`, `hook_slot_cycle`, `hook_comic_split`.
   - **`story` (`#27–#30`)**: `story_character_talk`, `story_archival_scrapbook`, `story_annual_review`, `story_sketch_to_color`.
3. **7 Cohesive Light-Paper Hard-Shadow Palettes (`L10–L16`)**:
   - `L10_comic_cream` (奶油点阵), `L11_mint_grid` (薄荷青), `L12_sky_notebook` (晴空蓝), `L13_editorial_ivory` (象牙白), `L14_apricot_pop` (柔杏桃), `L15_lilac_studio` (雾紫), `L16_vox_sunburst` (波普拼贴) — plus all classic `L1–L9` themes.
4. **Zero-TSX Universal Composition (`FrameGlideUniversal`) + Pre-Render Guardrail (`scripts/validate_script.py`)**:
   - Write a plain `script.json` with `"compositionId": "FrameGlideUniversal"` and `"genre": "github" | "news" | "knowledge" | "data" | "hook" | "story"`.
   - Step 0 automatically validates template IDs (with fuzzy typo hints), enforces the GitHub 80% opener rule, checks missing image/clip files, and warns on overly long captions before TTS/rendering starts.

---

## Camera Transitions (`whip_pan` · `arc_glide` · `zoom_push` · `zoom_blur`)

Set `"transition"` per scene in `script.json`:
- **`"whip_pan"` / `"arc_glide"` / `"zoom_push"`**: Continuous spatial world-canvas camera moves with mid-flight zoom dip, velocity blur, and glowing **Carry Conduit** rails.
- **`"zoom_blur"`**: True WebGL radial zoom-blur hard cut (`@remotion/effects` `zoomBlur` via `HtmlInCanvas`), peaking right on the beat boundary while keeping screen-space HUD (`BrandCorner`, `SubtitleBar`, progress bar) razor-sharp.

---

## Project Structure

```text
frameglide/
├── TEMPLATE_PLAYBOOK.md                    # 6-genre routing table & 30-template agent cheat sheet
├── CHANGELOG.md                            # Full version history (v2.0 -> v3.5)
├── src/
│   ├── onetake/
│   │   ├── templates/                      # v3.5 6-genre × 30 light-paper template library
│   │   │   ├── primitives.tsx              # SafeStageFrame, HardShadowCard, HandDrawnCircle, SlamStamp, 12fps step
│   │   │   ├── github.tsx                  # #01-#06 GitHub & Full-Stage Screenshots
│   │   │   ├── news.tsx                    # #07-#11 Breaking News, Rivalries & Evidence
│   │   │   ├── knowledge.tsx               # #12-#16 Pure Concepts, Flows & Architecture
│   │   │   ├── data.tsx                    # #17-#21 Benchmarks, Charts & Timelines
│   │   │   ├── hook.tsx                    # #22-#26 High-Retention Hooks & Listicles
│   │   │   ├── story.tsx                   # #27-#30 Stories, Archives & Hand-Drawn Craft
│   │   │   ├── registry.ts                 # 6-genre router, theme pools & forgiving alias resolver
│   │   │   └── index.ts
│   │   ├── UniversalTemplateVideo.tsx      # FrameGlideUniversal — Pure JSON-driven composition
│   │   ├── editorial.tsx                   # v3.0 Cursor-annotated document & screenshot collage suite
│   │   ├── footage.tsx                     # v2.5 Keynote device mockups & live-footage containers
│   │   ├── camera.ts / moves.ts            # Continuous camera math, zoom_blur & motion primitives
│   │   └── OneTakeStage.tsx                # Unified world canvas + HtmlInCanvas zoomBlur + HUD
│   ├── themes/
│   │   └── lightThemes.ts                  # 16 light-mode & paper-craft palettes (L1-L16)
│   ├── components/
│   │   ├── BrandCorner.tsx                 # Screen-space corner badge
│   │   └── SubtitleBar.tsx                 # WordBoundary-synced rich subtitle pill
│   ├── Root.tsx
│   └── index.ts
├── scripts/
│   ├── validate_script.py                  # Step 0 · Genre, template, asset & caption guardrail validator
│   ├── generate_audio.py                   # Step 1 · Edge-TTS WordBoundary timeline builder
│   ├── build_episode.py                    # Master 1-command pipeline (Validate -> TTS -> Render -> FFmpeg -> QA)
│   ├── postprocess_ffmpeg.py               # Step 3 · 3-bus -14 LUFS master + procedural Foley SFX + cover
│   └── qa_verify.py                        # Step 4 · Continuity, reading-stillness & audio QA oracle
├── episodes/
│   ├── demo-v35-all-genres/script.json     # v3.5 6-genre flagship showcase
│   ├── demo-editorial-briefing/script.json # v3.0 cursor-highlight showcase
│   └── demo-quickstart/script.json         # Classic quickstart demo
├── package.json
└── requirements.txt
```

---

## Quick Start / 快速上手

```bash
npm install
pip install -r requirements.txt

# 1. Typecheck
npm run typecheck

# 2. Validate a script before rendering
python scripts/validate_script.py episodes/demo-v35-all-genres

# 3. Render the v3.5 6-Genre × 30-Template showcase (end-to-end TTS + Render + FFmpeg + QA)
npm run build:v35

# Or preview interactively in Remotion Studio
npm run studio
```

Outputs generated under `episodes/<your-episode>/output/`:
- `final_video.mp4` — `1920×1080`, 30fps, H.264 + AAC `-14 LUFS` (Voice + Procedural Foley SFX + Ducked BGM)
- `cover.png` — Extracted opening cover frame
- `qa_contact_sheet.jpg` & `qa_report.json` — Automated visual & numeric continuity QA report

## License
[MIT](LICENSE)
