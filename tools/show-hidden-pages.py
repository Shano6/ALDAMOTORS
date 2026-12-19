#!/usr/bin/env python3
"""Show the batteries, oils and antifreeze pages again.

Run from the repository root:  python3 tools/show-hidden-pages.py
It undoes the "coming soon" hiding: removes the CSS rule that hides every
data-soon link, removes the redirect at the top of the three pages, and puts
the pages back in sitemap.xml. The data-soon attributes left on links do
nothing once the CSS rule is gone.
"""
import pathlib, re

root = pathlib.Path(__file__).resolve().parent.parent

css = root / "assets" / "style.css"
s = css.read_text(encoding="utf-8")
s = re.sub(r"\n/\* ---------- Coming soon .*?\[data-soon\]\{display:none!important\}\n", "\n", s, flags=re.S)
css.write_text(s, encoding="utf-8")

for d in ("batteries", "oils", "antifreeze"):
    p = root / d / "index.html"
    s = p.read_text(encoding="utf-8")
    s = re.sub(r"<!-- soon:start.*?<!-- soon:end -->\n", "", s, flags=re.S)
    p.write_text(s, encoding="utf-8")

sm = root / "sitemap.xml"
s = sm.read_text(encoding="utf-8")
s = re.sub(r"<!-- soon: (<url>.*?</url>) -->", r"\1", s)
sm.write_text(s, encoding="utf-8")

print("Hidden pages are visible again. Commit and push to publish.")
