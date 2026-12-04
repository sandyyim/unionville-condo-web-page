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
    src: "/images/about.png",
    alt: "Placeholder street view of condominium residences in Unionville",
    width: 1280,
    height: 720,
  },
  gallery: [
    {
      src: "/images/gallery-overview.png",
      alt: "Placeholder view of the Unionville condominium and village setting",
      caption: "The building",
      width: 1280,
      height: 720,
    },
  ] satisfies GalleryPhoto[],
  galleryLife: [
    {
      src: "/images/life-main.png",
      alt: "Placeholder of Main Street Unionville",
      caption: "Main Street",
      width: 640,
      height: 800,
    },
    {
      src: "/images/life-pond.png",
      alt: "Placeholder of Toogood Pond",
      caption: "Toogood Pond",
      width: 640,
      height: 800,
    },
    {
      src: "/images/life-go.png",
      alt: "Placeholder of Unionville GO Station",
      caption: "Unionville GO",
      width: 640,
      height: 800,
    },
    {
      src: "/images/life-village.png",
      alt: "Placeholder of village shops in Unionville",
      caption: "Village shops",
      width: 640,
      height: 800,
    },
  ] satisfies GalleryPhoto[],
} as const;
