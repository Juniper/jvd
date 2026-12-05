/**
 * Type definitions and small helpers for the Snip Library section.
 * Mirrors the catalog shape produced by the build tooling (generate-snips).
 */

import { useSyncExternalStore } from "react";
import bundle from "@/data/snips.json";

/** Dependency contract version the catalog projection is generated from; records on any other version carry no usable dependency projection. */
export const DEPENDENCY_CONTRACT_VERSION = 3;

export type SnipOs = "Junos" | "Junos EVO";
export type SnipOsKey = "junos" | "evo";

export type SnipPairRef = { raw: string; id: string | null; note?: string | null };
export type SnipVariable = { name: string; example: string };
export type SnipOccurrenceRequirement = {
  id: string;
  kind: string;
  scope: 'object' | 'whole' | 'required-object-union';
  selection: 'each-reference' | 'all-related' | 'source-witness';
  presence: 'required' | 'conditional';
  slots: string[];
  providers: string[];
  when?: 'source-reference-or-related-context-present';
  fulfills?: string;
  preferObject?: true;
};

export type SnipRecord = {
  id: string;
  jvd: string;
  jvdLabel: string;
  area: string | null;
  os: SnipOs;
  osKey: SnipOsKey;
  category: string;
  name: string;
  path: string;
  /** Cross-OS sibling snip id (same jvd+category+name, other OS) — navigation only, not a body-identity claim. */
  otherOsFormId: string | null;
  topic: string;
  seenOn: { junos: string[]; evo: string[] };
  count?: { byDevice: Record<string, number>; total: number };
  peersWith?:
    | { state: "groups"; groups: { left: string[]; right: string[] }[] }
    | { state: "none" | "not-applicable" };
  highlights: string[];
  pairWith: SnipPairRef[];
  /** Governing dependency contract version of the JVD's approved declaration; occurrenceRequires is its public projection. */
  dependencyContractVersion?: typeof DEPENDENCY_CONTRACT_VERSION;
  occurrenceRequires?: SnipOccurrenceRequirement[];
  sourceText?: string;
  relationships?: { schemaVersion: 2; disposition: 'held-stronger-semantics' | 'supported-configured-semantics'; population: number; types: Record<string, number>; held: string[] };
  variantRequires?: { group: string; families: string[] }[];
  variantGroup?: { name: string; provides: string[] };
  variables: SnipVariable[];
  jvdServiceMapping: string[];
  body: string;
  bodyHtml: string;
  bytes: number;
  lineCount: number;
  techFamily: string;
  subfamily: string;
  usecases: string[];
  parseWarnings: string[];
};

export type SnipJvdSummary = {
  id: string;
  label: string;
  area: string | null;
  repoPath: string | null;
  counts: { junos: number; evo: number; total: number };
};

/** Generated per-JVD role projection: labels and summaries from the datasheet, members from the config inventory. */
export type JvdRoleDevice = { device: string; host: string; platform: string; os: SnipOsKey };
export type JvdRole = { key: string; label: string; summary: string; devices: JvdRoleDevice[] };
export type JvdRoles = { jvd: string; source: string; roles: JvdRole[] };

export type SnipBundle = {
  generatedAt: string;
  counts: { total: number; junos: number; evo: number; jvds: number };
  categories: string[];
  techFamilies: string[];
  usecases: string[];
  jvds: SnipJvdSummary[];
  snips: SnipRecord[];
  variableGlossaries: { jvd: string; markdown: string }[];
  byoaiJvds: {
    jvd: string;
    promptPath: string;
    /** Pages-mirrored URL (preferred — CDN-cached, low-latency). */
    promptUrl: string;
    /** raw.githubusercontent.com URL (source-of-truth fallback). */
    rawUrl?: string;
    /** Pages URL of the synthesized VS Code ask-mode .prompt.md. */
    vscodePromptUrl?: string | null;
    /** Slash-command name for the VS Code prompt (e.g. "jvd-dci-ipodwdm"). */
    vscodePromptName?: string | null;
  }[];
  jvdRoles: JvdRoles[];
  parseWarnings: { file: string; warning: string }[];
};

export const snipBundle = bundle as unknown as SnipBundle;

// ---- Loading the snippet records -------------------------------------------------------------
// The Vite build serves this module without the records and with `dataUrl`, where loadSnips()
// fetches them (vite-snips-split.ts). Under bun test the records are bundled: nothing to load.

