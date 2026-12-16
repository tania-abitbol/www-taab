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

/** French punctuation never starts a line: the space before ? : ! » and after « becomes non-breaking. */
const glue = (text: string) => text.replace(/ ([?:!»])/g, " $1").replace(/« /g, "« ");

/** Identifiers, URLs and search words, where a non-breaking space would be a bug. */
const KEPT_AS_IS = new Set(["key", "slug", "id", "type", "tool", "partner", "photo", "cover", "query", "related", "updated", "budget", "place"]);

const glueDeep = <T,>(value: T): T => {
  if (typeof value === "string") return glue(value) as T;
  if (Array.isArray(value)) return value.map(glueDeep) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, KEPT_AS_IS.has(key) ? item : glueDeep(item)])) as T;
  }
  return value;
};

export const fr: CoupleContent = glueDeep({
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
});
