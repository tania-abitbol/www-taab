import type { PartnerId } from "./affiliates";
import type { PhotoId } from "./photos";

export const LOCALES = ["fr", "en", "es", "de", "it", "pt"] as const;
export type Locale = (typeof LOCALES)[number];

export type QuestionList = {
  type: "questions";
  id: string;
  title: string;
  intro?: string;
  items: string[];
};

export type Tips = {
  type: "tips";
  id: string;
  title: string;
  intro?: string;
  items: { title: string; text: string }[];
};

export type Product = {
  name: string;
  /** Why it fits the situation. Never a claim that we tested it. */
  why: string;
  photo: PhotoId;
  partner: PartnerId;
  /** Search words sent to the partner, or empty for its home page. */
  query: string;
};

export type Products = {
  type: "products";
  id: string;
  title: string;
  intro?: string;
  items: Product[];
};

export type Tool = { type: "tool"; id: string; title: string; intro?: string; tool: "question-of-the-day" | "date-ideas" | "couple-test" };

export type TextBlock = { type: "text"; id: string; title: string; paragraphs: string[] };

/** The first cell of each row names it. */
export type Comparison = { type: "comparison"; id: string; title: string; intro?: string; columns: string[]; rows: string[][]; note?: string };

export type BaeBlock = { type: "bae"; title: string; text: string };

export type Block = QuestionList | Tips | Products | Tool | TextBlock | Comparison | BaeBlock;

export type CouplePage = {
  /** Same in every language: ties the translations of a page together. Equal to the French slug. */
  key: string;
  slug: string;
  /** Short name used in menus and "related" cards. */
  label: string;
  h1: string;
  metaTitle: string;
  description: string;
  cover: PhotoId;
  /** "talk": pages about a difficulty, listed apart on the hub and kept out of the question of the day. */
  topic?: "talk";
  intro: string[];
  /** Two or three sentences that answer the search on their own. Search engines and assistants quote this passage. */
  answer?: string;
  blocks: Block[];
  faq: { q: string; a: string }[];
  sources?: { label: string; url: string }[];
  /** Keys of other pages. */
  related: string[];
  /** ISO date of the last real content change. */
  updated: string;
};

export type DateBudget = "gratuit" | "petit" | "plaisir";
export type DatePlace = "maison" | "dehors";
export type DateIdea = { title: string; text: string; budget: DateBudget; place: DatePlace };

/** Every word of the /couple pages that is not part of an article. */
export type CoupleUi = {
  section: string;
  hubMetaTitle: string;
  hubDescription: string;
  hubTitle: string;
  hubIntro: string;
  hubBaeText: string;
  breadcrumb: string;
  contents: string;
  updatedOn: string;
  baeIsOurs: string;
  affiliateNotice: string;
  noAffiliateNotice: string;
  /** Wording Amazon requires from its partners in this country. */
  amazonNotice: string;
  photoNotice: string;
  seeOn: string;
  faq: string;
  readNext: string;
  inShort: string;
  sources: string;
  hubTalkTitle: string;
  otherLanguages: string;
  downloadBae: string;
  baeName: string;
  baeTagline: string;
  baeTerms: string;
  budgetLegend: string;
  placeLegend: string;
  budgets: Record<DateBudget, string>;
  places: Record<DatePlace, string>;
  noIdea: string;
  anotherIdea: string;
  questionOfTheDay: string;
  anotherQuestion: string;
  copy: string;
  copied: string;
};

/** Both partners answer the same questions in turn on one phone, then compare. */
export type CoupleTestContent = {
  questions: { statement: string; talk: string }[];
  choices: string[];
  start: string;
  intro: string;
  turn: [string, string];
  progress: string;
  passTitle: string;
  passText: string;
  passButton: string;
  resultTitle: string;
  resultTexts: { min: number; text: string }[];
  toTalk: string;
  shared: string;
  restart: string;
  share: string;
  shareText: string;
  copied: string;
};

export type CoupleContent = { ui: CoupleUi; dateIdeas: DateIdea[]; pages: CouplePage[]; test?: CoupleTestContent };
