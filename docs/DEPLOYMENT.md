# Deployment

## GitHub Pages

The app is plain static files with relative paths and hash routing, so it works from any sub-path (for example `https://<user>.github.io/Proofwork/`).

1. Create a repository and push this folder to `main`.
2. Settings → Pages → Deploy from a branch → `main` / root.
3. `.nojekyll` stops Jekyll from processing the files. `404.html` sends unknown paths back to the home page.

Live at https://derekdaydoi.github.io/Proof_work/ (repository `derekdaydoi/Proof_work`, served from the `gh-pages` branch, which mirrors `main`). To publish an update: commit on `main`, then `git push origin main main:gh-pages`.

## Content Security Policy

`index.html` sets a CSP: scripts only from the same origin, styles from the same origin and Google Fonts, images from the same origin plus `data:` and `blob:`, no plugins, no external form targets. Adding a script, font or API host means updating that meta tag.

## Updating the owner's projects

Edit `js/seed/owner.js` (blocks are built with the helpers in `js/seed/blocks.js`: `CODE(lang, code, caption, notes)` for code with "why" notes, `HYP(rows)` for hypotheses) and put images in `assets/projects/<project>/`. Convert screenshots to JPEG at most 1600 px wide to keep the page light.
