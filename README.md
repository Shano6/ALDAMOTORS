# ALDAMOTORS website (client preview)

Static site for ALDAMOTORS, Tbilisi car batteries. Open `index.html`. Hosted with GitHub Pages.
Preview build: pages carry a `noindex` tag and `robots.txt` blocks search engines.

## SEO

Every page has its own Georgian title and description, a canonical link, Open Graph and Twitter
share tags (share image: `assets/og-image.jpg`), icons, and structured data
(`AutoPartsStore` on the home and contact pages, breadcrumbs on inner pages). `sitemap.xml` lists the pages.

The site address used in all of these is in `tools/site-url.txt` (now the GitHub Pages preview address).

**At launch**, once the real domain is known:

```
python3 tools/go-live.py https://YOUR-DOMAIN/ --launch
```

This swaps the address everywhere, removes the preview `noindex` tags and opens `robots.txt`
with a link to the sitemap. The order form page stays `noindex` on purpose.

Still to fill in before launch: opening days for the hours (only "10:00–18:00" is known, so hours are left
out of the structured data), and real content on the oils and antifreeze pages.
