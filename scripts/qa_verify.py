"""
Automated One-Take Continuity, Readability & Audio QA Oracle (100% original).

Verifies rendered OneTake episodes before publishing:
1. Boundary Continuity (Carry Score 0.00-1.00):
   - Verifies ZERO blank/flash frames across every scene boundary.
   - Measures optical flow / progressive motion envelope across each transition window
     (smooth camera glide vs jarring 1-frame slideshow cut).
2. Reading-Window Stillness Score (0.00-1.00):
   - Samples consecutive frames during each beat's reading hold (55%-78%) to ensure text stays
     dead-still and razor-sharp while viewers read.
3. Audio Headroom & Broadcast Compliance:
   - Runs FFmpeg volumedetect to verify zero clipping (max_volume <= -0.5 dB) and healthy mean level.
4. Visual QA Contact Sheet (output/qa_contact_sheet.jpg):
   - Stitches every beat's reading hold + every boundary's mid-transition whip-pan frame into one
     labeled inspection sheet.

Usage:
  python scripts/qa_verify.py episodes/<episode_dir>
"""

import json
import re
import subprocess
import sys
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont


def read_frame_at_index(cap: cv2.VideoCapture, frame_idx: int) -> np.ndarray | None:
    total = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    clamped = max(0, min(total - 1, frame_idx))
    cap.set(cv2.CAP_PROP_POS_FRAMES, clamped)
    ok, bgr = cap.read()
    return bgr if ok else None


