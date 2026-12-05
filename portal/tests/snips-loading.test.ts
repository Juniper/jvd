// The Vite build ships the snippet records as a separate file that lib/snips.ts fetches
// (vite-snips-split.ts); bun test imports them with the rest of the library. These tests put the
// library back in its not-yet-loaded state and check the loading contract and search while loading.
import { afterAll, describe, expect, test } from "bun:test";
import {
  SnipsLoadError,
  loadSnips,
  resetSnipsForTest,
  snipBundle,
  snipsError,
  snipsLoaded,
} from "../src/lib/snips";
import { isSearchPartial, searchAll, searchJvdIds } from "../src/lib/search";

const ALL = snipBundle.snips;
const URL = "test://snips-data.json";
const serve = (snips: unknown, ok = true, status = 200) => ({
  ok,
  status,
  json: async () => ({ snips }),
});

afterAll(async () => {
  resetSnipsForTest(URL, async () => serve(ALL));
  await loadSnips();
});

describe("search while the snippet records load", () => {
  test("is partial, and the corpus built without them is not kept", async () => {
    resetSnipsForTest(URL, async () => serve(ALL));
    expect(isSearchPartial()).toBe(true);
    const partial = searchAll("maximum-static-sids");
    expect(partial.some((h) => h.kind === "snip")).toBe(false);
    const partialIds = searchJvdIds("maximum-static-sids");

    await loadSnips();
    expect(isSearchPartial()).toBe(false);
    const full = searchAll("maximum-static-sids");
    expect(full.filter((h) => h.kind === "snip").length).toBeGreaterThan(0);
    // A design that matches only by its snippets appears once they have loaded.
    expect(partialIds?.has("srv6_core_edge")).toBe(false);
    expect(searchJvdIds("maximum-static-sids")?.has("srv6_core_edge")).toBe(true);
  });
});

describe("loadSnips", () => {
  test("fetches once for concurrent and later calls", async () => {
    let calls = 0;
    resetSnipsForTest(URL, async () => {
      calls++;
      return serve(ALL);
    });
    expect(snipsLoaded()).toBe(false);
    expect(snipBundle.snips).toHaveLength(0);
    const a = loadSnips();
    const b = loadSnips();
    expect(b).toBe(a);
    await Promise.all([a, b]);
    await loadSnips();
    expect(calls).toBe(1);
    expect(snipsLoaded()).toBe(true);
    expect(snipBundle.snips).toHaveLength(snipBundle.counts.total);
  });

  test("a failed fetch rejects with the status, keeps the library unloaded, and can be retried", async () => {
    let fail = true;
    resetSnipsForTest(URL, async () => (fail ? serve(undefined, false, 404) : serve(ALL)));
    const err = await loadSnips().catch((e: unknown) => e);
    expect(err).toBeInstanceOf(SnipsLoadError);
    expect((err as SnipsLoadError).status).toBe(404);
    expect(snipsError()).toBe(err as SnipsLoadError);
    expect(snipsLoaded()).toBe(false);
    expect(snipBundle.snips).toHaveLength(0);

    fail = false;
    await loadSnips();
    expect(snipsLoaded()).toBe(true);
    expect(snipsError()).toBeNull();
  });

  test("an incomplete payload is an error, not a smaller library", async () => {
    resetSnipsForTest(URL, async () => serve(ALL.slice(1)));
    const err = await loadSnips().catch((e: unknown) => e);
    expect(err).toBeInstanceOf(SnipsLoadError);
    expect((err as Error).message).toContain(`of ${snipBundle.counts.total} snippets`);
    expect(snipsLoaded()).toBe(false);
  });
});
