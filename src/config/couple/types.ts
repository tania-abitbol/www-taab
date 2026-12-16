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

export type Tool = { type: "tool"; id: string; title: string; intro?: string; tool: "question-of-the-day" | "date-ideas" };

export type BaeBlock = { type: "bae"; title: string; text: string };

export type Block = QuestionList | Tips | Products | Tool | BaeBlock;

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
  intro: string[];
  blocks: Block[];
  faq: { q: string; a: string }[];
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

export type CoupleContent = { ui: CoupleUi; dateIdeas: DateIdea[]; pages: CouplePage[] };
