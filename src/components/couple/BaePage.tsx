import { PhoneShot } from "~/components/site/primitives";
import { SITE_URL } from "~/config/couple/affiliates";
import { coupleContent, findByKey } from "~/config/couple/site";
import type { CouplePage } from "~/config/couple/types";

import { BaeButton, CoupleShell, container } from "./CoupleShell";
import { PageCard } from "./PageCard";

const DEFINITION =
  "Bae est une application iPhone de questions pour couple, créée par TAAB Studio. On y joue à deux sur un seul téléphone : on choisit une ambiance, on lit la question à voix haute, et on parle.";

const STEPS = [
  { title: "Choisissez une ambiance", text: "Légère pour rire, profonde pour se confier, ou plus intime quand les enfants dorment." },
  { title: "Posez le téléphone entre vous", text: "Un seul appareil pour deux. Vous vous regardez, l'écran se fait oublier." },
  { title: "Lisez, répondez, discutez", text: "La question n'est qu'un départ. Les meilleures soirées s'arrêtent à la troisième carte." },
];

const FEATURES = [
  { title: "Plus de 500 questions", text: "Drôles, romantiques, profondes ou coquines, rangées par thème." },
  { title: "La question du jour", text: "Un petit rendez-vous quotidien, avec un rappel si vous le voulez." },
  { title: "Des questions faites pour vous", text: "Décrivez votre couple et Bae prépare un pack à votre mesure." },
  { title: "Vos propres cartes", text: "Écrivez vos questions, vos souvenirs et vos blagues, puis jouez avec." },
];

const FAQ = [
  { q: "Bae est-elle gratuite ?", a: "Le téléchargement et les premières questions sont gratuits. La suite et les autres thèmes sont inclus dans un abonnement, dont le prix est affiché dans l'application avant l'achat." },
  { q: "Faut-il deux téléphones ?", a: "Non, un seul suffit. Vous jouez côte à côte et vous vous passez le téléphone." },
  { q: "Bae est-elle disponible sur Android ?", a: "Non, Bae existe seulement sur iPhone pour le moment." },
  { q: "En quelles langues peut-on jouer ?", a: "En français, anglais, espagnol, allemand, italien, portugais et turc." },
  { q: "Bae peut-elle remplacer une thérapie de couple ?", a: "Non. Bae est un jeu qui aide à lancer la conversation. Si votre relation vous fait souffrir, parlez-en à un thérapeute de couple ou à un conseiller conjugal." },
];

const RELATED = ["test-de-couple", "application-pour-couple", "manque-de-communication-couple"];

/** The one page that says what Bae is. Search engines and assistants take the definition from here. */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "MobileApplication",
    name: "Bae : Jeu de Couple, Questions",
    description: DEFINITION,
    url: `${SITE_URL}/bae`,
    sameAs: "https://apps.apple.com/fr/app/id1574150149",
    operatingSystem: "iOS",
    applicationCategory: "LifestyleApplication",
    inLanguage: ["fr", "en", "es", "de", "it", "pt", "tr"],
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
    publisher: { "@type": "Organization", name: "TAAB Studio", url: SITE_URL },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  },
];

const h2 = "font-title text-3xl leading-tight tracking-tight text-balance sm:text-4xl";

export const BaePage = () => {
  const { ui } = coupleContent("fr");
  const related = RELATED.map((key) => findByKey("fr", key)).filter((page): page is CouplePage => Boolean(page));

  return (
    <CoupleShell page="bae" ownPage locale="fr" ui={ui}>
      {jsonLd.map((data, index) => (
        <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      ))}

      <div className={`${container} flex flex-col gap-20 pb-24 pt-12 md:gap-28 md:pt-16`}>
        <section aria-labelledby="bae-title" className="overflow-hidden rounded-[2rem] bg-bae-primaryLight">
          <div className="grid items-center gap-10 px-6 pt-10 sm:px-10 md:grid-cols-2 md:px-14 md:pt-0">
            <div className="md:py-16">
              <h1 id="bae-title" className="font-title text-[2.5rem] leading-[1.06] tracking-tight text-balance sm:text-6xl">
                Bae, le jeu qui vous fait reparler
              </h1>
              <p className="mt-6 max-w-xl font-body text-lg leading-relaxed">{DEFINITION}</p>
              <div className="mt-8">
                <BaeButton page="bae" locale="fr" placement="hero" label={ui.downloadBae} />
              </div>
              <p className="mt-4 font-body text-sm text-black/70">{ui.baeTerms}</p>
            </div>
            {/* Top of two real screens: the panel cuts them off at the bottom. */}
            <div aria-hidden="true" className="flex items-end justify-center gap-4 self-end md:gap-6">
              <PhoneShot eager src="/images/bae/app/themes-fr.jpg" className="aspect-[3/4] w-1/2 max-w-[260px] rounded-b-none border-b-0" />
              <PhoneShot eager src="/images/bae/app/question-fr.jpg" className="aspect-[3/4] w-1/2 max-w-[260px] rounded-b-none border-b-0" />
            </div>
          </div>
        </section>

        <section aria-labelledby="comment-title">
          <h2 id="comment-title" className={h2}>
            Comment on joue
          </h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map(({ title, text }) => (
              <li key={title} className="border-t-2 border-black pt-5">
                <h3 className="font-title text-2xl leading-tight">{title}</h3>
                <p className="mt-3 font-body text-lg leading-relaxed text-gray-800">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="dedans-title">
          <h2 id="dedans-title" className={h2}>
            Ce qu&apos;il y a dedans
          </h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {FEATURES.map(({ title, text }) => (
              <li key={title} className="rounded-2xl bg-white p-6">
                <h3 className="font-body text-lg font-bold">{title}</h3>
                <p className="mt-2 font-body text-base leading-relaxed text-gray-800">{text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="faq-title">
          <h2 id="faq-title" className={h2}>
            {ui.faq}
          </h2>
          <dl className="mt-8 grid gap-4 md:grid-cols-2">
            {FAQ.map(({ q, a }) => (
              <div key={q} className="rounded-2xl bg-white p-6">
                <dt className="font-body text-lg font-bold">{q}</dt>
                <dd className="mt-2 font-body text-base leading-relaxed text-gray-800">{a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="related-title">
          <h2 id="related-title" className={h2}>
            {ui.readNext}
          </h2>
          <ul className="mt-8 grid gap-x-6 gap-y-10 md:grid-cols-3">
            {related.map((page) => (
              <li key={page.key}>
                <PageCard page={page} locale="fr" heading="h3" />
              </li>
            ))}
          </ul>
        </section>
      </div>
    </CoupleShell>
  );
};
