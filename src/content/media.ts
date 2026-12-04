import type { Text } from "./categories";

/**
 * Photos that are not category or project photos, in one place: Mobileri Beshiri's own photos
 * (photos/MANIFEST.md). Components read the real pixel size from src/content/photo-sizes.json
 * and pick the frame (4:3 for landscape, 4:5 for portrait). Never drawn wider than the file.
 */
export type Photo = { src: string; alt: Text; focus?: string };

/** Home opening (config.hero = "split"). */
export const hero = {
  /** The grey corner sofa: sharp, bright, 1600x1200, from the store's Google Maps photos. */
  photo: {
    src: "/photos/work/sofa-corner-grey-red-cushions.webp",
    alt: { sq: "Kënd gri me jastëkë të kuq, dy pufe dhe tavolinë mesi me xham", en: "A grey corner sofa with red cushions, two poufs and a glass-top coffee table" },
    focus: "50% 60%",
  } as Photo,
  /** The category the photo shows: the caption under it links there. */
  category: "kende-divane" as string | null,
  /** Not used ("split"); kept as three upright-friendly photos of the store's own. */
  portraits: [
    { src: "/photos/projects/C81rAk8N9Mu.webp", alt: { sq: "Tavolinë e bardhë ngrënieje me karrige kadife blu", en: "A white dining table with blue velvet chairs" } },
    { src: "/photos/projects/C81cBFAN3mG.webp", alt: { sq: "Kënd me stof krem, jastëkë në ngjyrë bruz dhe puf", en: "A cream corner sofa with teal cushions and a pouf" } },
    { src: "/photos/work/tv-wall-unit-oak-cubes.webp", alt: { sq: "Mobilje TV me kuti druri në mur dhe bazë të ulët", en: "A TV wall unit with wooden cube shelves and a low base" } },
  ] as Photo[],
};

/** The shop. */
export const shop = {
  /** The 2024 shop front with the new sign (from the Instagram profile picture, 960x960). */
  front: {
    src: "/photos/shop/storefront-sign-2024.webp",
    alt: {
      sq: "Dyqani Mobileri Beshiri me tabelën e re: kënde, divanë, tavolina, kuzhina me porosi, dyshekë italianë dhe dhoma gjumi; divanë e karrige para vitrinës",
      en: "The Mobileri Beshiri shop with its new sign listing corner sofas, sofas, tables, made-to-order kitchens, Italian mattresses and bedrooms; sofas and chairs in front of the window",
    },
    focus: "20% 50%",
  } as Photo,
  /**
   * About page row: needs 3 or 6 showroom photos. Only one usable shop photo exists (the older
   * shop-front photo shows a person), so the row is empty and the shop front sits in the visit
   * block. TODO(client): photos of the inside of the shop.
   */
  showroom: [] as Photo[],
  /** No workshop photos. */
  workshop: [] as Photo[],
};

/** Optional photo per process step on the How-we-work page (same order as `process.steps`); null = text only. */
export const processPhotos: (Photo | null)[] = [null, null, null];

/** True when a photo is a stock placeholder (drives the "illustrative" notes). */
export function isStock(src: string) {
  return src.includes("/stock/");
}