export type SnipsState = "loading" | "ready" | "error";

/** The snippet records could not be fetched, or arrived incomplete. */
export class SnipsLoadError extends Error {
  constructor(
    message: string,
    readonly url: string,
    readonly status?: number,
  ) {
    super(message);
    this.name = "SnipsLoadError";
  }
}

type SnipsResponse = { ok: boolean; status: number; json(): Promise<unknown> };
type SnipsFetch = (url: string) => Promise<SnipsResponse>;

const BUNDLED_DATA_URL = (bundle as { dataUrl?: string }).dataUrl;
let dataUrl = BUNDLED_DATA_URL;
let fetchSnips: SnipsFetch = (url) => fetch(url);
let snipsState: SnipsState = dataUrl ? "loading" : "ready";
let snipsErr: SnipsLoadError | null = null;
let pending: Promise<void> | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

/** Fetch the snippet records once; later and concurrent calls share the same request. A failed load rejects and can be retried. */
export function loadSnips(): Promise<void> {
  if (snipsState === "ready") return Promise.resolve();
  if (pending) return pending;
  const url = dataUrl!;
  if (snipsState === "error") {
    snipsState = "loading";
    snipsErr = null;
    notify();
  }
  pending = fetchSnips(url)
    .then(async (res) => {
      if (!res.ok)
        throw new SnipsLoadError(
          `The snippet library could not be loaded (HTTP ${res.status}).`,
          url,
          res.status,
        );
      const data = (await res.json()) as { snips?: unknown } | null;
      const records = data?.snips;
      if (!Array.isArray(records) || records.length !== snipBundle.counts.total)
        throw new SnipsLoadError(
          `The snippet library arrived incomplete (${Array.isArray(records) ? records.length : 0} of ${snipBundle.counts.total} snippets).`,
          url,
        );
      snipBundle.snips = records as SnipRecord[];
      snipsState = "ready";
      notify();
    })
    .catch((e: unknown) => {
      snipsErr =
        e instanceof SnipsLoadError
          ? e
          : new SnipsLoadError(
              `The snippet library could not be loaded (${e instanceof Error ? e.message : String(e)}).`,
              url,
            );
      snipsState = "error";
      pending = null;
      notify();
      throw snipsErr;
    });
  return pending;
}

export function snipsLoaded(): boolean {
  return snipsState === "ready";
}

export function snipsError(): SnipsLoadError | null {
  return snipsErr;
}

const subscribeSnips = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

/** Re-renders the caller when the snippet records arrive or fail to. */
export function useSnipsReady(): SnipsState {
  return useSyncExternalStore(
    subscribeSnips,
    () => snipsState,
    () => snipsState,
  );
}

/** Test seam: put the library back in its not-yet-loaded state, fetched from `url` with `fetcher`. */
export function resetSnipsForTest(url: string, fetcher: SnipsFetch): void {
  snipBundle.snips = [];
  dataUrl = url;
  fetchSnips = fetcher;
  snipsState = "loading";
  snipsErr = null;
  pending = null;
  notify();
}

// In development, reading the records before they load is a bug: the reader must wait for
// loadSnips() or useSnipsReady(). Production keeps a plain array.
if (import.meta.env?.DEV && BUNDLED_DATA_URL) {
  let records = snipBundle.snips;
  Object.defineProperty(snipBundle, "snips", {
    get() {
      if (snipsState !== "ready")
        console.error(
          "snipBundle.snips was read before the snippet library loaded; wait for loadSnips() or useSnipsReady().",
        );
      return records;
    },
    set(value: SnipRecord[]) {
      records = value;
    },
    enumerable: true,
    configurable: true,
  });
}

export const REPO_BLOB_BASE = "https://github.com/Juniper/jvd/blob/main/";

export function serviceAttachmentAlternatives(consumer: SnipRecord, records: Map<string, SnipRecord>) {
  const forms = ['ri-evpn-vpws', 'ri-evpn-vpws-export', 'ri-evpn-port-based', 'ri-evpn-elan-vlan-bundle-2-uni', 'ri-evpn-elan-vlan-bundle-2-uni-export', 'ri-bgp-vpls-vlan'];
  if (consumer.jvd !== 'metro_ethernet_business_services' || consumer.category !== 'routing-instances' || !forms.includes(consumer.name)) return null;
  return occurrenceAlternatives(consumer, records, 'logical-interface');
}

