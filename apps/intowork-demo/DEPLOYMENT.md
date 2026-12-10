# Deploy the IntoWork demo

Run one long-lived Next.js process on a host with persistent local storage. The same process serves the public site, Payload admin, REST and GraphQL APIs, and the scheduled publishing queue. Use an HTTPS reverse proxy in front of the app. [Next.js self-hosting guide](https://nextjs.org/docs/app/guides/self-hosting)

## 1. Prepare the host

- Install Node 22.23.5 or later in the 22.x line, Node 24.22.3 or later in the 24.x line, or Node 26.13.1 or later. Use pnpm 11 to match the project lockfile.
- Put the workspace on the host. Install dependencies from the workspace root, then run the database, build and start commands from `apps/intowork-demo`. The examples use a Linux shell.
- Give the app's service account write access to the parent directory of the SQLite file and to `media/` in `apps/intowork-demo`. Keep both locations on persistent disk. If releases use separate directories, mount or link the same persistent upload directory as `media/` in each release.

```sh
pnpm install --frozen-lockfile --ignore-scripts --prod=false
cd apps/intowork-demo
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Set these variables in the host's secret and environment configuration, or in a private `.env` file in `apps/intowork-demo`. Use the same values for the database commands, build and runtime.

| Variable                 | Example                                      | Purpose                                                                                                                                 |
| ------------------------ | -------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`           | `file:/var/lib/intowork/payload-cms-demo.db` | Absolute SQLite path on the persistent disk. Create the parent directory before migrating.                                              |
| `PAYLOAD_SECRET`         | Output from the command above                | Private signing secret. Keep it stable across restarts and releases.                                                                    |
| `NEXT_PUBLIC_SERVER_URL` | `https://intowork.example.com`               | The public HTTPS origin with no trailing slash. Set it before building so canonical URLs, sitemap and previews use the deployed domain. |

## 2. Initialise the database

This checkout has no committed migration files. For a new deployment, generate the initial migration once in a development checkout and include the resulting `src/migrations/` files in the release. Review the generated SQL before applying it. [Payload migrations](https://payloadcms.com/docs/database/migrations)

```sh
pnpm payload migrate:create initial
```

On the host, point `DATABASE_URL` at a fresh SQLite file and apply the migration. The production server expects the schema to be in place.

```sh
NODE_ENV=production pnpm payload migrate
NODE_ENV=production pnpm payload migrate:status
```

If you are bringing an existing SQLite file that was created by `pnpm seed` or `pnpm dev`, rehearse the transition on a copy first. The initial migration creates tables that a development schema push may already have created. Establish a migration baseline for the existing schema or start with a freshly migrated database and move the content into it.

### Load the demo content

For a populated IntoWork deployment, run the seed once while access is restricted to the deployment team.

```sh
NODE_ENV=production pnpm seed allow-production
```

The seed creates the demo accounts listed in the [README](README.md). Before opening public access, sign in to `/admin` and change the passwords for any demo accounts you keep. Remove demo accounts you do not need. A future seed can recreate missing demo accounts, so keep seeding outside the release and restart commands.

For an empty CMS, skip the seed and create the first administrator at `/admin` while the instance is private. Add and publish a page with path `/` to make the homepage available.

## 3. Build and start

```sh
pnpm build
pnpm start --hostname 127.0.0.1 --port 3000
```

Configure the service manager to run the start command from `apps/intowork-demo`, use the same environment, and restart the process on failure. Point the HTTPS reverse proxy at `127.0.0.1:3000` and preserve the public host and scheme. The first request that initialises Payload starts its queue runner, which checks for due publishing jobs once a minute.

The database and uploads require persistent storage across releases.

## 4. Verify the release

- Open `/`, a nested page such as `/about/about-us`, and `/search?q=apprenticeship` on the seeded site. Check the public URL and images.
- Confirm `/api/locations/feed?limit=3` returns directory items on the seeded site.
- Sign in at `/admin`, open a draft in Live Preview, and confirm its unpublished changes stay out of the public view.
- Submit a test enquiry in staging and check that it appears under **Forms → Form Submissions**. This configuration stores submissions in Payload and has no outbound email adapter.
- Check `/robots.txt` and `/sitemap.xml`. The demo seed sets **Disallow all** in **Site settings**. Adjust it if the deployed site should be indexed.

## Updates and rollback

1. Create and include a named Payload migration when the schema changes. Rehearse it against a copy of the deployed database and uploads.
2. Before applying a schema migration, stop the app and take a paired backup of the SQLite database and `media/`. Use the SQLite CLI's `.backup` command for the database and copy the upload directory while writes are paused. Record the release version with the backup. [SQLite backup documentation](https://sqlite.org/backup.html)
3. Apply pending migrations with `NODE_ENV=production pnpm payload migrate`. Build, restart and repeat the release checks. Keep the same persistent paths and signing secret.
4. If rollback is needed after a schema change, stop the app and restore the previous release together with its matching database and upload snapshot. A snapshot restore discards writes made after that backup.
