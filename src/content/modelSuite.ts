export type SuiteGroupId = "one" | "two" | "three";

export type CollectionSlide = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  size: string;
  layout: string;
  lot: string;
};

export type SuiteGroup = {
  id: SuiteGroupId;
  name: string;
  note: string;
  collections: CollectionSlide[];
};

/**
 * Suite ranges are placeholders for layout. Replace names, sizes and
 * images with the vendor’s floor plans before launch.
 */
export const suiteGroups: SuiteGroup[] = [
  {
    id: "one",
    name: "One bedroom",
    note: "One-bedroom and one-bedroom-plus-den suites. Sizes below are placeholders.",
    collections: [
      {
        id: "linden",
        name: "The Linden",
        image: "/images/suites/linden.png",
        imageAlt: "Placeholder rendering of The Linden, a one-bedroom suite",
        width: 960,
        height: 640,
        size: "520–580 sq. ft.",
        layout: "1 bedroom",
        lot: "Balcony",
      },
      {
        id: "willow",
        name: "The Willow",
        image: "/images/suites/willow.png",
        imageAlt: "Placeholder rendering of The Willow, a one-bedroom plus den",
        width: 960,
        height: 640,
        size: "610–680 sq. ft.",
        layout: "1 bed + den",
        lot: "Juliet balcony",
      },
      {
        id: "birch",
        name: "The Birch",
        image: "/images/suites/birch.png",
        imageAlt: "Placeholder rendering of The Birch, a one-bedroom suite",
        width: 960,
        height: 640,
        size: "540–600 sq. ft.",
        layout: "1 bedroom",
        lot: "Balcony",
      },
    ],
  },
  {
    id: "two",
    name: "Two bedroom",
    note: "Two-bedroom suites, including a den plan. Sizes below are placeholders.",
    collections: [
      {
        id: "maple",
        name: "The Maple",
        image: "/images/suites/maple.png",
        imageAlt: "Placeholder rendering of The Maple, a two-bedroom suite",
        width: 960,
        height: 640,
        size: "780–860 sq. ft.",
        layout: "2 bedrooms",
        lot: "Balcony",
      },
      {
        id: "cedar",
        name: "The Cedar",
        image: "/images/suites/cedar.png",
        imageAlt: "Placeholder rendering of The Cedar, a two-bedroom plus den",
        width: 960,
        height: 640,
        size: "920–1,050 sq. ft.",
        layout: "2 bed + den",
        lot: "Terrace",
      },
      {
        id: "elm",
        name: "The Elm",
        image: "/images/suites/elm.png",
        imageAlt: "Placeholder rendering of The Elm, a two-bedroom suite",
        width: 960,
        height: 640,
        size: "840–920 sq. ft.",
        layout: "2 bedrooms",
        lot: "Balcony",
      },
    ],
  },
  {
    id: "three",
    name: "Three bedroom",
    note: "Larger three-bedroom suites, including a corner plan. Sizes below are placeholders.",
    collections: [
      {
        id: "oak",
        name: "The Oak",
        image: "/images/suites/oak.png",
        imageAlt: "Placeholder rendering of The Oak, a three-bedroom suite",
        width: 960,
        height: 640,
        size: "1,100–1,220 sq. ft.",
        layout: "3 bedrooms",
        lot: "Balcony",
      },
      {
        id: "ash",
        name: "The Ash",
        image: "/images/suites/ash.png",
        imageAlt: "Placeholder rendering of The Ash, a three-bedroom corner suite",
        width: 960,
        height: 640,
        size: "1,280–1,450 sq. ft.",
        layout: "3 bed corner",
        lot: "Two balconies",
      },
      {
        id: "pine",
        name: "The Pine",
        image: "/images/suites/pine.png",
        imageAlt: "Placeholder rendering of The Pine, a three-bedroom suite",
        width: 960,
        height: 640,
        size: "1,180–1,300 sq. ft.",
        layout: "3 bedrooms",
        lot: "Terrace",
      },
    ],
  },
];
