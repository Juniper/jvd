// Headline facts about a Service Generator catalog (counts and names for the home page),
// derived from the catalog itself so the page can't drift from what the Generator offers.
import type { GenCatalog, GenMux, GenOsBlock } from "@/lib/generator";
import maasCatalog from "@/data/generator/metro_as_a_service.json";

export type GeneratorCatalogFacts = {
  /** Distinct deployment (service) labels across the available families. */
  services: number;
  serviceLabels: string[];
  /** Available families: their deployments, and for role-based families (PWHT) their roles. */
  families: { label: string; tagline: string; deployments: string[]; roles: string[] }[];
  /** OS keys the deployments render for, e.g. "junos", "evo". */
  os: string[];
  /** Validated input parameters (varSpecs entries; "_"-prefixed keys are notes). */
  parameters: number;
  tiers: string[];
  /** Option axes present in the catalog: policer colors, homing, UNI VLAN modes. */
  options: string[];
  /** The same options by axis. */
  optionGroups: { policing: string[]; homing: string[]; uniVlan: string[] };
};

// Role-based families (PWHT) list their endpoints as roles; a role may carry its own multiplexing.
type RoleMux = { multiplexing?: GenMux[] };

const addUnique = (list: string[], value: string) => {
  if (!list.includes(value)) list.push(value);
};

// Homing choices of an OS block. E-Tree keys its access-circuit interfaces by role (root, leaf)
// and homes the root through rootInterface, as the Generator does.
const homingKeys = (osb: GenOsBlock, etree: boolean): string[] => {
  if (etree) return Object.keys(osb.rootInterface ?? {});
  const maps = osb.uni?.modes.length ? osb.uni.modes.map((m) => m.interface) : [osb.interface];
  return maps.flatMap((m) => Object.keys(m));
};

export function generatorCatalogFacts(catalog: GenCatalog): GeneratorCatalogFacts {
  const serviceLabels: string[] = [];
  const os: string[] = [];
  const colors: string[] = [];
  const homing: string[] = [];
  const uniModes: string[] = [];
  const families = catalog.families
    .filter((f) => f.available)
    .map((f) => {
      const roleMuxes = (f.roles ?? []).flatMap((r) => (r as RoleMux).multiplexing ?? []);
      const muxes = [...(f.multiplexing ?? []), ...roleMuxes];
      const deployments: string[] = [];
      for (const d of muxes.flatMap((m) => m.deployments ?? [])) {
        if (d.available === false) continue;
        addUnique(deployments, d.label);
        addUnique(serviceLabels, d.label);
        for (const [key, osb] of Object.entries(d.os)) {
          if (!osb) continue;
          addUnique(os, key);
          Object.keys(osb.filter ?? {}).forEach((k) => addUnique(colors, k));
          homingKeys(osb, !!d.etree).forEach((k) => addUnique(homing, k));
          osb.uni?.modes.forEach((m) => addUnique(uniModes, m.label));
        }
      }
      const roles = (f.roles ?? []).map((r) => r.label);
      return { label: f.label, tagline: f.tagline, deployments, roles };
    });
  return {
    services: serviceLabels.length,
    serviceLabels,
    families,
    os,
    // Deliberately every varSpecs entry: the 42 include 2 derived variables and 6 no template uses.
    parameters: Object.keys(catalog.varSpecs ?? {}).filter((k) => !k.startsWith("_")).length,
    tiers: Object.values(catalog.tiers).map((t) => t.label),
    options: [...colors, ...homing, ...uniModes],
    optionGroups: { policing: colors, homing, uniVlan: uniModes },
  };
}

/** The home page's three steps. Every named term in them (families, profiles, tiers, options, OS)
 *  is a name the catalog uses; tests/generator-catalog.test.ts checks each one. */
export const GENERATOR_STEPS = [
  {
    title: "Choose a service",
    caption: "E-Line · E-LAN · E-Tree (EPL, EVPL, EP-LAN, EVP-LAN, EVP-Tree) · PWHT",
  },
  {
    title: "Enter your parameters",
    caption:
      "Minimum or With CoS · color-aware or color-blind policing · single- or multihomed (ESI) · S-VLAN map",
  },
  {
    title: "Download Junos or EVO config",
    caption: "Rendered from the JVD library, ready to paste",
  },
];

/** The Metro as a Service catalog the Service Generator ships with (read-only). */
export const MAAS_GENERATOR_FACTS = generatorCatalogFacts(maasCatalog as unknown as GenCatalog);
