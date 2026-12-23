import type { Metadata } from "next";
import { cookies } from "next/headers";

import { BioLanding } from "~/components/bio/BioLanding";
import { isPlatformSource } from "~/config/bioLinks";
import { BIO_SOURCE_COOKIE, sourceFromCookie } from "~/server/bioCounts";

/** Rendered on each request so a new deploy is not stuck behind the year-long static cache. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Les jeux TAAB",
  description: "Télécharge gratuitement Vérité ou Vérité, le party game entre potes, et Bae, le jeu de couple.",
};

export default function LiensPage({ searchParams }: { searchParams: { src?: string } }) {
  const querySrc = searchParams.src;
  const cookieSrc = cookies().get(BIO_SOURCE_COOKIE)?.value;
  const source = isPlatformSource(querySrc) ? querySrc : sourceFromCookie(cookieSrc);
  return <BioLanding source={source} />;
}
