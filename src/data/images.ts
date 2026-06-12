/**
 * Centralized Image Management
 * All components MUST import their image paths from here.
 * Never hardcode paths inside components.
 */

export const IMAGES = {
  hero: {
    profile: "/hero/profile.jpeg",
  },
  passions: {
    taekwondo: "/passions/taekwondo.jpeg",
    cuisine: "/passions/cuisine.jpeg",
    voyage: "/passions/voyage.jpeg",
    lecture: "/passions/lecture-ecriture.jpeg",
    anime: "/passions/anime.jpeg",
  },
  roots: {
    casamance: "/roots/casamance.jpeg",
    guineeBissau: "/roots/guinee-bissau.jpeg",
  },
  gallery: [
    "/gallery/gallery-1.jpeg",
    "/gallery/gallery-2.jpeg",
    "/gallery/gallery-3.jpeg",
    "/gallery/gallery-4.jpeg",
    "/gallery/gallery-5.jpeg",
  ],
} as const;

export type ImagePaths = typeof IMAGES;
