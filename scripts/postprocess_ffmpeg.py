"""
FFmpeg post-production pipeline for OneTake short videos (v2.0 One-Take Audio Engine):
1. Synthesizes a subtle, studio-clean electronic/ambient background bed if no custom BGM exists.
2. Procedurally synthesizes studio-clean, copyright-free Event Foley SFX (opening chime/thud,
   camera whip-pan airy whooshes synced to beat boundaries, subtle tactile reveal pops) from timeline.json.
3. Mixes Voice + Event SFX + Sidechain-Ducked BGM (BGM dips under voice & SFX).
4. Applies OneTake-optimized EBU R128 loudness normalization (-14 LUFS) and crisp H.264/AAC encoding.
5. Extracts a crisp cover image from the opening Hook peak frame & exports post_copy.md.
"""

import json
import math
import subprocess
import sys
import wave
from pathlib import Path

import numpy as np
from scipy import signal


def run_cmd(cmd: list[str], label: str) -> None:
    print(f"[FFmpeg] {label}...")
    proc = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace")
    if proc.returncode != 0:
        print(proc.stderr)
        raise RuntimeError(f"Command failed ({label}): exit code {proc.returncode}")


def get_media_duration(path: Path) -> float:
    out = subprocess.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_entries",
            "format=duration",
            "-of",
            "default=noprint_wrappers=1:nokey=1",
            str(path),
        ],
        text=True,
    ).strip()
    return float(out)


def _add_mono_to_stereo(
    buf: np.ndarray, mono: np.ndarray, start_sample: int, pan: float = 0.0, gain: float = 1.0
) -> None:
    """Place a mono SFX snippet into stereo buffer [N, 2] with equal-power panning (-1..+1)."""
    if start_sample >= buf.shape[0] or start_sample + mono.shape[0] <= 0:
        return
    src_start = max(0, -start_sample)
    dst_start = max(0, start_sample)
    length = min(mono.shape[0] - src_start, buf.shape[0] - dst_start)
    if length <= 0:
        return
    angle = (pan + 1.0) * (math.pi / 4.0)
    g_l = math.cos(angle) * gain
    g_r = math.sin(angle) * gain
    seg = mono[src_start : src_start + length]
    buf[dst_start : dst_start + length, 0] += seg * g_l
    buf[dst_start : dst_start + length, 1] += seg * g_r


