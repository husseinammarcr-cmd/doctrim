"""15-second cut: same generators as the 44s film, retimed beats.

Run: python3 audio_15s.py [--mix-only] [--no-voice]
Outputs land in ads/15s/ so the long-form mix is never touched.
"""
from pathlib import Path
import audio_build as ab

ab.HERE = Path(__file__).parent / "15s"
ab.HERE.mkdir(exist_ok=True)
ab.VO_DIR = ab.HERE / "vo-stems"
ab.DUR = 15.0

ab.LINES = [
    (0.20, "Three problems, every time."),
    (3.62, "DocTrim."),
    (5.45, "Forty-eight megabytes in."),
    (7.70, "Under two out, in your browser."),
    (10.30, "Twenty-seven tools. No sign-up."),
    (12.95, "Free PDF tools that just work."),
]

ab.SFX = [
    (1.24, "tick"), (1.40, "tick"), (1.56, "tick"),
    (1.85, "whoosh_small"),
    (3.50, "whoosh"), (5.00, "whoosh"), (10.20, "whoosh"), (12.90, "whoosh"),
    (8.58, "chime"),
    (13.05, "pop"),
]

if __name__ == "__main__":
    ab.main()
