import type { Metadata } from "next";

import { BioLanding } from "~/components/bio/BioLanding";

export const metadata: Metadata = {
  title: "Les jeux TAAB",
  description: "Vérité ou Vérité, le jeu de questions entre amis, et Bae, le jeu de couple.",
};

export default function LiensPage() {
  return <BioLanding />;
}
