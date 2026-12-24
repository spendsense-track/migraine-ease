# Migraine Ease — Static Website & Legal Portal (GitHub Pages)

This folder is completely standalone and **ignored by the parent React Native app's `.gitignore` and `.eslintignore`**, so you can push the app and website to **two separate GitHub repositories** without mixing commits.

## Pages Included
- `index.html` — Responsive landing page (Dusk `#141923` & Light `#F6F7F9` theme toggle, inline SVG companion preview, 8 features, Play Store CTA, Privacy & Disclaimer summary)
- `privacy-policy.html` — Full Privacy Policy + Android Permissions & Google Play Data Safety table
- `terms-of-use.html` — Rewritten Terms of Use (9 sections)
- `disclaimer.html` — Wellness Disclaimer (4 sections)
- `styles.css` & `site.js` — Shared styles (supports `prefers-reduced-motion` and manual Dusk/Light toggle)
- `.nojekyll`, `robots.txt`, `sitemap.xml` — GitHub Pages ready

## Push to Your Own GitHub Pages Repository
```bash
cd /home/hp/Projects/naeem/MigraineEase/website
git init
git branch -M main
git add .
git commit -m "Initial Migraine Ease website and legal pages"
git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
git push -u origin main
```

> **Optional project subpath:** If you push to a repo named `migraine-ease-site`, your live URL will be:
> `https://<your-username>.github.io/migraine-ease-site/`
> All internal links are relative, so every page works automatically on both root domains and subpaths!

## Google Play Console Links
- **Privacy Policy URL:** `https://<your-pages-domain>/privacy-policy.html`
- **Terms of Use URL:** `https://<your-pages-domain>/terms-of-use.html`
- **Wellness Disclaimer URL:** `https://<your-pages-domain>/disclaimer.html`

> Remember to update `sitemap.xml` `<loc>` URLs and add `Sitemap:` to `robots.txt` once your final GitHub Pages domain is live.
