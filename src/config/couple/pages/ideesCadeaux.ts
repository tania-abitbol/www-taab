import type { CouplePage } from "../types";

export const ideesCadeaux: CouplePage = {
  slug: "idees-cadeaux-couple",
  label: "Idées cadeaux pour son couple",
  h1: "Idées cadeaux pour son couple : 16 cadeaux à vivre à deux",
  metaTitle: "Idées cadeaux couple : 16 cadeaux à vivre à deux | Bae",
  description:
    "16 idées de cadeaux pour son copain ou sa copine, classées par intention : jouer, se souvenir, partir, se retrouver. Pour la Saint-Valentin, Noël ou un anniversaire de rencontre.",
  eyebrow: "Guide d'achat",
  intro: [
    "Le cadeau dont on se souvient est rarement le plus cher. C'est celui qui dit « je sais qui tu es » ou « j'ai envie de passer du temps avec toi ».",
    "Cette sélection ne retient que des cadeaux qui se vivent à deux. Nous ne les avons pas tous essayés : pour chacun, nous expliquons à qui il convient, à toi de comparer les modèles.",
  ],
  blocks: [
    {
      type: "products",
      id: "jouer",
      title: "Pour jouer ensemble",
      items: [
        { name: "Un jeu de cartes de questions", why: "Un paquet de cartes à sortir au dîner. Pour ceux qui aiment l'objet et veulent une soirée sans écran.", partner: "amazon", query: "jeu de cartes questions couple", linkLabel: "Voir les jeux de cartes" },
        { name: "Un jeu de société pour deux", why: "Beaucoup de jeux se jouent mal à deux. Cherche ceux qui sont conçus pour, avec des parties de moins de trente minutes.", partner: "amazon", query: "jeu de société 2 joueurs", linkLabel: "Voir les jeux à deux" },
        { name: "Un puzzle de votre photo", why: "Une photo de vous deux en mille pièces. Le cadeau dure plusieurs soirées, puis s'encadre.", partner: "etsy", query: "puzzle photo personnalisé couple", linkLabel: "Voir les puzzles personnalisés" },
        { name: "Un carnet de défis à deux", why: "Un défi par page à réaliser ensemble sur l'année. Pour les couples qui disent souvent « il faudrait qu'on le fasse ».", partner: "amazon", query: "carnet défis couple", linkLabel: "Voir les carnets de défis" },
      ],
    },
    {
      type: "bae",
      title: "Le cadeau à zéro euro : une partie de Bae",
      text: "Télécharge Bae avant de l'offrir, et glisse dans la carte « ce soir, on joue ». Plus de 500 questions pour accompagner n'importe quel autre cadeau.",
    },
    {
      type: "products",
      id: "se-souvenir",
      title: "Pour se souvenir",
      items: [
        { name: "Un album photo imprimé", why: "Les photos de l'année, triées et légendées. Demande du temps, et c'est bien ce qui touche.", partner: "amazon", query: "album photo à remplir couple", linkLabel: "Voir les albums" },
        { name: "La carte du ciel de votre rencontre", why: "Le ciel étoilé tel qu'il était le soir et à l'endroit de votre rencontre. Il faut connaître la date exacte.", partner: "etsy", query: "carte du ciel personnalisée rencontre", linkLabel: "Voir les cartes du ciel" },
        { name: "Un appareil photo instantané", why: "La photo sort tout de suite et finit sur le frigo. Prévois des recharges avec le cadeau.", partner: "amazon", query: "appareil photo instantané", linkLabel: "Voir les appareils instantanés" },
        { name: "Un livre « Nous deux » à remplir", why: "Des pages à compléter chacun de son côté : la première impression, le meilleur souvenir. À relire dans dix ans.", partner: "amazon", query: "livre à remplir couple notre histoire", linkLabel: "Voir les livres à remplir" },
      ],
    },
    {
      type: "products",
      id: "partir",
      title: "Pour partir",
      items: [
        { name: "Un coffret week-end", why: "La personne choisit elle-même la date et la destination. Vérifie la durée de validité avant d'acheter.", partner: "wonderbox", query: "", linkLabel: "Voir les coffrets week-end" },
        { name: "Une nuit insolite", why: "Cabane, bulle, péniche : un cadre qui fait la moitié du souvenir. Réserve tôt pour les week-ends.", partner: "smartbox", query: "", linkLabel: "Voir les nuits insolites" },
        { name: "Une activité à réserver", why: "Un cours, une dégustation ou une visite dans la ville de votre prochain voyage. À offrir avec le billet.", partner: "getyourguide", query: "activité en couple", linkLabel: "Voir les activités" },
        { name: "Une carte du monde à gratter", why: "Vous grattez chaque pays visité ensemble. Elle donne surtout envie de réserver le suivant.", partner: "amazon", query: "carte du monde à gratter", linkLabel: "Voir les cartes à gratter" },
      ],
    },
    {
      type: "products",
      id: "se-retrouver",
      title: "Pour se retrouver",
      items: [
        { name: "Un coffret de massage", why: "Huile, bougie, et vingt minutes chacun. Le cadeau qui s'utilise le soir même.", partner: "amazon", query: "coffret massage couple huile bougie", linkLabel: "Voir les coffrets massage" },
        { name: "Un cours de cuisine à deux", why: "Pour ceux qui aiment faire plutôt que recevoir. Vous repartez avec une recette à refaire.", partner: "wonderbox", query: "", linkLabel: "Voir les coffrets gastronomie" },
        { name: "Deux peignoirs assortis", why: "Le cadeau du dimanche matin. Choisis un coton épais, il servira des années.", partner: "amazon", query: "peignoir couple coton", linkLabel: "Voir les peignoirs" },
        { name: "Un bijou gravé", why: "Une date, des initiales, des coordonnées. Discret, et porté tous les jours.", partner: "etsy", query: "bijou gravé personnalisé couple", linkLabel: "Voir les bijoux gravés" },
      ],
    },
    {
      type: "tips",
      id: "bien-choisir",
      title: "Bien choisir",
      items: [
        { title: "Pars d'une phrase qu'il ou elle a dite", text: "« J'aimerais bien qu'on parte plus souvent » vaut toutes les listes. Relis vos derniers messages." },
        { title: "Offre du temps avec l'objet", text: "Un jeu avec la soirée pour y jouer, un coffret avec la date déjà posée. Sinon le cadeau reste dans un tiroir." },
        { title: "Écris la carte", text: "Trois lignes sur la raison de ce choix. C'est souvent ce qui est conservé." },
      ],
    },
  ],
  faq: [
    {
      q: "Quel cadeau offrir pour un anniversaire de rencontre ?",
      a: "Un cadeau qui parle de votre histoire : la carte du ciel du premier soir, un album de l'année, ou un retour sur le lieu de votre premier rendez-vous.",
    },
    {
      q: "Quel cadeau de couple à petit budget ?",
      a: "Un jeu de cartes de questions, un livre à remplir ou un album photo fait main coûtent peu. Une soirée entièrement organisée par tes soins ne coûte que du temps.",
    },
    {
      q: "Quel cadeau pour la Saint-Valentin quand on est ensemble depuis longtemps ?",
      a: "Quelque chose que vous n'avez jamais fait ensemble. Après plusieurs années, la nouveauté touche plus qu'un objet : une nuit ailleurs, un cours, un jeu qui change vos conversations.",
    },
  ],
  related: ["idees-de-date", "questions-relation-a-distance", "questions-pour-couple"],
  updated: "2026-12-14",
};
