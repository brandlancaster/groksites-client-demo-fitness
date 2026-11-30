# Orren Athletics — Grok Sites demo

This is a **fictional** portfolio demo for [Grok Sites](https://gs-groksites.pages.dev). Orren Athletics is not a real business. Hours, prices, coach names, testimonials, and contact details are samples.

**Live:** https://gs-demo-fitness.pages.dev
**GitHub:** https://github.com/brandlancaster/groksites-client-demo-fitness

## Concept

A boutique strength and conditioning studio in the Railworks of Forten (a fictional town). Coached classes, a weekly schedule, sample memberships with a 14-day intro, and a free-trial form.

## Pages

| Page | File | Notes |
| --- | --- | --- |
| Home | `index.html` | Hero, class types, intro offer, coaches, sample testimonials |
| Classes | `classes.html` | Class types plus a weekly schedule grid with a day filter |
| Memberships | `memberships.html` | Sample intro offer and pricing tiers |
| Coaches | `coaches.html` | Four fictional coaches, stylized illustrated portraits |
| Free trial | `trial.html` | Signup form with a sample confirmation (nothing is sent) |
| About / Visit | `visit.html` | Story, sample hours, map placeholder, contact form |
| Not found | `404.html` | Custom 404 |

## How to edit

- **Colors and typography** live in `:root` at the top of `styles.css`.
- **Copy and navigation** are in each HTML file (the header and footer are repeated on every page).
- **Schedule** is the `#schedule` grid in `classes.html`. The day filter is in `script.js`.
- **Prices** are on `memberships.html` (and the intro teaser on the home page). Marked as sample.
- **Images** are in `images/` as optimized WebP. Coach portraits are stylized illustrations, not photographs of real people.
- **Forms** are bound in `script.js`. They show a confirmation and do not send or store data.

## Local preview

```bash
python3 -m http.server 8997
```

Then open http://127.0.0.1:8997

## Deploy

Cloudflare Pages project: `gs-demo-fitness`

```bash
# from a temp copy of the deployable files
mkdir -p node_modules/.cache
npx --yes wrangler@3 pages deploy . --project-name gs-demo-fitness --branch main --commit-dirty=true
```

Do not deploy the `_preview/` folder (it is gitignored).

Photographs and illustrations in `images/` and `og-image.jpg` are original assets created for this demo.
