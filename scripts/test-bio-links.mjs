import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

import "./register-alias.mjs";

const dir = await mkdtemp(path.join(tmpdir(), "bio-links-"));
process.env.BIO_LINKS_DIR = dir;
delete process.env.NETLIFY_BLOBS_CONTEXT;

const {
  BAE_IG_PATH,
  BAE_IG_SOURCE,
  BIO_APPS,
  BIO_LINKS,
  bioPagePath,
  campaignToken,
  iosCampaignUrl,
  sanitizeCampaignToken,
  storeClickPath,
  storeDestination,
} = await import("../src/config/bioLinks.ts");
const {
  cleanDay,
  eachDate,
  emptyDay,
  isPrefetchRequest,
  parisDate,
  resolveRange,
  shouldCountVisit,
  sourceFromCookie,
} = await import("../src/server/bioCounts.ts");
const { loadReport, recordClick, recordVisit } = await import("../src/server/bioStore.ts");

assert.equal(BIO_APPS[0].id, "truth");
assert.equal(BIO_APPS[1].id, "bae");
const truth = BIO_APPS.find((app) => app.id === "truth");
const bae = BIO_APPS.find((app) => app.id === "bae");
assert.equal(truth.ios, "https://apps.apple.com/fr/app/v%C3%A9rit%C3%A9-ou-v%C3%A9rit%C3%A9/id6480046704");
assert.equal(bae.ios, "https://apps.apple.com/fr/app/bae-jeu-de-couple/id1574150149");
assert.equal(truth.android, null);
assert.equal(bae.android, null);
assert.equal(storeDestination("truth", "ios"), truth.ios);
assert.equal(storeDestination("bae", "android"), null);
assert.equal(storeClickPath("bae", "ios"), "/go/out?app=bae&store=ios");
assert.equal(storeClickPath("truth", "ios", "ig"), "/go/out?app=truth&store=ios&src=ig");
assert.equal(storeClickPath("bae", "ios", "direct"), "/go/out?app=bae&store=ios");
assert.equal(bioPagePath("tt"), "/liens?src=tt");
assert.equal(bioPagePath("direct"), "/liens");
assert.deepEqual(
  Object.values(BIO_LINKS).map((link) => link.path),
  ["/go/ig", "/go/fb", "/go/tt", "/go/yt"],
);
assert.equal(BAE_IG_SOURCE, "bae-ig");
assert.equal(BAE_IG_PATH, "/go/bae-ig");
assert.equal(storeDestination("bae", "ios"), bae.ios);

assert.equal(sanitizeCampaignToken("go_bae-ig<script>"), "go_bae_igscript");
assert.equal(sanitizeCampaignToken("a".repeat(50)).length, 40);
assert.equal(campaignToken("ig"), "go_ig");
assert.equal(campaignToken("fb"), "go_fb");
assert.equal(campaignToken("tt"), "go_tt");
assert.equal(campaignToken("yt"), "go_yt");
assert.equal(campaignToken("direct"), "go_direct");
assert.equal(campaignToken("bae-ig"), "go_bae_ig");
assert.equal(campaignToken("nope"), "go_direct");
assert.equal(campaignToken("ig;drop"), "go_direct");
assert.equal(
  iosCampaignUrl("truth", "ig"),
  "https://apps.apple.com/app/apple-store/id6480046704?pt=128359879&ct=go_ig&mt=8",
);
assert.equal(
  iosCampaignUrl("truth", "fb"),
  "https://apps.apple.com/app/apple-store/id6480046704?pt=128359879&ct=go_fb&mt=8",
);
assert.equal(
  iosCampaignUrl("truth", "tt"),
  "https://apps.apple.com/app/apple-store/id6480046704?pt=128359879&ct=go_tt&mt=8",
);
assert.equal(
  iosCampaignUrl("truth", "yt"),
  "https://apps.apple.com/app/apple-store/id6480046704?pt=128359879&ct=go_yt&mt=8",
);
assert.equal(
  iosCampaignUrl("truth", "direct"),
  "https://apps.apple.com/app/apple-store/id6480046704?pt=128359879&ct=go_direct&mt=8",
);
assert.equal(
  iosCampaignUrl("bae", "ig"),
  "https://apps.apple.com/app/apple-store/id1574150149?pt=128359879&ct=go_ig&mt=8",
);
assert.equal(
  iosCampaignUrl("bae", "bae-ig"),
  "https://apps.apple.com/app/apple-store/id1574150149?pt=128359879&ct=go_bae_ig&mt=8",
);
assert.equal(
  iosCampaignUrl("bae", undefined),
  "https://apps.apple.com/app/apple-store/id1574150149?pt=128359879&ct=go_direct&mt=8",
);
for (const source of ["ig", "fb", "tt", "yt", "direct", "bae-ig", "???", ""]) {
  const ct = campaignToken(source);
  assert.match(ct, /^[A-Za-z0-9_]+$/);
  assert.ok(ct.length <= 40);
}

