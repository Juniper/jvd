// Links written for the single-page portal keep working when its sections move to their own
// pages (routes.json). LINKS lists every distinct legacy link shape in the repository and the page
// it belongs on; the inventory test fails when a new shape appears that LINKS does not cover.
import { afterAll, describe, expect, test } from "bun:test";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import {
  ROUTES,
  hashSection,
  isBounce,
  legacyTarget,
  linkTarget,
  pageAt,
  retiredViewHash,
  sectionHref,
  type PortalRoute,
} from "../src/lib/legacyRedirect";
import { STUB, pageHtml, routePages } from "../scripts/route-pages.mjs";
import { hitHref } from "../src/lib/search";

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
  { link: "#snips?view=snips&q=EVPN", page: "explorer" },
  // The retired Technology view, bare (rewritten to the Snips view on arrival)
  { link: "#snips?mode=tech", page: "explorer" },
  { link: "#snips?mode=usecase&q=Data%20Center", page: "explorer" },
  { link: "#snips?mode=usecase&view=snips&q=Data%20Center", page: "explorer" },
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

// The Technology view is retired: its links open the Snips view with their other parameters.
describe("retired Technology view links", () => {
  const explorerOn = withEnabled((r) => r.id === "explorer");
  const allOff = withEnabled(() => false);
  const cases: [string, string][] = [
    ["#snips?mode=tech&q=EVPN", "#snips?view=snips&q=EVPN"],
    ["#snips?mode=tech", "#snips?view=snips"],
    [
      "#snips?mode=tech&q=bgp&os=junos&jvd=srv6_core_edge&id=a%2Fb&role=x%3Ay&device=d",
      "#snips?view=snips&q=bgp&os=junos&jvd=srv6_core_edge&id=a%2Fb&role=x%3Ay&device=d",
    ],
    ["#snips%3Fmode%3Dtech%26q%3Dbgp%26os%3Devo", "#snips?view=snips&q=bgp&os=evo"],
    ["#snips?q=Chassis&mode=tech", "#snips?view=snips&q=Chassis"],
    ["#snips?mode=tech&view=roles&q=x", "#snips?view=roles&q=x"],
  ];
  for (const [link, hash] of cases) {
    test(`${link} → ${hash}`, () => {
      expect(retiredViewHash(link)).toBe(hash);
      // From home: one redirect to the explorer page, already rewritten.
      expect(linkTarget({ pathname: BASE, search: "", hash: link }, BASE, explorerOn)).toEqual({
        url: `${BASE}explorer/${hash}`,
        inPlace: false,
      });
      // On the explorer page, or on home while the explorer page is off: rewritten in place.
      const onPage = { pathname: `${BASE}explorer/`, search: "", hash: link };
      expect(linkTarget(onPage, BASE, explorerOn)).toEqual({
        url: `${BASE}explorer/${hash}`,
        inPlace: true,
      });
      expect(linkTarget({ pathname: BASE, search: "", hash: link }, BASE, allOff)).toEqual({
        url: `${BASE}${hash}`,
        inPlace: true,
      });
    });
  }
  test("a page query travels with the rewritten link", () => {
    const loc = locationOf(
      "https://juniper.github.io/jvd/portal/?utm_source=x#snips?mode=tech&q=EVPN",
    );
    expect(linkTarget(loc, BASE, explorerOn)?.url).toBe(
      `${BASE}explorer/?utm_source=x#snips?view=snips&q=EVPN`,
    );
  });
  test("the search palette links Technology and Use Case hits to the Snips view", () => {
    const hit = (kind: "tech" | "usecase", refId: string) =>
      hitHref({ key: refId, kind, refId, title: refId, subtitle: "", score: 1 });
    expect(hit("tech", "Chassis")).toBe("#snips?view=snips&q=Chassis");
    expect(hit("usecase", "Cloud Metro")).toBe("#snips?mode=usecase&view=snips&q=Cloud%20Metro");
    expect(retiredViewHash(hit("tech", "Chassis"))).toBeNull();
  });
  test("other hashes are not rewritten", () => {
    for (const h of [
      "#snips?mode=usecase&q=x",
      "#snips?q=mode=tech",
      "#generator?mode=tech",
      "#snips",
    ])
      expect(retiredViewHash(h)).toBeNull();
  });
  test("every other inventoried link goes exactly where legacyTarget sends it", () => {
    const configs = [allOff, explorerOn, withEnabled(() => true), ROUTES];
    for (const { link } of LINKS.filter((l) => !l.link.includes("mode=tech")))
      for (const routes of configs)
        for (const loc of [
          locationOf(link),
          { ...locationOf(link), pathname: `${BASE}explorer/` },
        ]) {
          const page = legacyTarget(loc, BASE, routes);
          expect(linkTarget(loc, BASE, routes)).toEqual(
            page ? { url: page, inPlace: false } : null,
          );
        }
  });
});

