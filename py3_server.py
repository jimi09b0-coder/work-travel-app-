#!/usr/bin/env python3
"""Local Python 3 bridge for WorkWay Smart / Pydroid 3.

Run from the repository root:
    python py3_server.py
Then open http://127.0.0.1:8080/ on the same Android device.
The server binds to loopback by default and exposes no secrets or database writes.
"""
from __future__ import annotations

import argparse
import json
import platform
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent


class WorkWayHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        # Prevent Android WebView/Pydroid from keeping an obsolete JavaScript bundle.
        path = urlsplit(self.path).path
        if path == "/api/health":
            # Allow the installed Android WebView (localhost origin) to probe Pydroid.
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Accept, Content-Type")
        if path != "/api/health" and path.endswith((".html", ".js", ".css", ".webmanifest")):
            self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
            self.send_header("Pragma", "no-cache")
        super().end_headers()

    def do_OPTIONS(self):
        if urlsplit(self.path).path == "/api/health":
            self.send_response(204)
            self.send_header("Access-Control-Allow-Origin", "*")
            self.send_header("Access-Control-Allow-Methods", "GET, OPTIONS")
            self.send_header("Access-Control-Allow-Headers", "Accept, Content-Type")
            self.end_headers()
            return
        self.send_error(404, "Unknown local WorkWay API endpoint")

    def do_GET(self):
        path = urlsplit(self.path).path
        if path == "/api/health":
            version = platform.python_version()
            payload = {
                "service": "WorkWay Smart Python 3 bridge",
                "application": "WorkWay Smart",
                "status": "ok",
                "runtime": "Python 3",
                "python": version,
                "python_version": version,
            }
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)
            return
        if path == "/api" or path.startswith("/api/"):
            self.send_error(404, "Unknown local WorkWay API endpoint")
            return
        if path == "/":
            self.path = "/index.html"
        super().do_GET()

    def log_message(self, fmt, *args):
        print("[WorkWay PY3] " + (fmt % args))


def main():
    parser = argparse.ArgumentParser(description="Run WorkWay Smart locally with Python 3.")
    parser.add_argument("--host", default="127.0.0.1", help="Bind address (default: 127.0.0.1)")
    parser.add_argument("--port", type=int, default=8080, help="Port (default: 8080)")
    args = parser.parse_args()
    if not (1 <= args.port <= 65535):
        parser.error("--port must be between 1 and 65535")
    server = ThreadingHTTPServer((args.host, args.port), WorkWayHandler)
    print("WorkWay Smart + Python 3 is running.")
    print(f"Open: http://127.0.0.1:{args.port}/")
    print(f"Health: http://127.0.0.1:{args.port}/api/health")
    print("Stop with Ctrl+C. Loopback binding keeps this development server on this device.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nStopping WorkWay Python 3 bridge...")
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
