# nobs-cms vs Payload: the IntoWork demo, built twice

Both projects render the same IntoWork site with the same components. What differs is everything behind them: who owns the CMS, where content lives, and how a page gets from the database to the browser.

## In one paragraph

**nobs-cms** is a custom CMS. It is a monorepo with a Hono and Drizzle API, its own admin ("Studio"), its own auth (better-auth), and a separate Next.js frontend that fetches a JSON "layout" over HTTP for every page. **Payload** puts the CMS inside the Next.js app. The admin, REST and GraphQL API, auth, drafts, uploads and plugins come from the framework, and the site reads content with an in-process function call. The rebuild keeps the nobs-cms frontend code and replaces the whole backend with about 3,300 lines of Payload configuration and adapters.

## Architecture

| | nobs-cms | Payload rebuild |
|---|---|---|
| Processes | 2: backend API (`:4100`) and frontend (`:3100`) | 1 Next.js app (site, `/admin` and `/api`) |
| How the site gets content | `fetch(API_URL/api/v1/layout?path=…)` over HTTP | Payload Local API, in-process (`payload.find`) |
| Database | Postgres (PGlite locally) via hand-written Drizzle schema and SQL migrations | SQLite via `@payloadcms/db-sqlite`, schema generated from the collection config |
| Content model | One generic `content` table; each page's layout is a JSON tree validated by zod | Typed collections and blocks; every block field is a real column, validated by Payload |
| Admin | Custom Studio: about 20 screens and a visual split-preview editor | Payload admin, generated from the config |
| Auth and roles | better-auth (+ optional OAuth), RBAC in shared code | Payload auth; `role` saved to the JWT; access functions per collection and field |
| Types | Hand-written zod schemas shared by front and back | Generated `payload-types.ts` from the config |

### Size of the backend

| | Lines of TypeScript (excluding tests) |
|---|---|
| nobs-cms `core-api` | 14,172 |
| nobs-cms `studio` (admin UI) | 18,131 |
| nobs-cms IntoWork backend (site config, seed, extensions) | 5,560 |
| nobs-cms IntoWork frontend admin screens | 9,312 |
| **nobs-cms total behind the site** | **≈ 47,000** |
| Payload schema (collections, globals, blocks, fields, access, hooks, endpoint, config) | 1,886 |
| Payload → site adapters (`src/lib/payload`) | 841 |
| Seed script and transform | 552 |
| **Payload rebuild total** | **≈ 3,300** |

The public site code (≈ 15,000 lines of components and shared schemas) is the same in both and isn't counted.

## Feature by feature

| Capability | nobs-cms | Payload rebuild |
|---|---|---|
| Page building | JSON layout tree; any block can nest any block, to 8 levels | Blocks field; grid and columns nest one level (Payload can't self-reference block slugs, D8) |
| Editing on the page | Click-to-edit text and images on the preview | Not available; edit in the form, see it in **Live Preview** (D18) |
| Drafts and history | Custom revision table, restore, publish plans | `versions.drafts` with autosave, version history, restore and compare built in |
| Scheduled publishing | Custom scheduler | `schedulePublish` (Payload jobs queue) |
| Preview | Short-lived preview tokens in the URL | Next.js draft mode, only for logged-in Payload users, plus a live-preview iframe with breakpoints |
| Rich text | TipTap, stored as HTML | Lexical; seeded pages keep their original HTML in an `html` field (D9) |
| Media | Uploads with Sharp WebP, local/S3/R2 | Upload collection with image sizes; items can also point to an external URL (D10) |
| Forms | Schema form builder, server-side honeypot, timing check, Turnstile, length rules | Form-builder plugin; submissions stored in Payload; honeypot is client-side only (D25) |
| Redirects | Custom table and runtime | Redirects plugin, applied when no page matches |
| SEO | Per-page SEO JSON, structured-data presets | SEO plugin tab with generated title, URL, preview, canonical and noindex fields; JSON-LD kept from the source |
| Search | Postgres full-text search with ranking | Search plugin collection, `like` match, highlighted snippets (D24) |
| Directory / locator | Code "extension" with a hard-coded item list | `locations` collection + `/api/locations/feed` endpoint, editable in the admin (D22) |
| Navigation and footer | Menus screen and settings JSON | `header`, `footer` and `site-settings` globals with page-reference links |
| Webhooks, audit log, email templates, 404 log, CRM | Built in | Not rebuilt; Payload hooks are the extension point (D18) |
| Caching | `force-dynamic`, manual purge API | `force-dynamic` for parity; revalidation hooks already wired (D17) |
| API for other clients | REST `/api/v1/*` | REST `/api/*` and GraphQL `/api/graphql`, generated |

## What got simpler

- **No API layer to maintain.** Every nobs-cms feature needed a route, a zod schema, a Drizzle query, a Studio screen and a client call. In Payload, adding a field to a collection gives you the database column, admin UI, validation, API and TypeScript type at once.
- **No network hop per page.** The site calls Payload in-process. There's no API base URL to configure, no request timeouts, and no 'API down' state for the site.
- **Real content types.** In nobs-cms a page's blocks were one JSON column, validated at runtime. In Payload each block field is typed and editable with a proper form, and queryable.
- **Built-in editor features.** Version history and diffing, autosave, scheduled publishing, live preview with device sizes, a media library with focal point, and per-field access control all come with the framework.

## What got harder or was lost

- **Free-form nesting.** The nobs-cms layout tree let any block nest inside any block. Payload blocks can't reference themselves, so containers allow one level (a grid can hold blocks but not another grid).
- **Inline editing.** The custom Studio let editors click text on the page. Payload's live preview shows changes as they're typed, but editing happens in the form beside the preview.
- **Spam protection depth.** nobs-cms checked honeypot, fill time and Turnstile on the server. The form-builder plugin has none of these out of the box.
- **Search quality.** Postgres full-text ranking beats a `like` match. For a larger site, use the Postgres adapter and a ranked query, or an external search service.
- **Bespoke admin screens** (audit log, webhooks, email templates, CRM sync) would need to be built as Payload plugins or custom views.

## Public site parity

The rebuild reuses the nobs-cms renderer and styles (D21). The delivery adapter (`src/lib/payload/delivery.ts`, D23) converts Payload documents to the layout shape the renderer expects. After seeding, `pnpm check:delivery` reads all 51 pages back through Payload and compares their layouts with the source. The observed differences were default animation flags, omitted empty captions and fallback alt text on 10 hero banners. This checks delivery data. Visual rendering also depends on the externally hosted assets.
