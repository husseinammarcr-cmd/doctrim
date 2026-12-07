"""Write an SRT from a cue-sheet.json (the mix's own timing, not a re-guess).

Usage: python3 mk_srt.py 15s/cue-sheet.json doctrim-ad-15s.srt
"""
import json, sys
from pathlib import Path


def stamp(x):
    ms = int(round(x * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def main(src, dst):
    d = json.loads(Path(src).read_text())
    out = []
    for i, ln in enumerate(d["lines"], 1):
        out.append(f"{i}\n{stamp(ln['cue'])} --> {stamp(ln['ends'])}\n{ln['text']}\n")
    Path(dst).write_text("\n".join(out))
    print(f"{dst}: {len(d['lines'])} cues · {d['duration']}s")


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])
