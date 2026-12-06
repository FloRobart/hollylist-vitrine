import { SITE } from '../config/site';

/**
 * schema.org structured data (JSON-LD).
 * It helps Google (rich results) and AI engines understand precisely what
 * HollyList is: an application, free, to organize gifts and events.
 */

export const toAbsoluteUrl = (path: string, site: URL | undefined) => new URL(path, site).href;

export function organization(site: URL | undefined) {
  return {
    '@type': 'Organization',
    '@id': toAbsoluteUrl('/#organization', site),
    name: SITE.name,
    url: toAbsoluteUrl('/', site),
    logo: toAbsoluteUrl('/icons/icon-512.png', site),
    email: SITE.author.email,
    founder: person(),
    sameAs: [SITE.appUrl, SITE.github.app, SITE.github.server],
  };
}

export function person() {
  return {
    '@type': 'Person',
    name: SITE.author.name,
    url: SITE.author.url,
  };
}

export function website(site: URL | undefined) {
  return {
    '@type': 'WebSite',
    '@id': toAbsoluteUrl('/#website', site),
    name: SITE.name,
    url: toAbsoluteUrl('/', site),
    description: SITE.description,
    inLanguage: 'fr-FR',
    publisher: { '@id': toAbsoluteUrl('/#organization', site) },
  };
}

/**
 * @param screenshots ImageObject of the real screenshots already added
 *   (see getScreenshotImageObjects); the property is omitted when there is none.
 */
export function softwareApplication(site: URL | undefined, screenshots: Record<string, unknown>[] = []) {
  const downloadUrls = [SITE.android.playStore, SITE.android.apk].filter(Boolean);

  return {
    '@type': 'SoftwareApplication',
    '@id': toAbsoluteUrl('/#app', site),
    name: SITE.name,
    alternateName: ['Holly List', 'HollyList cadeaux'],
    description:
      "HollyList est une application gratuite qui réunit les goûts des proches, leurs événements, les idées et les cadeaux. Elle prévient 1 mois et 1 semaine avant chaque événement, et permet de partager une liste d'envies par lien, sans compte, avec une réservation des cadeaux cachée à son destinataire.",
    url: SITE.appUrl,
    applicationCategory: 'LifestyleApplication',
    applicationSubCategory: 'Organisation des cadeaux et des événements',
    operatingSystem: 'Web, Android, iOS, Windows, macOS, Linux',
    browserRequirements: 'Navigateur web récent (Chrome, Firefox, Safari, Edge)',
    inLanguage: 'fr-FR',
    isAccessibleForFree: true,
    ...(downloadUrls.length > 0 ? { downloadUrl: downloadUrls } : {}),
    license: SITE.licenseUrl,
    image: toAbsoluteUrl('/og-image.png', site),
    ...(screenshots.length > 0 ? { screenshot: screenshots } : {}),
    author: person(),
    publisher: { '@id': toAbsoluteUrl('/#organization', site) },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'EUR',
      availability: 'https://schema.org/OnlineOnly',
    },
    featureList: [
      'Fiche de chaque proche : goûts, description, idées et cadeaux',
      'Événements : anniversaires, Noël, fêtes, mariage, naissance, crémaillère…',
      'Dates des fêtes du calendrier calculées automatiquement',
      'Rappels 1 mois et 1 semaine avant chaque événement',
      'Suivi des cadeaux : idée, à acheter, acheté, offert',
      'Budget de chaque événement, année par année',
      "Listes d'envies par occasion, partagées par lien secret",
      'Proches sans compte ni mot de passe',
      'Réservation des cadeaux cachée au destinataire',
      'Code à 4 chiffres pour cacher l’application',
      'Connexion sans mot de passe par code email',
      'Thème clair et sombre',
      'Code source ouvert (GPL-3.0)',
    ],
  };
}

export function breadcrumbs(site: URL | undefined, items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Accueil', path: '/' }, ...items].map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toAbsoluteUrl(item.path, site),
    })),
  };
}

export function faqPage(faqs: { question: string; answer: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };
}
