// Gives every enabled portal page its own index.html in dist/, so GitHub Pages answers
// /jvd/portal/<page>/ with HTTP 200 instead of the 404.html fallback. Pages come from routes.json.
import { copyFileSync, mkdirSync, readFileSync, realpathSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export function routePages(distDir, routes) {
  const written = [];
  for (const route of routes.filter((r) => r.enabled)) {
    const dir = join(distDir, route.path);
    mkdirSync(dir, { recursive: true });
    copyFileSync(join(distDir, "index.html"), join(dir, "index.html"));
    written.push(join(route.path, "index.html"));
  }
  return written;
}

const self = fileURLToPath(import.meta.url);
if (process.argv[1] && realpathSync(process.argv[1]) === realpathSync(self)) {
  const root = join(dirname(self), "..");
  const { routes } = JSON.parse(readFileSync(join(root, "routes.json"), "utf8"));
  const written = routePages(join(root, "dist"), routes);
  console.log(`route pages: ${written.length ? written.join(", ") : "none enabled"}`);
}
