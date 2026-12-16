import type { CouplePage } from "../../types";

export const ideesDeDate: CouplePage = {
  key: "idees-de-date",
  slug: "idees-de-date",
  label: "Idées de date en couple",
  h1: "24 idées de date en couple, à la maison ou dehors",
  metaTitle: "24 idées de date en couple, par budget (avec générateur) | Bae",
  description:
    "24 idées de date en couple triées par budget et par lieu, avec un générateur pour choisir à votre place. Du gratuit à la soirée où l'on se fait plaisir.",
  cover: "coverDates",
  intro: [
    "« On fait quoi ce soir ? » « Je ne sais pas, et toi ? » Le plus dur dans un rendez-vous à deux, c'est de le choisir.",
    "Indiquez votre budget et si vous voulez sortir. Le générateur propose une idée, et la liste complète est juste en dessous.",
  ],
  blocks: [
    {
      type: "tool",
      id: "generateur",
      title: "Le générateur d'idées de date",
      tool: "date-ideas",
    },
    {
      type: "bae",
      title: "L'idée la plus simple tient dans votre poche",
      text: "Une partie de Bae dure le temps d'un verre. Choisissez un thème, posez le téléphone entre vous deux, et la soirée est lancée.",
    },
    {
      type: "products",
      id: "reserver",
      title: "Quand vous préférez réserver",
      intro: "Pour les soirs où personne ne veut organiser, ou pour offrir le rendez-vous.",
      items: [
        { name: "Un coffret pour deux", why: "Dîner, nuit insolite ou spa : on choisit la date et le lieu plus tard. Idéal quand vos agendas ne se croisent jamais.", photo: "dinner", partner: "wonderbox", query: "" },
        { name: "Un week-end à deux", why: "Une nuit loin de chez vous change plus la conversation que dix dîners. Chambre et petit-déjeuner compris dans les coffrets séjour.", photo: "lake", partner: "smartbox", query: "" },
        { name: "Un atelier ou une visite", why: "Cuisine, dégustation, visite de votre propre ville : une date, une activité, plus rien à organiser.", photo: "workshop", partner: "getyourguide", query: "atelier couple" },
        { name: "Une affiche de 100 dates à gratter", why: "Cent idées cachées sous une pellicule. Vous en grattez une par semaine, sans pouvoir tricher.", photo: "cheers", partner: "amazon", query: "affiche à gratter 100 dates couple" },
      ],
    },
    {
      type: "tips",
      id: "reussir",
      title: "Ce qui fait un bon rendez-vous",
      items: [
        { title: "Une date dans l'agenda", text: "« Un de ces soirs » n'arrive jamais. Fixez le jour, comme pour un dîner avec des amis." },
        { title: "Chacun son tour", text: "L'un organise ce mois-ci, l'autre le mois prochain. Celui qui n'organise pas n'a pas le droit de critiquer." },
        { title: "Une chose nouvelle", text: "Un lieu, un plat, une activité : un seul élément inconnu suffit pour que la soirée ne ressemble pas aux autres." },
        { title: "Les téléphones à l'écart", text: "Pas besoin de les éteindre. Hors de la table et hors de la main, c'est déjà une autre soirée." },
      ],
    },
  ],
  faq: [
    {
      q: "Quelle idée de date quand on n'a pas de budget ?",
      a: "La balade sans destination, la soirée questions, la playlist de votre histoire ou le lever de soleil ne coûtent rien. Choisissez « Gratuit » dans le générateur pour toutes les voir.",
    },
    {
      q: "Que faire en couple à la maison un soir de semaine ?",
      a: "Une activité courte avec un début et une fin : une dégustation à l'aveugle, un tournoi de trois jeux, une soirée sans écran. Le format compte plus que la durée.",
    },
    {
      q: "À quelle fréquence prévoir un rendez-vous à deux ?",
      a: "Le rythme qui tient est celui que vous respectez. Un soir fixe toutes les deux semaines vaut mieux qu'une promesse hebdomadaire abandonnée au bout d'un mois.",
    },
  ],
  related: ["idees-cadeaux-couple", "questions-pour-couple", "tu-preferes-couple"],
  updated: "2026-12-16",
};
