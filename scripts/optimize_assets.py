#!/usr/bin/env python3
"""Optimise staged photography in client/public/images.

- Converts large opaque photos to WebP (max 1800px long edge, quality 82).
- Upscales the low-resolution product cutout so it stays crisp at hero size.
Requires ImageMagick (`convert`).
"""

import os
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIR = os.path.join(ROOT, "client", "public", "images")

# source file (without extension handled below) -> long edge cap
PHOTOS = [
    "nest600-product.jpg",
    "nest600-1.jpg",
    "nest600-2.jpg",
    "nest600-3.jpg",
    "nest600-4.jpg",
    "mobility-1.png",
]

CUTOUT = "nest600-cutout.png"


def run(*args):
    subprocess.run(["convert", *args], check=True)


def convert_photo(name):
    source = os.path.join(DIR, name)
    target = os.path.join(DIR, os.path.splitext(name)[0] + ".webp")
    run(
        source,
        "-auto-orient",
        "-resize",
        "1800x1800>",
        "-quality",
        "82",
        "-define",
        "webp:method=6",
        target,
    )
    before = os.path.getsize(source) // 1024
    after = os.path.getsize(target) // 1024
    print(f"{name:22} {before:5} KB -> {os.path.basename(target):22} {after:5} KB")
    if source != target:
        os.remove(source)


def upscale_cutout():
    target = os.path.join(DIR, CUTOUT)
    run(target, "-filter", "Lanczos", "-resize", "200%", "-strip", target)
    print(f"{CUTOUT} upscaled to 200%")


if __name__ == "__main__":
    for photo in PHOTOS:
        convert_photo(photo)
    upscale_cutout()
