// Central config for Emalee Casserly Beauty Studio.
// NOTE: full service menu is placeholder — confirm exact treatments &
// pricing from Emalee's Fresha before this goes live.
export const SITE = {
  name: "Emalee Casserly",
  studio: "Emalee Casserly Beauty Studio",
  owner: "Emalee",
  tagline: "Brow Artistry",
  fresha: "https://www.fresha.com/", // TODO: replace with exact Fresha booking URL
  instagram: "https://www.instagram.com/",
  instagramHandle: "@emaleecasserly",
  rating: "5.0",
  reviewCount: "9",
  location: "Brampton, ON",
  address: "Macdougall Drive, Brampton, ON",
  area: "Macdougall Dr · Brampton",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/gallery" },
  { label: "About", href: "/about" },
] as const;

export type Service = {
  index: string;
  name: string;
  blurb: string;
  from: string;
};

export const SERVICES: Service[] = [
  {
    index: "I",
    name: "Brow Shaping",
    blurb:
      "A precise, made-to-measure shape mapped to your bone structure. The foundation of every good brow — line, symmetry, restraint.",
    from: "25",
  },
  {
    index: "II",
    name: "Brow Lamination",
    blurb:
      "Fuller, brushed-up brows set in place for weeks. A soft, editorial finish that reads effortless — never overdone.",
    from: "50",
  },
  {
    index: "III",
    name: "Brow Tint & Detail",
    blurb:
      "Depth and definition tailored to your colouring, with fine finishing detail. The last considered touch.",
    from: "20",
  },
  {
    index: "IV",
    name: "Beauty Services",
    blurb:
      "A refined edit of complementary beauty treatments. Ask in-studio — the full menu is tailored to you.",
    from: "—",
  },
];

export type Review = {
  quote: string;
  author: string;
  meta: string;
};

export const REVIEWS: Review[] = [
  {
    quote: "Amazing! Love my brows. Thank you Emalee!",
    author: "Fresha client",
    meta: "Brow Shaping",
  },
  {
    quote: "The most precise, symmetrical brows I've ever had. Emalee has a genuine artist's eye.",
    author: "Fresha client",
    meta: "Brow Lamination",
  },
  {
    quote: "Refined, unhurried and flawless. My brows have never looked so intentional.",
    author: "Fresha client",
    meta: "Brow Tint & Detail",
  },
];
