import routesFile from "../../routes.json";

export type PortalRoute = { id: string; path: string; sections: string[]; enabled: boolean };

export const ROUTES: PortalRoute[] = routesFile.routes;

type PortalLocation = { pathname: string; search: string; hash: string };

/** The home-page section a hash names: `#snips?jvd=x` → `snips`. A %-encoded `?` counts too. */
export function hashSection(hash: string): string {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const q = raw.search(/\?|%3f/i);
  return q < 0 ? raw : raw.slice(0, q);
}

/**
 * Where a link written for the single-page portal lives now, or null when it stays put.
 * Only links to the home page move, and only to an enabled page: `/jvd/portal/#snips?…` becomes
 * `/jvd/portal/explorer/#snips?…`. The query and hash are kept verbatim, because each tool still
 * reads its state from its own hash.
 */
export function legacyTarget(
  loc: PortalLocation,
  base: string,
  routes: readonly PortalRoute[],
): string | null {
  const home = base.endsWith("/") ? base : `${base}/`;
  if (![home, home.slice(0, -1), `${home}index.html`].includes(loc.pathname)) return null;
  const section = hashSection(loc.hash);
  if (!section) return null;
  const route = routes.find((r) => r.enabled && r.sections.includes(section));
  return route ? `${home}${route.path}${loc.search}${loc.hash}` : null;
}

/**
 * Sends a legacy link to its page before anything renders, and keeps doing so for legacy hash
 * changes made on the home page after loading (anchors, the search palette). Returns true when
 * the browser is leaving for another page.
 */
export function redirectLegacyLinks(): boolean {
  const follow = () => {
    const target = legacyTarget(window.location, import.meta.env.BASE_URL, ROUTES);
    if (target) window.location.replace(target);
    return target !== null;
  };
  window.addEventListener("hashchange", follow);
  return follow();
}
