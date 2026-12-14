import type { Metadata } from "next";

import { BaeCard, CoupleShell, container, focusRing } from "~/components/couple/CoupleShell";
import { Eyebrow } from "~/components/site/primitives";
import { COUPLE_PAGES, couplePath } from "~/config/couple/pages";

const title = "Couple : questions, jeux et idées pour se retrouver à deux";
const description =
  "Des listes de questions à poser à son copain ou sa copine, une question du jour, des idées de date et de cadeaux. Par l'équipe de Bae, le jeu de couple.";

export const metadata: Metadata = {
  title: { absolute: `${title} | TAAB` },
  description,
  alternates: { canonical: "/couple" },
  openGraph: { title, description, url: "/couple", locale: "fr_FR", type: "website", siteName: "TAAB" },
};

export default function CoupleHubPage() {
  return (
    <CoupleShell page="hub">
      <div className={`${container} pb-24 pt-12 md:pt-16`}>
        <Eyebrow>Couple</Eyebrow>
        <h1 className="max-w-4xl font-title text-[2.5rem] leading-[1.06] tracking-tight text-balance sm:text-6xl">
          Des questions, des jeux et des idées pour se retrouver à deux.
        </h1>
        <p className="mt-6 max-w-3xl font-body text-lg leading-relaxed text-gray-800 md:text-xl">
          Nous faisons Bae, un jeu de questions pour les couples. Ces pages rassemblent ce que nous avons appris en l&apos;écrivant : les questions qui lancent une vraie conversation, et de quoi occuper une soirée sans écran.
        </p>

        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {COUPLE_PAGES.map((page) => (
            <li key={page.slug}>
              <a href={couplePath(page.slug)} className={`flex h-full flex-col rounded-2xl bg-white p-6 transition-transform hover:-translate-y-0.5 ${focusRing}`}>
                <p className="font-body text-xs font-bold uppercase tracking-[0.16em] text-bae-primary">{page.eyebrow}</p>
                <h2 className="mt-3 font-title text-2xl leading-tight">{page.label}</h2>
                <p className="mt-3 font-body text-base leading-relaxed text-gray-800">{page.description}</p>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16">
          <BaeCard page="hub" title="Bae, le jeu de couple" text="Plus de 500 questions et défis rangés par thème, à jouer à deux sur un seul téléphone." />
        </div>
      </div>
    </CoupleShell>
  );
}
