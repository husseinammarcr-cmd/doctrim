# DocTrim — 44 s advert (motion graphics, no stock footage)

Everything is drawn in one HTML page: SVG + CSS shapes animated by a single
`setTime(t)` function. Frames are captured from headless Chrome, so the render is
deterministic — the same input always produces the same pixels.

## Files

| File | What it is |
|---|---|
| `doctrim-ad.html` | The whole film. One page, six scenes, no dependencies. |
| `capture.mjs` | Seeks `DT.setTime(t)` per frame and writes `frames/f00000.jpg …` |
| `audio_build.py` | Music bed + sound design (synthesised) + voice stems → mix |
| `probe.mjs` | Measures element geometry at a given time (layout QA without eyes) |
| `frames/` | 1,320 JPEGs (1920×1080, 30 fps, 44.0 s) |
| `vo-stems/` | One audio file per line — `line01.mp3 … line15.mp3` |
| `cue-sheet.json` | Final cue times and measured durations (source of truth for the VO) |
| `mix_voice_norm.wav` / `mix_novoice_norm.wav` | Mixed audio, −15 LUFS |
| `doctrim-ad-44s-voice.mp4` | Picture + scratch voice (edge-tts) + music |
| `doctrim-ad-44s-novoice.mp4` | Picture + music/SFX only — drop your ElevenLabs VO on this |

## Re-rendering after a change

```bash
export PATH=/root/.hermes/tools/node-26.12.1-linux-x64/bin:$PATH
node capture.mjs --fps 30 --from 0 --to 44 --out frames        # ~3 min
python3 audio_build.py --mix-only                              # rebuild mix.wav
ffmpeg -y -framerate 30 -i frames/f%05d.jpg -c:v libx264 -preset slow -crf 17 \
       -pix_fmt yuv420p -tune animation -movflags +faststart video_only.mp4
ffmpeg -y -i video_only.mp4 -i mix_voice_norm.wav -map 0:v:0 -map 1:a:0 \
       -c:v copy -c:a aac -b:a 192k -movflags +faststart -shortest out.mp4
```

To re-render only one scene, keep the rest:

```bash
node capture.mjs --fps 30 --from 26.8 --to 35.4 --offset 804 --keep --out frames
```

## Changing the call to action

The end card shows `doctrim.pages.dev`. After the domain is bought, edit the
`#s6-pill` text in `doctrim-ad.html`, re-render frames 1062–1319 and re-encode.
The URL also changes nowhere else — the rest of the film is URL-free.

## What the copy claims, and why it is safe to claim

- "48.2 MB report → 1.8 MB" — an illustrative number, not a promise.
- "compressed in your browser" — true: Compress is client-side.
- "Files deleted when done" — matches the privacy page (server-processed files
  are deleted after the response; the editor's temp copy expires within 30 min).
- No "nothing is stored" claim, no invented user counts, no fake logos.

## Typography and colour

Inter, brand `#0055FF`, ink `#1A1A1A`, surface `#F4F5F7`, accents from the
favicon palette. Nothing off-brand was introduced.
