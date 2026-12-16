import { notFound } from "next/navigation";

import { CoupleArticle } from "~/components/couple/CoupleArticle";
import { articleMetadata } from "~/config/couple/metadata";
import { coupleContent, findBySlug } from "~/config/couple/site";

type Props = { params: { slug: string } };

export const dynamicParams = false;

export const generateStaticParams = () => coupleContent("fr").pages.map(({ slug }) => ({ slug }));

export const generateMetadata = ({ params }: Props) => articleMetadata("fr", params.slug);

export default function CoupleSlugPage({ params }: Props) {
  const page = findBySlug("fr", params.slug);
  if (!page) notFound();
  return <CoupleArticle page={page} locale="fr" />;
}
