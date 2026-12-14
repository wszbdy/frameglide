"""
Edge-TTS audio generator & word-boundary-exact timeline builder for OneTake auto-video workflow.
Uses Edge-TTS WordBoundary events for millisecond-accurate subtitle synchronization (zero drift
even across punctuation pauses, numbers, and percentages like 80%/20%).
"""

import asyncio
import difflib
import json
import math
import re
import subprocess
import sys
from pathlib import Path

import edge_tts


SCENE_GAP_SEC = 0.28  # Natural breathing room between scenes
SCENE_LEAD_IN_SEC = 0.12  # Slight visual lead-in before voice starts
OUTRO_TAIL_SEC = 0.75  # Extra hold at end of video
CAPTION_ANTICIPATION_MS = 45  # Show next subtitle ~45ms before voice speaks for crisp feel


def get_audio_duration_sec(audio_path: Path) -> float:
    cmd = [
        "ffprobe",
        "-v",
        "error",
        "-show_entries",
        "format=duration",
        "-of",
        "default=noprint_wrappers=1:nokey=1",
        str(audio_path),
    ]
    out = subprocess.check_output(cmd, text=True).strip()
    return float(out)


def normalize_for_match(text: str) -> str:
    """Strip markdown bold markers and punctuation/whitespace for character-level alignment."""
    stripped = text.replace("**", "")
    stripped = re.sub(r"[，。！？、；：“”‘’「」《》…—\-\s,.!?;:'\"()（）]", "", stripped)
    return stripped.lower()


def align_captions_with_word_boundaries(
    caption_lines: list[str],
    total_ms: int,
    lead_in_ms: int,
    word_boundaries: list[dict],
) -> list[dict]:
    """
    Map each caption line onto exact Edge-TTS WordBoundary timestamps.
    Each normalized character in the WordBoundary stream carries its exact word start/end ms.
    Sequential alignment via SequenceMatcher maps every caption line to its exact spoken start time.
    """
    if not caption_lines:
        return []

    # Build character-level timeline from WordBoundary events
    wb_chars: list[str] = []
    wb_char_start_ms: list[int] = []
    wb_char_end_ms: list[int] = []

    for wb in word_boundaries:
        token = normalize_for_match(wb.get("text", ""))
        if not token:
            continue
        start_ms = int(round(wb["offset"] / 10_000))
        dur_ms = max(1, int(round(wb["duration"] / 10_000)))
        n = len(token)
        for i, ch in enumerate(token):
            wb_chars.append(ch)
            c_start = start_ms + int(round((dur_ms * i) / n))
            c_end = start_ms + int(round((dur_ms * (i + 1)) / n))
            wb_char_start_ms.append(c_start)
            wb_char_end_ms.append(c_end)

    # Fallback if Edge-TTS returned no word boundaries at all
    if not wb_chars:
        speech_span_ms = max(total_ms - lead_in_ms - 120, 400)
        weights = [max(len(normalize_for_match(line)), 1) for line in caption_lines]
        total_w = sum(weights)
        aligned = []
        cursor = lead_in_ms
        for idx, (line, w) in enumerate(zip(caption_lines, weights)):
            seg_ms = int(round(speech_span_ms * (w / total_w)))
            end_ms = total_ms - 60 if idx == len(caption_lines) - 1 else cursor + max(seg_ms, 280)
            aligned.append({"text": line, "startMs": cursor, "endMs": end_ms})
            cursor = end_ms
        return aligned

    # Build concatenated normalized caption string and line character spans
    cap_spans: list[tuple[int, int]] = []
    cap_chars_list: list[str] = []
    pos = 0
    for line in caption_lines:
        norm = normalize_for_match(line)
        cap_spans.append((pos, pos + len(norm)))
        cap_chars_list.append(norm)
        pos += len(norm)

    cap_str = "".join(cap_chars_list)
    wb_str = "".join(wb_chars)

    # Align caption chars -> WordBoundary chars
    matcher = difflib.SequenceMatcher(None, cap_str, wb_str, autojunk=False)
    cap_to_wb_start: list[int | None] = [None] * len(cap_str)
    cap_to_wb_end: list[int | None] = [None] * len(cap_str)

    for block in matcher.get_matching_blocks():
        for offset in range(block.size):
            ci = block.a + offset
            wi = block.b + offset
            cap_to_wb_start[ci] = wb_char_start_ms[wi]
            cap_to_wb_end[ci] = wb_char_end_ms[wi]

    # Resolve exact spoken start/end for each caption line
    raw_starts: list[int] = []
    raw_ends: list[int] = []
    last_known_end = wb_char_start_ms[0]

    for line_idx, (c_start, c_end) in enumerate(cap_spans):
        matched_starts = [t for t in cap_to_wb_start[c_start:c_end] if t is not None]
        matched_ends = [t for t in cap_to_wb_end[c_start:c_end] if t is not None]

        if matched_starts:
            s_ms = matched_starts[0]
            e_ms = matched_ends[-1]
        else:
            s_ms = last_known_end
            e_ms = min(total_ms - lead_in_ms, s_ms + 800)

        raw_starts.append(s_ms)
        raw_ends.append(e_ms)
        last_known_end = max(last_known_end, e_ms)

    # Build clean, contiguous display intervals with slight anticipation so subtitles NEVER lag speech
    aligned: list[dict] = []
    for idx, line in enumerate(caption_lines):
        if idx == 0:
            display_start = max(0, min(lead_in_ms, lead_in_ms + raw_starts[0] - CAPTION_ANTICIPATION_MS))
        else:
            # Switch cleanly right before this line's first spoken syllable
            target_switch = lead_in_ms + raw_starts[idx] - CAPTION_ANTICIPATION_MS
            prev_start = aligned[idx - 1]["startMs"]
            display_start = max(prev_start + 150, target_switch)
            aligned[idx - 1]["endMs"] = display_start

        if idx == len(caption_lines) - 1:
            # Hold final caption slightly after last syllable finishes
            display_end = min(total_ms, max(lead_in_ms + raw_ends[idx] + 240, display_start + 350))
        else:
            display_end = max(display_start + 200, lead_in_ms + raw_ends[idx])

        aligned.append(
            {
                "text": line,
                "startMs": int(display_start),
                "endMs": int(display_end),
            }
        )

    return aligned


