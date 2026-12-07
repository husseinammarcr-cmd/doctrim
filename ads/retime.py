"""Retimes the ad timelines so no white frame appears at a cut.

Rule: every scene enters 'hot' (entrance keyframes start at negative local time)
and exits exactly on its window boundary, so the outgoing and incoming frames
overlap instead of leaving the canvas blank.
"""
import sys, re
from pathlib import Path

HERE = Path(__file__).parent


def apply(path, pairs):
    s = path.read_text()
    for old, new in pairs:
        n = s.count(old)
        if n != 1:
            raise SystemExit(f"{path.name}: expected 1 match, got {n} for:\n{old}")
        s = s.replace(old, new)
    path.write_text(s)
    print(f"{path.name}: {len(pairs)} retimes applied")


JS44 = [
    # S1
    ("$('s1-kicker').style.opacity = kf(t, 0.10, 0.55", "$('s1-kicker').style.opacity = kf(t, -0.25, 0.15"),
    ("$('s1-h').style.transform = `translateY(${lerp(24, 0, kf(t, 0.16, 0.75", "$('s1-h').style.transform = `translateY(${lerp(24, 0, kf(t, -0.20, 0.30"),
    ("$('s1-h').style.opacity = kf(t, 0.16, 0.7,", "$('s1-h').style.opacity = kf(t, -0.20, 0.30,"),
    ("const p = kf(t, 0.45 + delay, 1.30 + delay, ease.back);", "const p = kf(t, 0.25 + delay, 1.10 + delay, ease.back);"),
    ("const out = kf(t, 5.35, 5.85, ease.inOut);", "const out = kf(t, 5.75, 6.20, ease.inOut);"),
    ("(1 - kf(t, 5.3, 5.8)));", "(1 - kf(t, 5.70, 6.15)));"),
    # S2
    ("const p = kf(t, 0.05 + d, 0.55 + d, ease.back);", "const p = kf(t, -0.25 + d, 0.25 + d, ease.back);"),
    ("const wp = kf(t, 0.55, 1.25, ease.out);\n  $('s2-word')", "const wp = kf(t, 0.20, 0.90, ease.out);\n  $('s2-word')"),
    ("const tp = kf(t, 0.9, 1.6, ease.out);", "const tp = kf(t, 0.55, 1.25, ease.out);"),
    ("const o = kf(t, 2.1, 2.6, ease.inOut);", "const o = kf(t, 2.20, 2.70, ease.inOut);"),
    # S3
    ("$('s3-kicker').style.opacity = kf(t, 0.05, 0.5, ease.out)", "$('s3-kicker').style.opacity = kf(t, -0.25, 0.15, ease.out)"),
    ("const hp = kf(t, 0.12, 0.7, ease.out);", "const hp = kf(t, -0.18, 0.35, ease.out);"),
    ("const dp = kf(t, 0.35, 1.0, ease.out);", "const dp = kf(t, 0.30, 0.90, ease.out);"),
    ("const active = kf(t, 2.6, 3.0, ease.out);", "const active = kf(t, 2.30, 2.70, ease.out);"),
    ("const cp = kf(t, 1.35, 2.15, ease.back);", "const cp = kf(t, 1.20, 2.00, ease.back);"),
    ("const hint = kf(t, 1.9, 2.45, ease.out);", "const hint = kf(t, 1.75, 2.30, ease.out);"),
    ("(kf(t, 0.6, 1.1, ease.out) * (1 - hint))", "(kf(t, 0.30, 0.80, ease.out) * (1 - hint))"),
    # S4
    ("const hp = kf(t, 0.05, 0.65, ease.out);", "const hp = kf(t, -0.20, 0.40, ease.out);"),
    ("const inP = kf(t, 0.10 + i * 0.10, 0.60 + i * 0.10, ease.back);", "const inP = kf(t, -0.05 + i * 0.08, 0.35 + i * 0.08, ease.back);"),
    ("const exit = kf(t, 9.05, 9.45, ease.inOut);", "const exit = kf(t, 9.15, 9.60, ease.inOut);"),
    ("(1 - kf(t, 9.0, 9.4)));", "(1 - kf(t, 9.2, 9.6)));"),
    # S5
    ("const hp = kf(t, 0.05, 0.7, ease.out);", "const hp = kf(t, -0.20, 0.45, ease.out);"),
    ("const p = kf(t, 0.5 + d, 1.15 + d, ease.out);", "const p = kf(t, 0.05 + d, 0.70 + d, ease.out);"),
    ("const flash = kf(t, 0.5 + d, 0.9 + d, ease.out) * (1 - kf(t, 1.25 + d, 2.1 + d, ease.inOut));",
     "const flash = kf(t, 0.05 + d, 0.45 + d, ease.out) * (1 - kf(t, 0.80 + d, 1.65 + d, ease.inOut));"),
    ("const o = kf(t, 8.0, 8.5, ease.inOut);", "const o = kf(t, 8.10, 8.60, ease.inOut);"),
    # S6
    ("const p = kf(t, 0.10 + d, 0.6 + d, ease.back);", "const p = kf(t, -0.25 + d, 0.25 + d, ease.back);"),
    ("const wp = kf(t, 0.55, 1.25, ease.out);\n  $('s6-word')", "const wp = kf(t, 0.15, 0.85, ease.out);\n  $('s6-word')"),
    ("const tp = kf(t, 0.85, 1.5, ease.out);", "const tp = kf(t, 0.45, 1.10, ease.out);"),
    ("const pp = kf(t, 1.5, 2.1, ease.back);", "const pp = kf(t, 1.15, 1.75, ease.back);"),
    ("$('s6-foot').style.opacity = kf(t, 2.2, 2.8, ease.out)", "$('s6-foot').style.opacity = kf(t, 1.85, 2.45, ease.out)"),
    ("$('s6-glow').style.opacity = (kf(t, 0, 0.8, ease.out) * breath)", "$('s6-glow').style.opacity = (kf(t, -0.35, 0.25, ease.out) * breath)"),
]

