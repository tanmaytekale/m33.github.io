"""
make the site's pictures small enough to load fast, without losing the originals.

- every original lives in media-src/ (same folders as public/), which is never published.
- every picture the site shows is written to public/ as webp, no wider than it is ever drawn
  (about twice its widest on-screen size, at most 1600 px), quality 80.
- references in src/, public/events.json and the html pages are pointed at the webp files.

run from the project folder:  python tools/optimize-images.py
add a new photo: put the original in media-src/<folder>/, point the code at <folder>/<name>.<ext>, run this.
"""
from __future__ import annotations

import json
import re
import shutil
import sys
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
SRC_DIR = ROOT / "media-src"
RASTER = {".jpg", ".jpeg", ".png", ".avif", ".webp"}
MAX_W = 1600
QUALITY = 80

# how wide each picture is drawn, at most, in device pixels: twice its laptop width (for sharp screens),
# or its width on a phone at 3x, whichever is larger. measured with a real browser on phone, laptop and wide screens.
# anything not listed gets the widest size.
_sizes = ROOT / "tools" / "drawn-sizes.json"
# keyed without the extension, so a picture keeps its size when its format changes
DRAWN: dict[str, int] = {str(Path(k).with_suffix("").as_posix()): v for k, v in json.loads(_sizes.read_text()).items()} if _sizes.exists() else {}
# pictures kept pixel for pixel (lossless webp, never resized): the grain tiles at exactly 1000 px
LOSSLESS = {"brand/m33-red-grain-1000"}

TEXT_FILES = [*ROOT.glob("src/**/*.ts"), *ROOT.glob("src/**/*.tsx"), *ROOT.glob("src/**/*.css"), PUBLIC / "events.json", ROOT / "index.html", ROOT / "events.html"]
REF = re.compile(r"(?:\./|/)?((?:photos|events|founders|brand)/[A-Za-z0-9_./ -]+?\.(?:jpg|jpeg|png|avif|webp))")


def stash_originals() -> None:
    """move every raster picture out of public/ into media-src/, keeping folders. nothing is deleted."""
    for f in list(PUBLIC.rglob("*")):
        if f.is_file() and f.suffix.lower() in RASTER:
            rel = f.relative_to(PUBLIC)
            dest = SRC_DIR / rel
            if dest.exists():
                continue  # already stashed; the file in public/ is a generated copy
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(f), str(dest))


def referenced() -> set[str]:
    refs: set[str] = set()
    for t in TEXT_FILES:
        if t.exists():
            refs |= set(REF.findall(t.read_text(encoding="utf-8")))
    return refs


def original_for(ref: str) -> Path | None:
    """the original behind a reference: same path, or same name with any raster extension."""
    p = SRC_DIR / ref
    if p.exists():
        return p
    for ext in RASTER:
        q = p.with_suffix(ext)
        if q.exists():
            return q
    return None


def build(ref: str, orig: Path) -> str:
    rel = Path(ref)
    out_rel = rel.with_suffix(".webp").as_posix()
    out = PUBLIC / out_rel
    if out.exists() and out.stat().st_mtime >= orig.stat().st_mtime:
        return out_rel
    if rel.with_suffix("").as_posix() in LOSSLESS:
        out.parent.mkdir(parents=True, exist_ok=True)
        Image.open(orig).save(out, "WEBP", lossless=True, method=6)
        return out_rel
    im = ImageOps.exif_transpose(Image.open(orig))
    alpha = im.mode in ("RGBA", "LA") or (im.mode == "P" and "transparency" in im.info)
    im = im.convert("RGBA" if alpha else "RGB")
    drawn = DRAWN.get(rel.with_suffix("").as_posix()) or MAX_W
    target = min(im.width, MAX_W, max(480, drawn))
    if im.width > target:
        im = im.resize((target, round(im.height * target / im.width)), Image.LANCZOS)
    out.parent.mkdir(parents=True, exist_ok=True)
    im.save(out, "WEBP", quality=QUALITY, method=6)
    return out_rel


def main() -> None:
    stash_originals()
    refs = referenced()
    mapping: dict[str, str] = {}
    missing = []
    for ref in sorted(refs):
        orig = original_for(ref)
        if orig is None:
            missing.append(ref)
            continue
        mapping[ref] = build(ref, orig)
    # point the code at the webp files
    for t in TEXT_FILES:
        if not t.exists():
            continue
        s = t.read_text(encoding="utf-8")
        n = REF.sub(lambda m: m.group(0).replace(m.group(1), mapping.get(m.group(1), m.group(1))), s)
        if n != s:
            t.write_text(n, encoding="utf-8")
    before = sum((original_for(r) or Path()).stat().st_size for r in mapping if original_for(r))
    after = sum((PUBLIC / v).stat().st_size for v in mapping.values())
    print(f"{len(mapping)} pictures: {before // 1024} KB of originals -> {after // 1024} KB served")
    if missing:
        print("referenced but no original found (left as they are):", *missing, sep="\n  ", file=sys.stderr)


if __name__ == "__main__":
    main()
