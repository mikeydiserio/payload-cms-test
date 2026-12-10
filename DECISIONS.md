# Decisions log

This project rebuilds the IntoWork demo site from `../nobs-cms/sites/intowork-demo/intowork-demo-frontend` on Payload CMS. The owner was away during the build, so every open question was answered here. Each entry gives the decision, the reason, and what was rejected.

For a side-by-side of how the two systems differ, see [COMPARISON.md](COMPARISON.md). Things learned along the way are in [LEARNINGS.md](LEARNINGS.md).

---

## Scaffolding and tooling

### D1. Scaffold with `create-payload-app@3.95.0`, blank template
Command used (run inside the empty project folder):

```sh
npx create-payload-app@3.95.0 -n . -t blank --db sqlite --db-accept-recommended --use-pnpm --no-git -a claude
```

- **Blank template, not `website`.** The website template ships Tailwind and shadcn/ui components, which would all have been deleted to meet the "styled-components, no Tailwind" rule. Blank has no Tailwind, so nothing needed removing. The useful parts of the website template (SEO, redirects, search, form builder, live preview, drafts) were added by hand.
- **`-a claude`** installed Payload's agent skill under `.claude/skills/payload/` and a small `CLAUDE.md`. Kept: it helps future agent sessions.
- `create-payload-app` set the package name to `""` and the database file to `file:./.db` because the project name was `.`. Both were fixed (`payload-cms-demo`, `file:./payload-cms-demo.db`).

### D2. Package manager: pnpm
The global Darkroom standard says Bun. The Payload CLI labels Bun support "experimental", and the source monorepo (`nobs-cms`) uses pnpm. Choosing the path most likely to work unattended won. Switching later is `rm -rf node_modules pnpm-lock.yaml && bun install`.

### D3. Database: SQLite
The source uses Postgres (embedded PGlite). Payload's Postgres adapter needs a running server; SQLite is a single file with zero setup, which suits a demo. Switching is a one-line adapter change in `src/payload.config.ts` (`@payloadcms/db-postgres`).

### D4. Versions
| Package | Version | Note |
|---|---|---|
| next | 16.5.1 | latest stable; Payload 3.95 peer range is `>=16.4.5 <17` |
| react / react-dom | 19.3.1 | latest stable |
| payload + plugins | 3.95.0 | latest |
| styled-components | 6.7.0 | same as source |
| gsap / @gsap/react | 3.15.1 / 2.1.2 | same as source |
| lenis | 1.3.30 | same as source |
| hamo | 1.0.5 | requested; see D28 |

Local Node is v24.0.0; Payload declares `^24.22.3`. Everything ran, but pnpm prints an engine warning. Upgrade Node when convenient.

### D5. Tailwind
None present in the blank template, so nothing was removed. All styling is styled-components, matching the source.

---

## Content model

### D6. Blocks keep the source prop names
Each source layout component became a Payload block with the same slug and field names (`heading`, `ctaHref`, `enableAnimation`, …), so the ported UI components receive the same props they did in nobs-cms. Exceptions:

| Source | Payload | Why |
|---|---|---|
| `imageUrl`, `logoUrl`, `backgroundImageUrl`, `coverImageUrl`, `fallbackImageUrl` (strings) | `image`, `logo`, `backgroundImage`, `coverImage`, `fallbackImage` (Media uploads) | Use the Media library instead of pasted URLs |
| `image` block `url` | `image` (upload) | same |
| `eventGallery.events[].photos: string[]` | `photos` (hasMany upload) | same |
| `form` block with `formSlug` | `formBlock` with a relationship to a form-builder form | Relationship instead of a typed slug. `form` was avoided as a slug because it collides with form-builder naming. |
| `DirectoryFeed` (with an `endpoint` prop) | `directoryFeed`, reading the `locations` collection | Payload slugs are camelCase; the endpoint is no longer configurable because the data now lives in the CMS (see D12) |
| `breadcrumbs` block | page-level `breadcrumbs` group | The source already converts the block into a page setting at render time (`resolvePageBreadcrumbs`). Modelled that way directly. |
| grid with id `home-impact` (special-cased in the renderer) | grid `rowVariant: 'impact'` | Editors can choose it instead of relying on a hard-coded block id |

