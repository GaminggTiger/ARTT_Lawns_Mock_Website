# Development and content editing

Run terminal commands from `artt-lawns`. Follow `AGENTS.md` when using a coding assistant; this installation includes version-specific Next.js documentation under `node_modules/next/dist/docs`.

## Where to edit

| Change | File |
| --- | --- |
| Shared HTML document and main container | `src/templates/SiteTemplate.tsx` |
| Homepage copy, sections and gallery image pairs | `src/templates/HomeTemplate.tsx` |
| Detailed service content | `src/templates/ServicesTemplate.tsx` |
| Contact details placeholder | `src/app/contact/page.tsx` |
| Navigation, logo and menu links | `src/components/Navigation.tsx` |
| Footer | `src/components/Footer.tsx` |
| Global styling, responsive rules, form/admin styles | `src/app/globals.css` |
| Quote form fields and feedback | `src/components/QuoteForm.tsx` |
| Carousel timing and controls | `src/components/JobCarousel.tsx` |
| Search index and result display | `src/components/SiteSearch.tsx` |
| Site-wide title and description | `src/app/layout.tsx` |
| Service page metadata | `src/app/services/page.tsx` |
| Favicon | `src/app/icon.svg` |
| Lead queries and updates | `src/lib/quotes.ts` |
| Database schema and legacy import | `src/lib/leads-database.mjs` |
| Admin authentication | `src/lib/admin-auth.ts` |

`src/templates/AboutTemplate.tsx` is an unused draft. Editing it does not change the current homepage.

## Images and branding

Store images in `public/images` and reference them as `/images/filename.jpg`. Keep meaningful alternative text and responsive image sizes. The logo-derived favicon embeds a cropped version of the existing image; replacing the navigation logo alone will not update the favicon.

Use only confirmed business details. Service areas, prices, owner/team introductions, qualifications, insurance and testimonials have not been supplied. The demo enquiries are fictional and must not be presented as testimonials.

## Existing UI behavior

The carousel currently alternates every **one second**. Reduced-motion preferences disable default autoplay, but an explicit Play request starts it. Before/After controls pause playback; Play changes the image immediately before continuing the timer.

Search matches static titles/descriptions, not the full page content or the leads database. Update the index when public pages change. Preserve `#about`, `#our-work` and `#get-a-quote` anchors used by existing links.

## Adding or changing a feature

1. Change the relevant template or component.
2. For form/backend changes, update server-side validation as well as HTML constraints.
3. Update API/database documentation and tests if contracts change.
4. Run the checks described in [testing](testing.md).
5. Review `git diff` and commit related code, docs and tests together.

For shared files such as `globals.css`, stage selected ranges if creating separate feature commits. Keep `package.json` and its lockfile consistent when dependencies or engine requirements change.

## Files to keep out of Git

Environment secrets, SQLite databases/WAL files, customer records, backups, `node_modules` and `.next` are local/runtime artifacts. The app's ignore rules cover `.env*` except `.env.example`, and `data/`. If using a custom database path, ensure it is outside source control or explicitly ignored.

No general content-management UI, deployment automation or CI workflow is currently configured.
