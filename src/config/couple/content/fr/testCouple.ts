import type { CouplePage } from "../../types";

export const testCouple: CouplePage = {
  key: "test-de-couple",
  slug: "test-de-couple",
  label: "Test de couple à faire à deux",
  h1: "Le test de couple à faire à deux",
  metaTitle: "Test de couple gratuit à faire à deux, sans inscription | Bae",
  description:
    "10 questions, un seul téléphone, chacun répond sans voir l'autre. À la fin, vous découvrez où vous êtes d'accord et de quoi parler ce soir. Gratuit, sans inscription.",
  cover: "coverTest",
  answer:
    "Ce test de couple gratuit se fait à deux sur un seul téléphone. Chacun réagit en secret aux mêmes 10 phrases sur la communication, les disputes, l'argent ou la tendresse. Le résultat montre vos réponses identiques, et les sujets à aborder ce soir. Ce n'est pas un test scientifique.",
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
        { title: "Refaites-le dans six mois", text: "Les réponses bougent avec la vie. Notez vos écarts d'aujourd'hui et comparez." },
      ],
    },
    {
      type: "tips",
      id: "phrases",
      title: "Les 10 phrases du test",
      intro: "Si vous préférez le papier : écrivez chacun « oui », « pas toujours » ou « non, j'aimerais que ça change » à côté de chaque phrase, puis comparez.",
      items: [
        { title: "On se parle vraiment, pas seulement d'organisation.", text: "Pour en parler ensuite : « De quoi aimerais-tu qu'on parle plus souvent ? »" },
        { title: "On s'écoute quand quelque chose nous pèse.", text: "Pour en parler ensuite : « Quand ça ne va pas, tu veux que je t'aide ou que je t'écoute ? »" },
        { title: "On rit souvent ensemble.", text: "Pour en parler ensuite : « Quel est notre dernier vrai fou rire ? »" },
        { title: "Après une dispute, on arrive à en reparler calmement.", text: "Pour en parler ensuite : « Qu'est-ce qui t'aide à redescendre après une dispute ? »" },
        { title: "Les tâches et la charge mentale sont bien partagées.", text: "Pour en parler ensuite : « À quelle tâche voudrais-tu ne plus avoir à penser ? »" },
        { title: "On s'accorde du temps rien qu'à deux.", text: "Pour en parler ensuite : « Quel soir de la semaine peut devenir le nôtre ? »" },
        { title: "Les gestes tendres font partie de nos journées.", text: "Pour en parler ensuite : « Quel geste de ma part te fait le plus de bien ? »" },
        { title: "On parle facilement de nos envies, au lit comme ailleurs.", text: "Pour en parler ensuite : « Quelle envie n'as-tu jamais osé me dire ? »" },
        { title: "On parle d'argent sans se tendre.", text: "Pour en parler ensuite : « Qu'est-ce qui te stresse le plus quand on parle d'argent ? »" },
        { title: "On regarde l'avenir dans la même direction.", text: "Pour en parler ensuite : « Comment nous imagines-tu dans cinq ans ? »" },
      ],
    },
    {
      type: "tips",
      id: "quel-test",
      title: "Quel test de couple choisir ?",
      items: [
        { title: "Pour rire et se taquiner", text: "Prends un quiz où l'un devine les réponses de l'autre, ou notre liste « Qui de nous deux ». Le but est de s'amuser, pas de faire le point." },
        { title: "Pour faire le point à deux", text: "Prends un test où chacun répond de son côté, comme celui de cette page. L'intérêt est dans l'écart entre vos réponses." },
        { title: "Pour savoir si vous êtes compatibles", text: "Aucun test en ligne ne peut le dire, et ceux qui comparent vos prénoms sont un simple jeu. Parler d'argent, d'enfants et de lieu de vie t'en apprendra plus." },
        { title: "Quand ça va vraiment mal", text: "Laisse les tests de côté et prends rendez-vous avec un conseiller conjugal ou un thérapeute de couple. Si tu as peur de l'autre, ne fais pas ce test ensemble. Le 3919 écoute les femmes victimes de violences, gratuitement et anonymement, jour et nuit. En danger immédiat, femme ou homme, appelle le 17 ou écris au 114 par SMS." },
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
  updated: "2026-12-17",
};
