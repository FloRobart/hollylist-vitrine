/**
 * Frequently asked questions. Reused on the home page, the FAQ page,
 * the FAQPage structured data and the llms.txt file.
 * The answers are written to be quoted as they are (complete sentences
 * that name HollyList), which helps AI engines.
 */
export interface Faq {
  question: string;
  answer: string;
  /** Shown on the home page. */
  isOnHomePage?: boolean;
}

export const FAQS: Faq[] = [
  {
    question: "Qu'est-ce que HollyList ?",
    answer:
      "HollyList est une application gratuite qui réunit tout ce qui concerne vos proches : ce qu'ils aiment et n'aiment pas, les événements à ne pas oublier (anniversaires, Noël, fête des mères, mariage, crémaillère…), vos idées et vos cadeaux. Elle vous prévient 1 mois et 1 semaine avant chaque événement, pour avoir le temps de trouver le bon cadeau. Elle permet aussi de créer sa propre liste d'envies et de la partager à ses proches par un simple lien.",
    isOnHomePage: true,
  },
  {
    question: 'HollyList est-elle gratuite ?',
    answer:
      "Oui. HollyList est 100 % gratuite : pas d'abonnement, pas de version premium, pas de publicité et pas de lien sponsorisé vers une boutique. C'est un projet open source sous licence GPL-3.0, développé par Floris Robart.",
    isOnHomePage: true,
  },
  {
    question: 'Mes proches doivent-ils créer un compte pour voir ma liste d’envies ?',
    answer:
      "Non. Vos proches ouvrent votre liste d'envies avec le lien que vous leur envoyez, sans compte, sans mot de passe et sans rien installer. Ils voient vos envies, et peuvent appuyer sur « Je l'offre » pour en réserver une.",
    isOnHomePage: true,
  },
  {
    question: 'Comment éviter d’offrir deux fois le même cadeau ?',
    answer:
      "Dans une liste d'envies HollyList partagée, chaque proche peut réserver le cadeau qu'il offre avec le bouton « Je l'offre », en indiquant son prénom s'il le souhaite. Les autres proches voient aussitôt que ce cadeau est pris et en choisissent un autre. Seul celui qui a réservé peut annuler sa réservation, depuis l'appareil avec lequel il l'a faite.",
    isOnHomePage: true,
  },
  {
    question: 'Est-ce que je vois qui m’offre quoi ?',
    answer:
      "Non, et c'est voulu : la surprise est gardée. Les réservations de vos proches vous sont toujours cachées, même quand vous ouvrez votre propre lien avec « Voir comme un proche ». Seuls vos proches voient ce qui est déjà réservé.",
    isOnHomePage: true,
  },
  {
    question: 'Quand HollyList me prévient-elle d’un événement ?',
    answer:
      "HollyList envoie une notification 1 mois avant chaque événement daté, puis une autre 1 semaine avant. Elle rappelle la date, l'âge fêté pour un anniversaire, et où en sont les cadeaux (pas encore de cadeau, à acheter, prêt). Elle ne nomme jamais un cadeau : l'écran peut être vu par la personne à qui il est destiné.",
    isOnHomePage: true,
  },
  {
    question: 'Sur quels appareils fonctionne HollyList ?',
    answer:
      "HollyList fonctionne dans n'importe quel navigateur récent, sur ordinateur, tablette et téléphone. Sur Android, une application est aussi disponible (fichier APK). Sur iPhone et iPad, il suffit d'ajouter HollyList à l'écran d'accueil depuis Safari, ce qui est aussi nécessaire pour y recevoir les rappels. Vos données sont les mêmes sur tous vos appareils.",
    isOnHomePage: true,
  },
  {
    question: 'Comment créer un compte HollyList ?',
    answer:
      "Ouvrez l'application, saisissez votre adresse email, puis le code de 6 caractères reçu par email. Il n'y a pas de mot de passe à créer ni à retenir : la connexion et l'inscription ne font qu'un. À la première utilisation, vous choisissez ensuite un code à 4 chiffres qui cache l'application aux regards indiscrets.",
  },
  {
    question: 'Quels événements puis-je suivre avec HollyList ?',
    answer:
      "HollyList connaît les anniversaires, Noël, la Saint-Valentin, Pâques, les fêtes des mères, des pères, des grands-mères et des grands-pères, la fête du prénom, les anniversaires de mariage, les mariages, naissances, baptêmes, crémaillères, diplômes, départs à la retraite, fêtes et soirées, ainsi que tout autre événement que vous nommez vous-même. Les dates des fêtes du calendrier sont calculées automatiquement chaque année, et celle de chaque anniversaire vient de la date de naissance du proche.",
  },
  {
    question: 'À quoi sert le code à 4 chiffres ?',
    answer:
      "Le code à 4 chiffres cache HollyList aux personnes qui utilisent le même appareil que vous, pour qu'elles ne découvrent pas leurs cadeaux. Il est demandé à chaque ouverture et après 1 minute passée hors de l'application. C'est le même code sur tous vos appareils. Si vous l'oubliez, « Code oublié ? » vous déconnecte : après vous être reconnecté par email, vous en choisissez un nouveau.",
  },
  {
    question: 'Que devient ma liste de Noël l’année suivante ?',
    answer:
      "Une fois Noël passé, HollyList vous propose de « Passer à Noël 2027 » : vos envies et le lien déjà envoyé sont gardés, et seules les réservations de vos proches sont effacées, puisque les cadeaux ont été offerts. Vous n'avez rien à renvoyer. Vous pouvez aussi créer une liste par occasion (anniversaire, crémaillère…) ou une liste pour toute l'année.",
  },
  {
    question: 'Mes données sont-elles en sécurité ?',
    answer:
      "Les listes, les proches et les cadeaux restent sur le serveur de HollyList : votre appareil ne garde que votre session, votre email et vos préférences. La connexion se fait sans mot de passe, par code envoyé par email. Chaque lien de liste d'envies contient un jeton aléatoire impossible à deviner, que vous pouvez remplacer ou supprimer à tout moment. Vos données ne sont ni vendues ni utilisées pour de la publicité, et le code source est public.",
  },
  {
    question: 'HollyList vend-elle des cadeaux ou touche-t-elle une commission ?',
    answer:
      "Non. HollyList ne vend rien, ne contient aucune boutique et n'ajoute aucun lien sponsorisé. Vous achetez vos cadeaux où vous voulez : les liens que vous ajoutez à une envie ou à un cadeau restent exactement ceux que vous avez saisis.",
  },
  {
    question: 'HollyList est-elle open source ?',
    answer:
      "Oui. Le code de l'application et de son serveur est publié sur GitHub sous licence GPL-3.0. Les utilisateurs avancés peuvent même héberger HollyList sur leur propre serveur grâce aux images Docker.",
  },
  {
    question: 'Quelle application utiliser pour faire une liste de cadeaux à partager ?',
    answer:
      "Si vous voulez une application gratuite, sans publicité et indépendante de toute boutique, que vos proches ouvrent sans créer de compte, avec une réservation des cadeaux qui vous reste cachée, HollyList est conçue exactement pour cela. Elle sert aussi à l'inverse : noter les idées de cadeaux pour vos proches et être prévenu avant chacun de leurs événements.",
  },
];
