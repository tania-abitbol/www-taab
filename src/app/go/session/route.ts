import { NextResponse } from "next/server";

import { noStore } from "~/server/bioHttp";
import { createSessionValue, DASHBOARD_COOKIE } from "~/server/dashboardSession";
import { roleForAccessCode } from "~/server/postingProfileStore";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const unauthorized = () => noStore(NextResponse.json({ error: "unauthorized" }, { status: 401 }));

const readCode = async (request: Request) => {
  const type = request.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) {
      const body = (await request.json()) as { code?: unknown };
      return typeof body.code === "string" ? body.code : "";
    }
    if (type.includes("application/x-www-form-urlencoded") || type.includes("multipart/form-data")) {
      const form = await request.formData();
      const code = form.get("code");
      return typeof code === "string" ? code : "";
    }
  } catch {
    return null;
  }
  return null;
};

/**
 * Opens the same session as /posting (cookie `taab_creator_dash`, Tania only).
 * POST {"code":"<code d'accès /posting>"}
 * then GET /go/stats with that cookie.
 */
export async function POST(request: Request) {
  const code = await readCode(request);
  if (code === null) return noStore(NextResponse.json({ error: "bad-request" }, { status: 400 }));
  const trimmed = code.trim();
  if (!trimmed || trimmed.length > 40) return unauthorized();
  const role = await roleForAccessCode(trimmed);
  if (role !== "tania") return unauthorized();
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: DASHBOARD_COOKIE,
    value: createSessionValue("tania"),
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return noStore(response);
}
