import type { CouplePage } from "../../types";

export const questionDuJour: CouplePage = {
  key: "question-du-jour",
  slug: "question-du-jour",
  label: "La question du jour pour couple",
  h1: "La question du jour pour couple",
  metaTitle: "Question du jour pour couple : une nouvelle question chaque jour | Bae",
  description:
    "Une nouvelle question pour couple chaque jour, la même pour vous deux. À se poser au dîner ou à s'envoyer par message, gratuitement et sans inscription.",
  cover: "coverDaily",
  intro: [
    "Une question par jour, la même pour tout le monde. Ouvrez la page chacun de votre côté : vous tomberez sur la même, et vous pourrez comparer vos réponses le soir.",
  ],
  blocks: [
    {
      type: "tool",
      id: "question",
      title: "Votre question d'aujourd'hui",
      tool: "question-of-the-day",
    },
    {
      type: "tips",
      id: "rituel",
      title: "En faire un rituel",
      intro: "Une question par jour paraît peu. Sur un an, cela fait 365 conversations que vous n'auriez pas eues.",
      items: [
        { title: "Toujours au même moment", text: "Au café du matin, au dîner, au coucher : un rituel tient quand il a une heure fixe." },
        { title: "Chacun répond", text: "Celui qui lit la question répond aussi. Commencez par celui qui a eu la journée la plus calme." },
        { title: "À distance, par message", text: "Copiez la question et envoyez-la le matin. L'autre répond quand il peut, vous en reparlez le soir." },
        { title: "Gardez les meilleures", text: "Notez la réponse qui vous a surpris. Relue dans un an, elle vaudra une photo." },
      ],
    },
    {
      type: "bae",
      title: "Recevez la question du jour dans Bae",
      text: "L'application propose sa propre question du jour, avec un rappel pour ne pas l'oublier, et plus de 500 autres questions à jouer.",
    },
    {
      type: "products",
      id: "offrir",
      title: "Pour garder une trace",
      intro: "Vos réponses méritent mieux qu'un historique de messages.",
      items: [
        { name: "Un livre « Nous deux » à remplir", why: "La première impression, le meilleur souvenir, ce qu'on n'a jamais dit. À remplir chacun de son côté, à relire dans dix ans.", photo: "book", partner: "amazon", query: "livre à remplir couple notre histoire" },
        { name: "Un carnet de défis à deux", why: "Un défi par page, à cocher ensemble toute l'année. Pour en finir avec « il faudrait qu'on le fasse ».", photo: "notebook", partner: "amazon", query: "carnet défis couple" },
      ],
    },
  ],
  faq: [
    {
      q: "La question change-t-elle vraiment tous les jours ?",
      a: "Oui. Elle change à minuit, et tout le monde voit la même le même jour. Le bouton « Une autre question » en propose une différente si celle du jour ne vous inspire pas.",
    },
    {
      q: "Faut-il s'inscrire ?",
      a: "Non. La page fonctionne sans compte et ne demande ni prénom ni adresse e-mail.",
    },
    {
      q: "D'où viennent les questions ?",
      a: "Elles sont écrites par l'équipe de Bae, le jeu de couple, et tirées des listes publiées sur ce site. Les questions coquines n'en font pas partie : vous pouvez ouvrir la page n'importe où.",
    },
  ],
  related: ["application-pour-couple", "questions-pour-couple", "questions-relation-a-distance"],
  updated: "2026-12-16",
};
