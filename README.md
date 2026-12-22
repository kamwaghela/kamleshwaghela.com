# kamleshwaghela.com

My portfolio site: [kamleshwaghela.com](https://kamleshwaghela.com). Built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Edit

Each page is one HTML file in `src/designs/`:

| Page | File |
| --- | --- |
| Home | `home.html` |
| Projects | `projects.html` |
| Postcode Lookup case study | `postcode-lookup.html` |
| About | `about.html` |
| Now | `now.html` |

These files are generated from the design canvas by `scripts/dc_to_site.py`. Make the same change on the canvas too, or the next export will overwrite it.

## Publish

Push to `main`. GitHub Actions builds the site and puts it live, usually within a minute or two.
