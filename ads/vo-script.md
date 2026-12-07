# DocTrim advert — voiceover sheet (ElevenLabs)

Record **one file per line**, named `line01.mp3` … `line15.mp3`, into `vo-stems/`
(replace the scratch files that are there now). Then run:

```bash
python3 audio_build.py --mix-only          # rebuilds mix_voice_norm.wav
```

and re-mux (the ffmpeg command is in README.md). Stem names and order are the
contract — the placement code reads nothing else.

## Voice settings

- **Model:** Eleven Multilingual v2 (or Turbo v2.5 for speed)
- **Voice:** a calm male, mid-low register, neutral US/UK — e.g. *Adam*, *Brian*,
  *Daniel*. Avoid energetic "ad read" voices; the film is quiet.
- **Stability:** 0.55 · **Similarity:** 0.75 · **Style:** 0.15 · **Speaker boost:** on
- **Speed:** 1.0 (the edit already leaves 0.2–2.5 s of air after every line)
- Render each line as its own file, **not** one long take — a single take cannot be
  re-timed to picture without sounding rushed.

## Cue table

| # | in | out | window | line |
|---|---|---|---|---|
| 01 | 0.50s | 1.26s | 0.76s | Too big to send. |
| 02 | 2.55s | 3.19s | 0.65s | An account wall. |
| 03 | 4.35s | 5.12s | 0.77s | And a watermark. |
| 04 | 6.30s | 6.77s | 0.47s | DocTrim. |
| 05 | 7.15s | 8.42s | 1.27s | We make PDF easy. |
| 06 | 9.30s | 11.01s | 1.71s | Drop in a forty-eight megabyte report. |
| 07 | 12.10s | 13.68s | 1.58s | It comes out under two, in your browser. |
| 08 | 15.30s | 17.14s | 1.83s | Nothing to install. No sign-up. |
| 09 | 17.70s | 21.37s | 3.67s | Merge, split, sign, or turn a scan into text you can select. |
| 10 | 22.60s | 24.36s | 1.76s | Every tool you need, one click away. |
| 11 | 27.30s | 29.46s | 2.16s | Twenty-seven tools. One clean page. |
| 12 | 30.70s | 32.81s | 2.11s | No account, no email, no watermark. |
| 13 | 33.40s | 35.09s | 1.70s | Files are deleted the moment they are done. |
| 14 | 35.80s | 38.34s | 2.54s | DocTrim. Free PDF tools that just work. |
| 15 | 39.60s | 40.22s | 0.62s | In your browser. |

Windows are the measured scratch timings. If your take is longer than the window,
shorten the line or tell me — I move the cue, not the picture.

## Direction per line

1–3 — flat, matter-of-fact. These are complaints, not drama. Slow down slightly on
each one; they are three separate beats, roughly 2 s apart.
4 — the name, once, clean. No smile, no upward inflection.
5 — the promise. Slight warmth. This is the turn of the film.
6–7 — the demo. "forty-eight" then "under two". Land the number.
8 — short, declarative. Two sentences, a beat between them.
9 — a list; keep it even, don't punch each verb.
10 — a shrug of a line, the tools are just there.
11 — "twenty-seven" is the number that matters in this frame.
12 — three beats, same weight: no account / no email / no watermark.
13 — the reassurance: files are deleted the moment they are done.
14 — sign-off. Take your time.
15 — "In your browser." Two seconds of air, then the music carries the card.

## Room tone

Music and sound design are synthesised in `audio_build.py` (four-chord pad,
11 s per chord, plus UI ticks whooshes and a chime on the compression result).
No licensed audio is used, so the film is safe to run as a paid ad.
