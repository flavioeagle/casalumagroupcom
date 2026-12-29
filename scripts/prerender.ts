/**
 * Vite plugin: static prerendering + sitemap.
 *
 * After the normal browser build it bundles src/entry-server.tsx, renders every
 * URL listed in src/seo/routes.ts to HTML and writes one complete document per
 * URL into the build output (dist/kitchen-remodel/index.html, …), each with its
 * own <title>, description, canonical and Open Graph tags. sitemap.xml is
 * generated from the same list (and served at /sitemap.xml in development).
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import type { Plugin, ResolvedConfig } from "vite";
import { renderHeadTags } from "../src/seo/head";
import { absoluteUrl, seoRoutes, type SeoRoute } from "../src/seo/routes";

const SEO_BLOCK = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;
const NOSCRIPT_FALLBACK = /[ \t]*<!--noscript-fallback:start-->[\s\S]*?<!--noscript-fallback:end-->\n?/;
const ROOT_DIV = '<div id="root"></div>';

export function buildSitemap(): string {
  const urls = seoRoutes
    .filter((r) => r.sitemap && !r.noindex && !r.canonicalPath)
    .map(
      (r) =>
        `  <url>\n    <loc>${absoluteUrl(r.path)}</loc>\n    <changefreq>${r.sitemap!.changefreq}</changefreq>\n    <priority>${r.sitemap!.priority}</priority>\n  </url>`,
    );
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}

function assertUniqueHeads(routes: SeoRoute[]) {
  const seen = new Map<string, string>();
  for (const r of routes) {
    if (r.canonicalPath) continue;
    for (const value of [r.title, r.description]) {
      const other = seen.get(value);
      if (other) console.warn(`[prerender] ${r.path} and ${other} share the same title/description: "${value}"`);
      seen.set(value, r.path);
    }
  }
}

export function seoPrerender(): Plugin {
  let config: ResolvedConfig;

  return {
    name: "seo-prerender",

    configResolved(resolved) {
      config = resolved;
    },

    configureServer(server) {
      server.middlewares.use("/sitemap.xml", (_req, res) => {
        res.setHeader("Content-Type", "application/xml");
        res.end(buildSitemap());
      });
    },

    generateBundle() {
      if (config.build.ssr) return;
      this.emitFile({ type: "asset", fileName: "sitemap.xml", source: buildSitemap() });
    },

    async closeBundle() {
      if (config.command !== "build" || config.build.ssr) return;

      const outDir = path.resolve(config.root, config.build.outDir);
      const templatePath = path.join(outDir, "index.html");
      if (!fs.existsSync(templatePath)) return; // the browser build failed

      const template = fs.readFileSync(templatePath, "utf8");
      if (!SEO_BLOCK.test(template) || !template.includes(ROOT_DIV)) {
        console.warn("[prerender] index.html lost its <!--seo:start/end--> block or empty #root; skipping prerender.");
        return;
      }
      assertUniqueHeads(seoRoutes);

      const tmpDir = path.resolve(config.root, "node_modules/.prerender");
      let render: ((url: string) => string) | undefined;
      try {
        const { build } = await import("vite");
        await build({
          root: config.root,
          mode: config.mode,
          logLevel: "warn",
          build: {
            ssr: path.resolve(config.root, "src/entry-server.tsx"),
            outDir: tmpDir,
            emptyOutDir: true,
            copyPublicDir: false,
            minify: false,
            rollupOptions: { output: { format: "es", entryFileNames: "entry-server.mjs" } },
          },
        });
        const entry = pathToFileURL(path.join(tmpDir, "entry-server.mjs")).href;
        ({ render } = await import(`${entry}?t=${Date.now()}`));
      } catch (error) {
        console.warn("[prerender] could not build the renderer; pages keep per-route <head> only.", error);
      }

      let rendered = 0;
      for (const route of seoRoutes) {
        let body = "";
        try {
          if (render) {
            body = render(route.path);
            rendered++;
          }
        } catch (error) {
          console.warn(`[prerender] ${route.path} could not be rendered; shipping head tags only.`, error);
        }

        // Function replacers: page text contains "$" (prices), which string replacements would mangle.
        const html = (body ? template.replace(NOSCRIPT_FALLBACK, "") : template)
          .replace(SEO_BLOCK, () => renderHeadTags(route))
          .replace(ROOT_DIV, () =>
            body ? `<div id="root" data-prerendered="${route.path}">${body}</div>` : ROOT_DIV,
          );

        // Both layouts static hosts resolve for an extensionless URL.
        const files =
          route.path === "/" ? ["index.html"] : [`${route.path.slice(1)}/index.html`, `${route.path.slice(1)}.html`];
        for (const file of files) {
          const target = path.join(outDir, file);
          fs.mkdirSync(path.dirname(target), { recursive: true });
          fs.writeFileSync(target, html);
        }
      }

      fs.rmSync(tmpDir, { recursive: true, force: true });
      console.log(`[prerender] ${rendered}/${seoRoutes.length} routes prerendered to static HTML.`);
    },
  };
}
