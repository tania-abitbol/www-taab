import type { CouplePage } from "../../types";

export const applicationCouple: CouplePage = {
  key: "application-pour-couple",
  slug: "application-pour-couple",
  label: "Quelle application pour couple choisir ?",
  h1: "Quelle application pour couple choisir en 2026 ?",
  metaTitle: "Application pour couple : 4 applis comparées en 2026 | Bae",
  description:
    "Jouer à deux, se poser une question par jour, faire un quiz : 4 applications pour couple comparées, dont la nôtre, avec ce qu'elles font bien et pour qui elles ne sont pas faites.",
  cover: "coverApp",
  answer:
    "Pour une soirée de questions sur un seul téléphone, prends Bae. Pour un rendez-vous quotidien où chacun répond de son côté, prends Paired. Pour un quiz qui vérifie si vous vous connaissez, prends Lovify (deux téléphones) ou Jeux de questions pour couples (un seul).",
  intro: [
    "Une application ne fait pas le travail à votre place. Elle sert à lancer une conversation que vous n'auriez pas eue. La bonne est donc celle que vous ouvrirez vraiment tous les deux.",
    "Soyons clairs : Bae est notre application. Nous la comparons aux autres à partir des fiches de l'App Store, et nous disons aussi quand une autre te conviendra mieux.",
  ],
  blocks: [
    {
      type: "comparison",
      id: "comparatif",
      title: "Le comparatif",
      columns: ["Application", "Le principe", "Téléphones", "Pour qui", "Note App Store"],
      rows: [
        ["Bae", "Plus de 500 questions par ambiance, lues à voix haute", "Un seul", "Une soirée ensemble", "4,2 (149 avis)"],
        ["Paired", "Une question par jour, puis la réponse de l'autre se débloque", "Un chacun", "Un rituel quotidien", "4,6 (3 848 avis)"],
        ["Lovify", "Un quiz : l'un répond, l'autre devine", "Un chacun", "Se défier sur qui connaît le mieux l'autre", "4,7 (477 avis)"],
        ["Jeux de questions pour couples", "17 quiz de 10 questions", "Un seul", "Une partie rapide", "4,4 (235 avis)"],
      ],
      note: "Notes et descriptions relevées sur l'App Store français le 16 décembre 2026. Les quatre se téléchargent gratuitement. Vérifie sur la fiche de chacune ce qui est payant.",
    },
    {
      type: "tips",
      id: "choisir",
      title: "Choisir selon votre situation",
      items: [
        { title: "Vous vivez ensemble et vos soirées se ressemblent", text: "Prends un jeu sur un seul téléphone. Le but est de vous regarder, pas d'avoir chacun votre écran. C'est l'idée de Bae." },
        { title: "Vous êtes à distance", text: "Prends une application où chacun répond depuis son téléphone, comme Paired. Bae se joue côte à côte : garde-la pour les retrouvailles." },
        { title: "L'un des deux n'aime pas parler de lui", text: "Commence par un quiz. Deviner la réponse de l'autre engage moins que livrer la sienne." },
        { title: "Vous traversez une vraie crise", text: "Aucune application ne remplace un professionnel. Un thérapeute de couple ou un conseiller conjugal est le bon premier appel." },
      ],
    },
    {
      type: "bae",
      title: "Essaie Bae ce soir",
      text: "Pose le téléphone entre vous, choisis une ambiance et lis la première question. Un thème est gratuit, pour voir si le jeu vous plaît.",
    },
    {
      type: "tips",
      id: "verifier",
      title: "4 choses à vérifier avant de payer",
      items: [
        { title: "Ce qui est gratuit", text: "Presque toutes ces applications offrent un début gratuit puis un abonnement. Joue une partie complète avant de décider." },
        { title: "Un abonnement ou deux", text: "Quand chacun a son téléphone, vérifie si un seul abonnement suffit pour vous deux." },
        { title: "La langue", text: "Une fiche en français ne garantit pas des questions bien traduites. Ouvre l'application et lis-en cinq." },
        { title: "Vos réponses", text: "Si tu écris des choses intimes, regarde la section Confidentialité de la fiche App Store. À voix haute, rien n'est enregistré." },
      ],
    },
  ],
  faq: [
    { q: "Quelle est la meilleure application gratuite pour couple ?", a: "Toutes celles de ce comparatif se téléchargent gratuitement, avec une partie payante. Bae offre un thème de questions. Pour zéro euro et sans rien installer, notre question du jour et nos listes de questions sont en accès libre sur ce site." },
    { q: "Existe-t-il une application pour couple à distance ?", a: "Oui. Choisis-en une où chacun joue depuis son téléphone, comme Paired ou Lovify. Bae se joue sur un seul téléphone, donc plutôt quand vous êtes réunis." },
    { q: "Bae existe-t-elle sur Android ?", a: "Non, Bae est disponible sur iPhone seulement pour le moment." },
    { q: "Une application peut-elle sauver un couple ?", a: "Non. Elle peut vous aider à recommencer à parler, ce qui est déjà utile. Si la souffrance dure, un professionnel du couple est la bonne personne." },
  ],
  related: ["test-de-couple", "question-du-jour", "questions-pour-couple"],
  updated: "2026-12-16",
};
