import type { CouplePage } from "../../types";

export const questionsCoquines: CouplePage = {
  key: "questions-coquines-couple",
  slug: "spicy-questions-for-couples",
  label: "Spicy questions for couples",
  h1: "30 spicy questions for couples to turn up the heat",
  metaTitle: "30 Spicy Questions for Couples: From Flirty to Deep | Bae",
  description:
    "30 spicy questions for couples in three levels: flirting, desire, and confessions. Plus a few ground rules so nobody feels uncomfortable.",
  cover: "coverSpicy",
  intro: [
    "Talking about desire is easier when the question comes from somewhere else. With a list or a game, you answer, you laugh, and you learn things you'd never have asked.",
    "The 30 questions come in three levels. Move up when you both feel like it, not before.",
  ],
  blocks: [
    {
      type: "questions",
      id: "flirt",
      title: "Level 1: flirting",
      items: [
        "What's the first thing you noticed about me?",
        "What do you think I look best in?",
        "Which of our kisses do you remember most?",
        "What little thing do I do that makes you want to kiss me?",
        "Where have you had the hardest time behaving yourself around me?",
        "What text from me would make you blush in the middle of a meeting?",
        "What do I wear that you'd rather take off me?",
        "What scent makes you think of me?",
        "Which one of us is worse at flirting?",
        "What compliment are you too shy to give me?",
      ],
    },
    {
      type: "questions",
      id: "desir",
      title: "Level 2: desire",
      items: [
        "What time of day do you want me the most?",
        "What gets you in the mood every time?",
        "What's our best memory, the kind we don't tell people about?",
        "What's your favorite part of my body?",
        "Where would you like to kiss me that we never have?",
        "Would you rather take it slow or not wait another second?",
        "What do I do that I should do more often?",
        "What music would you put on for a night in, just us?",
        "Which one of us makes the first move more often?",
        "What makes you feel the most desirable?",
      ],
    },
    {
      type: "bae",
      title: "Bae's spicy themes take it from here",
      text: "Questions and dares that heat up as you play, with the option to leave out any topics you don't want.",
    },
    {
      type: "questions",
      id: "confidences",
      title: "Level 3: confessions",
      intro: "A quick reminder: saying you want something doesn't commit anyone to doing it.",
      items: [
        "Is there something you want that you've never told me about?",
        "What would you like us to try together?",
        "What fantasy keeps crossing your mind?",
        "What are you too shy to ask me for?",
        "What's the most unlikely place you'd like to sneak off to with me?",
        "How has what you want changed since we first got together?",
        "What boundary do you want me to know about?",
        "What do you like to hear from me in those moments?",
        "What would our perfect night look like, from start to finish?",
        "So, what are we starting with tonight?",
      ],
    },
    {
      type: "tips",
      id: "regles",
      title: "Three rules to keep it fun",
      items: [
        { title: "“Pass” needs no explanation", text: "Either of you can skip a question. Whoever passes doesn't have to say why, and the other one doesn't push." },
        { title: "No judging the answers", text: "Sharing a desire isn't a request or a complaint. Take it in before you say what you think." },
        { title: "What's said stays between you", text: "No screenshots, no telling friends. That's what makes honest answers possible." },
      ],
    },
    {
      type: "products",
      id: "offrir",
      title: "Set the mood",
      intro: "Get these ready before the first question.",
      items: [
        { name: "A massage gift set", why: "Oil, a candle, twenty minutes each. The gift you can open and use the same night.", photo: "massage", partner: "amazon", query: "couples massage gift set oil candle" },
        { name: "A spicy card game", why: "The questions and dares are already written, so all you do is draw. Choose one that lets you set some cards aside.", photo: "toast", partner: "amazon", query: "spicy card game for couples" },
      ],
    },
  ],
  faq: [
    {
      q: "How do you ask spicy questions without it being awkward?",
      a: "Start with level one, which is just flirting, and answer every question yourself. The awkwardness fades when you both open up at the same pace.",
    },
    {
      q: "Can you ask these questions over text?",
      a: "Yes. The level one questions work well over text and build anticipation through the day. For the confessions, it's better to be together.",
    },
    {
      q: "What if an answer makes me uncomfortable?",
      a: "Just say so, without blaming your partner for answering. You can go down a level or stop: the game is only worth playing if you're both comfortable.",
    },
  ],
  related: ["tu-preferes-couple", "qui-de-nous-deux", "idees-de-date"],
  updated: "2026-12-16",
};
