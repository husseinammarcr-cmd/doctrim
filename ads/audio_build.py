#!/usr/bin/env python3
"""
Audio for the DocTrim ad: music bed + UI sound design + (scratch) voiceover.

The voice stems here are a timing stand-in (edge-tts). The deliverable voice is
ElevenLabs — `vo-stems/` holds one file per line, named by cue index, and
`vo-script.md` gives the cue table, so a new take only has to overwrite the
same filenames and `--mix-only` rebuilds the audio.
"""
import json
import math
import subprocess
import sys
from pathlib import Path

import numpy as np
from scipy.signal import butter, lfilter, sosfilt
from scipy.io import wavfile

HERE = Path(__file__).parent
VO_DIR = HERE / "vo-stems"
SR = 48000
DUR = 44.0
FFMPEG = "/root/.hermes/tools/ffmpeg-9.0.1-linux-x64/bin/ffmpeg"
FFPROBE = "/root/.hermes/tools/ffmpeg-9.0.1-linux-x64/bin/ffprobe"
VOICES = ["en-US-AndrewNeural", "en-US-GuyNeural", "en-US-ChristopherNeural"]
VOICE = VOICES[0]
RATE = "+15%"

# cue seconds, one line per beat of the edit
LINES = [
    (0.50, "Too big to send."),
    (2.55, "An account wall."),
    (4.35, "And a watermark."),
    (6.30, "DocTrim."),
    (7.15, "We make PDF easy."),
    (9.30, "Drop in a forty-eight megabyte report."),
    (12.10, "It comes out under two, in your browser."),
    (15.30, "Nothing to install. No sign-up."),
    (17.70, "Merge, split, sign, or turn a scan into text you can select."),
    (22.60, "Every tool you need, one click away."),
    (27.30, "Twenty-seven tools. One clean page."),
    (30.70, "No account, no email, no watermark."),
    (33.40, "Files are deleted the moment they are done."),
    (35.80, "DocTrim. Free PDF tools that just work."),
    (39.60, "In your browser."),
]

# sound design: (time, kind)
SFX = [
    (1.28, "tick"), (1.72, "tick"), (2.16, "tick"),
    (2.75, "whoosh_small"),
    (6.20, "whoosh"), (8.90, "whoosh"), (17.20, "whoosh"), (26.80, "whoosh"), (35.40, "whoosh"),
    (14.55, "chime"),
    (36.10, "pop"),
]


