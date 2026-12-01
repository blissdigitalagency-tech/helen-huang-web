# Helen Huang — Artist Website

Profile site for Helen Huang, Indonesian Mandopop singer. Built with [Next.js](https://nextjs.org) as a
static export, hosted on Vercel at https://www.helenhuangenterprise.com.

## Run it

```bash
npm install
npm run dev       # http://localhost:5500
npm run build     # static site in out/
npm start         # serve the built out/ locally
```

Requires Node 20.9 or newer.

## Deploy (Vercel)

The GitHub repo is connected to Vercel: every push to `main` goes live, other branches get preview links.
Vercel detects Next.js and serves the static export; there are no build settings to change.

- `vercel.json` sets a one-week browser cache for `public/media/` (hero video, photos).
- The live address is `SITE_URL` in `lib/metadata.ts`. Share previews, canonical and language tags are
  built from it, so change it there if the domain ever changes.
- Domain DNS (Rumahweb): `A @ 216.198.79.1` and `CNAME www` to the value shown in Vercel's Domains page.
  The bare domain redirects to `www`.
- The site bundles its fonts from Fontsource packages, so the build does not fetch Google Fonts.
- `netlify.toml` is left over from the Netlify prototype (helenhuangenterprise.netlify.app); it does nothing
  on Vercel and can be deleted once that site is shut down.

## Where things live

| Path | What it is |
| --- | --- |
| `content/id.ts` | All **Indonesian** copy. Indonesian is the default, served at `/`. |
| `content/en.ts` | All **English** copy, served at `/en/`. Same keys as `id.ts`. |
| `content/site.ts` | Streaming / YouTube links and which photos appear in each section (with alt text). |
| `components/SitePage.tsx` | The page layout, section by section. |
| `app/globals.css` | All styling. Colours and fonts are CSS variables at the top. |
| `public/media/` | Hero video and poster, logo, photos (from the dev kit), MURI logo. |

To change text, edit `content/id.ts` and `content/en.ts` only; components don't hold copy.
Fields marked `html` in `content/types.ts` may use `<em>`, `<i>`, `<strong>` and `<br>`.

## Content rules

The copy is the approved site copy (originally in `index.html` / `js/i18n.js`), not the copy in the
dev kit's `PROMPT.md`. The dev kit is used for the visual design and assets only.
Facts come from published sources. Don't add claims about Helen that aren't sourced or confirmed by her team.

## Still to do

- [ ] Official MURI logo. `public/media/muri.png` is a stand-in stock image with watermarks; replace before launch.
- [ ] Performance list. Only the Star Voyager row is real; the bracketed rows are placeholders.
- [ ] Analytics / ad tracking (GTM or GA4) once Bliss supplies the IDs.
- [ ] Instagram link, if Helen wants it added to the Booking social buttons (`SOCIALS` in `content/site.ts`).
