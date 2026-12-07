# DocTrim — 15-second cut · voice-over script

Same recording settings as the 44s film: **ElevenLabs Multilingual v2**, voice
Adam / Brian / Daniel, stability 0.55, similarity 0.75, style 0.15, speed 1.0.
Record **one file per line**, named `line01.mp3 … line06.mp3`, and drop them in
`ads/15s/vo-stems/`. Then:

```bash
python3 audio_15s.py --mix-only        # voice mix
python3 audio_15s.py --mix-only --no-voice
```

Cue times below are the measured placement in the current mix — they are where
the line currently *starts* and *ends*, not a target to read against. Keep each
take within ±0.15 s of its duration and the timing stays intact; longer takes
push the following lines and the edit will feel rushed.

| # | in | out | dur | line |
|---|------|------|------|------------------------------------------|
| 01 | 0.20s | 1.75s | 1.55s | Three problems, every time. |
| 02 | 3.62s | 4.09s | 0.47s | DocTrim. |
| 03 | 5.45s | 6.53s | 1.08s | Forty-eight megabytes in. |
| 04 | 7.70s | 9.10s | 1.40s | Under two out, in your browser. |
| 05 | 10.30s | 12.20s | 1.90s | Twenty-seven tools. No sign-up. |
| 06 | 12.95s | 14.67s | 1.72s | Free PDF tools that just work. |

## What the picture is doing at each cue

- **01** — the three pain cards fly in, one per beat, then each gets struck through.
- **02** — logo assembles, wordmark lands. One word only: don't add a tagline here.
- **03** — the 48.2 MB file card drops into the dashed zone.
- **04** — progress bar finishes, `1.8 MB` slams in green at 8.6s (chime), note appears.
- **05** — 27-tool grid flashes, the four promises tick on one by one.
- **06** — end card: logo, wordmark, `doctrim.pages.dev`, hold to 15.0s.

## Delivery notes

- Bed + SFX are synthesised (numpy/scipy) in `audio_build.py` — nothing licensed.
- Loudness is normalised to **−15 LUFS / −1.5 dBTP**, same target as the 44s film,
  so the two can run in the same ad set without a level jump.
- Hard cuts at 3.5 / 5.0 / 10.2 / 12.9 s; each is covered by a whoosh.
