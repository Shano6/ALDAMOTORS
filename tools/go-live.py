#!/usr/bin/env python3
"""Prepare the ALDAMOTORS site for its real domain.

Usage (from the repository root):
    python3 tools/go-live.py https://example.ge/            # only change the site address
    python3 tools/go-live.py https://example.ge/ --launch   # change the address AND open the site to search engines

The site address used in canonical links, Open Graph/Twitter tags, structured data and
sitemap.xml lives in tools/site-url.txt. This script swaps it everywhere.
--launch also removes the preview "noindex" tags and writes a robots.txt that allows
crawling and points to the sitemap. The order form page keeps its noindex on purpose.
"""
import pathlib, re, sys

root = pathlib.Path(__file__).resolve().parent.parent
url_file = root / 'tools' / 'site-url.txt'

def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    launch = '--launch' in sys.argv
    if len(args) != 1 or not re.match(r'^https://[^/\s]+/(?:[^\s]*/)?$', args[0]):
        sys.exit('Give the new address with https:// and a trailing slash, e.g. https://example.ge/')
    new = args[0]
    old = url_file.read_text().strip()
    files = list(root.glob('*.html')) + list(root.glob('*/index.html')) + [root / 'sitemap.xml', root / 'robots.txt']
    for f in files:
        text = f.read_text(encoding='utf-8')
        out = text.replace(old, new)
        if launch and f.suffix == '.html':
            out = re.sub(r'^.*preview-noindex.*\n', '', out, flags=re.M)
        if out != text:
            f.write_text(out, encoding='utf-8')
            print('updated', f.relative_to(root))
    url_file.write_text(new + '\n')
    if launch:
        (root / 'robots.txt').write_text(f'User-agent: *\nAllow: /\n\nSitemap: {new}sitemap.xml\n')
        print('robots.txt now allows crawling')
    print('Site address:', old, '->', new)

if __name__ == '__main__':
    main()
