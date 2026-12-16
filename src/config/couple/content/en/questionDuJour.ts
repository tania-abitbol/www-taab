import type { CouplePage } from "../../types";

export const questionDuJour: CouplePage = {
  key: "question-du-jour",
  slug: "question-of-the-day-for-couples",
  label: "Question of the day for couples",
  h1: "Question of the day for couples",
  metaTitle: "Question of the Day for Couples: A New One Daily | Bae",
  description:
    "A new question for couples every day, the same one for both of you. Ask it over dinner or send it by text. Free, no sign-up.",
  cover: "coverDaily",
  intro: [
    "One question a day, the same for everyone. Open the page wherever you each are: you'll both get the same one, and you can compare answers tonight.",
  ],
  blocks: [
    {
      type: "tool",
      id: "question",
      title: "Your question for today",
      tool: "question-of-the-day",
    },
    {
      type: "tips",
      id: "rituel",
      title: "Make it a ritual",
      intro: "One question a day doesn't sound like much. Over a year, that's 365 conversations you wouldn't have had.",
      items: [
        { title: "Same time every day", text: "Morning coffee, dinner, bedtime: a ritual sticks when it has a set time." },
        { title: "You both answer", text: "Whoever reads the question answers it too. Start with the one who had the calmer day." },
        { title: "Apart? Text it", text: "Copy the question and send it in the morning. Your partner replies when they can, and you talk about it that night." },
        { title: "Save the best ones", text: "Write down the answer that surprised you. A year from now, it'll be worth as much as a photo." },
      ],
    },
    {
      type: "bae",
      title: "Get a question of the day in Bae",
      text: "The app has its own question of the day, with a reminder so you don't forget, plus more than 500 other questions to play.",
    },
    {
      type: "products",
      id: "offrir",
      title: "Keep a record",
      intro: "Your answers deserve better than a buried text thread.",
      items: [
        { name: "A fill-in “Our Story” book", why: "First impressions, best memories, things you've never said out loud. Fill it in separately, reread it in ten years.", photo: "book", partner: "amazon", query: "our story fill in book for couples" },
        { name: "A couples challenge journal", why: "One challenge per page, to check off together all year. A cure for “we should really do that sometime.”", photo: "notebook", partner: "amazon", query: "couples challenge journal" },
      ],
    },
  ],
  faq: [
    {
      q: "Does the question really change every day?",
      a: "Yes. It changes at midnight, and everyone sees the same one on the same day. If today's doesn't inspire you, tap “Another question” for a different one.",
    },
    {
      q: "Do I need to sign up?",
      a: "No. The page works without an account and never asks for your name or email.",
    },
    {
      q: "Where do the questions come from?",
      a: "They're written by the team behind Bae, the couples game, and taken from the lists on this site. The spicy ones are left out, so you can open the page anywhere.",
    },
  ],
  related: ["questions-pour-couple", "questions-relation-a-distance", "tu-preferes-couple"],
  updated: "2026-12-16",
};
