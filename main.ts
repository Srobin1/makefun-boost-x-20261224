// Prints the four quote links entered for the 24 December 2026 round
// of the daily Boost X bounty on make.fun, straight from POSTS.json.
// Node 22 standard library only; no network, no dependencies.

import { readFileSync } from "node:fs";

const manifestPath = new URL("./POSTS.json", import.meta.url);
const data = JSON.parse(readFileSync(manifestPath, "utf8")) as {
  posts?: unknown;
};

const rawPosts = Array.isArray(data.posts) ? data.posts : [];
const postLinks = rawPosts.filter(
  (post): post is string => typeof post === "string" && post.startsWith("http"),
);

if (postLinks.length === 0) {
  console.error("POSTS.json holds no post links yet.");
  process.exit(1);
}

console.log(`make.fun Boost X, round of 24 Dec 2026: ${postLinks.length} post(s)`);
postLinks.forEach((postLink, index) => {
  console.log(`[${index + 1}] ${postLink}`);
});
console.log("Closes 03:00 on 26 Dec 2026, Asia/Bangkok.");