def sh(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        print(r.stderr[-800:])
        raise SystemExit(f"command failed: {' '.join(cmd[:3])}")
    return r.stdout


def synth_voice():
    VO_DIR.mkdir(exist_ok=True)
    EDGE = "/root/.hermes/installs/8a4017c4cabfe15f/environments/b7ad67867409430cba9b5ddb1d92f70d/venv/bin/edge-tts"
    print("voice stems:")
    total_deficit = 0.0
    for i, (cue, text) in enumerate(LINES, 1):
        out = VO_DIR / f"line{i:02d}.mp3"
        if not out.exists() or out.stat().st_size < 1200:
            import time as _t
            for attempt in range(6):
                v = VOICES[attempt % len(VOICES)]
                try:
                    sh([EDGE, "--voice", v, f"--rate={RATE}", "--text", text, "--write-media", str(out)])
                    if out.stat().st_size > 1200:
                        if v != VOICE:
                            print(f"     (voice fallback: {v})")
                        break
                except SystemExit:
                    _t.sleep(2.5 + attempt * 1.5)
            else:
                raise SystemExit(f"could not synthesise line {i}")
        d = float(sh([FFPROBE, "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(out)]).strip())  # incl. padding
        end = LINES[i][0] if i < len(LINES) else DUR - 1.0
        slack = (end - cue) - d
        flag = "" if slack >= -0.05 else f"  !! overruns by {-slack:.2f}s"
        if slack < 0:
            total_deficit += -slack
        print(f"  {i:02d} {cue:6.2f}s  dur {d:5.2f}s  window {end - cue:5.2f}s  slack {slack:+.2f}s{flag}")
    print(f"total overrun: {total_deficit:.2f}s")
    return total_deficit


def adsr(n, a, d, s_level, r, sr=SR):
    a_n, d_n, r_n = max(1, int(a * sr)), max(1, int(d * sr)), max(1, int(r * sr))
    env = np.ones(n) * s_level
    env[:a_n] = np.linspace(0, 1, a_n) * (1 if s_level == 1 else 1)
    if a_n + d_n < n:
        env[a_n:a_n + d_n] = np.linspace(1, s_level, d_n)
    env[-r_n:] *= np.linspace(1, 0, r_n)
    return env


def midi_hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def music_bed():
    """Slow four-chord pad: Am - F - C - G, 11 s each, very quiet."""
    n = int(DUR * SR)
    t = np.arange(n) / SR
    out = np.zeros(n)

    chords = [
        [45, 52, 57, 60, 64],   # A2 E3 A3 C4 E4  (Am)
        [41, 48, 53, 57, 60],   # F2 C3 F3 A3 C4  (F)
        [48, 55, 60, 64, 67],   # C3 G3 C4 E4 G4  (C)
        [43, 50, 55, 59, 62],   # G2 D3 G3 B3 D4  (G)
    ]
    seg = DUR / len(chords)
    for ci, chord in enumerate(chords):
        start = int(ci * seg * SR)
        end = int(min(DUR, (ci + 1) * seg) * SR)
        m = end - start
        lt = np.arange(m) / SR
        # 0.8 s crossfade between chords so it breathes instead of clicking
        env = np.ones(m)
        f = int(0.9 * SR)
        env[:f] = np.linspace(0, 1, f) ** 1.6
        env[-f:] *= np.linspace(1, 0, f) ** 1.6
        layer = np.zeros(m)
        for note in chord:
            hz = midi_hz(note)
            for det, amp in ((0.0, 1.0), (0.12, 0.45), (-0.12, 0.45)):
                ph = 2 * np.pi * (hz + det) * lt
                layer += amp * (np.sin(ph) + 0.18 * np.sin(2 * ph) + 0.06 * np.sin(3 * ph))
        layer /= len(chord) * 2
        # gentle tremolo + slow brightness drift
        layer *= 1 + 0.06 * np.sin(2 * np.pi * 0.13 * lt + ci)
        out[start:end] += layer * env
    # sub bass on the root of each chord
    for ci, chord in enumerate(chords):
        start = int(ci * seg * SR)
        end = int(min(DUR, (ci + 1) * seg) * SR)
        lt = np.arange(end - start) / SR
        f0 = midi_hz(chord[0] - 12)
        env = np.ones_like(lt)
        f = int(0.9 * SR)
        env[:f] = np.linspace(0, 1, f) ** 2
        env[-f:] *= np.linspace(1, 0, f) ** 2
        out[start:end] += 0.28 * np.sin(2 * np.pi * f0 * lt) * env
    # lowpass for warmth, then soft-clip
    sos = butter(2, 1400, btype="low", fs=SR, output="sos")
    out = sosfilt(sos, out)
    out = np.tanh(out * 1.2) * 0.9
    out /= max(1e-9, np.max(np.abs(out)))
    return out * 0.135


def sfx_track():
    n = int(DUR * SR)
    out = np.zeros(n)
    rng = np.random.default_rng(7)

    def add(i0, sig):
        i0 = max(0, int(i0))
        m = min(len(sig), n - i0)
        out[i0:i0 + m] += sig[:m]

    for at, kind in SFX:
        i0 = at * SR
        if kind == "tick":
            dur = 0.09
            t = np.arange(int(dur * SR)) / SR
            sig = np.sin(2 * np.pi * 2100 * t) * np.exp(-t * 70) * 0.09
            add(i0, sig)
        elif kind in ("whoosh", "whoosh_small"):
            dur = 0.55 if kind == "whoosh" else 0.32
            m = int(dur * SR)
            noise = rng.normal(0, 1, m)
            sos = butter(2, [300, 2600], btype="band", fs=SR, output="sos")
            sig = sosfilt(sos, noise)
            env = np.sin(np.linspace(0, np.pi, m)) ** 2
            sig = sig / max(1e-9, np.max(np.abs(sig))) * env * (0.10 if kind == "whoosh" else 0.06)
            add(i0, sig)
        elif kind == "chime":
            dur = 0.9
            t = np.arange(int(dur * SR)) / SR
            sig = (np.sin(2 * np.pi * 880 * t) * np.exp(-t * 5) +
                   0.6 * np.sin(2 * np.pi * 1318.5 * t) * np.exp(-t * 4)) * 0.10
            add(i0, sig)
        elif kind == "pop":
            dur = 0.18
            t = np.arange(int(dur * SR)) / SR
            f = 320 * np.exp(-t * 9) + 120
            sig = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22) * 0.12
            add(i0, sig)
    return out


def trim_silence(data, sr=SR, pad_ms=40):
    """Edge TTS pads every line with ~1 s of silence — cut it so cues stay tight."""
    if len(data) == 0:
        return data
    peak = float(np.max(np.abs(data))) or 1.0
    mask = np.abs(data) > max(0.02 * peak, 0.002)
    if not mask.any():
        return data
    a = int(np.argmax(mask))
    b = len(data) - int(np.argmax(mask[::-1]))
    pad = int(pad_ms / 1000 * sr)
    a = max(0, a - pad)
    b = min(len(data), b + pad)
    return data[a:b]


def place_voice():
    """Decodes each stem, trims its silence, then lays it on the timeline.

    Lines are placed at their cue, but never closer than GAP seconds to the end
    of the previous line — a late line pushes its followers instead of overlapping.
    """
    n = int(DUR * SR)
    out = np.zeros(n)
    cues = []
    GAP = 0.12
    prev_end = -1.0
    for i, (cue, text) in enumerate(LINES, 1):
        p = VO_DIR / f"line{i:02d}.mp3"
        if not p.exists():
            continue
        wav = HERE / f"_tmp_line{i:02d}.wav"
        sh([FFMPEG, "-y", "-v", "error", "-i", str(p), "-ac", "1", "-ar", str(SR), str(wav)])
        _sr, raw = wavfile.read(wav)
        data = raw.astype(np.float32) / (32768.0 if raw.dtype == np.int16 else 1.0)
        data = trim_silence(data)
        peak = np.max(np.abs(data)) if len(data) else 1.0
        data = data / max(1e-9, peak)
        start = max(cue, prev_end + GAP)
        i0 = int(start * SR)
        m = min(len(data), n - i0)
        out[i0:i0 + m] += data[:m]
        prev_end = start + len(data) / SR
        cues.append({"i": i, "cue": round(start, 3), "dur": round(len(data) / SR, 3),
                     "ends": round(start + len(data) / SR, 3), "text": text})
        wav.unlink()
    return out, cues


def write_wav(path, mono, sr=SR):
    peak = np.max(np.abs(mono))
    if peak > 0:
        mono = mono / peak * 0.89
    stereo = np.stack([mono, mono], axis=1)
    wavfile.write(path, sr, (stereo * 32767).astype(np.int16))


def main():
    mix_only = "--mix-only" in sys.argv
    deficit = 0.0 if mix_only else synth_voice()

    music = music_bed()
    sfx = sfx_track()
    voice, cues = place_voice()

    # duck the bed under the voice (envelope follower, 120 ms smoothing)
    env = np.abs(voice)
    k = int(0.12 * SR)
    env = np.convolve(env, np.ones(k) / k, mode="same")
    duck = 1.0 / (1.0 + 6.0 * np.clip(env / (np.max(env) + 1e-9), 0, 1))
    bed = (music + sfx) * (0.45 + 0.55 * duck)

    tag = "novoice" if "--no-voice" in sys.argv else "voice"
    mix = bed if tag == "novoice" else voice * 0.95 + bed
    raw_path = HERE / f"mix_{tag}.wav"
    norm_path = HERE / f"mix_{tag}_norm.wav"
    write_wav(raw_path, mix)

    payload = {
        "duration": DUR,
        "voice": VOICE,
        "rate": RATE,
        "overrun_s": round(deficit, 2),
        "lines": cues,
    }
    (HERE / "cue-sheet.json").write_text(json.dumps(payload, indent=2))

    # loudness for web/social
    sh([FFMPEG, "-y", "-v", "error", "-i", str(raw_path),
        "-af", "loudnorm=I=-15:TP=-1.5:LRA=9", "-ar", "48000", str(norm_path)])
    print(f"{tag} mix written · overrun {deficit:.2f}s · {len(cues)} lines")


if __name__ == "__main__":
    main()
