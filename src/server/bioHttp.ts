import { NextResponse } from "next/server";

import { BIO_SEEN_COOKIE, BIO_SOURCE_COOKIE, SEEN_COOKIE_SECONDS, SOURCE_COOKIE_SECONDS } from "~/server/bioCounts";

const secure = () => process.env.NODE_ENV === "production";

export const noStore = (response: NextResponse) => {
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Netlify-CDN-Cache-Control", "no-store");
  return response;
};

const cookieBase = (maxAge: number) => ({
  httpOnly: true as const,
  sameSite: "lax" as const,
  secure: secure(),
  path: "/",
  maxAge,
});

export const setSourceCookie = (response: NextResponse, source: string) => {
  response.cookies.set({ name: BIO_SOURCE_COOKIE, value: source, ...cookieBase(SOURCE_COOKIE_SECONDS) });
};

export const setSeenCookie = (response: NextResponse, source: string) => {
  response.cookies.set({ name: BIO_SEEN_COOKIE, value: source, ...cookieBase(SEEN_COOKIE_SECONDS) });
};
