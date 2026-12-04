/**
 * Business facts in one place, from /home/claude/mobileri/beshiri/FACTS.md (Google Maps listing,
 * shop signs, Instagram @mobileribeshiri, Facebook and Yellow Pages snippets; read 4 Dec 2026).
 * Unknown values stay null: null hides them everywhere (never guess a fact).
 */
export type SocialId = "instagram" | "facebook" | "tiktok" | "pinterest" | "youtube" | "x" | "threads";

export const site = {
  // The sign and logo read "Beshiri / Mobileri"; Instagram, Facebook and Yellow Pages use "Mobileri Beshiri".
  name: "Mobileri Beshiri",
  // The name on Google Maps (schema alternateName).
  legalName: "Beshiri mobileri",

  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://beshirimobileri.direktmarketing.dev",

  contact: {
    // Google Maps and Yellow Pages. TODO(client): the Instagram bio gives 069 408 7846: which number is
    // the main one, and which has WhatsApp? The 2024 sign shows a WhatsApp icon without the number.
    phoneDisplay: "+355 69 639 2401",
    phoneHref: "tel:+355696392401",
    whatsapp: "355696392401",
    // No public email found. TODO(client).
    email: null as string | null,
  },

  address: {
    // Google Maps: "Rruga Ferit Xhajko, Tiranë 1552" (plus code 8RRH+24 Tiranë).
    street: "Rruga Ferit Xhajko",
    area: null as string | null,
    city: "Tiranë",
    postalCode: "1552" as string | null,
    country: "AL",
    lat: 41.3400247,
    lng: 19.827774,
  },

  /**
   * Google Maps: every day 08:00-16:00, Sunday included. TODO(client): confirm the real hours.
   * The words shown on the page are in the dictionaries (`contact.hoursValue`, `hero.hoursShort`).
   */
  hours: [
    { days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], opens: "08:00", closes: "16:00" },
  ] as { days: string[]; opens: string; closes: string }[],

  /** Google Maps: 5.0 from 1 review (read 4 Dec 2026): too few to show anywhere. */
  google: {
    rating: null as number | null,
    reviewCount: null as number | null,
    mapsUrl: "https://www.google.com/maps/place/data=!4m2!3m1!1s0x1350316bd31ca511:0x7c994eff69d5e403",
    embedUrl: "https://www.google.com/maps?q=41.3400247,19.827774&z=17&output=embed",
  },

  /** Accounts the store runs (Instagram: last post Sep 2024). Pinterest exists but was not checked. */
  socials: [
    { id: "instagram", label: "Instagram", href: "https://www.instagram.com/mobileribeshiri/", handle: "@mobileribeshiri" },
    { id: "facebook", label: "Facebook", href: "https://www.facebook.com/p/Mobileri-Beshiri-100062946775115/", handle: "Mobileri Beshiri" },
  ] as { id: SocialId; label: string; href: string; handle: string }[],

  // TODO(client): NIPT.
  registration: null as string | null,
};

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.contact.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

export function social(id: SocialId) {
  return site.socials.find((s) => s.id === id) ?? null;
}

/** Street, area and city on one line. */
export function addressLine() {
  return [site.address.street, site.address.area, site.address.city].filter(Boolean).join(", ");
}
