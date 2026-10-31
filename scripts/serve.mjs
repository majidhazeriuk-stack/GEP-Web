#!/usr/bin/env node
/**
 * Serve the production build (dist/) with SPA route fallback.
 *
 * Usage: node scripts/serve.mjs [port]   (PORT env var also works)
 */

import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, normalize, resolve, sep } from "node:path";

const ROOT = resolve(import.meta.dirname, "..", "dist");
const PORT = Number(process.argv[2] ?? process.env.PORT ?? 3000);

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
};

/** Resolve a URL path to a file inside ROOT, or null if it escapes or is missing. */
function resolveFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const candidate = normalize(join(ROOT, decoded));
  if (candidate !== ROOT && !candidate.startsWith(ROOT + sep)) return null;
  return existsSync(candidate) && statSync(candidate).isFile() ? candidate : null;
}

function sendFile(response, filePath, statusCode = 200) {
  const type = MIME[extname(filePath).toLowerCase()] ?? "application/octet-stream";
  const cacheable = filePath.includes(`${sep}assets${sep}`);
  response.writeHead(statusCode, {
    "Content-Type": type,
    "Cache-Control": cacheable ? "public, max-age=31536000, immutable" : "no-cache",
  });
  createReadStream(filePath).pipe(response);
}

if (!existsSync(ROOT)) {
  console.error(`Missing ${ROOT}. Run "pnpm build" first.`);
  process.exit(1);
}

createServer((request, response) => {
  const requested = resolveFile(request.url ?? "/");
  if (requested) {
    sendFile(response, requested);
    return;
  }
  // Single-page app: serve index.html for unknown extension-less paths.
  if (!extname(request.url ?? "")) {
    sendFile(response, join(ROOT, "index.html"));
    return;
  }
  response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Not found");
}).listen(PORT, "0.0.0.0", () => {
  console.log(`Serving ${ROOT} at http://localhost:${PORT}/`);
});
