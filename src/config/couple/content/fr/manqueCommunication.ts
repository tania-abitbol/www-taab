import type { CouplePage } from "../../types";

export const manqueCommunication: CouplePage = {
  key: "manque-de-communication-couple",
  slug: "manque-de-communication-couple",
  label: "Manque de communication",
  h1: "Manque de communication dans le couple : que faire, concrètement",
  metaTitle: "Manque de communication dans le couple : que faire ? | Bae",
  description:
    "Pourquoi on finit par ne parler que d'organisation, 6 gestes pour relancer le dialogue et 12 questions pour recommencer en douceur.",
  cover: "coverCommunication",
  topic: "talk",
  answer:
    "Commence petit : dix minutes par jour, téléphones rangés, avec une question qui n'a rien à voir avec l'organisation. Parle de ce que tu ressens plutôt que de ce que l'autre fait mal, et écoute la réponse sans la corriger. Si chaque tentative tourne au conflit, un thérapeute de couple peut servir de cadre.",
  intro: [
    "Vous vous parlez tous les jours. Des courses, des horaires, de la facture à payer. Et pourtant, tu as l'impression de ne plus rien savoir de ce qui se passe dans la tête de l'autre.",
    "C'est souvent ça, le manque de communication : pas le silence, mais des échanges qui ne servent plus qu'à faire tourner la maison.",
  ],
  blocks: [
    {
      type: "tips",
      id: "signes",
      title: "Les signes qui ne trompent pas",
      items: [
        { title: "Tout est logistique", text: "Si on enlève les enfants, le travail et les courses, il ne reste presque rien de vos conversations." },
        { title: "Tu racontes d'abord aux autres", text: "La bonne nouvelle part à une amie ou à un collègue. Ton partenaire l'apprend plus tard, en passant." },
        { title: "Tu devines au lieu de demander", text: "« De toute façon, je sais ce qu'il va dire. » À force de deviner, on parle à une version de l'autre qui n'existe plus." },
        { title: "Tu évites certains sujets", text: "L'argent, le sexe, la famille. Tu les contournes parce que la dernière fois s'est mal passée." },
      ],
    },
    {
      type: "text",
      id: "pourquoi",
      title: "Pourquoi on arrête de se parler",
      paragraphs: [
        "Rarement par manque d'amour. Le plus souvent, par fatigue : le soir, l'écran demande moins d'effort qu'une vraie question. Puis l'habitude s'installe, et relancer devient gênant.",
        "Il y a aussi la protection. Quand une phrase a déclenché trois disputes, on apprend à ne plus la dire. Le calme revient, mais le sujet reste là.",
        "La bonne nouvelle : le but n'est pas de tout régler. Selon l'institut Gottman, qui étudie les couples depuis des décennies, 69 % des désaccords de couple ne disparaissent jamais vraiment. Ce qui compte, c'est de pouvoir en parler sans se blesser.",
      ],
    },
    {
      type: "tips",
      id: "que-faire",
      title: "6 gestes pour relancer le dialogue",
      items: [
        { title: "1. Fixe dix minutes", text: "Après le dîner, avant l'écran. Dix minutes, c'est assez court pour que personne ne redoute le moment." },
        { title: "2. Interdis la logistique", text: "Pendant ces dix minutes, pas de planning ni de factures. Note-les ailleurs, elles attendront." },
        { title: "3. Pose une question précise", text: "« Ça va ? » appelle « oui ». « Qu'est-ce qui t'a pesé aujourd'hui ? » appelle une réponse." },
        { title: "4. Commence par « je »", text: "« Je me sens seul le soir » s'entend. « Tu es toujours sur ton téléphone » déclenche une défense." },
        { title: "5. Reformule avant de répondre", text: "« Si je comprends bien, tu as eu l'impression que… » Souvent, la dispute s'arrête là : l'autre voulait être compris." },
        { title: "6. Dis merci pour une chose", text: "Un remerciement précis par jour. On ose plus facilement se confier à quelqu'un qui remarque le bon." },
      ],
    },
    {
      type: "bae",
      title: "Si tu ne sais pas par où commencer",
      text: "Bae pose la question à ta place. Vous jouez sur un seul téléphone, la conversation vient toute seule. C'est un jeu, pas une thérapie : un premier pas pour se reparler.",
    },
    {
      type: "questions",
      id: "questions",
      title: "12 questions pour recommencer",
      intro: "Une ou deux par soir, pas plus. Celui qui pose la question y répond aussi.",
      items: [
        "Qu'est-ce qui t'a fait du bien aujourd'hui ?",
        "De quoi as-tu envie de me parler depuis un moment ?",
        "Quand est-ce que tu te sens le plus écouté par moi ?",
        "Qu'est-ce que je fais qui te donne envie de te taire ?",
        "Quel sujet voudrais-tu qu'on arrive à aborder plus calmement ?",
        "Qu'est-ce qui te fatigue le plus en ce moment ?",
        "De quoi es-tu fier et dont je n'ai pas assez parlé ?",
        "Qu'est-ce qui te manque de nos débuts ?",
        "Quand tu vas mal, tu préfères que je t'écoute ou que je t'aide ?",
        "Quelle petite chose pourrais-je faire cette semaine pour t'alléger ?",
        "Qu'est-ce que tu aimerais qu'on fasse plus souvent à deux ?",
        "À quel moment de la journée veux-tu qu'on se retrouve ?",
      ],
    },
    {
      type: "text",
      id: "aide",
      title: "Quand demander de l'aide",
      paragraphs: [
        "Si chaque échange finit en cris ou en silence, si l'un de vous a décroché, ou si la situation dure depuis des mois, un thérapeute de couple ou un conseiller conjugal vous donnera un cadre. Ce n'est pas un aveu d'échec, et on peut y aller seul au début.",
        "Si tu te tais parce que tu as peur de la réaction de l'autre, ce n'est plus un problème de communication. En France, le 3919 écoute les femmes victimes de violences, gratuitement et anonymement, jour et nuit. En danger immédiat, appelle le 17 ou écris au 114 par SMS.",
      ],
    },
  ],
  faq: [
    { q: "Un couple peut-il survivre sans communication ?", a: "Il peut tenir longtemps, mais la distance grandit. Les petits désaccords jamais dits s'accumulent. Dix minutes de vraie conversation par jour valent mieux qu'une grande discussion tous les six mois." },
    { q: "Comment parler à quelqu'un qui ne veut pas parler ?", a: "Choisis un moment où vous êtes côte à côte plutôt que face à face : en marchant, en voiture, en cuisinant. Pose une seule question, légère, et laisse le silence durer. Dis-lui aussi que tu n'attends pas une solution." },
    { q: "Comment lui dire qu'on manque de communication sans le braquer ?", a: "Parle de ton envie, pas de son défaut : « Nos discussions me manquent, j'aimerais qu'on retrouve un moment à nous. » Propose ensuite un premier rendez-vous court, le soir même ou le lendemain." },
  ],
  sources: [{ label: "The Gottman Institute, recherches sur les couples (en anglais)", url: "https://www.gottman.com/about/research/couples/" }],
  related: ["on-ne-se-parle-plus-couple", "dispute-de-couple", "test-de-couple"],
  updated: "2026-12-16",
};
