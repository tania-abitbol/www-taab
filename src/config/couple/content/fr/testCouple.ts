import type { CouplePage } from "../../types";

export const testCouple: CouplePage = {
  key: "test-de-couple",
  slug: "test-de-couple",
  label: "Test de couple à faire à deux",
  h1: "Le test de couple à faire à deux",
  metaTitle: "Test de couple à faire à deux : gratuit, 10 questions | Bae",
  description:
    "10 questions, un seul téléphone, chacun répond sans voir l'autre. À la fin, vous découvrez où vous êtes d'accord et de quoi parler ce soir. Gratuit, sans inscription.",
  cover: "coverTest",
  intro: [
    "Chacun répond à son tour aux mêmes 10 questions, sans montrer ses réponses. Le test compare ensuite vos deux visions du couple et vous dit de quoi parler ce soir.",
  ],
  blocks: [
    { type: "tool", id: "test", title: "À vous de jouer", tool: "couple-test" },
    {
      type: "tips",
      id: "resultat",
      title: "Comment lire votre résultat",
      items: [
        { title: "Ce n'est pas une note d'amour", text: "Le chiffre compte vos réponses identiques, rien d'autre. Deux personnes très différentes peuvent être très heureuses." },
        { title: "Les écarts sont les plus utiles", text: "Chaque réponse différente est une conversation que vous n'avez peut-être jamais eue. Commencez par celle qui vous surprend le plus." },
        { title: "Être d'accord ne veut pas dire que tout va bien", text: "Si vous répondez tous les deux « non, j'aimerais que ça change », vous savez quoi changer en premier." },
        { title: "Refaites-le dans six mois", text: "Les réponses bougent avec la vie. Notez les trois écarts d'aujourd'hui et comparez." },
      ],
    },
    {
      type: "bae",
      title: "Envie de continuer ?",
      text: "Bae prolonge la partie avec plus de 500 questions, rangées par ambiance. Toujours à deux, toujours sur un seul téléphone.",
    },
  ],
  faq: [
    { q: "Le test est-il vraiment gratuit ?", a: "Oui, en entier, sans compte ni adresse e-mail." },
    { q: "Mes réponses sont-elles enregistrées ?", a: "Non. Elles restent sur ton téléphone et disparaissent quand tu fermes la page." },
    { q: "Est-ce un test de compatibilité scientifique ?", a: "Non. Il a été écrit par l'équipe de Bae pour lancer une discussion. Il ne prédit rien et ne remplace pas l'avis d'un professionnel." },
    { q: "Peut-on le faire à distance ?", a: "Oui, en appel. Celui qui ouvre la page répond d'abord en secret, puis lit les questions à voix haute et note les réponses de l'autre." },
  ],
  related: ["qui-de-nous-deux", "manque-de-communication-couple", "application-pour-couple"],
  updated: "2026-12-16",
};
