import type { CouplePage } from "../../types";

export const onNeSeParlePlus: CouplePage = {
  key: "on-ne-se-parle-plus-couple",
  slug: "on-ne-se-parle-plus-couple",
  label: "On ne se parle plus",
  h1: "On ne se parle plus : comment briser le silence dans son couple",
  metaTitle: "On ne se parle plus dans mon couple : comment briser le silence | Bae",
  description:
    "Silence après une dispute ou distance installée depuis des mois : comment faire le premier pas, quoi écrire dans le message, et ce qu'il vaut mieux éviter.",
  cover: "coverSilence",
  topic: "talk",
  answer:
    "Fais un premier pas court et sans reproche : « Ce silence me pèse, tu me manques. On se parle ce soir, juste dix minutes ? » Ne cherche pas à régler le fond tout de suite. Le premier objectif est de rétablir le contact, le sujet de la dispute vient après.",
  intro: [
    "Vous dormez dans le même lit et vous vous croisez comme des colocataires. Chacun attend que l'autre commence. Plus ça dure, plus le premier mot paraît lourd.",
    "Quelqu'un doit pourtant le dire. Faire le premier pas ne veut pas dire avoir tort, seulement que la relation compte plus que le score.",
  ],
  blocks: [
    {
      type: "tips",
      id: "quel-silence",
      title: "De quel silence s'agit-il ?",
      intro: "On ne répond pas de la même façon à tous les silences.",
      items: [
        { title: "Le silence d'après dispute", text: "Vous êtes encore à vif. Quelques heures pour redescendre, c'est sain, à condition de dire quand on reprend." },
        { title: "Le silence d'usure", text: "Pas de dispute, juste plus rien à se dire. Il faut recréer des occasions, pas ouvrir un procès." },
        { title: "Le silence de protection", text: "L'un des deux se tait parce que parler finit toujours mal. Il a besoin de savoir que cette fois, il ne sera pas coupé." },
        { title: "Le silence qui punit", text: "Ignorer l'autre pendant des jours pour qu'il cède n'est pas une pause. Si cela revient souvent, ou si tu as peur, parles-en à quelqu'un de confiance." },
      ],
    },
    {
      type: "tips",
      id: "premier-pas",
      title: "Faire le premier pas en 5 étapes",
      items: [
        { title: "1. Choisis le moment", text: "Ni au réveil, ni à minuit, ni devant les enfants. Un moment calme, sans urgence juste après." },
        { title: "2. Annonce une durée", text: "« Dix minutes » rassure. Une discussion sans fin donne envie de fuir." },
        { title: "3. Dis ce que tu ressens", text: "Une phrase suffit : « Je suis triste qu'on ne se parle plus. » Garde la liste des reproches pour toi." },
        { title: "4. Pose une question, puis tais-toi", text: "« Comment tu vis ces derniers jours ? » Laisse la réponse venir, même si elle met du temps." },
        { title: "5. Arrête-toi tant que ça va", text: "Dix minutes calmes valent une victoire. Fixez la prochaine conversation avant de vous lever." },
      ],
    },
    {
      type: "tips",
      id: "messages",
      title: "5 messages à envoyer pour renouer",
      intro: "Par écrit, l'autre a le temps de lire sans devoir répondre aussitôt. Change les mots pour qu'ils te ressemblent.",
      items: [
        { title: "Simple", text: "« Ce silence me pèse. Tu me manques. On se parle ce soir ? »" },
        { title: "Après une dispute", text: "« Je n'ai pas aimé ma façon de te parler hier. Je voudrais t'écouter, sans me défendre cette fois. »" },
        { title: "Quand tu ne sais pas quoi dire", text: "« Je ne sais pas comment commencer, mais je n'ai pas envie qu'on reste comme ça. »" },
        { title: "Quand l'autre a besoin de temps", text: "« Prends le temps qu'il te faut. Dis-moi juste quand on pourra en parler. »" },
        { title: "Pour alléger", text: "« Je fais des pâtes ce soir. Tu viens les critiquer avec moi ? »" },
      ],
    },
    {
      type: "bae",
      title: "Pour les premières minutes, laisse une question parler",
      text: "Quand les mots ne viennent pas, un jeu aide à redémarrer. Choisis l'ambiance la plus légère de Bae, pose le téléphone entre vous et lis la première question.",
    },
    {
      type: "questions",
      id: "questions",
      title: "8 questions pour reprendre contact",
      intro: "Rien de grave au début. On réapprend d'abord à discuter.",
      items: [
        "Qu'est-ce qui t'a fait sourire cette semaine ?",
        "Quel souvenir de nous deux te revient le plus souvent ?",
        "Qu'est-ce que tu aurais voulu me raconter ces derniers jours ?",
        "De quoi as-tu besoin ce soir : parler, rire ou être tranquille à côté de moi ?",
        "Comment as-tu vécu notre silence ?",
        "Qu'est-ce que j'aurais pu faire autrement ?",
        "Qu'est-ce qu'on fait si ça nous reprend ?",
        "Quelle est la prochaine chose sympa qu'on prévoit ensemble ?",
      ],
    },
    {
      type: "text",
      id: "aide",
      title: "Si le silence continue",
      paragraphs: [
        "Tu as fait plusieurs pas et rien ne bouge depuis des semaines ? Propose une séance avec un thérapeute de couple ou un conseiller conjugal. Si l'autre refuse, tu peux y aller seul : cela aide à y voir plus clair.",
        "Si tu as peur de ses réactions, ta sécurité passe avant le dialogue. En France, le 3919 écoute les femmes victimes de violences, gratuitement et anonymement, jour et nuit. En danger immédiat, appelle le 17 ou écris au 114 par SMS.",
      ],
    },
  ],
  faq: [
    { q: "Combien de temps laisser passer après une dispute ?", a: "Assez pour redescendre, souvent quelques heures, parfois une nuit. Au-delà, dis au moins quand tu seras prêt à en parler. C'est l'absence de date qui inquiète, plus que la pause." },
    { q: "Qui doit faire le premier pas ?", a: "Celui qui en a la force ce jour-là. Si c'est toujours le même, dites-le-vous une fois le calme revenu, car cela use à la longue." },
    { q: "Ne plus se parler, est-ce la fin du couple ?", a: "Pas forcément. Un silence peut venir de la fatigue ou de la peur de se disputer. Ce qui compte, c'est que vous ayez tous les deux envie d'en sortir." },
  ],
  related: ["dispute-de-couple", "manque-de-communication-couple", "questions-pour-couple"],
  updated: "2026-12-16",
};
