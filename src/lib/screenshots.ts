import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

/**
 * Real screenshots of the HollyList app, shown on the site and listed in the
 * SoftwareApplication JSON-LD.
 *
 * To add a screenshot, drop the image in src/assets/screenshots/ with the
 * file name given below (png, jpg or webp). Until its file exists, a
 * screenshot is simply not displayed: the site always builds.
 *
 * kind:
 * - phone: portrait capture of a phone screen, displayed in a phone frame;
 * - desktop: landscape capture of a computer window.
 */
export const SCREENSHOTS = {
  myList: {
    file: 'ma-liste',
    kind: 'phone',
    alt: "Liste d'envies dans HollyList : la liste est partagée par un lien secret, avec les boutons « Copier le lien », « Voir comme un proche », « Nouveau lien » et « Arrêter le partage », puis quatre envies avec leur prix.",
  },
  addWish: {
    file: 'ajouter-envie',
    kind: 'phone',
    alt: "Ajout d'une envie dans HollyList : « Un pull en laine », avec son prix, un lien vers une boutique et des précisions comme la taille ou la couleur.",
  },
  sharedList: {
    file: 'liste-partagee',
    kind: 'phone',
    alt: "La liste d'envies de Camille, ouverte par un proche sans compte : un bouton « Je l'offre » sous chaque envie, une envie « Déjà réservé par Papy » et une autre « Vous l'offrez ».",
  },
  reserve: {
    file: 'reserver',
    kind: 'phone',
    alt: "Réservation d'une envie dans HollyList : « Vous offrez ce cadeau ? », avec un prénom facultatif. Les autres proches verront qu'il est réservé, Camille ne le saura pas.",
  },
  ownerView: {
    file: 'vue-proprietaire',
    kind: 'phone',
    alt: "« Vue par vos proches » : Camille voit sa liste telle que ses proches la voient, mais leurs réservations lui sont cachées pour garder la surprise.",
  },
  expiredLink: {
    file: 'lien-expire',
    kind: 'phone',
    alt: "Lien de liste d'envies expiré dans HollyList : « Ce lien ne fonctionne plus. Demandez le nouveau lien à la personne qui vous l'a envoyé. »",
  },
  addGift: {
    file: 'ajouter-cadeau',
    kind: 'phone',
    alt: "Ajout d'un cadeau dans HollyList : « Appareil photo instantané » pour Marie Dupont, avec le choix de l'occasion (juste une idée, Noël 2026, Anniversaire 2027…).",
  },
  newEvent: {
    file: 'nouvel-evenement',
    kind: 'phone',
    alt: "Ajout d'un événement dans HollyList : Saint-Valentin, Pâques, fêtes des mères et des pères, mariage, naissance, crémaillère, diplôme, départ à la retraite… avec une date facultative et les proches concernés.",
  },
  darkTheme: {
    file: 'theme-sombre',
    kind: 'phone',
    alt: "Liste d'envies partagée de HollyList en thème sombre.",
  },
  desktop: {
    file: 'ordinateur',
    kind: 'desktop',
    alt: "HollyList sur ordinateur : la liste d'envies partagée, le lien à copier et les envies, avec le menu À venir, Proches, Cadeaux et Ma liste.",
  },
} as const;

export type ScreenshotName = keyof typeof SCREENSHOTS;

const screenshotFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/screenshots/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

/** Image of a screenshot, or undefined while its file has not been added. */
export function findScreenshotImage(name: ScreenshotName): ImageMetadata | undefined {
  const expectedFileName = SCREENSHOTS[name].file;

  for (const [filePath, imageModule] of Object.entries(screenshotFiles)) {
    const fileNameWithoutExtension = filePath.split('/').pop()?.replace(/\.\w+$/, '');
    if (fileNameWithoutExtension === expectedFileName) return imageModule.default;
  }

  return undefined;
}

export function hasScreenshot(name: ScreenshotName): boolean {
  return findScreenshotImage(name) !== undefined;
}

/** Largest width used for the screenshot listed in the JSON-LD. */
const SCHEMA_IMAGE_MAX_WIDTH = 1200;

/**
 * schema.org ImageObject of every screenshot already added, for the
 * "screenshot" property of the SoftwareApplication JSON-LD.
 */
export async function getScreenshotImageObjects(site: URL | undefined) {
  const imageObjects = [];

  for (const name of Object.keys(SCREENSHOTS) as ScreenshotName[]) {
    const image = findScreenshotImage(name);
    if (!image) continue;

    const optimizedImage = await getImage({
      src: image,
      format: 'webp',
      width: Math.min(image.width, SCHEMA_IMAGE_MAX_WIDTH),
    });

    imageObjects.push({
      '@type': 'ImageObject',
      url: new URL(optimizedImage.src, site).href,
      caption: SCREENSHOTS[name].alt,
    });
  }

  return imageObjects;
}
