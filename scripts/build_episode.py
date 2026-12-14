"""
Master one-click FrameGlide video builder:
  script.json (+ optional assets) -> Edge-TTS audio & WordBoundary timeline
  -> Remotion continuous-camera render
  -> FFmpeg 3-bus audio master (Voice + Procedural SFX + Sidechain-Ducked BGM) & cover extraction
  -> Automated Continuity, Stillness & Audio QA Verification

Usage:
  python scripts/build_episode.py episodes/demo-quickstart
"""

import json
import shutil
import subprocess
import sys
from pathlib import Path


def stage_public_assets(project_root: Path, episode_dir: Path) -> None:
    """Copy episode images, live/screen-recorded clips & audio into public/episode/ for staticFile()."""
    public_ep = project_root / "public" / "episode"
    if public_ep.exists():
        shutil.rmtree(public_ep)
    (public_ep / "images").mkdir(parents=True, exist_ok=True)
    (public_ep / "clips").mkdir(parents=True, exist_ok=True)
    (public_ep / "audio").mkdir(parents=True, exist_ok=True)

    src_images = episode_dir / "images"
    if src_images.exists():
        for f in src_images.iterdir():
            if f.is_file():
                shutil.copy2(f, public_ep / "images" / f.name)

    src_clips = episode_dir / "clips"
    if src_clips.exists():
        for f in src_clips.iterdir():
            if f.is_file():
                shutil.copy2(f, public_ep / "clips" / f.name)

    src_audio = episode_dir / "audio"
    if src_audio.exists():
        for f in src_audio.iterdir():
            if f.is_file():
                shutil.copy2(f, public_ep / "audio" / f.name)

    # Also stage optional brand assets into public/brand/
    src_brand = project_root / "assets" / "brand"
    public_brand = project_root / "public" / "brand"
    if src_brand.exists():
        public_brand.mkdir(parents=True, exist_ok=True)
        for f in src_brand.iterdir():
            if f.is_file():
                shutil.copy2(f, public_brand / f.name)


def run_step(cmd: list[str], cwd: Path, title: str) -> None:
    print(f"\n{'=' * 60}\n[PIPELINE] {title}\n{'=' * 60}")
    result = subprocess.run(cmd, cwd=str(cwd))
    if result.returncode != 0:
        raise RuntimeError(f"Pipeline step failed: {title} (exit {result.returncode})")


def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/build_episode.py <episode_dir>")
        sys.exit(1)

    project_root = Path(__file__).resolve().parent.parent
    episode_dir = Path(sys.argv[1])
    if not episode_dir.is_absolute():
        episode_dir = (project_root / episode_dir).resolve()

    script_data = json.loads((episode_dir / "script.json").read_text(encoding="utf-8"))
    composition_id = script_data.get("compositionId", "OneTakeQuickstart")
    width = script_data.get("width", 1080)
    height = script_data.get("height", 1920)

    output_dir = episode_dir / "output"
    output_dir.mkdir(parents=True, exist_ok=True)

    # Step 0: Guardrail validation (catches genre/template typos & missing assets before TTS)
    if "--skip-validate" not in sys.argv:
        run_step(
            [sys.executable, str(project_root / "scripts" / "validate_script.py"), str(episode_dir)],
            cwd=project_root,
            title="Step 0/4 · Script, Genre & Asset Guardrail Validation",
        )

    # Step 1: Edge-TTS voiceover & WordBoundary frame-accurate timeline
    run_step(
        [sys.executable, str(project_root / "scripts" / "generate_audio.py"), str(episode_dir)],
        cwd=project_root,
        title="Step 1/4 · Edge-TTS Voiceover & WordBoundary Timeline Alignment",
    )

    # Stage images & audio into public/episode/
    stage_public_assets(project_root, episode_dir)

    # Step 2: Remotion headless video rendering
    timeline_json = episode_dir / "audio" / "timeline.json"
    raw_mp4 = output_dir / "raw_remotion.mp4"
    npx_cmd = "npx.cmd" if sys.platform == "win32" else "npx"
    run_step(
        [
            npx_cmd,
            "remotion",
            "render",
            "src/index.ts",
            composition_id,
            str(raw_mp4),
            f"--props={timeline_json}",
        ],
        cwd=project_root,
        title=f"Step 2/4 · Remotion Rendering [{composition_id}] ({width}x{height})",
    )

    # Step 3: FFmpeg mixing (Voice + Event Foley SFX + Ducked BGM), loudness mastering & cover extraction
    run_step(
        [sys.executable, str(project_root / "scripts" / "postprocess_ffmpeg.py"), str(episode_dir)],
        cwd=project_root,
        title="Step 3/4 · FFmpeg Audio Mastering (Voice + SFX + BGM) & Cover Extraction",
    )

    # Step 4: Automated Continuity, Reading-Stillness & Audio QA Oracle + Contact Sheet
    if "--skip-qa" not in sys.argv:
        run_step(
            [sys.executable, str(project_root / "scripts" / "qa_verify.py"), str(episode_dir)],
            cwd=project_root,
            title="Step 4/4 · Automated Continuity, Reading-Stillness & Audio QA Verification",
        )

    print(f"\n{'=' * 60}")
    print("[SUCCESS] FrameGlide episode ready for upload!")
    print(f"  Video : {output_dir / 'final_video.mp4'}")
    print(f"  Cover : {output_dir / 'cover.png'}")
    print(f"  QA    : {output_dir / 'qa_contact_sheet.jpg'}")
    print(f"  Copy  : {output_dir / 'post_copy.md'}")
    print(f"{'=' * 60}\n")


if __name__ == "__main__":
    main()