assert.equal(parisDate(new Date("2026-11-30T22:30:00Z")), "2026-11-30");
assert.equal(parisDate(new Date("2026-11-30T23:30:00Z")), "2026-12-01");
assert.equal(parisDate(new Date("2026-07-15T21:30:00Z")), "2026-07-15");
assert.equal(parisDate(new Date("2026-07-15T22:30:00Z")), "2026-07-16");

assert.deepEqual(resolveRange({}, "2026-11-30"), { from: "2026-11-17", to: "2026-11-30" });
assert.deepEqual(resolveRange({ date: "2026-11-30" }, "2026-12-01"), { from: "2026-11-30", to: "2026-11-30" });
assert.equal(resolveRange({ date: "2026-02-31" }, "2026-11-30"), null);
assert.equal(resolveRange({ from: "2026-12-02", to: "2026-12-01" }, "2026-12-01"), null);
assert.equal(resolveRange({ from: "2026-01-01", to: "2026-05-01" }, "2026-05-01"), null);
assert.deepEqual(eachDate("2026-11-30", "2026-12-02"), ["2026-11-30", "2026-12-01", "2026-12-02"]);

assert.equal(shouldCountVisit({ method: "GET", prefetch: false, seen: undefined, source: "ig" }), true);
assert.equal(shouldCountVisit({ method: "GET", prefetch: false, seen: "ig", source: "ig" }), false);
assert.equal(shouldCountVisit({ method: "GET", prefetch: false, seen: "ig", source: "fb" }), true);
assert.equal(shouldCountVisit({ method: "HEAD", prefetch: false, seen: undefined, source: "ig" }), false);
assert.equal(shouldCountVisit({ method: "HEAD", prefetch: false, seen: undefined, source: "bae-ig" }), false);
assert.equal(shouldCountVisit({ method: "GET", prefetch: false, seen: undefined, source: "bae-ig" }), true);
assert.equal(shouldCountVisit({ method: "GET", prefetch: false, seen: "bae-ig", source: "bae-ig" }), false);
assert.equal(shouldCountVisit({ method: "GET", prefetch: false, seen: "bae-ig", source: "ig" }), true);
assert.equal(shouldCountVisit({ method: "GET", prefetch: true, seen: undefined, source: "ig" }), false);
assert.equal(isPrefetchRequest(new Headers({ purpose: "prefetch" })), true);
assert.equal(isPrefetchRequest(new Headers({ "sec-purpose": "preview" })), true);
assert.equal(isPrefetchRequest(new Headers({ "next-router-prefetch": "1" })), true);
assert.equal(isPrefetchRequest(new Headers()), false);
assert.equal(sourceFromCookie(undefined), "direct");
assert.equal(sourceFromCookie("ig"), "ig");
assert.equal(sourceFromCookie("bae-ig"), "direct");
assert.equal(sourceFromCookie("nope"), "direct");
assert.equal(cleanDay("nope"), null);
assert.equal(cleanDay({ visits: { ig: 2, fb: -1 }, clicks: { tt: { truth: { ios: 4 } } } }).visits.ig, 2);
assert.equal(cleanDay({ visits: { ig: 2, fb: -1 } }).visits.fb, 0);
assert.equal(cleanDay({ visits: { ig: 2 } }).visits["bae-ig"], 0);

