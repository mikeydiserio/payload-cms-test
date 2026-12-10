# Changelog

## Unreleased

- Added a [deployment guide](DEPLOYMENT.md) for running the app on a persistent Node.js host, with SQLite migration, bootstrap, release verification and rollback steps.

## 1.0.0

### Added

- Rebuilt the IntoWork demo on Payload CMS 3.95.0 with Next.js 16.5.1 and React 19.3.1. The public frontend reuses the nobs-cms components and styled-components styling. GSAP and Lenis power animations and smooth scrolling. Hamo is available as a dependency.
- Added a SQLite seed for 51 pages, navigation, site settings, media references, two forms and directory locations.
- Added Payload editing for pages, posts, media, users and site settings, plus live preview, drafts, scheduled publishing, SEO, redirects, form submissions and search.
- Added a delivery comparison for the 51 seeded layouts, integration tests and Playwright checks for the public site and admin.

### Changed

- Moved public content reads from the separate nobs-cms API to Payload's in-process Local API. The directory feed now reads from the editable Locations collection.
- Adopted Payload's generated admin and live preview. See the [nobs-cms comparison](COMPARISON.md) for differences in editing, search and form handling.

### Fixed

- Preserved existing forms and global settings on repeat seeds. The explicit refresh command re-imports page content.
- Enabled the default Payload jobs queue in the running app so scheduled publish and unpublish jobs are processed.
