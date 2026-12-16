import type { CouplePage } from "../../types";

export const disputeCouple: CouplePage = {
  key: "dispute-de-couple",
  slug: "dispute-de-couple",
  label: "Dispute de couple",
  h1: "Dispute de couple : comment se réconcilier sans faire semblant",
  metaTitle: "Dispute de couple : comment se réconcilier ? | Bae",
  description:
    "Calmer une dispute qui monte, s'excuser pour de vrai, reparler du sujet à froid : les étapes d'une réconciliation qui tient, et 8 questions à se poser après.",
  cover: "coverArgument",
  topic: "talk",
  answer:
    "Faites d'abord une vraie pause, au moins vingt minutes, en disant quand vous reprenez. Puis chacun raconte ce qu'il a ressenti, sans être coupé, et reconnaît sa part. Terminez par une seule chose à changer la prochaine fois. Se réconcilier, c'est se comprendre, pas décider qui avait raison.",
  intro: [
    "Ça commence par la vaisselle et ça finit par « de toute façon, c'est toujours pareil ». Le sujet du départ a disparu, il ne reste que la blessure.",
    "Se disputer n'a rien d'anormal. Ce qui abîme un couple, ce sont les disputes qu'on ne répare jamais.",
  ],
  blocks: [
    {
      type: "tips",
      id: "pendant",
      title: "Pendant la dispute : faire redescendre",
      items: [
        { title: "Demande une pause, avec une heure", text: "« Je suis trop énervé pour t'écouter. On reprend à 21 h. » Partir sans rien dire fait plus peur que la dispute." },
        { title: "Un seul sujet", text: "La vaisselle, pas la vaisselle plus ta mère plus les vacances de 2023. Le reste aura son tour." },
        { title: "Bannis « toujours » et « jamais »", text: "Ils sont presque toujours faux, et l'autre ne répondra qu'à ça." },
        { title: "Pas de coup bas", text: "Ce que l'autre t'a confié un jour de faiblesse ne doit jamais servir d'arme. La confiance met longtemps à revenir." },
      ],
    },
    {
      type: "tips",
      id: "apres",
      title: "Après : se réconcilier en 5 étapes",
      items: [
        { title: "1. Vérifie que vous êtes calmes", text: "Si ton cœur bat encore vite, attends. Une réconciliation forcée relance souvent la dispute." },
        { title: "2. Chacun raconte, l'autre se tait", text: "Deux minutes chacun. Pas les faits, votre vécu : « Je me suis senti seul quand… »" },
        { title: "3. Reconnais ta part", text: "Même petite. « J'ai haussé le ton, et ce n'était pas juste. » Sans « mais » derrière." },
        { title: "4. Cherchez le vrai sujet", text: "Derrière la vaisselle, il y a souvent « je me sens seul à tout porter ». C'est de ça qu'il faut parler." },
        { title: "5. Une seule résolution", text: "Petite et vérifiable : « Je range la cuisine les soirs où tu cuisines. » Pas « je vais changer »." },
      ],
    },
    {
      type: "tips",
      id: "excuses",
      title: "S'excuser pour de vrai",
      items: [
        { title: "Ce qui marche", text: "« Je suis désolé de t'avoir coupé la parole devant tes amis. Tu as dû te sentir rabaissé. La prochaine fois, je t'en parle en rentrant. »" },
        { title: "Ce qui relance la dispute", text: "« Désolé si tu l'as mal pris. » L'excuse porte sur sa réaction, pas sur ton geste." },
      ],
    },
    {
      type: "bae",
      title: "Une fois le calme revenu, retrouvez-vous",
      text: "Quand le sujet est réglé, offrez-vous un moment léger. Bae vous lance des questions pour rire et vous redécouvrir, sur un seul téléphone.",
    },
    {
      type: "questions",
      id: "questions",
      title: "8 questions à se poser après une dispute",
      intro: "À froid, le lendemain par exemple.",
      items: [
        "Qu'est-ce qui t'a fait le plus mal dans ce que j'ai dit ?",
        "De quoi avais-tu besoin à ce moment-là ?",
        "À quel moment la discussion a-t-elle dérapé, pour toi ?",
        "Quel était le vrai sujet, au fond ?",
        "Qu'est-ce que j'ai fait qui t'a aidé à te calmer ?",
        "Quel mot ou quel geste peut nous servir de signal pour faire une pause ?",
        "Qu'est-ce qu'on change, concrètement, la prochaine fois ?",
        "Est-ce qu'il reste quelque chose que tu n'as pas osé me dire ?",
      ],
    },
    {
      type: "text",
      id: "toujours-la-meme",
      title: "Quand c'est toujours la même dispute",
      paragraphs: [
        "C'est le cas de la plupart des couples. Selon l'institut Gottman, 69 % des désaccords viennent de différences durables de caractère ou de mode de vie. L'un est économe, l'autre dépensier : ça ne changera pas en une soirée.",
        "Pour ces sujets, ne cherchez pas la solution définitive. Cherchez un arrangement qui vous va pour les trois prochains mois, puis refaites le point.",
      ],
    },
    {
      type: "text",
      id: "limite",
      title: "Ce qui n'est plus une dispute",
      paragraphs: [
        "Des insultes répétées, des menaces, un objet lancé, un coup, le contrôle de ton téléphone ou de tes sorties : ce n'est pas un conflit de couple, et tu n'as pas à chercher ta part.",
        "En France, le 3919 écoute les femmes victimes de violences, gratuitement et anonymement, jour et nuit. En danger immédiat, appelle le 17 ou écris au 114 par SMS.",
      ],
    },
  ],
  faq: [
    { q: "Est-ce normal de se disputer tous les jours ?", a: "Des agacements quotidiens, c'est fréquent, surtout en période de fatigue. Si ce sont de vraies disputes, qui blessent et ne se réparent pas, c'est le signe qu'un sujet de fond attend, et un thérapeute de couple peut vous aider à le nommer." },
    { q: "Faut-il se réconcilier avant de dormir ?", a: "Pas à tout prix. Fatigués, on se comprend mal. Vous pouvez vous dire « je t'aime, on en reparle demain à midi » et dormir." },
    { q: "Comment se réconcilier quand l'autre refuse de parler ?", a: "Laisse une porte ouverte avec un message court et sans reproche, puis respecte son temps. Propose un moment précis plutôt que d'insister toutes les heures." },
  ],
  sources: [{ label: "The Gottman Institute, recherches sur les couples (en anglais)", url: "https://www.gottman.com/about/research/couples/" }],
  related: ["on-ne-se-parle-plus-couple", "manque-de-communication-couple", "idees-de-date"],
  updated: "2026-12-16",
};
