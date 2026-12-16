import { couplePath } from "~/config/couple/site";
import type { CouplePage, Locale } from "~/config/couple/types";

import { Photo } from "./Photo";
import { focusRing } from "./CoupleShell";

export const PageCard = ({ page, locale, heading: Heading }: { page: CouplePage; locale: Locale; heading: "h2" | "h3" }) => (
  <a href={couplePath(locale, page.slug)} className={`group block rounded-2xl ${focusRing}`}>
    <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-gray-200">
      <Photo
        id={page.cover}
        ratio={0.75}
        sizes="(min-width: 1200px) 360px, (min-width: 768px) 33vw, 100vw"
        widths={[400, 720, 1000]}
        className="transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    </div>
    <Heading className="mt-4 font-title text-2xl leading-tight text-balance underline-offset-4 group-hover:underline">{page.label}</Heading>
    <p className="mt-2 font-body text-base leading-relaxed text-gray-800">{page.description}</p>
  </a>
);
