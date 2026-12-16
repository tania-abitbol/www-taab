import { Eyebrow } from "~/components/site/primitives";
import { SITE_URL, isAffiliated, partnerLink, partnerName } from "~/config/couple/affiliates";
import { DATE_IDEAS, PLACE_LABELS, DatePlace, BUDGET_LABELS } from "~/config/couple/dateIdeas";
import { COUPLE_PAGES, DAILY_QUESTIONS, couplePath } from "~/config/couple/pages";
import type { Block, CouplePage } from "~/config/couple/types";

import { BaeCard, CoupleShell, focusRing } from "./CoupleShell";

const articleContainer = "mx-auto w-full max-w-[920px] px-5 sm:px-8";
import { DateIdeaGenerator } from "./DateIdeaGenerator";
import { QuestionOfTheDay } from "./QuestionOfTheDay";
import { TrackedLink } from "./TrackedLink";

const prose = "font-body text-lg leading-relaxed text-gray-800";
const h2 = "font-title text-3xl leading-tight tracking-tight sm:text-4xl";

const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));

const blockTitle = (block: Block) => block.title;
const blockId = (block: Block) => (block.type === "bae" ? null : block.id);

const DateIdeaList = () => (
  <div className="mt-10 grid gap-10 md:grid-cols-2">
    {(Object.keys(PLACE_LABELS) as DatePlace[]).map((place) => (
      <div key={place}>
        <h3 className="mb-4 font-title text-2xl">{PLACE_LABELS[place]}</h3>
        <ul className="flex flex-col gap-4">
          {DATE_IDEAS.filter((idea) => idea.place === place).map((idea) => (
            <li key={idea.title} className="rounded-2xl bg-white p-5">
              <p className="font-body text-lg font-bold">{idea.title}</p>
              <p className="mt-1 font-body text-base leading-relaxed text-gray-800">{idea.text}</p>
              <p className="mt-2 font-body text-sm font-bold text-gray-700">{BUDGET_LABELS[idea.budget]}</p>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

const BlockView = ({ block, page, start }: { block: Block; page: CouplePage; start: number }) => {
  if (block.type === "bae") return <BaeCard page={page.slug} title={block.title} text={block.text} />;

  return (
    <section id={block.id} aria-labelledby={`${block.id}-title`} className="scroll-mt-8">
      <h2 id={`${block.id}-title`} className={h2}>
        {block.title}
      </h2>
      {block.intro && <p className={`${prose} mt-4 max-w-3xl`}>{block.intro}</p>}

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

      {block.type === "products" && (
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {block.items.map((product) => (
            <li key={product.name} className="flex flex-col rounded-2xl bg-white p-6">
              <h3 className="font-body text-lg font-bold">{product.name}</h3>
              <p className="mt-2 flex-1 font-body text-base leading-relaxed text-gray-800">{product.why}</p>
              <TrackedLink
                href={partnerLink(product.partner, product.query)}
                event="couple_outbound_click"
                params={{ page: page.slug, partner: product.partner, product: product.name }}
                rel={isAffiliated(product.partner) ? "sponsored nofollow noopener" : "nofollow noopener"}
                className={`mt-4 inline-flex w-fit rounded font-body text-base font-bold underline decoration-bae-primary decoration-2 underline-offset-4 hover:text-bae-primary ${focusRing}`}
              >
                {product.linkLabel} sur {partnerName(product.partner)}
              </TrackedLink>
            </li>
          ))}
        </ul>
      )}

      {block.type === "tool" && (
        <div className="mt-6">
          {block.tool === "question-of-the-day" ? <QuestionOfTheDay questions={DAILY_QUESTIONS} /> : <DateIdeaGenerator />}
          {block.tool === "date-ideas" && <DateIdeaList />}
        </div>
      )}
    </section>
  );
};

const jsonLd = (page: CouplePage) => {
  const url = `${SITE_URL}${couplePath(page.slug)}`;
  const questions = page.blocks.flatMap((block) => (block.type === "questions" ? block.items : []));
  return [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      inLanguage: "fr",
      dateModified: page.updated,
      mainEntityOfPage: url,
      author: { "@type": "Organization", name: "TAAB Studio", url: SITE_URL },
      publisher: { "@type": "Organization", name: "TAAB Studio", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Couple", item: `${SITE_URL}/couple` },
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

export const CoupleArticle = ({ page }: { page: CouplePage }) => {
  const partners = Array.from(new Set(page.blocks.flatMap((block) => (block.type === "products" ? block.items.map((item) => item.partner) : []))));
  const hasAffiliate = partners.some(isAffiliated);
  const sections = page.blocks.filter((block) => block.type !== "bae");
  const related = page.related.map((slug) => COUPLE_PAGES.find((candidate) => candidate.slug === slug)).filter((item): item is CouplePage => Boolean(item));

  let counter = 1;
  const starts = page.blocks.map((block) => {
    const start = counter;
    if (block.type === "questions") counter += block.items.length;
    return start;
  });

  return (
    <CoupleShell page={page.slug}>
      {jsonLd(page).map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}

      <article className={`${articleContainer} pb-24 pt-12 md:pt-16`}>
        <nav aria-label="Fil d'Ariane" className="mb-8 font-body text-sm text-gray-700">
          <a href="/couple" className={`rounded underline underline-offset-4 hover:text-black ${focusRing}`}>
            Couple
          </a>
          <span aria-hidden="true" className="mx-2">/</span>
          <span aria-current="page">{page.label}</span>
        </nav>

        <Eyebrow>{page.eyebrow}</Eyebrow>
        <h1 className="font-title text-[2.5rem] leading-[1.06] tracking-tight text-balance sm:text-6xl">{page.h1}</h1>
        <div className="mt-6 flex flex-col gap-4">
          {page.intro.map((paragraph) => (
            <p key={paragraph} className={`${prose} max-w-3xl`}>
              {paragraph}
            </p>
          ))}
        </div>
        <p className="mt-6 font-body text-sm text-gray-700">
          Mis à jour le {formatDate(page.updated)}. Bae est notre application.{" "}
          {partners.length > 0 &&
            (hasAffiliate
              ? "Certains liens vers des boutiques sont affiliés : si tu achètes, nous touchons une commission, sans surcoût pour toi."
              : "Les liens vers les boutiques ne sont pas sponsorisés.")}
          {/* Wording required by the Amazon Partenaires agreement, section 5: keep it verbatim. */}
          {partners.includes("amazon") &&
            isAffiliated("amazon") &&
            " En tant que Partenaire Amazon, je réalise un bénéfice sur les achats remplissant les conditions requises."}
        </p>

        {sections.length > 2 && (
          <nav aria-label="Sommaire" className="mt-10 rounded-2xl border border-black/15 p-6">
            <p className="mb-3 font-body text-xs font-bold uppercase tracking-[0.16em]">Sommaire</p>
            <ul className="flex flex-col gap-2">
              {sections.map((block) => (
                <li key={blockId(block)}>
                  <a href={`#${blockId(block)}`} className={`rounded font-body text-base underline underline-offset-4 hover:text-bae-primary ${focusRing}`}>
                    {blockTitle(block)}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className={`rounded font-body text-base underline underline-offset-4 hover:text-bae-primary ${focusRing}`}>
                  Questions fréquentes
                </a>
              </li>
            </ul>
          </nav>
        )}

        <div className="mt-14 flex flex-col gap-16">
          {page.blocks.map((block, index) => (
            <BlockView key={index} block={block} page={page} start={starts[index]} />
          ))}

          <section id="faq" aria-labelledby="faq-title" className="scroll-mt-8">
            <h2 id="faq-title" className={h2}>
              Questions fréquentes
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

          {related.length > 0 && (
            <section aria-labelledby="related-title">
              <h2 id="related-title" className={h2}>
                À lire ensuite
              </h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-3">
                {related.map((item) => (
                  <li key={item.slug}>
                    <a href={couplePath(item.slug)} className={`block h-full rounded-2xl border border-black/15 p-6 transition-colors hover:border-black ${focusRing}`}>
                      <p className="font-body text-lg font-bold">{item.label}</p>
                      <p className="mt-2 font-body text-sm leading-relaxed text-gray-800">{item.description}</p>
                    </a>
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
