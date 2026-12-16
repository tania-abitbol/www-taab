import type { CouplePage } from "../../types";

export const questionsCoquines: CouplePage = {
  key: "questions-coquines-couple",
  slug: "questions-coquines-couple",
  label: "Questions coquines pour couple",
  h1: "30 questions coquines pour couple, pour faire monter la température",
  metaTitle: "30 questions coquines pour couple : du flirt aux confidences | Bae",
  description:
    "30 questions coquines à se poser en couple, en trois paliers : flirt, désir, confidences. Avec les règles pour que personne ne soit mal à l'aise.",
  cover: "coverSpicy",
  intro: [
    "Parler de désir est plus simple quand la question vient d'ailleurs. Une liste, un jeu : on répond, on rit, et on apprend ce qu'on n'aurait pas demandé.",
    "Les 30 questions sont rangées en trois paliers. Montez d'un cran quand vous en avez envie tous les deux, pas avant.",
  ],
  blocks: [
    {
      type: "questions",
      id: "flirt",
      title: "Palier 1 : le flirt",
      items: [
        "Qu'est-ce que tu as remarqué en premier chez moi ?",
        "Quelle tenue me va le mieux, selon toi ?",
        "Quel est notre baiser dont tu te souviens le mieux ?",
        "Quel geste anodin de ma part te donne envie de m'embrasser ?",
        "Dans quel endroit as-tu eu le plus de mal à bien te tenir avec moi ?",
        "Quel message de ma part te ferait rougir en pleine réunion ?",
        "Qu'est-ce que je porte et que tu préférerais m'enlever ?",
        "Quel parfum ou quelle odeur te fait penser à moi ?",
        "Lequel de nous deux drague le plus mal ?",
        "Quel compliment n'oses-tu jamais me faire ?",
      ],
    },
    {
      type: "questions",
      id: "desir",
      title: "Palier 2 : le désir",
      items: [
        "À quel moment de la journée as-tu le plus envie de moi ?",
        "Qu'est-ce qui te met dans l'ambiance à coup sûr ?",
        "Quel est notre meilleur souvenir, de ceux qu'on ne raconte pas ?",
        "Quelle partie de mon corps préfères-tu ?",
        "Où aimerais-tu qu'on s'embrasse et qu'on ne l'a jamais fait ?",
        "Tu préfères qu'on prenne tout notre temps, ou que ce soit immédiat ?",
        "Qu'est-ce que je fais et que je devrais faire plus souvent ?",
        "Quelle musique mettrais-tu pour une soirée à deux ?",
        "Lequel de nous deux fait le premier pas le plus souvent ?",
        "Qu'est-ce qui te fait te sentir le plus désirable ?",
      ],
    },
    {
      type: "bae",
      title: "Les thèmes osés de Bae prennent le relais",
      text: "Des questions et des défis qui montent en intensité au fil de la partie, avec la possibilité d'exclure les sujets dont vous ne voulez pas.",
    },
    {
      type: "questions",
      id: "confidences",
      title: "Palier 3 : les confidences",
      intro: "Rappel utile : dire ce dont on a envie n'engage personne à le faire.",
      items: [
        "Y a-t-il une envie dont tu ne m'as jamais parlé ?",
        "Qu'aimerais-tu qu'on essaie ensemble ?",
        "Quel scénario te trotte dans la tête ?",
        "Qu'est-ce que tu n'oses pas me demander ?",
        "Quel est le lieu le plus improbable où tu aimerais qu'on se retrouve ?",
        "Qu'est-ce qui a changé dans ton désir depuis nos débuts ?",
        "Quelle limite veux-tu que je connaisse ?",
        "Qu'est-ce que tu aimerais que je te dise, dans ces moments-là ?",
        "Quelle soirée à deux serait parfaite, du début à la fin ?",
        "Qu'est-ce qu'on commence ce soir ?",
      ],
    },
    {
      type: "tips",
      id: "regles",
      title: "Trois règles pour que ça reste un plaisir",
      items: [
        { title: "Un « je passe » sans justification", text: "Chacun peut refuser une question. Celui qui passe n'a rien à expliquer, et l'autre n'insiste pas." },
        { title: "Aucun jugement sur les réponses", text: "Une envie confiée n'est ni une demande ni un reproche. Accueille-la avant de dire ce que tu en penses." },
        { title: "Ce qui se dit reste entre vous", text: "Pas de capture d'écran, pas de récit aux amis. C'est la condition pour que l'autre réponde vraiment." },
      ],
    },
    {
      type: "products",
      id: "offrir",
      title: "Pour l'ambiance",
      intro: "À préparer avant de poser la première question.",
      items: [
        { name: "Un coffret de massage", why: "Huile, bougie, vingt minutes chacun. Le cadeau qui s'ouvre et s'utilise le soir même.", photo: "massage", partner: "amazon", query: "coffret massage couple huile bougie" },
        { name: "Un jeu de cartes coquin", why: "Les questions et les défis sont déjà écrits, il reste à piocher. Choisis un jeu qui permet d'écarter certaines cartes.", photo: "toast", partner: "amazon", query: "jeu de cartes coquin couple" },
      ],
    },
  ],
  faq: [
    {
      q: "Comment aborder les questions coquines sans gêne ?",
      a: "Commence par le premier palier, qui relève du flirt, et réponds toi-même à chaque question. La gêne disparaît quand les deux se dévoilent au même rythme.",
    },
    {
      q: "Peut-on poser ces questions par message ?",
      a: "Oui, celles du premier palier s'y prêtent bien et entretiennent l'attente dans la journée. Pour les confidences, mieux vaut être ensemble.",
    },
    {
      q: "Que faire si une réponse me met mal à l'aise ?",
      a: "Dis-le simplement, sans reprocher à l'autre d'avoir répondu. Vous pouvez changer de palier ou arrêter : le jeu n'a d'intérêt que si vous vous y sentez bien tous les deux.",
    },
  ],
  related: ["tu-preferes-couple", "qui-de-nous-deux", "idees-de-date"],
  updated: "2026-12-16",
};
