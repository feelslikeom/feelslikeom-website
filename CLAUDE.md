# Feels Like Om website

Marketing site for Feels Like Om: community-led, place-based journeys in Sikkim.
Live domain: https://feelslikeomtravel.com

The site is a static Astro project in `website/`. Run every npm command from there (Node 22.12 or later).

```sh
npm ci
npm run dev -- --background   # preview on port 4322; stop with: npx astro dev stop
npm run build                 # builds to website/dist, then runs scripts/seo-postbuild.mjs
```

There is no test suite. After a change, run the build and look at the affected pages at desktop and phone widths.

## Where things are

- `website/src/pages/`: one `.astro` file per page. Each page contains its own full HTML, header, navigation and styles. `src/layouts/Layout.astro` and `src/components/Welcome.astro` are unused starter files, so a navigation change has to be made in every page.
- `website/src/middleware.js`: adds the footer and email signup form to every page.
- `website/public/`: images, plus the shared CSS and JavaScript.
- `website/scripts/seo-postbuild.mjs`: sets descriptions, canonical links and social previews for the routes listed in it.

## Text that is not in the page files

If editing a page has no visible effect, search `website/public/` for the text.

- `public/type-system.css` sets the shared fonts and sizes, mostly with `!important`.
- `public/mobile-nav.js` runs on desktop too. It loads most of the other stylesheets, and it adds, renames and removes some page content and navigation links.

## Journeys

`src/data/journeys.js` holds every journey. It fills the pages (`src/pages/journeys/[slug].astro`), the cards on the homepage and Journeys page (`src/components/JourneyCard.astro`), and the JOURNEYS menu. A journey's `status` (`open`, `full` or `new`) sets its tag and button. Text in `[brackets]` is waiting for details and shows on the page. Never call the land "it" in any text. A new journey also needs a line in `public/sitemap.xml`.

## Adding, renaming or removing a page

Also update `website/public/sitemap.xml`, `website/public/_redirects`, the `pages` list in `seo-postbuild.mjs`, and the navigation in every page. The build fails if a route in that `pages` list no longer exists.

## Style

- Main colours: dark green `#18301f`, cream `#f4efe5`, light cream `#fffaf1`.
- Headings use Georgia; body text uses Avenir Next with fallbacks. Use the variables in `type-system.css`.

## Hosting and forms

- `_redirects` and the form markup are written for Netlify. There is no `netlify.toml`, so build settings are not recorded in this repository.
- The signup form posts to `/__forms.html` using Netlify Forms. It cannot be tested locally. Its field names must match those in `public/__forms.html`.

## Images

Pushing changed images runs a GitHub Action that compresses them and commits the result to the same branch. Pull before continuing work after an image push.

## Caution

- `sync-preview.sh` discards all uncommitted and unpushed work. It is only for resetting a Codespace.
- This repository is public. Never commit keys, passwords or private participant details.
