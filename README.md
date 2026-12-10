# Payload CMS workspace

IntoWork and Interact each run their own Next.js frontend, Payload admin and API. They share the block library and CMS integration through the pnpm workspace package.

| Directory | Contents | Local URL |
| --- | --- | --- |
| [apps/intowork-demo](apps/intowork-demo/README.md) | IntoWork routes, seed content, branding and local settings | http://localhost:3000 |
| [apps/interact-demo](apps/interact-demo/README.md) | Interact routes, seed content, branding and CSS overrides | http://localhost:3102 |
| [packages/shared](packages/shared/package.json) | Payload config factory, collections, globals, block schemas, UI, delivery adapters and generated types | |

## Local development

Use the Node and pnpm versions in the root `package.json`, then install from the workspace root.

```sh
pnpm install --frozen-lockfile --ignore-scripts
```

Each app uses its own `.env`, SQLite database and `media/` directory. For a fresh installation, copy each app's `.env.example` to `.env` in that app and generate a different `PAYLOAD_SECRET` for each. Then seed only the databases you need.

```sh
pnpm seed:intowork
pnpm seed:interact
pnpm dev
```

Use `pnpm dev:intowork` or `pnpm dev:interact` to run one site. Open `/admin` on the port for that site. Use the root `pnpm build` and `pnpm typecheck` commands to check both apps or `pnpm --filter interact-demo build` to build just one.

## Shared blocks

Define reusable Payload fields and visual variants in `packages/shared/src/blocks` and `packages/shared/src/fields`. The renderer and UI components are in `packages/shared/src/components`. Each app supplies its site identity and Payload configuration. Keep brand-specific styles and content in that app. Interact's author-selectable variants use its own stylesheet.

After changing a shared schema, run `pnpm generate:types` from the root. It generates the shared types from the IntoWork app's configuration, which uses the same schema factory as Interact. The admin import maps belong to each app. Regenerate both after changing the admin component registrations using `pnpm --filter "./apps/*" generate:importmap`.

See the [Interact authoring guide](apps/interact-demo/AUTHORING-GUIDE.md) for creating pages, editing blocks, choosing variants and publishing.
