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

Edit `js/seed/owner.js` and put images in `assets/projects/<project>/`. Convert screenshots to JPEG at most 1600 px wide to keep the page light.

## Moving to Supabase (later)

The repository layer is the seam:

1. Create tables `profiles`, `projects`, `content_blocks`, `interactions`, `collections`, `collection_items` mirroring DATA_MODEL.md. Use `jsonb` for block content.
2. Turn on Row Level Security on every table. Owners can write their own rows; published projects and profiles are readable by everyone; interactions and collections are readable only by their owner.
3. Use Supabase Auth (email magic link or OAuth). Remove the "local profile" wording at that point.
4. In the frontend, use only the project URL and the **publishable (anon) key**. Never put the service-role key in this repository or in the browser.
5. Make `projects.js`, `people.js` and `interactions.js` async, call Supabase from them, and add `await` in the views.
6. Move uploaded images to Supabase Storage instead of data URLs.
7. Offer a one-time import of the user's `proofwork:v1` export into their new account.
8. Add `connect-src` and `img-src` for the Supabase host to the CSP.

Verification badges should only appear once there is a real verification process behind them.
