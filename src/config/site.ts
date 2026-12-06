/**
 * Central configuration of the showcase site.
 *
 * Everything that may change (URLs, download links, host...) lives here,
 * so that it never has to be searched for in the pages.
 */
export const SITE = {
  name: 'HollyList',
  /** Default title, used on the home page. */
  title: 'HollyList — Application gratuite pour les cadeaux et les événements de vos proches',
  tagline: 'Le bon cadeau, au bon moment, sans rien oublier.',
  description:
    "HollyList, l'application gratuite qui réunit les goûts de vos proches, leurs événements, vos idées et vos cadeaux, et vous prévient 1 mois et 1 semaine avant.",
  lang: 'fr',
  locale: 'fr_FR',
  themeColor: '#721414',

  /** Web application (where users sign in). */
  appUrl: 'https://hollylist.florobart.fr',

  author: {
    name: 'Floris Robart',
    url: 'https://florobart.fr',
    email: 'florobart.github@gmail.com',
  },

  github: {
    app: 'https://github.com/FloRobart/hollylist-app',
    server: 'https://github.com/FloRobart/hollylist-api',
    database: 'https://github.com/FloRobart/hollylist-database',
    wrapper: 'https://github.com/FloRobart/hollylist-wrapper',
    auth: 'https://github.com/FloRobart/FlorAccess_server',
  },

  android: {
    /** The CI publishes the APK in every GitHub release of the app. */
    apk: 'https://github.com/FloRobart/hollylist-app/releases/latest',
    /** Leave null while the app is not published on the store. */
    playStore: null as string | null,
  },

  dockerImage: 'florobart/hollylist-app',
  license: 'GPL-3.0',
  licenseUrl: 'https://www.gnu.org/licenses/gpl-3.0.html',

  /**
   * Mandatory in the legal notice (LCEN, art. 6): name, address and phone number of the host.
   * TODO: check that the HollyList server is really hosted by this company.
   */
  host: {
    name: 'OVH SAS',
    address: '140 Quai du Sartel, 59100 Roubaix, France',
    phone: '+33 9 72 10 10 07',
    website: 'https://www.ovhcloud.com/fr/',
  },
} as const;

export const NAV = [
  { href: '/fonctionnalites/', label: 'Fonctionnalités' },
  { href: '/installer/', label: 'Installer' },
  { href: '/guides/', label: 'Guides cadeaux' },
  { href: '/faq/', label: 'FAQ' },
] as const;
