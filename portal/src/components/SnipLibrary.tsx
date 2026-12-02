import { Fragment, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { flushSync } from "react-dom";
import {
  Search,
  Github,
  Copy,
  Check,
  ExternalLink,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  Layers,
  X,
  FileCode,
  Sparkles,
  Wrench,
  ArrowRight,
} from "lucide-react";
import { href } from "@/lib/legacyRedirect";
import {
  snipBundle,
  matchesQuery,
  buildTree,
  REPO_BLOB_BASE,
  titleize,
  variantAlternatives,
  serviceAttachmentAlternatives,
  interfaceParentAlternatives,
  interfaceMemberAlternatives,
  dependencyAlternatives,
  ROLE_JVDS,
  rolesForSnip,
  EXPLORER_HISTORY_STATE,
  type SnipRecord,
  type BrowseMode,
  type TreeMode,
  type GroupNode,
  type JvdRoleDevice,
} from "@/lib/snips";
import { BROWSE_MODES, DEPENDENCY_CONTRACT_VERSION } from "@/lib/snips";

// ---------------------------------------------------------------------------
// URL state — single source of truth for shareable links.
// Hash format:  #snips?mode=usecase&view=snips&q=bgp&os=evo&jvd=bbe&id=...
// Roles is the default view (no `view`); `view=snips` selects the Snips view. A link without
// `view` to a JVD that has no device-role data opens in Snips. `view=roles` is still accepted.
// Roles view:   #snips?role=<jvd>:<role-key>[&device=<host>_<platform>][&id=...]
//                (an id opened from a role keeps the role and device, for "Back to role")
// `mode=tech` (the retired Technology view) reads as the Snips view; links are rewritten on load.
// ---------------------------------------------------------------------------

type UrlState = {
  mode: BrowseMode;
  view: "snips" | "roles";
  q: string;
  osKey: "" | "junos" | "evo";
  jvd: string;
  id: string;
  role: string;
  device: string;
};

// The view a link opens when it names none: Roles, unless its JVD (the JVD filter, or else the JVD
// of the snippet it opens) has no device-role data. The hash names the view only when it differs.
function defaultView(jvd: string, id: string): UrlState["view"] {
  const linkJvd = jvd || id.split("/")[0];
  return linkJvd && !ROLE_JVDS.has(linkJvd) ? "snips" : "roles";
}

function parseHash(
  h: string = typeof window !== "undefined" ? window.location.hash : "",
): UrlState {
  // Only the explorer's own hash (`#snips`, `#snips?…`) carries its state. Links of other
  // sections (`#byoai?jvd=…`, `#generator?jvd=…`) belong to them and give the default state.
  const raw = h.startsWith("#") ? h.slice(1) : h;
  const qIdx = raw.search(/\?|%3f/i);
  const section = qIdx < 0 ? raw : raw.slice(0, qIdx);
  let query = "";
  if (section === "snips" && qIdx >= 0) {
    const literal = raw[qIdx] === "?";
    query = raw.slice(qIdx + (literal ? 1 : 3));
    // A %-encoded "?" means the whole query was encoded once more.
    if (!literal) {
      try {
        query = decodeURIComponent(query);
      } catch {
        // keep it as written
      }
    }
  }
  const params = new URLSearchParams(query);
  const rawMode = params.get("mode") || "jvd";
  const explicit = params.get("view");
  const jvd = params.get("jvd") || "";
  const id = params.get("id") || "";
  const view: "snips" | "roles" =
    // `mode=role` was an earlier form of the Roles view.
    rawMode === "role" || explicit === "roles"
      ? "roles"
      : explicit === "snips" || rawMode === "tech"
        ? "snips"
        : defaultView(jvd, id);
  return {
    mode: rawMode === "usecase" ? "usecase" : "jvd",
    view,
    q: params.get("q") || "",
    osKey: (params.get("os") as UrlState["osKey"]) || "",
    jvd,
    id,
    role: params.get("role") || "",
    device: params.get("device") || "",
  };
}

// Hash parameters of an explorer state, in the order they are written. Without the search
// text they identify what is shown, which decides whether a change adds a history entry.
function hashParams(state: UrlState, withQuery = true): string {
  const params = new URLSearchParams();
  if (state.mode !== "jvd") params.set("mode", state.mode);
  if (state.view !== defaultView(state.jvd, state.id)) params.set("view", state.view);
  if (withQuery && state.q) params.set("q", state.q);
  if (state.osKey) params.set("os", state.osKey);
  if (state.jvd) params.set("jvd", state.jvd);
  if (state.id) params.set("id", state.id);
  if (state.role) params.set("role", state.role);
  if (state.device) params.set("device", state.device);
  return params.toString();
}

function writeHash(state: UrlState, how: "push" | "replace") {
  if (typeof window === "undefined") return;

  const qs = hashParams(state);

  const currentHash = window.location.hash || "";
  const inSnipSection = currentHash.startsWith("#snips");

  // Don't hijack the URL: only write a #snips hash when the user is already
  // viewing the Snip Library section (or has snip-specific state worth
  // persisting, like a selected snip or active filters). Otherwise leave
  // whatever hash the rest of the page is using (#home, #catalog, etc.) alone.
  if (!inSnipSection && !qs) return;

  const next = qs ? `#snips?${qs}` : "#snips";
  if (currentHash !== next) {
    if (how === "push") window.history.pushState(EXPLORER_HISTORY_STATE, "", next);
    else window.history.replaceState(EXPLORER_HISTORY_STATE, "", next);
  }
}

// ---------------------------------------------------------------------------
// Small UI atoms
// ---------------------------------------------------------------------------

function Pill({
  children,
  tone = "muted",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "muted" | "primary" | "outline";
  className?: string;
}) {
  const styles =
    tone === "primary"
      ? "border-primary/30 bg-primary/10 text-primary"
      : tone === "outline"
        ? "border-border bg-transparent text-muted-foreground"
        : "border-transparent bg-surface-2 text-foreground/80";
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[10px] font-medium ${styles} ${className}`}
    >
      {children}
    </span>
  );
}

// `full`: the full-width form used in the desktop rail.
function ModeToggle({
  value,
  onChange,
  full,
}: {
  value: BrowseMode;
  onChange: (v: BrowseMode) => void;
  full?: boolean;
}) {
  return (
    <div
      role="group"
      aria-label="Browse by"
      className={
        (full ? "flex w-full" : "inline-flex") +
        " rounded-lg border border-border bg-surface p-1 text-xs"
      }
    >
      {BROWSE_MODES.map((m) => (
        <button
          key={m.id}
          aria-pressed={value === m.id}
          onClick={() => onChange(m.id)}
          className={
            (full ? "flex-1 " : "") +
            "rounded-md px-3 py-1.5 font-medium transition-colors " +
            (value === m.id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground")
          }
        >
          {m.label}
        </button>
      ))}
    </div>
  );
}

function JvdViewToggle({
  value,
  onChange,
  full,
}: {
  value: "snips" | "roles";
  onChange: (v: "snips" | "roles") => void;
  full?: boolean;
}) {
  const views = [
    {
      id: "roles",
      label: "Roles",
      title: "Group snippets by the device roles published in each JVD's datasheet.",
    },
    { id: "snips", label: "Snips", title: undefined },
  ] as const;
  return (
    <div
      role="group"
      aria-label="View"
      className={
        (full ? "flex w-full" : "inline-flex") +
        " rounded-lg border border-border bg-surface p-1 text-xs"
      }
    >
      {views.map((v) => (
        <button
          key={v.id}
          aria-pressed={value === v.id}
          onClick={() => onChange(v.id)}
          title={v.title}
          className={
            (full ? "flex-1 " : "") +
            "rounded-md px-3 py-1.5 font-medium transition-colors " +
            (value === v.id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground")
          }
        >
          {v.label}
        </button>
      ))}
    </div>
  );
}

function OsFilter({
  value,
  onChange,
}: {
  value: UrlState["osKey"];
  onChange: (v: UrlState["osKey"]) => void;
}) {
  const items: { id: UrlState["osKey"]; label: string }[] = [
    { id: "", label: "All OS" },
    { id: "junos", label: "Junos" },
    { id: "evo", label: "Junos EVO" },
  ];
  return (
    <div
      role="group"
      aria-label="Operating system"
      className="inline-flex rounded-lg border border-border bg-surface p-1 text-xs"
    >
      {items.map((i) => (
        <button
          key={i.id || "all"}
          aria-pressed={value === i.id}
          onClick={() => onChange(i.id)}
          className={
            "rounded-md px-2.5 py-1.5 font-medium transition-colors " +
            (value === i.id
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:text-foreground")
          }
        >
          {i.label}
        </button>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Accordion tree (recursive)
// ---------------------------------------------------------------------------

function TreeNode({
  node,
  depth,
  parentKey,
  focusKey,
  expanded,
  toggle,
  selectedId,
  onSelectSnip,
  selectedRole,
  onSelectRole,
  visibleIds,
  snipById,
}: {
  node: GroupNode;
  depth: number;
  /** Key of the parent row ("" at the top), for ← in the keyboard tree. */
  parentKey: string;
  /** Key of the row that takes Tab focus (roving tabindex). */
  focusKey: string;
  expanded: Set<string>;
  toggle: (id: string) => void;
  selectedId: string;
  onSelectSnip: (id: string) => void;
  selectedRole: string;
  onSelectRole: (ref: string) => void;
  visibleIds: Set<string>;
  snipById: Map<string, SnipRecord>;
}) {
  // Filter the tree against visibleIds (a snip-id allow-list from the search/OS filter)
  const visibleSnipIds = node.snipIds?.filter((id) => visibleIds.has(id)) ?? [];
  const visibleChildren =
    node.children?.map((c) => ({
      child: c,
      visibleCount: visibleCountOf(c, visibleIds),
    })) ?? [];
  const visibleCount = visibleCountOf(node, visibleIds);
  if (visibleCount === 0) return null;

  const isOpen = expanded.has(node.id);
  const isLeafGroup = !!node.snipIds;

  const padding = { paddingLeft: `${0.5 + depth * 0.75}rem` };
  const roleRef = node.roleRef ? `${node.roleRef.jvd}:${node.roleRef.key}` : null;
  const chevron = isOpen ? (
    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
  ) : (
    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
  );
  const countBadge = (
    <span className="rounded bg-surface px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground">
      {visibleCount}
    </span>
  );

  return (
    <div>
      {roleRef ? (
        // Role rows: the chevron expands categories; the label opens the role detail.
        <div
          role="treeitem"
          aria-level={depth + 1}
          aria-expanded={isOpen}
          aria-selected={selectedRole === roleRef}
          tabIndex={focusKey === node.id ? 0 : -1}
          data-tree-key={node.id}
          data-tree-parent={parentKey}
          className={
            "flex w-full items-center gap-2 rounded-md py-1.5 pr-3 text-sm font-medium transition-colors hover:bg-surface-2 " +
            (selectedRole === roleRef ? "bg-primary/10 text-foreground" : "text-foreground/90")
          }
          style={padding}
        >
          {/* Mouse-only: the row's own aria-expanded and ←/→ keys expand it, so the chevron stays out
              of its accessible name (the name is the row's text: label and count). */}
          <button
            type="button"
            tabIndex={-1}
            aria-hidden="true"
            onClick={() => toggle(node.id)}
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {chevron}
          </button>
          <button
            type="button"
            tabIndex={-1}
            data-tree-action=""
            onClick={() => onSelectRole(roleRef)}
            aria-current={selectedRole === roleRef ? "true" : undefined}
            className="flex-1 truncate rounded-sm text-left hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            {node.label}
          </button>
          {countBadge}
        </div>
      ) : (
        <div
          role="treeitem"
          aria-level={depth + 1}
          aria-expanded={isOpen}
          tabIndex={focusKey === node.id ? 0 : -1}
          data-tree-key={node.id}
          data-tree-parent={parentKey}
          className="rounded-md"
        >
          <button
            tabIndex={-1}
            data-tree-action=""
            onClick={() => toggle(node.id)}
            className={
              "group flex w-full items-center gap-2 rounded-md py-1.5 pr-3 text-left text-sm transition-colors hover:bg-surface-2 " +
              (depth === 0 ? "font-semibold text-foreground" : "font-medium text-foreground/90")
            }
            style={padding}
          >
            {chevron}
            <span className="flex-1 truncate">{node.label}</span>
            {countBadge}
          </button>
        </div>
      )}

      {isOpen && (
        <div>
          {visibleChildren.map(
            ({ child, visibleCount: vc }) =>
              vc > 0 && (
                <TreeNode
                  key={child.id}
                  node={child}
                  depth={depth + 1}
                  parentKey={node.id}
                  focusKey={focusKey}
                  expanded={expanded}
                  toggle={toggle}
                  selectedId={selectedId}
                  onSelectSnip={onSelectSnip}
                  selectedRole={selectedRole}
                  onSelectRole={onSelectRole}
                  visibleIds={visibleIds}
                  snipById={snipById}
                />
              ),
          )}
          {isLeafGroup &&
            visibleSnipIds.map((id) => {
              const s = snipById.get(id);
              if (!s) return null;
              const active = id === selectedId;
              const leafKey = `${node.id}::${id}`;
              return (
                <div
                  key={id}
                  role="treeitem"
                  aria-level={depth + 2}
                  aria-selected={active}
                  tabIndex={focusKey === leafKey ? 0 : -1}
                  data-tree-key={leafKey}
                  data-tree-parent={node.id}
                  className="rounded-md"
                >
                  <button
                    tabIndex={-1}
                    data-tree-action=""
                    onClick={() => onSelectSnip(id)}
                    className={
                      "flex w-full items-start gap-2 rounded-md py-1.5 pr-3 text-left text-xs transition-colors " +
                      (active
                        ? "bg-primary/10 text-foreground"
                        : "text-muted-foreground hover:bg-surface-2 hover:text-foreground")
                    }
                    style={{ paddingLeft: `${0.5 + (depth + 1) * 0.75 + 0.875}rem` }}
                  >
                    <FileCode
                      className={
                        "mt-0.5 h-3 w-3 shrink-0 " +
                        (active ? "text-primary" : "text-muted-foreground/60")
                      }
                    />
                    <span className="flex-1">
                      <span className="block truncate font-mono text-[11px] text-foreground/90">
                        {s.name}
                      </span>
                      <span className="block truncate text-[10px] text-muted-foreground">
                        {s.topic || "—"}
                      </span>
                    </span>
                    <span
                      className={
                        "mt-0.5 rounded px-1 py-0.5 text-[9px] font-semibold " +
                        (s.osKey === "evo"
                          ? "bg-primary/15 text-primary"
                          : "bg-surface-2 text-muted-foreground")
                      }
                    >
                      {s.osKey === "evo" ? "EVO" : "Junos"}
                    </span>
                  </button>
                </div>
              );
            })}
        </div>
      )}
    </div>
  );
}

const OS_LABEL = { junos: "Junos", evo: "Junos EVO" } as const;

// U8: shown when the OS filter alone empties a role, device or JVD; offers the switch.
function OsFilterHint({
  osKey,
  scope,
  onSetOs,
}: {
  osKey: "junos" | "evo";
  scope: string;
  onSetOs: (os: UrlState["osKey"]) => void;
}) {
  const other = osKey === "junos" ? "evo" : "junos";
  return (
    <div className="rounded-md border border-dashed border-border p-4 text-xs text-muted-foreground">
      <p>
        No {OS_LABEL[osKey]} snippets for {scope} — switch the OS filter to {OS_LABEL[other]} or All
        OS.
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onSetOs(other)}
          className="rounded-md border border-primary/40 bg-primary/10 px-2.5 py-1 font-medium text-primary hover:bg-primary/20"
        >
          Show {OS_LABEL[other]}
        </button>
        <button
          type="button"
          onClick={() => onSetOs("")}
          className="rounded-md border border-border bg-surface px-2.5 py-1 font-medium text-foreground/90 hover:border-primary/60"
        >
          Show all OS
        </button>
      </div>
    </div>
  );
}

// Counts distinct snips: in the Roles view a snip is listed under every role it is seen on,
// so JVD and area totals must not add up their role counts.
function visibleCountOf(node: GroupNode, visible: Set<string>, ids = new Set<string>()): number {
  if (node.snipIds) for (const id of node.snipIds) if (visible.has(id)) ids.add(id);
  if (node.children) for (const c of node.children) visibleCountOf(c, visible, ids);
  return ids.size;
}

function collectGroupIds(nodes: GroupNode[], out: string[] = []): string[] {
  for (const n of nodes) {
    out.push(n.id);
    if (n.children) collectGroupIds(n.children, out);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Detail pane
// ---------------------------------------------------------------------------

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        } catch {
          /* ignore */
        }
      }}
      className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium hover:border-primary/60 hover:text-primary"
    >
      {copied ? (
        <>
          <Check className="h-3.5 w-3.5" /> Copied
        </>
      ) : (
        <>
          <Copy className="h-3.5 w-3.5" /> Copy
        </>
      )}
    </button>
  );
}

function SnipDetail({
  snip,
  onSelectSnip,
  onSelectCrossOs,
  onClose,
  back,
  snipById,
}: {
  snip: SnipRecord;
  onSelectSnip: (id: string) => void;
  onSelectCrossOs: (id: string) => void;
  onClose: () => void;
  /** Set when the snippet was opened from a device role. */
  back?: { label: string; onBack: () => void };
  snipById: Map<string, SnipRecord>;
}) {
  const [open, setOpen] = useState(SECTION_DEFAULT_OPEN);
  const [active, setActive] = useState<SectionId>("configuration");
  const rootRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const toggle = (id: CollapsibleId) => setOpen((o) => ({ ...o, [id]: !o[id] }));
  const seenOnTotal = snip.seenOn.junos.length + snip.seenOn.evo.length;
  const peerGroups = snip.peersWith?.state === "groups" ? snip.peersWith.groups : [];
  const countRows = snip.count
    ? Object.entries(snip.count.byDevice).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    : [];
  const githubUrl = REPO_BLOB_BASE + snip.path;
  const requiredChoices = snip.dependencyContractVersion === DEPENDENCY_CONTRACT_VERSION ? (snip.occurrenceRequires ?? []).map(requirement => ({
    kind: requirement.id,
    label: `${titleize(requirement.kind)} (${requirement.presence === 'conditional' ? 'source-dependent' : 'required'})`,
    slots: requirement.slots,
    alternatives: dependencyAlternatives(snip, requirement, snipById),
  })) : [
    { kind: 'attachment', label: 'Attachment forms', slots: [], alternatives: serviceAttachmentAlternatives(snip, snipById) },
    { kind: 'parent', label: 'Physical parent', slots: [], alternatives: interfaceParentAlternatives(snip, snipById) },
    { kind: 'member', label: 'Member forms', slots: [], alternatives: interfaceMemberAlternatives(snip, snipById) },
  ];
  const copyText =
    snip.sourceText ??
    `/* Source: ${snip.path} @ Juniper/jvd */\n` +
    `/* JVD: ${snip.jvdLabel}  |  OS: ${snip.os}  |  Category: ${titleize(snip.category)} */\n\n` +
    snip.body;
  const pairWithCount =
    requiredChoices.filter((choice) => choice.alternatives !== null).length +
    snip.pairWith.length +
    (snip.variantRequires?.length ?? 0);

  const nav: { id: SectionId; label: string; badge?: number }[] = [
    { id: "configuration", label: "Configuration" },
  ];
  if (snip.variables.length > 0)
    nav.push({ id: "variables", label: "Variables", badge: snip.variables.length });
  if (pairWithCount > 0) nav.push({ id: "pair-with", label: "Pair with", badge: pairWithCount });
  nav.push({ id: "seen-on", label: "Seen On", badge: seenOnTotal });
  if (peerGroups.length > 0)
    nav.push({ id: "peers-with", label: "Peers with", badge: peerGroups.length });
  if (snip.count) nav.push({ id: "count", label: "Count", badge: snip.count.total });

  // Active pill = last section whose top has passed the pill row (or the portal header once it scrolls away).
  useEffect(() => {
    const onScroll = () => {
      const root = rootRef.current;
      const navEl = navRef.current;
      if (!root || !navEl) return;
      const line = Math.max(navEl.getBoundingClientRect().bottom, PORTAL_HEADER_PX) + 16;
      let current: string | undefined;
      for (const s of root.querySelectorAll<HTMLElement>("[data-nav-section]"))
        if (s.getBoundingClientRect().top <= line) current = s.dataset.navSection;
      setActive((current ?? "configuration") as SectionId);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id: SectionId) => {
    flushSync(() => {
      if (id !== "configuration") setOpen((o) => ({ ...o, [id]: true }));
      setActive(id);
    });
    const el = document.getElementById(`snip-section-${id}`);
    const navEl = navRef.current;
    if (!el || !navEl) return;
    const navStyle = getComputedStyle(navEl);
    const offset =
      navStyle.position === "sticky"
        ? (parseFloat(navStyle.top) || 0) + navEl.offsetHeight
        : PORTAL_HEADER_PX;
    window.scrollTo({
      top: el.getBoundingClientRect().top + window.scrollY - offset - 8,
      behavior: "instant",
    });
  };

  return (
    <div ref={rootRef} className="flex h-full flex-col">
      <div className="relative px-6 pb-4 pt-5">
        <button
          onClick={onClose}
          aria-label="Close snip"
          title="Close"
          className="absolute right-4 top-4 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
        {back && (
          <button
            type="button"
            onClick={back.onBack}
            className="mb-3 inline-flex items-center gap-1 pr-10 text-xs font-medium text-primary hover:underline"
          >
            <ChevronLeft className="h-3.5 w-3.5" />
            {back.label}
          </button>
        )}
        <div className="flex flex-wrap items-center gap-2 pr-10">
          <Pill tone="primary">{snip.jvdLabel}</Pill>
          <Pill tone="outline">{snip.os}</Pill>
          <Pill>{titleize(snip.category)}</Pill>
          <Pill>{snip.subfamily}</Pill>
        </div>
        <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight">
          {snip.topic || snip.name}
        </h2>
        <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
          <span className="min-w-0 break-all font-mono">{snip.path}</span>
          <span>·</span>
          <span>
            {snip.lineCount} lines · {(snip.bytes / 1024).toFixed(1)} KB
          </span>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <CopyButton text={copyText} />
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium hover:border-primary/60 hover:text-primary"
          >
            <Github className="h-3.5 w-3.5" /> View on GitHub <ExternalLink className="h-3 w-3" />
          </a>
          {snip.otherOsFormId && snipById.get(snip.otherOsFormId) && (
            <button
              onClick={() => onSelectCrossOs(snip.otherOsFormId!)}
              title="View the other-OS form of this snip"
              className="inline-flex items-center gap-1.5 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium hover:border-primary/60 hover:text-primary"
            >
              Other OS form: {snipById.get(snip.otherOsFormId)!.os}
            </button>
          )}
        </div>
      </div>
      {/* Pill row sticks beneath the global portal header (h-16) in the two-column layout. */}
      <nav
        ref={navRef}
        aria-label="Snippet sections"
        className="border-y border-border px-6 py-3 lg:sticky lg:top-16 lg:z-30 lg:bg-background/95 lg:backdrop-blur"
      >
        <ul className="flex flex-wrap gap-2">
          {nav.map(({ id, label, badge }) => {
            const on = active === id;
            return (
              <li key={id}>
                <button
                  type="button"
                  aria-current={on ? "true" : undefined}
                  onClick={() => goTo(id)}
                  className={
                    "inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 " +
                    (on
                      ? "border-primary bg-primary font-semibold text-primary-foreground shadow-sm"
                      : "border-border font-medium text-muted-foreground hover:border-primary/50 hover:text-foreground")
                  }
                >
                  {label}
                  {badge !== undefined && (
                    <span
                      className={
                        "rounded-full px-1.5 text-[10px] font-medium tabular-nums " +
                        (on
                          ? "bg-primary-foreground/20 text-primary-foreground"
                          : "bg-surface-2 text-muted-foreground")
                      }
                    >
                      {badge.toLocaleString()}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="px-6 py-5">
        <section id="snip-section-configuration" data-nav-section="configuration" className="pb-4">
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Configuration
          </h3>
          <div className="snip-body overflow-x-auto rounded-md border border-border">
            <div dangerouslySetInnerHTML={{ __html: snip.bodyHtml }} />
          </div>
          {snip.jvdServiceMapping && snip.jvdServiceMapping.length > 0 && (
            <div className="mt-3">
              <div className="mb-1 text-[10px] text-muted-foreground/80">JVD service mapping</div>
              <pre className="overflow-x-auto whitespace-pre rounded-md border border-border/60 px-3 py-2 font-mono text-[11px] leading-relaxed text-muted-foreground">
{snip.jvdServiceMapping.join("\n")}
              </pre>
            </div>
          )}
        </section>

        {snip.variables.length > 0 && (
          <DetailSection
            id="variables"
            title="Variables"
            summary={String(snip.variables.length)}
            open={open.variables}
            onToggle={() => toggle("variables")}
          >
            <div className="overflow-hidden rounded-md border border-border">
              <table className="w-full text-xs">
                <tbody>
                  {snip.variables.map((v, i) => (
                    <tr
                      key={i}
                      className="border-b border-border last:border-b-0 odd:bg-surface even:bg-background"
                    >
                      <td className="w-1/3 px-3 py-1.5 font-mono text-foreground">{v.name}</td>
                      <td className="px-3 py-1.5 font-mono text-muted-foreground">{v.example}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DetailSection>
        )}

        {pairWithCount > 0 && (
          <DetailSection
            id="pair-with"
            title="Pair with"
            summary={String(pairWithCount)}
            open={open["pair-with"]}
            onToggle={() => toggle("pair-with")}
          >
            <ul className="space-y-1.5 text-sm">
              {requiredChoices.map(({ kind, label, slots, alternatives }) => alternatives !== null && (
                <li key={`${kind}-${snip.id}`}>
                  <details className="group/attachment">
                    <summary className="flex cursor-pointer list-none items-start gap-1.5 rounded-sm text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                      <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 group-open/attachment:rotate-90" aria-hidden="true" />
                      <span className="min-w-0 break-words">{label}</span>
                      <span className="text-[11px] text-muted-foreground">Selection required</span>
                    </summary>
                    {slots.length > 0 && <div className="mt-1 break-all pl-3 font-mono text-xs text-muted-foreground">{slots.join(', ')}</div>}
                    <ul className="mt-2 space-y-2 pl-3">
                      {alternatives.map(alternative => (
                        <li key={alternative.snip.id}>
                          <button onClick={() => onSelectSnip(alternative.snip.id)} className="max-w-full break-all text-left text-primary hover:underline">{alternative.snip.name}</button>
                          <div className="mt-0.5 break-words text-[11px] text-muted-foreground">{alternative.devices.join(', ')}</div>
                        </li>
                      ))}
                    </ul>
                    {alternatives.length === 0 && <p className="mt-2 pl-3 text-xs text-muted-foreground">No matching native form.</p>}
                  </details>
                </li>
              ))}
              {snip.pairWith.map((p, i) => {
                const target = p.id ? snipById.get(p.id) : null;
                const note = p.note ? p.note.replace(/\s+/g, " ").trim() : null;
                if (target) {
                  return (
                    <li key={i} className="break-words">
                      <button
                        onClick={() => onSelectSnip(target.id)}
                        className="text-left text-primary hover:underline"
                      >
                        {target.name}
                      </button>
                      <span className="ml-2 text-[11px] text-muted-foreground">
                        {titleize(target.category)} · {target.os}
                      </span>
                      {note && (
                        <div className="mt-0.5 pl-3 text-[12px] leading-snug text-muted-foreground">
                          {note}
                        </div>
                      )}
                    </li>
                  );
                }
                return (
                  <li key={i} className="break-words text-muted-foreground">
                    <code className="font-mono text-[12px]">{p.raw}</code>
                  </li>
                );
              })}
              {snip.variantRequires?.map((requirement) => {
                const alternatives = variantAlternatives(snip, requirement, snipById.values());
                return (
                  <li key={`variant-${requirement.group}`} className="break-words">
                    <details className="group/variant" key={`${snip.id}-${requirement.group}`}>
                      <summary className="flex cursor-pointer list-none items-start gap-1.5 rounded-sm text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary [&::-webkit-details-marker]:hidden">
                        <ChevronRight className="mt-0.5 h-4 w-4 shrink-0 group-open/variant:rotate-90" aria-hidden="true" />
                        <span className="min-w-0 break-all font-mono text-[12px]">{requirement.group}</span>
                        <span className="ml-1 text-[11px] text-muted-foreground">Alternatives ({alternatives.length})</span>
                      </summary>
                      {requirement.families.length > 0 && (
                        <div className="mt-1 pl-3 text-[12px] leading-snug text-muted-foreground">
                          Required families: {requirement.families.join(", ")}
                        </div>
                      )}
                      {alternatives.length === 0 ? (
                        <p className="mt-2 pl-3 text-xs text-muted-foreground">No matching native form for the listed devices.</p>
                      ) : (
                        <ul className="mt-2 space-y-2 pl-3">
                          {alternatives.map((alternative) => (
                            <li key={alternative.snip.id}>
                              <button onClick={() => onSelectSnip(alternative.snip.id)} className="max-w-full break-all text-left text-primary hover:underline">
                                {alternative.snip.name}
                              </button>
                              <div className="mt-0.5 break-words text-[11px] text-muted-foreground">
                                {alternative.devices.join(", ")}
                              </div>
                            </li>
                          ))}
                        </ul>
                      )}
                    </details>
                  </li>
                );
              })}
            </ul>
          </DetailSection>
        )}

        {snip.highlights.length > 0 && (
          <DetailSection
            id="highlights"
            title="Highlights"
            summary={String(snip.highlights.length)}
            open={open.highlights}
            onToggle={() => toggle("highlights")}
            inNav={false}
          >
            <ul className="list-disc space-y-1.5 pl-5 text-sm text-foreground/85">
              {snip.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
          </DetailSection>
        )}

        <DetailSection
          id="seen-on"
          title="Seen On"
          summary={`${seenOnTotal} device${seenOnTotal === 1 ? "" : "s"}`}
          open={open["seen-on"]}
          onToggle={() => toggle("seen-on")}
        >
          {seenOnTotal === 0 ? (
            <p className="text-xs text-muted-foreground">(none)</p>
          ) : (
            <div className="space-y-3">
              {(
                [
                  ["Junos", snip.seenOn.junos],
                  ["EVO", snip.seenOn.evo],
                ] as const
              ).map(
                ([label, devices]) =>
                  devices.length > 0 && (
                    <div key={label}>
                      <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                        {label} · {devices.length}
                      </div>
                      <div className="flex flex-wrap gap-1">
                        {devices.map((d) => (
                          <code
                            key={d}
                            className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[11px] text-foreground/85"
                          >
                            {d}
                          </code>
                        ))}
                      </div>
                    </div>
                  ),
              )}
            </div>
          )}
        </DetailSection>

        {peerGroups.length > 0 && (
          <DetailSection
            id="peers-with"
            title="Peers with"
            summary={`${peerGroups.length} relationship${peerGroups.length === 1 ? "" : "s"}`}
            open={open["peers-with"]}
            onToggle={() => toggle("peers-with")}
          >
            <ul className="space-y-1.5 text-xs">
              {peerGroups.map((group, index) => (
                <li
                  key={index}
                  className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-2"
                >
                  <span className="min-w-0 break-all font-mono">{group.left.join(", ")}</span>
                  <span aria-label="configured peer relationship">&harr;</span>
                  <span className="min-w-0 break-all font-mono">{group.right.join(", ")}</span>
                </li>
              ))}
            </ul>
          </DetailSection>
        )}

        {snip.count && (
          <DetailSection
            id="count"
            title="Count"
            summary={`${snip.count.total.toLocaleString()} total`}
            open={open.count}
            onToggle={() => toggle("count")}
          >
            <p className="mb-2 text-xs text-muted-foreground">
              Source instances across {countRows.length} device{countRows.length === 1 ? "" : "s"}
            </p>
            <dl className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-1 text-xs">
              {countRows.map(([device, count]) => (
                <Fragment key={device}>
                  <dt className="min-w-0 break-all font-mono text-muted-foreground">{device}</dt>
                  <dd className="text-right tabular-nums">{count.toLocaleString()}</dd>
                </Fragment>
              ))}
            </dl>
          </DetailSection>
        )}
      </div>
    </div>
  );
}

type SectionId =
  "configuration" | "variables" | "pair-with" | "highlights" | "seen-on" | "peers-with" | "count";
type CollapsibleId = Exclude<SectionId, "configuration">;

// Height of the sticky global portal header (h-16).
const PORTAL_HEADER_PX = 64;

const SECTION_DEFAULT_OPEN: Record<CollapsibleId, boolean> = {
  variables: true,
  "pair-with": true,
  highlights: true,
  "seen-on": true,
  "peers-with": false,
  count: false,
};

function DetailSection({
  id,
  title,
  summary,
  open,
  onToggle,
  inNav = true,
  children,
}: {
  id: CollapsibleId;
  title: string;
  summary?: string;
  open: boolean;
  onToggle: () => void;
  inNav?: boolean;
  children: React.ReactNode;
}) {
  const bodyId = `snip-section-${id}-body`;
  return (
    <section
      id={`snip-section-${id}`}
      data-nav-section={inNav ? id : undefined}
      className="border-t border-border py-3"
    >
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={bodyId}
          onClick={onToggle}
          className="flex min-h-9 w-full items-center gap-2 rounded-sm text-left ring-offset-background hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          <ChevronRight
            aria-hidden="true"
            className={
              "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform " +
              (open ? "rotate-90" : "")
            }
          />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {title}
          </span>
          {summary && (
            <span className="text-xs tabular-nums text-muted-foreground">— {summary}</span>
          )}
        </button>
      </h3>
      <div id={bodyId} hidden={!open} className="pt-2">
        {children}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Role detail (Roles view)
// ---------------------------------------------------------------------------

type RoleHost = {
  /** `<host>_<platform>`: the device key used in `device=` links. */
  key: string;
  host: string;
  platform: string;
  os: JvdRoleDevice["os"];
  folders: string[];
  /** The role's device tokens for this host (one per configuration). */
  devices: string[];
};

// Role entries are one per configuration. A host captured in several scenario folders
// (`<folder>/<host>_<platform>`) is one device: show it once, with the folders it appears in.
function roleHosts(devices: JvdRoleDevice[]): RoleHost[] {
  const hosts = new Map<string, RoleHost>();
  for (const d of devices) {
    const slash = d.device.lastIndexOf("/");
    const key = d.device.slice(slash + 1);
    const row = hosts.get(key) ?? {
      key,
      host: d.host,
      platform: d.platform,
      os: d.os,
      folders: [],
      devices: [],
    };
    if (slash > 0) row.folders.push(d.device.slice(0, slash));
    row.devices.push(d.device);
    hosts.set(key, row);
  }
  return [...hosts.values()];
}

function findRole(roleRef: string) {
  const [jvd, key] = roleRef.split(":");
  const entry = ROLE_JVDS.get(jvd);
  return { jvd, key, entry, role: entry?.roles.find((r) => r.key === key) };
}

function seenOnAny(s: SnipRecord, devices: string[]): boolean {
  return devices.some((d) => s.seenOn.junos.includes(d) || s.seenOn.evo.includes(d));
}

// Open snippet groups of a role (or of one device in it), kept for the browser session.
const OPEN_GROUPS_KEY = "jvd-portal:roles:open:";

function readOpenGroups(key: string): Set<string> {
  try {
    const raw = window.sessionStorage.getItem(OPEN_GROUPS_KEY + key);
    const list: unknown = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(list) ? list.filter((c) => typeof c === "string") : []);
  } catch {
    return new Set();
  }
}

function writeOpenGroups(key: string, open: Set<string>) {
  try {
    window.sessionStorage.setItem(OPEN_GROUPS_KEY + key, JSON.stringify([...open]));
  } catch {
    // Storage unavailable (private mode, quota): the groups simply reopen collapsed.
  }
}

function RoleDetail({
  roleRef,
  device,
  focusId,
  snips,
  snipsAnyOs,
  osKey,
  onSetOs,
  onSelectSnip,
  onSelectDevice,
  onClose,
}: {
  roleRef: string;
  /** Device key (`<host>_<platform>`) the list is filtered to, or "". */
  device: string;
  /** Snippet to reveal (its group opened, scrolled into view), e.g. after "Back to role". */
  focusId: string;
  snips: SnipRecord[];
  /** The same snippets without the OS filter, to explain an empty list (U8). */
  snipsAnyOs: SnipRecord[];
  osKey: UrlState["osKey"];
  onSetOs: (os: UrlState["osKey"]) => void;
  onSelectSnip: (id: string) => void;
  onSelectDevice: (key: string) => void;
  onClose: () => void;
}) {
  const { jvd, key, entry, role } = findRole(roleRef);
  const inRole = (s: SnipRecord) => s.jvd === jvd && rolesForSnip(s).some((r) => r.key === key);
  const roleSnips = entry && role ? snips.filter(inRole) : [];
  const hosts = role ? roleHosts(role.devices) : [];
  const host = hosts.find((h) => h.key === device);
  const listSnips = host ? roleSnips.filter((s) => seenOnAny(s, host.devices)) : roleSnips;
  const listAnyOs =
    osKey && listSnips.length === 0 && entry && role
      ? snipsAnyOs.filter((s) => inRole(s) && (!host || seenOnAny(s, host.devices)))
      : [];
  const byCategory = new Map<string, SnipRecord[]>();
  for (const s of listSnips) {
    if (!byCategory.has(s.category)) byCategory.set(s.category, []);
    byCategory.get(s.category)!.push(s);
  }
  const categories = [...byCategory.entries()].sort(([a], [b]) => a.localeCompare(b));
  const showFolders = hosts.some((h) => h.folders.length > 0);

  const storageKey = host ? `${roleRef}:${host.key}` : roleRef;
  const [openGroups, setOpenGroups] = useState<Set<string>>(() => {
    const open = typeof window !== "undefined" ? readOpenGroups(storageKey) : new Set<string>();
    const focus = focusId ? listSnips.find((s) => s.id === focusId) : undefined;
    if (focus) open.add(focus.category);
    return open;
  });
  useEffect(() => writeOpenGroups(storageKey, openGroups), [storageKey, openGroups]);
  useEffect(() => {
    if (focusId)
      document.getElementById(`role-snip-${focusId}`)?.scrollIntoView({ block: "center" });
  }, [focusId]);
  // The OS hint unmounts once its switch fills the list; keep keyboard focus on the list.
  const listRef = useRef<HTMLDivElement>(null);
  const refocusList = useRef(false);
  useEffect(() => {
    if (!refocusList.current) return;
    refocusList.current = false;
    listRef.current?.querySelector<HTMLElement>("button")?.focus();
  }, [listSnips.length]);

  if (!entry || !role) return null;
  const jvdLabel = snipBundle.jvds.find((j) => j.id === jvd)?.label ?? jvd;
  const toggleGroup = (category: string) =>
    setOpenGroups((prev) => {
      const next = new Set(prev);
      if (next.has(category)) next.delete(category);
      else next.add(category);
      return next;
    });

  return (
    <div>
      <div className="relative border-b border-border px-6 pb-4 pt-5">
        <button
          onClick={onClose}
          aria-label="Close role"
          title="Close"
          className="absolute right-4 top-4 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-surface-2 hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </button>
        <div className="flex flex-wrap items-center gap-2 pr-10">
          <Pill tone="primary">{jvdLabel}</Pill>
          <Pill tone="outline">Device role</Pill>
        </div>
        <h2 className="mt-3 text-xl font-semibold leading-snug tracking-tight">{role.label}</h2>
      </div>

      <div className="space-y-6 px-6 py-5">
        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            In this design
          </h3>
          <p className="text-sm text-foreground/85">{role.summary}</p>
          <a
            href={REPO_BLOB_BASE + entry.source}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
          >
            Source: datasheet — Device roles <ExternalLink className="h-3 w-3" />
          </a>
        </section>

        <section>
          <h3 className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Devices · {hosts.length}
            <span className="ml-2 font-normal normal-case tracking-normal">
              Select a device to list its snippets.
            </span>
          </h3>
          <div className="overflow-x-auto rounded-md border border-border">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border bg-surface text-left text-muted-foreground">
                  <th className="px-3 py-1.5 font-medium">Device</th>
                  <th className="px-3 py-1.5 font-medium">Platform</th>
                  <th className="px-3 py-1.5 font-medium">OS</th>
                  {showFolders && <th className="px-3 py-1.5 font-medium">Folders</th>}
                  <th className="px-3 py-1.5 text-right font-medium">Snippets</th>
                </tr>
              </thead>
              <tbody>
                {hosts.map((d) => {
                  const selected = d.key === host?.key;
                  return (
                    <tr
                      key={d.key}
                      className={
                        "border-b border-border last:border-b-0 " +
                        (selected ? "bg-primary/10" : "")
                      }
                    >
                      <td className="px-3 py-1.5">
                        <button
                          type="button"
                          aria-pressed={selected}
                          onClick={() => onSelectDevice(selected ? "" : d.key)}
                          title={
                            selected
                              ? "Show the snippets of every device"
                              : `Show the snippets of ${d.host}`
                          }
                          className="font-mono text-primary hover:underline"
                        >
                          {d.host}
                        </button>
                      </td>
                      <td className="px-3 py-1.5 font-mono text-muted-foreground">{d.platform}</td>
                      <td className="px-3 py-1.5">{d.os === "evo" ? "Junos EVO" : "Junos"}</td>
                      {showFolders && (
                        <td className="px-3 py-1.5 font-mono text-muted-foreground">
                          {d.folders.join(", ")}
                        </td>
                      )}
                      <td className="px-3 py-1.5 text-right tabular-nums text-muted-foreground">
                        {roleSnips.filter((s) => seenOnAny(s, d.devices)).length}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>

        <section>
          <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {host ? (
                <>
                  Snippets on <span className="font-mono normal-case">{host.host}</span> ·{" "}
                  {listSnips.length}
                </>
              ) : (
                <>Snippets for this role · {listSnips.length}</>
              )}
            </h3>
            {host && (
              <button
                type="button"
                onClick={() => onSelectDevice("")}
                className="text-xs text-primary hover:underline"
              >
                Show all devices
              </button>
            )}
            {categories.length > 0 && (
              <div className="ml-auto flex gap-2 text-xs">
                <button
                  type="button"
                  aria-label="Expand all snippet groups"
                  onClick={() => setOpenGroups(new Set(categories.map(([c]) => c)))}
                  className="rounded-md border border-border bg-surface px-2 py-1 font-medium text-muted-foreground hover:text-foreground"
                >
                  Expand all
                </button>
                <button
                  type="button"
                  aria-label="Collapse all snippet groups"
                  onClick={() => setOpenGroups(new Set())}
                  className="rounded-md border border-border bg-surface px-2 py-1 font-medium text-muted-foreground hover:text-foreground"
                >
                  Collapse all
                </button>
              </div>
            )}
          </div>
          {categories.length === 0 ? (
            osKey && listAnyOs.length > 0 ? (
              <OsFilterHint
                osKey={osKey}
                scope={host ? "this device" : "this role"}
                onSetOs={(o) => {
                  refocusList.current = true;
                  onSetOs(o);
                }}
              />
            ) : (
              <p className="text-xs text-muted-foreground">No snippets match your filters.</p>
            )
          ) : (
            <div ref={listRef} className="space-y-1">
              {categories.map(([category, list]) => {
                const isOpen = openGroups.has(category);
                return (
                  <div key={category}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleGroup(category)}
                      className="flex w-full items-center gap-1.5 rounded-md px-1 py-1 text-left text-xs font-semibold text-foreground/90 hover:bg-surface-2"
                    >
                      {isOpen ? (
                        <ChevronDown className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      ) : (
                        <ChevronRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
                      )}
                      {titleize(category)}{" "}
                      <span className="font-normal text-muted-foreground">· {list.length}</span>
                    </button>
                    {isOpen && (
                      <ul className="mb-2 space-y-0.5 pl-5">
                        {list.map((s) => (
                          <li key={s.id} id={`role-snip-${s.id}`}>
                            <button
                              type="button"
                              onClick={() => onSelectSnip(s.id)}
                              className={
                                "flex w-full items-start gap-2 rounded-md px-2 py-1 text-left text-xs hover:bg-surface-2 " +
                                (s.id === focusId ? "bg-primary/10" : "")
                              }
                            >
                              <span className="min-w-0 flex-1">
                                <span className="block truncate font-mono text-[11px] text-primary">
                                  {s.name}
                                </span>
                                <span className="block truncate text-[10px] text-muted-foreground">
                                  {s.topic || "—"}
                                </span>
                              </span>
                              <span
                                className={
                                  "mt-0.5 rounded px-1 py-0.5 text-[9px] font-semibold " +
                                  (s.osKey === "evo"
                                    ? "bg-primary/15 text-primary"
                                    : "bg-surface-2 text-muted-foreground")
                                }
                              >
                                {s.osKey === "evo" ? "EVO" : "Junos"}
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

const JVD_LABEL = new Map(snipBundle.jvds.map((j) => [j.id, j.label]));

// Roles view: snippets of JVDs without device-role data are listed only in the Snips view.
function NoRoleDataNote({ snips, onShow }: { snips: SnipRecord[]; onShow: () => void }) {
  const names = [...new Set(snips.map((s) => JVD_LABEL.get(s.jvd) ?? s.jvd))].join(", ");
  return (
    <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-md border border-dashed border-border px-3 py-2 text-xs text-muted-foreground">
      <span className="flex-1">
        {snips.length} {snips.length === 1 ? "snippet" : "snippets"} from {names} (no device-role
        data yet) {snips.length === 1 ? "is" : "are"} listed in the Snips view.
      </span>
      <button
        type="button"
        onClick={onShow}
        className="rounded-md border border-border bg-surface px-2.5 py-1 font-medium text-foreground/90 hover:border-primary/60"
      >
        Show in Snips
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

/** `journey`: the explorer has its own page, so the rail offers the next portal stages. */
export default function SnipLibrary({ journey = false }: { journey?: boolean } = {}) {
  const allSnips = snipBundle.snips;
  const snipById = useMemo(() => new Map(allSnips.map((s) => [s.id, s])), [allSnips]);

  const [hashState, setHashState] = useState<UrlState>(() =>
    typeof window !== "undefined"
      ? parseHash()
      : { mode: "jvd", view: "roles", q: "", osKey: "", jvd: "", id: "", role: "", device: "" },
  );

  const [mode, setMode] = useState<BrowseMode>(hashState.mode);
  const [jvdView, setJvdView] = useState<"snips" | "roles">(hashState.view);
  const [query, setQuery] = useState<string>(hashState.q);
  const [osKey, setOsKey] = useState<UrlState["osKey"]>(hashState.osKey);
  const [jvdF, setJvdF] = useState<string>(hashState.jvd);
  const [selectedId, setSelectedId] = useState<string>(hashState.id);
  const [selectedRole, setSelectedRole] = useState<string>(hashState.role);
  const [selectedDevice, setSelectedDevice] = useState<string>(hashState.device);
  // Snippet to reveal in the role detail after "Back to role".
  const [roleFocus, setRoleFocus] = useState<string>("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  // Browser history: a user action that changes what is shown (snippet, role, device, view,
  // browse mode, JVD or OS filter) adds an entry. Typing in search, the first write after
  // loading and any change that came from the URL itself (Back/Forward, links) replace it.
  const navIntent = useRef(false);
  const lastNavKey = useRef<string | null>(null);
  const userNav = () => {
    navIntent.current = true;
  };

  // Listen to hashchange (back button etc.)
  useEffect(() => {
    const handler = (e: HashChangeEvent) => {
      navIntent.current = false;
      const next = parseHash();
      const prev = parseHash(new URL(e.oldURL).hash);
      setHashState(next);
      setMode(next.mode);
      setJvdView(next.view);
      setQuery(next.q);
      setOsKey(next.osKey);
      setJvdF(next.jvd);
      setSelectedId(next.id);
      setSelectedRole(next.role);
      setSelectedDevice(next.device);
      // Back from a snippet opened in a role shows it again in the role's list.
      setRoleFocus(prev.id && !next.id && prev.role && prev.role === next.role ? prev.id : "");
    };
    window.addEventListener("hashchange", handler);
    return () => window.removeEventListener("hashchange", handler);
  }, []);

  const roleMode = jvdView === "roles";
  const treeMode: TreeMode = roleMode ? (mode === "usecase" ? "useRole" : "role") : mode;
  // A role detail is shown only in the Roles view, and only for a known role.
  const activeRole =
    roleMode &&
    selectedRole &&
    ROLE_JVDS.get(selectedRole.split(":")[0])?.roles.some(
      (r) => r.key === selectedRole.split(":")[1],
    )
      ? selectedRole
      : "";
  const activeRoleEntry = activeRole ? findRole(activeRole).role : undefined;
  const activeHost = activeRoleEntry
    ? roleHosts(activeRoleEntry.devices).find((h) => h.key === selectedDevice)
    : undefined;
  const activeDevice = activeHost?.key ?? "";

  // Persist state to URL when relevant bits change
  useEffect(() => {
    const state: UrlState = {
      mode,
      view: jvdView,
      q: query,
      osKey,
      jvd: jvdF,
      id: selectedId,
      role: activeRole,
      device: activeDevice,
    };
    const navKey = hashParams(state, false);
    const push = navIntent.current && lastNavKey.current !== null && navKey !== lastNavKey.current;
    navIntent.current = false;
    lastNavKey.current = navKey;
    writeHash(state, push ? "push" : "replace");
  }, [mode, jvdView, query, osKey, jvdF, selectedId, activeRole, activeDevice]);

  const selectSnip = (id: string) => {
    userNav();
    setSelectedId(id);
    setSelectedRole("");
    setSelectedDevice("");
    setRoleFocus("");
  };
  const selectRole = (ref: string) => {
    userNav();
    setSelectedRole(ref);
    setSelectedDevice("");
    setSelectedId("");
    setRoleFocus("");
  };
  const selectDevice = (key: string) => {
    userNav();
    setSelectedDevice(key);
    setSelectedId("");
    setRoleFocus("");
  };
  // A snippet opened from a role (or followed from a snippet opened there) keeps the role and
  // device, so the snippet pane can offer "Back to role".
  const openFromRole = (id: string) => {
    userNav();
    setSelectedId(id);
    setRoleFocus("");
  };
  const backToRole = () => {
    userNav();
    setRoleFocus(selectedId);
    setSelectedId("");
  };
  const openSnipFromDetail = (id: string) => (activeRole ? openFromRole(id) : selectSnip(id));

  // Filter snips → visibleIds
  const visibleSnips = useMemo(
    () =>
      allSnips.filter((s) => {
        if (roleMode && !ROLE_JVDS.has(s.jvd)) return false;
        if (osKey && s.osKey !== osKey) return false;
        if (jvdF && s.jvd !== jvdF) return false;
        if (!matchesQuery(s, query)) return false;
        return true;
      }),
    [allSnips, osKey, jvdF, query, roleMode],
  );
  const visibleIds = useMemo(() => new Set(visibleSnips.map((s) => s.id)), [visibleSnips]);
  // The same snips without the OS filter, to explain an empty result (U8).
  const visibleAnyOs = useMemo(
    () =>
      osKey
        ? allSnips.filter((s) => {
            if (roleMode && !ROLE_JVDS.has(s.jvd)) return false;
            if (jvdF && s.jvd !== jvdF) return false;
            return matchesQuery(s, query);
          })
        : visibleSnips,
    [allSnips, osKey, jvdF, query, roleMode, visibleSnips],
  );
  const setOsFromHint = (o: UrlState["osKey"]) => {
    userNav();
    setOsKey(o);
  };
  // Roles view: what the filters match in JVDs without device-role data (shown in Snips only).
  const noRoleSnips = useMemo(
    () =>
      roleMode
        ? allSnips.filter(
            (s) =>
              !ROLE_JVDS.has(s.jvd) &&
              (!osKey || s.osKey === osKey) &&
              (!jvdF || s.jvd === jvdF) &&
              matchesQuery(s, query),
          )
        : [],
    [allSnips, roleMode, osKey, jvdF, query],
  );
  const showInSnips = () => {
    refocusTree.current = true;
    userNav();
    setJvdView("snips");
  };
  // A search or a JVD filter opens the groups with matches: a search every group, a JVD filter its
  // area and JVD (in Roles down to the roles, in Snips every group).
  const filtering = !!query.trim() || !!jvdF;
  const openDepth = query.trim() ? Infinity : roleMode ? 2 : Infinity;

  const tree = useMemo(() => buildTree(allSnips, treeMode), [allSnips, treeMode]);

  // Groups start collapsed. A search or JVD filter opens the groups with matches, which the user
  // can then close and reopen. While filtering lasts (from the first search or JVD filter until
  // both are cleared): `before` is the tree as it was when it started, restored at the end,
  // `closed` the groups the user closed, which a changed search does not reopen, and `picked` the
  // snippet or role selected (in the same tree) before it started. The restore shows the
  // selection again unless it is that one (`keepTree`): a selection that came with the search, or
  // a tree switched while filtering, is shown.
  const filterSession = useRef<{
    active: boolean;
    before: Set<string> | null;
    closed: Set<string>;
    picked: string;
    keepTree: boolean;
  }>({ active: false, before: null, closed: new Set(), picked: "", keepTree: false });
  const selection = `${treeMode}|${selectedId}|${activeRole}`;
  // The selection of the last committed render (updated after the filtering effect reads it); on
  // the first render none, so a link that opens with a search and a selection counts as one.
  const lastSelection = useRef("\u0000");
  useEffect(() => {
    const session = filterSession.current;
    if (!filtering) {
      if (!session.active) return;
      const before = session.before;
      session.keepTree = selection === session.picked;
      session.active = false;
      session.before = null;
      session.closed = new Set();
      if (before) setExpanded(before);
      return;
    }
    if (!session.active) {
      session.active = true;
      session.picked = lastSelection.current;
    }
    const open = groupsWithMatches(tree, visibleIds, openDepth).filter(
      (id) => !session.closed.has(id),
    );
    setExpanded((prev) => {
      if (!session.before) session.before = prev;
      const missing = open.filter((id) => !prev.has(id));
      return missing.length ? new Set([...prev, ...missing]) : prev;
    });
  }, [filtering, openDepth, tree, visibleIds, selection]);
  useEffect(() => {
    lastSelection.current = selection;
  }, [selection]);

  // Auto-expand the path to the selected snip so it's visible
  useEffect(() => {
    if (!selectedId || filterSession.current.keepTree) return;
    // A snippet opened from a role: expand it under that role rather than its first role.
    const snip = snipById.get(selectedId);
    const inRole =
      !!activeRole &&
      !!snip &&
      rolesForSnip(snip).some((r) => `${snip.jvd}:${r.key}` === activeRole);
    const rolePaths = inRole
      ? findAll(tree, isRole(activeRole)).flatMap(({ path, node }) => {
          const cat = node.children?.find((c) => c.id.endsWith(`:${snip!.category}`));
          return cat ? [[...path, cat.id]] : [];
        })
      : [];
    const paths = rolePaths.length
      ? rolePaths
      : findAll(tree, (n) => !!n.snipIds?.includes(selectedId)).map((h) => h.path);
    openOne(paths);
    // `filtering`: when filtering ends and the tree is restored, show the selection again.
  }, [selectedId, tree, activeRole, snipById, filtering]);

  // Deep links to a role: expand the tree down to that role row.
  useEffect(() => {
    if (!activeRole || filterSession.current.keepTree) return;
    openOne(findAll(tree, isRole(activeRole)).map((h) => h.path.slice(0, -1)));
  }, [activeRole, tree, filtering]);
  // After the two effects above have seen it (they run in this order).
  useEffect(() => {
    filterSession.current.keepTree = false;
  }, [filtering]);

  // The tree row that last had focus (a click or the arrow keys): the user's place in the tree.
  const pickedRow = useRef("");
  // A row can show in several places (a role under each of its JVD's use cases, a snippet under
  // each use case). Nothing changes when one place already shows it. Otherwise open the place
  // that holds the user's row, else the place that is already most open, else the first.
  function openOne(paths: string[][]) {
    if (!paths.length) return;
    const picked = pickedRow.current;
    const holdsPicked = (path: string[]) =>
      !!picked && path.some((id) => picked === id || picked.startsWith(`${id}::`));
    setExpanded((prev) => {
      const ranked = paths
        .map((path, i) => ({
          i,
          closed: path.filter((id) => !prev.has(id)),
          mine: holdsPicked(path),
        }))
        .sort((a, b) =>
          a.closed.length && b.closed.length
            ? Number(b.mine) - Number(a.mine) || a.closed.length - b.closed.length || a.i - b.i
            : a.closed.length - b.closed.length,
        );
      const need = ranked[0].closed;
      return need.length ? new Set([...prev, ...need]) : prev;
    });
  }

  const toggle = (id: string) => {
    // While filtering, remember what the user closed so a changed search keeps it closed.
    const session = filterSession.current;
    if (session.active) {
      if (expanded.has(id)) session.closed.add(id);
      else session.closed.delete(id);
    }
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // Keyboard tree (ARIA tree pattern): one row takes Tab focus; arrows, Home/End and Enter/Space
  // move and act. Rows are read from the DOM, so they follow exactly what is rendered.
  const treeRef = useRef<HTMLDivElement>(null);
  const [treeFocus, setTreeFocus] = useState("");
  useLayoutEffect(() => {
    const t = treeRef.current;
    if (!t || t.querySelector('[role="treeitem"][tabindex="0"]')) return;
    const first = t.querySelector<HTMLElement>('[role="treeitem"]');
    if (first?.dataset.treeKey) setTreeFocus(first.dataset.treeKey);
  }, [tree, expanded, visibleIds, treeFocus, query, jvdF]);
  // The OS hint in the tree pane unmounts once its switch fills the tree; keep focus in the pane.
  const refocusTree = useRef(false);
  useEffect(() => {
    if (!refocusTree.current) return;
    refocusTree.current = false;
    const t = treeRef.current;
    (
      t?.querySelector<HTMLElement>('[role="treeitem"][tabindex="0"]') ??
      t?.querySelector<HTMLElement>('[role="treeitem"]')
    )?.focus();
  }, [visibleSnips]);
  const onTreeFocus = (e: React.FocusEvent) => {
    const key = (e.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]')?.dataset
      .treeKey;
    if (key) pickedRow.current = key;
    if (key && key !== treeFocus) setTreeFocus(key);
  };
  const onTreeKeyDown = (e: React.KeyboardEvent) => {
    const t = treeRef.current;
    const item = (e.target as HTMLElement).closest<HTMLElement>('[role="treeitem"]');
    // Alt/Cmd/Ctrl + arrow are browser shortcuts (Back/Forward); leave them to the browser.
    if (!t || !item || e.altKey || e.metaKey || e.ctrlKey) return;
    const items = [...t.querySelectorAll<HTMLElement>('[role="treeitem"]')];
    const i = items.indexOf(item);
    const key = item.dataset.treeKey ?? "";
    const ariaExpanded = item.getAttribute("aria-expanded");
    const move = (to: HTMLElement | undefined) => {
      if (!to) return;
      setTreeFocus(to.dataset.treeKey ?? "");
      to.focus();
    };
    switch (e.key) {
      case "ArrowDown":
        move(items[i + 1]);
        break;
      case "ArrowUp":
        move(items[i - 1]);
        break;
      case "Home":
        move(items[0]);
        break;
      case "End":
        move(items[items.length - 1]);
        break;
      case "ArrowRight":
        if (ariaExpanded === "false") toggle(key);
        else if (ariaExpanded === "true" && items[i + 1]?.dataset.treeParent === key)
          move(items[i + 1]);
        break;
      case "ArrowLeft":
        if (ariaExpanded === "true") toggle(key);
        else move(items.find((el) => el.dataset.treeKey === item.dataset.treeParent));
        break;
      case "Enter":
      case " ":
        // On an inner button (focused by a mouse click) the button handles the key itself.
        if (e.target !== item) return;
        item.querySelector<HTMLElement>("[data-tree-action]")?.click();
        break;
      default:
        return;
    }
    e.preventDefault();
  };
  const treeLabel = roleMode
    ? mode === "usecase"
      ? "Snippets by use case and device role"
      : "Snippets by device role"
    : mode === "usecase"
      ? "Snippets by use case"
      : "Snippets by JVD";

  const modeToggle = (full = false) => (
    <ModeToggle
      full={full}
      value={mode}
      onChange={(m) => {
        userNav();
        setMode(m);
      }}
    />
  );
  const viewToggle = (full = false) => (
    <JvdViewToggle
      full={full}
      value={jvdView}
      onChange={(v) => {
        userNav();
        setJvdView(v);
      }}
    />
  );

  const expandAll = () => {
    filterSession.current.closed = new Set();
    setExpanded(new Set(collectGroupIds(tree)));
  };
  const collapseAll = () => {
    if (filterSession.current.active) filterSession.current.closed = new Set(collectGroupIds(tree));
    setExpanded(new Set());
  };

  const selectedSnip = selectedId ? snipById.get(selectedId) : null;

  return (
    <section id="snips" className="border-b border-border">
      <div className="mx-auto max-w-7xl px-6 py-24">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-wider text-primary">
              Stage 2 · Explore
            </div>
            <div className="mt-1 flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" />
              <h2 className="text-3xl font-semibold tracking-tight">Config Explorer</h2>
            </div>
            <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
              Explore {snipBundle.counts.total} reusable configuration building blocks extracted from{" "}
              {snipBundle.counts.jvds} JVD libraries. Every snippet includes source lineage,
              reusable variables, glossary context, and links back to its originating JVD.
            </p>
          </div>
        </div>

        {/* Controls */}
        {/* Below 1024 px every control is here; on desktop the navigation controls are in the rail. */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <div className="contents lg:hidden">{modeToggle()}</div>
          <div className="contents lg:hidden">{viewToggle()}</div>
          <OsFilter
            value={osKey}
            onChange={(o) => {
              userNav();
              setOsKey(o);
            }}
          />
          <div className="relative min-w-[16rem] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search the Config Explorer"
              placeholder={`Search ${snipBundle.counts.total.toLocaleString("en-US")} snippets, variables, commands…`}
              className="search-glow h-9 w-full rounded-lg border border-border bg-surface pl-9 pr-9 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary/60 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                aria-label="Clear search"
                onClick={() => setQuery("")}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
          <div
            aria-live="polite"
            className="whitespace-nowrap text-xs tabular-nums text-muted-foreground"
          >
            Showing {visibleSnips.length} of {snipBundle.counts.total}
          </div>
          <div className="flex gap-2 text-xs lg:hidden">
            <button
              onClick={expandAll}
              className="rounded-md border border-border bg-surface px-2.5 py-1.5 font-medium text-muted-foreground hover:text-foreground"
            >
              Expand all
            </button>
            <button
              onClick={collapseAll}
              className="rounded-md border border-border bg-surface px-2.5 py-1.5 font-medium text-muted-foreground hover:text-foreground"
            >
              Collapse all
            </button>
          </div>
        </div>

        {/* Active filter chips (jvd) */}
        {jvdF && (
          <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
            <span>Filtered to JVD:</span>
            <button
              onClick={() => {
                userNav();
                setJvdF("");
              }}
              className="inline-flex items-center gap-1 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-primary hover:border-primary/60"
            >
              {JVD_LABEL.get(jvdF) ?? jvdF}
              <X className="h-3 w-3" />
            </button>
            {!roleMode && !ROLE_JVDS.has(jvdF) && JVD_LABEL.has(jvdF) && (
              <span>No device-role data for this JVD yet, so it opens in the Snips view.</span>
            )}
          </div>
        )}

        {/* Two panes. On desktop the left one is a rail: browse controls, tree and onward links. */}
        <div className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(20rem,24rem)_1fr]">
          {/* Left: rail */}
          <div className="rounded-lg border border-border bg-surface/40 p-3 lg:sticky lg:top-[4.5rem] lg:flex lg:max-h-[calc(100vh-5.5rem)] lg:flex-col">
            <div className="mb-3 hidden space-y-2 border-b border-border pb-3 lg:block">
              {modeToggle(true)}
              {viewToggle(true)}
              <div className="flex justify-end gap-3 px-1 text-[11px] text-muted-foreground">
                <button type="button" onClick={expandAll} className="hover:text-foreground">
                  Expand all
                </button>
                <button type="button" onClick={collapseAll} className="hover:text-foreground">
                  Collapse all
                </button>
              </div>
            </div>
            <div className="max-h-[calc(100vh-12rem)] overflow-y-auto lg:max-h-none lg:min-h-0 lg:flex-1">
              {tree.length === 0 ? (
                <div className="px-2 py-8 text-center text-sm text-muted-foreground">
                  No snips loaded.
                </div>
              ) : (
                visibleSnips.length > 0 && (
                  <div
                    ref={treeRef}
                    role="tree"
                    aria-label={treeLabel}
                    onKeyDown={onTreeKeyDown}
                    onFocus={onTreeFocus}
                  >
                    {tree.map((n) => (
                      <TreeNode
                        key={n.id}
                        node={n}
                        depth={0}
                        parentKey=""
                        focusKey={treeFocus}
                        expanded={expanded}
                        toggle={toggle}
                        selectedId={selectedId}
                        onSelectSnip={selectSnip}
                        selectedRole={activeRole}
                        onSelectRole={selectRole}
                        visibleIds={visibleIds}
                        snipById={snipById}
                      />
                    ))}
                  </div>
                )
              )}
              {visibleSnips.length === 0 &&
                (osKey && visibleAnyOs.length > 0 ? (
                  <div className="mt-4">
                    <OsFilterHint
                      osKey={osKey}
                      scope={jvdF ? "this JVD" : query.trim() ? "this search" : "this view"}
                      onSetOs={(o) => {
                        refocusTree.current = true;
                        setOsFromHint(o);
                      }}
                    />
                  </div>
                ) : roleMode && noRoleSnips.length > 0 ? null : (
                  <div className="mt-4 rounded-md border border-dashed border-border p-6 text-center text-xs text-muted-foreground">
                    No snips match your filters.
                  </div>
                ))}
              {roleMode && noRoleSnips.length > 0 && (
                <NoRoleDataNote snips={noRoleSnips} onShow={showInSnips} />
              )}
            </div>
            {journey && (
              <nav
                aria-label="Next in the journey"
                className="mt-3 hidden border-t border-border pt-3 lg:block"
              >
                <div className="px-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Next in the journey
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  {[
                    { to: href("byoai"), label: "Design", Icon: Sparkles },
                    { to: href("generator"), label: "Build", Icon: Wrench },
                  ].map(({ to, label, Icon }) => (
                    <a
                      key={label}
                      href={to}
                      className="flex items-center gap-2 rounded-md border border-border bg-surface px-2.5 py-2 text-xs font-medium text-foreground/90 hover:border-primary/60 hover:text-primary"
                    >
                      <Icon aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                      {label}
                      <ArrowRight aria-hidden="true" className="ml-auto h-3.5 w-3.5" />
                    </a>
                  ))}
                </div>
              </nav>
            )}
          </div>

          {/* Right: detail. Before a pick the Roles view shows its hint on desktop only. */}
          <div
            className={
              "min-w-0 rounded-lg border border-border bg-surface/40" +
              (roleMode && !selectedSnip && !activeRole ? " hidden lg:block" : "")
            }
          >
            {selectedSnip ? (
              <SnipDetail
                key={selectedSnip.id}
                snip={selectedSnip}
                onSelectSnip={openSnipFromDetail}
                onSelectCrossOs={(id) => {
                  const target = snipById.get(id);
                  if (target && osKey && osKey !== target.osKey) setOsKey(target.osKey);
                  openSnipFromDetail(id);
                }}
                onClose={() => {
                  userNav();
                  if (activeRole) backToRole();
                  else setSelectedId("");
                }}
                back={
                  activeRoleEntry
                    ? {
                        label: `Back to ${activeRoleEntry.label}${activeHost ? ` · ${activeHost.host}` : ""}`,
                        onBack: backToRole,
                      }
                    : undefined
                }
                snipById={snipById}
              />
            ) : activeRole ? (
              <RoleDetail
                key={`${activeRole}:${activeDevice}`}
                roleRef={activeRole}
                device={activeDevice}
                focusId={roleFocus}
                snips={visibleSnips}
                snipsAnyOs={visibleAnyOs}
                osKey={osKey}
                onSetOs={setOsFromHint}
                onSelectSnip={openFromRole}
                onSelectDevice={selectDevice}
                onClose={() => {
                  userNav();
                  setSelectedRole("");
                  setSelectedDevice("");
                }}
              />
            ) : (
              <div className="flex h-full min-h-[16rem] flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <FileCode className="h-10 w-10 text-muted-foreground/50" />
                {roleMode ? (
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Pick a device role — or press{" "}
                      <kbd className="rounded border border-border bg-surface px-1.5 font-mono text-xs">
                        /
                      </kbd>{" "}
                      to search
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Each role lists the devices that play it and the snippets that configure them.
                    </p>
                  </div>
                ) : (
                  <div>
                    <p className="text-sm font-medium text-foreground">Pick a snip to view</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Browse by{" "}
                      <span className="font-medium text-foreground/80">
                        {BROWSE_MODES.find((m) => m.id === mode)?.label}
                      </span>{" "}
                      in the tree, or search above.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// Groups above `depth` that hold at least one visible snip.
function groupsWithMatches(
  tree: GroupNode[],
  visible: Set<string>,
  depth: number,
  out: string[] = [],
): string[] {
  if (depth <= 0) return out;
  for (const n of tree) {
    if (!visibleCountOf(n, visible)) continue;
    out.push(n.id);
    if (n.children) groupsWithMatches(n.children, visible, depth - 1, out);
  }
  return out;
}

// Every node `hit` matches, with its path of node ids (root first); matched nodes are not searched.
function findAll(
  tree: GroupNode[],
  hit: (n: GroupNode) => boolean,
  trail: string[] = [],
  out: { path: string[]; node: GroupNode }[] = [],
): { path: string[]; node: GroupNode }[] {
  for (const n of tree) {
    const path = [...trail, n.id];
    if (hit(n)) out.push({ path, node: n });
    else if (n.children) findAll(n.children, hit, path, out);
  }
  return out;
}

// Role rows of role `ref` ("<jvd>:<key>").
const isRole = (ref: string) => (n: GroupNode) =>
  !!n.roleRef && `${n.roleRef.jvd}:${n.roleRef.key}` === ref;
