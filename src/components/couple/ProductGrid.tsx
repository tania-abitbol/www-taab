import { ArrowIcon } from "~/components/site/primitives";
import { isAffiliated, partnerLink, partnerName } from "~/config/couple/affiliates";
import { fill } from "~/config/couple/fill";
import type { CoupleUi, Locale, Product } from "~/config/couple/types";

import { Photo } from "./Photo";
import { TrackedLink } from "./TrackedLink";

const Card = ({ product, page, locale, ui, featured }: { product: Product; page: string; locale: Locale; ui: CoupleUi; featured: boolean }) => (
  <li
    className={`group relative flex flex-col ${featured ? "md:col-span-full md:grid md:grid-cols-[1.35fr_1fr] md:items-center md:gap-10" : ""}`}
  >
    <div className={`overflow-hidden rounded-2xl bg-gray-200 ${featured ? "aspect-[4/3]" : "aspect-[4/3] md:aspect-[4/5]"}`}>
      <Photo
        id={product.photo}
        ratio={featured ? 0.75 : 1}
        sizes={featured ? "(min-width: 1104px) 580px, (min-width: 768px) 55vw, 100vw" : "(min-width: 1104px) 500px, (min-width: 768px) 50vw, 100vw"}
        widths={[480, 800, 1200]}
        className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
    <div className={`flex flex-1 flex-col ${featured ? "mt-5 md:mt-0" : "mt-5"}`}>
      <h3 className={`font-title leading-tight text-balance ${featured ? "text-2xl md:text-4xl" : "text-2xl"}`}>{product.name}</h3>
      <p className={`mt-2 font-body leading-relaxed text-gray-800 ${featured ? "text-base md:text-lg" : "text-base"}`}>{product.why}</p>
      <div className={`mt-5 ${featured ? "" : "md:mt-auto md:pt-5"}`}>
        {/* The link covers the whole card, so the photo is clickable too. */}
        <TrackedLink
          href={partnerLink(product.partner, product.query, locale)}
          event="couple_outbound_click"
          params={{ page, partner: product.partner, product: product.name, locale }}
          rel={isAffiliated(product.partner, locale) ? "sponsored nofollow noopener" : "nofollow noopener"}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 font-body text-base font-bold text-white transition-colors after:absolute after:inset-0 after:rounded-2xl after:content-[''] focus:outline-none focus-visible:after:ring-2 focus-visible:after:ring-black focus-visible:after:ring-offset-4 group-hover:bg-bae-primary group-hover:text-black sm:w-auto"
        >
          {fill(ui.seeOn, { partner: partnerName(product.partner) })}
          <span className="sr-only"> : {product.name}</span>
          <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </TrackedLink>
      </div>
    </div>
  </li>
);

/** Four gifts read as one lead and three others; shorter lists sit side by side. */
export const ProductGrid = ({ items, page, locale, ui }: { items: Product[]; page: string; locale: Locale; ui: CoupleUi }) => {
  const hasLead = items.length === 4;
  return (
    <ul className={`mt-8 grid gap-x-6 gap-y-12 ${items.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {items.map((product, index) => (
        <Card key={product.name} product={product} page={page} locale={locale} ui={ui} featured={hasLead && index === 0} />
      ))}
    </ul>
  );
};