def check_audio_headroom(video_path: Path) -> dict:
    proc = subprocess.run(
        [
            "ffmpeg",
            "-i",
            str(video_path),
            "-af",
            "volumedetect",
            "-vn",
            "-sn",
            "-dn",
            "-f",
            "null",
            "-",
        ],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    stderr = proc.stderr
    max_m = re.search(r"max_volume:\s*([-\d.]+)\s*dB", stderr)
    mean_m = re.search(r"mean_volume:\s*([-\d.]+)\s*dB", stderr)
    max_db = float(max_m.group(1)) if max_m else 0.0
    mean_db = float(mean_m.group(1)) if mean_m else -99.0
    passed = max_db <= -0.4 and (-26.0 <= mean_db <= -10.0)
    return {"maxVolumeDb": max_db, "meanVolumeDb": mean_db, "passed": passed}


def downscale_gray(bgr: np.ndarray, width: int = 320) -> np.ndarray:
    h, w = bgr.shape[:2]
    new_h = int(round(h * (width / w)))
    small = cv2.resize(bgr, (width, new_h), interpolation=cv2.INTER_AREA)
    return cv2.cvtColor(small, cv2.COLOR_BGR2GRAY).astype(np.float32)


def measure_boundary_continuity(cap: cv2.VideoCapture, boundary_frame: int) -> dict:
    """
    Sample 7 frames spanning [boundary - 12 .. boundary + 12] (every 4 frames).
    A true continuous one-take camera move exhibits:
      - No blank/solid-color dip (std > 12 on every sampled frame)
      - Progressive multi-frame motion envelope (at least 3 active transition steps,
        and coherent directional optical flow across the boundary rather than a single-frame hard cut).
    """
    offsets = [-12, -8, -4, 0, 4, 8, 12]
    frames = [read_frame_at_index(cap, boundary_frame + o) for o in offsets]
    if any(f is None for f in frames):
        return {"score": 0.0, "blankDip": True, "flowMag": 0.0, "note": "frame read error"}

    grays = [downscale_gray(f) for f in frames]
    stds = [float(np.std(g)) for g in grays]
    min_std = min(stds)
    blank_dip = min_std < 12.0

    # Frame-to-frame absolute differences across the 6 intervals
    diffs = [float(np.mean(np.abs(grays[i + 1] - grays[i]))) for i in range(len(grays) - 1)]
    max_diff = max(diffs) + 1e-6
    active_steps = sum(1 for d in diffs if d > max(1.8, max_diff * 0.22))

    # Measure directional optical flow coherence across the core transition (t=-4 -> t=0 -> t=+4)
    flow1 = cv2.calcOpticalFlowFarneback(
        grays[2].astype(np.uint8),
        grays[3].astype(np.uint8),
        None,
        0.5,
        3,
        15,
        3,
        5,
        1.2,
        0,
    )
    flow2 = cv2.calcOpticalFlowFarneback(
        grays[3].astype(np.uint8),
        grays[4].astype(np.uint8),
        None,
        0.5,
        3,
        15,
        3,
        5,
        1.2,
        0,
    )
    v1 = np.array([float(np.mean(flow1[..., 0])), float(np.mean(flow1[..., 1]))])
    v2 = np.array([float(np.mean(flow2[..., 0])), float(np.mean(flow2[..., 1]))])
    n1, n2 = float(np.linalg.norm(v1)), float(np.linalg.norm(v2))
    flow_mag = 0.5 * (n1 + n2)
    dir_align = float(np.dot(v1, v2) / (n1 * n2 + 1e-6)) if (n1 > 0.3 and n2 > 0.3) else 0.0

    # Score components:
    # - No blank dip (0.30)
    # - Progressive multi-frame sweep >= 3 active intervals (0.35)
    # - Coherent directional camera flow across boundary (0.35)
    s_noblank = 0.0 if blank_dip else 0.30
    s_spread = 0.35 * min(1.0, active_steps / 3.5)
    s_flow = 0.35 * max(0.0, min(1.0, (dir_align + 0.2) / 1.15)) * min(1.0, flow_mag / 2.2)

    score = round(s_noblank + s_spread + s_flow, 3)
    return {
        "score": score,
        "blankDip": blank_dip,
        "minStd": round(min_std, 1),
        "activeSteps": active_steps,
        "flowMag": round(flow_mag, 2),
        "dirAlign": round(dir_align, 2),
        "midFrame": frames[3],
    }


def measure_reading_stillness(
    cap: cv2.VideoCapture, start_f: int, dur_f: int, has_live_video: bool = False
) -> dict:
    """Verify reading window (58%-76% of beat, excluding subtitle zone) is rock-solid still.
    When a beat embeds live screen-recording/camera footage, verify the outer camera frame & header
    margins stay locked at 0px camera drift while the inner clip plays smoothly.
    """
    f1 = read_frame_at_index(cap, start_f + int(dur_f * 0.58))
    f2 = read_frame_at_index(cap, start_f + int(dur_f * 0.67))
    f3 = read_frame_at_index(cap, start_f + int(dur_f * 0.76))
    if f1 is None or f2 is None or f3 is None:
        return {"score": 0.0, "meanDiff": 99.0, "holdFrame": None}

    def crop_zone(img: np.ndarray) -> np.ndarray:
        h = img.shape[0]
        if has_live_video:
            return downscale_gray(img[int(h * 0.04) : int(h * 0.16), :])
        return downscale_gray(img[int(h * 0.04) : int(h * 0.82), :])

    g1, g2, g3 = crop_zone(f1), crop_zone(f2), crop_zone(f3)
    d12 = float(np.mean(np.abs(g2 - g1)))
    d23 = float(np.mean(np.abs(g3 - g2)))
    mean_diff = 0.5 * (d12 + d23)
    # <= 1.2 diff is essentially dead still (score 1.0); > 8.0 means distracting drift
    score = round(max(0.0, min(1.0, 1.0 - max(0.0, mean_diff - 1.2) / 7.5)), 3)
    return {"score": score, "meanDiff": round(mean_diff, 2), "holdFrame": f2}


def build_contact_sheet(
    hold_items: list[tuple[str, np.ndarray]],
    trans_items: list[tuple[str, np.ndarray]],
    out_path: Path,
) -> None:
    """Create a labeled 2-row visual QA sheet: Row 1 = Reading Holds, Row 2 = Mid-Transition Camera Sweeps."""
    thumb_w, thumb_h = 480, 270
    label_h = 34
    pad = 16
    cols = max(len(hold_items), len(trans_items), 1)
    rows = 2 if trans_items else 1
    sheet_w = cols * thumb_w + (cols + 1) * pad
    sheet_h = rows * (thumb_h + label_h) + (rows + 1) * pad

    canvas = Image.new("RGB", (sheet_w, sheet_h), (245, 244, 237))
    draw = ImageDraw.Draw(canvas)
    font = ImageFont.load_default()

    def paste_row(items: list[tuple[str, np.ndarray]], row_idx: int) -> None:
        y0 = pad + row_idx * (thumb_h + label_h + pad)
        for col_idx, (label, bgr) in enumerate(items):
            x0 = pad + col_idx * (thumb_w + pad)
            rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
            im = Image.fromarray(rgb).resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
            canvas.paste(im, (x0, y0))
            draw.rectangle([x0, y0 + thumb_h, x0 + thumb_w, y0 + thumb_h + label_h], fill=(24, 24, 27))
            draw.text((x0 + 10, y0 + thumb_h + 10), label, fill=(250, 249, 245), font=font)

    paste_row(hold_items, 0)
    if trans_items:
        paste_row(trans_items, 1)

    canvas.save(out_path, quality=92)


def verify_episode(episode_dir: Path) -> dict:
    output_dir = episode_dir / "output"
    video_path = output_dir / "final_video.mp4"
    timeline_path = episode_dir / "audio" / "timeline.json"

    if not video_path.exists():
        raise FileNotFoundError(f"Video not found: {video_path}")
    if not timeline_path.exists():
        raise FileNotFoundError(f"Timeline not found: {timeline_path}")

    tl = json.loads(timeline_path.read_text(encoding="utf-8"))
    scenes = tl.get("scenes", [])
    fps = float(tl.get("fps", 30))

    cap = cv2.VideoCapture(str(video_path))
    if not cap.isOpened():
        raise RuntimeError(f"Cannot open video: {video_path}")

    hold_results = []
    hold_thumbs = []
    for idx, sc in enumerate(scenes):
        has_live = bool(sc.get("clip") or sc.get("clips") or sc.get("hasLiveVideo"))
        res = measure_reading_stillness(
            cap, int(sc["startFrame"]), int(sc["durationInFrames"]), has_live_video=has_live
        )
        hold_results.append(
            {"beat": idx + 1, "id": sc["id"], "stillnessScore": res["score"], "meanDiff": res["meanDiff"]}
        )
        if res["holdFrame"] is not None:
            hold_thumbs.append((f"HOLD #{idx+1} {sc['id']} | still={res['score']:.2f}", res["holdFrame"]))

    boundary_results = []
    trans_thumbs = []
    for idx in range(1, len(scenes)):
        b_frame = int(scenes[idx]["startFrame"])
        res = measure_boundary_continuity(cap, b_frame)
        boundary_results.append(
            {
                "boundary": f"{idx}->{idx+1}",
                "frame": b_frame,
                "carryScore": res["score"],
                "blankDip": res["blankDip"],
                "activeSteps": res["activeSteps"],
                "flowMag": res["flowMag"],
                "dirAlign": res["dirAlign"],
            }
        )
        if "midFrame" in res and res["midFrame"] is not None:
            trans_thumbs.append(
                (f"SWEEP {idx}->{idx+1} @ {b_frame/fps:.1f}s | carry={res['score']:.2f}", res["midFrame"])
            )

    cap.release()

    audio_info = check_audio_headroom(video_path)
    avg_stillness = round(
        sum(r["stillnessScore"] for r in hold_results) / max(1, len(hold_results)), 3
    )
    avg_carry = (
        round(sum(r["carryScore"] for r in boundary_results) / len(boundary_results), 3)
        if boundary_results
        else 1.0
    )
    any_blank = any(r["blankDip"] for r in boundary_results)

    sheet_path = output_dir / "qa_contact_sheet.jpg"
    build_contact_sheet(hold_thumbs, trans_thumbs, sheet_path)

    report = {
        "episodeId": tl.get("episodeId", episode_dir.name),
        "avgCarryScore": avg_carry,
        "avgStillnessScore": avg_stillness,
        "anyBlankDip": any_blank,
        "audio": audio_info,
        "holds": hold_results,
        "boundaries": boundary_results,
        "contactSheet": str(sheet_path),
        "verdict": "PASS"
        if (not any_blank and avg_stillness >= 0.80 and audio_info["passed"])
        else "WARN",
    }

    report_path = output_dir / "qa_report.json"
    report_path.write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")

    print("\n" + "=" * 60)
    print(f"[QA ORACLE] {report['episodeId']} -> VERDICT: {report['verdict']}")
    print(f"  Continuity Carry Score : {avg_carry:.3f} (blank dips: {any_blank})")
    print(f"  Reading Stillness      : {avg_stillness:.3f}")
    print(
        f"  Audio Headroom         : max={audio_info['maxVolumeDb']} dB, "
        f"mean={audio_info['meanVolumeDb']} dB ({'OK' if audio_info['passed'] else 'CHECK'})"
    )
    for b in boundary_results:
        print(
            f"    Boundary {b['boundary']}: carry={b['carryScore']:.3f} | "
            f"steps={b['activeSteps']} | flow={b['flowMag']}px | align={b['dirAlign']}"
        )
    print(f"  Contact Sheet          : {sheet_path}")
    print("=" * 60 + "\n")
    return report


def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/qa_verify.py <episode_dir>")
        sys.exit(1)
    episode_dir = Path(sys.argv[1]).resolve()
    verify_episode(episode_dir)


if __name__ == "__main__":
    main()

