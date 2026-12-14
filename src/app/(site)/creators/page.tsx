import { CreatorsLanding } from "~/components/creators/CreatorsLanding";
import { creatorMetadata } from "~/components/creators/creatorMetadata";
import { creatorPrograms } from "~/config/creatorProgram";

const program = creatorPrograms.us;

export const metadata = creatorMetadata(program);

export default function CreatorsPage() {
  return <CreatorsLanding content={program} />;
}
