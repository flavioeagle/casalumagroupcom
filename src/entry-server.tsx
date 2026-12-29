// Build-time only: scripts/prerender.ts bundles this file and calls render()
// once per URL in src/seo/routes.ts. It never ships to the browser.
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppShell } from "./App";

export function render(url: string): string {
  return renderToString(
    <StaticRouter location={url}>
      <AppShell />
    </StaticRouter>,
  );
}
