import type { CouplePage } from "../../types";

export const applicationCouple: CouplePage = {
  key: "application-pour-couple",
  slug: "application-pour-couple",
  label: "Quelle application pour couple choisir ?",
  h1: "Quelle application pour couple choisir en 2026 ?",
  metaTitle: "Application pour couple : 8 applis comparées en 2026 | Bae",
  description:
    "8 applications pour couple comparées : sur un seul téléphone ou à distance, jeu de questions, quiz ou rituel du jour. Avec leurs notes, et pour qui elles ne sont pas faites.",
  cover: "coverApp",
  answer:
    "Pour jouer ensemble sur un seul iPhone, prends Bae, notre application (questions à voix haute), ou Jeux de questions pour couples (quiz). Pour jouer à distance, chacun sur son téléphone, prends LovBirdz ou Cray Cray. Pour une question par jour, prends Paired ou SumOne.",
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
        ["Jeux de questions pour couples", "17 quiz de 10 questions : l'un répond, l'autre devine", "Un seul", "Une partie rapide", "4,4 (236 avis)"],
        ["LovBirdz", "Un quiz en duo : l'un répond en secret, l'autre devine", "Un chacun", "S'amuser, même à distance", "4,8 (3 091 avis)"],
        ["Lovify", "Un quiz à rejoindre avec un code, plus de 50 thèmes", "Un chacun", "Se défier sur qui connaît le mieux l'autre", "4,7 (478 avis)"],
        ["Paired", "Une question par jour, puis la réponse de l'autre se débloque", "Un chacun", "Un rituel quotidien", "4,6 (3 848 avis)"],
        ["SumOne", "Une question par jour et un petit compagnon à faire grandir", "Un chacun", "Un rituel tout doux", "4,8 (957 avis)"],
        ["Cray Cray", "Un défi par jour : question, photo ou quiz", "Un chacun", "Garder le lien à distance", "4,6 (1 539 avis)"],
        ["OhMyLove", "Une question ou un quiz par jour, et des parcours par thème", "Un chacun", "Parler aussi des sujets sérieux", "4,8 (86 avis)"],
      ],
      note: "Notes et descriptions relevées sur l'App Store français le 17 décembre 2026. Nous n'avons pas testé les sept autres applications : nous résumons ce que leur fiche annonce. Les huit se téléchargent gratuitement. Toutes proposent des achats intégrés : vérifie sur leur fiche ce qui est payant. Pour Lovify, l'App Store n'indique que l'anglais comme langue de l'application.",
    },
    {
      type: "tips",
      id: "choisir",
      title: "Choisir selon votre situation",
      items: [
        { title: "Vous vivez ensemble et vos soirées se ressemblent", text: "Prends un jeu sur un seul téléphone. Le but est de vous regarder, pas d'avoir chacun votre écran. C'est l'idée de Bae." },
        { title: "Vous êtes à distance", text: "Prends une application où chacun répond depuis son téléphone, comme LovBirdz, Cray Cray ou Paired. Bae se joue côte à côte : garde-la pour les retrouvailles." },
        { title: "L'un des deux n'aime pas parler de lui", text: "Commence par un quiz. Deviner la réponse de l'autre engage moins que livrer la sienne." },
        { title: "Vous traversez une vraie crise", text: "Aucune application ne remplace un professionnel. Un thérapeute de couple ou un conseiller conjugal est le bon premier appel." },
      ],
    },
    {
      type: "bae",
      title: "Essaie Bae ce soir",
      text: "Pose le téléphone entre vous, choisis une ambiance et lis la première question. Les premières questions sont gratuites, pour voir si le jeu vous plaît. La suite est dans l'abonnement.",
    },
    {
      type: "tips",
      id: "verifier",
      title: "4 choses à vérifier avant de payer",
      items: [
        { title: "Ce qui est gratuit", text: "Certaines offrent un début gratuit, d'autres un essai de quelques jours avant l'abonnement. Joue une partie complète, et note la date de fin de l'essai." },
        { title: "Un abonnement ou deux", text: "Quand chacun a son téléphone, vérifie si un seul abonnement suffit pour vous deux." },
        { title: "La langue", text: "Une fiche en français ne garantit pas des questions bien traduites. Ouvre l'application et lis-en cinq." },
        { title: "Vos réponses", text: "Si tu écris des choses intimes, regarde la section Confidentialité de la fiche App Store. Ce que vous vous dites à voix haute reste entre vous, mais une application peut garder ce que tu y saisis, Bae comprise." },
      ],
    },
  ],
  faq: [
    { q: "Quelle est la meilleure application gratuite pour couple ?", a: "Toutes celles de ce comparatif se téléchargent gratuitement, avec une partie payante. Bae offre les premières questions, la suite est dans l'abonnement. Pour zéro euro et sans rien installer, notre question du jour et nos listes de questions sont en accès libre sur ce site." },
    { q: "Existe-t-il une application pour couple à distance ?", a: "Oui. Choisis-en une où chacun joue depuis son téléphone, comme LovBirdz, Cray Cray ou Paired. Bae se joue sur un seul téléphone, donc plutôt quand vous êtes réunis." },
    { q: "À quel jeu jouer à deux sur un seul iPhone ?", a: "Bae et Jeux de questions pour couples se jouent sur un seul téléphone. Avec Bae, vous lisez les questions à voix haute et vous en parlez. Avec l'autre, le premier répond à dix questions, puis passe l'appareil au second, qui devine." },
    { q: "Bae existe-t-elle sur Android ?", a: "Non, Bae est disponible sur iPhone seulement pour le moment." },
    { q: "Une application peut-elle sauver un couple ?", a: "Non. Elle peut vous aider à recommencer à parler, ce qui est déjà utile. Si la souffrance dure, un professionnel du couple est la bonne personne." },
  ],
  related: ["test-de-couple", "question-du-jour", "questions-pour-couple"],
  updated: "2026-12-17",
};
