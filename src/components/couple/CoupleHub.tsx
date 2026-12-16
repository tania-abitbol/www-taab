import { coupleContent } from "~/config/couple/site";
import type { Locale } from "~/config/couple/types";

import { BaeCard, CoupleShell, container } from "./CoupleShell";
import { PageCard } from "./PageCard";

export const CoupleHub = ({ locale }: { locale: Locale }) => {
  const { ui, pages } = coupleContent(locale);
  const talk = pages.filter((page) => page.topic === "talk");
  return (
    <CoupleShell page="hub" locale={locale} ui={ui}>
      <div className={`${container} pb-24 pt-12 md:pt-16`}>
        <h1 className="max-w-4xl font-title text-[2.5rem] leading-[1.06] tracking-tight text-balance sm:text-6xl">{ui.hubTitle}</h1>
        <p className="mt-6 max-w-3xl font-body text-lg leading-relaxed text-gray-800 md:text-xl">{ui.hubIntro}</p>
        <ul className="mt-12 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {pages.filter((page) => page.topic !== "talk").map((page) => (
            <li key={page.key}>
              <PageCard page={page} locale={locale} heading="h2" />
            </li>
          ))}
        </ul>
        {talk.length > 0 && (
          <section aria-labelledby="talk-title" className="mt-20">
            <h2 id="talk-title" className="font-title text-3xl leading-tight tracking-tight sm:text-4xl">
              {ui.hubTalkTitle}
            </h2>
            <ul className="mt-8 grid gap-x-6 gap-y-12 md:grid-cols-2">
              {talk.map((page) => (
                <li key={page.key}>
                  <PageCard page={page} locale={locale} heading="h3" />
                </li>
              ))}
            </ul>
          </section>
        )}
        <div className="mt-20">
          <BaeCard page="hub" locale={locale} ui={ui} title={`${ui.baeName}${ui.baeTagline}`} text={ui.hubBaeText} />
        </div>
      </div>
    </CoupleShell>
  );
};
