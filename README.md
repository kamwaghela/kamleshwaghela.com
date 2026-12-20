# kamleshwaghela.com

Personal portfolio site, built with [Astro](https://astro.build) and hosted on GitHub Pages.

## Edit content

Everything on the site comes from one file: `src/data/site.ts`. Replace each `TODO` with your own text.
To add a résumé, put `resume.pdf` in `public/` and set `links.resume` to `'/resume.pdf'`.

## Run locally

```
npm install
npm run dev
```

Then open http://localhost:4321.

## Publish

The repo is `kamwaghela/kamwaghela.github.io`. Commit and push to `main`:

```
git add .
git commit -m "Update site"
git push
```

First-time setup only:
3. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
   The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.

## Custom domain

1. Buy `kamleshwaghela.com` from a registrar (Cloudflare, Namecheap, Porkbun…).
2. Add these DNS records at the registrar:
   - `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `kamwaghela.github.io`
3. In **Settings → Pages**, enter `kamleshwaghela.com` as the custom domain, wait for the DNS check, then tick **Enforce HTTPS**.

4. Create `public/CNAME` containing `kamleshwaghela.com`, set `site: 'https://kamleshwaghela.com'` in `astro.config.mjs`, then commit and push.

Until then the site is live at https://kamwaghela.github.io (repo `kamwaghela/kamwaghela.github.io`).
