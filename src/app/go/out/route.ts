import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { isBioApp, isBioStore, storeDestination } from "~/config/bioLinks";
import { BIO_SOURCE_COOKIE, isPrefetchRequest, sourceFromCookie } from "~/server/bioCounts";
import { noStore } from "~/server/bioHttp";
import { recordClick } from "~/server/bioStore";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const plain = (body: string, status: number) =>
  noStore(new NextResponse(body, { status, headers: { "content-type": "text/plain; charset=utf-8" } }));

export async function HEAD(request: Request) {
  const url = new URL(request.url);
  const app = url.searchParams.get("app");
  const store = url.searchParams.get("store");
  if (!isBioApp(app) || !isBioStore(store)) return plain("Lien inconnu.", 404);
  const destination = storeDestination(app, store);
  if (!destination) return plain("Le lien Google Play n'est pas encore en place.", 404);
  const response = NextResponse.redirect(destination, 302);
  response.headers.set("Referrer-Policy", "no-referrer");
  return noStore(response);
}

export async function GET(request: Request) {
  const url = new URL(request.url);
  const app = url.searchParams.get("app");
  const store = url.searchParams.get("store");
  if (!isBioApp(app) || !isBioStore(store)) return plain("Lien inconnu.", 404);
  const destination = storeDestination(app, store);
  if (!destination) return plain("Le lien Google Play n'est pas encore en place.", 404);
  if (request.method === "GET" && !isPrefetchRequest(request.headers)) {
    try {
      await recordClick(sourceFromCookie(cookies().get(BIO_SOURCE_COOKIE)?.value), app, store);
    } catch {
      console.error("bio-links");
    }
  }
  const response = NextResponse.redirect(destination, 302);
  response.headers.set("Referrer-Policy", "no-referrer");
  return noStore(response);
}
