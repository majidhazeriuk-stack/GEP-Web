#!/usr/bin/env python3
"""Turn the Nest 600 cutout into a textured GLB model.

The source is a single photograph, so this is a 2.5D conversion rather than a
true sculpt: the alpha silhouette is extruded into a solid and the photo is
mapped onto the front and back faces, with side walls tinted from edge pixels.

Usage:
    .venv-3d/bin/python scripts/make_glb.py [--depth 0.18]

Output: client/public/models/gep-nest-600.glb and a helper page next to it.
"""

import argparse
import io
import os
import sys

import numpy as np
import trimesh
from PIL import Image
from shapely.geometry import MultiPolygon, Polygon
from shapely.ops import unary_union
from skimage import measure

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(ROOT, "client", "public", "images", "nest600-cutout.png")
OUT_DIR = os.path.join(ROOT, "client", "public", "models")
OUT_GLB = os.path.join(OUT_DIR, "gep-nest-600.glb")

# Model units: the Nest 600 measures roughly 1.1 m tall in real life.
TARGET_HEIGHT_M = 1.1
ALPHA_CUTOFF = 0.5


def load_cutout():
    """Return the trimmed RGBA image plus its alpha mask."""
    image = Image.open(SOURCE).convert("RGBA")
    alpha = np.asarray(image)[:, :, 3] / 255.0
    rows = np.where(alpha.max(axis=1) > ALPHA_CUTOFF)[0]
    cols = np.where(alpha.max(axis=0) > ALPHA_CUTOFF)[0]
    box = (cols.min(), rows.min(), cols.max() + 1, rows.max() + 1)
    trimmed = image.crop(box)
    mask = np.asarray(trimmed)[:, :, 3] / 255.0
    return trimmed, mask


def mask_to_polygon(mask):
    """Trace the opaque region into one simplified shapely polygon."""
    # Pad so a contour touching the border still closes cleanly.
    padded = np.pad(mask, 1, constant_values=0)
    rings = []
    for contour in measure.find_contours(padded, ALPHA_CUTOFF):
        if len(contour) < 8:
            continue
        # find_contours returns (row, col); shapely wants (x, y).
        points = [(float(point[1]) - 1.0, float(point[0]) - 1.0) for point in contour]
        ring = Polygon(points)
        if ring.is_valid and ring.area > 25:
            rings.append(ring)

    if not rings:
        sys.exit("No silhouette found - check the source alpha channel.")

    merged = unary_union(rings)
    if isinstance(merged, MultiPolygon):
        merged = max(merged.geoms, key=lambda part: part.area)
    # Tolerance is in pixels; a little smoothing removes tracing jaggies.
    return merged.buffer(-0.8).buffer(1.4).buffer(-0.6).simplify(0.4)


def rough_base_color(image, mask):
    """Average colour of the opaque pixels, used for the side walls."""
    rgba = np.asarray(image).astype(float)
    pixels = rgba[mask > ALPHA_CUTOFF]
    return (pixels[:, :3].mean(axis=0) / 255.0).tolist()


def build_mesh(polygon, image, mask, depth_m):
    """Extrude the silhouette and attach planar UVs to the front and back caps."""
    # Normalise to model units: the image is scaled so its height is realistic.
    minx, miny, maxx, maxy = polygon.bounds
    width_px = maxx - minx
    height_px = maxy - miny
    metres_per_pixel = TARGET_HEIGHT_M / height_px
    depth_px = depth_m / metres_per_pixel

    mesh = trimesh.creation.extrude_polygon(polygon, height=depth_px, engine="earcut")
    # Extrusion runs along +Z; recentre it on the origin plane.
    mesh.vertices[:, 2] -= depth_px / 2.0

    # Split into caps (front/back) and walls so each gets its own material:
    # the photo on the caps, flat shelf colour on the sides.
    cap_mask = np.abs(mesh.face_normals[:, 2]) > 0.9
    textured, walls = (
        mesh.submesh([np.where(face_index)[0]], append=False)[0]
        for face_index in (cap_mask, ~cap_mask)
    )

    planar_uv = np.column_stack(
        [
            (textured.vertices[:, 0] - minx) / width_px,
            1.0 - (textured.vertices[:, 1] - miny) / height_px,
        ]
    )
    # The photo must not be tinted: keep the base colour factor at white.
    textured.visual = trimesh.visual.TextureVisuals(
        uv=planar_uv,
        image=image,
        material=trimesh.visual.material.PBRMaterial(
            baseColorTexture=image,
            baseColorFactor=[1.0, 1.0, 1.0, 1.0],
            metallicFactor=0.0,
            roughnessFactor=0.75,
        ),
    )

    walls.visual = trimesh.visual.TextureVisuals(
        uv=np.zeros((len(walls.vertices), 2)),
        material=trimesh.visual.material.PBRMaterial(
            baseColorFactor=rough_base_color(image, mask) + [1.0],
            metallicFactor=0.0,
            roughnessFactor=0.65,
        ),
    )

    combined = trimesh.Scene()
    combined.add_geometry(textured, node_name="cutout_faces")
    combined.add_geometry(walls, node_name="cutout_edges")

    # Work in pixels, then scale the whole scene down to metres once.
    combined.apply_scale(metres_per_pixel)
    combined.apply_translation(
        [
            -(minx + width_px / 2.0) * metres_per_pixel,
            -(miny + height_px / 2.0) * metres_per_pixel,
            0.0,
        ]
    )
    return combined


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--depth",
        type=float,
        default=0.16,
        help="Extrusion depth in metres (default 0.16)",
    )
    args = parser.parse_args()

    os.makedirs(OUT_DIR, exist_ok=True)
    image, mask = load_cutout()
    polygon = mask_to_polygon(mask)
    scene = build_mesh(polygon, image, mask, args.depth)

    glb = scene.export(file_type="glb")
    with open(OUT_GLB, "wb") as handle:
        handle.write(glb)

    bounds = scene.bounds
    size = bounds[1] - bounds[0]
    print(f"source   {image.width}x{image.height} px")
    print(f"polygon  {polygon.area:.0f} px^2, {len(polygon.exterior.coords)} points")
    print(f"mesh     {len(scene.geometry)} parts")
    print(f"size     {size[0]:.2f} x {size[1]:.2f} x {size[2]:.2f} m")
    print(f"output   {OUT_GLB}  ({len(glb) // 1024} KB)")


if __name__ == "__main__":
    main()
