import type { Text } from "./categories";

/**
 * Mobileri Beshiri's own photos, one entry per post or listing photo, best first and categories
 * mixed. The first 6 are the home "From our work". They feed the Projects page (tiles + a
 * filter per category) and the gallery on each category page.
 * Sources (photos/MANIFEST.md): Instagram @mobileribeshiri posts of 2024 (href, month and year)
 * and photos the business uploaded to its Google Maps listing (≈2018-2021, no date, no link).
 * Captions mention no place: no post names one. Alt text says only what is visible.
 * C_scJi-tgLV is cropped to leave out family photos on the client's wall. Left out to keep the
 * grids even (3 per row): a second beige sofa, a small bed-frame photo and a soft photo of display
 * cabinets (photos/work in the research folder).
 */
export type Project = {
  photos: string[];
  alt: Text[];
  category: string;
  area: Text | null;
  date: Text | null;
  href: string | null;
  source: "instagram" | "facebook" | "tiktok" | null;
  render?: boolean;
  /** Focal point of the cover for the tile crop, e.g. "50% 30%". */
  focus?: string;
};

const t = (sq: string, en: string): Text => ({ sq, en });
const ig = (code: string) => `https://www.instagram.com/p/${code}/`;
const maps = { href: null, source: null, date: null, area: null } as const;