async def synthesize_scene(
    text: str,
    voice: str,
    rate: str,
    pitch: str,
    output_mp3: Path,
) -> list[dict]:
    communicate = edge_tts.Communicate(
        text=text,
        voice=voice,
        rate=rate,
        pitch=pitch,
        boundary="WordBoundary",
    )
    boundaries: list[dict] = []
    with open(output_mp3, "wb") as f:
        async for chunk in communicate.stream():
            if chunk["type"] == "audio":
                f.write(chunk["data"])
            elif chunk["type"] == "WordBoundary":
                boundaries.append(
                    {
                        "offset": chunk.get("offset", 0),
                        "duration": chunk.get("duration", 0),
                        "text": chunk.get("text", ""),
                    }
                )
    return boundaries


async def build_audio_timeline(episode_dir: Path) -> Path:
    script_path = episode_dir / "script.json"
    if not script_path.exists():
        raise FileNotFoundError(f"Missing script.json at {script_path}")

    script = json.loads(script_path.read_text(encoding="utf-8"))
    audio_dir = episode_dir / "audio"
    audio_dir.mkdir(parents=True, exist_ok=True)

    fps = int(script.get("fps", 30))
    voice = script.get("voice", "zh-CN-YunjianNeural")
    rate = script.get("voiceRate", "+8%")
    pitch = script.get("voicePitch", "+0Hz")

    timeline_scenes = []
    current_frame = 0

    scenes = script["scenes"]
    for idx, scene in enumerate(scenes):
        scene_id = scene["id"]
        narration = scene["narration"].strip()
        mp3_name = f"{scene_id}.mp3"
        mp3_path = audio_dir / mp3_name

        print(f"[TTS] ({idx + 1}/{len(scenes)}) Generating {mp3_name} ({voice}, {rate}, WordBoundary)...")
        audio_dur_sec = 0.0
        boundaries: list[dict] = []
        for attempt in range(1, 4):
            boundaries = await synthesize_scene(
                text=narration,
                voice=voice,
                rate=rate,
                pitch=pitch,
                output_mp3=mp3_path,
            )
            audio_dur_sec = get_audio_duration_sec(mp3_path)
            expected_sec = (
                max((wb["offset"] + wb["duration"]) / 10_000_000 for wb in boundaries)
                if boundaries
                else 0.0
            )
            if audio_dur_sec >= max(0.5, expected_sec - 0.65):
                break
            print(
                f"      [WARN] Truncated TTS stream detected (got {audio_dur_sec:.2f}s vs expected {expected_sec:.2f}s), retrying ({attempt}/3)..."
            )
            await asyncio.sleep(0.8)
        is_last = idx == len(scenes) - 1
        tail_sec = OUTRO_TAIL_SEC if is_last else SCENE_GAP_SEC
        total_scene_sec = SCENE_LEAD_IN_SEC + audio_dur_sec + tail_sec
        duration_frames = int(math.ceil(total_scene_sec * fps))

        lead_in_frames = int(round(SCENE_LEAD_IN_SEC * fps))
        lead_in_ms = int(round(SCENE_LEAD_IN_SEC * 1000))
        total_ms = int(round((duration_frames / fps) * 1000))

        raw_captions = scene.get("captions")
        if not raw_captions:
            raw_captions = [
                part.strip()
                for part in re.split(r"[，。！？；]", narration)
                if part.strip()
            ]

        aligned_captions = align_captions_with_word_boundaries(
            caption_lines=raw_captions,
            total_ms=total_ms,
            lead_in_ms=lead_in_ms,
            word_boundaries=boundaries,
        )

        enriched_scene = dict(scene)
        enriched_scene["startFrame"] = current_frame
        enriched_scene["durationInFrames"] = duration_frames
        enriched_scene["audioDelayFrames"] = lead_in_frames
        enriched_scene["audioFile"] = f"episode/audio/{mp3_name}"
        enriched_scene["audioDurationSec"] = round(audio_dur_sec, 3)
        enriched_scene["timedCaptions"] = aligned_captions

        if scene.get("image"):
            enriched_scene["imageAsset"] = f"episode/images/{scene['image']}"

        if scene.get("clip"):
            enriched_scene["clipAsset"] = f"episode/clips/{scene['clip']}"

        if scene.get("clips"):
            enriched_scene["clipAssets"] = [f"episode/clips/{c}" for c in scene["clips"]]

        timeline_scenes.append(enriched_scene)
        current_frame += duration_frames
        print(
            f"      -> audio={audio_dur_sec:.2f}s | words={len(boundaries)} | scene={duration_frames} frames ({duration_frames/fps:.2f}s)"
        )
        for cap in aligned_captions:
            print(f"         [{cap['startMs']:5d}ms -> {cap['endMs']:5d}ms] {cap['text']}")

    timeline = {
        "episodeId": script["episodeId"],
        "compositionId": script.get("compositionId", "OneTakeVideo"),
        "genre": script.get("genre"),
        "lightThemeId": script.get("lightThemeId"),
        "rotationIndex": script.get("rotationIndex", 0),
        "seriesName": script.get("seriesName", "FrameGlide"),
        "episodeNumber": script.get("episodeNumber", "EP.01"),
        "title": script["title"],
        "subtitle": script.get("subtitle", ""),
        "fps": fps,
        "width": int(script.get("width", 1080)),
        "height": int(script.get("height", 1920)),
        "totalDurationInFrames": current_frame,
        "totalDurationSec": round(current_frame / fps, 2),
        "scenes": timeline_scenes,
    }

    timeline_path = audio_dir / "timeline.json"
    timeline_path.write_text(
        json.dumps(timeline, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(
        f"[TTS] Done! Total duration: {timeline['totalDurationSec']}s ({current_frame} frames)"
    )
    print(f"[TTS] Timeline saved -> {timeline_path}")
    return timeline_path


def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/generate_audio.py <episode_dir>")
        sys.exit(1)
    episode_dir = Path(sys.argv[1]).resolve()
    asyncio.run(build_audio_timeline(episode_dir))


if __name__ == "__main__":
    main()