Each block also has a `presentation` group (spacing, alignment, colours, visibility per breakpoint, custom id/class), mirroring `blockPresentationSchema`.

### D7. Blocks are registered once and referenced by slug
All blocks live on `config.blocks` and fields use `blockReferences`. Grid and layout-container cells reuse the same definitions without duplication.

### D8. Container nesting is one level deep
The source allowed containers inside containers up to 8 levels. A Payload block that references itself (grid inside grid) makes Payload's field traversal recurse forever (`Maximum call stack size exceeded` during `generate:types`). Cells can therefore hold any block except another grid or layout container. The seeded content only ever nests one level, so nothing is lost. If deeper nesting is needed later, define separate `gridNested` / `columnsNested` blocks.

### D9. Rich text: Lexical plus an HTML field
The `richText` block has two fields: `content` (Payload's Lexical editor, for new content) and `html` (a code field). The migrated content is HTML that uses `<details>` accordions, `iw-inline-logo` images and `iw-photo-masonry` figure grids. Converting it to Lexical would drop those classes and elements and break visual parity. The frontend renders `content` when present, otherwise the sanitised `html`, inside the same `RichProse` styles as the source.

### D10. Media can be an upload or an external URL
Migrated images are hotlinked from `intowork.com.au`, which returns HTTP 403 to server-side requests (tested with curl, with and without a browser user agent). The seed cannot download them. The Media collection has `upload.filesRequiredOnCreate: false` and an `externalUrl` field. The seed creates one Media document per unique source URL (with alt text), and the frontend uses the uploaded file when one exists, otherwise `externalUrl`. Editors can upload a real file onto any of these items later, and every block that uses that item switches over.

Rejected: plain URL text fields (bypasses the Media library) and downloading at seed time (blocked by the source host).

### D11. Pages have an explicit `path`
Source pages have a `routePath` such as `/about/about-us`, and the parent segments (`/about`) are often not pages. Payload's nested-docs plugin builds URLs from a parent-document chain, which would mean creating placeholder parent pages that don't exist in the source (and would then render). Pages get an explicit, unique, normalised `path` field instead, and the nested-docs plugin is not used.

### D12. Directory feed reads a `locations` collection
The source's directory data came from a backend "extension" mounted at `/api/v1/extensions/directory/items`. Here it's a normal collection (`locations`, labelled "Directory locations") that editors manage in the admin. The seed copies the source items.

### D13. Navigation: nested arrays with page references
The source stores the menu as a flat list with `parentId`. The Header global uses nested arrays (top level → submenu → sub-submenu) and a link group per item that is either a reference to a page/post (the URL follows the page if its path changes) or a custom URL (for anchors like `/#what-we-do` and external links). Block CTAs (`ctaHref`, etc.) stay plain URL fields with validation, to keep blocks 1:1 with the source props.

### D14. Settings are split into three globals
- `header`: navigation, logo, phone, CTA
- `footer`: contact details, about/social/bottom links, acknowledgement, brand list, copyright
- `site-settings`: site name, robots, SEO defaults, analytics, theme colours, cookie consent

The source footer brand list was hard-coded in `site-footer.tsx`; it's now an editable array on the footer global.

### D15. Roles
`admin`, `editor` and `author`, matching the source. Admins manage users and site settings. Editors edit everything else. Authors create posts and edit only their own. The first account created through the admin's "create first user" screen becomes an admin. Seeded dev accounts use the same emails and passwords as the source (see README).

---

## Payload features used in place of custom nobs-cms code

### D16. Plugins
| Feature | nobs-cms | Payload |
|---|---|---|
| Forms and submissions | custom forms tables + API | `@payloadcms/plugin-form-builder` (`forms`, `form-submissions`) |
| Redirects | custom redirects table + runtime | `@payloadcms/plugin-redirects`, checked on 404 |
| SEO fields | custom `seo` JSON | `@payloadcms/plugin-seo` fields in an SEO tab, plus canonical URL and noindex |
| Site search | custom search endpoint | `@payloadcms/plugin-search` (`search` collection kept in sync) |
| Drafts, revisions, scheduled publish | custom revisions table + publish plan | `versions.drafts` with autosave and `schedulePublish` |
| Preview | preview tokens | Next.js draft mode + Payload live preview with breakpoints |
| Admin UI | custom CMS Studio (`/admin`, ~20 screens) | Payload admin (`/admin`) |
| Auth | better-auth | Payload auth |

### D17. Request-time rendering
The public routes keep the source's `force-dynamic` rendering and read directly from SQLite via the Local API. Collection and global hooks attempt Next.js path revalidation for edits made through Next.js. Scripts pass `context: { disableRevalidate: true }`. Background publish jobs can log that revalidation was skipped outside an eligible Next.js request. The next public request still reads the updated record from SQLite.

---

## Not carried over

### D18. Source features intentionally dropped
- **In-page inline editing** (click text on the live page to edit it): Payload's live preview replaces it. The ported components keep the same DOM without the editing layer.
- **The custom admin screens** (audit log, email templates, webhooks, CRM integrations, 404 log): Payload's admin covers content, media, users, forms and redirects. The rest were features of the custom CMS rather than of the IntoWork site.
- **The admin bar** shown on public pages to logged-in editors: Payload's admin plus the preview button cover the same need.

---

## Seeding

### D19. One idempotent seed script, run with `pnpm seed`
`src/seed/` holds byte-exact copies of the source content files (`src/seed/source/*`) plus a transform (`src/seed/transform.ts`) that turns the source layout tree into Payload block data. The seed upserts by natural key (page path, form slug, media `externalUrl`, user email), so running it twice creates nothing the second time. `pnpm seed refresh` overwrites existing pages from the source.
- **Why copy the source files rather than import them across folders:** the brief says nobs-cms stays read-only and this project must stand alone.
- **Options are bare words, not `--flags`,** because `payload run` drops flags (LEARNINGS).
- **Dev credentials match the source demo** (`admin@nobs.local` / `Admin1234!` and the editor and author equivalents). They are demo-only; the seed refuses to run with `NODE_ENV=production` unless `allow-production` is passed.

### D20. Schema names shortened to fit Payload's 63-ch\aracter identifier limit
Long block slugs plus nested arrays and the presentation group produced enum names over the limit (`enum_pages_blocks_real_stories_slider_presentation_content_width`). Each presentation select now sets `enumName` to `enum_<table>_p_<suffix>`. A `dbName` on the group was tried first. It isn't a valid option on group fields and Payload ignores it, so it was removed. Header navigation's nested arrays were renamed from `children`/`children` to `submenu`/`subItems`, because Drizzle can't have two relations with the same name in one table.

---

## Frontend

### D21. The source UI is ported verbatim
The source delivery components (`SiteHeader`, `site-footer`, `PageRenderer`, `ComponentRegistry`, `SearchPageView`, `BlogIndexView`, `AnalyticsScripts`, the form block) and the `@nobs-cms/ui` and `@nobs-cms/shared` code they need were copied into `src/components/site`, `src/components/ui` and `src/lib/shared`. Only imports and data access changed. Every styled-component, breakpoint and animation is the original, which is the surest way to get a 1:1 match. Two consequences:
- The port keeps known source quirks, such as a border rule in `MarketingBlocks.tsx` written as text rather than an interpolation, so that border never renders.
- The source predates two newer lint rules (`react-hooks/set-state-in-effect`, `react/no-children-prop`). They are warnings for the ported folders only, rather than changes to behaviour that works.

### D22. Directory feed is a Payload collection endpoint
The source served directory items from a hard-coded "extension" at `/api/v1/extensions/directory/items`. Here they live in the **Locations** collection, editable in the admin, and `GET /api/locations/feed` (a collection `endpoint`, `src/endpoints/locations-feed.ts`) returns the same `DirectoryFeedResponse` with the same filtering, paging and facets. The block's endpoint guard (`isSafeExtensionEndpoint`) was widened to accept `/api/...` paths. It still rejects absolute URLs, `..` and `//`.

### D23. A delivery adapter instead of rewriting the components
Payload stores blocks as typed fields: uploads are Media relations, forms are relationships, and grids are arrays of cells. The ported components expect the source's `LayoutDeliveryPayload` (blocks with URL props and named slots). `src/lib/payload/delivery.ts` converts in that direction, as the exact reverse of the seed transform:
- uploads become URL props
- cells become `column-N` slots
- `formBlock` → `form` and `directoryFeed` → `DirectoryFeed`
- nulls are dropped, because the source zod schemas reject `null`

`pnpm check:delivery` compares the saved layouts for all 51 pages against the source. The observed differences were default animation flags, empty captions omitted by delivery, and fallback image alt text on 10 hero banners.
- **Rejected:** rewriting ComponentRegistry around Payload types. It would touch 1,600 lines of verified UI for no visual gain.
- Form definitions and BlogList posts are resolved **on the server** and passed as props, not fetched in the browser as the source did. This means one less round trip and no client-side API base URL.
- The grid's "impact" row style was keyed off the block id `home-impact` in the source. In Payload it is an explicit `rowVariant` select, so editors can use it on any grid.

### D24. Search uses the search plugin's collection
The source ran Postgres full-text search with ranked snippets. Payload's search plugin keeps a `search` collection in sync with published pages and posts. `/search` queries it with a `like` match on title and excerpt, then builds highlight snippets from the excerpt. The response keeps the source `SearchResponse` shape, so `SearchPageView` is unchanged. This is simpler ranking than the source, and enough for a site of 51 pages.

### D25. Forms submit to Payload's form-builder endpoint
`FormBlock` posts `{ form, submissionData: [{ field, value }] }` to `/api/form-submissions`. UTM parameters and the source path are appended as extra `submissionData` rows, which the source also recorded.
- Two fields were added to the plugin's Forms collection: `description` (shown under the heading, as in the source) and `honeypotEnabled`.
- The honeypot is now checked in the browser only: a filled trap shows success without storing anything. The source also checked it on the server, along with a minimum fill time and optional Turnstile.
- **Dropped:** server-side spam checks, and the textarea `minLength: 10` rule on the contact form. Payload's form builder has no length validation. Add a `beforeChange` hook on `form-submissions` if spam becomes a problem.

### D26. Previews use Next draft mode, gated by a Payload session
`/next/preview?path=…` checks `payload.auth()` and refuses anyone not logged in. It then enables draft mode and redirects to the path; only same-site paths are accepted, so it can't be used as an open redirect. Drafts are read with `draft: true`. A `RefreshRouteOnSave` listener re-renders the page when an editor saves in live preview. The yellow preview bar from the source is kept and links to the Payload editor and to `/next/exit-preview`.

### D27. Public reads use `overrideAccess` with explicit published filters
Authors' names live on Users, which only logged-in users can read. Posts and pages are therefore fetched on the server with `overrideAccess: true`, plus an explicit `_status: published` filter (dropped only in draft mode). Without this, author names would be blank for visitors.

### D28. Hamo: installed, not imported
The source site never used hamo (Darkroom's React hooks for viewport, media-query and intersection observers). The ported components already have their own resize and `matchMedia` handling. Rewriting working code just to use the package would have risked the 1:1 match, so hamo is installed as asked and is ready for new components, but nothing imports it yet. GSAP and Lenis are used by the ported components (`gsap-scroll.ts`, `smooth-scroll.tsx`).

### D29. Security headers ported, with CSP limited to the site
The source's headers (`nosniff`, `SAMEORIGIN`, referrer and permissions policy) apply everywhere. Its Content-Security-Policy applies to site routes only: Payload's admin and API aren't written for that policy, and a broken admin is worse than an admin without a CSP.

### D30. Work done in the main session, not by sub-agents
Sub-agents in this environment had no shell, and their tools failed mid-run ("no active turn"). One left a seed data file truncated. After that, everything was done directly and checked with `tsc`, ESLint, Vitest, the seed, the round-trip check and `next build`.

### D31. Run scheduled publishing inside the Next.js app
Payload puts scheduled publish and unpublish jobs on the default queue. The Next.js process enables Payload's runner on its first request and checks that queue once a minute. This suits the demo's single-process deployment.

### D32. Preserve CMS edits when reseeding
The seed initialises each missing global independently and leaves saved globals and forms intact. `pnpm seed refresh` updates page content from the source files.

### D33. Browser tests use the seeded admin
The tests exercise the standard login screen using the seeded demo admin. This removes the test runner's direct import of Payload and Next's cache module, and avoids creating or deleting users during browser tests.
