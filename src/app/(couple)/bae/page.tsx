import type { Metadata } from "next";

import { BaePage } from "~/components/couple/BaePage";
import { photoUrl } from "~/config/couple/photos";

const title = "Bae : le jeu de couple sur iPhone, plus de 500 questions";
const description =
  "Bae est une application iPhone de questions pour couple. On y joue à deux sur un seul téléphone : des questions drôles, profondes ou intimes, rangées par ambiance.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/bae" },
  openGraph: { title, description, url: "/bae", locale: "fr_FR", type: "website", siteName: "TAAB", images: [{ url: photoUrl("coverBae", 1200, 630), width: 1200, height: 630 }] },
};

export default BaePage;
