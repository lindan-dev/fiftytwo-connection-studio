# Architecture rules

- Initialize HeyCatch once at module scope in the client entry point using a static import; its autocapture handles page views, clicks, SPA navigation, and reserved short-link forwarding without duplicate listeners.
- Tag this separate promotional site as `landing`; authenticated app activity and completed App Store installations occur outside this project and must not be inferred from website clicks.
- Keep FAQ entries in `src/lib/faqs.ts` (import-free); the page and the FAQPage JSON-LD injected by the `structuredData` plugin in `vite.config.ts` both read it, so they cannot drift.
- Owner-supplied facts (founder identity, usage counts) live in `src/lib/siteFacts.ts`; sections depending on them render nothing while the values are empty, so invented proof never ships.
- Product images are WebP width variants in `src/assets` used with `srcSet`/`sizes` and explicit dimensions; only the hero image loads eagerly.
- Each page sets its own title and canonical via `usePageMeta`; add new public pages to `public/sitemap.xml` and `public/llms.txt`.
