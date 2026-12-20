# ALDAMOTORS website (client preview)

Static site for ALDAMOTORS, Tbilisi car batteries. Hosted with GitHub Pages at aldamotors.ge. Internal links use folder addresses (`contact/`, not `contact/index.html`) to match the canonical URLs, so preview it with a local server: `python3 -m http.server` in the repository root, then open http://localhost:8000/.
Live at https://aldamotors.ge/ and open to search engines (launched Dec 2026). The order form page stays `noindex`.

## SEO

Every page has its own Georgian title and description, a canonical link, Open Graph and Twitter
share tags (share image: `assets/og-image.jpg`), icons, and structured data
(`AutoPartsStore` on the home and contact pages, breadcrumbs on inner pages). `sitemap.xml` lists the pages.

The site address used in all of these is in `tools/site-url.txt` (now `https://aldamotors.ge/`, served by GitHub Pages through the `CNAME` file).

**At launch**, to open the site to search engines:

```
python3 tools/go-live.py https://aldamotors.ge/ --launch
```

This keeps the address (or swaps it, if you give a new one), removes the preview `noindex` tags and opens `robots.txt`
with a link to the sitemap. The order form page stays `noindex` on purpose.

Still to fill in before launch: real content on the oils and antifreeze pages.

## Hidden pages (coming soon)

The batteries, oils and antifreeze pages are hidden for now:

- every link to them (header, phone menu, category bar, footer, home page buttons, breadcrumbs) has a
  `data-soon` attribute, and one rule at the end of `assets/style.css` hides everything with it;
- each of the three pages sends visitors to the home page and tells search engines not to list it
  (a line between `soon:start` and `soon:end` at the top of the page);
- their entries in `sitemap.xml` are commented out with `<!-- soon: ... -->`.

To show them again, run this from the repository root, then commit and push:

```
python3 tools/show-hidden-pages.py
```
