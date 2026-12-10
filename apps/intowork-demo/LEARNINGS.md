# Learnings

Things found while building this that weren't obvious from the docs, roughly in the order they came up.

## Scaffolding

- **`create-payload-app -n .`** scaffolds into the current folder but sets `package.json` `name` to `""` and the SQLite URL to `file:./.db`. Fix both by hand afterwards.
- **Non-interactive flags:** `--db sqlite --db-accept-recommended` skips both database prompts. Without `--db-accept-recommended` the CLI still asks for a connection string.
- **`--use-bun` is labelled "experimental"** in `create-payload-app --help` (3.95).
- **`-a claude`** installs a Payload skill into `.claude/skills/payload/`, which is a useful quick reference for agents.
- **pnpm 11 ignores the `"pnpm"` field in `package.json`.** The blank template still writes `pnpm.onlyBuiltDependencies` there, which pnpm 11 warns about and ignores. The working setting is `allowBuilds` in `pnpm-workspace.yaml`, which the template also writes. The redundant field was removed.
- Payload 3.95 declares `node: ^22.23.5 || ^24.22.3 || >=26.13.1`. Node 24.0.0 works but warns on every pnpm command.

## Schema

- **Self-referencing `blockReferences` crash Payload.** Registering blocks on `config.blocks` and referencing them by slug is the documented way to share blocks. A block that references itself, directly or through an array (grid → cells → blocks → grid), sends `traverseFields` into infinite recursion (`RangeError: Maximum call stack size exceeded` in `generate:types`). Recursive layouts need distinct block slugs for each depth.
- **`upload.filesRequiredOnCreate: false`** lets an upload collection hold records without a file. Combined with an `externalUrl` field, this lets a media library reference assets hosted elsewhere.
- **Import-map paths for admin components** are relative to `admin.importMap.baseDir` (here `src/`) and start with `/`, e.g. `'/components/admin/nav-row-label#NavRowLabel'`. The `@/` alias does not work there.
- **SEO plugin `tabbedUI`** wraps the whole collection in tabs. If the collection already has its own tabs field, it's cleaner to skip `tabbedUI` and add an SEO tab yourself from `@payloadcms/plugin-seo/fields` (`MetaTitleField`, `MetaDescriptionField`, `MetaImageField`, `OverviewField`, `PreviewField`).

- **Payload enforces Postgres's 63-character identifier limit even on SQLite.** Deeply nested blocks and group fields produce long enum and table names. Use `enumName` (a string or a `({ tableName }) => string` function) on selects and `dbName` on arrays and blocks. Group fields have no `dbName`; TypeScript rejects it and Payload ignores it at runtime.
- **Two nested arrays can't both be called `children`.** Drizzle names relations after the field, so `navItems.children.children` fails with "multiple relations with name children".
- **Extra fields on form-builder forms** go through `formOverrides.fields: ({ defaultFields }) => [...]`. A placeholder on the built-in text, email and textarea fields means wrapping `fields.text` and the others with a modified copy.

## Running scripts

- **`payload run` drops `--flags`** before the script sees `process.argv`. Use bare words (`pnpm seed refresh`) or environment variables.
- **Drizzle's schema push can stop and wait for an answer** (for example "is this column renamed or new?"). In a script this looks like a silent hang. Run scripts with `< /dev/null` so they exit instead of waiting. Adding new columns pushed without a prompt.
- **Uploads are renamed on collision.** A second `logo.png` is stored as `logo-1.png`, so a lookup by the original filename misses it after an interrupted run. Look media up by a stable key (here `externalUrl`, or alt plus "has a file").
- **Scheduled publishing needs a runner.** Enabling `schedulePublish` on a collection exposes scheduling in the admin and queues jobs on the default queue. The running app must initialise Payload with its job runner enabled to process them.
- **Let Playwright drive the login screen.** Importing Payload's config from the Playwright spec pulled Next's server-only cache module into the test runner. The seeded demo login gives the browser tests an account without coupling Playwright to Next's module loader.
- **`React.cache` and `next/headers` can be imported in a `payload run` script**, as long as `draftMode()` and similar request-only APIs are never called there. That is why the delivery adapter splits pure builders (`buildPagePayload`) from request-bound loaders (`getPageByPath`).

## Next.js 16

- **`error.tsx` receives `retry`** (stable since 16.3) as well as `reset`. `retry` re-fetches; the source already used it.
- **The scaffold's `eslint.config.mjs` imports `@eslint/eslintrc`**, which isn't installed, so `pnpm lint` crashes. `eslint-config-next` 16 exports flat configs (`eslint-config-next/core-web-vitals`, `/typescript`), so `FlatCompat` isn't needed.
- **Payload uses two root layouts** (`(frontend)` and `(payload)`). Site-wide files like `robots.ts` and `sitemap.ts` go at the `app/` root; `not-found.tsx` and `error.tsx` go inside `(frontend)`.
- **The blank template's `.gitignore` doesn't ignore `.env`**, the SQLite file or `/media`. Added.

## Access control

- **Public pages need data the public can't read.** Users are readable only by logged-in users, so populating `post.author` for a visitor returns an id, not a name. Fetch on the server with `overrideAccess: true`, and add the published filter that access control would otherwise apply.

## Source site

- **intowork.com.au returns 403 to server-side requests** (Cloudflare-style protection), including image files under `/wp-content/uploads/`. Browsers can hotlink them, but servers can't download them. That rules out seeding them into Media as files, and rules out Next.js server-side image optimisation for those URLs.
- **Chromium could load the homepage's remote images.** The desktop and mobile production smoke checks returned HTTP 200 for the IntoWork asset requests observed on those pages.
