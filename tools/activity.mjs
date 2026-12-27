// Only fetch public data. Never use the owner's authenticated, private calendar.
import { writeFileSync } from "node:fs";
async function get(url, json = true) {
  const headers = { "User-Agent": "ssdalai-portfolio" };
  if (
    url.startsWith("https://api.github.com/users/") &&
    process.env.ACTIONS_REPO_TOKEN
  )
    headers.Authorization = "Bearer " + process.env.ACTIONS_REPO_TOKEN;
  const r = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
  if (!r.ok) throw Error(url + " " + r.status);
  return json ? r.json() : r.text();
}
const user = "ssdalai";
const repos = await get(
  "https://api.github.com/users/" + user + "/repos?per_page=100&sort=pushed",
);
const html = await get(
  "https://github.com/users/" + user + "/contributions",
  false,
);
const counts = new Map(
  [
    ...html.matchAll(
      /for="(contribution-day-[^"]+)"[^>]*>(No|[\d,]+) contributions? on/g,
    ),
  ].map((m) => [m[1], Number(m[2].replaceAll(",", "")) || 0]),
);
const days = [
  ...html.matchAll(
    /<td [^>]*data-date="([\d-]+)"[^>]*id="([^"]+)"[^>]*data-level="([0-4])"/g,
  ),
]
  .map(([, date, id, level]) => [date, +level, counts.get(id)])
  .sort(([a], [b]) => a.localeCompare(b));
if (days.length < 350 || days.some((d) => d[2] == null))
  throw Error("Incomplete contribution calendar");
const own = repos.filter((r) => !r.fork && !r.private);
const languages = {};
for (const r of own)
  if (r.language) languages[r.language] = (languages[r.language] || 0) + 1;
const recent = own
  .slice(0, 3)
  .map(({ name, pushed_at }) => [name, pushed_at.slice(0, 10)]);
const snapshot = {
  updated: new Date().toISOString(),
  count: repos.length,
  languages,
  recent,
  days,
};
try {
  const profile = (
    await get("https://codeforces.com/api/user.info?handles=ssdalai_2002")
  ).result[0];
  if (
    profile.handle === "ssdalai_2002" &&
    profile.lastName === "Dalai" &&
    profile.rating
  )
    snapshot.codeforces = profile.rating;
} catch {
  console.warn("Codeforces unavailable");
}
writeFileSync("activity.json", JSON.stringify(snapshot) + "\n");
console.log(
  snapshot.count,
  recent,
  days.length,
  days.reduce((a, d) => a + d[2], 0),
);