def _synth_whoosh(sr: int, duration: float = 0.56, seed: int = 42) -> np.ndarray:
    """Silky, airy cinematic whip-pan whoosh with smooth bandpass sweep and subtle landing sub-thump."""
    n = int(sr * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    rng = np.random.default_rng(seed)
    noise = rng.standard_normal(n)

    # Smooth bell envelope peaking slightly past center (matches camera whip-pan peak)
    env = np.sin(math.pi * (t / duration)) ** 1.8

    # Split into low-mid body + airy top shimmer for organic film whoosh (no harsh hiss)
    sos_body = signal.butter(3, [220, 1450], btype="bandpass", fs=sr, output="sos")
    sos_air = signal.butter(2, [1200, 3600], btype="bandpass", fs=sr, output="sos")
    body = signal.sosfilt(sos_body, noise) * env
    air = signal.sosfilt(sos_air, noise) * (np.sin(math.pi * np.clip((t - 0.05) / (duration - 0.05), 0, 1)) ** 2.4)

    # Gentle damped sub-thump right at arrival (~72% through whoosh)
    hit_t = np.maximum(0.0, t - duration * 0.68)
    hit_mask = (t >= duration * 0.68).astype(np.float64)
    freq_drop = 98.0 * np.exp(-hit_t * 14.0) + 46.0
    phase = 2.0 * math.pi * np.cumsum(freq_drop) / sr
    sub_thump = np.sin(phase) * np.exp(-hit_t * 22.0) * hit_mask * 0.34

    out = body * 0.52 + air * 0.22 + sub_thump
    peak = np.max(np.abs(out)) + 1e-9
    return (out / peak) * 0.72


def _synth_soft_pop(sr: int, pitch_hz: float = 620.0) -> np.ndarray:
    """Clean, minimalist Apple/Linear-style tactile UI pop for card reveals."""
    duration = 0.11
    n = int(sr * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    freq = pitch_hz * np.exp(-t * 18.0) + pitch_hz * 0.45
    phase = 2.0 * math.pi * np.cumsum(freq) / sr
    env = np.exp(-t * 44.0) * (1.0 - np.exp(-t * 420.0))
    tone = (np.sin(phase) + 0.25 * np.sin(2.0 * phase)) * env
    peak = np.max(np.abs(tone)) + 1e-9
    return (tone / peak) * 0.36


def _synth_open_hit(sr: int) -> np.ndarray:
    """Crisp, warm opening accent hit + subtle glass fifth harmonic at t=0.06s."""
    duration = 0.42
    n = int(sr * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    attack = 1.0 - np.exp(-t * 180.0)
    sub = np.sin(2 * math.pi * (82.0 * np.exp(-t * 7.0) + 55.0) * t) * np.exp(-t * 11.0) * 0.55
    chime = (
        0.24 * np.sin(2 * math.pi * 523.25 * t) * np.exp(-t * 9.5)
        + 0.16 * np.sin(2 * math.pi * 783.99 * t) * np.exp(-t * 12.0)
    )
    out = (sub + chime) * attack
    peak = np.max(np.abs(out)) + 1e-9
    return (out / peak) * 0.65


def _synth_cursor_click(sr: int) -> np.ndarray:
    """Crisp tactile trackpad micro-click for cursor point & selection lock."""
    duration = 0.045
    n = int(sr * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    click = (
        np.sin(2.0 * math.pi * (1950.0 * np.exp(-t * 95.0) + 620.0) * t)
        * np.exp(-t * 130.0)
        * (1.0 - np.exp(-t * 1400.0))
    )
    peak = np.max(np.abs(click)) + 1e-9
    return (click / peak) * 0.34


def _synth_marker_swipe(sr: int, duration: float = 0.34, seed: int = 77) -> np.ndarray:
    """Soft felt-tip highlighter brush sweep synced to I-beam yellow marker reveal."""
    n = int(sr * duration)
    t = np.linspace(0.0, duration, n, endpoint=False)
    rng = np.random.default_rng(seed)
    noise = rng.standard_normal(n)
    sos = signal.butter(2, [1500, 4400], btype="bandpass", fs=sr, output="sos")
    env = np.sin(math.pi * (t / duration)) ** 1.3
    brush = signal.sosfilt(sos, noise) * env
    peak = np.max(np.abs(brush)) + 1e-9
    return (brush / peak) * 0.20


def generate_event_sfx_track(
    episode_dir: Path, output_dir: Path, duration_sec: float, sr: int = 48000
) -> Path | None:
    """Synthesize frame-accurate stereo Event Foley SFX track from audio/timeline.json."""
    timeline_path = episode_dir / "audio" / "timeline.json"
    if not timeline_path.exists():
        return None

    tl = json.loads(timeline_path.read_text(encoding="utf-8"))
    fps = float(tl.get("fps", 30))
    scenes = tl.get("scenes", [])
    if not scenes:
        return None

    total_samples = int(math.ceil((duration_sec + 0.5) * sr))
    buf = np.zeros((total_samples, 2), dtype=np.float64)

    # 1. Opening hook accent hit at 60ms (acoustic thumb-stopper)
    open_hit = _synth_open_hit(sr)
    _add_mono_to_stereo(buf, open_hit, int(0.06 * sr), pan=0.0, gain=0.65)

    # 2. Scene-boundary whip-pan whooshes (aligned to OneTakeStage half-beat anticipation)
    for idx, scene in enumerate(scenes):
        start_sec = float(scene.get("startFrame", 0)) / fps
        if idx > 0:
            # Transition starts ~0.30s before boundary, peaks right around boundary
            whoosh = _synth_whoosh(sr, duration=0.58, seed=100 + idx)
            pan = -0.18 if idx % 2 == 1 else 0.18
            whoosh_start = max(0, int((start_sec - 0.30) * sr))
            _add_mono_to_stereo(buf, whoosh, whoosh_start, pan=pan, gain=0.72)

        # 3. Subtle tactile UI pop on initial card settle inside each beat
        pop_time = start_sec + (0.48 if idx == 0 else 0.55)
        pop = _synth_soft_pop(sr, pitch_hz=580.0 + (idx % 3) * 70.0)
        _add_mono_to_stereo(buf, pop, int(pop_time * sr), pan=0.08 if idx % 2 == 0 else -0.08, gain=0.35)

        # 4. Editorial cursor-highlight & stamp Foley cues when beat uses I-beam / cursor callouts
        sc_type = str(scene.get("type", ""))
        if scene.get("cursorSfx") or sc_type in ("ed_cursor_doc", "ed_screenshot_annotator"):
            swipe1 = _synth_marker_swipe(sr, duration=0.34, seed=200 + idx)
            swipe2 = _synth_marker_swipe(sr, duration=0.34, seed=300 + idx)
            click = _synth_cursor_click(sr)
            stamp_pop = _synth_soft_pop(sr, pitch_hz=440.0)
            # Aligns with f=16 (0.53s), f=30 (1.00s), stamp at f=45 (1.50s), pointer click at f=56 (1.87s)
            _add_mono_to_stereo(buf, swipe1, int((start_sec + 0.53) * sr), pan=-0.10, gain=0.45)
            _add_mono_to_stereo(buf, swipe2, int((start_sec + 1.00) * sr), pan=0.08, gain=0.45)
            _add_mono_to_stereo(buf, stamp_pop, int((start_sec + 1.50) * sr), pan=0.14, gain=0.50)
            _add_mono_to_stereo(buf, click, int((start_sec + 1.87) * sr), pan=0.16, gain=0.55)

    # Subtle cohesive studio room reflection (short 24ms/41ms early reflections)
    reverb = np.copy(buf)
    d1, d2 = int(0.024 * sr), int(0.041 * sr)
    if total_samples > d2:
        reverb[d1:, 0] += buf[:-d1, 1] * 0.14
        reverb[d1:, 1] += buf[:-d1, 0] * 0.14
        reverb[d2:, 0] += buf[:-d2, 0] * 0.08
        reverb[d2:, 1] += buf[:-d2, 1] * 0.08

    # Soft limiter to guarantee zero clipping
    reverb = np.tanh(reverb * 0.95)
    pcm16 = np.clip(reverb * 32767.0, -32768, 32767).astype(np.int16)

    sfx_path = output_dir / "_event_sfx.wav"
    with wave.open(str(sfx_path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sr)
        wf.writeframes(pcm16.tobytes())

    print(
        f"[FFmpeg] Synthesized Event Foley SFX ({len(scenes) - 1} whip-pan whooshes + "
        f"{len(scenes)} reveal pops + opening hit) -> {sfx_path.name}"
    )
    return sfx_path


def find_or_generate_bgm(
    project_root: Path, output_dir: Path, duration_sec: float, bgm_style: str = "ambient"
) -> Path:
    bgm_dir = project_root / "assets" / "bgm"
    bgm_dir.mkdir(parents=True, exist_ok=True)
    for ext in ("*.mp3", "*.wav", "*.m4a", "*.flac"):
        candidates = sorted(bgm_dir.glob(ext))
        if candidates:
            print(f"[FFmpeg] Using user BGM: {candidates[0].name}")
            return candidates[0]

    synth_bgm = output_dir / "_ambient_bgm.wav"
    dur = round(duration_sec + 1.5, 2)
    fade_out_start = max(0.5, duration_sec - 1.5)

    if bgm_style == "tech_pulse":
        expr = (
            "0.28*sin(2*PI*55*t)*exp(-9*mod(t,0.5))"
            "+0.14*sin(2*PI*110*t)*(0.55+0.45*sin(2*PI*2*t))"
            "+0.12*sin(2*PI*220*t)*(0.5+0.5*sin(2*PI*4*t))*exp(-3*mod(t,0.25))"
            "+0.10*sin(2*PI*261.63*t)"
            "+0.09*sin(2*PI*329.63*t)*(0.6+0.4*cos(2*PI*1*t))"
            "+0.07*sin(2*PI*392.00*t)*exp(-4*mod(t+0.25,0.5))"
        )
        af = f"lowpass=f=1450,highpass=f=40,volume=0.42,afade=t=in:st=0:d=0.4,afade=t=out:st={fade_out_start:.2f}:d=1.4"
        label = "Synthesizing 120 BPM tech-pulse electronic BGM"
    else:
        expr = (
            "0.22*sin(2*PI*146.83*t)"
            "+0.16*sin(2*PI*220.00*t)"
            "+0.13*sin(2*PI*261.63*t)"
            "+0.10*sin(2*PI*329.63*t)"
            "+0.08*sin(2*PI*73.42*t)*(0.6+0.4*sin(2*PI*1.5*t))"
        )
        af = f"lowpass=f=680,highpass=f=45,volume=0.35,afade=t=in:st=0:d=1.2,afade=t=out:st={fade_out_start:.2f}:d=1.5"
        label = "Synthesizing subtle dark-ambient BGM bed"

    run_cmd(
        [
            "ffmpeg",
            "-y",
            "-f",
            "lavfi",
            "-i",
            f"aevalsrc='{expr}|{expr}':s=48000:d={dur}",
            "-af",
            af,
            str(synth_bgm),
        ],
        label,
    )
    return synth_bgm


def postprocess_episode(project_root: Path, episode_dir: Path) -> None:
    output_dir = episode_dir / "output"
    raw_video = output_dir / "raw_remotion.mp4"
    final_video = output_dir / "final_video.mp4"
    cover_img = output_dir / "cover.png"

    if not raw_video.exists():
        raise FileNotFoundError(f"Raw Remotion render not found: {raw_video}")

    script_path = episode_dir / "script.json"
    script = json.loads(script_path.read_text(encoding="utf-8")) if script_path.exists() else {}
    bgm_style = script.get("bgmStyle", "ambient")
    sfx_enabled = script.get("sfxEnabled", True)

    duration_sec = get_media_duration(raw_video)
    bgm_path = find_or_generate_bgm(project_root, output_dir, duration_sec, bgm_style=bgm_style)
    sfx_path = (
        generate_event_sfx_track(episode_dir, output_dir, duration_sec)
        if sfx_enabled
        else None
    )

    fade_out_start = max(0.5, duration_sec - 1.4)

    if sfx_path and sfx_path.exists():
        # 3-bus Studio Master: Voice (front) + Event Foley SFX (crisp subtle level) + Sidechain-Ducked BGM
        filter_complex = (
            "[0:a]highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=2.2,"
            "acompressor=threshold=-18dB:ratio=2.5:attack=10:release=120,asplit=2[voice][sc];"
            f"[1:a]aloop=loop=-1:size=2e+09,atrim=0:{duration_sec:.3f},asetpts=PTS-STARTPTS,"
            f"volume=0.22,afade=t=in:st=0:d=0.6,afade=t=out:st={fade_out_start:.2f}:d=1.4[bgm];"
            "[bgm][sc]sidechaincompress=threshold=0.025:ratio=6:attack=40:release=320[bgm_ducked];"
            f"[2:a]atrim=0:{duration_sec:.3f},asetpts=PTS-STARTPTS,volume=0.42[sfx];"
            "[voice][bgm_ducked][sfx]amix=inputs=3:duration=first:dropout_transition=0:normalize=0,"
            "loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
        )
        ffmpeg_inputs = ["-i", str(raw_video), "-i", str(bgm_path), "-i", str(sfx_path)]
        mix_label = "Mixing Voice + Event Foley SFX + Sidechain-Ducked BGM (-14 LUFS)"
    else:
        filter_complex = (
            "[0:a]highpass=f=75,equalizer=f=3200:t=q:w=1.2:g=2.2,"
            "acompressor=threshold=-18dB:ratio=2.5:attack=10:release=120,asplit=2[voice][sc];"
            f"[1:a]aloop=loop=-1:size=2e+09,atrim=0:{duration_sec:.3f},asetpts=PTS-STARTPTS,"
            f"volume=0.22,afade=t=in:st=0:d=0.8,afade=t=out:st={fade_out_start:.2f}:d=1.4[bgm];"
            "[bgm][sc]sidechaincompress=threshold=0.025:ratio=6:attack=40:release=320[bgm_ducked];"
            "[voice][bgm_ducked]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,"
            "loudnorm=I=-14:TP=-1.5:LRA=11[aout]"
        )
        ffmpeg_inputs = ["-i", str(raw_video), "-i", str(bgm_path)]
        mix_label = "Mixing voice + sidechain-ducked BGM & mastering FrameGlide MP4"

    run_cmd(
        [
            "ffmpeg",
            "-y",
            *ffmpeg_inputs,
            "-filter_complex",
            filter_complex,
            "-map",
            "0:v:0",
            "-map",
            "[aout]",
            "-c:v",
            "libx264",
            "-preset",
            "medium",
            "-crf",
            "18",
            "-pix_fmt",
            "yuv420p",
            "-r",
            "30",
            "-movflags",
            "+faststart",
            "-c:a",
            "aac",
            "-b:a",
            "192k",
            "-ar",
            "48000",
            str(final_video),
        ],
        mix_label,
    )

    cover_time = str(script.get("coverTimeSec", 1.2))
    run_cmd(
        [
            "ffmpeg",
            "-y",
            "-ss",
            cover_time,
            "-i",
            str(final_video),
            "-frames:v",
            "1",
            "-q:v",
            "2",
            str(cover_img),
        ],
        f"Extracting FrameGlide cover frame at t={cover_time}s (cover.png)",
    )

    # Export optional publish copy
    if script:
        copy = script.get("publishCopy", {})
        tags = " ".join(copy.get("hashtags", []))
        w = script.get("width", 1080)
        h = script.get("height", 1920)
        md = (
            f"# 发布文案 · {script.get('episodeNumber', '')}\n\n"
            f"## 标题\n{copy.get('title', script.get('title', ''))}\n\n"
            f"## 正文简介\n{copy.get('description', '')}\n\n"
            f"{tags}\n\n"
            f"## 置顶评论（拉互动）\n{copy.get('pinnedComment', '')}\n\n"
            f"## 成品文件\n"
            f"- 成片：`final_video.mp4`（{w}×{h}, 30fps, -14 LUFS）\n"
            f"- 封面：`cover.png`\n"
        )
        (output_dir / "post_copy.md").write_text(md, encoding="utf-8")

    # Clean up temporary synthesized audio files
    for tmp_name in ("_ambient_bgm.wav", "_event_sfx.wav"):
        tmp_f = output_dir / tmp_name
        if tmp_f.exists():
            tmp_f.unlink()

    size_mb = final_video.stat().st_size / (1024 * 1024)
    print(f"[FFmpeg] Complete! Final video: {final_video} ({size_mb:.2f} MB, {duration_sec:.2f}s)")
    print(f"[FFmpeg] Cover image: {cover_img}")


def main():
    if len(sys.argv) < 2:
        print("Usage: python scripts/postprocess_ffmpeg.py <episode_dir>")
        sys.exit(1)
    project_root = Path(__file__).resolve().parent.parent
    episode_dir = Path(sys.argv[1]).resolve()
    postprocess_episode(project_root, episode_dir)


if __name__ == "__main__":
    main()


