import type { CouplePage } from "../../types";

export const ideesCadeaux: CouplePage = {
  key: "idees-cadeaux-couple",
  slug: "couple-gift-ideas",
  label: "Couple gift ideas",
  h1: "Couple gift ideas: 16 gifts to enjoy together",
  metaTitle: "Couple Gift Ideas: 16 Gifts to Enjoy Together | Bae",
  description:
    "16 gift ideas for your boyfriend, girlfriend, or spouse: games, keepsakes, getaways, and cozy nights in. For Valentine's Day, Christmas, or your anniversary.",
  cover: "coverGifts",
  intro: [
    "The gift you remember is rarely the most expensive one. It's the one that says “I want to spend time with you.”",
    "Here are 16 ideas to enjoy together, for Christmas, Valentine's Day, or no reason at all. We haven't tried them all ourselves: we bring the idea, you pick the one that fits.",
  ],
  blocks: [
    {
      type: "products",
      id: "jouer",
      title: "For playing together",
      items: [
        { name: "A question card game", why: "One card, one question, and the night takes care of itself. Leave it on the dinner table, no screens needed.", photo: "cards", partner: "amazon", query: "couples question card game" },
        { name: "A two-player board game", why: "The rematch from last week, candles included. Look for one designed for two, with rounds under thirty minutes.", photo: "boardGame", partner: "amazon", query: "two player board games for couples" },
        { name: "A puzzle of your photo", why: "Your favorite picture, in a thousand pieces. That's several nights in together, then a frame on the wall.", photo: "puzzle", partner: "etsy", query: "custom photo puzzle couple" },
        { name: "A couples challenge journal", why: "One challenge per page, to check off together all year. A cure for “we should really do that sometime.”", photo: "notebook", partner: "amazon", query: "couples challenge journal" },
      ],
    },
    {
      type: "bae",
      title: "The zero-dollar gift: a round of Bae",
      text: "Download Bae ahead of time and write “tonight, we play” in the card. More than 500 questions to go with any other gift.",
    },
    {
      type: "products",
      id: "se-souvenir",
      title: "For remembering",
      items: [
        { name: "A printed photo album", why: "Your photos are just sitting on a phone. Print them, add handwritten captions, and you'll flip through them for years.", photo: "album", partner: "amazon", query: "photo album scrapbook for couples" },
        { name: "A star map of the night you met", why: "The sky exactly as it was the night it all began. You'll need the exact date and place.", photo: "stars", partner: "etsy", query: "custom star map night we met" },
        { name: "An instant camera", why: "Click, the photo pops out, and it ends up on the fridge. Remember to add a pack of film.", photo: "camera", partner: "amazon", query: "instant camera" },
        { name: "A fill-in “Our Story” book", why: "First impressions, best memories, things you've never said out loud. Fill it in separately, reread it in ten years.", photo: "book", partner: "amazon", query: "our story fill in book for couples" },
      ],
    },
    {
      type: "products",
      id: "partir",
      title: "For getting away",
      items: [
        { name: "A weekend getaway", why: "Two days, just the two of you. Pick a place with free cancellation if you want to keep the date a surprise.", photo: "weekend", partner: "booking", query: "" },
        { name: "A night somewhere unusual", why: "A treehouse, a dome, a houseboat: the kind of night you still talk about years later. Book early for weekends.", photo: "cabin", partner: "booking", query: "" },
        { name: "An experience to book", why: "A tasting, a class, or a tour in the next city you're visiting. Tuck it into the envelope with the tickets.", photo: "toast", partner: "getyourguide", query: "wine tasting" },
        { name: "A scratch-off world map", why: "Visit a country, scratch it off. Once it's on the wall, it mostly makes you want to book the next one.", photo: "pinMap", partner: "amazon", query: "scratch off world map" },
      ],
    },
    {
      type: "products",
      id: "se-retrouver",
      title: "For reconnecting",
      items: [
        { name: "A massage gift set", why: "Oil, a candle, twenty minutes each. The gift you can open and use the same night.", photo: "massage", partner: "amazon", query: "couples massage gift set oil candle" },
        { name: "A cooking class for two", why: "Flour everywhere and a recipe to make again at home. For people who'd rather do something than unwrap something.", photo: "cooking", partner: "getyourguide", query: "cooking class" },
        { name: "Matching bathrobes", why: "That hotel feeling, every Sunday morning. Go for thick cotton, the kind that lasts for years.", photo: "bathrobes", partner: "amazon", query: "matching couples bathrobes cotton" },
        { name: "Engraved jewelry", why: "A date, initials, a set of coordinates. A secret between the two of you, worn every day.", photo: "jewellery", partner: "etsy", query: "personalized engraved couples jewelry" },
      ],
    },
    {
      type: "tips",
      id: "bien-choisir",
      title: "How to choose",
      items: [
        { title: "Start with something they said", text: "“I wish we got away more often” beats any gift guide. Scroll back through your texts." },
        { title: "Give time along with the thing", text: "A game plus the night to play it, a getaway with the date already set. Otherwise the gift stays in a drawer." },
        { title: "Write the card", text: "Three lines about why you chose it. That's often the part people keep." },
      ],
    },
  ],
  faq: [
    {
      q: "What's a good anniversary gift for a couple?",
      a: "Something that tells your story: a star map of your first night, an album of the past year, or a trip back to where you had your first date.",
    },
    {
      q: "What can I give my partner on a small budget?",
      a: "A question card game, a fill-in book, or a homemade photo album won't cost much. A whole evening planned by you costs nothing but time.",
    },
    {
      q: "What should I get for Valentine's Day after years together?",
      a: "Something you've never done together. After a few years, something new often means more than another object: a night away, a class, a game that changes what you talk about.",
    },
  ],
  related: ["idees-de-date", "questions-relation-a-distance", "questions-pour-couple"],
  updated: "2026-12-16",
};
