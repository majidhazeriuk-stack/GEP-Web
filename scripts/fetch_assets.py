#!/usr/bin/env python3
"""Stage the site's original photography from gepinnovation.com into client/public/images.

Run from the project root:  python3 scripts/fetch_assets.py
"""

import os
import sys
import urllib.parse
import urllib.request
from http.cookiejar import CookieJar

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT_DIR = os.path.join(ROOT, "client", "public", "images")
BASE = "https://gepinnovation.com/wp-content/uploads/"
SLIDER = "https://gepinnovation.com/wp-content/uploads/slider/cache/"
SLIDER4 = "https://gepinnovation.com/wp-content/uploads/slider4/"

# local filename -> ordered candidate source URLs (first working wins)
ASSETS = {
    "gep-logo.jpg": [BASE + "2026/01/cropped-Gep-logo-2-1.jpg"],
    "team-majid.jpg": [BASE + "2026/01/Majid.jpg"],
    "team-vahid.jpeg": [BASE + "2026/01/4.jpeg"],
    "team-mohammad.jpg": [BASE + "2026/01/3.jpg"],
    "team-berk.jpeg": [BASE + "2026/01/Berk.jpeg"],
    "nest600-product.jpg": [BASE + "2026/01/edited-2-1-scaled.jpg"],
    "nest600-1.jpg": [BASE + "2026/01/edited-1-scaled.jpg"],
    "nest600-2.jpg": [BASE + "2026/01/edited-5-scaled.jpg"],
    "nest600-3.jpg": [BASE + "2026/01/edited-6-scaled.jpg"],
    "nest600-4.jpg": [BASE + "2026/01/edited-7-scaled.jpg"],
    "nest600-cutout.png": [
        BASE + "2026/01/Gepnest600.png",
        SLIDER + "406ea0631edb2f41484e55f7ac853fb0/Gepnest600.png",
    ],
    "mobility-1.png": [
        BASE + "2026/01/gepebike.png",
        SLIDER + "bdac743ee00c9727bc2ec590274498d5/gepebike.png",
    ],
    "mobility-2.jpg": [
        BASE + "2026/01/chargingstandforgepebikes.jpg",
        SLIDER + "98be6f15f9d073b14c63c1da72456c59/chargingstandforgepebikes.jpg",
    ],
    "mobility-3.jpg": [
        BASE + "2026/01/chargingstationmap.jpg",
        SLIDER + "427fae73c2bd3892d32c8de2fbf88cb0/chargingstationmap.jpg",
    ],
    "nest3600-1.png": [
        SLIDER + "ba659af914094cc7911de4eb007e5122/120Opened-remove-backgroundcom.png",
    ],
    "nest3600-2.png": [
        SLIDER + "02498cdd2050d303bf0e382085965a8b/"
        "ChatGPT20Image20Aug20172C2020252C2009_43_0720PM-remove-backgroundcom.png",
    ],
    "nest3600-3.png": [
        SLIDER + "ac28d3a37d14cc2f4f073cdbb9976685/full20box202-remove-backgroundcom.png",
    ],
    "aviation-1.png": [SLIDER4 + "1.png"],
    "aviation-2.png": [SLIDER4 + "2.png"],
    "aviation-3.png": [SLIDER4 + "3.png"],
}

HEADERS = {
    "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36",
    "Referer": "https://gepinnovation.com/",
}


def download(url):
    request = urllib.request.Request(url, headers=HEADERS)
    opener = urllib.request.build_opener(
        urllib.request.HTTPCookieProcessor(CookieJar())
    )
    with opener.open(request, timeout=60) as response:
        content_type = response.headers.get("Content-Type", "")
        if not content_type.startswith("image/"):
            raise ValueError(f"not an image ({content_type})")
        return response.read()


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    failures = []
    for name, candidates in ASSETS.items():
        target = os.path.join(OUT_DIR, name)
        if os.path.exists(target) and os.path.getsize(target) > 0:
            print(f"skip  {name} (already present)")
            continue
        for url in candidates:
            try:
                payload = download(url)
            except Exception as error:  # try the next candidate
                print(f"  ! {url} -> {error}")
                continue
            with open(target, "wb") as handle:
                handle.write(payload)
            print(f"ok    {name}  {len(payload) // 1024} KB  <- {url.rsplit('/', 1)[-1]}")
            break
        else:
            failures.append(name)

    if failures:
        print("\nFailed:", ", ".join(failures))
        return 1
    print(f"\nAll {len(ASSETS)} assets staged in {OUT_DIR}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
