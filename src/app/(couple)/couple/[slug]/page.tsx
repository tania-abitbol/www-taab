import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CoupleArticle } from "~/components/couple/CoupleArticle";
import { COUPLE_PAGES, couplePath } from "~/config/couple/pages";

export const dynamicParams = false;

export const generateStaticParams = () => COUPLE_PAGES.map((page) => ({ slug: page.slug }));

const find = (slug: string) => COUPLE_PAGES.find((page) => page.slug === slug);

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const page = find(params.slug);
  if (!page) return {};
  return {
    title: { absolute: page.metaTitle },
    description: page.description,
    alternates: { canonical: couplePath(page.slug) },
    openGraph: { title: page.metaTitle, description: page.description, url: couplePath(page.slug), locale: "fr_FR", type: "article", siteName: "TAAB" },
  };
}

export default function CoupleSlugPage({ params }: { params: { slug: string } }) {
  const page = find(params.slug);
  if (!page) notFound();
  return <CoupleArticle page={page} />;
}
