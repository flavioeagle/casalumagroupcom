# Project rules

- Static prerendering: `scripts/prerender.ts` (a Vite plugin) renders every URL in `src/seo/routes.ts` to its own HTML file after the browser build, via `src/entry-server.tsx` (StaticRouter + `AppShell`). Why: the site is an SPA and crawlers need real per-URL HTML.
- `src/seo/routes.ts` is the only place for per-URL title, description, canonical, noindex and sitemap membership; `sitemap.xml` is generated from it, never hand-written. A new page needs a `<Route>` in `src/App.tsx` and an entry there; a page family (e.g. `/kitchen-remodel/:city`) needs one parametrised `<Route>` and one generated entry per concrete URL. Why: one list drives prerender, head tags and sitemap, so they cannot drift.
- Canonical host is the `SITE_URL` constant in `src/seo/routes.ts` (the www host; apex redirects to it).
- Code reachable from `AppShell` must render in Node: touch `window`, `document` and storage only inside effects or event handlers. Why: prerender runs the pages without a browser, and render output must match the browser's first render for hydration.
- Keep the `<!--seo:start-->…<!--seo:end-->` block and the empty `<div id="root"></div>` in `index.html` intact: the prerender replaces both.
