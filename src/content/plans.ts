export type PlanRow = { name: string; details: string };

export type FloorPlan = {
  id: string;
  name: string;
  summary: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  models: PlanRow[];
};

const sheet = {
  one: {
    src: "/images/plans/one-bed.png",
    alt: "Placeholder one-bedroom floor plan",
    width: 720,
    height: 960,
  },
  two: {
    src: "/images/plans/two-bed.png",
    alt: "Placeholder two-bedroom floor plan",
    width: 720,
    height: 960,
  },
  three: {
    src: "/images/plans/three-bed.png",
    alt: "Placeholder three-bedroom floor plan",
    width: 720,
    height: 960,
  },
};

export const floorPlans: FloorPlan[] = [
  {
    id: "one-bed",
    name: "One bedroom",
    summary: "About 520–680 sq. ft. Placeholder sizes.",
    image: sheet.one.src,
    imageAlt: sheet.one.alt,
    width: sheet.one.width,
    height: sheet.one.height,
    models: [
      { name: "The Linden", details: "1 bedroom · 520–580 sq. ft." },
      { name: "The Birch", details: "1 bedroom · 540–600 sq. ft." },
      { name: "The Willow", details: "1 bed + den · 610–680 sq. ft." },
    ],
  },
  {
    id: "two-bed",
    name: "Two bedroom",
    summary: "About 780–1,050 sq. ft. Placeholder sizes.",
    image: sheet.two.src,
    imageAlt: sheet.two.alt,
    width: sheet.two.width,
    height: sheet.two.height,
    models: [
      { name: "The Maple", details: "2 bedrooms · 780–860 sq. ft." },
      { name: "The Elm", details: "2 bedrooms · 840–920 sq. ft." },
      { name: "The Cedar", details: "2 bed + den · 920–1,050 sq. ft." },
    ],
  },
  {
    id: "three-bed",
    name: "Three bedroom",
    summary: "About 1,100–1,450 sq. ft. Placeholder sizes.",
    image: sheet.three.src,
    imageAlt: sheet.three.alt,
    width: sheet.three.width,
    height: sheet.three.height,
    models: [
      { name: "The Oak", details: "3 bedrooms · 1,100–1,220 sq. ft." },
      { name: "The Pine", details: "3 bedrooms · 1,180–1,300 sq. ft." },
      { name: "The Ash", details: "3 bed corner · 1,280–1,450 sq. ft." },
    ],
  },
];
