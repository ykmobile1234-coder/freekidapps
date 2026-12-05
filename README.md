# FreeKidApps.org

The main hub website for **freekidapps.org** — a free, ad-free home for browser apps and games built for kids.

Each app lives in its own independent GitHub repository and is published on its own subdomain (for example, `kaboom.freekidapps.org`).

## Project Structure

- `index.html` — Main hub landing page and app catalog
- `styles.css` — Handcrafted Vanilla CSS design system
- `app.js` — Loads `apps.json`, renders the featured spotlight & app grid, handles category filtering, search, and app details modal
- `apps.json` — Single source of truth for every app listed on `freekidapps.org`
- `privacy.html` — Plain-English zero-data-collection privacy policy for families and schools
- `404.html` — Kid-friendly not-found page
- `assets/` — Site favicon and custom illustrations
- `DEPLOY.md` — Step-by-step guide to register `freekidapps.org`, host for free, and connect app subdomains like `kaboom.freekidapps.org`

## Adding a New App

1. Deploy your new app repo to `<appname>.freekidapps.org` (see [`DEPLOY.md`](./DEPLOY.md)).
2. Drop a `16:9` cover image into `assets/` (for example, `assets/math-race-cover.jpg`).
3. Add a new object to the `"apps"` array in [`apps.json`](./apps.json):

```json
{
  "id": "math-race",
  "name": "Math Race",
  "tagline": "Zoom across the finish line by solving quick addition puzzles!",
  "description": "Longer description shown in the App Details modal.",
  "url": "https://math-race.freekidapps.org",
  "repoUrl": "https://github.com/ykmobile1234-coder/math-race",
  "image": "assets/math-race-cover.jpg",
  "imageAlt": "Colorful race car speeding along a number track",
  "category": "Math",
  "ages": "Ages 6–9",
  "status": "live",
  "featured": false,
  "accent": "sky",
  "highlights": [
    "Instant play in any browser",
    "Zero ads or sign-ups",
    "Great for tablets & Chromebooks"
  ]
}
```

4. Commit and push to `main` — the hub automatically updates and adds the new category filter pill and search entry!

> Supported `accent` button colors: `"coral"`, `"sky"`, `"meadow"`.

## Local Preview

Because this is a pure static site with zero build step, you can run any static file server from the repo root:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
