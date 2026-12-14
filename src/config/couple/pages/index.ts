import type { CouplePage } from "../types";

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

/** French punctuation never starts a line: the space before ? : ! » and after « becomes non-breaking. */
const glue = (text: string) => text.replace(/ ([?:!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0");

const glueDeep = <T,>(value: T): T => {
  if (typeof value === "string") return glue(value) as T;
  if (Array.isArray(value)) return value.map(glueDeep) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, KEPT_AS_IS.has(key) ? item : glueDeep(item)])) as T;
  }
  return value;
};

/** Identifiers, URLs and search words, where a non-breaking space would be a bug. */
const KEPT_AS_IS = new Set(["slug", "id", "type", "tool", "partner", "query", "related", "updated"]);

export const COUPLE_PAGES: CouplePage[] = ([
  questionsPourCouple,
  questionDuJour,
  questionsCopain,
  questionsCopine,
  quiDeNousDeux,
  tuPreferes,
  questionsCoquines,
  relationDistance,
  ideesDeDate,
  ideesCadeaux,
] as CouplePage[]).map(glueDeep);

export const couplePath = (slug: string) => `/couple/${slug}`;

/** Pool of the question of the day: every list except the spicy one, so the page is safe to open anywhere. */
export const DAILY_QUESTIONS: string[] = COUPLE_PAGES.filter((page) => page.slug !== questionsCoquines.slug).flatMap((page) =>
  page.blocks.flatMap((block) => (block.type === "questions" && block.id !== "intimes" ? block.items : []))
);
