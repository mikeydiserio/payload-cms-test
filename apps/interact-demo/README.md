# Interact Australia demo

This Payload app runs independently from IntoWork in the [Payload CMS workspace](../../README.md). It consumes the workspace shared Payload integration and block library. Interact content, navigation, office data, branding and forms are editable in Payload.

## Run locally

1. Install dependencies from the workspace root using the Node and pnpm versions in `package.json`, then run the remaining commands from this app directory.
2. Copy `.env.example` to `.env` and set a unique `PAYLOAD_SECRET`.
3. Run `pnpm seed`, then `pnpm dev`.
4. Open http://localhost:3102/community/the-ndis for the NDIS page and http://localhost:3102/admin for Payload.

The seed creates three local demo accounts. See `src/seed/index.ts` for their credentials. Keep this seed local. The demo contact form stores submissions in Payload.

## Edit pages and visual styles

Follow the [Payload authoring guide](AUTHORING-GUIDE.md) to sign in, build a page from reusable blocks, preview it and publish it.

Use **Pages** to edit the reused page blocks. Under **Presentation**, choose **Standard**, **Tinted** or **Compact** in **Visual style**. Interact CSS implements the treatment, and **CSS class names** allows more specific styling where needed. Use **Header & navigation**, **Footer**, **Site settings** and **Locations** to edit shared content.

The route and navigation audit is in `src/seed/source/interact-audit.json`. The seed creates 78 pages and 55 location records. Employment state menus sit one level higher to fit the shared header's three-level navigation. Published pages use Payload records. The source site still hosts referenced imagery, PDFs and the additional detail linked from local summaries.

A normal reseed preserves author edits. `pnpm seed refresh` replaces seeded pages and primary navigation with the current source data.
