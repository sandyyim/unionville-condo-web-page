export type SuiteGroupId = "grand" | "signature";

export type CollectionSlide = {
  id: string;
  name: string;
  image: string;
  imageAlt: string;
  width: number;
  height: number;
  suites: string;
  size: string;
  layout: string;
  outdoor: string;
  exposure: string;
};

export type SuiteGroup = {
  id: SuiteGroupId;
  name: string;
  note: string;
  collections: CollectionSlide[];
};

/**
 * Townhome Collection, Spring 2026.
 * Sizes, exposures and prices are from the published floor-plan book.
 * Availability and pricing are subject to change.
 */
export const suiteGroups: SuiteGroup[] = [
  {
    id: "grand",
    name: "Grand",
    note: "North-facing suite TH2. Two bedrooms plus a flex room and den, three bathrooms, a private patio and an upper balcony.",
    collections: [
      {
        id: "th2",
        name: "Grand Townhome",
        image: "/images/plans/th2-plan.jpg",
        imageAlt:
          "Grand Townhome floor plan for suite TH2, with main floor living, a flex room, patio, and upper floor primary bedroom, bedroom, den and balcony",
        width: 1582,
        height: 1446,
        suites: "TH2",
        size: "1,180 sq. ft. interior · 1,522 total",
        layout: "2 bed + flex + den · 3 bath",
        outdoor: "342 sq. ft.",
        exposure: "North",
      },
    ],
  },
  {
    id: "signature",
    name: "Signature",
    note: "Three-bedroom townhomes. TH9 is drawn below; TH6 and TH12 are the mirror of that plan. TH3 is sold. Pricing and availability are subject to change.",
    collections: [
      {
        id: "th15a",
        name: "Signature Townhome",
        image: "/images/plans/th15a.jpg",
        imageAlt:
          "Signature Townhome floor plan TH1.5-A, a three-bedroom, three-bathroom layout for suite TH9, with mirror suites TH6 and TH12",
        width: 1344,
        height: 1324,
        suites: "TH9 · mirrors TH6, TH12",
        size: "1,159 sq. ft. interior · 1,503 total",
        layout: "3 bed · 3 bath",
        outdoor: "344 sq. ft.",
        exposure: "South",
      },
      {
        id: "th22",
        name: "Signature Townhome",
        image: "/images/plans/th22.jpg",
        imageAlt:
          "Signature Townhome floor plan for suite TH22, a three-bedroom plus den with a large patio and upper balcony",
        width: 1418,
        height: 1468,
        suites: "TH22",
        size: "1,315 sq. ft. interior · 1,878 total",
        layout: "3 bed + den · 3 bath",
        outdoor: "563 sq. ft.",
        exposure: "Northwest",
      },
      {
        id: "th3",
        name: "Signature Townhome",
        image: "/images/plans/th3.jpg",
        imageAlt:
          "Signature Townhome floor plan for suite TH3, a three-bedroom plus den. This suite is sold.",
        width: 1414,
        height: 1688,
        suites: "TH3",
        size: "1,320 sq. ft. interior · 1,552 total",
        layout: "3 bed + den · 3 bath",
        outdoor: "232 sq. ft.",
        exposure: "Northeast",
      },
    ],
  },
];
