// Links written for the single-page portal keep working when its sections move to their own
// pages (routes.json). LINKS lists every distinct legacy link shape in the repository and the page
// it belongs on; the inventory test fails when a new shape appears that LINKS does not cover.
import { afterAll, describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { ROUTES, hashSection, legacyTarget, type PortalRoute } from "../src/lib/legacyRedirect";
import { routePages } from "../scripts/route-pages.mjs";

const BASE = "/jvd/portal/";
const PORTAL = fileURLToPath(new URL("..", import.meta.url));
const REPO = join(PORTAL, "..");

type Page = "explorer" | "generator" | "design" | "catalog";
const PAGE_PATH: Record<Page, string> = {
  explorer: "explorer/",
  generator: "generator/",
  design: "design/",
  catalog: "catalog/",
};

// page: where the link belongs once that page is enabled; null: it stays where it is.
// covers: shapes the inventory derives from code that writes links dynamically.
const LINKS: { link: string; page: Page | null; covers?: string[] }[] = [
  // Absolute links in repository files (READMEs, BYOAI bundles, .github)
  { link: "https://juniper.github.io/jvd/portal/", page: null },
  { link: "https://juniper.github.io/jvd/portal", page: null },
  { link: "https://juniper.github.io/jvd/portal/index.html", page: null },
  { link: "https://juniper.github.io/jvd/portal/#generator", page: "generator" },
  { link: "https://juniper.github.io/jvd/portal#generator", page: "generator" },
  { link: "https://juniper.github.io/jvd/portal/#snips", page: "explorer" },
  { link: "https://juniper.github.io/jvd/portal#snips", page: "explorer" },
  { link: "https://juniper.github.io/jvd/portal/#byoai", page: "design" },
  { link: "https://juniper.github.io/jvd/portal/#catalog", page: "catalog" },
  { link: "https://juniper.github.io/jvd/portal/#snips?jvd=srv6_core_edge", page: "explorer" },
  // A page query (for example a campaign tag) travels with the link
  { link: "https://juniper.github.io/jvd/portal/?utm_source=techjam#generator", page: "generator" },
  { link: "https://juniper.github.io/jvd/portal?utm_source=techjam#snips?jvd=x", page: "explorer" },
  { link: "https://juniper.github.io/jvd/portal/byoai/srv6_core_edge/srv6.prompt.md", page: null },
  { link: "https://juniper.github.io/jvd/portal/byoai/srv6_core_edge/MANIFEST.json", page: null },
  { link: "https://juniper.github.io/jvd/portal/og-image.png", page: null },
  { link: "https://juniper.github.io/jvd/portal/snips.json", page: null },
  // Home-page anchors (navigation, stage ladder, footer) and empty or unknown hashes
  { link: "#home", page: null },
  { link: "#how", page: null },
  { link: "#mcp", page: null },
  { link: "#about", page: null },
  { link: "", page: null },
  { link: "#", page: null },
  { link: "#nope", page: null },
  { link: "#catalog", page: "catalog" },
  { link: "#snips", page: "explorer" },
  { link: "#byoai", page: "design" },
  { link: "#generator", page: "generator" },
  // Catalog cards
  { link: "#snips?jvd=srv6_core_edge", page: "explorer" },
  { link: "#byoai?jvd=srv6_core_edge", page: "design" },
  { link: "#generator?jvd=metro_as_a_service", page: "generator" },
  // Search hits and the Command Palette, with literal and %-encoded values
  { link: "#snips?id=srv6_core_edge%2Fevo%2Finterfaces%2Fifd-speed-100g", page: "explorer" },
  { link: "#snips?id=srv6_core_edge/evo/interfaces/ifd-speed-100g", page: "explorer" },
  { link: "#snips?mode=tech&q=EVPN", page: "explorer" },
  { link: "#snips?mode=usecase&q=Data%20Center", page: "explorer" },
  { link: "#snips?q=bgp+peer", page: "explorer" },
  { link: "#snips?q=bgp%20peer", page: "explorer" },
  // The explorer's own state, written for any combination of its parameters
  {
    link: "#snips?view=roles&role=srv6_core_edge%3Abr&device=br1_ptx10002-36qdd",
    page: "explorer",
    covers: ["home:snips?*"],
  },
  { link: "#snips?view=roles&role=srv6_core_edge:br&device=br1_ptx10002-36qdd", page: "explorer" },
  {
    link: "#snips?mode=tech&q=bgp&os=junos&jvd=srv6_core_edge&id=a%2Fb&role=x%3Ay&device=d",
    page: "explorer",
  },
  { link: "#snips?mode=role&role=metro_ethernet_business_services:an", page: "explorer" },
  // A %-encoded "?" in the hash
  { link: "#snips%3Fjvd%3Dsrv6_core_edge", page: "explorer" },
];

const ABSOLUTE = /^(?:https?:\/\/)?juniper\.github\.io\/jvd\/portal([/?][^#]*)?(#.*)?$/i;

function locationOf(link: string) {
  if (!ABSOLUTE.test(link)) return { pathname: BASE, search: "", hash: link };
  const url = new URL(link.startsWith("http") ? link : `https://${link}`);
  return { pathname: url.pathname, search: url.search, hash: url.hash };
}

/** `home|static` : section ? sorted parameter names (`*` for parameters written by code). */
function shapeOf(link: string): string {
  let where = "home";
  let hash = link;
  const abs = ABSOLUTE.exec(link);
  if (abs) {
    const path = (abs[1] ?? "").split("?")[0].replace(/^\/+|\/+$/g, "");
    where = path === "" || path === "index.html" ? "home" : "static";
    hash = abs[2] ?? "";
  }
  const section = hashSection(hash);
  const raw = hash.replace(/^#/, "");
  const q = raw.search(/\?|%3f/i);
  let keys = "";
  if (q >= 0) {
    let query = raw.slice(q).replace(/^(\?|%3f)/i, "");
    try {
      query = decodeURIComponent(query);
    } catch {
      // keep the raw text
    }
    const names = query
      .split("&")
      .filter(Boolean)
      .map((p) => (p.includes("=") ? p.slice(0, p.indexOf("=")) : "*"));
    keys = [...new Set(names)].sort().join(",");
  }
  return `${where}:${section || "-"}${keys ? `?${keys}` : ""}`;
}

const withEnabled = (enabled: (r: PortalRoute) => boolean): PortalRoute[] =>
  ROUTES.map((r) => ({ ...r, enabled: enabled(r) }));

describe("legacy links", () => {
  for (const { link, page } of LINKS) {
    test(`${link || "(no hash)"} → ${page ?? "stays"}`, () => {
      const loc = locationOf(link);
      const to = (p: Page) => `${BASE}${PAGE_PATH[p]}${loc.search}${loc.hash}`;
      for (const base of [BASE, BASE.slice(0, -1)]) {
        // Nothing enabled: every link stays where it is today.
        expect(
          legacyTarget(
            loc,
            base,
            withEnabled(() => false),
          ),
        ).toBeNull();
        // One page enabled at a time: only that page's links move, with query and hash verbatim.
        for (const route of ROUTES) {
          const want = page === route.id ? to(page) : null;
          expect(
            legacyTarget(
              loc,
              base,
              withEnabled((r) => r.id === route.id),
            ),
          ).toBe(want);
        }
        // All pages enabled.
        expect(
          legacyTarget(
            loc,
            base,
            withEnabled(() => true),
          ),
        ).toBe(page ? to(page) : null);
      }
      // routes.json as committed.
      const live = page && ROUTES.find((r) => r.id === page)?.enabled;
      expect(legacyTarget(loc, BASE, ROUTES)).toBe(live && page ? to(page) : null);
    });
  }

  test("routes.json pages match the sections the links expect", () => {
    expect(ROUTES.map((r) => [r.id, r.path, r.sections])).toEqual([
      ["explorer", "explorer/", ["snips"]],
      ["generator", "generator/", ["generator"]],
      ["design", "design/", ["byoai"]],
      ["catalog", "catalog/", ["catalog"]],
    ]);
  });

  test("no page path is taken by a published static file", () => {
    const published = readdirSync(join(PORTAL, "public"));
    for (const r of ROUTES) expect(published).not.toContain(r.path.split("/")[0]);
  });
});

// Where the inventory looks for links, and what it leaves out.
const INCLUDE: [string, (f: string) => boolean][] = [
  [".github/", (f) => f.startsWith(".github/")],
  ["READMEs", (f) => /(^|\/)README\.md$/i.test(f)],
  ["BYOAI bundle sources", (f) => f.includes("/configuration/snips/byoai/")],
  ["portal documents (portal/public/*.md)", (f) => /^portal\/public\/[^/]+\.md$/.test(f)],
  ["portal/src", (f) => f.startsWith("portal/src/")],
];
const EXCLUDE: [string, (f: string) => boolean][] = [
  ["portal/src/data/ (snips.json and the other data)", (f) => f.startsWith("portal/src/data/")],
  [
    "portal/public/*.json (snips.json, snip-dependencies.json)",
    (f) => /^portal\/public\/[^/]+\.json$/.test(f),
  ],
  [
    "portal/public/byoai/ (generated copy of the bundle sources)",
    (f) => f.startsWith("portal/public/byoai/"),
  ],
];
const ABSOLUTE_IN_TEXT =
  /(?:https?:\/\/)?juniper\.github\.io\/jvd\/portal(?:[/?#][^\s)"'<>`\]]*)?/gi;
const LITERAL_IN_CODE = /["'`](#[a-z][a-z0-9-]*(?:\?[^"'`\s]*)?)["'`]/g;
const COLOUR = /^#[0-9a-f]{3,8}$/i;

describe(`link inventory (${INCLUDE.map(([n]) => n).join(", ")}; not ${EXCLUDE.map(([n]) => n).join(", ")})`, () => {
  test("every legacy link shape in the repository is listed", () => {
    const files = execFileSync("git", ["ls-files"], {
      cwd: REPO,
      encoding: "utf8",
      maxBuffer: 1 << 26,
    })
      .split("\n")
      .filter((f) => f && INCLUDE.some(([, m]) => m(f)) && !EXCLUDE.some(([, m]) => m(f)));
    const found = new Map<string, string>();
    for (const f of files) {
      const text = readFileSync(join(REPO, f), "utf8");
      for (const m of text.matchAll(ABSOLUTE_IN_TEXT)) {
        const shape = shapeOf(m[0].replace(/[.,;:*_]+$/, ""));
        if (!found.has(shape)) found.set(shape, f);
      }
      if (!f.startsWith("portal/src/") || !/\.(ts|tsx|js|mjs)$/.test(f)) continue;
      for (const m of text.matchAll(LITERAL_IN_CODE)) {
        if (COLOUR.test(m[1])) continue;
        const shape = shapeOf(m[1]);
        if (!found.has(shape)) found.set(shape, f);
      }
    }
    const listed = new Set(LINKS.flatMap((c) => [shapeOf(c.link), ...(c.covers ?? [])]));
    const missing = [...found].filter(([s]) => !listed.has(s)).map(([s, f]) => `${s} (${f})`);
    expect(missing).toEqual([]);
    for (const s of [
      "home:-",
      "home:generator",
      "home:snips",
      "home:byoai",
      "static:-",
      "home:snips?*",
    ])
      expect(found.has(s)).toBe(true);
  });
});

describe("route pages (scripts/route-pages.mjs)", () => {
  const dist = mkdtempSync(join(tmpdir(), "route-pages-"));
  writeFileSync(join(dist, "index.html"), "<!doctype html><title>JVD Portal</title>\n");
  afterAll(() => rmSync(dist, { recursive: true, force: true }));

  test("no page enabled: nothing is written", () => {
    expect(
      routePages(
        dist,
        withEnabled(() => false),
      ),
    ).toEqual([]);
    expect(readdirSync(dist)).toEqual(["index.html"]);
  });

  test("an enabled page gets a copy of index.html", () => {
    expect(
      routePages(
        dist,
        withEnabled((r) => r.id === "explorer"),
      ),
    ).toEqual(["explorer/index.html"]);
    expect(readFileSync(join(dist, "explorer", "index.html"), "utf8")).toBe(
      readFileSync(join(dist, "index.html"), "utf8"),
    );
  });
});
