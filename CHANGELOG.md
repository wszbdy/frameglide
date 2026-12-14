# Changelog

All notable changes to **FrameGlide** are documented in this file.

---

## [3.5.0] - 2026-12-14

### Added — 6-Genre × 30 Light-Paper Templates, 80% GitHub Hero Opener & Agent Guardrails
- **30 Modular Light-Paper Templates Organized Strictly by 6 Content Genres** (`src/onetake/templates/`):
  - **Genre 1 · GitHub & Screenshots (`github.tsx`, `#01–#06`)**:
    - `#01 github_repo_tour` (`<RepoStageTour>`): **80% screen-dominating GitHub repo opener** with zero `objectFit: cover` cropping, in-place animated hand-drawn red circle + sticky note badge on Star counts, optional vertical smooth scroll inside the browser frame, and guaranteed `12.5%` bottom subtitle safe zone.
    - `#02 github_snippet_deck` (`<SnippetCutoutDeck>`), `#03 github_spotlight_crop` (`<SpotlightCropReader>`), `#04 github_cursor_flyover` (`<CursorFlyoverGrid>`), `#05 github_doc_park_pills` (`<DocParkLeftPills>`), `#06 github_step_cards_3d` (`<StepCards3D>`).
  - **Genre 2 · News, Rivalries & Evidence (`news.tsx`, `#07–#11`)**:
    - `#07 news_comic_duel` (`<ComicPaperDuel>`), `#08 news_vox_collage` (`<VoxCollageBoard>`), `#09 news_cursor_doc` (`<EditorialCursorDoc>`), `#10 news_scroll_brake` (`<ScrollBrakeFeed>`), `#11 news_research_stack` (`<ResearchPaperStack>`).
  - **Genre 3 · Concepts & Architecture (`knowledge.tsx`, `#12–#16`)**:
    - `#12 knowledge_whiteboard` (`<WhiteboardSketchFlow>`), `#13 knowledge_hub_map` (`<IntegrationHubMap>`), `#14 knowledge_bezier_converge` (`<BezierConvergePipe>`), `#15 knowledge_3d_roadmap` (`<Roadmap3DStage>`), `#16 knowledge_blueprint_trace` (`<BlueprintTraceCard>`).
  - **Genre 4 · Data, Benchmarks & Timelines (`data.tsx`, `#17–#21`)**:
    - `#17 data_before_after` (`<BeforeAfterSlider>`), `#18 data_nyt_chart` (`<NytTrendChart>`), `#19 data_giant_stat` (`<GiantStatBars>`), `#20 data_retro_gauge` (`<RetroGaugeMeter>`), `#21 data_timeline_travel` (`<TimelineTravelTrack>`).
  - **Genre 5 · Hooks & Listicles (`hook.tsx`, `#22–#26`)**:
    - `#22 hook_poster_slam` (`<VignelliPosterHook>`), `#23 hook_light_flip` (`<LightGoldFlipHook>`), `#24 hook_error_retype` (`<ErrorRetypeHook>`), `#25 hook_slot_cycle` (`<PillSlotCycleHook>`), `#26 hook_comic_split` (`<ComicPanelSplitHook>`).
  - **Genre 6 · Stories & Hand-Drawn Craft (`story.tsx`, `#27–#30`)**:
    - `#27 story_character_talk` (`<StorytimeMascotBeat>`), `#28 story_archival_scrapbook` (`<ArchivalScrapbook>`), `#29 story_annual_review` (`<WarmPaperAnnualCard>`), `#30 story_sketch_to_color` (`<SketchToColorWipe>`).
- **7 New Rotatable Light-Paper Hard-Shadow Themes (`L10–L16`)** in `src/themes/lightThemes.ts`:
  - `L10_comic_cream`, `L11_mint_grid`, `L12_sky_notebook`, `L13_editorial_ivory`, `L14_apricot_pop`, `L15_lilac_studio`, `L16_vox_sunburst`.
