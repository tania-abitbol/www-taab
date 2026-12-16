import { CoupleHub } from "~/components/couple/CoupleHub";
import { hubMetadata } from "~/config/couple/metadata";
import { TRANSLATED_LOCALES } from "~/config/couple/site";
import type { Locale } from "~/config/couple/types";

type Props = { params: { lang: Locale } };

export const dynamicParams = false;

export const generateStaticParams = () => TRANSLATED_LOCALES.map((lang) => ({ lang }));

export const generateMetadata = ({ params }: Props) => hubMetadata(params.lang);

export default function TranslatedCoupleHubPage({ params }: Props) {
  return <CoupleHub locale={params.lang} />;
}
