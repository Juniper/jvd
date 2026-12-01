// Writes dist/<page>/index.html for every portal page in routes.json:
// - an enabled page gets a copy of index.html with its own <title>, so GitHub Pages serves
//   /jvd/portal/<page>/ (without it, Pages answers with its own 404 page);
// - a disabled page gets a stub that sends visitors to the home page with the same query and
//   hash. The deploy keeps earlier files, so a page that was enabled and is turned off again is
//   replaced by the stub instead of serving its last build. The stub refreshes the cached home
//   page before it redirects (see STUB).
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const escapeHtml = (s) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export const STUB = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="robots" content="noindex" />
    <title>JVD Portal</title>
    <script>
      // Refresh the cached home page first: after a rollback a browser may still hold a home page
      // that sends this link here again, which would loop until its cache expires.
      const home = new URL("../", location.href).pathname;
      fetch(home, { cache: "reload" })
        .catch(() => {})
        .finally(() => location.replace(home + location.search + location.hash));
    </script>
    <noscript><meta http-equiv="refresh" content="0; url=../" /></noscript>
  </head>
  <body>
    <a href="../">JVD Portal</a>
  </body>
</html>
`;

// The page's own title, and its own address as the canonical and shared URL.
export function pageHtml(indexHtml, route) {
  let html = indexHtml
    .replace(/(<link rel="canonical" href="[^"]*\/)(")/, `$1${route.path}$2`)
    .replace(/(<meta property="og:url" content="[^"]*\/)(")/, `$1${route.path}$2`);
  if (route.title) {
    const title = escapeHtml(route.title);
    html = html
      .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
      .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
      .replace(/(<meta name="twitter:title" content=")[^"]*(")/, `$1${title}$2`);
  }
  return html;
}

export function routePages(distDir, routes) {
  const indexHtml = readFileSync(join(distDir, "index.html"), "utf8");
  const written = [];
  for (const route of routes) {
    const dir = join(distDir, route.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), route.enabled ? pageHtml(indexHtml, route) : STUB);
    written.push(`${join(route.path, "index.html")} (${route.enabled ? "page" : "stub"})`);
  }
  return written;
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(self)) {
  const root = join(dirname(self), "..");
  const { routes } = JSON.parse(readFileSync(join(root, "routes.json"), "utf8"));
  const written = routePages(join(root, "dist"), routes);
  console.log(`route pages: ${written.join(", ")}`);
}