export function interfaceParentAlternatives(consumer: SnipRecord, records: Map<string, SnipRecord>) {
  if (consumer.jvd !== 'metro_ethernet_business_services' || consumer.category !== 'interfaces') return null;
  return occurrenceAlternatives(consumer, records, 'interface-parent');
}

export function interfaceMemberAlternatives(consumer: SnipRecord, records: Map<string, SnipRecord>) {
  if (consumer.jvd !== 'metro_ethernet_business_services' || consumer.category !== 'interfaces') return null;
  return occurrenceAlternatives(consumer, records, 'lag-member');
}

function occurrenceAlternatives(consumer: SnipRecord, records: Map<string, SnipRecord>, kind: 'logical-interface' | 'interface-parent' | 'lag-member') {
  if (consumer.dependencyContractVersion !== DEPENDENCY_CONTRACT_VERSION) return null;
  const binding = consumer.occurrenceRequires?.find(row => row.kind === kind);
  if (!binding) return null;
  return dependencyAlternatives(consumer, binding, records);
}

export function dependencyAlternatives(consumer: SnipRecord, binding: SnipOccurrenceRequirement, records: Map<string, SnipRecord>) {
  if (consumer.dependencyContractVersion !== DEPENDENCY_CONTRACT_VERSION) return [];
  return binding.providers.flatMap(relativePath => {
    const candidate = records.get(`${consumer.jvd}/${relativePath.replace(/\.conf$/, '')}`);
    if (!candidate || candidate.osKey !== consumer.osKey || candidate.jvd !== consumer.jvd) return [];
    const devices = candidate.seenOn[consumer.osKey].filter(device => consumer.seenOn[consumer.osKey].includes(device));
    return devices.length ? [{ snip: candidate, devices }] : [];
  });
}

export function variantAlternatives(
  consumer: SnipRecord,
  requirement: { group: string; families: string[] },
  records: Iterable<SnipRecord>,
): { snip: SnipRecord; devices: string[] }[] {
  return Array.from(records)
    .filter((candidate) =>
      candidate.jvd === consumer.jvd &&
      candidate.osKey === consumer.osKey &&
      candidate.variantGroup?.name === requirement.group &&
      requirement.families.every((family) => candidate.variantGroup?.provides.includes(family)),
    )
    .map((candidate) => ({
      snip: candidate,
      devices: candidate.seenOn[consumer.osKey].filter((device) => consumer.seenOn[consumer.osKey].includes(device)),
    }))
    .filter((candidate) => candidate.devices.length > 0)
    .sort((first, second) => first.snip.id.localeCompare(second.snip.id));
}

/** Title-case a slug-like string ("apply-groups" → "Apply Groups"). */
export function titleize(s: string): string {
  return s
    .split(/[-_]+/)
    .map((p) => (p ? p[0].toUpperCase() + p.slice(1) : ""))
    .join(" ");
}

/** Lowercased substring search across topic + name + highlights + variables + body. */
export function matchesQuery(s: SnipRecord, q: string): boolean {
  if (!q) return true;
  const needle = q.toLowerCase();
  if (s.topic.toLowerCase().includes(needle)) return true;
  if (s.name.toLowerCase().includes(needle)) return true;
  if (s.subfamily.toLowerCase().includes(needle)) return true;
  if (s.category.toLowerCase().includes(needle)) return true;
  if (s.techFamily.toLowerCase().includes(needle)) return true;
  if (s.usecases.some((u) => u.toLowerCase().includes(needle))) return true;
  if (s.highlights.some((h) => h.toLowerCase().includes(needle))) return true;
  if (s.variables.some((v) => v.name.toLowerCase().includes(needle))) return true;
  if (s.body.toLowerCase().includes(needle)) return true;
  return false;
}

export type BrowseMode = "jvd" | "usecase";

export const BROWSE_MODES: { id: BrowseMode; label: string }[] = [
  { id: "jvd", label: "JVDs" },
  { id: "usecase", label: "Use Cases" },
];

// Browser history entries written by the Config Explorer carry this state, so a hashchange onto
// one of them is a Back/Forward step inside the explorer, not a link or the search palette.
export const EXPLORER_HISTORY_STATE = { jvdExplorer: true } as const;

