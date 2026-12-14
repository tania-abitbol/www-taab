import type { Metadata } from "next";

import { BioLanding } from "~/components/bio/BioLanding";

/** Rendered on each request so a new deploy is not stuck behind the year-long static cache. */
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Les jeux TAAB",
  description: "Bae, le jeu de couple, et Vérité ou Vérité, le jeu de questions entre amis.",
};

export default function LiensPage() {
  return <BioLanding />;
}
