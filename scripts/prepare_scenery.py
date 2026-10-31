#!/usr/bin/env python3
"""Build the three decorative scenery layers from CC0 source photography.

Sources are full-resolution originals downloaded from Wikimedia Commons and are
released under CC0, so no attribution is required (see images/CREDITS.md).

Usage: python3 scripts/prepare_scenery.py <source-dir>
"""

import os
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "client", "public", "images")

# output file -> (source file, crop WxH+X+Y or None, final width)
SCENES = {
    # Wide hero band. Keep the shoreline visible to the right of the left scrim.
    "nature-misty-forest-lake.webp": ("lake1.jpg", "3200x1600+1400+700", 2400),
    # Canopy layer sits on the right half of the page.
    "nature-soft-woodland-canopy.webp": ("pine1.jpg", "3200x2000+900+300", 2200),
    # Inner-page band: drop the empty sky so grass fills the visible height.
    "nature-sunlit-meadow.webp": ("meadow3.jpeg", "2048x760+0+430", 2048),
}

# Tone lift so the scenery still reads through the 22-32% page opacity and scrim.
TONE = ["-modulate", "100,118,100", "-brightness-contrast", "-3x14"]


def build(source_dir, out_name, source, crop, width):
    source_path = os.path.join(source_dir, source)
    target_path = os.path.join(OUT_DIR, out_name)
    args = ["convert", source_path, "-auto-orient"]
    if crop:
        args += ["-crop", crop, "+repage"]
    args += ["-resize", f"{width}x>", *TONE]
    args += [
        "-strip",
        "-quality", "78",
        "-define", "webp:method=6",
        target_path,
    ]
    subprocess.run(args, check=True)
    size = os.path.getsize(target_path) // 1024
    dims = subprocess.run(
        ["identify", "-format", "%wx%h", target_path],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    print(f"{out_name:34} {dims:10} {size:4} KB")


if __name__ == "__main__":
    source_dir = sys.argv[1] if len(sys.argv) > 1 else "."
    if not os.path.isdir(OUT_DIR):
        os.makedirs(OUT_DIR, exist_ok=True)
    for out_name, (source, crop, width) in SCENES.items():
        build(source_dir, out_name, source, crop, width)