JS15 = [
    # S1
    ("$('s1-kicker').style.opacity = kf(t, 0.04, 0.30, ease.out)", "$('s1-kicker').style.opacity = kf(t, -0.20, 0.10, ease.out)"),
    ("const hp = kf(t, 0.08, 0.45, ease.out);", "const hp = kf(t, -0.15, 0.20, ease.out);"),
    ("const p = kf(t, 0.22 + delay, 0.78 + delay, ease.back);", "const p = kf(t, 0.05 + delay, 0.60 + delay, ease.back);"),
    ("const out = kf(t, 3.02, 3.42, ease.inOut);", "const out = kf(t, 3.14, 3.50, ease.inOut);"),
    ("(1 - kf(t, 3.05, 3.35)));", "(1 - kf(t, 3.20, 3.48)));"),
    # S2
    ("const p = kf(t, 0.02 + d, 0.34 + d, ease.back);", "const p = kf(t, -0.20 + d, 0.12 + d, ease.back);"),
    ("const wp = kf(t, 0.28, 0.68, ease.out);", "const wp = kf(t, 0.05, 0.45, ease.out);"),
    ("const tp = kf(t, 0.50, 0.85, ease.out);", "const tp = kf(t, 0.25, 0.60, ease.out);"),
    ("const o = kf(t, 1.16, 1.46, ease.inOut);", "const o = kf(t, 1.20, 1.50, ease.inOut);"),
    # S3
    ("$('s3-kicker').style.opacity = kf(t, 0.03, 0.28, ease.out)", "$('s3-kicker').style.opacity = kf(t, -0.20, 0.05, ease.out)"),
    ("const hp = kf(t, 0.07, 0.42, ease.out);", "const hp = kf(t, -0.15, 0.20, ease.out);"),
    ("const dp = kf(t, 0.15, 0.60, ease.out);", "const dp = kf(t, 0.00, 0.45, ease.out);"),
    ("const active = kf(t, 1.35, 1.60, ease.out);", "const active = kf(t, 1.10, 1.36, ease.out);"),
    ("const cp = kf(t, 0.70, 1.20, ease.back);", "const cp = kf(t, 0.50, 1.00, ease.back);"),
    ("const hint = kf(t, 1.00, 1.32, ease.out);", "const hint = kf(t, 0.80, 1.12, ease.out);"),
    ("(kf(t, 0.25, 0.55, ease.out) * (1 - hint))", "(kf(t, 0.10, 0.40, ease.out) * (1 - hint))"),
    ("const o = kf(t, 4.88, 5.18, ease.inOut);", "const o = kf(t, 4.90, 5.20, ease.inOut);"),
    # S5
    ("const hp = kf(t, 0.03, 0.40, ease.out);", "const hp = kf(t, -0.20, 0.20, ease.out);"),
    ("const p = kf(t, 0.18 + d, 0.58 + d, ease.out);", "const p = kf(t, 0.00 + d, 0.40 + d, ease.out);"),
    ("const flash = kf(t, 0.20 + d, 0.45 + d, ease.out) * (1 - kf(t, 0.70 + d, 1.30 + d, ease.inOut));",
     "const flash = kf(t, 0.02 + d, 0.27 + d, ease.out) * (1 - kf(t, 0.52 + d, 1.12 + d, ease.inOut));"),
    ("const o = kf(t, 2.36, 2.66, ease.inOut);", "const o = kf(t, 2.40, 2.70, ease.inOut);"),
    # S6
    ("const p = kf(t, 0.04 + d, 0.34 + d, ease.back);", "const p = kf(t, -0.20 + d, 0.10 + d, ease.back);"),
    ("const wp = kf(t, 0.26, 0.72, ease.out);", "const wp = kf(t, 0.05, 0.50, ease.out);"),
    ("$('s6-tag').style.opacity = kf(t, 0.44, 0.84, ease.out)", "$('s6-tag').style.opacity = kf(t, 0.25, 0.65, ease.out)"),
    ("const pp = cl(kf(t, 0.72, 1.12, ease.back), 0, 1);", "const pp = cl(kf(t, 0.55, 0.95, ease.back), 0, 1);"),
    ("$('s6-foot').style.opacity = kf(t, 0.98, 1.34, ease.out)", "$('s6-foot').style.opacity = kf(t, 0.80, 1.16, ease.out)"),
    ("$('s6-glow').style.opacity = (kf(t, 0, 0.55, ease.out) * breath)", "$('s6-glow').style.opacity = (kf(t, -0.30, 0.20, ease.out) * breath)"),
]

if __name__ == "__main__":
    which = sys.argv[1] if len(sys.argv) > 1 else "all"
    if which in ("44", "all"):
        apply(HERE / "_scenes_js.txt", JS44)
    if which in ("15", "all"):
        apply(HERE / "_scenes_15s.js", JS15)