- **Shared Hand-Drawn & Paper-Craft Primitives** (`src/onetake/templates/primitives.tsx`):
  - `<SafeStageFrame>`, `<HardShadowCard>`, `<HandDrawnCircle>`, `<WavyUnderline>`, `<HighlighterSweep>`, `<SlamStamp>`, `<StickyNoteBadge>`, `steppedFrame` (12fps collage cadence inside smooth 30fps camera).
- **Pure JSON-Driven Universal Composition (`FrameGlideUniversal`) & 6-Genre Registry**:
  - `src/onetake/templates/registry.ts` & `src/onetake/UniversalTemplateVideo.tsx` let AI agents and creators assemble full videos across all 6 genres purely via `script.json` with automatic genre-aware theme rotation and forgiving template alias resolution.
- **Pre-Render Guardrail Validator (`scripts/validate_script.py`)**:
  - Integrated as Step 0 in `scripts/build_episode.py` to catch unknown template IDs (with fuzzy suggestions), enforce the GitHub 80% opener rule, validate image/clip assets, and check mobile caption lengths before TTS & rendering.
- **Agent-Friendly Playbook (`TEMPLATE_PLAYBOOK.md`)**:
  - One-page 6-genre routing table, 5 anti-mistake rules, 30-template prop reference, and copy-paste JSON starter recipes.
- **All-Genres Verified Demo (`episodes/demo-v35-all-genres`)**:
  - 6-scene showcase spanning all 6 genres with full Edge-TTS, FFmpeg `-14 LUFS` mastering, and `qa_verify.py` PASS verification.

---

## [3.0.0] - 2026-12-11

### Added — Editorial Cursor-Highlighting, Screenshot Collage & WebGL Radial Zoom-Blur
- **WebGL Radial Zoom-Blur Hard Cut (`zoom_blur`)**: Powered by `@remotion/effects/zoom-blur` inside `HtmlInCanvas`, peaking cleanly across beat boundaries while keeping screen-space HUD and subtitles sharp.
- **Editorial Briefing Toolkit (`src/onetake/editorial.tsx`)**:
  - `<AnimatedCursor>` (Arrow / I-Beam / Hand choreography with white halo & click pulse ring).
  - `<PaperDocumentStage>` & `<ScreenshotAnnotator>` for 2.5D document dive-in, synchronized yellow marker sweeps, `<VerdictStampBadge>`, and `<FloatingAuditCard>`.
  - `<StackedScreenshotCollage>`, `<SocialQuoteCutout>`, `<DualConsoleSplitBoard>`, `<ViewfinderCropMarks>`, `<EyebrowHeader>`, and `<MaskingTapeBadge>`.
- **Editorial Palette & Tactile Foley**: Added `L9_editorial_paper` theme and procedural felt-marker brush swipes + trackpad micro-clicks in `scripts/postprocess_ffmpeg.py`.
- Added `EditorialBriefingQuickstart` composition and `episodes/demo-editorial-briefing`.

---

## [2.5.0] - 2026-12-03

### Added — Hybrid Live-Footage & Keynote Device Containers
- Added `src/onetake/footage.tsx` with `<MacWindowMockup>`, `<ZoomSpotlight>`, `<FloatingCalloutPills>`, `<PhoneMockupFrame>`, `<DeviceCarouselTrack>`, and `<DiagonalSplitStage>`.
- Added `HybridFootageQuickstart` composition and automatic `clips/` staging in `scripts/build_episode.py` and `scripts/generate_audio.py`.

---

## [2.0.0] - 2026-12-01

### Added — Initial Release of FrameGlide Continuous-Camera Engine
- Single continuous world-canvas spatial camera (`src/onetake/camera.ts`, `src/onetake/OneTakeStage.tsx`) with `whip_pan`, `arc_glide`, `zoom_push`, and glowing Carry Conduit rails.
- Measured reading-stillness motion primitives (`src/onetake/moves.ts`) and 8 light themes (`L1_claude`–`L8_blueprint`).
- End-to-end 4-stage Python pipeline: Edge-TTS `WordBoundary` millisecond caption sync → Remotion headless render → FFmpeg 3-bus audio mastering (`-14 LUFS` with procedural Foley SFX & sidechain-ducked BGM) → Automated Continuity & Reading-Stillness QA Oracle (`scripts/qa_verify.py`).
