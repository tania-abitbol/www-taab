import { ReactNode } from "react";

import { Footer } from "~/components/Footer";
import { ArrowIcon } from "~/components/site/primitives";
import { BAE_APP_STORE_URL } from "~/config/couple/affiliates";

import { TrackedLink } from "./TrackedLink";

/** Same gutters as the rest of the site. Declared here because `primitives` is a client module, and a server component cannot read a string from one. */
export const container = "mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12";

export const focusRing = "focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2";

export const BaeButton = ({
  page,
  placement,
  label = "Télécharger Bae",
  wideOnly = "",
}: {
  page: string;
  placement: string;
  label?: string;
  /** End of the label, dropped on narrow screens. */
  wideOnly?: string;
}) => (
  <TrackedLink
    href={BAE_APP_STORE_URL}
    event="app_store_click"
    params={{ app: "bae", page: `couple_${page}`, placement }}
    rel="noopener"
    className={`group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-bae-primary px-5 font-body text-base font-bold text-white transition-transform hover:-translate-y-0.5 ${focusRing}`}
  >
    <span>
      {label}
      {wideOnly && <span className="hidden sm:inline">{wideOnly}</span>}
    </span>
    <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
  </TrackedLink>
);

export const BaeCard = ({ page, title, text }: { page: string; title: string; text: string }) => (
  <aside aria-label="Bae, le jeu de couple" className="flex flex-col gap-6 rounded-3xl bg-bae-primaryLight p-6 sm:flex-row sm:items-center sm:p-8">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/bae-logo.svg" alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-2xl" />
    <div className="flex-1">
      <p className="font-title text-2xl leading-tight">{title}</p>
      <p className="mt-2 font-body text-base leading-relaxed text-black">{text}</p>
      <p className="mt-2 font-body text-sm text-black/70">Sur iPhone. Téléchargement gratuit, thèmes en plus avec l&apos;abonnement.</p>
    </div>
    <BaeButton page={page} placement="card" />
  </aside>
);

export const CoupleShell = ({ page, children }: { page: string; children: ReactNode }) => (
  <div className="overflow-x-clip">
    <header className={`${container} flex items-center justify-between pt-8 md:pt-10`}>
      <div className="flex items-baseline gap-4">
        <a href="/" className={`rounded font-title text-3xl tracking-tight ${focusRing}`}>
          TAAB<span className="text-yellow">.</span>
        </a>
        <a href="/couple" className={`rounded font-body text-base font-bold text-black/70 hover:text-black ${focusRing}`}>
          Couple
        </a>
      </div>
      <BaeButton page={page} placement="header" label="Bae" wideOnly=", le jeu de couple" />
    </header>
    <main>{children}</main>
    <Footer locale="fr" />
  </div>
);
