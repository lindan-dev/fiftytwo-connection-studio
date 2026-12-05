# Architecture rules

- Initialize HeyCatch once at module scope in the client entry point using a static import; its autocapture handles page views, clicks, SPA navigation, and reserved short-link forwarding without duplicate listeners.
- Tag this separate promotional site as `landing`; authenticated app activity and completed App Store installations occur outside this project and must not be inferred from website clicks.
- Keep FAQ entries in `src/lib/faqs.ts` (import-free); the page and the FAQPage JSON-LD injected by the `structuredData` plugin in `vite.config.ts` both read it, so they cannot drift.
- Owner-supplied facts (founder identity, usage counts) live in `src/lib/siteFacts.ts`; sections depending on them render nothing while the values are empty, so invented proof never ships.
- Product images are WebP width variants in `src/assets` used with `srcSet`/`sizes` and explicit dimensions; only the hero image loads eagerly.
- Each page sets its own title and canonical via `usePageMeta`; add new public pages to `public/sitemap.xml` and `public/llms.txt`.
- `index.html` keeps a plain-HTML intro (`#static-intro`: h1, definition, internal links) inside `#root` for crawlers that run no scripts; keep its headline and facts in step with the hero, and it removes itself on non-home paths.
- `src/lib/siteFacts.ts` must stay import-free: `vite.config.ts` reads `company` from it for the Organization JSON-LD (`sameAs` comes from `company.profiles`).
- Sitemap `lastmod` is the date a page's content last changed, never the build date.
