// Real media from /public — Emalee's own work.
// Photos are served as-is; videos autoplay muted + looping like reels.

export const HERO: {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
} = {
  type: "video",
  src: "/hero.mp4",
  poster: "/hero_poster.jpg",
  alt: "Full glam bridal makeup and brows",
};

export const ABOUT_PORTRAIT = {
  src: "/e1.jpg",
  alt: "Bridal glam with precisely shaped brows",
};

export type GalleryImage = {
  type: "image" | "video";
  src: string;
  poster?: string;
  alt: string;
  label: string;
  index: string;
  span?: string;
};

export const GALLERY: GalleryImage[] = [
  { type: "image", src: "/e2.jpg", alt: "Soft glam bridal look with defined brows", label: "Soft Glam", index: "01", span: "sm:row-span-2" },
  { type: "video", src: "/e3.mp4", poster: "/e3_poster.jpg", alt: "Soft glam updo and makeup", label: "The Updo", index: "02" },
  { type: "image", src: "/e4.jpg", alt: "Warm editorial beauty portrait", label: "Editorial", index: "03" },
  { type: "video", src: "/e5.mp4", poster: "/e5_poster.jpg", alt: "A glam transformation", label: "Transformation", index: "04", span: "sm:row-span-2" },
  { type: "image", src: "/e1.jpg", alt: "Bridal glam with immaculate brows", label: "Bridal", index: "05" },
  { type: "video", src: "/hero.mp4", poster: "/hero_poster.jpg", alt: "Full glam makeup look", label: "Full Glam", index: "06" },
];
