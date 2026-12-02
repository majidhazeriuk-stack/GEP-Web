# GEP Innovation — Green Energy & Power

Marketing site for GEP Innovation Ltd., built around the **GEP Nest 600** portable
solar power station. React 19 + Vite 7 + Tailwind 4, with Wouter routing and
Framer Motion.

The site is fully static: there is no backend, database, authentication or payment
integration. The quote request prepares a draft in the visitor's browser (email,
copy or download) — nothing is submitted to a server.

## Scripts

| Command | What it does |
| --- | --- |
| `pnpm dev` | Vite dev server (honours `PORT`, default 5173) |
| `pnpm build` | Production build into `dist/` |
| `pnpm start` | Serve `dist/` on port 3000 (or `PORT`) with SPA fallback |
| `pnpm preview` | Preview the built site with Vite |
| `pnpm check` | TypeScript type check |
| `pnpm format` | Prettier |

For a dependency-free local preview you can also run:

```bash
pnpm build && python3 serve_local.py 8000
```

## Structure

```
client/
  index.html
  public/images/          All photography and decorative scenery
  src/
    App.tsx               Routes, header/footer shell
    pages/                Home, product, catalogue, applications, about, contact
    components/           Product showcase, quote dialog, navigation, footer
    lib/                  Asset paths and class-name helper
scripts/                  Asset pipeline and the static file server
```

Routes: `/`, `/gep-nest-600`, `/product/gep-nest-600`,
`/product-category/solar-power-stations`, `/applications`, `/future-plans`,
`/e-bike-and-scooter-sharing`, `/gep-nest-3600`,
`/hybrid-contra-rotating-propeller-enigne`, `/about-us`, `/contact`.

## 3D models

Two models live in `client/public/models/`:

| File | Description | Size |
| --- | --- | --- |
| `solar-kiosk.glb` | Modelled kiosk — 138 meshes, 69k verts, 9 embedded textures, ~3.0 × 3.1 × 1.7 m | 2.7 MB |
| `gep-nest-600.glb` | 2.5D cutout extrusion of the product photo, ~1.2 × 1.1 × 0.2 m | 570 KB |

Both are self-contained (textures embedded, no external files). Inspect either with
`/models/viewer.html` — it reads `?model=<filename>` and defaults to the kiosk.

`solar-kiosk.glb` was optimised from a 6.8 MB export: opaque textures became JPEG,
the single alpha texture stayed PNG, and the binary chunk was repacked.

```bash
.venv-3d/bin/python scripts/optimize_glb.py input.glb output.glb
```

The viewer loads three.js from a CDN, so it needs a network connection; the site
itself does not.

## 2.5D product model

`client/public/models/gep-nest-600.glb` is a textured 2.5D model built from the
product cutout: the alpha silhouette is extruded into a solid, the photograph is
mapped onto the front and back faces, and the side walls take the average edge
colour. It is centred on the origin, Y-up, roughly 1.21 × 1.10 × 0.16 m.

Regenerate it (thickness in metres):

```bash
python3 -m venv .venv-3d
.venv-3d/bin/pip install trimesh numpy pillow shapely scikit-image mapbox_earcut
.venv-3d/bin/python scripts/make_glb.py --depth 0.16
```

### Product cutout resolution

The original site only ever published the Nest 600 cutout at 666×375 px, which
looks soft at hero size. `scripts/upscale_cutout.py` runs it through Real-ESRGAN
(4×, CPU) and rebuilds the alpha edge, producing a 1600×901 PNG. Regenerate it:

```bash
.venv-3d/bin/pip install torch torchvision spandrel \
  --index-url https://download.pytorch.org/whl/cpu
curl -L -o .venv-3d/models/RealESRGAN_x4.pth \
  https://huggingface.co/ai-forever/Real-ESRGAN/resolve/main/RealESRGAN_x4.pth
.venv-3d/bin/python scripts/upscale_cutout.py --width 1600
```

The untouched 666×375 original is kept in `scripts/sources/` (outside the build).
Re-run `make_glb.py` afterwards so the 3D model picks up the sharper texture.

Open `client/public/models/viewer.html` from the served site (e.g.
`http://localhost:8000/models/viewer.html`) to inspect it. The viewer loads
three.js from a CDN, so it needs a network connection; the site itself does not.

## Assets

All imagery is self-hosted from `client/public/images/` and registered in
`client/src/lib/assets.ts`, `pageAssets.ts` and `salesAssets.ts`.

- `scripts/fetch_assets.py` — re-download the original product/team photography.
- `scripts/optimize_assets.py` — convert and resize photos to WebP.
- `scripts/prepare_scenery.py` — rebuild the decorative scenery layers.

See `client/public/images/CREDITS.md` for licences.

## Deployment

`pnpm build` produces a static `dist/` folder that can be served by any web
server. Client-side routes need a fallback to `index.html`, otherwise a deep
link 404s on refresh.

See [DEPLOY.md](./DEPLOY.md) for the live setup: accounts, DNS records, the
deploy pipeline and the client handover steps.

### Netlify (current host)

`netlify.toml` holds everything the build needs — command, publish directory,
Node/pnpm versions, the SPA fallback (`/*` → `/index.html`, status 200) and cache
headers — so the dashboard needs no manual configuration beyond connecting the
repository.

1. **Add new site → Import an existing project**, pick the repository.
2. Accept the detected settings (`pnpm build`, `dist`) and deploy.
3. **Domain management → Add a domain**, then choose **external DNS**. Create the
   records Netlify shows at the registrar (`A` for the apex, `CNAME` for `www`).

The site redeploys on every push to `main`. No base path is needed because it is
served from the domain root.

> Only the web records may change. `MX`, `SPF`/`DMARC` `TXT` records and the
> `autodiscover` CNAME carry the company's Microsoft 365 email — leave them
> untouched.

### Docker

`docker build -t gep .` then `docker run -p 3000:3000 gep` serves the built site
through `scripts/serve.mjs`, which includes the SPA fallback.

### GitHub Pages (optional)

GitHub Pages needs the repository to be **public** on a free plan. If you make it
public, add a workflow that runs `pnpm build`, sets `VITE_BASE=/<repo>/`, copies
`dist/index.html` to `dist/404.html`, and uses `actions/deploy-pages`. The app
already supports this: `vite.config.ts` reads `VITE_BASE`, the router applies it
via `Router base`, and runtime asset URLs use `publicUrl` in
`client/src/lib/publicUrl.ts`.
