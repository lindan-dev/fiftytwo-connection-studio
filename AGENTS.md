# Architecture rules

- Initialize HeyCatch once per page load from `RootComponent` in `src/routes/__root.tsx` (a guarded dynamic import inside `useEffect`): the SDK is browser-only and pages render on the server first. Its autocapture handles page views, clicks, SPA navigation, and reserved short-link forwarding without duplicate listeners.
- Tag this separate promotional site as `landing`; authenticated app activity and completed App Store installations occur outside this project and must not be inferred from website clicks.
- Keep FAQ entries in `src/lib/faqs.ts` (import-free); the page and the FAQPage JSON-LD built in `src/lib/structuredData.ts` (emitted by the root route's `head()`) both read it, so they cannot drift.
- Owner-supplied facts (founder identity, usage counts) live in `src/lib/siteFacts.ts`; sections depending on them render nothing while the values are empty, so invented proof never ships.
- Product images are WebP width variants in `src/assets` used with `srcSet`/`sizes` and explicit dimensions; only the hero image loads eagerly.
- Each route sets its own title and canonical in its `head()` via `pageHead` from `src/lib/pageMeta.ts`, so they are in the server-sent HTML; the root route sets no canonical (the 404 page must not have one); add new public pages to `public/sitemap.xml` and `public/llms.txt`.
- Pages are server-rendered (TanStack Start), so crawlers that run no scripts get the real content; do not add a separate plain-HTML copy of any page.
- `src/lib/structuredData.ts` reads `company` from `src/lib/siteFacts.ts` for the Organization JSON-LD (`sameAs` comes from `company.profiles`).
- Sitemap `lastmod` is the date a page's content last changed, never the build date.
- Routing is TanStack Start file routes in `src/routes/`; page components stay in `src/pages/` and existing links go through the react-router-style shim `src/lib/router-compat.tsx`.
- Styling is Tailwind v4 configured in `src/styles.css`; custom brand tokens (`--coral`, `--beige`, `--warm-text`…) stay bare HSL channels because pages read them as `hsl(var(--token))`, while shadcn tokens hold full colour values.
- Code that touches `window`/`document` must run inside effects or event handlers, never at module scope: every route module is also evaluated on the server.
