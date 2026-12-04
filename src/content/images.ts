export type Photo = { src: string; alt: string; width: number; height: number };

export type GalleryPhoto = Photo & {
  caption: string;
};

/** Placeholder artwork until vendor renderings are available. */
export const images = {
  hero: {
    src: "/images/hero.png",
    video: "/videos/hero.mp4",
    alt: "Flythrough of The Unionville condominium residences",
    width: 2400,
    height: 1360,
  },
  about: {
    src: "/images/about-building.png",
    alt: "Daytime rendering of The Unionville condominium, with balconies, a rooftop pergola and a street-level entrance",
    width: 752,
    height: 500,
  },
  gallery: [
    {
      src: "/images/gallery-building.png",
      alt: "Evening view of The Unionville, with terraces, balconies and a ground-floor patio",
      caption: "The building",
      width: 752,
      height: 500,
    },
  ] satisfies GalleryPhoto[],
  galleryLife: [
    {
      src: "/images/main-street-unionville.png",
      alt: "Main Street Unionville at dusk, with brick shops, café seating and people along the sidewalk",
      caption: "Main Street Unionville",
      width: 752,
      height: 500,
    },
    {
      src: "/images/top-rated-schools.png",
      alt: "Pierre Elliott Trudeau High School, a brick school under a clear sky",
      caption: "Top Rated Schools",
      width: 752,
      height: 630,
    },
    {
      src: "/images/toogood-pond.png",
      alt: "Aerial view of Toogood Pond, with a footbridge, autumn trees and a walking path",
      caption: "Toogood Pond",
      width: 752,
      height: 500,
    },
    {
      src: "/images/markville-mall.png",
      alt: "CF Markville mall exterior, with the Express Eatery sign on the corner",
      caption: "Markville Mall",
      width: 752,
      height: 500,
    },
  ] satisfies GalleryPhoto[],
} as const;
