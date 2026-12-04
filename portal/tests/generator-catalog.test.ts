// The home page's Service Generator numbers come from the catalog. If the catalog changes, these
// tests fail instead of the page showing a stale number.
import { describe, expect, test } from "bun:test";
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
    expect(facts.families.find((f) => f.label === "PWHT")!.deployments).toEqual([]);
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
  expect(facts.families.map((f) => [f.label, f.deployments])).toEqual([
    ["One", ["S1"]],
    ["Two", ["S1"]],
    ["Roles", ["S3"]],
  ]);
  expect(facts.parameters).toBe(2);
  expect(facts.options).toEqual(["single-homed"]);
});
