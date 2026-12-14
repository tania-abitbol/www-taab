import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { BAE_IG_PATH, BAE_IG_SOURCE, BIO_APPS, BIO_LINKS } from "~/config/bioLinks";
import { PARIS_TZ, SOURCE_LABELS, parisDate, resolveRange } from "~/server/bioCounts";
import { noStore } from "~/server/bioHttp";
import { loadReport } from "~/server/bioStore";
import { DASHBOARD_COOKIE, verifySession } from "~/server/dashboardSession";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * Daily counts for the short links. Same session as /posting.
 *
 * 1. POST /go/session  {"code":"<code d'accès Tania de /posting>"}
 *    → httpOnly cookie taab_creator_dash (30 days)
 * 2. GET /go/stats
 *    GET /go/stats?date=2026-11-30
 *    GET /go/stats?from=2026-11-01&to=2026-11-30
 *
 * Timezone Europe/Paris. Default: the last 14 days, today included.
 * Maximum span: 120 days. visits are arrivals through /go/<source>.
 * ig, fb, tt and yt redirect to /liens. bae-ig redirects straight to the
 * Bae App Store and is counted on its own source.
 * A second fetch of the same source within 30 seconds is not counted again.
 * clicks are store-button presses, including source "direct" when the
 * visitor opened /liens without a short link.
 */
export async function GET(request: Request) {
  if (!verifySession(cookies().get(DASHBOARD_COOKIE)?.value)) {
    return noStore(NextResponse.json({ error: "unauthorized" }, { status: 401 }));
  }
  const url = new URL(request.url);
  const range = resolveRange(
    { date: url.searchParams.get("date"), from: url.searchParams.get("from"), to: url.searchParams.get("to") },
    parisDate(),
  );
  if (!range) return noStore(NextResponse.json({ error: "range" }, { status: 400 }));
  try {
    const report = await loadReport(range.from, range.to);
    return noStore(
      NextResponse.json({
        timezone: PARIS_TZ,
        from: report.from,
        to: report.to,
        sources: SOURCE_LABELS,
        apps: Object.fromEntries(BIO_APPS.map((app) => [app.id, app.name])),
        stores: { ios: "App Store", android: "Google Play" },
        links: {
          ...Object.fromEntries(Object.entries(BIO_LINKS).map(([id, link]) => [id, link.path])),
          [BAE_IG_SOURCE]: BAE_IG_PATH,
        },
        days: report.days,
        totals: report.totals,
      }),
    );
  } catch {
    return noStore(NextResponse.json({ error: "unavailable" }, { status: 503 }));
  }
}