export function isExplorerHistoryState(state: unknown): boolean {
  return (
    typeof state === "object" &&
    state !== null &&
    (state as { jvdExplorer?: unknown }).jvdExplorer === true
  );
}

// The Roles view of either browse mode builds a role tree; it is a view, not a browse mode.
/** "role": Area → JVD → Role → Category; "useRole": Use Case → JVD → Role → Category. */
export type TreeMode = BrowseMode | "role" | "useRole";

// Roles view: available for every JVD with generated role metadata. A snip
// belongs to each role whose devices appear in its `Seen on:` list.
export const ROLE_JVDS: ReadonlyMap<string, JvdRoles> = new Map(
  snipBundle.jvdRoles.map((entry) => [entry.jvd, entry]),
);

const ROLE_BY_DEVICE = new Map<string, JvdRole>(
  snipBundle.jvdRoles.flatMap((entry) =>
    entry.roles.flatMap((role) => role.devices.map((d) => [`${entry.jvd}/${d.device}`, role] as const)),
  ),
);

/** Device roles a snip applies to, derived from its `Seen on:` devices. */
export function rolesForSnip(s: SnipRecord): JvdRole[] {
  const roles = new Set<JvdRole>();
  for (const dev of [...s.seenOn.junos, ...s.seenOn.evo]) {
    const role = ROLE_BY_DEVICE.get(`${s.jvd}/${dev}`);
    if (role) roles.add(role);
  }
  return [...roles];
}

export type GroupNode = {
  id: string;
  label: string;
  count: number;
  children?: GroupNode[];
  snipIds?: string[];
  /** Set on role nodes in the Roles view; the label opens the role detail. */
  roleRef?: { jvd: string; key: string };
};

/** Build the tree shown in the left accordion for a given browse mode. */
export function buildTree(snips: SnipRecord[], mode: TreeMode): GroupNode[] {
  if (mode === "jvd") {
    // Area → JVD → Category → snip
    const byArea = new Map<string, Map<string, Map<string, SnipRecord[]>>>();
    for (const s of snips) {
      const area = s.area || "Other";
      if (!byArea.has(area)) byArea.set(area, new Map());
      const byJvd = byArea.get(area)!;
      if (!byJvd.has(s.jvd)) byJvd.set(s.jvd, new Map());
      const byCat = byJvd.get(s.jvd)!;
      if (!byCat.has(s.category)) byCat.set(s.category, []);
      byCat.get(s.category)!.push(s);
    }
    return [...byArea.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([area, jvdMap]) => ({
        id: `area:${area}`,
        label: area,
        count: [...jvdMap.values()].reduce(
          (n, catMap) => n + [...catMap.values()].reduce((m, arr) => m + arr.length, 0),
          0,
        ),
        children: [...jvdMap.entries()]
          .sort(([, a], [, b]) => (a.values().next().value?.[0]?.jvdLabel ?? "").localeCompare(b.values().next().value?.[0]?.jvdLabel ?? ""))
          .map(([jvdId, catMap]) => {
            const label = catMap.values().next().value?.[0]?.jvdLabel ?? jvdId;
            return {
              id: `jvd:${jvdId}`,
              label,
              count: [...catMap.values()].reduce((n, arr) => n + arr.length, 0),
              children: [...catMap.entries()]
                .sort(([a], [b]) => a.localeCompare(b))
                .map(([cat, arr]) => ({
                  id: `cat:${jvdId}:${cat}`,
                  label: titleize(cat),
                  count: arr.length,
                  snipIds: arr.map((s) => s.id),
                })),
            };
          }),
      }));
  }

  if (mode === "role") {
    // Area → JVD → device Role → Category → snip, for JVDs with role metadata.
    const byArea = new Map<string, SnipRecord[]>();
    for (const s of snips) {
      if (!ROLE_JVDS.has(s.jvd)) continue;
      const area = s.area || "Other";
      if (!byArea.has(area)) byArea.set(area, []);
      byArea.get(area)!.push(s);
    }
    return [...byArea.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([area, list]) => {
        const children = roleJvdNodes(list, "");
        return { id: `roleArea:${area}`, label: area, count: countDistinct(children), children };
      });
  }

  if (mode === "useRole") {
    // Use case → JVD → device Role → Category → snip. Every snip of a JVD carries the JVD's use
    // cases, so a use case lists whole JVDs, each with its own role tree.
    const byUse = new Map<string, SnipRecord[]>();
    for (const s of snips) {
      if (!ROLE_JVDS.has(s.jvd)) continue;
      for (const u of s.usecases.length ? s.usecases : ["Untagged"]) {
        if (!byUse.has(u)) byUse.set(u, []);
        byUse.get(u)!.push(s);
      }
    }
    return [...byUse.entries()]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([use, list]) => {
        // JVDs in name order, as in the Snips view's use-case tree.
        const children = roleJvdNodes(list, `useRole:${use}|`).sort((a, b) =>
          a.label.localeCompare(b.label),
        );
        return { id: `useRole:${use}`, label: use, count: countDistinct(children), children };
      });
  }

  // mode === "usecase": Use case → JVD → snip
  const byUse = new Map<string, Map<string, SnipRecord[]>>();
  for (const s of snips) {
    const tags = s.usecases.length ? s.usecases : ["Untagged"];
    for (const u of tags) {
      if (!byUse.has(u)) byUse.set(u, new Map());
      const byJvd = byUse.get(u)!;
      if (!byJvd.has(s.jvd)) byJvd.set(s.jvd, []);
      byJvd.get(s.jvd)!.push(s);
    }
  }
  return [...byUse.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([use, jvdMap]) => ({
      id: `use:${use}`,
      label: use,
      count: [...jvdMap.values()].reduce((n, arr) => n + arr.length, 0),
      children: [...jvdMap.entries()]
        .sort(([, a], [, b]) => (a[0]?.jvdLabel ?? "").localeCompare(b[0]?.jvdLabel ?? ""))
        .map(([jvdId, arr]) => ({
          id: `useJvd:${use}:${jvdId}`,
          label: arr[0]?.jvdLabel ?? jvdId,
          count: arr.length,
          snipIds: arr.map((s) => s.id),
        })),
    }));
}

