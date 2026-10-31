# Image credits

## Photography

`gep-logo*, team-*, nest600*, mobility-*, nest3600*, aviation-*`
Original photography and renders from https://gepinnovation.com/, used with the
site owner's permission. Optimised to WebP for this build.

`nest600-cutout.png` is a 4× Real-ESRGAN upscale of the 666×375 cutout published
on the original site; `scripts/upscale_cutout.py` reproduces it.

## Decorative scenery

All three scenery layers are CC0 (public domain dedication) — no attribution is
legally required, but the sources are recorded here for traceability.
Assets are cropped, resized and re-encoded to WebP.

| File | Source (Wikimedia Commons) | Licence |
| --- | --- | --- |
| `nature-misty-forest-lake.webp` | [Mist over the lake shore (Unsplash)](https://commons.wikimedia.org/wiki/File:Mist_over_the_lake_shore_(Unsplash).jpg) | CC0 |
| `nature-soft-woodland-canopy.webp` | [Pine trees and fog (Unsplash)](https://commons.wikimedia.org/wiki/File:Pine_trees_and_fog_(Unsplash).jpg) | CC0 |
| `nature-sunlit-meadow.webp` | [Silence (222457827)](https://commons.wikimedia.org/wiki/File:Silence_(222457827).jpeg) | CC0 |

To regenerate them from full-resolution originals:

```bash
python3 scripts/prepare_scenery.py <directory containing lake1.jpg, pine1.jpg, meadow3.jpeg>
```
