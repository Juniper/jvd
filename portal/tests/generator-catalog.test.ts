// The home page's Service Generator numbers come from the catalog. If the catalog changes, these
// tests fail instead of the page showing a stale number.
import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import GeneratorFan from "../src/components/GeneratorFan";
import templatesJson from "../src/data/generator/metro_as_a_service.templates.json";
import catalogJson from "../src/data/generator/metro_as_a_service.json";
import type { GenCatalog } from "../src/lib/generator";
import {
  GENERATOR_STEPS,
  MAAS_GENERATOR_FACTS,
  generatorCatalogFacts,
} from "../src/lib/generatorCatalog";

const catalog = catalogJson as unknown as GenCatalog;

describe("generatorCatalogFacts: Metro as a Service catalog", () => {
  const facts = generatorCatalogFacts(catalog);

  test("12 Layer 2 VPN services, counted once each across families", () => {
    expect(facts.services).toBe(12);
    expect(facts.services).toBe(facts.serviceLabels.length);
    expect([...facts.serviceLabels].sort()).toEqual(
      [
        "EVPN-VPWS",
        "L2VPN (Kompella)",
        "L2Circuit (hot-standby)",
        "L2Circuit (floating PW)",
        "BGP-VPLS",
        "BGP-VPLS (P2P)",
        "EVPN-ELAN (VLAN-based)",
        "EVPN-ELAN (VLAN-bundle)",
        "EVPN-ELAN (port-based)",
        "EVPN E-Tree (VLAN-based)",
        "EVPN-FXC (VLAN-aware)",
        "EVPN-FXC (VLAN-unaware)",
      ].sort(),
    );
  });

  test("every available family offers something to choose: deployments, or roles for PWHT", () => {
    expect(facts.families.map((f) => f.label)).toEqual(["E-Line", "E-LAN", "E-Tree", "PWHT"]);
    for (const f of facts.families) {
      const family = catalog.families.find((c) => c.label === f.label)!;
      if (!family.roleBased) expect(f.deployments.length).toBeGreaterThanOrEqual(1);
    }
    // PWHT is chosen by role (access node, headend), not by deployment, so it adds no service.
    const pwht = catalog.families.find((c) => c.id === "pwht")!;
    expect(pwht.roleBased).toBe(true);
    expect(pwht.roles?.length).toBeGreaterThanOrEqual(1);
    const pwhtFacts = facts.families.find((f) => f.label === "PWHT")!;
    expect(pwhtFacts.deployments).toEqual([]);
    expect(pwhtFacts.roles).toEqual(pwht.roles!.map((r) => r.label));
    expect(pwhtFacts.roles).toEqual(["Access node (ACX)", "Headend (MX ×2, anycast)"]);
    for (const f of facts.families.filter((f) => f.label !== "PWHT")) expect(f.roles).toEqual([]);
  });

  test("Junos and Junos EVO, 42 parameters, two tiers, the option axes", () => {
    expect([...facts.os].sort()).toEqual(["evo", "junos"]);
    expect(facts.parameters).toBe(42);
    expect(facts.tiers).toEqual(["Minimum", "With CoS"]);
    expect([...facts.options].sort()).toEqual(
      [
        "color-aware",
        "color-blind",
        "single-homed",
        "multihomed",
        "Single VLAN",
        "VLAN map (S-VLAN push/pop)",
      ].sort(),
    );
    expect(facts.optionGroups).toEqual({
      policing: ["color-blind", "color-aware"],
      homing: ["single-homed", "multihomed"],
      uniVlan: ["Single VLAN", "VLAN map (S-VLAN push/pop)"],
    });
    // The home page shows MAAS_GENERATOR_FACTS: it must be the facts of this catalog.
    expect(MAAS_GENERATOR_FACTS).toEqual(facts);
  });
});

