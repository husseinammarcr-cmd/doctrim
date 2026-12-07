"""Flag white 'dead' frames — the failure mode where a cut leaves the canvas empty.

Usage: python3 qa_blanks.py frames [frames_v ...]
A frame counts as blank when under 0.4% of its pixels differ from white.
Any run of 2+ blanks is a visible flash and should fail the build.
"""
import sys, glob
import numpy as np
from PIL import Image

THRESH = 0.004


def runs(flags):
    out, i = [], 0
    while i < len(flags):
        if flags[i]:
            j = i
            while j + 1 < len(flags) and flags[j + 1]:
                j += 1
            out.append((i, j, j - i + 1))
            i = j + 1
        else:
            i += 1
    return out


def main(dirs):
    bad = 0
    for d in dirs:
        fs = sorted(glob.glob(d + "/*.jpg"))
        if not fs:
            print(f"{d}: no frames")
            bad = 2
            continue
        ink = []
        for f in fs:
            # "content" = any channel meaningfully darker than white, so bright
            # brand colours (yellow, lime) still count as a non-blank frame
            a = np.asarray(Image.open(f).convert("RGB"), dtype=np.int16)
            ink.append(float(((255 - a.min(axis=2)) > 12).mean()))
        blank = [x < THRESH for x in ink]
        r = runs(blank)
        worst = max((x[2] for x in r), default=0)
        flag = "OK" if worst <= 1 else "FAIL"
        print(f"{d}: {len(fs)} frames · min ink {min(ink):.4f} · blank frames {sum(blank)} · worst run {worst} · {flag}")
        if r:
            print("   runs:", r[:8])
        if worst > 1:
            bad = 1
    return bad


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:] or ["frames"]))
