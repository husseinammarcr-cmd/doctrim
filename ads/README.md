# DocTrim — advert set (motion graphics, no stock footage)

Everything is drawn in HTML/CSS/SVG and animated by a single `setTime(t)`
function, so frames are captured from headless Chrome deterministically — the
same input always yields the same pixels. Audio is synthesised with numpy/scipy
except the scratch voice (edge-tts); the final VO is recorded by the client.

## The four cuts

| Master | Size | Duration | Use |
|---|---|---|---|
| `doctrim-ad-44s-voice.mp4` | 1920×1080 | 44.0 s | site, YouTube pre-roll |
| `doctrim-ad-44s-vertical-voice.mp4` | 1080×1920 | 44.0 s | Stories / Reels / Shorts |
| `doctrim-ad-15s-voice.mp4` | 1920×1080 | 15.0 s | bumper, in-feed |
| `doctrim-ad-15s-vertical-voice.mp4` | 1080×1920 | 15.0 s | Reels / TikTok / Shorts |

Each has a `-novoice` twin (music + SFX only) for dropping the recorded VO on.
All are encoded CRF 17, AAC 192k, faststart, and land at −15 LUFS ±0.6.

## Files

| File | What it is |
|---|---|
| `doctrim-ad.html` | 44 s film — six scenes, 1920×1080 |
| `doctrim-ad-vertical.html` | Same timeline and JS, 1080×1920 layout |
| `doctrim-ad-15s.html` | 15 s cut — five beats, retimed by hand |
| `doctrim-ad-15s-vertical.html` | 15 s cut, vertical layout |
| `_scenes_js.txt` / `_scenes_15s.js` | The timeline sources (injected into the four pages) |
| `retime.py` | Retimes entrances/exits so no cut flashes white |
| `capture.mjs` | Seeks `setTime(t)` per frame → `frames/f00000.jpg …`; `--page --w --h --fps --from --to --offset --keep` |
| `probe.mjs` | Measures element geometry at given times (layout QA without eyes) |
| `qa_blanks.py` | Fails the build if any frame is blank (a white flash at a cut) |
| `audio_build.py` | 44 s music bed + SFX + voice stems → mix; `--mix-only`, `--no-voice` |
| `audio_15s.py` | Same generators, 15 s profile, outputs into `15s/` |
| `mk_srt.py` | cue-sheet.json → .srt |
| `frames/ frames_v/ frames_15/ frames_15v/` | 1,320 / 1,320 / 450 / 450 JPEGs |
| `vo-stems/` · `15s/vo-stems/` | One file per line — `line01.mp3 …` |
| `cue-sheet.json` · `15s/cue-sheet.json` | Final cue times and measured durations |
| `mix_voice_norm.wav` · `15s/mix_*_norm.wav` | Mixed audio, −15 LUFS |
| `vo-script.md` · `vo-script-15s.md` | ElevenLabs settings + per-line timing table |

## Re-rendering

```bash
export PATH=/root/.hermes/tools/node-26.12.1-linux-x64/bin:$PATH
export FF=/root/.hermes/tools/ffmpeg-9.0.1-linux-x64/bin/ffmpeg

# picture
node capture.mjs --page doctrim-ad.html          --w 1920 --h 1080 --fps 30 --from 0 --to 44 --out frames
node capture.mjs --page doctrim-ad-vertical.html --w 1080 --h 1920 --fps 30 --from 0 --to 44 --out frames_v
node capture.mjs --page doctrim-ad-15s.html          --w 1920 --h 1080 --fps 30 --from 0 --to 15 --out frames_15
node capture.mjs --page doctrim-ad-15s-vertical.html --w 1080 --h 1920 --fps 30 --from 0 --to 15 --out frames_15v

# gate: a run of 2+ blank frames means a cut flashed white
python3 qa_blanks.py frames frames_v frames_15 frames_15v

# sound
python3 audio_build.py --mix-only                 # 44 s
python3 audio_15s.py --mix-only                   # 15 s
python3 audio_15s.py --mix-only --no-voice

# mux
$FF -y -framerate 30 -i frames/f%05d.jpg -i mix_voice_norm.wav \
    -c:v libx264 -crf 17 -preset slow -pix_fmt yuv420p -tune animation \
    -c:a aac -b:a 192k -movflags +faststart -shortest doctrim-ad-44s-voice.mp4
```

Partial re-render of one scene (keeps the rest):

```bash
node capture.mjs --fps 30 --from 26.8 --to 35.4 --offset 804 --keep --out frames
```

## How a cut stays clean

Scenes are absolutely stacked and each one enters with keyframes that start at a
*negative* local time; `setTime()` draws the next scene up to `LEAD = 0.22 s`
early while the outgoing one finishes its fade. `showSec()` no longer owns
visibility — the master loop does. Without both, every cut shows 3–18 white
frames, which `qa_blanks.py` catches.

## Changing the call to action

The end card shows `doctrim.pages.dev`. After the domain is bought, edit the
`#s6-pill` text in the four pages, re-render 1062–1319 (44 s) / 384–449 (15 s)
and re-encode. The URL appears nowhere else.

## What the copy claims, and why it is safe to claim

- "48.2 MB report → 1.8 MB" — illustrative, not a promise of a fixed ratio.
- "compressed in your browser" — true: Compress is client-side.
- "Files deleted when done" — matches the privacy page (server-processed files
  are deleted after the response; the editor's temp copy expires within 30 min).
- No "nothing is stored" claim, no invented user counts, no fake logos.

## Typography and colour

Inter, brand `#0055FF`, ink `#1A1A1A`, surface `#F4F5F7`, accents from the
favicon palette. Nothing off-brand was introduced.
