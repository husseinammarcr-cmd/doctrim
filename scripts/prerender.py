#!/usr/bin/env python3
"""
Renders every sitemap route with headless Chrome and stores the DOM of #root as
a static HTML fragment under public/prerender/.

Why: the app is client-rendered, so a crawler that does not execute JavaScript
(and Google's render queue on a brand-new domain is slow) sees an empty <div
id="root"></div>. functions/_middleware.js splices these fragments into the
shell it already serves, so every route ships its real text, headings and
internal links in the first response. React's createRoot() replaces the content
on boot, so the fragment is purely an initial paint plus SEO payload.

Run after `npm run build`, then rebuild so the fragments are copied into dist:
    python3 scripts/prerender.py && npm run build
"""
import os
import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist')
OUT = os.path.join(ROOT, 'public', 'prerender')
CHROME = '/root/.hermes/tools/chromium-1248/chrome-linux64/chrome'
ORIGIN = os.environ.get('PRERENDER_ORIGIN', 'http://127.0.0.1:8792')


def slug(path: str) -> str:
    return (path.strip('/') or 'home').replace('/', '__')


def root_inner(dom: str):
    """Balanced extraction of the contents of <div id="root">, without a parser."""
    m = re.search(r'<div id="root"[^>]*>', dom)
    if not m:
        return None
    start = m.end()
    depth = 1
    for tag in re.finditer(r'<div\b[^>]*>|</div>', dom[start:]):
        depth += -1 if tag.group(0).startswith('</') else 1
        if depth == 0:
            return dom[start:start + tag.start()]
    return None


def render(path: str):
    url = ORIGIN + path
    try:
        out = subprocess.run(
            [CHROME, '--headless=new', '--no-sandbox', '--disable-gpu',
             '--virtual-time-budget=9000', '--dump-dom', url],
            capture_output=True, text=True, timeout=120,
        ).stdout
    except subprocess.TimeoutExpired:
        return path, 0
    inner = root_inner(out)
    if not inner or len(inner) < 800:
        return path, 0
    with open(os.path.join(OUT, slug(path) + '.html'), 'w') as f:
        f.write(inner)
    return path, len(inner)


def main():
    os.makedirs(OUT, exist_ok=True)
    sitemap = open(os.path.join(DIST, 'sitemap.xml')).read()
    paths = re.findall(r'<loc>https?://[^/]+(/[^<]*)</loc>', sitemap)
    paths = paths or ['/']
    print(f'rendering {len(paths)} routes from {ORIGIN}', flush=True)
    with ThreadPoolExecutor(max_workers=5) as ex:
        results = list(ex.map(render, paths))
    empty = [p for p, n in results if not n]
    total = sum(n for _, n in results)
    print(f'{len(results) - len(empty)}/{len(results)} rendered, {total // 1024} KB total')
    if empty:
        print('empty:', empty)
        sys.exit(1)


if __name__ == '__main__':
    main()
