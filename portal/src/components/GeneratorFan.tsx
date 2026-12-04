// The Service Generator's services as a fan: each family fans out into its technologies (or, for a
// role-based family, its roles), and they all lead into the options the JVD validated. Everything
// comes from the Generator's catalog. Each family node opens the Service Generator; hovering or
// focusing one highlights its paths.
import { useId, useState, type CSSProperties } from "react";
import type { GenCatalog } from "@/lib/generator";
import type { GeneratorCatalogFacts } from "@/lib/generatorCatalog";
import maasCatalog from "@/data/generator/metro_as_a_service.json";

type Family = GeneratorCatalogFacts["families"][number];

// Drawing geometry in viewBox units; the drawing scales with its column. The Options panel is
// HTML laid over the right-hand part, where the paths end.
const W = 1100;
const ROW = 30;
const GAP = 12;
const PAD = 8;
const FAM = { w: 210, h: 48 };
const ITEM = { x: 290, w: 240, h: 22 };
const RAIL = { x: 640, w: 460 };
const FOOTER = "Configuration rendered from the validated JVD snippet library.";

// Transport colors: the colored VRF route-export policies (per OS) and PWHT's color communities.
const CATALOG = maasCatalog as unknown as GenCatalog;
const TRANSPORT_COLORS = [
  ...new Set([
    ...Object.entries(CATALOG.routePolicySnips ?? {})
      .filter(([os]) => !os.startsWith("_"))
      .flatMap(([, byColor]) => Object.keys(byColor ?? {})),
    ...CATALOG.families.flatMap((f) => Object.keys(f.colorComms ?? {})),
  ]),
];

// How catalog keys and labels read on the page (tests/generator-catalog.test.ts checks each one).
const SHOWN: Record<string, string> = {
  "color-blind": "Color-agnostic",
  "color-aware": "Color-aware",
  gold: "Gold",
  bronze: "Bronze",
  "single-homed": "Single-homed",
  multihomed: "Multihomed (all-active ESI)",
  "VLAN map (S-VLAN push/pop)": "S-VLAN map",
};
const shown = (key: string) => SHOWN[key] ?? key;

type Brick = { label: string; qualifier?: string; chips: string[]; note?: string; wide?: boolean };

const byRole = (f: Family) => f.deployments.length === 0;
const itemsOf = (f: Family) => (byRole(f) ? f.roles : f.deployments);
const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const badge = (f: Family) =>
  byRole(f) ? plural(f.roles.length, "role", "roles") : String(f.deployments.length);
const countText = (f: Family) =>
  byRole(f)
    ? plural(f.roles.length, "role", "roles")
    : plural(f.deployments.length, "technology", "technologies");
// What a screen reader announces for a family on the drawing, e.g.
// "E-Line (Point-to-Point): 7 technologies — EVPN-VPWS, …".
const summary = (f: Family) =>
  `${f.label} (${f.tagline}): ${countText(f)} — ${itemsOf(f).join(", ")}`;
const pct = (v: number) => `${(v * 100).toFixed(3)}%`;
const curve = (x1: number, y1: number, x2: number, y2: number) => {
  const dx = (x2 - x1) / 2;
  return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
};
const fade = "transition-opacity duration-200 motion-reduce:transition-none";

