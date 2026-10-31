#!/usr/bin/env python3
"""Shrink a GLB by recompressing its embedded textures.

Textures that are fully opaque become JPEG; textures that use alpha stay PNG.
The binary chunk is repacked and every bufferView offset is rewritten, so
geometry, accessors and materials are untouched.

Usage: python3 scripts/optimize_glb.py <input.glb> [output.glb]
"""

import io
import json
import os
import struct
import sys

from PIL import Image

GLB_MAGIC = 0x46546C67
JSON_CHUNK = 0x4E4F534A
BIN_CHUNK = 0x004E4942
JSON_TYPE = 0x4E4F534A
JPEG_QUALITY = 88


def read_glb(path):
    data = open(path, "rb").read()
    magic, version, length = struct.unpack("<III", data[:12])
    if magic != GLB_MAGIC:
        sys.exit(f"{path} is not a GLB file")

    offset = 12
    gltf = None
    binary = b""
    while offset < length:
        chunk_length, chunk_type = struct.unpack("<II", data[offset : offset + 8])
        chunk = data[offset + 8 : offset + 8 + chunk_length]
        if chunk_type == JSON_CHUNK:
            gltf = json.loads(chunk.decode("utf-8"))
        elif chunk_type == BIN_CHUNK:
            binary = chunk
        offset += 8 + chunk_length
    return gltf, binary


def view_bytes(gltf, binary, index):
    view = gltf["bufferViews"][index]
    start = view.get("byteOffset", 0)
    return binary[start : start + view["byteLength"]]


def recompress(raw):
    """Return (bytes, mimeType) for a recompressed texture.

    Textures needing alpha are left untouched: PNG beats WebP at this size and
    avoids requiring the EXT_texture_webp extension in every viewer.
    """
    image = Image.open(io.BytesIO(raw))
    has_alpha = (
        image.mode in ("RGBA", "LA") and image.getchannel("A").getextrema()[0] < 255
    )
    if has_alpha:
        return raw, "image/png"

    buffer = io.BytesIO()
    image.convert("RGB").save(
        buffer, format="JPEG", quality=JPEG_QUALITY, optimize=True, progressive=True
    )
    return buffer.getvalue(), "image/jpeg"


def write_glb(gltf, binary, path):
    json_bytes = json.dumps(gltf, separators=(",", ":")).encode("utf-8")
    json_bytes += b" " * (-len(json_bytes) % 4)
    binary += b"\x00" * (-len(binary) % 4)

    total = 12 + 8 + len(json_bytes) + 8 + len(binary)
    with open(path, "wb") as handle:
        handle.write(struct.pack("<III", GLB_MAGIC, 2, total))
        handle.write(struct.pack("<II", len(json_bytes), JSON_TYPE))
        handle.write(json_bytes)
        handle.write(struct.pack("<II", len(binary), BIN_CHUNK))
        handle.write(binary)


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    source = sys.argv[1]
    target = sys.argv[2] if len(sys.argv) > 2 else source

    gltf, binary = read_glb(source)
    original_size = os.path.getsize(source)

    # Replace the payload of every bufferView referenced by an image.
    image_payloads = {}
    uses_webp = False
    for index, image in enumerate(gltf.get("images", [])):
        if "bufferView" not in image:
            continue
        view_index = image["bufferView"]
        raw = view_bytes(gltf, binary, view_index)
        packed, mime = recompress(raw)
        image_payloads[view_index] = packed
        image["mimeType"] = mime
        if mime == "image/webp":
            uses_webp = True
        print(
            f"  image {index}: {len(raw) // 1024:5} KB -> {len(packed) // 1024:5} KB  {mime}"
        )

    # Repack the binary chunk: views keep their order, offsets are rewritten.
    new_binary = bytearray()
    for view_index, view in enumerate(gltf["bufferViews"]):
        payload = image_payloads.get(view_index)
        if payload is None:
            payload = view_bytes(gltf, binary, view_index)
        new_binary += b"\x00" * (-len(new_binary) % 4)
        view["byteOffset"] = len(new_binary)
        view["byteLength"] = len(payload)
        new_binary += payload

    gltf["buffers"][0]["byteLength"] = len(new_binary)

    if uses_webp:
        used = gltf.setdefault("extensionsUsed", [])
        if "EXT_texture_webp" not in used:
            used.append("EXT_texture_webp")

    write_glb(gltf, bytes(new_binary), target)

    final_size = os.path.getsize(target)
    print(
        f"{os.path.basename(target)}: {original_size // 1024} KB -> {final_size // 1024} KB "
        f"({100 - final_size * 100 // original_size}% smaller)"
    )


if __name__ == "__main__":
    main()
