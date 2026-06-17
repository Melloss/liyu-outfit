// Curated showcase photography used in the hero cycle and the gallery section.
export const GALLERY_IMAGES = Array.from(
  { length: 27 },
  (_, i) => `/images/gallery/g${String(i + 1).padStart(2, "0")}.jpg`,
);