const day = "2026-11-30";
await Promise.all([
  recordVisit("ig", day),
  recordVisit("ig", day),
  recordVisit("tt", day),
  recordVisit("bae-ig", day),
  recordClick("ig", "truth", "ios", day),
  recordClick("direct", "bae", "ios", day),
]);
const report = await loadReport(day, "2026-12-01");
assert.equal(report.days.length, 2);
assert.equal(report.days[0].visits.ig, 2);
assert.equal(report.days[0].visits.tt, 1);
assert.equal(report.days[0].visits.fb, 0);
assert.equal(report.days[0].visits["bae-ig"], 1);
assert.equal(report.days[0].clicks["bae-ig"].bae.ios, 0);
assert.equal(report.days[1].visits.ig, 0);
assert.equal(report.days[0].clicks.ig.truth.ios, 1);
assert.equal(report.days[0].clicks.direct.bae.ios, 1);
assert.equal(report.totals.visits.ig, 2);
assert.equal(report.totals.visits["bae-ig"], 1);
assert.equal(report.totals.clicks.ig.truth.android, 0);
const stored = JSON.parse(await readFile(path.join(dir, `${day}.json`), "utf8"));
assert.deepEqual(Object.keys(stored).sort(), ["clicks", "visits"]);
assert.equal(JSON.stringify(stored).includes("ip"), false);

await writeFile(path.join(dir, "2026-12-02.json"), "{");
await assert.rejects(() => loadReport("2026-12-02", "2026-12-02"));

const blobs = new Map();
let etagSeq = 1;
let failConditional = 0;
const originalFetch = globalThis.fetch;
globalThis.fetch = async (url, init = {}) => {
  const href = String(url);
  const method = init.method || "GET";
  const key = href.replace("https://edge.example", "");
  const headers = new Headers(init.headers || {});
  if (method === "GET") {
    const item = blobs.get(key);
    if (!item) return new Response("missing", { status: 404 });
    return new Response(item.body, { status: 200, headers: { etag: item.etag, "content-type": "application/json" } });
  }
  if (method === "PUT") {
    const current = blobs.get(key);
    if (failConditional && (headers.has("if-match") || headers.has("if-none-match"))) {
      failConditional -= 1;
      if (failConditional === 0) return new Response("unsupported", { status: 400 });
      return new Response("conflict", { status: 412 });
    }
    if (headers.get("if-match") && (!current || current.etag !== headers.get("if-match"))) return new Response("conflict", { status: 412 });
    if (headers.get("if-none-match") === "*" && current) return new Response("conflict", { status: 412 });
    const etag = `"${etagSeq++}"`;
    blobs.set(key, { body: String(init.body), etag });
    return new Response("ok", { status: 200, headers: { etag } });
  }
  return new Response("no", { status: 500 });
};

process.env.NETLIFY_BLOBS_CONTEXT = Buffer.from(
  JSON.stringify({ siteID: "site", token: "token", edgeURL: "https://edge.example", uncachedEdgeURL: "https://edge.example" }),
).toString("base64");

const blobDay = "2026-08-01";
await recordVisit("fb", blobDay);
await recordClick("fb", "bae", "ios", blobDay);
const blobReport = await loadReport(blobDay, blobDay);
assert.equal(blobReport.days[0].visits.fb, 1);
assert.equal(blobReport.days[0].clicks.fb.bae.ios, 1);
assert.equal(blobs.size, 1);

failConditional = 2;
await recordVisit("yt", blobDay);
const afterRetry = await loadReport(blobDay, blobDay);
assert.equal(afterRetry.days[0].visits.yt, 1);
assert.equal(afterRetry.days[0].visits.fb, 1);

globalThis.fetch = async () => new Response("down", { status: 500 });
await assert.rejects(() => loadReport(blobDay, blobDay));
globalThis.fetch = originalFetch;

assert.equal(emptyDay().visits.direct, 0);
assert.equal(emptyDay().visits["bae-ig"], 0);
await rm(dir, { recursive: true, force: true });
console.log("bio-links ok");
