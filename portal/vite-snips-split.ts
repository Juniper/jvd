import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import type { Plugin } from "vite";

// Keeps the snippet records out of the app bundle.
//
// src/lib/snips.ts imports src/data/snips.json (about 50 MB, almost all of it the `snips`
// array). For that importer only, this plugin serves a module with everything except the
// records, plus `dataUrl`, the address the app fetches the records from (lib/snips.ts
// `loadSnips`):
//   - build: the records are emitted as assets/snips-data-<content hash>.json, so the file name
//     changes only when the library changes;
//   - dev: a middleware serves the current records at a fixed address.
// bun test does not run Vite plugins: tests import the full JSON, records included.

const VIRTUAL_ID = "\0jvd-snips-meta";
const DEV_PATH = "@jvd/snips-data.json";

export function snipsSplit(): Plugin {
  let root = process.cwd();
  let base = "/";
  let command: "build" | "serve" = "build";
  const dataFile = () => path.resolve(root, "src/data/snips.json");

  let devCache: { mtimeMs: number; payload: string } | null = null;
  const devPayload = () => {
    const { mtimeMs } = fs.statSync(dataFile());
    if (devCache?.mtimeMs !== mtimeMs) {
      const { snips } = JSON.parse(fs.readFileSync(dataFile(), "utf8"));
      devCache = { mtimeMs, payload: JSON.stringify({ snips }) };
    }
    return devCache.payload;
  };

  return {
    name: "jvd-snips-split",
    enforce: "pre",
    configResolved(config) {
      root = config.root;
      base = config.base;
      command = config.command;
    },
    resolveId(source, importer) {
      if (!importer || !/[\\/]src[\\/]lib[\\/]snips\.ts$/.test(importer)) return null;
      if (!/(^|[\\/])data[\\/]snips\.json$/.test(source)) return null;
      return VIRTUAL_ID;
    },
    load(id) {
      if (id !== VIRTUAL_ID) return null;
      this.addWatchFile(dataFile());
      const { snips, ...meta } = JSON.parse(fs.readFileSync(dataFile(), "utf8"));
      let dataUrl: string;
      if (command === "build") {
        const payload = JSON.stringify({ snips });
        const hash = crypto.createHash("sha256").update(payload).digest("hex").slice(0, 8);
        const fileName = `assets/snips-data-${hash}.json`;
        this.emitFile({ type: "asset", fileName, source: payload });
        dataUrl = base + fileName;
      } else {
        dataUrl = base + DEV_PATH;
      }
      return `export default ${JSON.stringify({ ...meta, snips: [], dataUrl })};`;
    },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split("?")[0] !== base + DEV_PATH) return next();
        res.setHeader("Content-Type", "application/json");
        res.end(devPayload());
      });
    },
  };
}
