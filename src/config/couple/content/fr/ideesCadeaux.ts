import type { CouplePage } from "../../types";

export const ideesCadeaux: CouplePage = {
  key: "idees-cadeaux-couple",
  slug: "idees-cadeaux-couple",
  label: "Idées cadeaux pour son couple",
  h1: "Idées cadeaux pour son couple : 19 cadeaux à vivre à deux",
  metaTitle: "Cadeau pour couple : 19 idées, de Noël à la Saint-Valentin | Bae",
  description:
    "19 idées de cadeaux pour son copain ou sa copine, pour jouer, se souvenir, partir ou se retrouver. À Noël, à la Saint-Valentin ou pour votre anniversaire.",
  cover: "coverGifts",
  answer:
    "Un bon cadeau de couple se vit à deux : un jeu de questions pour une soirée, un livre à remplir ensemble pour garder vos souvenirs, un week-end pour changer d'air. À petit budget, une soirée que tu organises de bout en bout touche autant qu'un objet.",
  intro: [
    "Le cadeau dont on se souvient est rarement le plus cher. C'est celui qui dit « j'ai envie de passer du temps avec toi ».",
    "Voici 19 idées qui se vivent à deux, à offrir à Noël, à la Saint-Valentin ou sans aucune raison. Nous ne les avons pas toutes essayées : nous te donnons l'idée, à toi de choisir le modèle.",
  ],
  blocks: [
    {
      type: "products",
      id: "jouer",
      title: "Pour jouer ensemble",
      items: [
        { name: "Un jeu de cartes de questions", why: "Une carte, une question, et la soirée part toute seule. À poser sur la table du dîner, sans écran.", photo: "cards", partner: "amazon", query: "jeu de cartes questions couple" },
        { name: "Un jeu de société pour deux", why: "La revanche de la semaine dernière, bougies comprises. Choisis un jeu pensé pour deux, avec des parties de moins de trente minutes.", photo: "boardGame", partner: "amazon", query: "jeu de société 2 joueurs" },
        { name: "Un puzzle de votre photo", why: "Votre plus belle photo, en mille morceaux. Plusieurs soirées à deux, puis un cadre au mur.", photo: "puzzle", partner: "etsy", query: "puzzle photo personnalisé couple" },
        { name: "Un carnet de défis à deux", why: "Un défi par page, à cocher ensemble toute l'année. Pour en finir avec « il faudrait qu'on le fasse ».", photo: "notebook", partner: "amazon", query: "carnet défis couple" },
      ],
    },
    {
      type: "bae",
      title: "Le petit plus : une partie de Bae",
      text: "Télécharge Bae avant de l'offrir, et glisse dans la carte « ce soir, on joue ». Les premières questions sont gratuites, les autres sont dans l'abonnement.",
    },
    {
      type: "products",
      id: "se-souvenir",
      title: "Pour se souvenir",
      items: [
        { name: "Un album photo imprimé", why: "Vos photos dorment dans un téléphone. Imprimées et légendées à la main, elles se feuillettent pendant des années.", photo: "album", partner: "amazon", query: "album photo à remplir couple" },
        { name: "La carte du ciel de votre rencontre", why: "Le ciel exact du soir où tout a commencé. Il te faut la date et le lieu exacts.", photo: "stars", partner: "etsy", query: "carte du ciel personnalisée rencontre" },
        { name: "Un appareil photo instantané", why: "Clic, la photo sort, et elle finit sur le frigo. Pense à glisser une recharge dans le paquet.", photo: "camera", partner: "amazon", query: "appareil photo instantané" },
        { name: "Un livre « Nous deux » à remplir", why: "La première impression, le meilleur souvenir, ce qu'on n'a jamais dit. À remplir chacun de son côté, à relire dans dix ans.", photo: "book", partner: "amazon", query: "livre à remplir couple notre histoire" },
      ],
    },
    {
      type: "products",
      id: "partir",
      title: "Pour partir",
      items: [
        { name: "Un coffret week-end", why: "Deux jours rien qu'à vous, à la date de son choix. Vérifie la durée de validité avant d'acheter.", photo: "weekend", partner: "wonderbox", query: "" },
        { name: "Une nuit insolite", why: "Une cabane, une bulle, une péniche : on s'en souvient encore des années après. Réserve tôt pour un week-end.", photo: "cabin", partner: "smartbox", query: "" },
        { name: "Une activité à réserver", why: "Une dégustation, un cours, une visite dans la ville de votre prochain voyage. À glisser dans l'enveloppe avec le billet.", photo: "toast", partner: "getyourguide", query: "activité en couple" },
        { name: "Une carte du monde à gratter", why: "Un pays visité, un pays gratté. Accrochée au mur, elle donne surtout envie de réserver le suivant.", photo: "pinMap", partner: "amazon", query: "carte du monde à gratter" },
      ],
    },
    {
      type: "products",
      id: "se-retrouver",
      title: "Pour se retrouver",
      items: [
        { name: "Un coffret de massage", why: "Huile, bougie, vingt minutes chacun. Le cadeau qui s'ouvre et s'utilise le soir même.", photo: "massage", partner: "amazon", query: "coffret massage couple huile bougie" },
        { name: "Un cours de cuisine à deux", why: "De la farine partout et une recette à refaire à la maison. Pour ceux qui préfèrent faire plutôt que recevoir.", photo: "cooking", partner: "wonderbox", query: "" },
        { name: "Deux peignoirs assortis", why: "L'hôtel, mais tous les dimanches matin. Choisis un coton épais, il servira des années.", photo: "bathrobes", partner: "amazon", query: "peignoir couple coton" },
        { name: "Un bijou gravé", why: "Une date, des initiales, des coordonnées. Un secret à deux, porté tous les jours.", photo: "jewellery", partner: "etsy", query: "bijou gravé personnalisé couple" },
      ],
    },
    {
      type: "products",
      id: "saint-valentin",
      title: "Pour la Saint-Valentin",
      intro: "Trois idées à ouvrir le 14 février, et à faire durer le reste de l'année.",
      items: [
        { name: "Une affiche de rendez-vous à gratter", why: "Une case, une sortie à faire ensemble. De quoi avoir une réponse toute prête à « on fait quoi ce week-end ? ».", photo: "cheers", partner: "amazon", query: "affiche à gratter couple rendez-vous en amoureux" },
        { name: "Deux bracelets assortis", why: "Un chacun, discret, à porter tous les jours. Mesure vos poignets avant de commander.", photo: "bracelet", partner: "amazon", query: "bracelet couple duo" },
        { name: "Un dîner à préparer à deux", why: "Un appareil à fondue, deux fourchettes, et personne ne se lève de table. Le restaurant sera complet, pas votre salon.", photo: "dinner", partner: "amazon", query: "appareil à fondue 2 personnes" },
      ],
    },
    {
      type: "tips",
      id: "quel-moment",
      title: "Selon votre histoire",
      items: [
        { title: "Ensemble depuis quelques mois", text: "Reste léger : un jeu, un dîner, une sortie. Un bijou gravé ou un long voyage peut mettre la pression trop tôt." },
        { title: "Ensemble depuis des années", text: "Évite l'objet utile pour la maison. Offre une première fois : un cours, une nuit ailleurs, un jeu qui change vos conversations." },
        { title: "À distance", text: "Choisis un cadeau qui s'utilise le même soir chacun chez soi, ou le billet pour vous voir. Notre page sur la relation à distance en propose d'autres." },
        { title: "Cadeau personnalisé", text: "Photo, gravure, carte du ciel : regarde le délai de fabrication avant de payer, et commande plusieurs semaines avant la date." },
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
  updated: "2026-12-17",
};
