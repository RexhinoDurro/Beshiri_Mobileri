import type { Locale } from "@/i18n/config";

/**
 * Product categories. Each one gets its own page at /[lang]/products/[slug], a tile on the home
 * and Products pages, a choice in the quote form and a filter on the Projects page.
 *
 * Mobileri Beshiri (FACTS.md): the 2024 sign lists "Kënde, divane, tavolina mesi, ngrënie,
 * mbulesa divanësh, kuzhina me porosi, dhoma gjumi", the older sign adds "dyshekë italian" and
 * "mobileri të ndryshme", Facebook adds "minibare, soxhorno". Six categories have at least 3 own
 * photos each (Google Maps uploads and Instagram 2024). Sofa covers and Italian mattresses have no
 * photos, so they are named in the texts, not given pages. The page gallery is built from the
 * projects with this category (src/content/projects.ts); `gallery` stays empty.
 * No prices, materials, delivery times or guarantees: the store states none.
 */
export type Text = { sq: string; en: string };
type List = { sq: string[]; en: string[] };

export type Category = {
  /** URL segment: lowercase Albanian, hyphens ("kuzhina", "dhoma-gjumi"). */
  slug: string;
  /** Plural name: tile, H1, filter chip, form choice ("Kuzhina" / "Kitchens"). */
  title: Text;
  /** Singular, for one project's caption ("Kuzhinë, Astir" / "Kitchen, Astir"). */
  item: Text;
  /** <title> and description lead: the search phrase ("Kuzhina me porosi në Tiranë"). */
  seoTitle: Text;
  /** One line under the tile (4-10 words). */
  short: Text;
  /** One or two sentences under the H1, from facts. */
  intro: Text;
  /** Tile and page-opening photo (landscape 4:3 preferred; portrait works). */
  photo: string;
  photoAlt: Text;
  /** Focal point for the crop, e.g. "50% 60%". */
  focus?: string;
  /** "You choose": what the customer picks, ONLY as the store states it. Empty hides the block. */
  options: { k: Text; v: Text }[];
  /** "What to send us": overrides the dictionary's three generic items for this category. */
  send?: List;
  /** Extra photos besides the category's projects (e.g. showroom displays of this category). */
  gallery: { src: string; alt: Text; focus?: string }[];
  /** Only questions with a known answer; fewer than 3 hides the block. */
  faqs: { q: Text; a: Text }[];
};