export const projects: Project[] = [
  {
    photos: ["/photos/projects/C_scJi-tgLV.webp"],
    alt: [t("Kënd në formë U me stof krem, puf i madh dhe tavolinë mesi e bardhë", "A cream U-shaped corner sofa with a large pouf and a white coffee table")],
    category: "kende-divane",
    area: null,
    date: t("Shtator 2024", "September 2024"),
    href: ig("C_scJi-tgLV"),
    source: "instagram",
    focus: "50% 45%",
  },
  {
    photos: ["/photos/work/kitchen-cream-arched-hood-mosaic.webp"],
    alt: [t("Kuzhinë krem me hark mbi aspirator, raft për verë dhe pllaka mozaik", "A cream kitchen with an arch over the hood, a wine rack and mosaic tiles")],
    category: "kuzhina",
    ...maps,
    focus: "50% 50%",
  },
  {
    photos: ["/photos/projects/C7Q7QQiNZBj.webp"],
    alt: [t("Krevat i veshur me kadife gri dhe dy komodina në ngjyrë druri", "A bed upholstered in grey velvet with two wood-finish bedside tables")],
    category: "dhoma-gjumi",
    area: null,
    date: t("Maj 2024", "May 2024"),
    href: ig("C7Q7QQiNZBj"),
    source: "instagram",
    focus: "50% 45%",
  },
  {
    photos: ["/photos/projects/C81rAk8N9Mu.webp"],
    alt: [t("Tavolinë e bardhë ngrënieje me karrige kadife blu", "A white dining table with blue velvet chairs")],
    category: "tavolina-karrige",
    area: null,
    date: t("Qershor 2024", "June 2024"),
    href: ig("C81rAk8N9Mu"),
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/projects/C7Q6fEKtbBr.webp"],
    alt: [t("Kënd me kapitone në kadife bezhë dhe tavolinë mesi ovale me sipërfaqe si mermer", "A button-tufted beige velvet corner sofa with an oval marble-look coffee table")],
    category: "kende-divane",
    area: null,
    // Posted around May 2024 (date not read exactly), so no date on the caption.
    date: null,
    href: ig("C7Q6fEKtbBr"),
    source: "instagram",
    focus: "50% 50%",
  },
  {
    photos: ["/photos/work/tv-unit-white-plum.webp"],
    alt: [t("Mobilje e ulët televizori në krem dhe vishnje, me raft me kuti sipër", "A low TV unit in cream and plum with a cube shelf above")],
    category: "mobilje-tv",
    ...maps,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/projects/C7Q7uxbtac4.webp"],
    alt: [t("Divan dhe kolltuk me stof blu dhe mbështetëse koke, në një dhomë ndenjeje", "A blue sofa and armchair with headrests in a living room")],
    category: "kende-divane",
    area: null,
    date: t("Maj 2024", "May 2024"),
    href: ig("C7Q7uxbtac4"),
    source: "instagram",
    focus: "50% 60%",
  },
  {
    photos: ["/photos/work/kitchen-classic-white-black-splash.webp"],
    alt: [t("Kuzhinë klasike e bardhë me dollapë me xham sipër dhe pllaka të zeza mes tyre", "A classic white kitchen with glass-fronted wall cabinets and a black splashback")],
    category: "kuzhina",
    ...maps,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/bed-tufted-headboard-white.webp"],
    alt: [t("Krevat me kokë kapitone në ngjyrë krem dhe komodinë", "A bed with a cream button-tufted headboard and a bedside table")],
    category: "dhoma-gjumi",
    ...maps,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/bedroom-wardrobe-oak-grey.webp", "/photos/work/wardrobe-open-interior-oak.webp"],
    alt: [
      t("Garderobë e madhe me dyer me krah në ngjyrë druri gri, pranë bazës së krevatit", "A large wardrobe with hinged doors in a grey wood finish, next to the bed base"),
      t("Garderoba me dyert hapur: rafte, shufra për varëse dhe sirtarë", "The wardrobe with its doors open: shelves, hanging rails and drawers"),
    ],
    category: "garderoba",
    ...maps,
    focus: "55% 40%",
  },
  {
    photos: ["/photos/projects/C81cBFAN3mG.webp"],
    alt: [t("Kënd me stof krem, jastëkë në ngjyrë bruz dhe puf", "A cream corner sofa with teal cushions and a pouf")],
    category: "kende-divane",
    area: null,
    date: t("Qershor 2024", "June 2024"),
    href: ig("C81cBFAN3mG"),
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/projects/C81i8FbttTf.webp"],
    alt: [t("Tavolinë e bardhë ngrënieje me këmbë druri dhe karrige të veshura me stof bezhë", "A white dining table on wooden legs with beige upholstered chairs")],
    category: "tavolina-karrige",
    area: null,
    date: t("Qershor 2024", "June 2024"),
    href: ig("C81i8FbttTf"),
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/tv-wall-unit-oak-white-gloss.webp"],
    alt: [t("Mobilje TV në mur, në ngjyrë druri dhe të bardhë me shkëlqim, me rafte anash", "A wall-mounted TV unit in wood and white gloss with side shelves")],
    category: "mobilje-tv",
    ...maps,
    focus: "50% 50%",
  },
  {
    photos: ["/photos/projects/C7V_mmFtwbj.webp"],
    alt: [t("Kënd bezhë me kolltuk dhe qilim me motive, në një dhomë ndenjeje", "A beige corner sofa with an armchair and a patterned rug in a living room")],
    category: "kende-divane",
    area: null,
    date: t("Maj 2024", "May 2024"),
    href: ig("C7V_mmFtwbj"),
    source: "instagram",
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/dressing-table-mirror-oak-white.webp"],
    alt: [t("Tualet me pasqyrë dhe sirtarë në ngjyrë druri dhe të bardhë, me puf", "A dressing table with a mirror and drawers in wood finish and white, with a pouf")],
    category: "dhoma-gjumi",
    ...maps,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/wardrobe-white-sliding-relief.webp"],
    alt: [t("Garderobë e bardhë me dyer rrëshqitëse me motive degësh në reliev", "A white wardrobe with sliding doors and a raised branch pattern")],
    category: "garderoba",
    ...maps,
    focus: "50% 50%",
  },
  {
    photos: ["/photos/projects/C8zIiThtnAL.webp"],
    alt: [t("Kënd bezhë me jastëkë blu të çelët", "A beige corner sofa with light blue cushions")],
    category: "kende-divane",
    area: null,
    date: t("Qershor 2024", "June 2024"),
    href: ig("C8zIiThtnAL"),
    source: "instagram",
    focus: "50% 50%",
  },
  {
    photos: ["/photos/work/kitchen-white-classic-glass-tall.webp"],
    alt: [t("Kuzhinë e bardhë klasike në formë L me dollap të lartë me xham", "A classic white L-shaped kitchen with a tall glass-fronted cabinet")],
    category: "kuzhina",
    ...maps,
    focus: "50% 60%",
  },
  {
    photos: ["/photos/work/sofa-corner-grey-red-cushions.webp"],
    alt: [t("Kënd gri me jastëkë të kuq, dy pufe dhe tavolinë mesi me xham", "A grey corner sofa with red cushions, two poufs and a glass-top coffee table")],
    category: "kende-divane",
    ...maps,
    focus: "50% 60%",
  },
  {
    photos: ["/photos/projects/C81hf1utHxa.webp"],
    alt: [t("Tavolinë me sipërfaqe druri dhe buzë të bardhë, me karrige krem", "A table with a wooden top and a white edge, with cream chairs")],
    category: "tavolina-karrige",
    area: null,
    date: t("Qershor 2024", "June 2024"),
    href: ig("C81hf1utHxa"),
    source: "instagram",
    focus: "50% 50%",
  },
  {
    photos: ["/photos/work/tv-wall-unit-oak-cubes.webp"],
    alt: [t("Mobilje TV me kuti druri në mur dhe bazë të ulët", "A TV wall unit with wooden cube shelves and a low base")],
    category: "mobilje-tv",
    ...maps,
    focus: "50% 45%",
  },
  {
    photos: ["/photos/work/sofa-corner-two-tone-grey.webp"],
    alt: [t("Kënd në dy nuanca gri me tavolina të vogla mesi", "A two-tone grey corner sofa with small coffee tables")],
    category: "kende-divane",
    ...maps,
    focus: "50% 55%",
  },
  {
    photos: ["/photos/work/sofa-corner-brown-orange-wall.webp"],
    alt: [t("Kënd kafe me jastëkë, pranë një muri portokalli", "A brown corner sofa with cushions against an orange wall")],
    category: "kende-divane",
    ...maps,
    focus: "50% 55%",
  },
];

export function projectsFor(category: string) {
  return projects.filter((p) => p.category === category);
}
