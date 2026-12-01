import routesFile from "../../routes.json";

export type PortalRoute = {
  id: string;
  path: string;
  sections: string[];
  enabled: boolean;
  title?: string;
};

export const ROUTES: PortalRoute[] = routesFile.routes;

type PortalLocation = { pathname: string; search: string; hash: string };

/** The home-page section a hash names: `#snips?jvd=x` → `snips`. A %-encoded `?` counts too. */
export function hashSection(hash: string): string {
  const raw = hash.startsWith("#") ? hash.slice(1) : hash;
  const q = raw.search(/\?|%3f/i);
  return q < 0 ? raw : raw.slice(0, q);
}

const homeOf = (base: string) => (base.endsWith("/") ? base : `${base}/`);

/**
 * The page a portal path shows: "home", the id of an enabled page, or null for any other path
 * (static files, pages that are not enabled).
 */
export function pageAt(
  pathname: string,
  base: string,
  routes: readonly PortalRoute[],
): string | null {
  const home = homeOf(base);
  const at = (path: string) => [path, path.slice(0, -1), `${path}index.html`].includes(pathname);
  if (at(home)) return "home";
  return routes.find((r) => r.enabled && at(`${home}${r.path}`))?.id ?? null;
}

/**
 * The link to a home-page section (`snips`, `catalog`, …) from the page `here`: a hash on the
 * same page, otherwise the absolute address of the page that shows the section (the page itself,
 * without a hash, when there is no query to carry).
 */
export function sectionHref(
  section: string,
  query: string,
  here: string,
  base: string,
  routes: readonly PortalRoute[],
): string {
  const page = routes.find((r) => r.enabled && r.sections.includes(section));
  const owner = page?.id ?? "home";
  const hash = `#${section}${query}`;
  if (owner === here) return hash;
  if (page && !query) return `${homeOf(base)}${page.path}`;
  return `${homeOf(base)}${page ? page.path : ""}${hash}`;
}

/**
 * Where a link lives now, or null when it stays put. The query and hash are kept verbatim,
 * because each tool still reads its state from its own hash.
 * - On the home page, a link to a section that an enabled page shows moves to that page:
 *   `/jvd/portal/#snips?…` becomes `/jvd/portal/explorer/#snips?…`.
 * - On an enabled page, a link to a section the page does not show goes to the page that shows
 *   it, or to the home page: `/jvd/portal/explorer/#generator?jvd=x` becomes
 *   `/jvd/portal/#generator?jvd=x`.
 */
export function legacyTarget(
  loc: PortalLocation,
  base: string,
  routes: readonly PortalRoute[],
): string | null {
  const here = pageAt(loc.pathname, base, routes);
  if (here === null) return null;
  const section = hashSection(loc.hash);
  if (!section) return null;
  const owner = routes.find((r) => r.enabled && r.sections.includes(section));
  if ((owner?.id ?? "home") === here) return null;
  return `${homeOf(base)}${owner ? owner.path : ""}${loc.search}${loc.hash}`;
}

/** The page this document shows ("home" in tests and for paths no enabled page claims). */
export const CURRENT_PAGE =
  typeof window !== "undefined"
    ? (pageAt(window.location.pathname, import.meta.env.BASE_URL, ROUTES) ?? "home")
    : "home";

/** The link to a home-page section from this page (see sectionHref). */
export function href(section: string, query = ""): string {
  return sectionHref(section, query, CURRENT_PAGE, import.meta.env.BASE_URL, ROUTES);
}

/**
 * True when the page that sent the visitor here (`referrer`) is the page `target` would send them
 * back to. During a rollback a cached copy of one page can disagree with the other about where a
 * link lives; following it would loop until the cache expires.
 */
export function isBounce(referrer: string, target: string, here: string): boolean {
  if (!referrer) return false;
  try {
    return new URL(referrer).pathname === new URL(target, here).pathname;
  } catch {
    return false;
  }
}

/**
 * Sends a link to the page that shows it before anything renders, and keeps doing so for hash
 * changes made after loading (anchors, the search palette). Returns true when the browser is
 * leaving for another page. On load it never sends the visitor back to the page they came from.
 */
export function redirectLegacyLinks(): boolean {
  const follow = (onLoad: boolean) => {
    const target = legacyTarget(window.location, import.meta.env.BASE_URL, ROUTES);
    if (!target) return false;
    if (onLoad && isBounce(document.referrer, target, window.location.href)) return false;
    window.location.replace(target);
    return true;
  };
  window.addEventListener("hashchange", () => follow(false));
  return follow(true);
}
