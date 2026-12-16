import { SITE_URL, isAffiliated } from "~/config/couple/affiliates";
import { fill } from "~/config/couple/fill";
import { HTML_LANG, coupleContent, couplePath, dailyQuestions, findByKey, hubPath } from "~/config/couple/site";
import type { Block, CoupleContent, CouplePage, DatePlace, Locale } from "~/config/couple/types";
import { photoUrl } from "~/config/couple/photos";

import { BaeCard, CoupleShell, focusRing } from "./CoupleShell";
import { CoupleTest } from "./CoupleTest";
import { DateIdeaGenerator } from "./DateIdeaGenerator";
import { PageCard } from "./PageCard";
import { Photo } from "./Photo";
import { ProductGrid } from "./ProductGrid";
import { QuestionOfTheDay } from "./QuestionOfTheDay";

const articleContainer = "mx-auto w-full max-w-[1104px] px-5 sm:px-8";
const prose = "font-body text-lg leading-relaxed text-gray-800";
const h2 = "font-title text-3xl leading-tight tracking-tight sm:text-4xl";

const formatDate = (iso: string, locale: Locale) =>
  new Intl.DateTimeFormat(HTML_LANG[locale], { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

const blockTitle = (block: Block) => block.title;
const blockId = (block: Block) => (block.type === "bae" ? null : block.id);

const DateIdeaList = ({ content: { ui, dateIdeas } }: { content: CoupleContent }) => (
  <div className="mt-10 grid gap-10 md:grid-cols-2">
    {(Object.keys(ui.places) as DatePlace[]).map((place) => (
      <div key={place}>
        <h3 className="mb-4 font-title text-2xl">{ui.places[place]}</h3>
        <ul className="flex flex-col gap-4">
          {dateIdeas.filter((idea) => idea.place === place).map((idea) => (
            <li key={idea.title} className="rounded-2xl bg-white p-5">
              <p className="font-body text-lg font-bold">{idea.title}</p>
              <p className="mt-1 font-body text-base leading-relaxed text-gray-800">{idea.text}</p>
              <p className="mt-2 font-body text-sm font-bold text-gray-700">{ui.budgets[idea.budget]}</p>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const BlockView = ({ block, page, start, locale }: { block: Block; page: CouplePage; start: number; locale: Locale }) => {
  const content = coupleContent(locale);
  if (block.type === "bae") return <BaeCard page={page.key} locale={locale} ui={content.ui} title={block.title} text={block.text} />;

  return (
    <section id={block.id} aria-labelledby={`${block.id}-title`} className="scroll-mt-8">
      <h2 id={`${block.id}-title`} className={h2}>
        {block.title}
      </h2>
      {"intro" in block && block.intro && <p className={`${prose} mt-4 max-w-3xl`}>{block.intro}</p>}

      {block.type === "questions" && (
        <ol start={start} className="mt-6 flex flex-col gap-2">
          {block.items.map((question, index) => (
            <li key={question} className="flex gap-4 rounded-2xl bg-white px-5 py-4">
              <span aria-hidden="true" className="w-8 shrink-0 font-title text-lg text-bae-primary">
                {start + index}
              </span>
              <span className="font-body text-lg leading-snug">{question}</span>
            </li>
          ))}
        </ol>
      )}

      {block.type === "tips" && (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {block.items.map((tip) => (
            <li key={tip.title} className="rounded-2xl bg-white p-6">
              <h3 className="font-body text-lg font-bold">{tip.title}</h3>
              <p className="mt-2 font-body text-base leading-relaxed text-gray-800">{tip.text}</p>
            </li>
          ))}
        </ul>
      )}

      {block.type === "text" && (
        <div className="mt-6 flex max-w-3xl flex-col gap-4">
          {block.paragraphs.map((paragraph) => (
            <p key={paragraph} className={prose}>
              {paragraph}
            </p>
          ))}
        </div>
      )}

      {block.type === "comparison" && (
        <>
          <div role="region" aria-labelledby={`${block.id}-title`} tabIndex={0} className={`mt-6 overflow-x-auto rounded-2xl bg-white ${focusRing}`}>
            <table className="w-full min-w-[760px] border-collapse text-left font-body text-base">
              <thead>
                <tr className="border-b border-black/15">
                  {block.columns.map((column) => (
                    <th key={column} scope="col" className="p-5 font-bold">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map(([name, ...cells]) => (
                  <tr key={name} className="border-b border-black/10 last:border-0">
                    <th scope="row" className="p-5 align-top font-bold">
                      {name}
                    </th>
                    {cells.map((cell, index) => (
                      <td key={index} className="p-5 align-top leading-relaxed text-gray-800">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.note && <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-gray-700">{block.note}</p>}
        </>
      )}

      {block.type === "products" && <ProductGrid items={block.items} page={page.key} locale={locale} ui={content.ui} />}

      {block.type === "tool" && (
        <div className="mt-6">
          {block.tool === "question-of-the-day" && <QuestionOfTheDay questions={dailyQuestions(content.pages)} ui={content.ui} />}
          {block.tool === "couple-test" && content.test && <CoupleTest test={content.test} />}
          {block.tool === "date-ideas" && <DateIdeaGenerator ideas={content.dateIdeas} ui={content.ui} />}
          {block.tool === "date-ideas" && <DateIdeaList content={content} />}
        </div>
      )}
    </section>
  );
};

const jsonLd = (page: CouplePage, locale: Locale) => {
  const url = `${SITE_URL}${couplePath(locale, page.slug)}`;
  const questions = page.blocks.flatMap((block) => (block.type === "questions" ? block.items : []));
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      image: photoUrl(page.cover, 1200, 675),
      inLanguage: HTML_LANG[locale],
      dateModified: page.updated,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "TAAB Studio", url: SITE_URL },
      publisher: { "@type": "Organization", name: "TAAB Studio", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: coupleContent(locale).ui.section, item: `${SITE_URL}${hubPath(locale)}` },
        { "@type": "ListItem", position: 2, name: page.label, item: url },
      ],
    },
    ...(questions.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: page.h1,
            numberOfItems: questions.length,
            itemListElement: questions.map((name, index) => ({ "@type": "ListItem", position: index + 1, name })),
          },
        ]
      : []),
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];
};

export const CoupleArticle = ({ page, locale }: { page: CouplePage; locale: Locale }) => {
  const { ui } = coupleContent(locale);
  const partners = Array.from(new Set(page.blocks.flatMap((block) => (block.type === "products" ? block.items.map((item) => item.partner) : []))));
  const hasAffiliate = partners.some((partner) => isAffiliated(partner, locale));
  const sections = page.blocks.filter((block) => block.type !== "bae");
  const related = page.related.map((key) => findByKey(locale, key)).filter((item): item is CouplePage => Boolean(item));

  let counter = 1;
  const starts = page.blocks.map((block) => {
    const start = counter;
    if (block.type === "questions") counter += block.items.length;
    return start;
  });

  return (
    <CoupleShell page={page.key} pageKey={page.key} locale={locale} ui={ui}>
      {jsonLd(page, locale).map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}

      <article className={`${articleContainer} pb-24 pt-12 md:pt-16`}>
        <nav aria-label={ui.breadcrumb} className="mb-8 font-body text-sm text-gray-700">
          <a href={hubPath(locale)} className={`rounded underline underline-offset-4 hover:text-black ${focusRing}`}>
            {ui.section}
          </a>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{page.label}</span>
        </nav>

        <h1 className="max-w-4xl font-title text-[2.5rem] leading-[1.06] tracking-tight text-balance sm:text-6xl">{page.h1}</h1>
        <div className="mt-8 aspect-[4/3] overflow-hidden rounded-3xl bg-gray-200 sm:aspect-[2/1]">
          <Photo id={page.cover} ratio={0.6} sizes="(min-width: 1104px) 1040px, 100vw" widths={[640, 1040, 1600]} eager />
        </div>
        {page.answer && (
          <div className="mt-8 max-w-3xl rounded-3xl bg-yellow p-6 sm:p-8">
            <p className="font-title text-xl">{ui.inShort}</p>
            <p className="mt-2 font-body text-lg leading-relaxed">{page.answer}</p>
          </div>
        )}
        <div className="mt-8 flex flex-col gap-4">
          {page.intro.map((paragraph) => (
            <p key={paragraph} className={`${prose} max-w-3xl`}>
              {paragraph}
            </p>
          ))}
        </div>
        <p className="mt-6 max-w-3xl font-body text-sm leading-relaxed text-gray-700">
          {fill(ui.updatedOn, { date: formatDate(page.updated, locale) })} {ui.baeIsOurs}
          {partners.length > 0 && ` ${hasAffiliate ? ui.affiliateNotice : ui.noAffiliateNotice}`}
          {/* Wording required by the Amazon Partenaires agreement, section 5: keep it verbatim. */}
          {partners.includes("amazon") && isAffiliated("amazon", locale) && ` ${ui.amazonNotice}`}
          {partners.length > 0 && ` ${ui.photoNotice}`}
        </p>

        {sections.length > 2 && (
          <nav aria-label={ui.contents} className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {[...sections.map((block) => ({ id: blockId(block), title: blockTitle(block) })), { id: "faq", title: ui.faq }].map(({ id, title }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`inline-flex min-h-11 items-center rounded-full border border-black/20 px-4 py-2 font-body text-base transition-colors hover:border-black hover:bg-black hover:text-white ${focusRing}`}
                  >
                    {title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}

        <div className="mt-16 flex flex-col gap-20">
          {page.blocks.map((block, index) => (
            <BlockView key={index} block={block} page={page} start={starts[index]} locale={locale} />
          ))}

          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-8">
            <h2 id="faq-title" className={h2}>
              {ui.faq}
            </h2>
            <dl className="mt-6 flex flex-col gap-4">
              {page.faq.map((item) => (
                <div key={item.q} className="rounded-2xl bg-white p-6">
                  <dt className="font-body text-lg font-bold">{item.q}</dt>
                  <dd className="mt-2 font-body text-base leading-relaxed text-gray-800">{item.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          {page.sources && (
            <section aria-labelledby="sources-title">
              <h2 id="sources-title" className="font-title text-2xl">
                {ui.sources}
              </h2>
              <ul className="mt-3 flex flex-col gap-2">
                {page.sources.map(({ label, url }) => (
                  <li key={url}>
                    <a href={url} rel="noopener" className={`rounded font-body text-base underline underline-offset-4 ${focusRing}`}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {related.length > 0 && (
            <section aria-labelledby="related-title">
              <h2 id="related-title" className={h2}>
                {ui.readNext}
              </h2>
              <ul className="mt-6 grid gap-x-6 gap-y-10 md:grid-cols-3">
                {related.map((item) => (
                  <li key={item.key}>
                    <PageCard page={item} locale={locale} heading="h3" />
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </article>
    </CoupleShell>
  );
};