export const categories: Category[] = [
  {
    slug: "kende-divane",
    title: { sq: "Kënde dhe divanë", en: "Corner sofas and sofas" },
    item: { sq: "Divan", en: "Sofa" },
    seoTitle: { sq: "Kënde dhe divanë në Tiranë", en: "Corner sofas and sofas in Tirana" },
    short: { sq: "Kënde, divanë, kolltukë dhe pufe për dhomën e ndenjes.", en: "Corner sofas, sofas, armchairs and poufs for the living room." },
    intro: {
      sq: "Kënde dhe divanë për dhomën e ndenjes, me kolltukë, pufe dhe tavolina mesi. Kemi edhe mbulesa për divanë dhe kënde.",
      en: "Corner sofas and sofas for the living room, with armchairs, poufs and coffee tables. We also have covers for sofas and corner sofas.",
    },
    photo: "/photos/projects/C7Q7uxbtac4.webp",
    photoAlt: { sq: "Divan dhe kolltuk me stof blu dhe mbështetëse koke, në një dhomë ndenjeje", en: "A blue sofa and armchair with headrests in a living room" },
    focus: "50% 60%",
    options: [],
    send: {
      sq: [
        "Një foto të dhomës ku do të vendoset",
        "Gjatësinë e mureve ku do të qëndrojë (për një kënd, të dyja anët)",
        "Ngjyrën ose modelin që ju pëlqen, edhe një foto nga diku tjetër",
      ],
      en: [
        "A photo of the room it is for",
        "The length of the walls it will stand against (for a corner sofa, both sides)",
        "The colour or model you like, even a photo from elsewhere",
      ],
    },
    gallery: [],
    faqs: [
      {
        q: { sq: "A keni mbulesa për divanë dhe kënde?", en: "Do you have covers for sofas and corner sofas?" },
        a: { sq: "Po. Na shkruani në WhatsApp me një foto të divanit ose të këndit tuaj.", en: "Yes. Message us on WhatsApp with a photo of your sofa or corner sofa." },
      },
      {
        q: { sq: "A e sillni divanin në shtëpi?", en: "Do you deliver the sofa to my home?" },
        a: { sq: "Po, bëjmë transport. Mund ta merrni edhe vetë në dyqan, në Rrugën Ferit Xhajko.", en: "Yes, we deliver. You can also pick it up yourself at the shop on Rruga Ferit Xhajko." },
      },
      {
        q: { sq: "Sa kushton një kënd?", en: "How much does a corner sofa cost?" },
        a: { sq: "Varet nga modeli dhe përmasat. Na dërgoni një foto ose përmasat e dhomës dhe ju themi çmimin.", en: "It depends on the model and the size. Send us a photo or the size of the room and we'll tell you the price." },
      },
    ],
  },
  {
    slug: "kuzhina",
    title: { sq: "Kuzhina", en: "Kitchens" },
    item: { sq: "Kuzhinë", en: "Kitchen" },
    seoTitle: { sq: "Kuzhina me porosi në Tiranë", en: "Kitchens made to order in Tirana" },
    short: { sq: "Me porosi, në metrazhe të ndryshme.", en: "Made to order, in different lengths." },
    intro: {
      sq: "Kuzhina me porosi, në metrazhe të ndryshme, sipas ambientit tuaj. Na dërgoni masat ose një foto të murit.",
      en: "Kitchens made to order, in different lengths, to suit your space. Send us the measurements or a photo of the wall.",
    },
    photo: "/photos/work/kitchen-classic-white-black-splash.webp",
    photoAlt: { sq: "Kuzhinë klasike e bardhë me dollapë me xham sipër dhe pllaka të zeza mes tyre", en: "A classic white kitchen with glass-fronted wall cabinets and a black splashback" },
    focus: "50% 55%",
    options: [],
    gallery: [],
    faqs: [
      {
        q: { sq: "A i bëni kuzhinat me masë?", en: "Do you make kitchens to measure?" },
        a: { sq: "Po. Kuzhinat i bëjmë me porosi, në metrazhe të ndryshme.", en: "Yes. We make kitchens to order, in different lengths." },
      },
      {
        q: { sq: "Sa kushton një kuzhinë?", en: "How much does a kitchen cost?" },
        a: { sq: "Varet nga gjatësia dhe modeli. Na dërgoni masat ose një foto të murit dhe ju themi çmimin.", en: "It depends on the length and the model. Send us the measurements or a photo of the wall and we'll tell you the price." },
      },
      {
        q: { sq: "Si t'jua dërgoj masat?", en: "How do I send you the measurements?" },
        a: {
          sq: "Në WhatsApp: gjatësinë e murit, lartësinë deri në tavan dhe ku janë dritarja, dera dhe lidhjet e ujit, me një foto nëse mundeni.",
          en: "On WhatsApp: the length of the wall, the height to the ceiling and where the window, the door and the water connections are, with a photo if you can.",
        },
      },
    ],
  },
  {
    slug: "dhoma-gjumi",
    title: { sq: "Dhoma gjumi", en: "Bedrooms" },
    item: { sq: "Dhomë gjumi", en: "Bedroom" },
    seoTitle: { sq: "Dhoma gjumi me porosi në Tiranë", en: "Bedrooms made to order in Tirana" },
    short: { sq: "Me porosi sipas kërkesave tuaja, edhe me drita LED.", en: "Made to order to your requirements, also with LED lights." },
    intro: {
      sq: "Dhoma gjumi me porosi sipas kërkesave tuaja: krevate, komodina dhe tualete, edhe me drita LED. Për krevatin kemi edhe dyshekë italianë.",
      en: "Bedrooms made to order to your requirements: beds, bedside tables and dressing tables, also with LED lights. For the bed we also have Italian mattresses.",
    },
    photo: "/photos/work/bed-tufted-headboard-white.webp",
    photoAlt: { sq: "Krevat me kokë kapitone në ngjyrë krem dhe komodinë", en: "A bed with a cream button-tufted headboard and a bedside table" },
    focus: "50% 55%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "garderoba",
    title: { sq: "Garderoba", en: "Wardrobes" },
    item: { sq: "Garderobë", en: "Wardrobe" },
    seoTitle: { sq: "Garderoba për dhomën e gjumit në Tiranë", en: "Bedroom wardrobes in Tirana" },
    short: { sq: "Me dyer me krah ose rrëshqitëse.", en: "With hinged or sliding doors." },
    intro: {
      sq: "Garderoba për dhomën e gjumit, me dyer me krah ose rrëshqitëse, në ngjyrë druri ose të bardha.",
      en: "Wardrobes for the bedroom, with hinged or sliding doors, in a wood finish or white.",
    },
    photo: "/photos/work/bedroom-wardrobe-oak-grey.webp",
    photoAlt: { sq: "Garderobë e madhe me dyer me krah në ngjyrë druri gri, pranë bazës së krevatit", en: "A large wardrobe with hinged doors in a grey wood finish, next to the bed base" },
    focus: "55% 40%",
    options: [],
    gallery: [],
    faqs: [],
  },
  {
    slug: "tavolina-karrige",
    title: { sq: "Tavolina dhe karrige", en: "Tables and chairs" },
    item: { sq: "Tavolinë ngrënieje", en: "Dining set" },
    seoTitle: { sq: "Tavolina ngrënieje dhe karrige në Tiranë", en: "Dining tables and chairs in Tirana" },
    short: { sq: "Tavolina ngrënieje me karrige, dhe tavolina mesi.", en: "Dining tables with chairs, and coffee tables." },
    intro: {
      sq: "Tavolina ngrënieje me karriget që u shkojnë, si dhe tavolina mesi për dhomën e ndenjes.",
      en: "Dining tables with chairs to match, and coffee tables for the living room.",
    },
    photo: "/photos/projects/C81i8FbttTf.webp",
    photoAlt: { sq: "Tavolinë e bardhë ngrënieje me këmbë druri dhe karrige të veshura me stof bezhë", en: "A white dining table on wooden legs with beige upholstered chairs" },
    focus: "50% 55%",
    options: [],
    send: {
      sq: ["Përmasat e dhomës ose të vendit për tavolinën", "Sa vende ju duhen", "Ngjyrën ose modelin që ju pëlqen, edhe një foto nga diku tjetër"],
      en: ["The size of the room or of the space for the table", "How many seats you need", "The colour or model you like, even a photo from elsewhere"],
    },
    gallery: [],
    faqs: [],
  },
  {
    slug: "mobilje-tv",
    title: { sq: "Mobilje TV", en: "TV units" },
    item: { sq: "Mobilje TV", en: "TV unit" },
    seoTitle: { sq: "Mobilje TV për dhomën e ndenjes në Tiranë", en: "TV units for the living room in Tirana" },
    short: { sq: "Mobilje televizori me rafte, edhe në mur.", en: "TV units with shelving, also wall-mounted." },
    intro: {
      sq: "Mobilje televizori me rafte për dhomën e ndenjes, të ulëta ose në mur. Kemi edhe minibare.",
      en: "TV units with shelving for the living room, low or wall-mounted. We also have minibars.",
    },
    photo: "/photos/work/tv-wall-unit-oak-white-gloss.webp",
    photoAlt: { sq: "Mobilje TV në mur, në ngjyrë druri dhe të bardhë me shkëlqim, me rafte anash", en: "A wall-mounted TV unit in wood and white gloss with side shelves" },
    focus: "50% 50%",
    options: [],
    send: {
      sq: ["Gjatësinë e murit dhe lartësinë deri në tavan", "Përmasën e televizorit", "Ngjyrën ose modelin që ju pëlqen, edhe një foto nga diku tjetër"],
      en: ["The length of the wall and the height to the ceiling", "The size of the TV", "The colour or model you like, even a photo from elsewhere"],
    },
    gallery: [],
    faqs: [],
  },
];

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function categoryTitle(slug: string, locale: Locale) {
  return getCategory(slug)?.title[locale] ?? slug;
}