export default function GeneratorFan({
  facts,
  href,
}: {
  facts: GeneratorCatalogFacts;
  href: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const uid = useId();
  const families = facts.families.filter((f) => itemsOf(f).length > 0);
  const bricks: Brick[] = [
    {
      label: "Tier",
      chips: facts.tiers,
      note: "With CoS: 802.1p BA classifiers + rewrite",
      wide: true,
    },
    { label: "UNI policing", qualifier: "TrTCM", chips: facts.optionGroups.policing },
    { label: "Transport color", chips: TRANSPORT_COLORS },
    { label: "Homing", chips: facts.optionGroups.homing },
    { label: "UNI VLAN", chips: facts.optionGroups.uniVlan },
  ];

  let y = PAD;
  const laid = families.map((f) => {
    const rows = itemsOf(f).map((label) => {
      const row = { label, y };
      y += ROW;
      return row;
    });
    const mid = (rows[0].y + rows[rows.length - 1].y + ITEM.h) / 2;
    y += GAP;
    return { f, rows, mid };
  });
  if (laid.length === 0) return null;
  // The Options panel spans exactly the fan: from its highest to its lowest node or pill.
  const top = Math.min(...laid.flatMap(({ rows, mid }) => [rows[0].y, mid - FAM.h / 2]));
  const bottom = Math.max(
    ...laid.flatMap(({ rows, mid }) => [rows[rows.length - 1].y + ITEM.h, mid + FAM.h / 2]),
  );
  const vbY = top - PAD;
  const H = bottom - top + 2 * PAD;
  const railMid = (top + bottom) / 2;

  return (
    <div className="mt-6 max-w-5xl">
      <div className="relative hidden lg:block">
        <svg
          viewBox={`0 ${vbY} ${W} ${H}`}
          className="block h-auto w-full"
          aria-hidden="true"
          focusable="false"
        >
          {laid.map(({ f, rows, mid }) => {
            const on = active === f.label;
            const line = on ? "stroke-primary" : "stroke-foreground/15";
            return (
              <g
                key={f.label}
                className={`${fade} ${active && !on ? "opacity-20" : "opacity-100"}`}
              >
                {rows.map((r) => {
                  const cy = r.y + ITEM.h / 2;
                  return (
                    <g key={r.label}>
                      <path
                        d={curve(FAM.w, mid, ITEM.x, cy)}
                        className={line}
                        fill="none"
                        strokeWidth={on ? 2 : 1.2}
                      />
                      <path
                        d={curve(ITEM.x + ITEM.w, cy, RAIL.x, railMid)}
                        className={line}
                        fill="none"
                        strokeWidth={on ? 2 : 1.2}
                      />
                      <rect
                        x={ITEM.x}
                        y={r.y}
                        width={ITEM.w}
                        height={ITEM.h}
                        rx={12}
                        className={`fill-surface ${on ? "stroke-primary" : "stroke-border"}`}
                        strokeDasharray={byRole(f) ? "4 3" : undefined}
                      />
                      <text x={ITEM.x + 14} y={cy + 4.5} fontSize={13} className="fill-foreground">
                        {r.label}
                      </text>
                      {byRole(f) && (
                        <text
                          x={ITEM.x + ITEM.w - 12}
                          y={cy + 4}
                          fontSize={10}
                          textAnchor="end"
                          letterSpacing="0.06em"
                          className="fill-muted-foreground"
                        >
                          ROLE
                        </text>
                      )}
                    </g>
                  );
                })}
                <rect
                  x={0}
                  y={mid - FAM.h / 2}
                  width={FAM.w}
                  height={FAM.h}
                  rx={12}
                  strokeWidth={on ? 2.5 : 1.5}
                  className="fill-primary/15 stroke-primary"
                />
                <text x={16} y={mid - 3} fontSize={16} fontWeight={600} className="fill-primary">
                  {f.label}
                  <tspan
                    fontWeight={400}
                    className="fill-muted-foreground"
                  >{` · ${badge(f)}`}</tspan>
                </text>
                <text x={16} y={mid + 14} fontSize={11} className="fill-muted-foreground">
                  {f.tagline}
                </text>
              </g>
            );
          })}
        </svg>
        {/* Each family node opens the Service Generator; its summary is the link's description. */}
        {laid.map(({ f, mid }, i) => (
          <a
            key={f.label}
            href={href}
            aria-label={`Open the Service Generator – ${f.label}`}
            aria-describedby={`${uid}-${i}`}
            onMouseEnter={() => setActive(f.label)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(f.label)}
            onBlur={() => setActive(null)}
            className="absolute left-0 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            style={{
              top: pct((mid - FAM.h / 2 - vbY) / H),
              width: pct(FAM.w / W),
              height: pct(FAM.h / H),
            }}
          />
        ))}
        {laid.map(({ f }, i) => (
          <span key={f.label} id={`${uid}-${i}`} hidden>
            {summary(f)}
          </span>
        ))}
        <OptionsPanel
          bricks={bricks}
          grid="grid-cols-2"
          className="absolute"
          style={{
            left: pct(RAIL.x / W),
            width: pct(RAIL.w / W),
            top: pct((top - vbY) / H),
            height: pct((bottom - top) / H),
          }}
        />
      </div>

      {/* Smaller screens: the same content as a stacked list. */}
      <div className="space-y-4 lg:hidden">
        {families.map((f) => (
          <div key={f.label}>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="text-[15px] font-semibold text-primary">
                {f.label}
                <span className="font-normal text-muted-foreground">{` · ${badge(f)}`}</span>
              </span>
              <span className="text-[11px] text-muted-foreground">{f.tagline}</span>
            </div>
            <ul
              aria-label={`${f.label}: ${countText(f)}`}
              className="mt-1.5 flex flex-wrap gap-1.5"
            >
              {itemsOf(f).map((item) => (
                <li
                  key={item}
                  className={`whitespace-nowrap rounded-full border bg-surface px-2.5 py-0.5 text-xs text-foreground ${byRole(f) ? "border-dashed" : ""}`}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <OptionsPanel bricks={bricks} grid="grid-cols-1 sm:grid-cols-2" />
      </div>
    </div>
  );
}

// The options the JVD validated, as bricks: a label and the choices, then the footer.
function OptionsPanel({
  bricks,
  grid,
  className = "",
  style,
}: {
  bricks: Brick[];
  grid: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`flex flex-col rounded-xl border border-border bg-surface p-3 ${className}`}
      style={style}
    >
      <div className="text-[13px] font-semibold text-foreground">
        Options{" "}
        <span className="text-[11px] font-normal text-muted-foreground">
          where the JVD validated them
        </span>
      </div>
      <div className={`mt-2 grid flex-1 content-evenly gap-2 ${grid}`}>
        {bricks.map((b) => (
          <div
            key={b.label}
            className={`rounded-lg border border-border/70 bg-background/40 px-2.5 py-2 ${b.wide ? "col-span-full" : ""}`}
          >
            <div className="text-[10px] text-muted-foreground">
              <span className="font-semibold uppercase tracking-wider">{b.label}</span>
              {b.qualifier && ` (${b.qualifier})`}
            </div>
            <ul aria-label={b.label} className="mt-1.5 flex flex-wrap gap-1.5">
              {b.chips.map((c) => (
                <li
                  key={c}
                  className="whitespace-nowrap rounded-full border border-border bg-surface px-2 py-0.5 text-[11px] leading-tight text-foreground"
                >
                  {shown(c)}
                </li>
              ))}
            </ul>
            {b.note && <p className="mt-1 text-[10.5px] text-muted-foreground">{b.note}</p>}
          </div>
        ))}
      </div>
      <p className="mt-2 border-t border-border pt-2 text-[11px] text-muted-foreground">{FOOTER}</p>
    </div>
  );
}
