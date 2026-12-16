import { ReactNode } from "react";

import { Footer } from "~/components/Footer";
import { ArrowIcon } from "~/components/site/primitives";
import { baeAppStoreUrl } from "~/config/couple/affiliates";
import { HTML_LANG, LANGUAGE_NAMES, hubPath, translations } from "~/config/couple/site";
import type { CoupleUi, Locale } from "~/config/couple/types";

import { TrackedLink } from "./TrackedLink";

/** Same gutters as the rest of the site. Declared here because `primitives` is a client module, and a server component cannot read a string from one. */
export const container = "mx-auto w-full max-w-[1200px] px-5 sm:px-8 lg:px-12";

export const focusRing = "focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2";

export const BaeButton = ({
  page,
  locale,
  placement,
  label,
  wideOnly = "",
}: {
  page: string;
  locale: Locale;
  placement: string;
  label: string;
  /** End of the label, dropped on narrow screens. */
  wideOnly?: string;
}) => (
  <TrackedLink
    href={baeAppStoreUrl(locale)}
    event="app_store_click"
    params={{ app: "bae", page: `couple_${page}`, placement, locale }}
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

export const BaeCard = ({ page, locale, ui, title, text }: { page: string; locale: Locale; ui: CoupleUi; title: string; text: string }) => (
  <aside aria-label={`${ui.baeName}${ui.baeTagline}`} className="flex flex-col gap-6 rounded-3xl bg-bae-primaryLight p-6 sm:flex-row sm:items-center sm:p-8">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/bae-logo.svg" alt="" width={72} height={72} className="h-[72px] w-[72px] shrink-0 rounded-2xl" />
    <div className="flex-1">
      <p className="font-title text-2xl leading-tight">{title}</p>
      <p className="mt-2 font-body text-base leading-relaxed text-black">{text}</p>
      <p className="mt-2 font-body text-sm text-black/70">{ui.baeTerms}</p>
    </div>
    <BaeButton page={page} locale={locale} placement="card" label={ui.downloadBae} />
  </aside>
);

/** `page` is the language-independent key used in analytics; `pageKey` is empty on the hub. `ownPage` marks a page that exists in one language only. */
export const CoupleShell = ({ page, pageKey, ownPage = false, locale, ui, children }: { page: string; pageKey?: string; ownPage?: boolean; locale: Locale; ui: CoupleUi; children: ReactNode }) => {
  const languages = ownPage ? [] : translations(pageKey);
  return (
    <div className="overflow-x-clip">
      <header className={`${container} flex items-center justify-between pt-8 md:pt-10`}>
        <div className="flex items-baseline gap-4">
          <a href="/" className={`rounded font-title text-3xl tracking-tight ${focusRing}`}>
            TAAB<span className="text-yellow">.</span>
          </a>
          <a href={hubPath(locale)} className={`rounded font-body text-base font-bold text-black/70 hover:text-black ${focusRing}`}>
            {ui.section}
          </a>
        </div>
        <BaeButton page={page} locale={locale} placement="header" label={ui.baeName} wideOnly={ui.baeTagline} />
      </header>
      <main>{children}</main>
      {languages.length > 1 && (
        <nav aria-label={ui.otherLanguages} className={`${container} pb-16`}>
          <p className="font-body text-base font-bold">{ui.otherLanguages}</p>
          <ul className="mt-2 flex flex-wrap gap-x-6">
            {languages.map(({ locale: target, path }) => (
              <li key={target}>
                <a
                  href={path}
                  lang={HTML_LANG[target]}
                  hrefLang={HTML_LANG[target]}
                  aria-current={target === locale ? "page" : undefined}
                  className={`inline-flex min-h-11 items-center rounded font-body text-base underline-offset-4 hover:underline aria-[current]:font-bold ${focusRing}`}
                >
                  {LANGUAGE_NAMES[target]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <Footer locale={locale} />
    </div>
  );
};
