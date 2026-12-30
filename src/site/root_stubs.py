"""Write tiny redirect pages at the repo root so the site works whether GitHub Pages
serves the repo root or /docs. Every docs/**/*.html gets a root twin that forwards
to the real page (keeping any #slide hash)."""
import os, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2]
DOCS = ROOT / "docs"
MARK = "<!-- root-redirect -->"

STUB = """<!doctype html>
%s
<html lang="en"><head><meta charset="utf-8"><title>Redirecting…</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="refresh" content="0; url=%s">
<link rel="canonical" href="%s">
<script>location.replace("%s" + location.hash);</script></head>
<body><p>Moving to <a href="%s">%s</a>…</p></body></html>
"""

def build():
    made = []
    for src in sorted(DOCS.rglob("*.html")):
        rel = src.relative_to(DOCS)
        out = ROOT / rel
        # never overwrite a real file that is not one of our stubs
        if out.exists() and MARK not in out.read_text(errors="ignore"):
            continue
        depth = len(rel.parts) - 1
        target = ("../" * depth) + "docs/" + rel.as_posix()
        out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(STUB % (MARK, target, target, target, target, rel.as_posix()))
        made.append(rel.as_posix())
    (ROOT / ".nojekyll").touch()
    return made

if __name__ == "__main__":
    print(len(build()), "redirect pages written")
