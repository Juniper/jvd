import { useEffect, type ReactNode } from "react";
import { Loader2, RotateCcw, TriangleAlert } from "lucide-react";
import { loadSnips, snipBundle, snipsError, useSnipsReady } from "@/lib/snips";

const ignore = () => {};

/**
 * Renders `children` once the snippet records have loaded; until then a loading panel, and a
 * retry panel if the load fails. `what` names the tool in the messages, e.g. "Config Explorer".
 * `section` wraps the panels in a page section, for a child that is itself a whole section.
 */
export function SnipsGate({
  what,
  section = false,
  children,
}: {
  what: string;
  section?: boolean;
  children: ReactNode;
}) {
  const state = useSnipsReady();
  useEffect(() => {
    loadSnips().catch(ignore);
  }, []);
  if (state === "ready") return <>{children}</>;
  const panel =
    state === "error" ? <SnipsErrorPanel what={what} /> : <SnipsLoadingPanel what={what} />;
  if (!section) return panel;
  return (
    <section className="border-b border-border" aria-busy={state === "loading"}>
      <div className="mx-auto max-w-7xl px-6 py-24">{panel}</div>
    </section>
  );
}

function SnipsLoadingPanel({ what }: { what: string }) {
  return (
    <div
      role="status"
      className="mt-8 flex min-h-[40vh] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-border p-12 text-center"
    >
      <Loader2
        aria-hidden="true"
        className="h-6 w-6 animate-spin text-primary motion-reduce:animate-none"
      />
      <div className="text-sm font-medium text-foreground">Loading the {what}…</div>
      <div className="text-xs text-muted-foreground">
        Fetching {snipBundle.counts.total.toLocaleString("en-US")} validated snippets from{" "}
        {snipBundle.counts.jvds} JVD libraries.
      </div>
    </div>
  );
}

function SnipsErrorPanel({ what }: { what: string }) {
  return (
    <div
      role="alert"
      className="mt-8 flex min-h-[40vh] flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-amber-500/40 p-12 text-center"
    >
      <TriangleAlert aria-hidden="true" className="h-6 w-6 text-amber-600 dark:text-amber-400" />
      <div className="text-sm font-medium text-foreground">
        The {what} could not load its snippet library.
      </div>
      <div className="max-w-md text-xs text-muted-foreground">{snipsError()?.message}</div>
      <button
        type="button"
        onClick={() => loadSnips().catch(ignore)}
        className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:border-primary/60"
      >
        <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
        Try again
      </button>
    </div>
  );
}