const HOME_SECTION: Record<string, Page> = {
  snips: "explorer",
  generator: "generator",
  byoai: "design",
  catalog: "catalog",
};

describe("pages", () => {
  const explorerOnly = withEnabled((r) => r.id === "explorer");
  test("pageAt: home, an enabled page, anything else", () => {
    for (const p of ["/jvd/portal/", "/jvd/portal", "/jvd/portal/index.html"])
      expect(pageAt(p, BASE, explorerOnly)).toBe("home");
    for (const p of [
      "/jvd/portal/explorer/",
      "/jvd/portal/explorer",
      "/jvd/portal/explorer/index.html",
    ])
      expect(pageAt(p, BASE, explorerOnly)).toBe("explorer");
    for (const p of [
      "/jvd/portal/generator/",
      "/jvd/portal/byoai/x/y.md",
      "/jvd/portal/og-image.png",
      "/",
    ])
      expect(pageAt(p, BASE, explorerOnly)).toBeNull();
    expect(
      pageAt(
        "/jvd/portal/explorer/",
        BASE,
        withEnabled(() => false),
      ),
    ).toBeNull();
  });

  test("sectionHref: a hash on the same page, the owning page's address otherwise", () => {
    expect(sectionHref("snips", "?jvd=x", "home", BASE, explorerOnly)).toBe(
      "/jvd/portal/explorer/#snips?jvd=x",
    );
    expect(sectionHref("snips", "?jvd=x", "explorer", BASE, explorerOnly)).toBe("#snips?jvd=x");
    expect(sectionHref("catalog", "", "home", BASE, explorerOnly)).toBe("#catalog");
    expect(sectionHref("generator", "?jvd=y", "explorer", BASE, explorerOnly)).toBe(
      "/jvd/portal/#generator?jvd=y",
    );
    expect(sectionHref("home", "", "explorer", BASE, explorerOnly)).toBe("/jvd/portal/#home");
    expect(
      sectionHref(
        "snips",
        "",
        "home",
        BASE,
        withEnabled(() => false),
      ),
    ).toBe("#snips");
    expect(
      sectionHref(
        "byoai",
        "?jvd=z",
        "explorer",
        BASE,
        withEnabled(() => true),
      ),
    ).toBe("/jvd/portal/design/#byoai?jvd=z");
    expect(sectionHref("snips", "", "home", BASE, explorerOnly)).toBe("/jvd/portal/explorer/");
    expect(sectionHref("snips", "?view=roles", "home", BASE, explorerOnly)).toBe(
      "/jvd/portal/explorer/#snips?view=roles",
    );
  });

  test("the Generator page (routes.json as committed): links reach it with their query and hash", () => {
    for (const p of [
      "/jvd/portal/generator/",
      "/jvd/portal/generator",
      "/jvd/portal/generator/index.html",
    ])
      expect(pageAt(p, BASE, ROUTES)).toBe("generator");
    expect(sectionHref("generator", "", "home", BASE, ROUTES)).toBe("/jvd/portal/generator/");
    expect(sectionHref("generator", "?jvd=y", "home", BASE, ROUTES)).toBe(
      "/jvd/portal/generator/#generator?jvd=y",
    );
    expect(sectionHref("generator", "?jvd=y", "generator", BASE, ROUTES)).toBe("#generator?jvd=y");
    expect(sectionHref("generator", "", "explorer", BASE, ROUTES)).toBe("/jvd/portal/generator/");
    expect(sectionHref("snips", "?jvd=x", "generator", BASE, ROUTES)).toBe(
      "/jvd/portal/explorer/#snips?jvd=x",
    );
    expect(sectionHref("catalog", "", "generator", BASE, ROUTES)).toBe("/jvd/portal/#catalog");
    // From home: a generator link goes to the page with its query and hash as written.
    expect(
      legacyTarget(
        { pathname: BASE, search: "?x=y", hash: "#generator?jvd=metro_as_a_service" },
        BASE,
        ROUTES,
      ),
    ).toBe("/jvd/portal/generator/?x=y#generator?jvd=metro_as_a_service");
    // On the generator page: its own hash stays; another home section goes back to home.
    const onPage = { pathname: `${BASE}generator/`, search: "" };
    expect(legacyTarget({ ...onPage, hash: "#generator?jvd=x" }, BASE, ROUTES)).toBeNull();
    expect(legacyTarget({ ...onPage, hash: "#catalog" }, BASE, ROUTES)).toBe(
      "/jvd/portal/#catalog",
    );
    expect(legacyTarget({ ...onPage, hash: "#snips?jvd=x" }, BASE, ROUTES)).toBe(
      "/jvd/portal/explorer/#snips?jvd=x",
    );
  });

  test("isBounce: only a referrer on the target's own page", () => {
    const here = "https://juniper.github.io/jvd/portal/#snips?jvd=x";
    const target = "/jvd/portal/explorer/#snips?jvd=x";
    expect(isBounce("https://juniper.github.io/jvd/portal/explorer/", target, here)).toBe(true);
    expect(isBounce("https://juniper.github.io/jvd/portal/explorer/#snips", target, here)).toBe(
      true,
    );
    expect(isBounce("https://github.com/Juniper/jvd/blob/main/README.md", target, here)).toBe(
      false,
    );
    expect(isBounce("https://juniper.github.io/jvd/portal/", target, here)).toBe(false);
    expect(isBounce("", target, here)).toBe(false);
    expect(isBounce("not a url", target, here)).toBe(false);
  });

  // Links followed on the Config Explorer page: its own section stays, every other section goes
  // to the page that shows it (or home), with the hash verbatim.
  for (const { link } of LINKS.filter((c) => !ABSOLUTE.test(c.link))) {
    test(`on /explorer/: ${link || "(no hash)"}`, () => {
      const section = hashSection(link);
      for (const routes of [explorerOnly, withEnabled(() => true)]) {
        const loc = { pathname: `${BASE}explorer/`, search: "?utm=x", hash: link };
        const owner = HOME_SECTION[section];
        const ownerOn = owner && routes.find((r) => r.id === owner)?.enabled;
        const want =
          !section || section === "snips"
            ? null
            : `${BASE}${ownerOn ? PAGE_PATH[owner] : ""}?utm=x${link}`;
        expect(legacyTarget(loc, BASE, routes)).toBe(want);
      }
    });
  }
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
  const index = [
    "<!doctype html><head><title>JVD Portal — Juniper Validated Designs</title>",
    '<link rel="canonical" href="https://juniper.github.io/jvd/portal/" />',
    '<meta property="og:title" content="JVD Portal — Juniper Validated Designs" />',
    '<meta property="og:url" content="https://juniper.github.io/jvd/portal/" />',
    '<meta name="twitter:title" content="JVD Portal — Juniper Validated Designs" />',
    "</head>",
    "",
  ].join("\n");
  writeFileSync(join(dist, "index.html"), index);
  const page = (id: string) => readFileSync(join(dist, id, "index.html"), "utf8");
  afterAll(() => rmSync(dist, { recursive: true, force: true }));

  test("a disabled page gets the redirect stub", () => {
    routePages(
      dist,
      withEnabled(() => false),
    );
    for (const r of ROUTES) expect(page(r.path)).toBe(STUB);
    expect(STUB).toContain("location.replace(");
    expect(STUB).toContain('fetch(home, { cache: "reload" })');
    expect(STUB).toContain('<meta http-equiv="refresh" content="0; url=../" />');
  });

  test("an enabled page gets index.html with its own title and address", () => {
    const routes = withEnabled((r) => r.id === "explorer");
    routePages(dist, routes);
    const html = page("explorer/");
    expect(html).toBe(pageHtml(index, routes[0]));
    expect(html).toContain("<title>Config Explorer · JVD Portal</title>");
    expect(html).toContain(
      '<link rel="canonical" href="https://juniper.github.io/jvd/portal/explorer/" />',
    );
    expect(html).toContain(
      '<meta property="og:url" content="https://juniper.github.io/jvd/portal/explorer/" />',
    );
    expect(html).toContain('<meta property="og:title" content="Config Explorer · JVD Portal" />');
    expect(html).toContain('<meta name="twitter:title" content="Config Explorer · JVD Portal" />');
    for (const r of ROUTES.filter((r) => r.id !== "explorer")) expect(page(r.path)).toBe(STUB);
  });

  test("routes.json as committed: Explorer and Generator pages, stubs for the rest", () => {
    routePages(dist, ROUTES);
    expect(ROUTES.filter((r) => r.enabled).map((r) => r.id)).toEqual(["explorer", "generator"]);
    const generator = ROUTES.find((r) => r.id === "generator")!;
    expect(page("generator/")).toBe(pageHtml(index, generator));
    expect(page("generator/")).toContain("<title>Service Generator · JVD Portal</title>");
    expect(page("generator/")).toContain(
      '<link rel="canonical" href="https://juniper.github.io/jvd/portal/generator/" />',
    );
    expect(page("explorer/")).toContain("<title>Config Explorer · JVD Portal</title>");
    for (const r of ROUTES.filter((r) => !r.enabled)) expect(page(r.path)).toBe(STUB);
  });

  test("turning a page off again replaces it with the stub (rollback)", () => {
    routePages(
      dist,
      withEnabled((r) => r.id === "explorer"),
    );
    expect(page("explorer/")).not.toBe(STUB);
    routePages(
      dist,
      withEnabled(() => false),
    );
    expect(page("explorer/")).toBe(STUB);
  });
});
