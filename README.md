# Rahma Solutions website

Company site for Rahma Solutions and its ventures (AponCare, KeuJaben, Rahma Trade, …).
Built with [Astro](https://astro.build) as a static site, served by GitHub Pages at rahmasolutions.com.

## Everyday edits

| To change… | Edit |
| --- | --- |
| Email, address, trade license, WhatsApp, form key | `src/data/site.ts` |
| Add / edit a venture (home grid + its own page) | `src/data/ventures.ts` |
| Home page text, English and Bangla | `src/i18n/strings.ts` |
| About, contact, privacy, terms | `src/pages/*.astro` |
| Colours, fonts, spacing | top of `src/styles/global.css` |

Adding a venture: copy an entry in `ventures.ts`, give it a new `slug`, an accent colour and a
[Lucide](https://lucide.dev/icons) icon name in PascalCase (e.g. `HeartHandshake`). It gets a page at `/ventures/<slug>/`.
If it has its own website, set `url` and its page links out to it.

## Contact form

Until `formAccessKey` is set in `src/data/site.ts`, the form opens the visitor's email app with the message filled in.
To receive messages directly, create a free key at web3forms.com for the company email and paste it into `formAccessKey`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # output in dist/
```

## Deploy

GitHub Pages serves the **`gh-pages`** branch (Settings → Pages → Deploy from a branch → `gh-pages` / root).
Don't edit `gh-pages` by hand: on every push to `main`, `.github/workflows/deploy.yml` builds the site
and replaces the contents of `gh-pages` with the result. The custom domain is kept by `public/CNAME`.
