import { notFound } from "next/navigation";

import { CoupleArticle } from "~/components/couple/CoupleArticle";
import { articleMetadata } from "~/config/couple/metadata";
import { TRANSLATED_LOCALES, coupleContent, findBySlug } from "~/config/couple/site";
import type { Locale } from "~/config/couple/types";

type Props = { params: { lang: Locale; slug: string } };

export const dynamicParams = false;

export const generateStaticParams = () => TRANSLATED_LOCALES.flatMap((lang) => coupleContent(lang).pages.map(({ slug }) => ({ lang, slug })));

export const generateMetadata = ({ params }: Props) => articleMetadata(params.lang, params.slug);

export default function TranslatedCoupleSlugPage({ params }: Props) {
  const page = findBySlug(params.lang, params.slug);
  if (!page) notFound();
  return <CoupleArticle page={page} locale={params.lang} />;
}
