# Art portfolio

A 2D art gallery built with Astro and published with GitHub Pages.

## First-time setup

1. Create an empty public repo on GitHub named `yourusername.github.io`.
2. Edit `src/site.ts` (name, bio, email, links) and the address in `astro.config.mjs`.
3. In the repo, open Settings > Pages and set Source to **GitHub Actions**.
4. From this folder:

   ```sh
   npm install
   git init -b main
   git add .
   git commit -m "Start portfolio"
   git remote add origin https://github.com/yourusername/yourusername.github.io.git
   git push -u origin main
   ```

Commit `package-lock.json`; the deploy workflow needs it.
The site must sit at the root of its domain, so use the `yourusername.github.io` repo name or a custom domain.

## Add a piece

Put the image and a Markdown file with a matching name in `src/content/art/`:

```md
---
title: Harbor at Dusk
image: ./harbor-at-dusk.jpg
alt: Fishing boats in a harbor under an orange sky
date: 2026-12-01
medium: Gouache on paper
size: 9 × 12 in
---

Optional notes about the piece.
```

`medium`, `size` and the notes are optional. Add `draft: true` to keep a piece off the site
(its files are still visible in a public repo). Newest pieces come first.

Export images at about 2000px on the long edge, in sRGB. Anything committed here can be
downloaded, even after it is deleted, so keep originals elsewhere.

Delete the `sample-*` files once you've added your own work.

## Preview

`npm run dev`, then open http://localhost:4321
