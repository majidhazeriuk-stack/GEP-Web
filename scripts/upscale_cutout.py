#!/usr/bin/env python3
"""Upscale the Nest 600 cutout 4x with Real-ESRGAN and rebuild its alpha edge.

The best source available is 666x375 px, so a neural upscaler is used rather
than a plain resize. Two details matter:

* The source PNG stores transparent pixels as black, so it is composited onto
  white first - otherwise the network upscales a black background instead of
  the product.
* The alpha channel is resized separately and kept anti-aliased, so the
  silhouette stays clean without hard, jagged edges.

Output: client/public/images/nest600-cutout.png
"""

import argparse
import os
import sys

import numpy as np
import torch
from PIL import Image, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(ROOT, "scripts", "sources", "nest600-cutout-source.png")
TARGET = os.path.join(ROOT, "client", "public", "images", "nest600-cutout.png")
WEIGHTS = os.path.join(ROOT, ".venv-3d", "models", "RealESRGAN_x4.pth")
SCALE = 4


def load_model():
    import spandrel

    if not os.path.exists(WEIGHTS):
        sys.exit(f"Missing {WEIGHTS}. Download RealESRGAN_x4.pth into it first.")
    return spandrel.ModelLoader().load_from_file(WEIGHTS).model.eval()


def flatten_onto_white(image):
    """Composite RGBA onto white so transparent pixels do not read as black."""
    background = Image.new("RGBA", image.size, (255, 255, 255, 255))
    return Image.alpha_composite(background, image).convert("RGB")


def upscale(model, image):
    """Run one forward pass; the whole image is small enough to fit at once."""
    pixels = np.asarray(image).astype(np.float32) / 255.0
    tensor = torch.from_numpy(pixels).permute(2, 0, 1).unsqueeze(0)
    with torch.no_grad():
        result = model(tensor)
    array = result.clamp(0, 1).squeeze(0).permute(1, 2, 0).numpy()
    return Image.fromarray((array * 255).round().astype(np.uint8))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--width",
        type=int,
        default=1600,
        help="Final image width in pixels (default 1600)",
    )
    parser.add_argument(
        "--sharpen",
        type=float,
        default=1.0,
        help="Unsharp mask amount in percent (default 100)",
    )
    args = parser.parse_args()

    if not os.path.exists(SOURCE):
        sys.exit(f"Missing {SOURCE}")

    source = Image.open(SOURCE).convert("RGBA")
    print(f"source   {source.width}x{source.height}")

    print("upscaling 4x on CPU…")
    enlarged = upscale(load_model(), flatten_onto_white(source))
    print(f"esrgan   {enlarged.width}x{enlarged.height}")

    if args.width and enlarged.width > args.width:
        height = round(enlarged.height * args.width / enlarged.width)
        enlarged = enlarged.resize((args.width, height), Image.LANCZOS)
        print(f"resized  {enlarged.width}x{enlarged.height}")

    # Sharpen after the final resize so the result does not read as soft.
    if args.sharpen > 0:
        enlarged = enlarged.filter(
            ImageFilter.UnsharpMask(radius=1.2, percent=int(args.sharpen), threshold=3)
        )

    # Rebuild the silhouette: resize the original alpha and keep it smooth.
    alpha = source.getchannel("A").resize(enlarged.size, Image.LANCZOS)
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.4))
    # Mild curve: push semi-transparent edge pixels outward, no hard cutoff.
    alpha = alpha.point(lambda value: min(255, int(255 * (value / 255) ** 0.75)))
    enlarged.putalpha(alpha)

    enlarged.save(TARGET, optimize=True)
    size_kb = os.path.getsize(TARGET) // 1024
    print(f"output   {TARGET}")
    print(f"         {enlarged.width}x{enlarged.height}, {size_kb} KB")
    if size_kb > 1200:
        print("         tip: lower --width to shrink the file")


if __name__ == "__main__":
    main()
