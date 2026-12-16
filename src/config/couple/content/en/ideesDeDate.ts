import type { CouplePage } from "../../types";

export const ideesDeDate: CouplePage = {
  key: "idees-de-date",
  slug: "date-ideas-for-couples",
  label: "Date ideas for couples",
  h1: "24 date ideas for couples, at home or out",
  metaTitle: "24 Date Ideas for Couples, by Budget (With Generator) | Bae",
  description:
    "24 date ideas for couples, sorted by budget and place, with a date night generator that picks for you. From free nights in to evenings worth a splurge.",
  cover: "coverDates",
  intro: [
    "“What do you want to do tonight?” “I don't know, what do you want to do?” The hardest part of date night is picking one.",
    "Choose your budget and whether you feel like going out. The generator gives you an idea, and the full list is right below.",
  ],
  blocks: [
    {
      type: "tool",
      id: "generateur",
      title: "The date idea generator",
      tool: "date-ideas",
    },
    {
      type: "bae",
      title: "The easiest date idea fits in your pocket",
      text: "A round of Bae lasts about as long as a drink. Pick a theme, put the phone between you, and the night is on.",
    },
    {
      type: "products",
      id: "reserver",
      title: "When you'd rather just book something",
      intro: "For nights when nobody wants to plan, or when the date is the gift.",
      items: [
        { name: "A dinner experience", why: "A dinner cruise, a food tour, a tasting menu: you pick the date and someone else handles the rest.", photo: "dinner", partner: "getyourguide", query: "dinner cruise" },
        { name: "A weekend for two", why: "One night away changes the conversation more than ten dinners out. Look for a room with breakfast included.", photo: "lake", partner: "booking", query: "" },
        { name: "A workshop or a tour", why: "Cooking, tasting, or a tour of your own city: one date, one activity, nothing left to plan.", photo: "workshop", partner: "getyourguide", query: "cooking class" },
        { name: "A 100 dates scratch-off poster", why: "A hundred ideas hidden under scratch-off foil. Reveal one a week, no peeking.", photo: "cheers", partner: "amazon", query: "100 dates scratch off poster" },
      ],
    },
    {
      type: "tips",
      id: "reussir",
      title: "What makes a good date",
      items: [
        { title: "Put it on the calendar", text: "“One of these days” never comes. Set the day, just like you would for dinner with friends." },
        { title: "Take turns", text: "One of you plans this month, the other plans the next. Whoever isn't planning doesn't get to complain." },
        { title: "Add one new thing", text: "A place, a dish, an activity: one unknown is enough to make the night feel different from the rest." },
        { title: "Keep phones out of reach", text: "You don't have to turn them off. Off the table and out of your hands already makes for a different night." },
      ],
    },
  ],
  faq: [
    {
      q: "What are some free date ideas?",
      a: "The walk to nowhere, question night, the soundtrack of us, and the sunrise date don't have to cost a thing. Choose “Free” in the generator to see them all.",
    },
    {
      q: "What can couples do at home on a weeknight?",
      a: "Something short with a beginning and an end: a blind taste test, a three-game showdown, a no-screens night. The format matters more than the length.",
    },
    {
      q: "How often should couples have a date night?",
      a: "As often as you can actually keep up. One set night every two weeks beats a weekly promise you drop after a month.",
    },
  ],
  related: ["idees-cadeaux-couple", "questions-pour-couple", "tu-preferes-couple"],
  updated: "2026-12-16",
};