// Distinct snips under a list of nodes (a snip is listed under every role it is seen on).
function countDistinct(nodes: GroupNode[]): number {
  const ids = new Set<string>();
  const walk = (n: GroupNode) => {
    n.snipIds?.forEach((id) => ids.add(id));
    n.children?.forEach(walk);
  };
  nodes.forEach(walk);
  return ids.size;
}

// JVD → device Role → Category → snip for the given snips (each snip listed under every role it
// is seen on). `idPrefix` keeps node ids unique when the same JVD appears under several parents.
function roleJvdNodes(snips: SnipRecord[], idPrefix: string): GroupNode[] {
  const byJvd = new Map<string, Map<string, Map<string, SnipRecord[]>>>();
  const roleByKey = new Map<string, JvdRole>();
  for (const s of snips) {
    const roles = rolesForSnip(s);
    if (!roles.length) continue;
    if (!byJvd.has(s.jvd)) byJvd.set(s.jvd, new Map());
    const byRole = byJvd.get(s.jvd)!;
    for (const role of roles) {
      roleByKey.set(`${s.jvd}:${role.key}`, role);
      if (!byRole.has(role.key)) byRole.set(role.key, new Map());
      const byCat = byRole.get(role.key)!;
      if (!byCat.has(s.category)) byCat.set(s.category, []);
      byCat.get(s.category)!.push(s);
    }
  }
  return [...byJvd.entries()].map(([jvdId, roleMap]) => {
    const children: GroupNode[] = [...roleMap.entries()]
      .map(([key, catMap]) => [roleByKey.get(`${jvdId}:${key}`)!, catMap] as const)
      .sort(([a], [b]) => a.label.localeCompare(b.label))
      .map(([role, catMap]) => ({
        id: `${idPrefix}role:${jvdId}:${role.key}`,
        label: role.label,
        count: [...catMap.values()].reduce((n, arr) => n + arr.length, 0),
        roleRef: { jvd: jvdId, key: role.key },
        children: [...catMap.entries()]
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([cat, arr]) => ({
            id: `${idPrefix}roleCat:${jvdId}:${role.key}:${cat}`,
            label: titleize(cat),
            count: arr.length,
            snipIds: arr.map((s) => s.id),
          })),
      }));
    return {
      id: `${idPrefix}roleJvd:${jvdId}`,
      label: roleMap.values().next().value?.values().next().value?.[0]?.jvdLabel ?? jvdId,
      count: countDistinct(children),
      children,
    };
  });
}
