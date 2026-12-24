// Boost X daily round 2026-12-24 entry helper.
// Reads POSTS.json next to this file and prints the entered post links,
// one per line, so the manifest can be eyeballed before submission.
// Node 22 standard library only; no network, no dependencies.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const manifestPath = join(here, "POSTS.json");
const raw = readFileSync(manifestPath, "utf8");
const manifest = JSON.parse(raw) as { posts?: unknown };

if (!Array.isArray(manifest.posts)) {
  console.error("POSTS.json must hold a posts array");
  process.exit(1);
}

const links = manifest.posts.filter(
  (entry): entry is string => typeof entry === "string" && entry.length > 0,
);

console.log(`entered posts: ${links.length}`);
for (const link of links) {
  console.log(link);
}