test("every named term in the home page's step captions is a name the catalog uses", () => {
  const copy = GENERATOR_STEPS.map((s) => `${s.title} ${s.caption}`).join(" ");
  const family = (id: string) => catalog.families.find((f) => f.id === id)!;
  const profile = (familyId: string, muxId: string) =>
    family(familyId)
      .multiplexing.find((m) => m.id === muxId)!
      .label.split(" ")[0];
  const deployments = catalog.families.flatMap((f) => f.multiplexing.flatMap((m) => m.deployments));
  const osKeys = deployments.flatMap((d) => Object.keys(d.os));
  const osBlocks = deployments.flatMap((d) => Object.values(d.os));
  const filters = osBlocks.flatMap((b) => Object.keys(b!.filter));
  const homing = osBlocks.flatMap((b) => [
    ...Object.keys(b!.interface),
    ...Object.keys(b!.rootInterface ?? {}),
  ]);
  const uniModes = osBlocks.flatMap((b) => b!.uni?.modes.map((m) => m.label) ?? []);
  // [term in the captions, the catalog name it stands for, the catalog's names of that kind]
  const terms: [string, string, string[]][] = [
    ["E-Line", "E-Line", [family("e-line").label]],
    ["E-LAN", "E-LAN", [family("e-lan").label]],
    ["E-Tree", "E-Tree", [family("e-tree").label]],
    ["PWHT", "PWHT", [family("pwht").label]],
    ["EPL", "EPL", [profile("e-line", "epl")]],
    ["EVPL", "EVPL", [profile("e-line", "evpl")]],
    ["EP-LAN", "EP-LAN", [profile("e-lan", "ep-lan")]],
    ["EVP-LAN", "EVP-LAN", [profile("e-lan", "evp-lan")]],
    ["EVP-Tree", "EVP-Tree", [profile("e-tree", "evp-tree")]],
    ["Minimum", "Minimum", Object.values(catalog.tiers).map((t) => t.label)],
    ["With CoS", "With CoS", Object.values(catalog.tiers).map((t) => t.label)],
    ["color-aware", "color-aware", filters],
    ["color-blind", "color-blind", filters],
    ["single-", "single-homed", homing],
    ["multihomed", "multihomed", homing],
    ["ESI", "ESI_ID", Object.keys(catalog.varSpecs ?? {})],
    ["S-VLAN map", "VLAN map (S-VLAN push/pop)", uniModes],
    ["Junos", "junos", osKeys],
    ["EVO", "evo", osKeys],
    ["JVD", "JVD", (catalogJson as { note: string }).note.split(/\W+/)],
  ];
  for (const [term, name, names] of terms) {
    expect(copy).toContain(term);
    expect(names).toContain(name);
  }
  // Step 1: the families with profiles, their profiles in brackets, then the role-based families.
  const [, familyPart, profilePart, rolePart] =
    GENERATOR_STEPS[0].caption.match(/^(.+) \((.+)\) · (.+)$/) ?? [];
  const available = catalog.families.filter((f) => f.available);
  expect(familyPart.split(" · ")).toEqual(
    available.filter((f) => !f.roleBased).map((f) => f.label),
  );
  expect(profilePart.split(", ").sort()).toEqual(
    available.flatMap((f) => f.multiplexing.map((m) => m.label.split(" ")[0])).sort(),
  );
  expect(rolePart.split(" · ")).toEqual(available.filter((f) => f.roleBased).map((f) => f.label));
});

