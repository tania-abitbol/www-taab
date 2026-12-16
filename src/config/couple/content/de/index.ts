import type { CoupleContent } from "../../types";

import { dateIdeas } from "./dateIdeas";
import { ideesCadeaux } from "./ideesCadeaux";
import { ideesDeDate } from "./ideesDeDate";
import { questionDuJour } from "./questionDuJour";
import { questionsCopain } from "./questionsCopain";
import { questionsCopine } from "./questionsCopine";
import { questionsCoquines } from "./questionsCoquines";
import { questionsPourCouple } from "./questionsPourCouple";
import { quiDeNousDeux } from "./quiDeNousDeux";
import { relationDistance } from "./relationDistance";
import { tuPreferes } from "./tuPreferes";
import { ui } from "./ui";

export const de: CoupleContent = {
  ui,
  dateIdeas,
  pages: [
    ideesCadeaux,
    questionsPourCouple,
    questionDuJour,
    questionsCopain,
    questionsCopine,
    quiDeNousDeux,
    tuPreferes,
    questionsCoquines,
    relationDistance,
    ideesDeDate,
  ],
};
