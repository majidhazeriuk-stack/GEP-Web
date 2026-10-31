/** Deployment base path without a trailing slash, e.g. "/gepenergy". */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

/**
 * Prefixes a file from `client/public` with the deployment base path.
 *
 * Files in `public/` keep their names through the build, so they are referenced
 * at runtime rather than imported. Those references must respect Vite's `base`,
 * otherwise a GitHub Pages project site served from `/gepenergy/` would request
 * them from the domain root.
 */
export function publicUrl(path: string): string {
  return `${BASE}/${path.replace(/^\/+/, "")}`;
}

/**
 * Applies `publicUrl` to every string (or array of strings) in an asset map.
 * Used so the asset modules can stay declarative.
 */
export function withPublicUrls<
  T extends Record<string, string | readonly string[]>,
>(assetMap: T): T {
  const prefixed: Record<string, string | string[]> = {};

  for (const [key, value] of Object.entries(assetMap)) {
    prefixed[key] =
      typeof value === "string" ? publicUrl(value) : value.map(publicUrl);
  }

  return prefixed as T;
}
