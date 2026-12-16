#!/usr/bin/env bash
# Prerender all routes into public/prerender/.
#
# scripts/prerender.py renders with headless Chrome against a preview server it
# does NOT start, and `vite preview` defaults to binding IPv6 only — so Chrome
# (which fetches 127.0.0.1) gets connection refused and the script writes
# nothing while `build:full` sails on. This wrapper starts the server itself,
# waits for a real 200, and fails the build if any route comes back empty.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PORT="${PRERENDER_PORT:-8792}"
ORIGIN="http://127.0.0.1:${PORT}"
PROBE="${ORIGIN}/compress-pdf"

cd "$ROOT"

cleanup() {
  if [[ -n "${SERVER_PID:-}" ]] && kill -0 "$SERVER_PID" 2>/dev/null; then
    kill "$SERVER_PID" 2>/dev/null || true
    wait "$SERVER_PID" 2>/dev/null || true
  fi
}
trap cleanup EXIT

if curl -fsS -o /dev/null --max-time 2 "$PROBE"; then
  echo "prerender: reusing the server already on ${PORT}"
else
  echo "prerender: starting preview on ${ORIGIN}"
  ./node_modules/.bin/vite preview --host 127.0.0.1 --port "$PORT" --strictPort >/tmp/prerender-server.log 2>&1 &
  SERVER_PID=$!
  for _ in $(seq 1 40); do
    if curl -fsS -o /dev/null --max-time 2 "$PROBE"; then break; fi
    sleep 0.5
  done
  if ! curl -fsS -o /dev/null --max-time 2 "$PROBE"; then
    echo "prerender: preview server never answered on ${PORT}" >&2
    tail -5 /tmp/prerender-server.log >&2 || true
    exit 1
  fi
fi

# PRERENDER_ORIGIN is what prerender.py fetches
PRERENDER_ORIGIN="$ORIGIN" python3 scripts/prerender.py

# Belt and braces: a fragment that exists but is a stub is as bad as a missing one
EMPTY=$(find public/prerender -name '*.html' -size -3k | wc -l)
echo "prerender: $(ls public/prerender/*.html | wc -l) fragments, ${EMPTY} under 3 KB"
if [[ "$EMPTY" -gt 0 ]]; then
  echo "prerender: refusing to ship stub fragments (<3 KB):" >&2
  find public/prerender -name '*.html' -size -3k | head -5 >&2
  exit 1
fi