test("the service fan: family nodes link to the Generator; every option brick is a catalog option", () => {
  const html = renderToStaticMarkup(
    createElement(GeneratorFan, { facts: MAAS_GENERATOR_FACTS, href: "/jvd/portal/generator/" }),
  );
  // The four family nodes are links to the Generator, named after their family.
  const links = [...html.matchAll(/<a [^>]*>/g)].map((m) => m[0]);
  expect(links.map((a) => a.match(/aria-label="([^"]*)"/)?.[1])).toEqual(
    ["E-Line", "E-LAN", "E-Tree", "PWHT"].map((f) => `Open the Service Generator – ${f}`),
  );
  for (const a of links) expect(a).toContain('href="/jvd/portal/generator/"');

  // Each brick (rendered for wide and small screens alike) lists exactly the catalog's options.
  const bricks = new Map<string, string[]>();
  for (const m of html.matchAll(/<ul aria-label="([^"]+)"[^>]*>(.*?)<\/ul>/g))
    if (!/: \d/.test(m[1]))
      bricks.set(
        m[1],
        [...m[2].matchAll(/<li[^>]*>(.*?)<\/li>/g)].map((c) => c[1]),
      );
  const routeColors = Object.entries(catalog.routePolicySnips ?? {})
    .filter(([os]) => !os.startsWith("_"))
    .flatMap(([, byColor]) => Object.keys(byColor ?? {}));
  const pwhtColors = Object.keys(catalog.families.find((f) => f.id === "pwht")!.colorComms ?? {});
  const filters = catalog.families.flatMap((f) =>
    f.multiplexing.flatMap((m) =>
      m.deployments.flatMap((d) => Object.values(d.os).flatMap((b) => Object.keys(b!.filter))),
    ),
  );
  const generatorUi = readFileSync(
    new URL("../src/components/ConfigGenerator.tsx", import.meta.url),
    "utf8",
  );
  const facts = MAAS_GENERATOR_FACTS;
  // [shown, the catalog key or label it stands for, the catalog's names of that kind]
  const expected: [string, [string, string, string[]][]][] = [
    [
      "Tier",
      [
        ["Minimum", "Minimum", facts.tiers],
        ["With CoS", "With CoS", facts.tiers],
      ],
    ],
    [
      "UNI policing",
      [
        ["Color-agnostic", "color-blind", filters],
        ["Color-aware", "color-aware", filters],
      ],
    ],
    [
      "Transport color",
      [
        ["Gold", "gold", [...routeColors, ...pwhtColors]],
        ["Bronze", "bronze", [...routeColors, ...pwhtColors]],
      ],
    ],
    [
      "Homing",
      [
        ["Single-homed", "single-homed", facts.optionGroups.homing],
        ["Multihomed (all-active ESI)", "multihomed", facts.optionGroups.homing],
      ],
    ],
    [
      "UNI VLAN",
      [
        ["Single VLAN", "Single VLAN", facts.optionGroups.uniVlan],
        ["S-VLAN map", "VLAN map (S-VLAN push/pop)", facts.optionGroups.uniVlan],
      ],
    ],
  ];
  expect([...bricks.keys()]).toEqual(expected.map(([label]) => label));
  for (const [label, chips] of expected) {
    expect(bricks.get(label)).toEqual(chips.map(([shown]) => shown));
    for (const [, name, names] of chips) expect(names).toContain(name);
    // Nothing the catalog offers is left out.
    expect(new Set(chips.flatMap(([, , names]) => names))).toEqual(
      new Set(chips.map(([, name]) => name)),
    );
  }
  // The qualifiers: "all-active ESI" is the Generator's own name for multihomed; TrTCM is the
  // policer every UNI filter uses; the With CoS note is what its CoS binding applies.
  expect(generatorUi).toContain('multihomed: "Multihomed (all-active ESI)"');
  const templates = (templatesJson as { templates: Record<string, { body: string }> }).templates;
  const filterIds = [
    ...new Set(
      catalog.families.flatMap((f) =>
        f.multiplexing.flatMap((m) =>
          m.deployments.flatMap((d) =>
            Object.values(d.os).flatMap((b) => Object.values(b!.filter)),
          ),
        ),
      ),
    ),
  ];
  for (const id of filterIds)
    expect(templates[id.replace("template:", "")].body).toMatch(
      /three-color-policer[\s\S]*two-rate/,
    );
  expect(html).toContain("(TrTCM)");
  const cos = Object.values(catalog.cosSnips)
    .flat()
    .map((id) => id.replace("template:", ""));
  expect(cos.some((id) => id.endsWith("/cos/classifiers"))).toBe(true);
  expect(cos.some((id) => id.endsWith("/cos/rewrite-rules"))).toBe(true);
  const binding = cos.filter((id) => id.endsWith("/cos/cos-binding-ieee8021p"));
  expect(binding.length).toBeGreaterThan(0);
  for (const id of binding)
    expect(templates[id].body).toMatch(
      /classifiers[\s\S]*ieee-802\.1[\s\S]*rewrite-rules[\s\S]*ieee-802\.1/,
    );
  expect(html).toContain("With CoS: 802.1p BA classifiers + rewrite");
});

test("generatorCatalogFacts: role multiplexing, unavailable entries and notes", () => {
  const osBlock = {
    service: [],
    interface: { "single-homed": "x" },
    interfaceExtras: [],
    filter: {},
  };
  const deployment = (label: string, available?: boolean) => ({
    id: label,
    label,
    description: "",
    ...(available === undefined ? {} : { available }),
    os: { junos: osBlock },
  });
  const mux = (...deployments: ReturnType<typeof deployment>[]) => ({
    id: "m",
    label: "m",
    description: "",
    deployments,
  });
  const facts = generatorCatalogFacts({
    tiers: { t: { label: "T", description: "" } },
    varSpecs: { _note: "n", A: {}, B: {} },
    families: [
      {
        label: "One",
        tagline: "",
        available: true,
        multiplexing: [mux(deployment("S1"), deployment("S2", false))],
      },
      { label: "Two", tagline: "", available: true, multiplexing: [mux(deployment("S1"))] },
      {
        label: "Roles",
        tagline: "",
        available: true,
        multiplexing: [],
        roles: [{ id: "r", label: "r", multiplexing: [mux(deployment("S3"))] }],
      },
      { label: "Off", tagline: "", available: false, multiplexing: [mux(deployment("S4"))] },
    ],
  } as unknown as GenCatalog);
  expect(facts.serviceLabels).toEqual(["S1", "S3"]);
  expect(facts.families.map((f) => [f.label, f.deployments, f.roles])).toEqual([
    ["One", ["S1"], []],
    ["Two", ["S1"], []],
    ["Roles", ["S3"], ["r"]],
  ]);
  expect(facts.parameters).toBe(2);
  expect(facts.options).toEqual(["single-homed"]);
});
