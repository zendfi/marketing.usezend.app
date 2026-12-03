// Copies the handbook from ../docs/marketing into ./content before dev and build.
// docs/marketing stays the place to edit. ./content is committed so hosts that only see this
// folder (Vercel with this folder as the project, or this folder as its own repo) can build.
// If ../docs/marketing isn't there (as on those hosts), the committed ./content is used as is.

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(dirname(fileURLToPath(import.meta.url)));
const src = join(here, "..", "docs", "marketing");
const dest = join(here, "content");

if (existsSync(src)) {
  const files = readdirSync(src).filter((f) => f.endsWith(".md"));
  rmSync(dest, { recursive: true, force: true });
  mkdirSync(dest, { recursive: true });
  for (const f of files) cpSync(join(src, f), join(dest, f));
  console.log(`handbook: copied ${files.length} files from docs/marketing`);
} else if (existsSync(join(dest, "README.md"))) {
  console.log("handbook: docs/marketing not found, using the committed content/");
} else {
  console.error("handbook: no content. Run `npm run sync` from the repo, then commit content/.");
  process.exit(1);
}
