# Authoring Interact Australia in Payload CMS

Use this guide to sign in, create a page, assemble it from reusable blocks, and publish it. The walkthrough builds a practice page about preparing for an NDIS planning conversation.

## 1. Sign in

1. Open [Payload admin](http://localhost:3102/admin). If the site is stopped, run `pnpm dev` from the Interact demo directory and reopen the link.
2. For this seeded local demo, sign in as the Editor with `editor@nobs.local` and password `Editor1234!`. If the password has been changed, use your current credentials.
3. Open **Pages** in the sidebar. The Editor and Admin roles can create, edit and publish pages. The Author role can work on its own posts. Use the Editor role for this walkthrough.

On a fresh, unseeded database, Payload prompts you to create the first user. That account becomes the Admin. The demo credentials above are for the seeded local database.

## 2. Create a draft page

1. In **Pages**, choose **Create New**.
2. Set **Title** to **Preparing for your NDIS planning conversation**.
3. Set **URL path** in the sidebar to `/community/ndis-planning-practice`. Choose a unique path. Use lowercase words separated by hyphens and start with a slash. Payload uses the path you enter as the public URL.
4. Set **Excerpt** to **What to bring and what to think about before your NDIS planning conversation.** The excerpt appears in site search results.
5. Keep the page layout on **Default** for the standard header and footer.
6. In **Content**, leave **Breadcrumbs** enabled. For this example, set **Parent page label** to **Community & Care Services** and **Parent page URL** to `/community`. If you leave the parent fields empty, the site can build the trail from primary navigation.
7. Use **Save Draft** when available. Drafts also autosave while you edit. The public URL becomes available when you publish.

## 3. Add and arrange blocks

In **Content → Page blocks**, use the add-block control and pick a block from the library. Build the practice page from top to bottom.

| Order | Block | What to enter |
| --- | --- | --- |
| 1 | **Hero banner** | Use the page title as the Heading. Add a short Description such as “Prepare your goals, questions and supporting information before your planning conversation.” Choose **Tinted** under **Presentation → Visual style**. |
| 2 | **Rich text** | Add a heading called “What to bring” and a short list covering your goals, current supports and questions for the conversation. Use the rich-text editor for headings, lists and links. |
| 3 | **Content feature** | Set the Title to “Learn how your plan works”. Add a short description, set the CTA label to “Understanding the NDIS”, and set its destination URL to `/community/the-ndis`. Choose an image from **Media** if the section needs one. |
| 4 | **Basic tiles** | Add two items. Link “NDIS Supports” to `/community/individualised-support` and “Contact Us” to `/contact-us`. Each item can have its own heading, description and image. |

Payload displays blocks in list order. Use a block's drag handle to move it. If a new block belongs between two existing ones, add it and drag it into place. For an in-page link, set a unique **HTML ID** under **Presentation**, such as `what-to-bring`, and link to `#what-to-bring`.

For an image, select an existing Media item or upload a new one through the Media collection or image field. Give informative images descriptive **Alternative text** in Media and fill the block's image-alt field when provided. Decorative images can have empty alt text.

## 4. Edit blocks on an existing page

1. Open **Pages**, search for **Understanding the NDIS**, and open the result.
2. Select **Content** and expand the block you want to edit in **Page blocks**. Edit the block's own fields for visible headings, text, images and links. The page **Title** and a hero's **Heading** are separate fields.
3. For a visual change, expand **Presentation → Visual style** on the same block. Use **Standard** for the base appearance, **Tinted** for emphasis, or **Compact** for a tighter treatment where supported. Preview your selection on the page. The block keeps its content and its function when you switch styles.
4. Save your changes as a draft and preview them. An existing published page stays on its previous published version until you publish the draft.
5. To remove a section, use the block row's remove action. If you need to recover earlier content, open the page's version history and review the previous version before restoring it.

## 5. Preview and publish

1. Open **Preview** or **Live Preview** from the page editor. If a new page has no preview yet, save the draft first and check that its URL path is filled in.
2. In live preview, use the **Mobile**, **Tablet** and **Desktop** sizes to check text wrapping, image crops, block order and button destinations.
3. Open the **SEO** tab and enter a page-specific title and description. Add a share image when one is available.
4. Select **Publish** when the page is ready. Open [the practice page's public URL](http://localhost:3102/community/ndis-planning-practice) in a regular site tab and verify the content and links.
5. To add the published page to the menu, open **Site → Header & navigation → Navigation**. Add a row in **Primary navigation**, or add one under the parent page's **Submenu**. Set its label, choose **Internal page**, select your new page, and save the global. An internal page reference follows the page if its URL changes.

## Adding a new block type to the library

The steps above add a block instance to one page. Defining a block type that every editor can add requires a code change. For the same functionality with a different look, reuse the existing block and add a visual variant when the current choices do not cover the design.

For a new content structure or interaction, define the fields and register the block in `packages/shared/src/blocks/index.ts`, map its data for the frontend in `packages/shared/src/lib/payload/delivery.ts` as needed, and render it in `packages/shared/src/components/site/ComponentRegistry.tsx`. Follow an existing block's field and delivery conventions. Regenerate the Payload types with `pnpm generate:types` from the workspace root, run `pnpm typecheck`, then verify that an editor can add, save, preview and publish the block. Interact-specific visual treatments live in `apps/interact-demo/src/app/(frontend)/interact.css`.
