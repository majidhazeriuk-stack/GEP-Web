#!/usr/bin/env python3
"""Serve the built site (dist/) for local preview, with SPA route fallback.

Usage:
    pnpm build
    python3 serve_local.py [port]
"""

import os
import sys
import urllib.parse
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "dist")


class PreviewHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        route = urllib.parse.urlsplit(self.path).path
        if not os.path.isfile(self.translate_path(route)):
            self.path = "/index.html"
        super().do_GET()

    def end_headers(self):
        # Keep re-checks honest during design iterations.
        if not self.path.endswith(".html"):
            self.send_header("Cache-Control", "no-store")
        super().end_headers()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8000
    if not os.path.isdir(ROOT):
        sys.exit(f"Missing {ROOT}. Run `pnpm build` first.")
    with ThreadingHTTPServer(("0.0.0.0", port), PreviewHandler) as server:
        print(f"Serving {ROOT} at http://localhost:{port}/")
        server.serve_forever()


if __name__ == "__main__":
    main()
