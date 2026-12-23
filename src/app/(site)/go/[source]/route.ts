import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { bioPagePath, isPlatformSource, type PlatformSource } from "~/config/bioLinks";
import { BIO_SEEN_COOKIE, isPrefetchRequest, shouldCountVisit } from "~/server/bioCounts";
import { noStore, setSeenCookie, setSourceCookie } from "~/server/bioHttp";
import { recordVisit } from "~/server/bioStore";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const redirect = async (request: Request, source: PlatformSource, count: boolean) => {
  let counted = false;
  if (count) {
    try {
      await recordVisit(source);
      counted = true;
    } catch {
      console.error("bio-links");
    }
  }
  const response = NextResponse.redirect(new URL(bioPagePath(source), request.url), 302);
  setSourceCookie(response, source);
  if (counted) setSeenCookie(response, source);
  return noStore(response);
};

export async function HEAD(request: Request, context: { params: { source: string } }) {
  if (!isPlatformSource(context.params.source)) return new NextResponse(null, { status: 404 });
  const response = NextResponse.redirect(new URL(bioPagePath(context.params.source), request.url), 302);
  setSourceCookie(response, context.params.source);
  return noStore(response);
}

export async function GET(request: Request, { params }: { params: { source: string } }) {
  if (!isPlatformSource(params.source)) return new NextResponse("Introuvable", { status: 404 });
  const source = params.source;
  // A real Next server uses the HEAD export above. Netlify rewrites HEAD to GET
  // before this handler, so those requests can still be counted once.
  const count = shouldCountVisit({
    method: request.method,
    prefetch: isPrefetchRequest(request.headers),
    seen: cookies().get(BIO_SEEN_COOKIE)?.value,
    source,
  });
  return redirect(request, source, count);
}
