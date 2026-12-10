# IntoWork demo on Payload CMS

This app is part of the [Payload CMS workspace](../../README.md). Run the setup commands from this app directory or use the root workspace commands.

A rebuild of the nobs-cms **intowork-demo** site (`../nobs-cms/sites/intowork-demo`) on [Payload CMS](https://payloadcms.com) 3.95. It uses Next.js 16.5, React 19.3 and styled-components, with GSAP, Lenis and hamo installed. The public site uses the original design and components with a Payload data adapter. Manage pages, posts, navigation, footer, forms, directory locations, redirects and SEO at `/admin`. The search index follows published pages and posts.

- [DECISIONS.md](DECISIONS.md): every choice made during the build, and why
- [COMPARISON.md](COMPARISON.md): how this differs from nobs-cms
- [LEARNINGS.md](LEARNINGS.md): what was learned along the way
- [DEPLOYMENT.md](DEPLOYMENT.md): production setup, verification and rollback
- [CHANGELOG.md](CHANGELOG.md): changes by release

## Setup

Use Node 22.23.5 or later on the 22.x line, Node 24.22.3 or later on the 24.x line, or Node 26.13.1 or later. Install pnpm before running the setup.

```sh
pnpm install
cp .env.example .env          # then set PAYLOAD_SECRET to a long random string
pnpm seed                     # creates the SQLite DB and imports all 51 IntoWork pages
pnpm dev                      # http://localhost:3000 (site) and /admin (CMS)
```

`pnpm seed` is safe to re-run: it skips anything that already exists. `pnpm seed refresh` re-imports page content from the source files in `src/seed/source/`, overwriting edits to those pages.

### Demo logins (local only)

| Role | Email | Password |
|---|---|---|
| Admin | `admin@nobs.local` | `Admin1234!` |
| Editor | `editor@nobs.local` | `Editor1234!` |
| Author | `author@nobs.local` | `Author1234!` |

These match the nobs-cms demo. The seed refuses to run with `NODE_ENV=production` unless you pass `allow-production`.

## Scripts

| Command | What it does |
|---|---|
| `pnpm dev` | Dev server |
| `pnpm build` / `pnpm start` | Production build and server |
| `pnpm seed` | Import the IntoWork content (idempotent) |
| `pnpm check:delivery` | Round-trip check: every seeded page, as rendered, against the nobs-cms source layout |
| `pnpm typecheck` / `pnpm lint` | TypeScript and ESLint |
| `pnpm test:int` | Vitest unit and integration tests |
| `pnpm test:e2e` | Playwright tests against a seeded database. Run `pnpm exec playwright install chromium` once. The admin tests log in as the seeded demo admin. |
| `pnpm generate:types` | Regenerate `src/payload-types.ts` after schema changes |

## Where things are

```text
src/
├── payload.config.ts        collections, globals, plugins
├── collections/             Pages, Posts, Media, Categories, Locations, Users
├── globals/                 Header, Footer, SiteSettings
├── blocks/                  the 25 page blocks (same names and props as nobs-cms)
├── endpoints/               GET /api/locations/feed (Directory Feed block)
├── lib/payload/             Payload → site adapters (delivery, site layout, forms, search, redirects)
├── lib/shared/              ported @nobs-cms/shared schemas and helpers
├── components/ui/           ported @nobs-cms/ui design system
├── components/site/         ported site header, footer, page renderer, block registry
├── app/(frontend)/          site routes: /, /[...slug], /blog, /blog/[slug], /search, preview
├── app/(payload)/           Payload admin and REST/GraphQL API (generated)
└── seed/                    source content copies + transform + seed script
```

## Editing content

- **Pages** have a path, an ordered list of blocks (Content tab), breadcrumbs and an SEO tab. Changes save as drafts with autosave. Use **Live Preview** to see the real page at mobile, tablet and desktop widths, and **Publish** when ready. The running app checks for scheduled publishing jobs once a minute after Payload initialises on the first request.
- **Header**, **Footer** and **Site settings** (under Globals) hold the navigation, footer links and brands, cookie banner, analytics and theme colours.
- **Forms** come from Payload's form builder. Submissions appear under Forms → Form Submissions.
- **Directory locations** feed the "find a location" block.
- **Redirects** apply when a URL matches no page.

## Notes

- Media items can point at an external URL instead of holding an uploaded file. The seeded IntoWork images are referenced this way, because intowork.com.au refuses server-side downloads (DECISIONS.md D10).
- `Dockerfile` and `docker-compose.yml` are unused leftovers from Payload's blank template. The compose file starts MongoDB, which this project doesn't use.
