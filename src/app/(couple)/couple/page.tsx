import { CoupleHub } from "~/components/couple/CoupleHub";
import { hubMetadata } from "~/config/couple/metadata";

export const metadata = hubMetadata("fr");

export default function CoupleHubPage() {
  return <CoupleHub locale="fr" />;
}
