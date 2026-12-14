export type DateBudget = "gratuit" | "petit" | "plaisir";
export type DatePlace = "maison" | "dehors";

export type DateIdea = { title: string; text: string; budget: DateBudget; place: DatePlace };

export const BUDGET_LABELS: Record<DateBudget, string> = {
  gratuit: "Gratuit",
  petit: "Moins de 30 €",
  plaisir: "On se fait plaisir",
};

export const PLACE_LABELS: Record<DatePlace, string> = { maison: "À la maison", dehors: "Dehors" };

export const DATE_IDEAS: DateIdea[] = [
  { title: "Le dîner à l'aveugle", text: "Chacun cuisine un plat sans dire lequel. L'autre goûte les yeux bandés et devine les ingrédients.", budget: "petit", place: "maison" },
  { title: "La soirée questions", text: "Téléphones retournés, un verre chacun, et une question à tour de rôle. Celui qui esquive fait la vaisselle.", budget: "gratuit", place: "maison" },
  { title: "Le premier rendez-vous, rejoué", text: "Retournez là où tout a commencé, ou recréez le décor à la maison. Chacun raconte sa version de la soirée.", budget: "petit", place: "dehors" },
  { title: "Le ciné maison avec entracte", text: "Un film choisi par l'un, les snacks par l'autre, et une vraie pause au milieu pour débattre de la fin.", budget: "gratuit", place: "maison" },
  { title: "La balade sans destination", text: "À chaque carrefour, l'un de vous choisit gauche ou droite. Vous vous arrêtez au premier endroit qui vous plaît.", budget: "gratuit", place: "dehors" },
  { title: "Le pique-nique au coucher du soleil", text: "Un plaid, de quoi grignoter, et l'heure du coucher du soleil vérifiée avant de partir.", budget: "petit", place: "dehors" },
  { title: "Le tournoi de jeux", text: "Trois jeux, un trophée ridicule, et le perdant doit un massage de dix minutes.", budget: "gratuit", place: "maison" },
  { title: "Le musée à deux vitesses", text: "Chacun choisit en secret l'œuvre qui ressemble le plus à l'autre, puis vous comparez à la sortie.", budget: "petit", place: "dehors" },
  { title: "La playlist de votre histoire", text: "Dix chansons chacun, une par souvenir. Vous les écoutez dans l'ordre en racontant pourquoi.", budget: "gratuit", place: "maison" },
  { title: "Le cours à deux", text: "Poterie, cuisine, cocktail, danse : une heure à être débutants ensemble.", budget: "plaisir", place: "dehors" },
  { title: "La nuit ailleurs", text: "Une chambre à moins d'une heure de chez vous. Changer de lit suffit souvent à changer de conversation.", budget: "plaisir", place: "dehors" },
  { title: "Le spa à la maison", text: "Bain ou douche chaude, bougies, huile de massage, et vingt minutes chacun sans regarder l'heure.", budget: "petit", place: "maison" },
  { title: "Le marché puis la cuisine", text: "Dix euros chacun au marché, sans se concerter. Vous cuisinez avec ce que vous avez rapporté.", budget: "petit", place: "dehors" },
  { title: "L'album photo", text: "Triez vos photos de l'année et gardez-en trente. Vous allez rire, et retrouver des week-ends oubliés.", budget: "gratuit", place: "maison" },
  { title: "Le lever de soleil", text: "Réveil tôt, thermos de café, un point de vue. Le petit-déjeuner d'après fait partie du rendez-vous.", budget: "gratuit", place: "dehors" },
  { title: "Le restaurant tiré au sort", text: "Chacun écrit trois cuisines sur un papier. Vous en tirez une et vous réservez dans l'heure.", budget: "plaisir", place: "dehors" },
  { title: "La liste des envies", text: "Écrivez chacun dix choses à faire ensemble cette année. Les envies en commun passent en premier.", budget: "gratuit", place: "maison" },
  { title: "La dégustation maison", text: "Trois chocolats, trois fromages ou trois vins, notés à l'aveugle. Le moins cher gagne plus souvent qu'on croit.", budget: "petit", place: "maison" },
  { title: "Le touriste dans sa ville", text: "Faites la visite que vous conseillez aux autres et que vous n'avez jamais faite.", budget: "petit", place: "dehors" },
  { title: "La soirée sans écran", text: "Téléphones dans un tiroir à 20 h. Un jeu, un bain, une conversation : ce qui vient.", budget: "gratuit", place: "maison" },
  { title: "Le karaoké du salon", text: "Une enceinte, les paroles à l'écran, et l'interdiction de chanter juste.", budget: "gratuit", place: "maison" },
  { title: "La randonnée et son goûter", text: "Deux heures de marche avec une récompense en haut. Choisissez la récompense avant l'itinéraire.", budget: "gratuit", place: "dehors" },
  { title: "Le brunch au lit", text: "Celui qui se lève prépare tout, l'autre choisit la musique. On inverse le week-end suivant.", budget: "petit", place: "maison" },
  { title: "L'activité qui fait peur à l'un des deux", text: "Escalade, karting, saut à l'élastique : l'un choisit, l'autre a un droit de veto, un seul.", budget: "plaisir", place: "dehors" },
];
