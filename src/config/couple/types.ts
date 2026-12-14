import type { PartnerId } from "./affiliates";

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
  partner: PartnerId;
  /** Search words sent to the partner, or empty for its home page. */
  query: string;
  linkLabel: string;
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
  slug: string;
  /** Short name used in menus and "related" cards. */
  label: string;
  h1: string;
  metaTitle: string;
  description: string;
  eyebrow: string;
  intro: string[];
  blocks: Block[];
  faq: { q: string; a: string }[];
  related: string[];
  /** ISO date of the last real content change. */
  updated: string;
};
