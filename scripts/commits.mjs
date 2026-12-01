// Writes src/content/commits.json from this repo's git log: commits per day
// with the first line of each message. Days are author dates converted to
// SITE_TIMEZONE, the same zone the page uses for "today".
// The page reads the file and never runs git itself.
// Not part of the build. Run it locally with npm run graph and commit the result.
import { execFileSync } from "node:child_process";
import { existsSync, writeFileSync } from "node:fs";
import { siteDayKey } from "../src/lib/config/timezone.mjs";

const OUT = new URL("../src/content/commits.json", import.meta.url);
const MAX_MESSAGES = 5;

let log;
try {
  // Exact instants with their offset; the day is worked out in SITE_TIMEZONE below
  log = execFileSync("git", ["log", "--date=iso-strict", "--format=%ad%x1f%s"], {
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
} catch (error) {
  // No git (or no history) where the build runs: keep the committed file
  console.warn(`commits: git log failed, keeping the existing file. ${error.message}`);
  if (!existsSync(OUT)) writeFileSync(OUT, JSON.stringify({ days: {} }, null, 2) + "\n");
  process.exit(0);
}

const days = {};
// git log is newest first; reverse so each day lists its commits in the order they happened
for (const line of log.trim().split("\n").reverse()) {
  if (!line) continue;
  const [date, subject = ""] = line.split("\x1f");
  const key = siteDayKey(new Date(date));
  const day = (days[key] ??= { count: 0, messages: [] });
  day.count += 1;
  if (day.messages.length < MAX_MESSAGES) day.messages.push(subject.trim());
}

const sorted = Object.fromEntries(Object.entries(days).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(OUT, JSON.stringify({ days: sorted }, null, 2) + "\n");
console.log(`commits: wrote ${Object.keys(sorted).length} days to src/content/commits.json`);
