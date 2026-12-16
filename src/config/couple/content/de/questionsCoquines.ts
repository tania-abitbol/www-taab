import type { CouplePage } from "../../types";

export const questionsCoquines: CouplePage = {
  key: "questions-coquines-couple",
  slug: "heisse-fragen-fuer-paare",
  label: "Heiße Fragen für Paare",
  h1: "30 heiße Fragen für Paare, bei denen es knistert",
  metaTitle: "30 heiße Fragen für Paare: vom Flirt zum Geständnis | Bae",
  description:
    "30 heiße Fragen für Paare in drei Stufen: Flirt, Lust, Geständnisse. Mit einfachen Regeln, damit sich beide dabei wohlfühlen.",
  cover: "coverSpicy",
  intro: [
    "Über Lust redet es sich leichter, wenn die Frage von außen kommt. Eine Liste, ein Spiel: Man antwortet, man lacht und erfährt Dinge, nach denen man nie gefragt hätte.",
    "Die 30 Fragen sind in drei Stufen sortiert. Geht erst weiter, wenn ihr beide Lust darauf habt, nicht früher.",
  ],
  blocks: [
    {
      type: "questions",
      id: "flirt",
      title: "Stufe 1: der Flirt",
      items: [
        "Was ist dir an mir als Erstes aufgefallen?",
        "Welches Outfit steht mir am besten?",
        "An welchen unserer Küsse erinnerst du dich am liebsten?",
        "Bei welcher ganz harmlosen Geste von mir willst du mich sofort küssen?",
        "Wo ist es dir am schwersten gefallen, die Finger von mir zu lassen?",
        "Bei welcher Nachricht von mir würdest du mitten im Meeting rot werden?",
        "Was von dem, was ich gerade trage, würdest du mir am liebsten ausziehen?",
        "Welches Parfum oder welcher Duft erinnert dich an mich?",
        "Wer von uns beiden flirtet schlechter?",
        "Welches Kompliment traust du dich nie, mir zu machen?",
      ],
    },
    {
      type: "questions",
      id: "desir",
      title: "Stufe 2: die Lust",
      items: [
        "Zu welcher Tageszeit hast du am meisten Lust auf mich?",
        "Was bringt dich garantiert in Stimmung?",
        "Was ist unsere beste Erinnerung von der Sorte, die man nicht weitererzählt?",
        "Welche Stelle an meinem Körper magst du am liebsten?",
        "An welchem Ort haben wir uns noch nie geküsst, obwohl du es gern würdest?",
        "Was magst du lieber: ganz viel Zeit lassen oder sofort?",
        "Was mache ich, das ich öfter machen sollte?",
        "Welche Musik würdest du für einen Abend zu zweit auflegen?",
        "Wer von uns macht öfter den ersten Schritt?",
        "Wann fühlst du dich am begehrenswertesten?",
      ],
    },
    {
      type: "bae",
      title: "Mit den heißen Themen von Bae geht es weiter",
      text: "Fragen und Aufgaben, die im Lauf des Spiels intensiver werden. Themen, auf die ihr keine Lust habt, könnt ihr ausschließen.",
    },
    {
      type: "questions",
      id: "confidences",
      title: "Stufe 3: die Geständnisse",
      intro: "Gut zu wissen: Einen Wunsch auszusprechen verpflichtet niemanden, ihn zu erfüllen.",
      items: [
        "Gibt es einen Wunsch, von dem du mir noch nie erzählt hast?",
        "Was würdest du gern einmal mit mir ausprobieren?",
        "Welche Fantasie geht dir nicht aus dem Kopf?",
        "Worum würdest du mich gern bitten, traust dich aber nicht?",
        "Was ist der ungewöhnlichste Ort, an dem du mit mir allein sein möchtest?",
        "Was hat sich an deiner Lust verändert, seit wir zusammen sind?",
        "Welche Grenze von dir sollte ich kennen?",
        "Was soll ich dir in solchen Momenten ins Ohr flüstern?",
        "Wie sieht für dich der perfekte Abend zu zweit aus, von Anfang bis Ende?",
        "Womit fangen wir heute Abend an?",
      ],
    },
    {
      type: "tips",
      id: "regles",
      title: "Drei Regeln, damit es schön bleibt",
      items: [
        { title: "„Weiter“ genügt", text: "Beide dürfen jede Frage ablehnen. Wer passt, muss nichts erklären, und es wird nicht nachgebohrt." },
        { title: "Antworten werden nicht bewertet", text: "Ein anvertrauter Wunsch ist weder Forderung noch Vorwurf. Nimm ihn erst einmal an, bevor du sagst, was du davon hältst." },
        { title: "Es bleibt unter euch", text: "Keine Screenshots, keine Geschichten im Freundeskreis. Nur so kommen ehrliche Antworten." },
      ],
    },
    {
      type: "products",
      id: "offrir",
      title: "Für die richtige Stimmung",
      intro: "Am besten bereitlegen, bevor die erste Frage fällt.",
      items: [
        { name: "Ein Massage-Set", why: "Öl, Kerze, zwanzig Minuten für jeden. Ein Geschenk, das noch am selben Abend zum Einsatz kommt.", photo: "massage", partner: "amazon", query: "massage set für paare öl kerze" },
        { name: "Ein erotisches Kartenspiel", why: "Die Fragen und Aufgaben stehen schon auf den Karten, ihr müsst nur noch ziehen. Nimm eins, bei dem ihr einzelne Karten aussortieren könnt.", photo: "toast", partner: "amazon", query: "erotisches kartenspiel für paare" },
      ],
    },
  ],
  faq: [
    {
      q: "Wie stellt man heiße Fragen, ohne dass es peinlich wird?",
      a: "Fang mit der ersten Stufe an, da geht es nur ums Flirten, und beantworte jede Frage auch selbst. Wenn sich beide im gleichen Tempo öffnen, verfliegt die Verlegenheit.",
    },
    {
      q: "Kann man die Fragen auch per WhatsApp schicken?",
      a: "Ja, die aus der ersten Stufe eignen sich gut dafür und steigern tagsüber die Vorfreude. Für die Geständnisse solltet ihr besser zusammen sein.",
    },
    {
      q: "Was, wenn mir eine Antwort unangenehm ist?",
      a: "Sag es einfach, ohne der anderen Person die Antwort vorzuwerfen. Ihr könnt die Stufe wechseln oder aufhören: Das Spiel lohnt sich nur, solange ihr euch beide wohlfühlt.",
    },
  ],
  related: ["tu-preferes-couple", "qui-de-nous-deux", "idees-de-date"],
  updated: "2026-12-16",
};
