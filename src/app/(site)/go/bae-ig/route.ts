import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { BAE_IG_SOURCE, iosCampaignUrl } from "~/config/bioLinks";
import { BIO_SEEN_COOKIE, isPrefetchRequest, shouldCountVisit } from "~/server/bioCounts";
import { noStore, setSeenCookie } from "~/server/bioHttp";
import { recordVisit } from "~/server/bioStore";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const storeUrl = () => iosCampaignUrl("bae", BAE_IG_SOURCE);

const toStore = (target: string, counted: boolean) => {
  const response = NextResponse.redirect(target, 302);
  response.headers.set("Referrer-Policy", "no-referrer");
  if (counted) setSeenCookie(response, BAE_IG_SOURCE);
  return noStore(response);
};

export async function HEAD() {
  const target = storeUrl();
  if (!target) return new NextResponse(null, { status: 404 });
  return toStore(target, false);
}

export async function GET(request: Request) {
  const target = storeUrl();
  if (!target) return new NextResponse("Introuvable", { status: 404 });
  // A real Next server uses the HEAD export above. Netlify rewrites HEAD to GET
  // before this handler, so those requests can still be counted once.
  const count = shouldCountVisit({
    method: request.method,
    prefetch: isPrefetchRequest(request.headers),
    seen: cookies().get(BIO_SEEN_COOKIE)?.value,
    source: BAE_IG_SOURCE,
  });
  let counted = false;
  if (count) {
    try {
      await recordVisit(BAE_IG_SOURCE);
      counted = true;
    } catch {
      console.error("bio-links");
    }
  }
  return toStore(target, counted);
}
